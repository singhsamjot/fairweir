package fairweir.gateway

import com.sun.net.httpserver.HttpExchange
import fairweir.gateway.Http.*

import java.io.{IOException, InputStream}
import java.net.URI
import java.net.http.HttpRequest.BodyPublishers
import java.net.http.HttpResponse.BodyHandlers
import java.net.http.{HttpClient, HttpRequest, HttpResponse}
import java.nio.charset.StandardCharsets.UTF_8
import java.security.MessageDigest
import java.time.Duration
import scala.annotation.tailrec
import scala.jdk.CollectionConverters.*
import scala.util.Using

/** An OpenAI-compatible proxy that decides when each request may go upstream. */
final class Gateway(config: GatewayConfig) extends AutoCloseable:
  import Gateway.*

  private val metrics = Metrics()
  private val keys = config.tenants.map(t => t.name -> digest(t.apiKey))
  private val client = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(10)).build()
  private val sharing = ShareRuntime.start(config)
  private val pools = sharing.pools

  val server: Server = serve(config.listen)(handle)
  val admin: Option[Server] = config.admin.map(serve(_)(handleAdmin))
  val shareUrl: Option[String] = sharing.url

  override def close(): Unit =
    pools.foreach((_, pool) => pool.close())
    sharing.close()
    server.close()
    admin.foreach(_.close())
    client.shutdownNow()

  private def handle(exchange: HttpExchange): Unit =
    if exchange.path == "/healthz" then respond(exchange, 200, "text/plain", "ok\n")
    else
      (authenticate(exchange), exchange.getRequestMethod, exchange.path) match
        case (None, _, _) =>
          fail(exchange, 401, "invalid_api_key", "send a tenant key as Authorization: Bearer <key>")
        case (Some(_), "GET", path @ "/v1/models")                => listModels(exchange, path)
        case (Some(tenant), "POST", path) if ScheduledPaths(path) =>
          schedule(exchange, tenant, path)
        case _ => fail(exchange, 404, "unsupported_path", "fairweir does not forward this path")

  private def handleAdmin(exchange: HttpExchange): Unit =
    try
      val snapshots = pools.map((_, pool) => pool.name -> pool.snapshot())
      exchange.path match
        case "/metrics" =>
          respond(exchange, 200, "text/plain; version=0.0.4", metrics.exposition(snapshots))
        case "/status" => respond(exchange, 200, "application/json", Status.render(snapshots))
        case _         => fail(exchange, 404, "not_found", "try /metrics or /status")
    catch
      case _: BoardUnreachable =>
        fail(
          exchange,
          503,
          "fairweir_board_unreachable",
          "the shared quota board is not reachable"
        )

  private def listModels(exchange: HttpExchange, path: String): Unit =
    reachUpstream(exchange, upstreamRequest(exchange, path).GET().build())
      .foreach(response => relay(exchange, response, UsageMeter.forContentType("")))

  private def schedule(exchange: HttpExchange, tenant: String, path: String): Unit =
    exchange.readBody(config.maxBodyBytes) match
      case None =>
        fail(exchange, 413, "body_too_large", s"the limit is ${config.maxBodyBytes} bytes")
      case Some(body) =>
        RequestShape.parse(body) match
          case Left(problem) => fail(exchange, 400, "invalid_request", problem)
          case Right(shape)  =>
            pools.find((p, _) => p.serves(shape.model)) match
              case None =>
                fail(exchange, 404, "model_not_found", s"no pool serves the model ${shape.model}")
              case Some((_, pool)) =>
                val request =
                  upstreamRequest(exchange, path).POST(BodyPublishers.ofByteArray(body)).build()
                val turn =
                  pool.acquire(tenant, shape.inputGuess, shape.maxOutput, patienceMs(exchange))
                val outcome = send(exchange, tenant, pool, request, turn, attempt = 1)
                metrics.finished(pool.name, tenant, outcome)
                if outcome == Outcome.CutOff then throw IncompleteResponse()

  @tailrec
  private def send(
      exchange: HttpExchange,
      tenant: String,
      pool: QuotaPool,
      request: HttpRequest,
      turn: Either[Refused, QuotaLease],
      attempt: Int
  ): Outcome = turn match
    case Left(refused) => turnAway(exchange, refused)
    case Right(lease)  =>
      forward(exchange, tenant, pool, request, lease, attempt) match
        case Forwarded.Done(outcome)   => outcome
        case Forwarded.Refused(waitMs) =>
          send(exchange, tenant, pool, request, lease.retryAfter(waitMs), attempt + 1)

  private def forward(
      exchange: HttpExchange,
      tenant: String,
      pool: QuotaPool,
      request: HttpRequest,
      lease: QuotaLease,
      attempt: Int
  ): Forwarded =
    try
      reachUpstream(exchange, request) match
        case None =>
          lease.abandon()
          Forwarded.Done(Outcome.UpstreamError)
        case Some(response) =>
          val header = (name: String) => response.headers.firstValue(name).toScalaOption
          lease.observeRemaining(
            header("x-ratelimit-remaining-tokens").flatMap(_.toDoubleOption),
            header("x-ratelimit-remaining-requests").flatMap(_.toDoubleOption)
          )
          if response.statusCode == 429 then
            metrics.refusedUpstream(pool.name)
            val body = Using.resource(response.body)(_.readNBytes(MaxErrorBytes))
            Throttling.retryDelayMs(header, body, attempt) match
              case Some(delay) if attempt < config.maxAttempts => Forwarded.Refused(delay)
              case delay                                       =>
                delay.foreach(lease.hold)
                lease.abandon()
                copyHeaders(exchange, response)
                respond(
                  exchange,
                  429,
                  header("content-type").getOrElse("text/plain"),
                  String(body, UTF_8)
                )
                Forwarded.Done(Outcome.UpstreamError)
          else
            metrics.waited(pool.name, tenant, lease.waitedMs)
            exchange.getResponseHeaders.set("x-fairweir-wait-ms", lease.waitedMs.toString)
            Forwarded.Done(answer(exchange, tenant, pool, response, lease))
    catch
      case e: Throwable =>
        lease.abandon()
        throw e

  private def answer(
      exchange: HttpExchange,
      tenant: String,
      pool: QuotaPool,
      response: HttpResponse[InputStream],
      lease: QuotaLease
  ): Outcome =
    val contentType = response.headers.firstValue("content-type").orElse("")
    val meter = UsageMeter.forContentType(contentType)
    val ended = relay(exchange, response, meter)
    if response.statusCode >= 400 then
      lease.abandon()
      Outcome.UpstreamError
    else
      val usage = meter.reported match
        case Some(reported) =>
          lease.settle(reported)
          reported
        case None => lease.settleWithOutput(meter.guessedOutput)
      metrics.used(pool.name, tenant, usage)
      ended

  /** The timeout OpenAI's SDKs announce. A caller that has given up must not cost quota later. */
  private def patienceMs(exchange: HttpExchange): Option[Long] =
    SdkTimeoutHeaders
      .flatMap(exchange.header(_).flatMap(_.toDoubleOption))
      .find(seconds => seconds > 0 && seconds < 1e6)
      .map(seconds => math.ceil(seconds * 1_000).toLong)

  private def turnAway(exchange: HttpExchange, refused: Refused): Outcome =
    val headers = exchange.getResponseHeaders
    headers.set("retry-after", Math.ceilDiv(refused.retryAfterMs, 1_000L).toString)
    headers.set("retry-after-ms", refused.retryAfterMs.toString)
    refused.reason match
      case Refusal.QueueFull =>
        fail(exchange, 429, "fairweir_queue_full", "your queue at the gateway is full")
        Outcome.QueueFull
      case Refusal.WaitedTooLong =>
        fail(exchange, 429, "fairweir_wait_timeout", "no quota became available in time")
        Outcome.WaitedTooLong
      case Refusal.BoardUnreachable =>
        fail(
          exchange,
          503,
          "fairweir_board_unreachable",
          "the shared quota board is not reachable"
        )
        Outcome.BoardUnreachable

  /** Sends the request, or answers 502 itself when the upstream cannot be reached. */
  private def reachUpstream(
      exchange: HttpExchange,
      request: HttpRequest
  ): Option[HttpResponse[InputStream]] =
    try Some(client.send(request, BodyHandlers.ofInputStream()))
    catch
      case e: IOException =>
        System.err.println(s"upstream unreachable: ${e.getClass.getSimpleName}: ${e.getMessage}")
        fail(exchange, 502, "upstream_unreachable", "the upstream did not answer")
        None

  /** Copies the response through as it arrives. */
  private def relay(
      exchange: HttpExchange,
      response: HttpResponse[InputStream],
      meter: UsageMeter
  ): Outcome =
    copyHeaders(exchange, response)
    val length = response.headers.firstValueAsLong("content-length").orElse(0L)
    Using.resource(response.body) { in =>
      val buffer = new Array[Byte](16 * 1024)
      @tailrec def pump(): Outcome =
        val read =
          try in.read(buffer)
          catch case _: IOException => BrokenUpstream
        if read == -1 then Outcome.Answered
        else if read == BrokenUpstream then Outcome.CutOff
        else
          meter.accept(buffer, read)
          val delivered =
            try
              exchange.getResponseBody.write(buffer, 0, read)
              exchange.getResponseBody.flush()
              true
            catch case _: IOException => false
          if delivered then pump() else Outcome.ClientGone
      try
        exchange.sendResponseHeaders(response.statusCode, length)
        pump()
      catch case _: IOException => Outcome.ClientGone
    }

  private def upstreamRequest(exchange: HttpExchange, path: String): HttpRequest.Builder =
    val builder = HttpRequest
      .newBuilder(URI.create(s"${config.upstream}$path"))
      .timeout(Duration.ofMillis(config.responseTimeout.toMillis))
    ForwardedHeaders.foreach(name => exchange.header(name).foreach(builder.header(name, _)))
    config.upstreamKey.foreach(key => builder.header("authorization", s"Bearer $key"))
    builder

  private def copyHeaders(exchange: HttpExchange, response: HttpResponse[InputStream]): Unit =
    for
      (name, values) <- response.headers.map.asScala
      if !name.startsWith(":") && !WithheldHeaders(name.toLowerCase)
      value <- values.asScala
    do exchange.getResponseHeaders.add(name, value)

  /** Compares against every key, so timing does not reveal which one came close. */
  private def authenticate(exchange: HttpExchange): Option[String] =
    exchange.header("authorization").filter(_.startsWith("Bearer ")).flatMap { value =>
      val presented = digest(value.drop("Bearer ".length).trim)
      keys.filter((_, expected) => MessageDigest.isEqual(presented, expected)).headOption.map(_._1)
    }

object Gateway:
  private enum Forwarded:
    case Done(outcome: Outcome)
    case Refused(waitMs: Long)

  private val ScheduledPaths =
    Set("/v1/chat/completions", "/v1/responses", "/v1/completions", "/v1/embeddings")
  private val ForwardedHeaders =
    Vector("content-type", "accept", "user-agent", "openai-beta", "idempotency-key")
  private val SdkTimeoutHeaders = Vector("x-stainless-read-timeout", "x-stainless-timeout")
  private val WithheldHeaders = Set(
    "connection",
    "keep-alive",
    "transfer-encoding",
    "content-length",
    "upgrade",
    "set-cookie",
    "openai-organization",
    "openai-project"
  )
  private val MaxErrorBytes = 64 * 1024
  private val BrokenUpstream = -2

  private def digest(key: String): Array[Byte] =
    MessageDigest.getInstance("SHA-256").digest(key.getBytes(UTF_8))

  extension [A](o: java.util.Optional[A])
    private def toScalaOption: Option[A] = if o.isPresent then Some(o.get) else None
