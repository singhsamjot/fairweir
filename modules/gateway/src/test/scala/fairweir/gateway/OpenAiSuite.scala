package fairweir.gateway

import fairweir.core.Usage
import munit.FunSuite

import java.time.Instant

class OpenAiSuite extends FunSuite:
  private def shape(json: String) = RequestShape.parse(json.getBytes)

  test("reads the model, a prompt size and the output limit"):
    val body =
      s"""{"model":"m","max_tokens":50,"messages":[{"role":"user","content":"${"a" * 400}"}]}"""
    val parsed = shape(body).toOption.get
    assertEquals(parsed.model, "m")
    assertEquals(parsed.maxOutput, Some(50L))
    assert(parsed.inputGuess >= 100 && parsed.inputGuess < 110, parsed.toString)

  test("understands the output limits of each endpoint"):
    for field <- List("max_tokens", "max_completion_tokens", "max_output_tokens") do
      assertEquals(shape(s"""{"model":"m","$field":7}""").map(_.maxOutput), Right(Some(7L)))

  test("does not count an inline image by its encoded size"):
    val image = "data:image/png;base64," + "A" * 400_000
    val body =
      s"""{"model":"m","messages":[{"content":[{"type":"image_url","image_url":{"url":"$image"}}]}]}"""
    assert(shape(body).toOption.get.inputGuess < 1_100)

  test("rejects bodies it cannot schedule"):
    for body <- List("", "nonsense", "[]", "{}", """{"model":3}""", """{"model":""}""") do
      assert(shape(body).isLeft, body)

  private def feed(contentType: String, text: String, size: Int) =
    val meter = UsageMeter.forContentType(contentType)
    text.getBytes.grouped(size).foreach(chunk => meter.accept(chunk, chunk.length))
    meter

  test("finds usage in a stream however it is cut up"):
    val text =
      "data: {\"choices\":[{\"delta\":{\"role\":\"assistant\",\"content\":\"héllo\"}}]}\r\n\r\n" +
        "data: {\"choices\":[],\"usage\":{\"prompt_tokens\":11,\"completion_tokens\":5}}\n\ndata: [DONE]\n\n"
    for size <- List(1, 2, 7, 64, 10_000) do
      assertEquals(
        feed("text/event-stream", text, size).reported,
        Some(Usage(11, 5)),
        s"size $size"
      )

  test("finds usage in Responses API streams and documents"):
    val event =
      """data: {"type":"response.completed","response":{"usage":{"input_tokens":3,"output_tokens":4}}}"""
    assertEquals(feed("text/event-stream", event + "\n\n", 9).reported, Some(Usage(3, 4)))
    val document = """{"usage":{"input_tokens":3,"output_tokens":4}}"""
    assertEquals(feed("application/json", document, 9).reported, Some(Usage(3, 4)))

  test("embeddings report input only"):
    val meter = feed("application/json", """{"usage":{"prompt_tokens":8,"total_tokens":8}}""", 5)
    assertEquals(meter.reported, Some(Usage(8, 0)))

  test("guesses output from streamed text when usage is missing"):
    val chunk =
      """data: {"choices":[{"delta":{"role":"assistant","content":"12345678"}}]}""" + "\n\n"
    val meter = feed("text/event-stream; charset=utf-8", chunk * 10, 13)
    assertEquals(meter.reported, None)
    assertEquals(meter.guessedOutput, 20L)
    val delta = """data: {"type":"response.output_text.delta","delta":"1234"}""" + "\n\n"
    assertEquals(feed("text/event-stream", delta * 4, 13).guessedOutput, 4L)

  private val now = Instant.parse("2026-01-01T00:00:00Z")
  private def delay(headers: Map[String, String], body: String = "{}", attempt: Int = 1) =
    Throttling.retryDelayMs(headers.get, body.getBytes, attempt, now)

  test("prefers the most precise retry delay on offer"):
    assertEquals(delay(Map("retry-after-ms" -> "120.5", "retry-after" -> "9")), Some(121L))
    assertEquals(delay(Map("retry-after" -> "2")), Some(2_000L))
    assertEquals(delay(Map("retry-after" -> "Thu, 01 Jan 2026 00:00:03 GMT")), Some(3_000L))

  test("backs off on its own when there is no usable delay"):
    assertEquals(delay(Map.empty), Some(500L))
    assertEquals(delay(Map("retry-after" -> "soon"), attempt = 3), Some(2_000L))
    assertEquals(delay(Map("retry-after" -> "-5"), attempt = 50), Some(8_000L))

  test("does not wait for errors that time cannot fix"):
    assertEquals(delay(Map.empty, """{"error":{"code":"insufficient_quota"}}"""), None)
    assertEquals(delay(Map("x-should-retry" -> "false", "retry-after" -> "1")), None)
