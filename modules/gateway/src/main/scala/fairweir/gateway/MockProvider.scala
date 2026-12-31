package fairweir.gateway

import com.sun.net.httpserver.HttpExchange
import fairweir.core.TokenBucket
import fairweir.gateway.Http.*

import java.nio.charset.StandardCharsets.UTF_8
import java.util.concurrent.atomic.AtomicInteger
import java.util.concurrent.locks.ReentrantLock

/** A stand-in for a hosted model API: it meters tokens per minute, refuses with 429 and a retry
  * delay, sends rate-limit headers, and streams when asked. It generates filler text.
  */
final class MockProvider(
    address: Address,
    tokensPerMinute: Double,
    burstSeconds: Double = 60,
    firstTokenMs: Long = 150,
    msPerToken: Double = 0.5
) extends AutoCloseable:
  private var bucket = TokenBucket.perMinute(tokensPerMinute, burstSeconds, now)
  private val accepted = AtomicInteger()
  private val refused = AtomicInteger()
  private val admitLock = ReentrantLock()

  val server: Server = serve(address)(handle)

  def acceptedCount: Int = accepted.get
  def refusedCount: Int = refused.get

  override def close(): Unit = server.close()

  private def now = System.nanoTime() / 1_000_000

  private def handle(exchange: HttpExchange): Unit =
    if exchange.path == "/v1/models" then
      respond(exchange, 200, "application/json", """{"object":"list","data":[{"id":"mock-1"}]}""")
    else if exchange.path == "/stats" then
      respond(
        exchange,
        200,
        "application/json",
        s"""{"accepted":${accepted.get},"refused":${refused.get}}"""
      )
    else
      val body = exchange.getRequestBody.readAllBytes()
      RequestShape.parse(body) match
        case Left(problem) => fail(exchange, 400, "invalid_request", problem)
        case Right(shape)  =>
          val output = shape.maxOutput.getOrElse(200L)
          val (waitMs, left) = admit(shape.inputGuess + output)
          val headers = exchange.getResponseHeaders
          headers.set("x-ratelimit-limit-tokens", tokensPerMinute.toLong.toString)
          headers.set("x-ratelimit-remaining-tokens", math.max(0L, left).toString)
          if waitMs > 0 then
            refused.incrementAndGet()
            headers.set("retry-after-ms", waitMs.toString)
            headers.set("retry-after", Math.ceilDiv(waitMs, 1_000L).toString)
            fail(exchange, 429, "rate_limit_exceeded", "tokens per minute limit reached")
          else
            accepted.incrementAndGet()
            answer(exchange, ujson.read(body), shape, output)

  private def admit(tokens: Long): (Long, Long) =
    admitLock.lock()
    try
      bucket = bucket.at(now)
      val wait = bucket.msUntil(tokens.toDouble)
      if wait == 0 then bucket = bucket.take(tokens.toDouble)
      (wait, bucket.level.toLong)
    finally admitLock.unlock()

  private def answer(
      exchange: HttpExchange,
      request: ujson.Value,
      shape: RequestShape,
      output: Long
  ): Unit =
    val usage = ujson.Obj(
      "prompt_tokens" -> shape.inputGuess.toDouble,
      "completion_tokens" -> output.toDouble,
      "total_tokens" -> (shape.inputGuess + output).toDouble
    )
    Thread.sleep(firstTokenMs)
    if request.obj.get("stream").contains(ujson.True) then
      val reportUsage = request.obj
        .get("stream_options")
        .flatMap(_.objOpt)
        .flatMap(_.get("include_usage"))
        .contains(ujson.True)
      stream(exchange, shape.model, output, Option.when(reportUsage)(usage))
    else
      Thread.sleep((output * msPerToken).toLong)
      val message = ujson.Obj("role" -> "assistant", "content" -> "word " * output.toInt)
      val choice = ujson.Obj("index" -> 0, "message" -> message, "finish_reason" -> "stop")
      val reply = ujson.Obj(
        "id" -> "mock",
        "object" -> "chat.completion",
        "model" -> shape.model,
        "choices" -> ujson.Arr(choice),
        "usage" -> usage
      )
      respond(exchange, 200, "application/json", reply.render())

  private def stream(
      exchange: HttpExchange,
      model: String,
      output: Long,
      usage: Option[ujson.Value]
  ): Unit =
    exchange.getResponseHeaders.set("content-type", "text/event-stream")
    exchange.sendResponseHeaders(200, 0)
    val out = exchange.getResponseBody
    def event(data: String): Unit =
      out.write(s"data: $data\n\n".getBytes(UTF_8))
      out.flush()
    def chunk(choices: ujson.Arr, extra: (String, ujson.Value)*): String =
      val fields = Seq[(String, ujson.Value)](
        "id" -> "mock",
        "object" -> "chat.completion.chunk",
        "model" -> model,
        "choices" -> choices
      )
      ujson.Obj.from(fields ++ extra).render()
    (1L to output).foreach { _ =>
      event(chunk(ujson.Arr(ujson.Obj("index" -> 0, "delta" -> ujson.Obj("content" -> "word")))))
      if msPerToken >= 1 then Thread.sleep(msPerToken.toLong)
    }
    usage.foreach(u => event(chunk(ujson.Arr(), "usage" -> u)))
    event("[DONE]")
