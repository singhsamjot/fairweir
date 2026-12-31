package fairweir.gateway

import com.sun.net.httpserver.HttpExchange
import fairweir.core.Limits
import fairweir.gateway.Http.*
import munit.FunSuite

import java.net.URI
import java.net.http.HttpRequest.BodyPublishers
import java.net.http.HttpResponse.BodyHandlers
import java.net.http.{HttpClient, HttpRequest, HttpResponse}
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
      responseTimeout = 5.seconds,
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
              ShareSettings.Host(Address("127.0.0.1", 0), None, 6_000),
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
            ShareSettings.Host(Address("127.0.0.1", 0), None, 6_000),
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
