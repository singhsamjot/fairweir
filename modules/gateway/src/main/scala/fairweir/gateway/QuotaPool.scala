package fairweir.gateway

import fairweir.core.{Snapshot, Usage}

/** Permission to send one request. The first of `settle`, `abandon` or `retryAfter` ends it, and
  * later calls do nothing.
  */
trait QuotaLease:
  def waitedMs: Long
  def settle(usage: Usage): Unit
  def settleWithOutput(outputTokens: Long): Usage
  def abandon(): Unit
  def retryAfter(delayMs: Long): Either[Refused, QuotaLease]
  def hold(delayMs: Long): Unit
  def observeRemaining(tokens: Option[Double], requests: Option[Double]): Unit

/** Admits requests against one upstream quota. A local pool owns the scheduler. A shared pool asks
  * the board that every copy of the gateway uses.
  */
trait QuotaPool extends AutoCloseable:
  def name: String
  def acquire(
      tenant: String,
      inputGuess: Long,
      maxOutput: Option[Long],
      patienceMs: Option[Long] = None
  ): Either[Refused, QuotaLease]
  def snapshot(): Snapshot
