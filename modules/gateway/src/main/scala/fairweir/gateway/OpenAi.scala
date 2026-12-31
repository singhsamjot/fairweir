package fairweir.gateway

import fairweir.core.Usage

import java.io.ByteArrayOutputStream
import java.nio.charset.StandardCharsets.UTF_8
import java.time.format.DateTimeFormatter
import java.time.{Duration, Instant, ZonedDateTime}
import scala.util.Try

/** The parts of an OpenAI-style request that scheduling needs. */
final case class RequestShape(model: String, inputGuess: Long, maxOutput: Option[Long])

object RequestShape:
  private val CharsPerToken = 4
  private val TokensPerAttachment = 1_000L
  private val OutputLimits = Vector("max_completion_tokens", "max_output_tokens", "max_tokens")
  private val PromptFields =
    Vector("messages", "input", "prompt", "instructions", "tools", "functions", "response_format")

  def parse(body: Array[Byte]): Either[String, RequestShape] =
    Try(ujson.read(body)).toOption.flatMap(_.objOpt) match
      case None       => Left("the body must be a JSON object")
      case Some(json) =>
        json.get("model").flatMap(_.strOpt).filter(_.nonEmpty) match
          case None        => Left("the body must name a model")
          case Some(model) =>
            val guess = PromptFields.flatMap(json.get).map(tokens).sum
            val limit = OutputLimits.flatMap(json.get).flatMap(_.numOpt).headOption
            Right(RequestShape(model, math.max(1L, guess), limit.map(_.toLong).filter(_ > 0)))

  private def tokens(value: ujson.Value): Long =
    def characters(v: ujson.Value): Long = v match
      case ujson.Str(s) if isAttachment(s) => TokensPerAttachment * CharsPerToken
      case ujson.Str(s)                    => s.length
      case ujson.Arr(items)                => items.iterator.map(characters).sum
      case ujson.Obj(fields) => fields.iterator.map((k, v) => k.length + characters(v)).sum
      case _                 => 1L
    Math.ceilDiv(characters(value), CharsPerToken)

  // Images and audio arrive as base64. Counting their characters would overstate them hugely.
  private def isAttachment(s: String) =
    s.startsWith("data:") || (s.length > 2_000 && !s.exists(_.isWhitespace))

/** Watches a response go by and works out how many tokens it used. */
trait UsageMeter:
  def accept(bytes: Array[Byte], length: Int): Unit
  def reported: Option[Usage]

  /** Output tokens guessed from the text seen so far. */
  def guessedOutput: Long

object UsageMeter:
  private val MaxBuffered = 32 * 1024 * 1024

  def forContentType(contentType: String): UsageMeter =
    if contentType.startsWith("text/event-stream") then EventStream() else Document()

  private[gateway] def usageIn(json: ujson.Value): Option[Usage] =
    for
      root <- json.objOpt
      usage <- root
        .get("usage")
        .flatMap(_.objOpt)
        .orElse(root.get("response").flatMap(_.objOpt).flatMap(_.get("usage")).flatMap(_.objOpt))
      input <- usage.get("prompt_tokens").orElse(usage.get("input_tokens")).flatMap(_.numOpt)
    yield
      val output = usage.get("completion_tokens").orElse(usage.get("output_tokens"))
      Usage(input.toLong, output.flatMap(_.numOpt).fold(0L)(_.toLong))

  private final class Document extends UsageMeter:
    private val buffer = ByteArrayOutputStream()

    def accept(bytes: Array[Byte], length: Int): Unit =
      if buffer.size + length <= MaxBuffered then buffer.write(bytes, 0, length)

    def reported: Option[Usage] = Try(ujson.read(buffer.toByteArray)).toOption.flatMap(usageIn)

    def guessedOutput: Long = 0L

  private final class EventStream extends UsageMeter:
    private val line = ByteArrayOutputStream()
    private var usage = Option.empty[Usage]
    private var characters = 0L

    def accept(bytes: Array[Byte], length: Int): Unit =
      var start = 0
      for i <- 0 until length if bytes(i) == '\n' do
        line.write(bytes, start, i - start)
        endLine()
        start = i + 1
      if line.size + length - start <= MaxBuffered then line.write(bytes, start, length - start)

    def reported: Option[Usage] = usage

    def guessedOutput: Long = Math.ceilDiv(characters, 4)

    private def endLine(): Unit =
      val text = line.toString(UTF_8)
      line.reset()
      if text.startsWith("data:") then
        Try(ujson.read(text.drop(5).trim)).toOption.foreach { event =>
          usage = usageIn(event).orElse(usage)
          characters += deltaCharacters(event)
        }

    private def deltaCharacters(event: ujson.Value): Long =
      def length(v: ujson.Value): Long = v match
        case ujson.Str(s)      => s.length
        case ujson.Arr(items)  => items.iterator.map(length).sum
        case ujson.Obj(fields) =>
          fields.iterator.filterNot((k, _) => Metadata(k)).map((_, v) => length(v)).sum
        case _ => 0L
      val root = event.objOpt
      val choices = root.flatMap(_.get("choices")).flatMap(_.arrOpt).toVector.flatten
      choices.flatMap(_.objOpt).flatMap(_.get("delta")).map(length).sum +
        root.flatMap(_.get("delta")).fold(0L)(length)

    private val Metadata = Set("role", "id", "type")

object Throttling:
  private val Permanent =
    Set("insufficient_quota", "billing_hard_limit_reached", "billing_not_active")

  /** How long to hold back after a 429, or None when waiting cannot help. */
  def retryDelayMs(
      header: String => Option[String],
      body: Array[Byte],
      attempt: Int,
      now: Instant = Instant.now()
  ): Option[Long] =
    if header("x-should-retry").contains("false") || errorCode(body).exists(Permanent) then None
    else
      val asked = header("retry-after-ms")
        .flatMap(_.toDoubleOption)
        .orElse(header("retry-after").flatMap(seconds(_, now)).map(_ * 1_000))
        .filter(ms => ms >= 0 && !ms.isInfinite)
      Some(
        asked.fold(math.min(8_000L, 500L << math.min(attempt - 1, 4)))(ms => math.ceil(ms).toLong)
      )

  private def seconds(value: String, now: Instant): Option[Double] =
    value.toDoubleOption.orElse(
      Try(ZonedDateTime.parse(value, DateTimeFormatter.RFC_1123_DATE_TIME).toInstant).toOption
        .map(at => math.max(0L, Duration.between(now, at).toMillis) / 1_000.0)
    )

  private def errorCode(body: Array[Byte]): Option[String] =
    for
      json <- Try(ujson.read(body)).toOption
      root <- json.objOpt
      error <- root.get("error").flatMap(_.objOpt)
      code <- error.get("code").flatMap(_.strOpt)
    yield code
