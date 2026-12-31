package fairweir.gateway

import java.nio.channels.{FileChannel, FileLock, OverlappingFileLockException}
import java.nio.charset.StandardCharsets.UTF_8
import java.nio.file.{Files, Path, StandardCopyOption, StandardOpenOption}
import java.util.concurrent.locks.ReentrantLock

/** Exclusive ownership of one shared quota, plus the admissions that are still charged.
  *
  * Only the process that holds this fence may admit. The ledger on disk is what a replacement board
  * reads so requests the previous board already allowed stay charged until they settle or a bound
  * expires. This is a lock and a file, not consensus and not a replicated log.
  */
final class ShareFence private (
    val path: Path,
    channel: FileChannel,
    lock: FileLock,
    private var state: ShareFence.State
) extends AutoCloseable:
  private val mutex = ReentrantLock()
  private var closed = false

  def generation: Long = locked(state.generation)

  def held: Vector[ShareFence.HeldAdmission] = locked(state.held)

  def quota(pool: String): Option[ShareFence.PoolQuota] = locked(state.quotas.get(pool))

  def record(admission: ShareFence.HeldAdmission): Unit = locked {
    state = state.copy(held =
      state.held.filterNot(h => h.pool == admission.pool && h.id == admission.id) :+ admission
    )
    persist()
  }

  def saveQuota(pool: String, quota: ShareFence.PoolQuota): Unit = locked {
    state = state.copy(quotas = state.quotas.updated(pool, quota))
    persist()
  }

  def release(pool: String, id: Long): Unit = locked {
    val next = state.held.filterNot(h => h.pool == pool && h.id == id)
    if next.size != state.held.size then
      state = state.copy(held = next)
      persist()
  }

  override def close(): Unit = locked {
    if !closed then
      closed = true
      persist()
      try lock.release()
      finally channel.close()
  }

  private def persist(): Unit =
    val tmp = path.resolveSibling(path.getFileName.toString + ".tmp")
    Files.writeString(tmp, ShareFence.render(state), UTF_8)
    Files.move(tmp, path, StandardCopyOption.REPLACE_EXISTING, StandardCopyOption.ATOMIC_MOVE)

  private def locked[A](body: => A): A =
    mutex.lock()
    try body
    finally mutex.unlock()

object ShareFence:
  final case class HeldAdmission(
      pool: String,
      id: Long,
      instance: String,
      tenant: String,
      cost: Long,
      admittedAt: Long
  )

  final case class Bucket(level: Double, updatedAt: Long)

  final case class Tenant(service: Double, tokensServed: Long)

  final case class PoolQuota(
      tokens: Option[Bucket],
      requests: Option[Bucket],
      pausedUntil: Long,
      tenants: Map[String, Tenant]
  )

  final case class State(
      generation: Long,
      held: Vector[HeldAdmission],
      quotas: Map[String, PoolQuota] = Map.empty
  )

  def quotaFrom(state: fairweir.core.FairScheduler.QuotaState): PoolQuota =
    PoolQuota(
      tokens = state.tokens.map(b => Bucket(b.level, b.updatedAt)),
      requests = state.requests.map(b => Bucket(b.level, b.updatedAt)),
      pausedUntil = state.pausedUntil,
      tenants = state.tenants.view
        .mapValues(t => Tenant(t.service, t.tokensServed))
        .toMap
    )

  def quotaTo(state: PoolQuota): fairweir.core.FairScheduler.QuotaState =
    fairweir.core.FairScheduler.QuotaState(
      tokens = state.tokens.map(b => fairweir.core.FairScheduler.BucketState(b.level, b.updatedAt)),
      requests =
        state.requests.map(b => fairweir.core.FairScheduler.BucketState(b.level, b.updatedAt)),
      pausedUntil = state.pausedUntil,
      tenants = state.tenants.view
        .mapValues(t => fairweir.core.FairScheduler.TenantState(t.service, t.tokensServed))
        .toMap
    )

  final class Held(path: Path) extends Exception(s"another board holds the fence at $path"):
    override def getMessage: String = s"another board holds the fence at $path"

  def acquire(path: Path): ShareFence =
    val absolute = path.toAbsolutePath.normalize
    Option(absolute.getParent).foreach(Files.createDirectories(_))
    val lockPath = absolute.resolveSibling(absolute.getFileName.toString + ".lock")
    val channel = FileChannel.open(
      lockPath,
      StandardOpenOption.CREATE,
      StandardOpenOption.WRITE
    )
    val fileLock =
      try channel.tryLock()
      catch
        case _: OverlappingFileLockException => null
        case e: Exception                    =>
          channel.close()
          throw e
    if fileLock == null then
      channel.close()
      throw Held(absolute)
    try
      val previous =
        if Files.isRegularFile(absolute) then parse(Files.readString(absolute, UTF_8))
        else State(0L, Vector.empty, Map.empty)
      val next = previous.copy(generation = previous.generation + 1)
      val fence = ShareFence(absolute, channel, fileLock, next)
      fence.persist()
      fence
    catch
      case e: Throwable =>
        try fileLock.release()
        finally channel.close()
        throw e

  /** Blocks until this process holds the fence. Used by a standby that must not admit while another
    * board is active. Interruptible, so a waiting process can shut down.
    */
  def acquireWhenFree(path: Path, stop: () => Boolean = () => false): ShareFence =
    while !stop() && !Thread.currentThread.isInterrupted do
      try return acquire(path)
      catch
        case _: Held =>
          try Thread.sleep(50)
          catch
            case e: InterruptedException =>
              Thread.currentThread.interrupt()
              throw e
    throw InterruptedException(s"stopped waiting for the fence at $path")

  private def render(state: State): String =
    ujson
      .Obj(
        "generation" -> state.generation.toDouble,
        "held" -> ujson.Arr.from(state.held.map { h =>
          ujson.Obj(
            "pool" -> h.pool,
            "id" -> h.id.toDouble,
            "instance" -> h.instance,
            "tenant" -> h.tenant,
            "cost" -> h.cost.toDouble,
            "admittedAt" -> h.admittedAt.toDouble
          )
        }),
        "quotas" -> ujson.Obj.from(state.quotas.toVector.map { (pool, quota) =>
          pool -> ujson.Obj(
            "tokens" -> bucketJson(quota.tokens),
            "requests" -> bucketJson(quota.requests),
            "pausedUntil" -> quota.pausedUntil.toDouble,
            "tenants" -> ujson.Obj.from(quota.tenants.toVector.map { (name, tenant) =>
              name -> ujson.Obj(
                "service" -> tenant.service,
                "tokensServed" -> tenant.tokensServed.toDouble
              )
            })
          )
        })
      )
      .render()

  private def bucketJson(bucket: Option[Bucket]): ujson.Value =
    bucket.fold(ujson.Null)(b => ujson.Obj("level" -> b.level, "updatedAt" -> b.updatedAt.toDouble))

  private def parse(text: String): State =
    if text.trim.isEmpty then State(0L, Vector.empty, Map.empty)
    else
      val json = ujson.read(text)
      State(
        generation = json("generation").num.toLong,
        held = json("held").arr.toVector.map { h =>
          HeldAdmission(
            pool = h("pool").str,
            id = h("id").num.toLong,
            instance = h("instance").str,
            tenant = h("tenant").str,
            cost = h("cost").num.toLong,
            admittedAt = h("admittedAt").num.toLong
          )
        },
        quotas = json.obj
          .get("quotas")
          .map(_.obj.toMap.map { (pool, quota) =>
            pool -> PoolQuota(
              tokens = parseBucket(quota("tokens")),
              requests = parseBucket(quota("requests")),
              pausedUntil = quota("pausedUntil").num.toLong,
              tenants = quota("tenants").obj.toMap.map { (name, tenant) =>
                name -> Tenant(tenant("service").num, tenant("tokensServed").num.toLong)
              }
            )
          })
          .getOrElse(Map.empty)
      )

  private def parseBucket(value: ujson.Value): Option[Bucket] =
    value match
      case ujson.Null => None
      case other      => Some(Bucket(other("level").num, other("updatedAt").num.toLong))
