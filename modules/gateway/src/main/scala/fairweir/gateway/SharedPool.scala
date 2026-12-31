package fairweir.gateway

import fairweir.core.*

/** A pool whose scheduler lives on a [[ShareLink]]. Cost estimates stay on this copy. */
final class SharedPool(
    val name: String,
    policies: Map[String, TenantPolicy],
    link: ShareLink,
    instance: String
) extends QuotaPool:
  private var costs = policies.transform((_, _) => CostModel())
  @volatile private var closed = false

  def acquire(
      tenant: String,
      inputGuess: Long,
      maxOutput: Option[Long],
      patienceMs: Option[Long] = None
  ): Either[Refused, QuotaLease] =
    val cost = synchronized(costs(tenant).estimate(inputGuess, maxOutput))
    val maxWait = policies(tenant).maxWaitMs
    val wait = patienceMs.fold(maxWait)(math.min(maxWait, _))
    val enqueuedAt = link.now
    val deadline = enqueuedAt + wait
    link.offer(instance, name, tenant, cost, deadline) match
      case Left(_)   => Left(refused(Refusal.QueueFull, tenant))
      case Right(id) => awaitTurn(id, tenant, inputGuess, enqueuedAt)

  def snapshot(): Snapshot = link.snapshot(name)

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
        link.cancel(name, id)
        Left(refused(Refusal.WaitedTooLong, tenant))
      else if decided.contains(true) then Right(Lease(id, tenant, inputGuess, enqueuedAt, link.now))
      else Left(refused(Refusal.WaitedTooLong, tenant))
    catch
      case e: InterruptedException =>
        link.cancel(name, id)
        throw e

  private def refused(reason: Refusal, tenant: String) =
    Refused(reason, link.drainEstimateMs(name, tenant).getOrElse(0L).max(1_000L))

  final class Lease(
      id: Long,
      tenant: String,
      inputGuess: Long,
      enqueuedAt: Long,
      admittedAt: Long
  ) extends QuotaLease:
    private var open = true

    def waitedMs: Long = admittedAt - enqueuedAt

    def settle(usage: Usage): Unit = synchronized {
      if open then
        open = false
        costs = costs.updated(tenant, costs(tenant).observe(inputGuess, usage))
        link.settle(name, id, usage.total)
    }

    def settleWithOutput(outputTokens: Long): Usage = synchronized {
      val input = math.ceil(inputGuess * costs(tenant).inputRatio).toLong
      val usage = Usage(input, outputTokens)
      settle(usage)
      usage
    }

    def abandon(): Unit = synchronized {
      if open then
        open = false
        link.settle(name, id, 0)
    }

    def retryAfter(delayMs: Long): Either[Refused, QuotaLease] =
      hold(delayMs)
      link.requeue(name, id)
      open = false
      awaitTurn(id, tenant, inputGuess, enqueuedAt)

    def hold(delayMs: Long): Unit = link.pauseUntil(name, link.now + delayMs)

    def observeRemaining(tokens: Option[Double], requests: Option[Double]): Unit =
      link.observeRemaining(name, tokens, requests)
