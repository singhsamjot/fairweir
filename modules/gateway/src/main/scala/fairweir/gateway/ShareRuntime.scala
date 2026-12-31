package fairweir.gateway

import java.util.UUID
import java.util.concurrent.atomic.AtomicBoolean

/** Starts the quota owner for this process: a local pool, a hosted board, a waiting standby, or a
  * join to one.
  */
final class ShareRuntime private (
    val pools: Vector[(PoolConfig, QuotaPool)],
    val url: Option[String],
    closeables: Vector[AutoCloseable]
) extends AutoCloseable:
  private val closed = java.util.concurrent.atomic.AtomicBoolean(false)
  def close(): Unit =
    if closed.compareAndSet(false, true) then closeables.foreach(_.close())

object ShareRuntime:
  def start(config: GatewayConfig): ShareRuntime =
    val policies = config.tenants.map(t => t.name -> t.policy).toMap
    config.share match
      case ShareSettings.Local =>
        val pools = config.pools.map(p => p -> Pool(p.name, p.limits, policies))
        ShareRuntime(pools, None, Vector.empty)
      case ShareSettings.Host(listen, key, staleAfterMs, fencePath, admissionBoundMs) =>
        hostBoard(
          config,
          policies,
          listen,
          key,
          staleAfterMs,
          ShareFence.acquire(fencePath),
          admissionBoundMs
        )
      case ShareSettings.Standby(listen, key, staleAfterMs, fencePath, admissionBoundMs) =>
        hostBoard(
          config,
          policies,
          listen,
          key,
          staleAfterMs,
          ShareFence.acquireWhenFree(fencePath),
          admissionBoundMs
        )
      case ShareSettings.Join(connect, key) =>
        val link = HttpShareLink(connect.toString, key)
        val session = ShareSession(link, config.pools, policies)
        ShareRuntime(session.pools, Some(connect.toString), Vector(session, link))

  /** Holds the fence, restores leftover admissions, then listens. If listen fails the fence is
    * released so another waiter can try.
    */
  private def hostBoard(
      config: GatewayConfig,
      policies: Map[String, fairweir.core.TenantPolicy],
      listen: Address,
      key: Option[String],
      staleAfterMs: Long,
      fence: ShareFence,
      admissionBoundMs: Long
  ): ShareRuntime =
    try
      val hubs = config.pools.map { p =>
        p.name -> ShareHub(
          p.name,
          p.limits,
          policies,
          staleAfterMs = staleAfterMs,
          fence = Some(fence),
          admissionBoundMs = admissionBoundMs
        )
      }.toMap
      val board = ShareServer(hubs, listen, key)
      val session = ShareSession(LocalShareLink(hubs), config.pools, policies)
      ShareRuntime(
        session.pools,
        Some(board.server.baseUrl),
        Vector(session, board) ++ hubs.valuesIterator.map(hub => hub: AutoCloseable) :+ fence
      )
    catch
      case e: Throwable =>
        fence.close()
        throw e

  /** Joins the board once and keeps the membership alive for every pool on this copy. */
  private final class ShareSession(
      link: ShareLink,
      configs: Vector[PoolConfig],
      policies: Map[String, fairweir.core.TenantPolicy]
  ) extends AutoCloseable:
    val instance: String = UUID.randomUUID().toString
    link.join(instance)
    private val closed = AtomicBoolean(false)
    val pools: Vector[(PoolConfig, SharedPool)] =
      configs.map(p => p -> SharedPool(p.name, policies, link, instance))
    private val beat = Thread
      .ofVirtual()
      .name("share-heartbeat")
      .start { () =>
        while !closed.get do
          try
            link.heartbeat(instance)
            pools.foreach((_, pool) => pool.flushPending())
            Thread.sleep(2_000)
          catch
            case _: InterruptedException => closed.set(true)
            case _: Exception            =>
              try Thread.sleep(500)
              catch case _: InterruptedException => closed.set(true)
      }

    def close(): Unit =
      closed.set(true)
      beat.interrupt()
      try link.leave(instance)
      catch case _: Exception => ()
