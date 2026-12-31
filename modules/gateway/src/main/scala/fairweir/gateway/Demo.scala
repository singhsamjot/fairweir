package fairweir.gateway

import fairweir.core.{Limits, TenantPolicy}
import fairweir.sim.Simulation.percentile

import java.net.URI
import java.net.http.HttpRequest.BodyPublishers
import java.net.http.HttpResponse.BodyHandlers
import java.net.http.{HttpClient, HttpRequest}
import java.util.concurrent.{ConcurrentLinkedQueue, Executors}
import scala.annotation.tailrec
import scala.concurrent.duration.*
import scala.jdk.CollectionConverters.*
import scala.util.Using

/** Runs a batch job and a chat product against two identical mock providers at the same time: one
  * side calls its provider directly, the other goes through a real gateway. Everything is HTTP on
  * loopback, so the numbers are measured, not simulated.
  */
object Demo:
  private val TokensPerMinute = 600_000
  private val BurstSeconds = 4.0
  private val PromptTokens = 1_500
  private val OutputTokens = 500
  private val BatchWorkers = 24
  private val ChatInterval = 1.second
  private val ChatKey = "demo-chat-key-0001"
  private val BatchKey = "demo-batch-key-0001"

  private final case class Call(tenant: String, answered: Boolean, tookMs: Long, inTime: Boolean)

  private final case class Side(label: String, calls: Vector[Call], refusals: Int):
    def of(tenant: String): Vector[Call] = calls.filter(_.tenant == tenant)

  def run(duration: FiniteDuration): Unit =
    println(
      s"One quota of $TokensPerMinute tokens per minute, shared for ${duration.toSeconds} s by:"
    )
    println(s"  batch  $BatchWorkers workers sending 2,000-token requests without a pause")
    println(s"  chat   one 2,000-token request per second, a fifth of the quota\n")
    val sides = Using.Manager { use =>
      val direct = use(MockProvider(loopback, TokensPerMinute, BurstSeconds))
      val shared = use(MockProvider(loopback, TokensPerMinute, BurstSeconds))
      val gateway = use(Gateway(config(shared.server.baseUrl)))
      val executor = use(Executors.newVirtualThreadPerTaskExecutor())
      val runs = Vector(
        executor.submit(() => traffic(direct.server.baseUrl, duration)),
        executor.submit(() => traffic(gateway.server.baseUrl, duration))
      ).map(_.get())
      Vector(
        Side("straight to the provider", runs(0), direct.refusedCount),
        Side("through fairweir", runs(1), shared.refusedCount)
      )
    }.get
    report(sides)

  private def loopback = Address("127.0.0.1", 0)

  private def config(upstream: String) = GatewayConfig(
    listen = loopback,
    admin = None,
    upstream = URI.create(upstream),
    upstreamKey = None,
    responseTimeout = 1.minute,
    maxAttempts = 3,
    maxBodyBytes = 1 << 20,
    tenants = Vector(
      TenantConfig("batch", BatchKey, TenantPolicy()),
      TenantConfig("chat", ChatKey, TenantPolicy())
    ),
    pools = Vector(
      PoolConfig(
        "mock",
        Vector("mock-1"),
        Limits(Some(TokensPerMinute), burstSeconds = BurstSeconds, cushion = 0.1)
      )
    )
  )

  private def traffic(baseUrl: String, duration: FiniteDuration): Vector[Call] =
    val calls = ConcurrentLinkedQueue[Call]()
    val stopAt = duration.fromNow
    val client = HttpClient.newHttpClient()
    Using.resource(Executors.newVirtualThreadPerTaskExecutor()) { executor =>
      (1 to BatchWorkers).foreach { _ =>
        executor.submit(
          (
              () =>
                while stopAt.hasTimeLeft() do
                  calls.add(call(client, baseUrl, "batch", BatchKey, stopAt))
          ): Runnable
        )
      }
      Thread.sleep(ChatInterval.toMillis)
      while stopAt.hasTimeLeft() do
        executor.submit((() => calls.add(call(client, baseUrl, "chat", ChatKey, stopAt))): Runnable)
        Thread.sleep(ChatInterval.toMillis)
    }
    client.close()
    calls.asScala.toVector

  /** One logical request, retried twice on 429 after the delay the server asks for. That is what
    * the official OpenAI SDKs do by default.
    */
  private def call(
      client: HttpClient,
      baseUrl: String,
      tenant: String,
      key: String,
      stopAt: Deadline
  ): Call =
    val body = ujson.Obj(
      "model" -> "mock-1",
      "max_tokens" -> OutputTokens,
      "messages" -> ujson.Arr(
        ujson.Obj("role" -> "user", "content" -> "text " * (PromptTokens * 4 / 5))
      )
    )
    val request = HttpRequest
      .newBuilder(URI.create(s"$baseUrl/v1/chat/completions"))
      .header("content-type", "application/json")
      .header("authorization", s"Bearer $key")
      .POST(BodyPublishers.ofString(body.render()))
      .build()
    val started = System.nanoTime()

    @tailrec def attempt(retriesLeft: Int): Boolean =
      val response = client.send(request, BodyHandlers.ofString())
      if response.statusCode == 200 then true
      else if response.statusCode != 429 || retriesLeft == 0 then false
      else
        val delay = response.headers.firstValueAsLong("retry-after-ms").orElse(500L)
        Thread.sleep((delay * (1 + 0.25 * math.random())).toLong)
        attempt(retriesLeft - 1)

    val answered = attempt(retriesLeft = 2)
    Call(tenant, answered, (System.nanoTime() - started) / 1_000_000, stopAt.hasTimeLeft())

  private def report(sides: Vector[Side]): Unit =
    val header = Vector("", "chat answered", "chat p95", "batch answered", "batch gave up", "429s")
    val rows = sides.map { side =>
      val chat = side.of("chat")
      // Work that finishes after the window would credit the queue with extra quota.
      val batch = side.of("batch").filter(_.inTime)
      val times = chat.filter(_.answered).map(_.tookMs).sorted
      Vector(
        side.label,
        s"${times.size} of ${chat.size}",
        if times.isEmpty then "-" else f"${percentile(times, 0.95) / 1000.0}%.1f s",
        batch.count(_.answered).toString,
        batch.count(!_.answered).toString,
        side.refusals.toString
      )
    }
    val widths = (header +: rows).transpose.map(_.map(_.length).max)
    (header +: rows).foreach { row =>
      val first = row.head.padTo(widths.head, ' ')
      val rest = row.tail.zip(widths.tail).map((cell, w) => " " * (w - cell.length) + cell)
      println((first +: rest).mkString("  "))
    }
    println("\n429s are refusals sent by the provider. Chat p95 is the full response time.")
