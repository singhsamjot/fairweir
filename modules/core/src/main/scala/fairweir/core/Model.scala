package fairweir.core

/** What the upstream allows. At least one limit has to be set, or there is nothing to share.
  *
  * @param cushion
  *   part of the token burst that is kept back to absorb requests that turn out larger than
  *   estimated. It does not slow anything down over time, because the refill rate is unchanged.
  */
final case class Limits(
    tokensPerMinute: Option[Double] = None,
    requestsPerMinute: Option[Double] = None,
    maxConcurrent: Option[Int] = None,
    burstSeconds: Double = 60.0,
    cushion: Double = 0.0
):
  require(
    tokensPerMinute.orElse(requestsPerMinute).orElse(maxConcurrent).isDefined,
    "set at least one of tokensPerMinute, requestsPerMinute or maxConcurrent"
  )
  require(tokensPerMinute.forall(_ > 0), "tokensPerMinute must be positive")
  require(requestsPerMinute.forall(_ > 0), "requestsPerMinute must be positive")
  require(maxConcurrent.forall(_ > 0), "maxConcurrent must be positive")
  require(burstSeconds > 0, "burstSeconds must be positive")
  require(cushion >= 0 && cushion < 1, "cushion must be at least 0 and below 1")

/** @param weight
  *   share of the quota relative to other tenants that are waiting at the same time
  */
final case class TenantPolicy(weight: Double = 1.0, maxQueued: Int = 256, maxWaitMs: Long = 60_000):
  require(weight > 0, "weight must be positive")
  require(maxQueued > 0, "maxQueued must be positive")
  require(maxWaitMs > 0, "maxWaitMs must be positive")

/** One request waiting for, or holding, a place in the quota.
  *
  * @param id
  *   unique and increasing, so it doubles as arrival order
  * @param cost
  *   estimated tokens, input plus output
  */
final case class Ticket(id: Long, tenant: String, cost: Long, enqueuedAt: Long, deadline: Long)

enum Rejection:
  case UnknownTenant
  case QueueFull

/** @param wakeAt
  *   when to poll again if nothing else happens first
  */
final case class Poll(admitted: Vector[Ticket], expired: Vector[Ticket], wakeAt: Option[Long])

final case class TenantSnapshot(
    name: String,
    weight: Double,
    queued: Int,
    inFlight: Int,
    tokensServed: Long
)

final case class Snapshot(
    tenants: Vector[TenantSnapshot],
    tokensAvailable: Option[Double],
    requestsAvailable: Option[Double],
    pausedForMs: Long
)
