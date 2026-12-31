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

  def record(admission: ShareFence.HeldAdmission): Unit = locked {
    state = state.copy(held =
      state.held.filterNot(h => h.pool == admission.pool && h.id == admission.id) :+ admission
    )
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

  final case class State(generation: Long, held: Vector[HeldAdmission])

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
        else State(0L, Vector.empty)
      val next = previous.copy(generation = previous.generation + 1)
      val fence = ShareFence(absolute, channel, fileLock, next)
      fence.persist()
      fence
    catch
      case e: Throwable =>
        try fileLock.release()
        finally channel.close()
        throw e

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
        })
      )
      .render()

  private def parse(text: String): State =
    if text.trim.isEmpty then State(0L, Vector.empty)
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
        }
      )
