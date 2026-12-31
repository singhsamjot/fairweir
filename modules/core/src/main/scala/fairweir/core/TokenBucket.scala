package fairweir.core

/** A bucket that refills continuously, the way hosted providers meter tokens and requests.
  *
  * The level may go below zero. That happens when a response used more than was estimated, and the
  * debt is paid back by refill before anything else is admitted.
  */
final case class TokenBucket(capacity: Double, perMs: Double, level: Double, updatedAt: Long):

  def at(now: Long): TokenBucket =
    if now <= updatedAt then this
    else copy(level = math.min(capacity, level + (now - updatedAt) * perMs), updatedAt = now)

  def take(amount: Double): TokenBucket = copy(level = level - amount)

  def give(amount: Double): TokenBucket = copy(level = math.min(capacity, level + amount))

  def clampTo(remaining: Double): TokenBucket = copy(level = math.min(level, remaining))

  /** Milliseconds until `amount` fits. An amount larger than the whole bucket is let through once
    * the bucket is full, because otherwise it would wait forever.
    */
  def msUntil(amount: Double): Long =
    val missing = math.min(amount, capacity) - level
    if missing <= TokenBucket.Epsilon then 0L else math.ceil(missing / perMs).toLong

object TokenBucket:
  private val Epsilon = 1e-6

  def perMinute(limit: Double, burstSeconds: Double, now: Long): TokenBucket =
    val capacity = math.max(1.0, limit * burstSeconds / 60.0)
    TokenBucket(capacity, limit / 60_000.0, capacity, now)
