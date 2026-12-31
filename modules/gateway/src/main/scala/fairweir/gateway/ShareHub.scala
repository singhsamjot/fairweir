package fairweir.gateway

import fairweir.core.*

import java.util.concurrent.TimeUnit
import java.util.concurrent.locks.ReentrantLock
import scala.collection.mutable

/** Holds the scheduler for one pool so several gateway copies can share it.
  *
  * Each copy offers tickets here and waits until this hub admits them. The hub is the only place
  * that spends the quota, so two copies cannot each use the full provider limit. Tenant weights
  * still decide who goes next, whichever copy the request arrived on.
  *
  * A copy that stops heartbeating is dropped: its queued requests are cancelled, and requests it
  * had already been allowed to send are settled at the estimate so their slots are not held
  * forever.
  */
final class ShareHub(
    val name: String,
    limits: Limits,
    policies: Map[String, TenantPolicy],
    clock: () => Long = () => System.currentTimeMillis(),
    staleAfterMs: Long = 6_000
) extends AutoCloseable:
  private val lock = ReentrantLock()
  private val changed = lock.newCondition()
  private val decided = lock.newCondition()

  private var scheduler = FairScheduler(limits, policies, clock())
  private var lastId = 0L
  private var closed = false
  private val tickets = mutable.HashMap.empty[Long, HubTicket]
  private val members = mutable.HashMap.empty[String, Long]

  private final class HubTicket(
      val instance: String,
      val ticket: Ticket,
      var state: HubTicket.State = HubTicket.State.Queued
  )

  private object HubTicket:
    enum State:
      case Queued, Admitted, Expired, Done

  private val dispatcher = Thread.ofVirtual().name(s"share-$name").start(() => dispatchLoop())

  def join(instance: String): Unit = locked {
    require(instance.nonEmpty, "instance id is required")
    members(instance) = clock()
    changed.signal()
  }

  def heartbeat(instance: String): Unit = locked {
    if members.contains(instance) then members(instance) = clock()
  }

  def leave(instance: String): Unit = locked {
    drop(instance)
    changed.signal()
  }

  def offer(
      instance: String,
      tenant: String,
      cost: Long,
      deadline: Long
  ): Either[Rejection, Long] = locked {
    touch(instance)
    lastId += 1
    val now = clock()
    val ticket = Ticket(lastId, tenant, cost, now, deadline)
    scheduler.offer(ticket) match
      case Left(problem) =>
        lastId -= 1
        Left(problem)
      case Right(next) =>
        scheduler = next
        tickets(ticket.id) = HubTicket(instance, ticket)
        changed.signal()
        Right(ticket.id)
  }

  /** Blocks until the ticket is admitted or given up. */
  def await(id: Long): Boolean =
    await(id, Long.MaxValue).getOrElse(false)

  /** Like [[await]], but returns `None` if the ticket is still queued when `timeoutMs` runs out. */
  def await(id: Long, timeoutMs: Long): Option[Boolean] = locked {
    tickets.get(id) match
      case None      => Some(false)
      case Some(hub) =>
        val waitMs = math.max(0L, timeoutMs)
        val deadline =
          if waitMs > Long.MaxValue / 4 then Long.MaxValue else clock() + waitMs
        while hub.state == HubTicket.State.Queued && !closed && clock() < deadline do
          val slice =
            if deadline == Long.MaxValue then 1_000L else math.max(1, deadline - clock())
          decided.await(slice, TimeUnit.MILLISECONDS)
        hub.state match
          case HubTicket.State.Queued   => None
          case HubTicket.State.Admitted => Some(true)
          case _                        => Some(false)
  }

  def settle(id: Long, tokens: Long): Unit = locked {
    tickets.get(id).foreach { hub =>
      if hub.state == HubTicket.State.Admitted then
        hub.state = HubTicket.State.Done
        scheduler = scheduler.settle(id, tokens, clock())
        tickets.remove(id)
        changed.signal()
    }
  }

  def cancel(id: Long): Unit = locked {
    tickets.get(id).foreach { hub =>
      if hub.state == HubTicket.State.Queued then
        scheduler = scheduler.cancel(id)
        hub.state = HubTicket.State.Expired
        tickets.remove(id)
        decided.signalAll()
        changed.signal()
    }
  }

  def requeue(id: Long): Unit = locked {
    tickets.get(id).foreach { hub =>
      if hub.state == HubTicket.State.Admitted then
        hub.state = HubTicket.State.Queued
        scheduler = scheduler.requeue(id, clock())
        changed.signal()
    }
  }

  def pauseUntil(time: Long): Unit = locked {
    scheduler = scheduler.pauseUntil(time)
    changed.signal()
  }

  def observeRemaining(tokens: Option[Double], requests: Option[Double]): Unit = locked {
    scheduler = scheduler.observeRemaining(tokens, requests, clock())
    changed.signal()
  }

  def snapshot(): Snapshot = locked(scheduler.snapshot(clock()))

  def drainEstimateMs(tenant: String): Option[Long] = locked(scheduler.drainEstimateMs(tenant))

  def now: Long = clock()

  override def close(): Unit =
    locked {
      closed = true
      tickets.valuesIterator.foreach { hub =>
        if hub.state == HubTicket.State.Queued then hub.state = HubTicket.State.Expired
      }
      decided.signalAll()
      changed.signal()
    }
    dispatcher.join()

  private def dispatchLoop(): Unit = locked {
    while !closed do
      dropStale()
      val now = clock()
      val (next, poll) = scheduler.poll(now)
      scheduler = next
      poll.admitted.foreach { ticket =>
        tickets.get(ticket.id).foreach(_.state = HubTicket.State.Admitted)
      }
      poll.expired.foreach { ticket =>
        tickets.get(ticket.id).foreach { hub =>
          hub.state = HubTicket.State.Expired
          tickets.remove(ticket.id)
        }
      }
      if poll.admitted.nonEmpty || poll.expired.nonEmpty then decided.signalAll()
      val staleWake = members.valuesIterator.map(_ + staleAfterMs).minOption
      val wakeAt = (poll.wakeAt.iterator ++ staleWake).minOption
      wakeAt match
        case Some(time) => changed.await(math.max(1, time - now), TimeUnit.MILLISECONDS)
        case None       => changed.await(staleAfterMs, TimeUnit.MILLISECONDS)
    tickets.valuesIterator.foreach { hub =>
      if hub.state == HubTicket.State.Queued then hub.state = HubTicket.State.Expired
    }
    decided.signalAll()
  }

  private def dropStale(): Unit =
    val cutoff = clock() - staleAfterMs
    members.filter(_._2 < cutoff).keysIterator.toVector.foreach(drop)

  private def drop(instance: String): Unit =
    members.remove(instance)
    tickets.valuesIterator.filter(_.instance == instance).toVector.foreach { hub =>
      hub.state match
        case HubTicket.State.Queued =>
          scheduler = scheduler.cancel(hub.ticket.id)
          hub.state = HubTicket.State.Expired
          tickets.remove(hub.ticket.id)
        case HubTicket.State.Admitted =>
          // The copy is gone, so the estimate stays charged and the slot is freed.
          scheduler = scheduler.settle(hub.ticket.id, hub.ticket.cost, clock())
          hub.state = HubTicket.State.Done
          tickets.remove(hub.ticket.id)
        case _ => tickets.remove(hub.ticket.id)
    }
    decided.signalAll()

  private def touch(instance: String): Unit =
    members(instance) = clock()

  private def locked[A](body: => A): A =
    lock.lock()
    try body
    finally lock.unlock()
