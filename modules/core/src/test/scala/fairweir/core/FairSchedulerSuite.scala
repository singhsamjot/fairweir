package fairweir.core

import munit.FunSuite

class FairSchedulerSuite extends FunSuite:
  private val policy = TenantPolicy(maxWaitMs = 1_000_000)

  private def scheduler(
      limits: Limits = Limits(tokensPerMinute = Some(60_000), burstSeconds = 1),
      tenants: Map[String, TenantPolicy] = Map("chat" -> policy, "batch" -> policy)
  ) = FairScheduler(limits, tenants, now = 0)

  private def ticket(id: Long, tenant: String, cost: Long = 1_000, now: Long = 0) =
    Ticket(id, tenant, cost, now, now + 1_000_000)

  extension (s: FairScheduler)
    private def offerAll(tickets: Ticket*): FairScheduler =
      tickets.foldLeft(s)((acc, t) => acc.offer(t).fold(r => fail(r.toString), identity))

    /** Polls at every wake-up until nothing is queued, and returns admissions with their times. */
    private def drain(from: Long = 0): Vector[(Long, Long)] =
      @annotation.tailrec
      def loop(s: FairScheduler, now: Long, seen: Vector[(Long, Long)]): Vector[(Long, Long)] =
        val (next, poll) = s.poll(now)
        val all = seen ++ poll.admitted.map(t => t.id -> now)
        poll.wakeAt match
          case Some(time) => loop(next, time, all)
          case None       => all
      loop(s, from, Vector.empty)

  test("a tenant that arrives late goes ahead of another tenant's backlog"):
    val flooded = scheduler().offerAll((1L to 40L).map(ticket(_, "batch"))*)
    val (running, first) = flooded.poll(0)
    assertEquals(first.admitted.map(_.id), Vector(1L))
    val order = running.offerAll(ticket(41, "chat", now = 10)).drain(10).map(_._1)
    assertEquals(order.head, 41L)

  test("tenants with equal weight alternate, however uneven their queues are"):
    val order = scheduler()
      .offerAll((1L to 10L).map(ticket(_, "batch"))*)
      .offerAll((11L to 13L).map(ticket(_, "chat"))*)
      .drain()
      .map(_._1)
    assertEquals(order.take(6), Vector(1L, 11L, 2L, 12L, 3L, 13L))

  test("shares follow tokens, not request counts"):
    val order = scheduler()
      .offerAll((1L to 5L).map(ticket(_, "batch", cost = 1_000))*)
      .offerAll((11L to 40L).map(ticket(_, "chat", cost = 100))*)
      .drain()
    val chatBeforeThirdBatch = order.takeWhile(_._1 != 3L).count(_._1 > 10)
    assertEquals(chatBeforeThirdBatch, 20)

  test("a large request at the front is not overtaken by smaller ones"):
    val limits = Limits(tokensPerMinute = Some(60_000), burstSeconds = 5)
    val s = scheduler(limits).offerAll(ticket(1, "batch", 4_000)).poll(0)._1
    val order = s.offerAll(ticket(2, "chat", 5_000), ticket(3, "batch", 100)).drain()
    assertEquals(order.map(_._1), Vector(2L, 3L))

  test("idle time cannot be saved up and spent as a burst"):
    val busy = scheduler().offerAll((1L to 30L).map(ticket(_, "batch"))*)
    val afterTen = (0 until 10).foldLeft(busy)((s, i) => s.poll(i * 1_000L)._1)
    val order = afterTen
      .offerAll((31L to 40L).map(ticket(_, "chat", now = 9_500))*)
      .drain(10_000)
      .map(_._1)
    assert(order.take(6).count(_ <= 30) >= 2, order.toString)

  test("an unused share is available to whoever is waiting"):
    val times = scheduler().offerAll((1L to 5L).map(ticket(_, "batch"))*).drain().map(_._2)
    assertEquals(times, Vector(0L, 1_000L, 2_000L, 3_000L, 4_000L))

  test("settling corrects the bucket and the tenant's share"):
    val (running, _) = scheduler().offerAll(ticket(1, "batch", 1_000)).poll(0)
    val cheaper = running.settle(1, actualTokens = 200, now = 0)
    assertEquals(cheaper.snapshot(0).tokensAvailable, Some(800.0))
    assertEquals(cheaper.tenants("batch").service, 200.0)
    assertEquals(running.settle(1, 3_000, 0).snapshot(0).tokensAvailable, Some(-2_000.0))

  test("settling twice changes nothing the second time"):
    val once = scheduler().offerAll(ticket(1, "batch")).poll(0)._1.settle(1, 500, 0)
    assertEquals(once.settle(1, 500, 0), once)

  test("a refused request returns to its place and its tokens are refunded"):
    val limits = Limits(tokensPerMinute = Some(60_000), burstSeconds = 2)
    val s = scheduler(limits).offerAll((1L to 3L).map(ticket(_, "batch"))*).poll(0)._1
    val back = s.requeue(2, 0).requeue(1, 0).pauseUntil(5_000)
    assertEquals(back.tenants("batch").queue.map(_.id).toList, List(1L, 2L, 3L))
    assertEquals(back.tenants("batch").service, 0.0)
    assertEquals(back.poll(100)._2.wakeAt, Some(5_000L))
    assertEquals(back.poll(5_000)._2.admitted.map(_.id), Vector(1L, 2L))

  test("requests past their deadline are dropped and reported"):
    val s = scheduler()
      .offerAll(ticket(1, "batch"), ticket(2, "batch").copy(deadline = 500), ticket(3, "chat"))
    val (first, _) = s.poll(0)
    val (_, poll) = first.poll(500)
    assertEquals(poll.expired.map(_.id), Vector(2L))

  test("a request behind others can expire before them"):
    val waiting = scheduler(Limits(maxConcurrent = Some(1))).offerAll(
      ticket(1, "batch"),
      ticket(2, "batch"),
      ticket(3, "batch").copy(deadline = 300)
    )
    val (running, first) = waiting.poll(0)
    assertEquals(first.wakeAt, Some(300L))
    assertEquals(running.poll(300)._2.expired.map(_.id), Vector(3L))

  test("polling is due no later than the next deadline"):
    val s = scheduler().offerAll(ticket(1, "batch"), ticket(2, "batch").copy(deadline = 300))
    assertEquals(s.poll(0)._2.wakeAt, Some(300L))

  test("a full queue only turns away its own tenant"):
    val small = Map("chat" -> policy, "batch" -> policy.copy(maxQueued = 2))
    val s = scheduler(tenants = small).offerAll(ticket(1, "batch"), ticket(2, "batch"))
    assertEquals(s.offer(ticket(3, "batch")), Left(Rejection.QueueFull))
    assert(s.offer(ticket(4, "chat")).isRight)
    assertEquals(s.offer(ticket(5, "nobody")), Left(Rejection.UnknownTenant))

  test("concurrency can be the limit, for self-hosted models"):
    val s = scheduler(Limits(maxConcurrent = Some(2)))
      .offerAll((1L to 5L).map(ticket(_, "batch"))*)
      .offerAll(ticket(6, "chat"))
    val (running, poll) = s.poll(0)
    assertEquals(poll.admitted.map(_.id), Vector(1L, 6L))
    assertEquals(running.poll(1)._2.admitted, Vector.empty)
    assertEquals(running.settle(1, 1_000, 1).poll(1)._2.admitted.map(_.id), Vector(2L))

  test("requests per minute are limited independently of tokens"):
    val s = scheduler(Limits(requestsPerMinute = Some(60), burstSeconds = 1))
      .offerAll(ticket(1, "chat", 1), ticket(2, "chat", 1))
    assertEquals(s.drain(), Vector(1L -> 0L, 2L -> 1_000L))

  private def firstTen(limits: Limits): Map[String, Int] =
    val small = (1L to 40L).map(ticket(_, "batch", 100))
    val large = (41L to 80L).map(ticket(_, "chat", 1_000))
    val order = scheduler(limits).offerAll((small ++ large)*).drain().map(_._1).take(10)
    Map("batch" -> order.count(_ <= 40), "chat" -> order.count(_ > 40))

  test("many tiny requests cannot take every slot when requests are the scarce limit"):
    val both = Limits(Some(600_000), requestsPerMinute = Some(60), burstSeconds = 1)
    assertEquals(firstTen(both), Map("batch" -> 5, "chat" -> 5))
    assertEquals(firstTen(both.copy(tokensPerMinute = None)), Map("batch" -> 5, "chat" -> 5))

  test("settling and requeueing change the share by what was charged"):
    val both = Limits(Some(60_000), requestsPerMinute = Some(60), burstSeconds = 60)
    val (running, _) = scheduler(both).offerAll(ticket(1, "chat", 3_000)).poll(0)
    assertEquals(running.tenants("chat").service, 3_000.0)
    assertEquals(running.settle(1, 10, 0).tenants("chat").service, 1_000.0)
    assertEquals(running.requeue(1, 0).tenants("chat").service, 0.0)

  test("a request limit with room to spare leaves shares counted in tokens"):
    val both = Limits(Some(60_000), requestsPerMinute = Some(6_000), burstSeconds = 1)
    assertEquals(firstTen(both), firstTen(both.copy(requestsPerMinute = None)))

  test("a cushion delays admission until it is covered, without lowering the rate"):
    val limits = Limits(tokensPerMinute = Some(60_000), burstSeconds = 4, cushion = 0.25)
    val s = scheduler(limits).offerAll((1L to 6L).map(ticket(_, "batch"))*)
    assertEquals(s.drain().map(_._2), Vector(0L, 0L, 0L, 1_000L, 2_000L, 3_000L))

  test("a cancelled request frees its place"):
    val s = scheduler().offerAll(ticket(1, "chat"), ticket(2, "chat")).cancel(1)
    assertEquals(s.drain().map(_._1), Vector(2L))

  test("the drain estimate accounts for the tenant's share"):
    val s = scheduler().offerAll(ticket(1, "batch", 6_000), ticket(2, "chat", 1_000))
    assertEquals(s.drainEstimateMs("batch"), Some(12_000L))

  test("a restored quota keeps spent tokens charged after a restart"):
    val limits = Limits(tokensPerMinute = Some(60_000), burstSeconds = 1)
    val admitted = scheduler(limits).offerAll(ticket(1, "chat", 1_000)).poll(0)._1
    val saved = admitted.quotaState
    val restarted = scheduler(limits).restoreQuota(saved, 0).adoptInFlight(ticket(1, "chat", 1_000))
    assertEquals(restarted.snapshot(0).tokensAvailable, admitted.snapshot(0).tokensAvailable)
    val waiting = restarted.offerAll(ticket(2, "batch", 1_000))
    assert(waiting.poll(0)._2.admitted.isEmpty)

  test("a restored admission stays charged until it settles"):
    val limits = Limits(tokensPerMinute = Some(60_000), burstSeconds = 2, maxConcurrent = Some(1))
    val restored = scheduler(limits).restoreInFlight(ticket(7, "batch", 1_000), 0)
    assertEquals(restored.snapshot(0).tokensAvailable, Some(1_000.0))
    assertEquals(restored.inFlight.keySet, Set(7L))
    val waiting = restored.offerAll(ticket(8, "chat", 1_000))
    assertEquals(waiting.poll(0)._2.admitted, Vector.empty)
    val after = waiting.settle(7, 1_000, 0)
    assertEquals(after.poll(0)._2.admitted.map(_.id), Vector(8L))
