package fairweir.core

import munit.ScalaCheckSuite
import org.scalacheck.Gen
import org.scalacheck.Prop.*

class FairSchedulerProperties extends ScalaCheckSuite:
  private val Rate = 100_000.0
  private val MaxCost = 5_000L

  private val costs = Gen.listOfN(60, Gen.chooseNum(1L, MaxCost))
  private val weights = Gen.chooseNum(1, 8).map(_ / 2.0)

  private def patient(weight: Double) = TenantPolicy(weight, Int.MaxValue, Long.MaxValue / 4)

  private def offerAll(s: FairScheduler, tenant: String, costs: List[Long], firstId: Long) =
    costs.zipWithIndex.foldLeft(s) { case (acc, (cost, i)) =>
      acc.offer(Ticket(firstId + i, tenant, cost, 0, Long.MaxValue / 2)).toOption.get
    }

  private def admissions(start: FairScheduler): Vector[(Long, Ticket)] =
    Iterator
      .unfold(Option((start, 0L))) {
        case None           => None
        case Some((s, now)) =>
          val (next, poll) = s.poll(now)
          Some((poll.admitted.map(now -> _), poll.wakeAt.map((next, _))))
      }
      .flatten
      .toVector

  /** Ranges from never binding to always binding, given request sizes up to `MaxCost`. */
  private val requestLimits = Gen.option(Gen.chooseNum(10.0, 200.0))

  property("two busy tenants never drift further apart than one request each"):
    // Shrinking five generators of long lists takes minutes and can leave the valid range.
    forAllNoShrink(costs, costs, weights, weights, requestLimits) {
      (a, b, weightA, weightB, requests) =>
        val floor = requests.fold(0.0)(Rate / _)
        val empty = FairScheduler(
          Limits(Some(Rate), requestsPerMinute = requests, burstSeconds = 6),
          Map("a" -> patient(weightA), "b" -> patient(weightB)),
          0
        )
        val order = admissions(offerAll(offerAll(empty, "a", a, 0), "b", b, 1_000)).map(_._2)
        val whileBothWait =
          order.take(
            math.min(order.lastIndexWhere(_.tenant == "a"), order.lastIndexWhere(_.tenant == "b"))
          )
        val gaps = whileBothWait
          .scanLeft((0.0, 0.0)) { case ((x, y), t) =>
            val share = math.max(t.cost.toDouble, floor)
            if t.tenant == "a" then (x + share / weightA, y) else (x, y + share / weightB)
          }
          .map((x, y) => math.abs(x - y))
        val largest = math.max(MaxCost.toDouble, floor)
        gaps.max <= largest / weightA + largest / weightB + 1e-6
    }

  property("admitted tokens never exceed the burst plus the refill"):
    forAll(costs, costs) { (a, b) =>
      val limits = Limits(tokensPerMinute = Some(Rate), burstSeconds = 6)
      val empty = FairScheduler(limits, Map("a" -> patient(1), "b" -> patient(1)), 0)
      val burst = Rate * 6 / 60
      admissions(offerAll(offerAll(empty, "a", a, 0), "b", b, 1_000))
        .scanLeft((0L, 0L)) { case ((_, total), (time, t)) => (time, total + t.cost) }
        .forall((time, total) => total <= burst + time * Rate / 60_000 + 1e-3)
    }

  property("every request is admitted exactly once and in order within its tenant"):
    forAll(costs, costs) { (a, b) =>
      val limits = Limits(tokensPerMinute = Some(Rate), burstSeconds = 6)
      val empty = FairScheduler(limits, Map("a" -> patient(1), "b" -> patient(3)), 0)
      val ids = admissions(offerAll(offerAll(empty, "a", a, 0), "b", b, 1_000)).map(_._2.id)
      ids.filter(_ < 1_000) == Vector.range(0L, 60L) &&
      ids.filter(_ >= 1_000) == Vector.range(1_000L, 1_060L)
    }

  property("after settling, buckets and shares reflect actual use, not the estimates"):
    forAll(Gen.listOfN(20, Gen.zip(Gen.chooseNum(1L, MaxCost), Gen.chooseNum(1L, MaxCost)))) {
      pairs =>
        val limits = Limits(tokensPerMinute = Some(Rate * 100), burstSeconds = 60)
        val empty = FairScheduler(limits, Map("a" -> patient(2)), 0)
        val (running, _) = offerAll(empty, "a", pairs.map(_._1), 0).poll(0)
        val settled = pairs.zipWithIndex.foldLeft(running) { case (s, ((_, actual), id)) =>
          s.settle(id, actual, 0)
        }
        val used = pairs.map(_._2).sum
        math.abs(settled.tenants("a").service - used / 2.0) < 1e-6 &&
        settled.tenants("a").tokensServed == used &&
        settled.inFlight.isEmpty
    }
