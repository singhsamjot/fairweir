package fairweir.sim

import fairweir.core.*

import scala.collection.mutable

/** How requests from the two tenants reach the provider. */
enum Strategy(val label: String):
  /** Every client calls the provider itself and retries on 429 the way the official SDKs do. */
  case Direct extends Strategy("Straight to the provider")

  /** One first-come, first-served queue in front of the provider. */
  case SharedQueue extends Strategy("One shared queue")

  case Fair extends Strategy("fairweir")

/** A batch job with a fixed number of workers shares a quota with a chat product.
  *
  * Each batch worker sends its next request as soon as the last one ends. Chat requests arrive at
  * random times and do not wait for each other.
  */
final case class Scenario(
    tokensPerMinute: Int = 120_000,
    burstSeconds: Double = 10,
    batchWorkers: Int = 24,
    batchTokens: Int = 2_000,
    chatPerMinute: Int = 12,
    chatTokens: Int = 2_000,
    chatWeight: Double = 1,
    batchWeight: Double = 1,
    durationMs: Long = 180_000,
    maxWaitMs: Long = 60_000,
    seed: Long = 7
)

final case class ChatPoint(arrivedAt: Long, waitMs: Long, answered: Boolean)

final case class TenantResult(answered: Int, failed: Int, p50WaitMs: Long, p95WaitMs: Long)

final case class ServedSlice(startMs: Long, chatTokens: Long, batchTokens: Long)

final case class Result(
    strategy: Strategy,
    chat: TenantResult,
    batch: TenantResult,
    refusals: Int,
    quotaUsed: Double,
    chatPoints: Vector[ChatPoint],
    served: Vector[ServedSlice]
)

object Simulation:
  val SliceMs = 5_000L
  private val MaxAttempts = 3
  private val Cushion = 0.1
  private val Chat = "chat"
  private val Batch = "batch"

  def compare(scenario: Scenario): Vector[Result] =
    Strategy.values.toVector.map(run(scenario, _))

  def run(scenario: Scenario, strategy: Strategy): Result = new Run(scenario, strategy).result()

  def percentile(sorted: IndexedSeq[Long], q: Double): Long =
    if sorted.isEmpty then 0L
    else sorted(math.min(sorted.size - 1, math.max(0, math.ceil(q * sorted.size).toInt - 1)))

  private final case class Request(
      id: Long,
      tenant: String,
      arrivedAt: Long,
      input: Long,
      output: Long
  ):
    def total: Long = input + output

  private enum Event:
    case Arrive(request: Request)
    case Call(request: Request, attempt: Int)
    case Finish(request: Request)
    case Wake

  private final case class Outcome(request: Request, waitMs: Long, answered: Boolean)

  private final class Run(scenario: Scenario, strategy: Strategy):
    import scenario.*

    private val sizes = Rng(seed)
    private val jitter = Rng(seed + 1)
    private val agenda =
      mutable.PriorityQueue.empty[(Long, Long, Event)](using
        Ordering.by[(Long, Long, Event), (Long, Long)](e => (e._1, e._2)).reverse
      )
    private var sequence = 0L
    private var wakeDue = Long.MaxValue
    private var nextId = 0L

    private var provider = TokenBucket.perMinute(tokensPerMinute, burstSeconds, 0L)
    private var refusals = 0
    private val outcomes = Vector.newBuilder[Outcome]
    private val slices = mutable.TreeMap.empty[Long, (Long, Long)]

    private val requests = mutable.HashMap.empty[Long, Request]
    private var models = Map.empty[String, CostModel].withDefaultValue(CostModel())
    private var scheduler = FairScheduler(
      Limits(
        tokensPerMinute = Some(tokensPerMinute),
        burstSeconds = burstSeconds,
        cushion = Cushion
      ),
      Map(
        lane(Chat) -> TenantPolicy(chatWeight, Int.MaxValue, maxWaitMs),
        lane(Batch) -> TenantPolicy(batchWeight, Int.MaxValue, maxWaitMs)
      ),
      0L
    )

    private def lane(tenant: String): String =
      if strategy == Strategy.SharedQueue then "everyone" else tenant

    def result(): Result =
      chatArrivals().foreach(r => at(r.arrivedAt, Event.Arrive(r)))
      (1 to batchWorkers).foreach(_ => startBatch(0L))
      while agenda.nonEmpty do
        val (now, _, event) = agenda.dequeue()
        handle(now, event)
      summarize(outcomes.result())

    private def handle(now: Long, event: Event): Unit = event match
      case Event.Arrive(request) if strategy == Strategy.Direct =>
        callDirectly(now, request, attempt = 1)
      case Event.Arrive(request) =>
        requests(request.id) = request
        val cost = models(request.tenant).estimate(request.input, None)
        val ticket = Ticket(request.id, lane(request.tenant), cost, now, now + maxWaitMs)
        scheduler.offer(ticket).foreach(s => scheduler = s)
        dispatch(now)
      case Event.Call(request, attempt) => callDirectly(now, request, attempt)
      case Event.Finish(request)        =>
        if strategy != Strategy.Direct then
          val model = models(request.tenant)
          models = models.updated(
            request.tenant,
            model.observe(request.input, Usage(request.input, request.output))
          )
          scheduler = scheduler.settle(request.id, request.total, now)
          dispatch(now)
        if request.tenant == Batch then startBatch(now)
      case Event.Wake if now == wakeDue =>
        wakeDue = Long.MaxValue
        dispatch(now)
      case Event.Wake => () // An earlier wake-up replaced this one.

    private def callDirectly(now: Long, request: Request, attempt: Int): Unit =
      providerAccepts(now, request) match
        case None                              => accepted(now, request)
        case Some(_) if attempt == MaxAttempts => failed(now, request)
        case Some(retryAfter)                  =>
          at(
            now + (retryAfter * jitter.between(1.0, 1.25)).toLong,
            Event.Call(request, attempt + 1)
          )

    private def dispatch(now: Long): Unit =
      val (next, poll) = scheduler.poll(now)
      scheduler = next
      poll.expired.foreach(t => failed(now, requests(t.id)))
      poll.admitted.foreach { ticket =>
        val request = requests(ticket.id)
        providerAccepts(now, request) match
          case None             => accepted(now, request)
          case Some(retryAfter) =>
            scheduler = scheduler.requeue(ticket.id, now).pauseUntil(now + retryAfter)
      }
      val retryAt = Option.when(scheduler.pausedUntil > now)(scheduler.pausedUntil)
      (poll.wakeAt ++ retryAt).minOption.filter(_ < wakeDue).foreach { time =>
        wakeDue = time
        at(time, Event.Wake)
      }

    /** None when accepted, otherwise the retry delay the provider asks for. */
    private def providerAccepts(now: Long, request: Request): Option[Long] =
      provider = provider.at(now)
      val wait = provider.msUntil(request.total.toDouble)
      if wait == 0 then
        provider = provider.take(request.total.toDouble)
        None
      else
        refusals += 1
        Some(wait)

    private def accepted(now: Long, request: Request): Unit =
      outcomes += Outcome(request, now - request.arrivedAt, answered = true)
      val slice = now / SliceMs * SliceMs
      val (chat, batch) = slices.getOrElse(slice, (0L, 0L))
      slices(slice) =
        if request.tenant == Chat then (chat + request.total, batch)
        else (chat, batch + request.total)
      at(now + 300 + request.output * 12, Event.Finish(request))

    private def failed(now: Long, request: Request): Unit =
      outcomes += Outcome(request, now - request.arrivedAt, answered = false)
      if request.tenant == Batch then startBatch(now + 1)

    private def startBatch(now: Long): Unit =
      if now < durationMs then at(now, Event.Arrive(request(Batch, now, batchTokens, 0.8)))

    private def chatArrivals(): Vector[Request] =
      if chatPerMinute <= 0 then Vector.empty
      else
        val gaps = Rng(seed + 2)
        Iterator
          .iterate(gaps.exponential(60_000.0 / chatPerMinute))(
            _ + gaps.exponential(60_000.0 / chatPerMinute)
          )
          .takeWhile(_ < durationMs)
          .map(time => request(Chat, time.toLong, chatTokens, 0.6))
          .toVector

    private def request(tenant: String, now: Long, tokens: Int, inputShare: Double): Request =
      nextId += 1
      val total = tokens * sizes.between(0.6, 1.4)
      val input = math.max(1L, (total * inputShare).toLong)
      Request(nextId, tenant, now, input, math.max(1L, total.toLong - input))

    private def at(time: Long, event: Event): Unit =
      sequence += 1
      agenda.enqueue((time, sequence, event))

    private def summarize(all: Vector[Outcome]): Result =
      val served = slices.toVector
        .filter(_._1 < durationMs)
        .map { case (start, (chat, batch)) => ServedSlice(start, chat, batch) }
      val offered = tokensPerMinute / 60_000.0 * durationMs + tokensPerMinute * burstSeconds / 60
      Result(
        strategy = strategy,
        chat = tenantResult(all.filter(_.request.tenant == Chat)),
        batch = tenantResult(all.filter(_.request.tenant == Batch)),
        refusals = refusals,
        quotaUsed = served.map(s => s.chatTokens + s.batchTokens).sum / offered,
        chatPoints = all
          .filter(_.request.tenant == Chat)
          .map(o => ChatPoint(o.request.arrivedAt, o.waitMs, o.answered))
          .sortBy(_.arrivedAt),
        served = served
      )

    private def tenantResult(outcomes: Vector[Outcome]): TenantResult =
      val waits = outcomes.filter(_.answered).map(_.waitMs).sorted
      TenantResult(
        answered = waits.size,
        failed = outcomes.size - waits.size,
        p50WaitMs = percentile(waits, 0.50),
        p95WaitMs = percentile(waits, 0.95)
      )
