package fairweir.gateway

import com.sun.net.httpserver.HttpExchange
import fairweir.core.{Rejection, Snapshot, TenantSnapshot}
import fairweir.gateway.Http.*

import java.net.URI
import java.net.http.HttpClient
import java.net.http.HttpRequest.BodyPublishers
import java.net.http.HttpResponse.BodyHandlers
import java.nio.charset.StandardCharsets.UTF_8
import java.security.MessageDigest
import java.time.Duration
import java.util.concurrent.locks.ReentrantLock

/** The board cannot be reached. A joining copy must refuse work rather than spend the quota alone.
  */
final class BoardUnreachable(cause: Throwable)
    extends RuntimeException("the shared quota board is not reachable", cause)

/** How a gateway copy talks to the hub that owns the quota. */
trait ShareLink extends AutoCloseable:
  def join(instance: String): Unit
  def heartbeat(instance: String): Unit
  def leave(instance: String): Unit
  def offer(
      instance: String,
      pool: String,
      tenant: String,
      cost: Long,
      deadline: Long
  ): Either[Rejection, Long]
  def await(pool: String, id: Long, timeoutMs: Long): Option[Boolean]
  def settle(pool: String, id: Long, tokens: Long): Unit
  def cancel(pool: String, id: Long): Unit
  def requeue(pool: String, id: Long): Unit
  def pauseUntil(pool: String, time: Long): Unit
  def observeRemaining(pool: String, tokens: Option[Double], requests: Option[Double]): Unit
  def snapshot(pool: String): Snapshot
  def drainEstimateMs(pool: String, tenant: String): Option[Long]
  def now: Long

/** Talks to hubs in this process. The copy that hosts the board uses this. */
final class LocalShareLink(hubs: Map[String, ShareHub]) extends ShareLink:
  private def hub(pool: String): ShareHub =
    hubs.getOrElse(pool, throw IllegalArgumentException(s"unknown pool $pool"))

  def join(instance: String): Unit = hubs.valuesIterator.foreach(_.join(instance))
  def heartbeat(instance: String): Unit = hubs.valuesIterator.foreach(_.heartbeat(instance))
  def leave(instance: String): Unit = hubs.valuesIterator.foreach(_.leave(instance))

  def offer(
      instance: String,
      pool: String,
      tenant: String,
      cost: Long,
      deadline: Long
  ): Either[Rejection, Long] = hub(pool).offer(instance, tenant, cost, deadline)

  def await(pool: String, id: Long, timeoutMs: Long): Option[Boolean] =
    hub(pool).await(id, timeoutMs)

  def settle(pool: String, id: Long, tokens: Long): Unit = hub(pool).settle(id, tokens)
  def cancel(pool: String, id: Long): Unit = hub(pool).cancel(id)
  def requeue(pool: String, id: Long): Unit = hub(pool).requeue(id)
  def pauseUntil(pool: String, time: Long): Unit = hub(pool).pauseUntil(time)
  def observeRemaining(pool: String, tokens: Option[Double], requests: Option[Double]): Unit =
    hub(pool).observeRemaining(tokens, requests)
  def snapshot(pool: String): Snapshot = hub(pool).snapshot()
  def drainEstimateMs(pool: String, tenant: String): Option[Long] =
    hub(pool).drainEstimateMs(tenant)
  def now: Long = hubs.valuesIterator.next().now
  def close(): Unit = ()

/** Serves the hubs over HTTP so another process can join. */
final class ShareServer(
    hubs: Map[String, ShareHub],
    address: Address,
    key: Option[String]
) extends AutoCloseable:
  private val expected = key.map(ShareServer.digest)
  val server: Server = serve(address)(handle)

  def close(): Unit = server.close()

  private def handle(exchange: HttpExchange): Unit =
    if !authorized(exchange) then
      fail(exchange, 401, "invalid_share_key", "send the share key as Authorization: Bearer <key>")
    else if exchange.getRequestMethod != "POST" then
      fail(exchange, 405, "method_not_allowed", "share calls are POST")
    else
      exchange.readBody(16_384) match
        case None       => fail(exchange, 413, "body_too_large", "the share request is too large")
        case Some(body) =>
          try reply(exchange, ujson.read(body))
          catch
            case _: IllegalArgumentException =>
              fail(exchange, 404, "unknown_pool", "no such pool on this board")
            case _: ujson.ParsingFailedException | _: ujson.Value.InvalidData =>
              fail(exchange, 400, "invalid_request", "the body must be a JSON object")

  private def reply(exchange: HttpExchange, json: ujson.Value): Unit =
    val pool = json.obj.get("pool").flatMap(_.strOpt)
    def hub = pool.flatMap(hubs.get).getOrElse(throw IllegalArgumentException("pool"))
    def instance = json("instance").str
    def id = json("id").num.toLong
    exchange.path match
      case "/share/v1/join" =>
        hubs.valuesIterator.foreach(_.join(instance))
        ok(exchange)
      case "/share/v1/heartbeat" =>
        hubs.valuesIterator.foreach(_.heartbeat(instance))
        ok(exchange)
      case "/share/v1/leave" =>
        hubs.valuesIterator.foreach(_.leave(instance))
        ok(exchange)
      case "/share/v1/offer" =>
        hub.offer(
          instance,
          json("tenant").str,
          json("cost").num.toLong,
          json("deadline").num.toLong
        ) match
          case Left(Rejection.QueueFull) => fail(exchange, 429, "fairweir_queue_full", "queue full")
          case Left(Rejection.UnknownTenant) =>
            fail(exchange, 400, "unknown_tenant", "unknown tenant")
          case Right(ticket) =>
            respond(exchange, 200, "application/json", ujson.Obj("id" -> ticket.toDouble).render())
      case "/share/v1/await" =>
        val state = hub.await(id, json("timeoutMs").num.toLong) match
          case Some(true)  => "admitted"
          case Some(false) => "expired"
          case None        => "pending"
        respond(exchange, 200, "application/json", ujson.Obj("state" -> state).render())
      case "/share/v1/settle" =>
        hub.settle(id, json("tokens").num.toLong)
        ok(exchange)
      case "/share/v1/cancel" =>
        hub.cancel(id)
        ok(exchange)
      case "/share/v1/requeue" =>
        hub.requeue(id)
        ok(exchange)
      case "/share/v1/pause" =>
        hub.pauseUntil(json("until").num.toLong)
        ok(exchange)
      case "/share/v1/observe" =>
        hub.observeRemaining(optionalNumber(json, "tokens"), optionalNumber(json, "requests"))
        ok(exchange)
      case "/share/v1/snapshot" =>
        respond(
          exchange,
          200,
          "application/json",
          ShareServer.snapshotJson(hub.snapshot()).render()
        )
      case "/share/v1/drain" =>
        val estimate = hub.drainEstimateMs(json("tenant").str)
        respond(
          exchange,
          200,
          "application/json",
          ujson
            .Obj("retryAfterMs" -> estimate.fold(ujson.Null)(v => ujson.Num(v.toDouble)))
            .render()
        )
      case "/share/v1/now" =>
        respond(
          exchange,
          200,
          "application/json",
          ujson.Obj("now" -> hubs.valuesIterator.next().now.toDouble).render()
        )
      case _ => fail(exchange, 404, "not_found", "unknown share path")

  private def authorized(exchange: HttpExchange): Boolean =
    expected match
      case None       => true
      case Some(want) =>
        exchange.header("authorization").filter(_.startsWith("Bearer ")).exists { value =>
          MessageDigest.isEqual(want, ShareServer.digest(value.drop("Bearer ".length).trim))
        }

  private def ok(exchange: HttpExchange): Unit =
    respond(exchange, 200, "application/json", """{"ok":true}""")

  private def optionalNumber(json: ujson.Value, name: String): Option[Double] =
    json.obj.get(name).flatMap {
      case ujson.Null => None
      case other      => other.numOpt
    }

/** Calls a board hosted by another process. */
final class HttpShareLink(baseUrl: String, key: Option[String]) extends ShareLink:
  @volatile private var client = newClient()
  private val root = baseUrl.stripSuffix("/")
  private val clientLock = ReentrantLock()

  private def newClient(): HttpClient =
    HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(5)).build()

  private def resetClient(): Unit =
    clientLock.lock()
    try
      val previous = client
      client = newClient()
      previous.shutdownNow()
    finally clientLock.unlock()

  def join(instance: String): Unit = post("/share/v1/join", ujson.Obj("instance" -> instance))
  def heartbeat(instance: String): Unit =
    post("/share/v1/heartbeat", ujson.Obj("instance" -> instance))
  def leave(instance: String): Unit = post("/share/v1/leave", ujson.Obj("instance" -> instance))

  def offer(
      instance: String,
      pool: String,
      tenant: String,
      cost: Long,
      deadline: Long
  ): Either[Rejection, Long] =
    val response = send(
      "/share/v1/offer",
      ujson.Obj(
        "instance" -> instance,
        "pool" -> pool,
        "tenant" -> tenant,
        "cost" -> cost.toDouble,
        "deadline" -> deadline.toDouble
      )
    )
    response.statusCode match
      case 200   => Right(ujson.read(response.body)("id").num.toLong)
      case 429   => Left(Rejection.QueueFull)
      case 400   => Left(Rejection.UnknownTenant)
      case other =>
        throw IllegalStateException(s"share offer failed with $other: ${response.body}")

  def await(pool: String, id: Long, timeoutMs: Long): Option[Boolean] =
    val response = send(
      "/share/v1/await",
      ujson.Obj("pool" -> pool, "id" -> id.toDouble, "timeoutMs" -> timeoutMs.toDouble),
      timeoutMs + 5_000
    )
    ujson.read(response.body)("state").str match
      case "admitted" => Some(true)
      case "expired"  => Some(false)
      case _          => None

  def settle(pool: String, id: Long, tokens: Long): Unit =
    post(
      "/share/v1/settle",
      ujson.Obj("pool" -> pool, "id" -> id.toDouble, "tokens" -> tokens.toDouble)
    )
  def cancel(pool: String, id: Long): Unit = post("/share/v1/cancel", ticket(pool, id))
  def requeue(pool: String, id: Long): Unit = post("/share/v1/requeue", ticket(pool, id))
  def pauseUntil(pool: String, time: Long): Unit =
    post("/share/v1/pause", ujson.Obj("pool" -> pool, "until" -> time.toDouble))
  def observeRemaining(pool: String, tokens: Option[Double], requests: Option[Double]): Unit =
    post(
      "/share/v1/observe",
      ujson.Obj(
        "pool" -> pool,
        "tokens" -> tokens.fold(ujson.Null)(ujson.Num(_)),
        "requests" -> requests.fold(ujson.Null)(ujson.Num(_))
      )
    )
  def snapshot(pool: String): Snapshot =
    ShareServer.snapshotFrom(ujson.read(post("/share/v1/snapshot", ujson.Obj("pool" -> pool))))
  def drainEstimateMs(pool: String, tenant: String): Option[Long] =
    val json = ujson.read(
      post("/share/v1/drain", ujson.Obj("pool" -> pool, "tenant" -> tenant))
    )
    json("retryAfterMs") match
      case ujson.Null => None
      case other      => Some(other.num.toLong)
  def now: Long = ujson.read(post("/share/v1/now", ujson.Obj())).apply("now").num.toLong

  def close(): Unit = client.shutdownNow()

  private def ticket(pool: String, id: Long) =
    ujson.Obj("pool" -> pool, "id" -> id.toDouble)

  private def post(path: String, body: ujson.Obj): String =
    val response = send(path, body)
    if response.statusCode != 200 then
      throw IllegalStateException(
        s"share $path failed with ${response.statusCode}: ${response.body}"
      )
    response.body

  private def send(
      path: String,
      body: ujson.Obj,
      timeoutMs: Long = 15_000
  ): java.net.http.HttpResponse[String] =
    val builder = java.net.http.HttpRequest
      .newBuilder(URI.create(root + path))
      .timeout(Duration.ofMillis(timeoutMs))
      .header("content-type", "application/json")
      .POST(BodyPublishers.ofString(body.render()))
    key.foreach(value => builder.header("authorization", s"Bearer $value"))
    val request = builder.build()
    try client.send(request, BodyHandlers.ofString())
    catch
      case _: java.io.IOException =>
        // A board restart leaves idle connections that never answer. Drop them and try once more.
        resetClient()
        try client.send(request, BodyHandlers.ofString())
        catch case second: java.io.IOException => throw BoardUnreachable(second)
      case e: InterruptedException =>
        Thread.currentThread.interrupt()
        throw e

object ShareServer:
  private def digest(key: String): Array[Byte] =
    MessageDigest.getInstance("SHA-256").digest(key.getBytes(UTF_8))

  def snapshotJson(snapshot: Snapshot): ujson.Obj =
    ujson.Obj(
      "tokensAvailable" -> snapshot.tokensAvailable.fold(ujson.Null)(ujson.Num(_)),
      "requestsAvailable" -> snapshot.requestsAvailable.fold(ujson.Null)(ujson.Num(_)),
      "pausedForMs" -> snapshot.pausedForMs.toDouble,
      "tenants" -> ujson.Arr.from(snapshot.tenants.map { t =>
        ujson.Obj(
          "name" -> t.name,
          "weight" -> t.weight,
          "queued" -> t.queued.toDouble,
          "inFlight" -> t.inFlight.toDouble,
          "tokensServed" -> t.tokensServed.toDouble
        )
      })
    )

  def snapshotFrom(json: ujson.Value): Snapshot =
    Snapshot(
      tenants = json("tenants").arr.toVector.map { t =>
        TenantSnapshot(
          t("name").str,
          t("weight").num,
          t("queued").num.toInt,
          t("inFlight").num.toInt,
          t("tokensServed").num.toLong
        )
      },
      tokensAvailable = optional(json, "tokensAvailable"),
      requestsAvailable = optional(json, "requestsAvailable"),
      pausedForMs = json("pausedForMs").num.toLong
    )

  private def optional(json: ujson.Value, name: String): Option[Double] =
    json(name) match
      case ujson.Null => None
      case other      => Some(other.num)
