package fairweir.core

import scala.annotation.tailrec
import scala.collection.immutable.Queue

/** Shares one upstream quota between tenants in proportion to their weights.
  *
  * This is start-time fair queueing over estimated tokens. Each tenant carries a counter of what it
  * was served divided by its weight, and the waiting tenant with the lowest counter always goes
  * next. A request is charged for whichever limit it uses more of, see [[charged]]. A tenant that
  * returns from idle starts at the current virtual time, so it is served promptly but cannot cash
  * in the time it was away.
  *
  * Output length is unknown when a request is admitted, so counters and buckets are charged with an
  * estimate and corrected by [[settle]].
  *
  * The scheduler is an immutable value and never reads a clock: every call takes `now`. That lets
  * the gateway, the simulator and the browser lab run exactly the same code.
  */
final case class FairScheduler private (
    limits: Limits,
    tenants: Map[String, FairScheduler.Tenant],
    tokens: Option[TokenBucket],
    requests: Option[TokenBucket],
    inFlight: Map[Long, Ticket],
    virtualTime: Double,
    pausedUntil: Long
):
  import FairScheduler.Tenant

  def offer(ticket: Ticket): Either[Rejection, FairScheduler] =
    tenants.get(ticket.tenant) match
      case None                                            => Left(Rejection.UnknownTenant)
      case Some(t) if t.queue.sizeIs >= t.policy.maxQueued => Left(Rejection.QueueFull)
      case Some(t)                                         =>
        val start = if t.queue.isEmpty then math.max(t.service, virtualTime) else t.service
        Right(updated(ticket.tenant, t.copy(queue = t.queue.enqueue(ticket), service = start)))

  /** Drops expired requests, then admits as many as the quota allows, in fair order. */
  def poll(now: Long): (FairScheduler, Poll) =
    val (live, expired) = refill(now).dropExpired(now)
    val (next, admitted, quotaWait) = live.admitAll(now, Vector.empty)
    val nextDeadline = next.tenants.valuesIterator.flatMap(_.queue).map(_.deadline)
    val wakeAt = (quotaWait.iterator ++ nextDeadline).minOption
    (next, Poll(admitted, expired, wakeAt))

  /** Charges a request that was already admitted, for example by a board that has since stopped.
    *
    * The ticket occupies a place in [[inFlight]] and spends the same tokens and request as a fresh
    * admission. Settling it later corrects the estimate in the usual way.
    */
  def restoreInFlight(ticket: Ticket, now: Long): FairScheduler =
    if inFlight.contains(ticket.id) then this
    else
      tenants.get(ticket.tenant) match
        case None         => this
        case Some(tenant) =>
          refill(now).copy(
            tenants = tenants.updated(
              ticket.tenant,
              tenant.copy(
                service = tenant.service + charged(ticket.cost) / tenant.policy.weight
              )
            ),
            tokens = tokens.map(_.take(ticket.cost.toDouble)),
            requests = requests.map(_.take(1)),
            inFlight = inFlight.updated(ticket.id, ticket),
            virtualTime = math.max(virtualTime, tenant.service)
          )

  /** Replaces the estimate with what the request really used. */
  def settle(id: Long, actualTokens: Long, now: Long): FairScheduler =
    inFlight.get(id).fold(this) { ticket =>
      val difference = (actualTokens - ticket.cost).toDouble
      val correction = charged(actualTokens) - charged(ticket.cost)
      val tenant = tenants(ticket.tenant)
      refill(now)
        .copy(inFlight = inFlight - id)
        .charge(difference)
        .updated(
          ticket.tenant,
          tenant.copy(
            service = tenant.service + correction / tenant.policy.weight,
            tokensServed = tenant.tokensServed + actualTokens
          )
        )
    }

  /** Puts a request the upstream refused back where it was in its tenant's queue. The tokens are
    * refunded but the request is not, because providers count refused requests too.
    */
  def requeue(id: Long, now: Long): FairScheduler =
    inFlight.get(id).fold(this) { ticket =>
      val tenant = tenants(ticket.tenant)
      val (before, after) = tenant.queue.span(_.id < id)
      refill(now)
        .copy(inFlight = inFlight - id)
        .charge(-ticket.cost.toDouble)
        .updated(
          ticket.tenant,
          tenant.copy(
            queue = before.enqueue(ticket).enqueueAll(after),
            service = tenant.service - charged(ticket.cost) / tenant.policy.weight
          )
        )
    }

  def cancel(id: Long): FairScheduler =
    copy(tenants = tenants.transform((_, t) => t.copy(queue = t.queue.filterNot(_.id == id))))

  /** Holds all admissions, for example after the upstream answered with a retry delay. */
  def pauseUntil(time: Long): FairScheduler = copy(pausedUntil = math.max(pausedUntil, time))

  /** Applies the upstream's own count of what is left. It can only lower the local level: the
    * account may be shared with callers this process cannot see.
    */
  def observeRemaining(
      tokensLeft: Option[Double],
      requestsLeft: Option[Double],
      now: Long
  ): FairScheduler =
    val current = refill(now)
    current.copy(
      tokens = current.tokens.map(b => tokensLeft.fold(b)(b.clampTo)),
      requests = current.requests.map(b => requestsLeft.fold(b)(b.clampTo))
    )

  /** Rough time for a tenant's queue to clear at its current share, used for `Retry-After`. */
  def drainEstimateMs(name: String): Option[Long] =
    for
      bucket <- tokens
      tenant <- tenants.get(name)
    yield
      val competing = tenants.valuesIterator
        .filter(t => t.queue.nonEmpty || (t eq tenant))
        .map(_.policy.weight)
        .sum
      val share = tenant.policy.weight / competing
      math.ceil(tenant.queue.iterator.map(_.cost).sum / (bucket.perMs * share)).toLong

  /** Bucket levels and tenant counters a replacement board can restore. Not a replicated log. */
  def quotaState: FairScheduler.QuotaState =
    FairScheduler.QuotaState(
      tokens = tokens.map(b => FairScheduler.BucketState(b.level, b.updatedAt)),
      requests = requests.map(b => FairScheduler.BucketState(b.level, b.updatedAt)),
      pausedUntil = pausedUntil,
      tenants =
        tenants.view.mapValues(t => FairScheduler.TenantState(t.service, t.tokensServed)).toMap
    )

  /** Restores saved bucket levels, refilling them for the time since they were written. */
  def restoreQuota(state: FairScheduler.QuotaState, now: Long): FairScheduler =
    copy(
      tokens = tokens.map { bucket =>
        state.tokens.fold(bucket)(saved =>
          bucket.copy(level = saved.level, updatedAt = saved.updatedAt).at(now)
        )
      },
      requests = requests.map { bucket =>
        state.requests.fold(bucket)(saved =>
          bucket.copy(level = saved.level, updatedAt = saved.updatedAt).at(now)
        )
      },
      pausedUntil = math.max(pausedUntil, state.pausedUntil),
      tenants = tenants.transform { (name, tenant) =>
        state.tenants.get(name) match
          case None        => tenant
          case Some(saved) =>
            tenant.copy(service = saved.service, tokensServed = saved.tokensServed)
      },
      virtualTime =
        math.max(virtualTime, state.tenants.valuesIterator.map(_.service).maxOption.getOrElse(0.0))
    )

  /** Puts a leftover admission back in flight without charging the buckets again. */
  def adoptInFlight(ticket: Ticket): FairScheduler =
    if inFlight.contains(ticket.id) then this
    else copy(inFlight = inFlight.updated(ticket.id, ticket))

  /** Returns tokens and a request slot when a leftover admission expired after its charge was
    * saved.
    */
  def refund(cost: Long, now: Long): FairScheduler =
    refill(now)
      .copy(
        tokens = tokens.map(_.give(cost.toDouble)),
        requests = requests.map(_.give(1))
      )

  def snapshot(now: Long): Snapshot =
    val current = refill(now)
    val running = inFlight.valuesIterator.toVector.groupMapReduce(_.tenant)(_ => 1)(_ + _)
    Snapshot(
      tenants = tenants.toVector.sortBy(_._1).map { (name, t) =>
        TenantSnapshot(
          name,
          t.policy.weight,
          t.queue.size,
          running.getOrElse(name, 0),
          t.tokensServed
        )
      },
      tokensAvailable = current.tokens.map(_.level),
      requestsAvailable = current.requests.map(_.level),
      pausedForMs = math.max(0L, pausedUntil - now)
    )

  /** What a request costs its tenant's share, in tokens.
    *
    * With a token and a request limit, one request is worth at least `tokensPerMinute /
    * requestsPerMinute` tokens. Otherwise a tenant with many tiny requests would take nearly every
    * slot whenever requests are the limit that runs out. With only a request limit, each counts as 1.
    */
  private def charged(tokens: Long): Double =
    (limits.tokensPerMinute, limits.requestsPerMinute) match
      case (Some(perMinute), Some(requests)) => math.max(tokens.toDouble, perMinute / requests)
      case (None, Some(_))                   => 1.0
      case _                                 => tokens.toDouble

  private def updated(name: String, tenant: Tenant): FairScheduler =
    copy(tenants = tenants.updated(name, tenant))

  private def refill(now: Long): FairScheduler =
    copy(tokens = tokens.map(_.at(now)), requests = requests.map(_.at(now)))

  private def charge(amount: Double): FairScheduler =
    copy(tokens = tokens.map(b => if amount >= 0 then b.take(amount) else b.give(-amount)))

  private def dropExpired(now: Long): (FairScheduler, Vector[Ticket]) =
    val expired = tenants.valuesIterator.flatMap(_.queue.filter(_.deadline <= now)).toVector
    if expired.isEmpty then (this, expired)
    else
      val kept = tenants.transform((_, t) => t.copy(queue = t.queue.filter(_.deadline > now)))
      (copy(tenants = kept), expired.sortBy(_.id))

  @tailrec
  private def admitAll(
      now: Long,
      admitted: Vector[Ticket]
  ): (FairScheduler, Vector[Ticket], Option[Long]) =
    if limits.maxConcurrent.exists(inFlight.size >= _) then (this, admitted, None)
    else
      nextInLine match
        case None                 => (this, admitted, None)
        case Some((name, tenant)) =>
          val ticket = tenant.queue.head
          // The first in line is never skipped for a smaller request, or large ones would starve.
          val wait = Vector(
            pausedUntil - now,
            requests.fold(0L)(_.msUntil(1)),
            tokens.fold(0L)(b => b.msUntil(ticket.cost + limits.cushion * b.capacity))
          ).max
          if wait > 0 then (this, admitted, Some(now + wait))
          else
            copy(
              tenants = tenants.updated(
                name,
                tenant.copy(
                  queue = tenant.queue.tail,
                  service = tenant.service + charged(ticket.cost) / tenant.policy.weight
                )
              ),
              tokens = tokens.map(_.take(ticket.cost.toDouble)),
              requests = requests.map(_.take(1)),
              inFlight = inFlight.updated(ticket.id, ticket),
              virtualTime = math.max(virtualTime, tenant.service)
            ).admitAll(now, admitted :+ ticket)

  private def nextInLine: Option[(String, Tenant)] =
    tenants.iterator.filter(_._2.queue.nonEmpty).minByOption((_, t) => (t.service, t.queue.head.id))

object FairScheduler:

  final case class Tenant(
      policy: TenantPolicy,
      queue: Queue[Ticket] = Queue.empty,
      service: Double = 0.0,
      tokensServed: Long = 0L
  )

  final case class BucketState(level: Double, updatedAt: Long)

  final case class TenantState(service: Double, tokensServed: Long)

  final case class QuotaState(
      tokens: Option[BucketState],
      requests: Option[BucketState],
      pausedUntil: Long,
      tenants: Map[String, TenantState]
  )

  def apply(limits: Limits, tenants: Map[String, TenantPolicy], now: Long): FairScheduler =
    require(tenants.nonEmpty, "at least one tenant is required")
    new FairScheduler(
      limits = limits,
      tenants = tenants.transform((_, policy) => Tenant(policy)),
      tokens = limits.tokensPerMinute.map(TokenBucket.perMinute(_, limits.burstSeconds, now)),
      requests = limits.requestsPerMinute.map(TokenBucket.perMinute(_, limits.burstSeconds, now)),
      inFlight = Map.empty,
      virtualTime = 0.0,
      pausedUntil = now
    )
