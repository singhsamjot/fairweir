package fairweir.gateway

import com.sun.net.httpserver.HttpExchange
import fairweir.core.Limits
import fairweir.gateway.Http.*
import munit.FunSuite

import java.net.{ServerSocket, URI}
import java.net.http.HttpRequest.BodyPublishers
import java.net.http.HttpResponse.BodyHandlers
import java.net.http.{HttpClient, HttpRequest, HttpResponse}
import java.nio.file.{Files, Path}
import java.util.concurrent.atomic.AtomicInteger
import java.util.concurrent.{ConcurrentLinkedQueue, CountDownLatch, Executors, TimeUnit}
import scala.concurrent.duration.*
import scala.jdk.CollectionConverters.*
import scala.util.Using

/** Two gateway copies in front of one quota. */
class ShareSuite extends FunSuite:
  private val ChatKey = "chat-key-0123456789"
  private val BatchKey = "batch-key-0123456789"
  private val client = HttpClient.newHttpClient()
  private val background = Executors.newVirtualThreadPerTaskExecutor()

  override def afterAll(): Unit =
    background.shutdownNow()
    client.shutdownNow()

  private val okBody = """{"choices":[],"usage":{"prompt_tokens":30,"completion_tokens":12}}"""

  private def ok(e: HttpExchange): Unit =
    e.readBody(1_000_000)
    respond(e, 200, "application/json", okBody)

  private def fenceFile(): Path =
    val path = Files.createTempFile("fairweir-board", ".fence")
    path.toFile.deleteOnExit()
    path.resolveSibling(path.getFileName.toString + ".lock").toFile.deleteOnExit()
    path

  private def freePort(): Int =
    val socket = ServerSocket(0)
    try socket.getLocalPort
    finally socket.close()

  private def hostShare(fence: Path, port: Int = 0, boundMs: Long = 30_000): ShareSettings.Host =
    ShareSettings.Host(Address("127.0.0.1", port), None, 6_000, fence, boundMs)

  private def config(
      limits: Limits,
      share: ShareSettings,
      upstream: URI
  ): GatewayConfig =
    GatewayConfig(
      listen = Address("127.0.0.1", 0),
      admin = Some(Address("127.0.0.1", 0)),
      upstream = upstream,
      upstreamKey = Some("upstream-secret"),
      responseTimeout = 20.seconds,
      maxAttempts = 3,
      maxBodyBytes = 100_000,
      tenants = Vector(
        TenantConfig("chat", ChatKey, fairweir.core.TenantPolicy()),
        TenantConfig("batch", BatchKey, fairweir.core.TenantPolicy())
      ),
      pools = Vector(PoolConfig("main", Vector("mock-*"), limits)),
      share = share
    )

  private def request(gateway: Gateway, key: String, body: String): HttpRequest =
    HttpRequest
      .newBuilder(URI.create(gateway.server.baseUrl + "/v1/chat/completions"))
      .header("authorization", s"Bearer $key")
      .POST(BodyPublishers.ofString(body))
      .build()

  private def send(r: HttpRequest): HttpResponse[String] = client.send(r, BodyHandlers.ofString())

  private def get(url: String): String =
    client.send(HttpRequest.newBuilder(URI.create(url)).build(), BodyHandlers.ofString()).body

  private def queued(gateway: Gateway, tenant: String): Double =
    ujson
      .read(get(gateway.admin.get.baseUrl + "/status"))("pools")(0)("tenants")
      .arr
      .find(_("name").str == tenant)
      .get("queued")
      .num

  private def eventually(what: String)(condition: => Boolean): Unit =
    val deadline = 5.seconds.fromNow
    while !condition do
      if deadline.isOverdue() then fail(s"timed out waiting until $what")
      Thread.sleep(10)

  test("two copies stay inside one mock provider's limit"):
    Using.resource(
      MockProvider(Address("127.0.0.1", 0), 1_200_000, burstSeconds = 2, firstTokenMs = 5)
    ) { mock =>
      val limits = Limits(Some(1_200_000), burstSeconds = 2, cushion = 0.1)
      Using.Manager { use =>
        val host = use(
          Gateway(
            config(
              limits,
              hostShare(fenceFile()),
              URI.create(mock.server.baseUrl)
            )
          )
        )
        val join = use(
          Gateway(
            config(
              limits,
              ShareSettings.Join(URI.create(host.shareUrl.get), None),
              URI.create(mock.server.baseUrl)
            )
          )
        )
        val body = """{"model":"mock-1","max_tokens":2000,"messages":[{"content":"hi"}]}"""
        val calls =
          Vector.fill(30)(background.submit(() => send(request(host, ChatKey, body)).statusCode)) ++
            Vector.fill(30)(background.submit(() => send(request(join, BatchKey, body)).statusCode))
        assertEquals(calls.map(_.get()).toSet, Set(200))
        assertEquals((mock.acceptedCount, mock.refusedCount), (60, 0))
      }.get
    }

  test("a busy copy still leaves the other a fair share"):
    val order = ConcurrentLinkedQueue[String]()
    val first = CountDownLatch(1)
    Using.Manager { use =>
      val upstream = use(serve(Address("127.0.0.1", 0)) { e =>
        first.await(5, TimeUnit.SECONDS)
        ok(e)
      })
      val limits = Limits(maxConcurrent = Some(1))
      val host = use(
        Gateway(
          config(
            limits,
            hostShare(fenceFile()),
            URI.create(upstream.baseUrl)
          )
        )
      )
      val join = use(
        Gateway(
          config(
            limits,
            ShareSettings.Join(URI.create(host.shareUrl.get), None),
            URI.create(upstream.baseUrl)
          )
        )
      )
      val body = """{"model":"mock-1","messages":[{"content":"hello"}]}"""
      val flood = Vector.fill(20)(background.submit { () =>
        val response = send(request(host, BatchKey, body))
        order.add("batch")
        response.statusCode
      })
      eventually("the busy copy has a backlog")(queued(host, "batch") == 19)
      val chat = background.submit { () =>
        val response = send(request(join, ChatKey, body))
        order.add("chat")
        response.statusCode
      }
      eventually("chat is queued on the other copy")(queued(join, "chat") == 1)
      first.countDown()
      assertEquals((chat +: flood).map(_.get()).toSet, Set(200))
      assert(order.asScala.toVector.indexOf("chat") <= 3, order.toString)
    }.get

  test("stopping one copy leaves the other serving"):
    Using.Manager { use =>
      val upstream = use(serve(Address("127.0.0.1", 0))(ok))
      val policies = Map(
        "chat" -> fairweir.core.TenantPolicy(),
        "batch" -> fairweir.core.TenantPolicy()
      )
      val limits = Limits(tokensPerMinute = Some(6_000_000), burstSeconds = 60)
      val hub = use(ShareHub("main", limits, policies))
      val board = use(ShareServer(Map("main" -> hub), Address("127.0.0.1", 0), None))
      val share = ShareSettings.Join(URI.create(board.server.baseUrl), None)
      val first = use(Gateway(config(limits, share, URI.create(upstream.baseUrl))))
      val second = Gateway(config(limits, share, URI.create(upstream.baseUrl)))
      val body = """{"model":"mock-1","messages":[{"content":"hello"}]}"""
      assertEquals(send(request(first, ChatKey, body)).statusCode, 200)
      second.close()
      assertEquals(send(request(first, ChatKey, body)).statusCode, 200)
    }.get

  test("stopping the board refuses new work and the mock sees no further requests"):
    Using.resource(
      MockProvider(Address("127.0.0.1", 0), 6_000_000, burstSeconds = 60, firstTokenMs = 5)
    ) { mock =>
      val limits = Limits(Some(6_000_000), burstSeconds = 60)
      val fence = fenceFile()
      val port = freePort()
      Using.Manager { use =>
        val board = use(
          ShareRuntime.start(
            config(limits, hostShare(fence, port), URI.create(mock.server.baseUrl))
          )
        )
        val first = use(
          Gateway(
            config(
              limits,
              ShareSettings.Join(URI.create(board.url.get), None),
              URI.create(mock.server.baseUrl)
            )
          )
        )
        val second = use(
          Gateway(
            config(
              limits,
              ShareSettings.Join(URI.create(board.url.get), None),
              URI.create(mock.server.baseUrl)
            )
          )
        )
        val body = """{"model":"mock-1","max_tokens":20,"messages":[{"content":"hi"}]}"""
        assertEquals(send(request(first, ChatKey, body)).statusCode, 200)
        assertEquals(send(request(second, BatchKey, body)).statusCode, 200)
        val accepted = mock.acceptedCount
        board.close()
        val refusedFirst = send(request(first, ChatKey, body))
        val refusedSecond = send(request(second, BatchKey, body))
        assertEquals(refusedFirst.statusCode, 503)
        assertEquals(refusedSecond.statusCode, 503)
        assert(refusedFirst.body.contains("fairweir_board_unreachable"), refusedFirst.body)
        assert(refusedSecond.body.contains("fairweir_board_unreachable"), refusedSecond.body)
        assertEquals(mock.acceptedCount, accepted)
      }.get
    }

  test("a joining copy does not switch to local mode when the board is gone"):
    Using.resource(
      MockProvider(Address("127.0.0.1", 0), 6_000_000, burstSeconds = 60, firstTokenMs = 5)
    ) { mock =>
      val limits = Limits(Some(6_000_000), burstSeconds = 60)
      val fence = fenceFile()
      val port = freePort()
      val board =
        ShareRuntime.start(config(limits, hostShare(fence, port), URI.create(mock.server.baseUrl)))
      val join = Gateway(
        config(
          limits,
          ShareSettings.Join(URI.create(board.url.get), None),
          URI.create(mock.server.baseUrl)
        )
      )
      val body = """{"model":"mock-1","max_tokens":20,"messages":[{"content":"hi"}]}"""
      try
        assertEquals(send(request(join, ChatKey, body)).statusCode, 200)
        board.close()
        val refused = send(request(join, ChatKey, body))
        assertEquals(refused.statusCode, 503)
        assert(refused.body.contains("the shared quota board is not reachable"), refused.body)
        assertEquals(mock.acceptedCount, 1)
      finally
        join.close()
        board.close()
    }

  test("a replacement board keeps the previous admissions charged under the fence"):
    val entered = CountDownLatch(1)
    val release = CountDownLatch(1)
    val concurrent = AtomicInteger()
    val peak = AtomicInteger()
    Using.Manager { use =>
      val upstream = use(serve(Address("127.0.0.1", 0)) { e =>
        val now = concurrent.incrementAndGet()
        peak.updateAndGet(p => math.max(p, now))
        entered.countDown()
        try
          release.await(15, TimeUnit.SECONDS)
          ok(e)
        finally concurrent.decrementAndGet()
      })
      val limits = Limits(maxConcurrent = Some(1))
      val fence = fenceFile()
      val port = freePort()
      val firstBoard =
        ShareRuntime.start(
          config(limits, hostShare(fence, port, boundMs = 8_000), URI.create(upstream.baseUrl))
        )
      val copy = use(
        Gateway(
          config(
            limits,
            ShareSettings.Join(URI.create(firstBoard.url.get), None),
            URI.create(upstream.baseUrl)
          )
        )
      )
      val body = """{"model":"mock-1","messages":[{"content":"hello"}]}"""
      val held = background.submit(() => send(request(copy, ChatKey, body)).statusCode)
      assert(entered.await(5, TimeUnit.SECONDS))
      firstBoard.close()
      use(
        ShareRuntime.start(
          config(limits, hostShare(fence, port, boundMs = 8_000), URI.create(upstream.baseUrl))
        )
      )
      val next = background.submit(() => send(request(copy, BatchKey, body)))
      Thread.sleep(400)
      assertEquals(peak.get, 1)
      assertEquals(concurrent.get, 1)
      release.countDown()
      assertEquals(held.get(10, TimeUnit.SECONDS), 200)
      val resumed = next.get(10, TimeUnit.SECONDS)
      assertEquals(resumed.statusCode, 200)
    }.get

  test("a leftover admission expires after the bound if it never settles"):
    val entered = CountDownLatch(1)
    val release = CountDownLatch(1)
    val seen = AtomicInteger()
    Using.Manager { use =>
      val upstream = use(serve(Address("127.0.0.1", 0)) { e =>
        if seen.incrementAndGet() == 1 then
          entered.countDown()
          release.await(15, TimeUnit.SECONDS)
        ok(e)
      })
      val limits = Limits(maxConcurrent = Some(1))
      val fence = fenceFile()
      val port = freePort()
      val firstBoard = ShareRuntime.start(
        config(limits, hostShare(fence, port, boundMs = 1_500), URI.create(upstream.baseUrl))
      )
      val copy = use(
        Gateway(
          config(
            limits,
            ShareSettings.Join(URI.create(firstBoard.url.get), None),
            URI.create(upstream.baseUrl)
          )
        )
      )
      val body = """{"model":"mock-1","messages":[{"content":"hello"}]}"""
      val held = background.submit(() => send(request(copy, ChatKey, body)).statusCode)
      assert(entered.await(5, TimeUnit.SECONDS))
      firstBoard.close()
      use(
        ShareRuntime.start(
          config(limits, hostShare(fence, port, boundMs = 1_500), URI.create(upstream.baseUrl))
        )
      )
      val next = background.submit(() => send(request(copy, BatchKey, body)).statusCode)
      assertEquals(next.get(8, TimeUnit.SECONDS), 200)
      release.countDown()
      assertEquals(held.get(10, TimeUnit.SECONDS), 200)
    }.get

  test("two board processes cannot both admit against the same fence"):
    Using.Manager { use =>
      val upstream = use(serve(Address("127.0.0.1", 0))(ok))
      val limits = Limits(tokensPerMinute = Some(6_000_000), burstSeconds = 60)
      val fence = fenceFile()
      val first = use(
        Gateway(config(limits, hostShare(fence, freePort()), URI.create(upstream.baseUrl)))
      )
      intercept[ShareFence.Held] {
        Gateway(config(limits, hostShare(fence, freePort()), URI.create(upstream.baseUrl)))
      }
      val body = """{"model":"mock-1","messages":[{"content":"hello"}]}"""
      assertEquals(send(request(first, ChatKey, body)).statusCode, 200)
    }.get

  test("sharing resumes after a fenced replacement board starts"):
    Using.resource(
      MockProvider(Address("127.0.0.1", 0), 1_200_000, burstSeconds = 2, firstTokenMs = 5)
    ) { mock =>
      val limits = Limits(Some(1_200_000), burstSeconds = 2, cushion = 0.1)
      val fence = fenceFile()
      val port = freePort()
      Using.Manager { use =>
        val board =
          ShareRuntime.start(
            config(limits, hostShare(fence, port), URI.create(mock.server.baseUrl))
          )
        val first = use(
          Gateway(
            config(
              limits,
              ShareSettings.Join(URI.create(board.url.get), None),
              URI.create(mock.server.baseUrl)
            )
          )
        )
        val second = use(
          Gateway(
            config(
              limits,
              ShareSettings.Join(URI.create(board.url.get), None),
              URI.create(mock.server.baseUrl)
            )
          )
        )
        val body = """{"model":"mock-1","max_tokens":2000,"messages":[{"content":"hi"}]}"""
        assertEquals(send(request(first, ChatKey, body)).statusCode, 200)
        board.close()
        val refused = send(request(second, BatchKey, body))
        assertEquals(refused.statusCode, 503)
        val accepted = mock.acceptedCount
        use(
          ShareRuntime.start(
            config(limits, hostShare(fence, port), URI.create(mock.server.baseUrl))
          )
        )
        assertEquals(send(request(first, ChatKey, body)).statusCode, 200)
        assertEquals(send(request(second, BatchKey, body)).statusCode, 200)
        val calls =
          Vector.fill(4)(
            background.submit(() => send(request(first, ChatKey, body)).statusCode)
          ) ++
            Vector.fill(4)(
              background.submit(() => send(request(second, BatchKey, body)).statusCode)
            )
        assertEquals(calls.map(_.get(20, TimeUnit.SECONDS)).toSet, Set(200))
        assertEquals(mock.refusedCount, 0)
        assert(mock.acceptedCount >= accepted + 10)
      }.get
    }
