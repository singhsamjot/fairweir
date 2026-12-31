package fairweir.gateway

import com.sun.net.httpserver.HttpExchange
import fairweir.core.{Limits, TenantPolicy}
import fairweir.gateway.Http.*
import munit.FunSuite

import java.net.URI
import java.net.http.HttpRequest.BodyPublishers
import java.net.http.HttpResponse.BodyHandlers
import java.net.http.{HttpClient, HttpRequest, HttpResponse}
import java.util.concurrent.atomic.{AtomicInteger, AtomicReference}
import java.util.concurrent.{ConcurrentLinkedQueue, CountDownLatch, Future, Executors, TimeUnit}
import scala.concurrent.duration.*
import scala.jdk.CollectionConverters.*
import scala.util.Using

/** Exercises the gateway over real HTTP against scripted upstreams. */
class GatewaySuite extends FunSuite:
  private val ChatKey = "chat-key-0123456789"
  private val BatchKey = "batch-key-0123456789"
  private val client = HttpClient.newHttpClient()
  private val background = Executors.newVirtualThreadPerTaskExecutor()

  override def afterAll(): Unit =
    background.shutdownNow()
    client.shutdownNow()

  private val roomy = Limits(tokensPerMinute = Some(6_000_000), burstSeconds = 60)

  private def withGateway[A](
      limits: Limits = roomy,
      policy: TenantPolicy = TenantPolicy(),
      upstreamUrl: Option[String] = None,
      attempts: Int = 3,
      maxBody: Int = 100_000
  )(upstream: HttpExchange => Unit)(body: Gateway => A): A =
    Using.Manager { use =>
      val server = use(serve(Address("127.0.0.1", 0))(upstream))
      val config = GatewayConfig(
        listen = Address("127.0.0.1", 0),
        admin = Some(Address("127.0.0.1", 0)),
        upstream = URI.create(upstreamUrl.getOrElse(server.baseUrl)),
        upstreamKey = Some("upstream-secret"),
        responseTimeout = 5.seconds,
        maxAttempts = attempts,
        maxBodyBytes = maxBody,
        tenants =
          Vector(TenantConfig("chat", ChatKey, policy), TenantConfig("batch", BatchKey, policy)),
        pools = Vector(PoolConfig("main", Vector("mock-*"), limits))
      )
      body(use(Gateway(config)))
    }.get

  private def request(
      gateway: Gateway,
      key: String = ChatKey,
      path: String = "/v1/chat/completions",
      body: String = """{"model":"mock-1","messages":[{"content":"hello"}]}"""
  ): HttpRequest =
    HttpRequest
      .newBuilder(URI.create(gateway.server.baseUrl + path))
      .header("authorization", s"Bearer $key")
      .header("openai-organization", "someone-else")
      .POST(BodyPublishers.ofString(body))
      .build()

  private def send(r: HttpRequest): HttpResponse[String] = client.send(r, BodyHandlers.ofString())

  private def get(url: String): String =
    client.send(HttpRequest.newBuilder(URI.create(url)).build(), BodyHandlers.ofString()).body

  private def status(gateway: Gateway): ujson.Value =
    ujson.read(get(gateway.admin.get.baseUrl + "/status"))("pools")(0)

  private def tenant(gateway: Gateway, name: String): ujson.Value =
    status(gateway)("tenants").arr.find(_("name").str == name).get

  private def eventually(what: String)(condition: => Boolean): Unit =
    val deadline = 5.seconds.fromNow
    while !condition do
      if deadline.isOverdue() then fail(s"timed out waiting until $what")
      Thread.sleep(10)

  private val okBody = """{"choices":[],"usage":{"prompt_tokens":30,"completion_tokens":12}}"""
  private def ok(e: HttpExchange): Unit =
    e.readBody(1_000_000)
    respond(e, 200, "application/json", okBody)

  private def refuse(e: HttpExchange, code: String, retryAfterMs: Int): Unit =
    e.readBody(1_000_000)
    e.getResponseHeaders.set("retry-after-ms", retryAfterMs.toString)
    Http.fail(e, 429, code, "slow down")

  test("forwards the request with the upstream's key and records real usage"):
    val seen = AtomicReference[(String, String, Option[String])]()
    withGateway() { e =>
      seen.set((e.path, e.header("authorization").get, e.header("openai-organization")))
      e.getResponseHeaders.set("openai-organization", "org-private")
      ok(e)
    } { gateway =>
      val response = send(request(gateway))
      assertEquals((response.statusCode, response.body), (200, okBody))
      assertEquals(seen.get, ("/v1/chat/completions", "Bearer upstream-secret", None))
      assert(response.headers.firstValue("x-fairweir-wait-ms").isPresent)
      assert(response.headers.firstValue("openai-organization").isEmpty)
      eventually("usage is settled")(tenant(gateway, "chat")("tokens_served").num == 42)
      assertEquals(tenant(gateway, "batch")("tokens_served").num, 0.0)
    }

  test("turns away callers it does not know, without contacting the upstream"):
    val calls = AtomicInteger()
    withGateway() { e => calls.incrementAndGet(); ok(e) } { gateway =>
      for key <- List("", "nope", ChatKey + "x", ChatKey.dropRight(1)) do
        assertEquals(send(request(gateway, key)).statusCode, 401)
      assertEquals(calls.get, 0)
    }

  test("only forwards the paths it can schedule"):
    val calls = AtomicInteger()
    withGateway() { e => calls.incrementAndGet(); ok(e) } { gateway =>
      for path <- List(
          "/v1/files",
          "/v1/organization/users",
          "/v1/chat/completions/../files",
          "/metrics",
          "/status"
        )
      do assertEquals(send(request(gateway, path = path)).statusCode, 404, path)
      assertEquals(calls.get, 0)
    }

  test("explains requests it cannot schedule"):
    withGateway(maxBody = 200)(ok) { gateway =>
      assertEquals(send(request(gateway, body = "nonsense")).statusCode, 400)
      assertEquals(send(request(gateway, body = """{"model":"other"}""")).statusCode, 404)
      assertEquals(send(request(gateway, body = "x" * 201)).statusCode, 413)
    }

  test("streams chunks as they arrive"):
    val release = CountDownLatch(1)
    withGateway() { e =>
      e.readBody(1_000_000)
      e.getResponseHeaders.set("content-type", "text/event-stream")
      e.sendResponseHeaders(200, 0)
      val chunk = "data: {\"choices\":[{\"delta\":{\"content\":\"12345678\"}}]}\n\n".getBytes
      e.getResponseBody.write(chunk)
      e.getResponseBody.flush()
      release.await(5, TimeUnit.SECONDS)
      e.getResponseBody.write(chunk)
    } { gateway =>
      val response = client.send(request(gateway), BodyHandlers.ofLines())
      val lines = response.body.iterator
      assert(lines.next().startsWith("data: "))
      assertEquals(release.getCount, 1L, "the first chunk must arrive before the stream ends")
      release.countDown()
      lines.asScala.foreach(_ => ())
      eventually("the guess is settled")(tenant(gateway, "chat")("running").num == 0)
      val served = tenant(gateway, "chat")("tokens_served").num
      assert(served > 4 && served < 30, served.toString)
    }

  test("retries a refused request itself, so the caller only sees the answer"):
    val calls = AtomicInteger()
    withGateway() { e =>
      if calls.incrementAndGet() <= 2 then refuse(e, "rate_limit_exceeded", 40) else ok(e)
    } { gateway =>
      val started = System.nanoTime()
      assertEquals(send(request(gateway)).statusCode, 200)
      assert((System.nanoTime() - started) / 1_000_000 >= 80)
      assertEquals(calls.get, 3)
      assert(
        get(gateway.admin.get.baseUrl + "/metrics")
          .contains("fairweir_upstream_refusals_total{pool=\"main\"} 2")
      )
    }

  test("passes a refusal on once it has tried often enough"):
    val calls = AtomicInteger()
    withGateway(attempts = 2) { e => calls.incrementAndGet(); refuse(e, "slow_down", 10) } {
      gateway =>
        val response = send(request(gateway))
        assertEquals((response.statusCode, calls.get), (429, 2))
        assertEquals(ujson.read(response.body)("error")("code").str, "slow_down")
        assertEquals(tenant(gateway, "chat")("running").num, 0.0)
    }

  test("does not retry when the account is out of credit"):
    val calls = AtomicInteger()
    withGateway() { e => calls.incrementAndGet(); refuse(e, "insufficient_quota", 10) } { gateway =>
      assertEquals(send(request(gateway)).statusCode, 429)
      assertEquals(calls.get, 1)
      assertEquals(status(gateway)("paused_for_ms").num, 0.0)
    }

  test("an upstream error reaches the caller and costs no quota"):
    withGateway() { e => e.readBody(1_000_000); Http.fail(e, 500, "server_error", "oops") } {
      gateway =>
        assertEquals(send(request(gateway)).statusCode, 500)
        eventually("the slot is free")(tenant(gateway, "chat")("running").num == 0)
        assertEquals(tenant(gateway, "chat")("tokens_served").num, 0.0)
        assertEquals(status(gateway)("tokens_available").num, 6_000_000.0)
    }

  test("answers 502 when the upstream is down, and frees the slot"):
    withGateway(upstreamUrl = Some("http://127.0.0.1:1"))(ok) { gateway =>
      val response = send(request(gateway))
      assertEquals(response.statusCode, 502)
      assertEquals(tenant(gateway, "chat")("running").num, 0.0)
    }

  test("a caller that hangs up mid-stream frees its slot and stops the upstream"):
    val upstreamStopped = CountDownLatch(1)
    withGateway(limits = Limits(maxConcurrent = Some(1))) { e =>
      e.readBody(1_000_000)
      e.getResponseHeaders.set("content-type", "text/event-stream")
      e.sendResponseHeaders(200, 0)
      try
        while true do
          e.getResponseBody.write("data: {}\n\n".getBytes)
          e.getResponseBody.flush()
          Thread.sleep(5)
      catch case _: java.io.IOException => upstreamStopped.countDown()
    } { gateway =>
      val response = client.send(request(gateway), BodyHandlers.ofInputStream())
      response.body.read()
      response.body.close()
      assert(upstreamStopped.await(5, TimeUnit.SECONDS))
      eventually("the slot is free")(tenant(gateway, "chat")("running").num == 0)
    }

  test("a stream the upstream cuts off is not passed on as complete"):
    withGateway() { e =>
      e.readBody(1_000_000)
      e.getResponseHeaders.set("content-type", "text/event-stream")
      e.sendResponseHeaders(200, 0)
      e.getResponseBody.write("data: {}\n\n".getBytes)
      e.getResponseBody.flush()
      throw IncompleteResponse()
    } { gateway =>
      intercept[java.io.IOException](send(request(gateway)))
      eventually("the slot is free")(tenant(gateway, "chat")("running").num == 0)
    }

  test("closing lets a running request finish and turns queued ones away"):
    val release = CountDownLatch(1)
    withGateway(Limits(maxConcurrent = Some(1))) { e =>
      release.await(5, TimeUnit.SECONDS)
      ok(e)
    } { gateway =>
      val running = async(gateway)
      eventually("one request is running")(tenant(gateway, "chat")("running").num == 1)
      val queued = async(gateway)
      eventually("one request is queued")(tenant(gateway, "chat")("queued").num == 1)
      val closing = background.submit((() => gateway.close()): Runnable)
      assertEquals(queued.get(5, TimeUnit.SECONDS).statusCode, 429)
      release.countDown()
      assertEquals(running.get(5, TimeUnit.SECONDS).statusCode, 200)
      closing.get(3, TimeUnit.SECONDS)
    }

  test("a full queue and an expired wait are refused with a retry delay"):
    val release = CountDownLatch(1)
    val policy = TenantPolicy(maxQueued = 1, maxWaitMs = 300)
    withGateway(Limits(maxConcurrent = Some(1)), policy) { e =>
      release.await(5, TimeUnit.SECONDS)
      ok(e)
    } { gateway =>
      val running = async(gateway)
      eventually("one request is running")(tenant(gateway, "chat")("running").num == 1)
      val queued = async(gateway)
      eventually("one request is queued")(tenant(gateway, "chat")("queued").num == 1)
      val rejected = send(request(gateway))
      assertEquals(rejected.statusCode, 429)
      assertEquals(ujson.read(rejected.body)("error")("code").str, "fairweir_queue_full")
      assert(rejected.headers.firstValueAsLong("retry-after").getAsLong >= 1)
      val expired = queued.get()
      assertEquals(ujson.read(expired.body)("error")("code").str, "fairweir_wait_timeout")
      release.countDown()
      assertEquals(running.get().statusCode, 200)
    }

  test("a request whose SDK has timed out leaves the queue without using quota"):
    val release = CountDownLatch(1)
    val calls = AtomicInteger()
    withGateway(Limits(maxConcurrent = Some(1))) { e =>
      calls.incrementAndGet()
      release.await(5, TimeUnit.SECONDS)
      ok(e)
    } { gateway =>
      val running = async(gateway)
      eventually("one request is running")(tenant(gateway, "chat")("running").num == 1)
      for name <- List("x-stainless-read-timeout", "x-stainless-timeout") do
        val hurried = HttpRequest.newBuilder(request(gateway), (_, _) => true).header(name, "0.2")
        assertEquals(send(hurried.build()).statusCode, 429, name)
      release.countDown()
      assertEquals(running.get().statusCode, 200)
      assertEquals(calls.get, 1)
    }

  private def async(gateway: Gateway, key: String = ChatKey): Future[HttpResponse[String]] =
    background.submit(() => send(request(gateway, key)))

  test("a single chat request overtakes another tenant's flood"):
    val order = ConcurrentLinkedQueue[String]()
    val first = CountDownLatch(1)
    withGateway(limits = Limits(maxConcurrent = Some(1))) { e =>
      first.await(5, TimeUnit.SECONDS)
      ok(e)
    } { gateway =>
      val flood = Vector.fill(20)(background.submit { () =>
        val response = send(request(gateway, BatchKey))
        order.add("batch")
        response.statusCode
      })
      eventually("the flood is queued")(tenant(gateway, "batch")("queued").num == 19)
      val chat = background.submit { () =>
        val response = send(request(gateway))
        order.add("chat")
        response.statusCode
      }
      eventually("chat is queued")(tenant(gateway, "chat")("queued").num == 1)
      first.countDown()
      assertEquals((chat +: flood).map(_.get()).toSet, Set(200))
      assert(order.asScala.toVector.indexOf("chat") <= 3, order.toString)
    }

  test("a mock provider at the same limit never has to refuse"):
    Using.resource(
      MockProvider(Address("127.0.0.1", 0), 1_200_000, burstSeconds = 2, firstTokenMs = 5)
    ) { mock =>
      val limits = Limits(Some(1_200_000), burstSeconds = 2, cushion = 0.1)
      withGateway(limits, upstreamUrl = Some(mock.server.baseUrl))(ok) { gateway =>
        val body = """{"model":"mock-1","max_tokens":2000,"messages":[{"content":"hi"}]}"""
        val calls =
          Vector.fill(60)(background.submit(() => send(request(gateway, body = body)).statusCode))
        assertEquals(calls.map(_.get()).toSet, Set(200))
        assertEquals((mock.acceptedCount, mock.refusedCount), (60, 0))
      }
    }

  test("health is public, metrics are not on the public port"):
    withGateway()(ok) { gateway =>
      assertEquals(get(gateway.server.baseUrl + "/healthz"), "ok\n")
      send(request(gateway))
      eventually("the request is counted") {
        get(gateway.admin.get.baseUrl + "/metrics")
          .contains("""fairweir_requests_total{pool="main",tenant="chat",outcome="answered"} 1""")
      }
      val text = get(gateway.admin.get.baseUrl + "/metrics")
      assert(
        text.contains("""fairweir_tokens_total{pool="main",tenant="chat",kind="output"} 12"""),
        text
      )
      assert(
        text.contains("""fairweir_queue_wait_seconds_count{pool="main",tenant="chat"} 1"""),
        text
      )
      val bounds = "le=\"([^\"]+)\"".r.findAllMatchIn(text).map(_.group(1)).toVector
      assertEquals(bounds.last, "+Inf")
      assertEquals(bounds.init, bounds.init.sortBy(_.toDouble))
    }
