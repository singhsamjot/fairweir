package fairweir.gateway

import com.sun.net.httpserver.{HttpExchange, HttpServer}

import java.io.IOException
import java.net.InetSocketAddress
import java.nio.charset.StandardCharsets.UTF_8
import java.util.concurrent.Executors
import java.util.concurrent.atomic.AtomicInteger
import scala.concurrent.duration.*
import scala.util.control.NonFatal

/** Small helpers around the JDK's HTTP server.
  *
  * Each request runs on its own platform thread. On Java 21 the JDK server reads and writes sockets
  * while holding monitors, which pins a virtual thread to its carrier. A burst of concurrent
  * requests can then occupy every carrier, so a handler that is only sleeping or waiting on the
  * upstream does not resume and the caller hits its timeout.
  */
object Http:
  // Read once, when the server classes load. Without it small streamed chunks are held back.
  System.setProperty("sun.net.httpserver.nodelay", "true")

  private val Grace = 8.seconds

  /** Thrown when a response cannot be completed. The connection is dropped, so the caller sees an
    * error instead of what looks like the regular end of a stream.
    */
  final class IncompleteResponse extends Exception("the response could not be completed")

  final class Server(underlying: HttpServer, val address: Address, active: AtomicInteger)
      extends AutoCloseable:
    def baseUrl: String = s"http://${address.host}:${address.port}"

    /** Gives running requests a moment to finish. In testing, the JDK's own `stop(delay)` waited
      * the full delay after callers had hung up, so running requests are counted here.
      */
    override def close(): Unit =
      val deadline = Grace.fromNow
      while active.get > 0 && deadline.hasTimeLeft() do Thread.sleep(20)
      underlying.stop(0)

  def serve(address: Address)(handler: HttpExchange => Unit): Server =
    val active = AtomicInteger()
    val executor = Executors.newThreadPerTaskExecutor(
      Thread.ofPlatform().daemon().name("fairweir-http-", 0).factory()
    )
    val server = HttpServer.create(InetSocketAddress(address.host, address.port), 1024)
    server.setExecutor(executor)
    server.createContext(
      "/",
      exchange =>
        active.incrementAndGet()
        try
          handler(exchange)
          exchange.close()
        catch
          case e: IncompleteResponse => throw e
          case NonFatal(e)           =>
            System.err.println(s"unhandled error: ${e.getClass.getSimpleName}: ${e.getMessage}")
            // -1 means no response has been started yet.
            if exchange.getResponseCode == -1 then
              fail(exchange, 500, "internal_error", "the gateway failed to handle the request")
            exchange.close()
        finally active.decrementAndGet()
    )
    server.start()
    Server(server, address.copy(port = server.getAddress.getPort), active)

  def respond(exchange: HttpExchange, status: Int, contentType: String, body: String): Unit =
    val bytes = body.getBytes(UTF_8)
    exchange.getResponseHeaders.set("content-type", contentType)
    try
      exchange.sendResponseHeaders(status, if bytes.isEmpty then -1 else bytes.length)
      exchange.getResponseBody.write(bytes)
    catch case _: IOException => () // The caller has gone, so there is nobody to tell.

  /** An error in the shape OpenAI clients already understand. */
  def fail(exchange: HttpExchange, status: Int, code: String, message: String): Unit =
    val kind = if status == 429 then "rate_limit_error" else "gateway_error"
    val error =
      ujson.Obj("message" -> message, "type" -> kind, "param" -> ujson.Null, "code" -> code)
    respond(exchange, status, "application/json", ujson.Obj("error" -> error).render())

  extension (exchange: HttpExchange)
    def path: String = exchange.getRequestURI.getRawPath
    def header(name: String): Option[String] = Option(exchange.getRequestHeaders.getFirst(name))

    /** The request body, or None when it is larger than `limit`. */
    def readBody(limit: Int): Option[Array[Byte]] =
      val bytes = exchange.getRequestBody.readNBytes(limit + 1)
      Option.when(bytes.length <= limit)(bytes)
