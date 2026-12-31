package fairweir.gateway

import java.nio.file.Path
import scala.concurrent.duration.*

object Main:
  private val Usage =
    """fairweir shares one LLM rate limit fairly between your teams.
      |
      |  fairweir serve <config>    run the gateway
      |  fairweir share <config>    hold the shared quota, or wait as a standby
      |  fairweir check <config>    validate a configuration and print what it means
      |  fairweir demo [seconds]    see the effect against a local mock provider (default 20)
      |  fairweir mock [port] [tokens-per-minute]
      |                             run the mock provider on its own (default 8089, 60000)
      |  fairweir version
      |""".stripMargin

  private enum Command:
    case Serve(config: Path)
    case Share(config: Path)
    case Check(config: Path)
    case Demonstrate(duration: FiniteDuration)
    case Mock(port: Int, tokensPerMinute: Int)
    case Version
    case Help

  def main(args: Array[String]): Unit =
    parse(args.toList) match
      case None =>
        System.err.println(Usage)
        sys.exit(2)
      case Some(command) =>
        try run(command)
        catch
          case e: InvalidConfig =>
            System.err.println(s"invalid configuration: ${e.getMessage}")
            sys.exit(2)
          case e: java.net.BindException =>
            System.err.println(s"cannot listen: ${e.getMessage}")
            sys.exit(1)
          case e: ShareFence.Held =>
            System.err.println(e.getMessage)
            sys.exit(1)
          case _: InterruptedException =>
            sys.exit(0)

  private def parse(args: List[String]): Option[Command] =
    def positive(s: String) = s.toIntOption.filter(_ > 0)
    args match
      case List("serve", path)       => Some(Command.Serve(Path.of(path)))
      case List("share", path)       => Some(Command.Share(Path.of(path)))
      case List("check", path)       => Some(Command.Check(Path.of(path)))
      case List("demo")              => Some(Command.Demonstrate(20.seconds))
      case List("demo", seconds)     => positive(seconds).map(s => Command.Demonstrate(s.seconds))
      case List("mock")              => Some(Command.Mock(8089, 60_000))
      case List("mock", port)        => positive(port).map(Command.Mock(_, 60_000))
      case List("mock", port, limit) =>
        for p <- positive(port); l <- positive(limit) yield Command.Mock(p, l)
      case List("version" | "--version")  => Some(Command.Version)
      case List("help" | "--help" | "-h") => Some(Command.Help)
      case _                              => None

  private def run(command: Command): Unit = command match
    case Command.Serve(path)          => serve(GatewayConfig.load(path))
    case Command.Share(path)          => share(GatewayConfig.load(path))
    case Command.Check(path)          => println(describe(GatewayConfig.load(path)))
    case Command.Demonstrate(seconds) => Demo.run(seconds)
    case Command.Mock(port, limit)    =>
      val mock = MockProvider(Address("127.0.0.1", port), limit)
      println(s"mock provider on ${mock.server.baseUrl}, $limit tokens per minute, model mock-1")
      Thread.currentThread.join()
    case Command.Version =>
      println(s"fairweir ${Option(getClass.getPackage.getImplementationVersion).getOrElse("dev")}")
    case Command.Help => println(Usage)

  private def serve(config: GatewayConfig): Unit =
    val gateway = Gateway(config)
    Runtime.getRuntime.addShutdownHook(Thread(() => gateway.close()))
    println(describe(config))
    println(s"listening on ${gateway.server.baseUrl}")
    gateway.shareUrl.foreach(url => println(s"share board on $url"))
    gateway.admin.foreach(a =>
      println(s"metrics on ${a.baseUrl}/metrics, status on ${a.baseUrl}/status")
    )
    Thread.currentThread.join()

  private def share(config: GatewayConfig): Unit =
    config.share match
      case ShareSettings.Host(listen, key, staleAfterMs, fencePath, admissionBoundMs) =>
        holdBoard(config, listen, key, staleAfterMs, fencePath, admissionBoundMs, wait = false)
      case ShareSettings.Standby(listen, key, staleAfterMs, fencePath, admissionBoundMs) =>
        holdBoard(config, listen, key, staleAfterMs, fencePath, admissionBoundMs, wait = true)
      case _ =>
        throw InvalidConfig("fairweir share needs share.mode = host or standby")

  private def holdBoard(
      config: GatewayConfig,
      listen: Address,
      key: Option[String],
      staleAfterMs: Long,
      fencePath: java.nio.file.Path,
      admissionBoundMs: Long,
      wait: Boolean
  ): Unit =
    val policies = config.tenants.map(t => t.name -> t.policy).toMap
    val fence =
      if wait then
        @volatile var stop = false
        Runtime.getRuntime.addShutdownHook(Thread(() => stop = true))
        println(describe(config))
        println(s"standby waiting for the fence at $fencePath")
        ShareFence.acquireWhenFree(fencePath, () => stop)
      else ShareFence.acquire(fencePath)
    val hubs = config.pools.map { p =>
      ShareHub(
        p.name,
        p.limits,
        policies,
        staleAfterMs = staleAfterMs,
        fence = Some(fence),
        admissionBoundMs = admissionBoundMs
      )
    }
    val board =
      try ShareServer(hubs.map(h => h.name -> h).toMap, listen, key)
      catch
        case e: Throwable =>
          hubs.foreach(_.close())
          fence.close()
          throw e
    Runtime.getRuntime.addShutdownHook(Thread { () =>
      board.close()
      hubs.foreach(_.close())
      fence.close()
    })
    if !wait then println(describe(config))
    println(s"share board on ${board.server.baseUrl}")
    Thread.currentThread.join()

  /** A summary that never includes a key. */
  private[gateway] def describe(config: GatewayConfig): String =
    val weights = config.tenants.map(_.policy.weight).sum
    val tenants = config.tenants.map { t =>
      val share = t.policy.weight / weights * 100
      f"  ${t.name}: at least $share%.0f%% when everyone is busy, waits up to ${t.policy.maxWaitMs / 1000} s"
    }
    val pools = config.pools.map { p =>
      val limits = Vector(
        p.limits.tokensPerMinute.map(v => f"$v%.0f tokens/min"),
        p.limits.requestsPerMinute.map(v => f"$v%.0f requests/min"),
        p.limits.maxConcurrent.map(v => s"$v at a time")
      ).flatten
      s"  ${p.name}: ${p.models.mkString(", ")} at ${limits.mkString(", ")}"
    }
    val share = config.share match
      case ShareSettings.Local                          => "share: this process owns the quota"
      case ShareSettings.Host(listen, key, _, fence, _) =>
        val auth = if key.isDefined then "a share key is required" else "loopback, no share key"
        s"share: hosts the board on ${listen.host}:${listen.port} ($auth), fence $fence"
      case ShareSettings.Standby(listen, key, _, fence, _) =>
        val auth = if key.isDefined then "a share key is required" else "loopback, no share key"
        s"share: standby for the board on ${listen.host}:${listen.port} ($auth), fence $fence"
      case ShareSettings.Join(connect, _) => s"share: joins the board at $connect"
    (s"upstream ${config.upstream}" +: "tenants" +: tenants :++ ("pools" +: pools) :+ share)
      .mkString("\n")
