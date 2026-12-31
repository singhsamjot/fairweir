package fairweir.gateway

import fairweir.core.*

import java.util.concurrent.locks.ReentrantLock
import scala.collection.mutable

/** A pool whose scheduler lives on a [[ShareLink]]. Cost estimates stay on this copy. */
final class SharedPool(
    val name: String,
    policies: Map[String, TenantPolicy],
    link: ShareLink,
    instance: String
) extends QuotaPool:
  private var costs = policies.transform((_, _) => CostModel())
  @volatile private var closed = false
  private val pending = mutable.ArrayBuffer.empty[() => Unit]
  private val lock = ReentrantLock()

  private def locked[A](body: => A): A =
    lock.lock()
    try body
    finally lock.unlock()

  def acquire(
      tenant: String,
      inputGuess: Long,
      maxOutput: Option[Long],
      patienceMs: Option[Long] = None
  ): Either[Refused, QuotaLease] =
    try
      val cost = locked(costs(tenant).estimate(inputGuess, maxOutput))
      val maxWait = policies(tenant).maxWaitMs
      val wait = patienceMs.fold(maxWait)(math.min(maxWait, _))
      val enqueuedAt = link.now
      val deadline = enqueuedAt + wait
      link.offer(instance, name, tenant, cost, deadline) match
        case Left(_)   => Left(refused(Refusal.QueueFull, tenant))
        case Right(id) => awaitTurn(id, tenant, inputGuess, enqueuedAt)
    catch case _: BoardUnreachable => Left(refused(Refusal.BoardUnreachable, tenant))

  def snapshot(): Snapshot = link.snapshot(name)

  def flushPending(): Unit =
    val leftover = locked {
      val items = pending.toVector
      pending.clear()
      items
    }
    leftover.foreach { action =>
      try action()
      catch case _: BoardUnreachable => locked(pending += action)
    }

  def close(): Unit = closed = true

  private def awaitTurn(
      id: Long,
      tenant: String,
      inputGuess: Long,
      enqueuedAt: Long
  ): Either[Refused, QuotaLease] =
    try
      var decided: Option[Boolean] = None
      while decided.isEmpty && !closed do decided = link.await(name, id, 1_000)
      if closed && decided.isEmpty then
        tryLink(link.cancel(name, id))
        Left(refused(Refusal.WaitedTooLong, tenant))
      else if decided.contains(true) then Right(Lease(id, tenant, inputGuess, enqueuedAt, link.now))
      else Left(refused(Refusal.WaitedTooLong, tenant))
    catch
      case _: BoardUnreachable =>
        tryLink(link.cancel(name, id))
        Left(refused(Refusal.BoardUnreachable, tenant))
      case e: InterruptedException =>
        tryLink(link.cancel(name, id))
        throw e

  private def refused(reason: Refusal, tenant: String) =
    val retry =
      if reason == Refusal.BoardUnreachable then 1_000L
      else
        try link.drainEstimateMs(name, tenant).getOrElse(0L).max(1_000L)
        catch case _: BoardUnreachable => 1_000L
    Refused(reason, retry)

  private def tryLink(action: => Unit): Unit =
    try action
    catch case _: BoardUnreachable => ()

  private def later(action: () => Unit): Unit =
    try action()
    catch case _: BoardUnreachable => locked(pending += action)

  final class Lease(
      id: Long,
      tenant: String,
      inputGuess: Long,
      enqueuedAt: Long,
      admittedAt: Long
  ) extends QuotaLease:
    private var open = true
    private val leaseLock = ReentrantLock()

    private def withLease[A](body: => A): A =
      leaseLock.lock()
      try body
      finally leaseLock.unlock()

    def waitedMs: Long = admittedAt - enqueuedAt

    def settle(usage: Usage): Unit =
      val send = withLease {
        if open then
          open = false
          locked {
            costs = costs.updated(tenant, costs(tenant).observe(inputGuess, usage))
          }
          true
        else false
      }
      if send then later(() => link.settle(name, id, usage.total))

    def settleWithOutput(outputTokens: Long): Usage =
      val input = locked(math.ceil(inputGuess * costs(tenant).inputRatio).toLong)
      val usage = Usage(input, outputTokens)
      settle(usage)
      usage

    def abandon(): Unit =
      val send = withLease {
        if open then
          open = false
          true
        else false
      }
      if send then later(() => link.settle(name, id, 0))

    def retryAfter(delayMs: Long): Either[Refused, QuotaLease] =
      try
        hold(delayMs)
        link.requeue(name, id)
        withLease { open = false }
        awaitTurn(id, tenant, inputGuess, enqueuedAt)
      catch case _: BoardUnreachable => Left(refused(Refusal.BoardUnreachable, tenant))

    def hold(delayMs: Long): Unit = later(() => link.pauseUntil(name, link.now + delayMs))

    def observeRemaining(tokens: Option[Double], requests: Option[Double]): Unit =
      later(() => link.observeRemaining(name, tokens, requests))
