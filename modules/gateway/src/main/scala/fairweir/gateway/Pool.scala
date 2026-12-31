package fairweir.gateway

import fairweir.core.*

import java.util.concurrent.TimeUnit
import java.util.concurrent.locks.{Condition, ReentrantLock}
import scala.collection.mutable

enum Refusal:
  case QueueFull
  case WaitedTooLong
  case BoardUnreachable

final case class Refused(reason: Refusal, retryAfterMs: Long)

/** Runs one [[FairScheduler]] for many threads.
  *
  * All state changes happen under a lock. One dispatcher thread polls the scheduler whenever
  * something changes or the next wake-up is due, and wakes the requests that may go. Callers block
  * while they wait, which is cheap because each one is a virtual thread.
  */
final class Pool(
    val name: String,
    limits: Limits,
    policies: Map[String, TenantPolicy],
    clock: () => Long = () => System.nanoTime() / 1_000_000
) extends QuotaPool:
  private val lock = ReentrantLock()
  private val changed = lock.newCondition()

  private var scheduler = FairScheduler(limits, policies, clock())
  private var costs = policies.transform((_, _) => CostModel())
  private val waiting = mutable.HashMap.empty[Long, Waiter]
  private var lastId = 0L
  private var closed = false

  private final class Waiter(val ready: Condition):
    var admitted: Option[Boolean] = None

  private val dispatcher = Thread.ofVirtual().name(s"pool-$name").start(() => dispatchLoop())

  /** Blocks until the request may be sent, or says why it will not be.
    *
    * @param patienceMs
    *   how long the caller itself will wait, when it said so
    */
  def acquire(
      tenant: String,
      inputGuess: Long,
      maxOutput: Option[Long],
      patienceMs: Option[Long] = None
  ): Either[Refused, QuotaLease] =
    locked {
      val now = clock()
      lastId += 1
      val cost = costs(tenant).estimate(inputGuess, maxOutput)
      val maxWait = policies(tenant).maxWaitMs
      val deadline = now + patienceMs.fold(maxWait)(math.min(maxWait, _))
      val ticket = Ticket(lastId, tenant, cost, now, deadline)
      scheduler.offer(ticket) match
        case Left(_)     => Left(refused(Refusal.QueueFull, tenant))
        case Right(next) =>
          scheduler = next
          awaitTurn(ticket, inputGuess)
    }

  def snapshot(): Snapshot = locked(scheduler.snapshot(clock()))

  override def close(): Unit =
    locked {
      closed = true
      changed.signal()
    }
    dispatcher.join()

  /** Permission to send one request. The first of `settle`, `abandon` or `retryAfter` ends it, and
    * later calls do nothing.
    */
  final class Lease private[Pool] (ticket: Ticket, inputGuess: Long, admittedAt: Long)
      extends QuotaLease:

    def waitedMs: Long = admittedAt - ticket.enqueuedAt

    def settle(usage: Usage): Unit = locked {
      if scheduler.inFlight.contains(ticket.id) then
        costs = costs.updated(ticket.tenant, costs(ticket.tenant).observe(inputGuess, usage))
        finish(usage.total)
    }

    /** For responses that never report usage. */
    def settleWithOutput(outputTokens: Long): Usage = locked {
      val input = math.ceil(inputGuess * costs(ticket.tenant).inputRatio).toLong
      val usage = Usage(input, outputTokens)
      settle(usage)
      usage
    }

    /** The request used no tokens, for example because the upstream rejected it as invalid. */
    def abandon(): Unit = locked(finish(0))

    /** The upstream refused the request for now. Holds the whole pool, then waits for a new turn.
      */
    def retryAfter(delayMs: Long): Either[Refused, QuotaLease] = locked {
      hold(delayMs)
      scheduler = scheduler.requeue(ticket.id, clock())
      awaitTurn(ticket, inputGuess)
    }

    def hold(delayMs: Long): Unit = locked {
      scheduler = scheduler.pauseUntil(clock() + delayMs)
    }

    def observeRemaining(tokens: Option[Double], requests: Option[Double]): Unit = locked {
      scheduler = scheduler.observeRemaining(tokens, requests, clock())
    }

    private def finish(tokens: Long): Unit =
      scheduler = scheduler.settle(ticket.id, tokens, clock())
      changed.signal()

  private def awaitTurn(ticket: Ticket, inputGuess: Long): Either[Refused, QuotaLease] =
    val waiter = Waiter(lock.newCondition())
    waiting(ticket.id) = waiter
    changed.signal()
    try
      while waiter.admitted.isEmpty && !closed do waiter.ready.await()
      if waiter.admitted.contains(true) then Right(Lease(ticket, inputGuess, clock()))
      else Left(refused(Refusal.WaitedTooLong, ticket.tenant))
    catch
      case e: InterruptedException =>
        scheduler = scheduler.cancel(ticket.id).settle(ticket.id, 0, clock())
        changed.signal()
        throw e
    finally waiting.remove(ticket.id)

  private def refused(reason: Refusal, tenant: String) =
    Refused(reason, scheduler.drainEstimateMs(tenant).getOrElse(0L).max(1_000L))

  private def dispatchLoop(): Unit = locked {
    while !closed do
      val now = clock()
      val (next, poll) = scheduler.poll(now)
      scheduler = next
      poll.admitted.foreach(t => wake(t.id, admitted = true))
      poll.expired.foreach(t => wake(t.id, admitted = false))
      poll.wakeAt match
        case Some(time) => changed.await(math.max(1, time - now), TimeUnit.MILLISECONDS)
        case None       => changed.await()
    waiting.keysIterator.toVector.foreach(wake(_, admitted = false))
  }

  private def wake(id: Long, admitted: Boolean): Unit = waiting.get(id).foreach { waiter =>
    waiter.admitted = waiter.admitted.orElse(Some(admitted))
    waiter.ready.signal()
  }

  private def locked[A](body: => A): A =
    lock.lock()
    try body
    finally lock.unlock()
