package fairweir.gateway

import fairweir.core.{Snapshot, Usage}

import java.util.concurrent.ConcurrentHashMap
import java.util.concurrent.atomic.LongAdder
import scala.jdk.CollectionConverters.*

/** How a request ended, from the tenant's point of view. */
enum Outcome(val label: String):
  case Answered extends Outcome("answered")
  case QueueFull extends Outcome("queue_full")
  case WaitedTooLong extends Outcome("waited_too_long")
  case BoardUnreachable extends Outcome("board_unreachable")
  case UpstreamError extends Outcome("upstream_error")
  case CutOff extends Outcome("cut_off")
  case ClientGone extends Outcome("client_gone")

/** Counters in the Prometheus text format. Label values only come from the configuration, so the
  * number of series is bounded.
  */
final class Metrics:
  private val counters = ConcurrentHashMap[(String, String), LongAdder]()
  private val waits = ConcurrentHashMap[(String, String), Metrics.Histogram]()

  def finished(pool: String, tenant: String, outcome: Outcome): Unit =
    add("fairweir_requests_total", labels(pool, tenant, "outcome" -> outcome.label), 1)

  def used(pool: String, tenant: String, usage: Usage): Unit =
    add("fairweir_tokens_total", labels(pool, tenant, "kind" -> "input"), usage.input)
    add("fairweir_tokens_total", labels(pool, tenant, "kind" -> "output"), usage.output)

  def refusedUpstream(pool: String): Unit =
    add("fairweir_upstream_refusals_total", render("pool" -> pool), 1)

  def waited(pool: String, tenant: String, ms: Long): Unit =
    waits.computeIfAbsent((pool, tenant), _ => Metrics.Histogram()).observe(ms)

  def exposition(pools: Seq[(String, Snapshot)]): String =
    val counted =
      counters.asScala.toVector.map { case ((name, labels), n) => (name, labels, n.sum.toDouble) }
    val gauges = pools.toVector.flatMap { (pool, s) =>
      s.tenants.flatMap { t =>
        Vector(
          ("fairweir_queued_requests", labels(pool, t.name), t.queued.toDouble),
          ("fairweir_running_requests", labels(pool, t.name), t.inFlight.toDouble)
        )
      } ++ s.tokensAvailable.map(("fairweir_tokens_available", render("pool" -> pool), _))
    }
    val scalars =
      (counted ++ gauges).groupBy(_._1).toVector.sortBy(_._1).flatMap { (name, samples) =>
        val kind = if name.endsWith("_total") then "counter" else "gauge"
        s"# TYPE $name $kind" +:
          samples.sortBy(_._2).map((_, labels, v) => s"$name{$labels} ${number(v)}")
      }
    (scalars ++ histograms).mkString("", "\n", "\n")

  private def histograms: Vector[String] =
    val name = "fairweir_queue_wait_seconds"
    val series = waits.asScala.toVector.sortBy(_._1).flatMap { case ((pool, tenant), histogram) =>
      // The format requires buckets in increasing order.
      val buckets = histogram.cumulative.map { (le, n) =>
        s"${name}_bucket{${labels(pool, tenant, "le" -> le)}} $n"
      }
      val seconds = number(histogram.sumMs.sum / 1_000.0)
      buckets ++ Vector(
        s"${name}_sum{${labels(pool, tenant)}} $seconds",
        s"${name}_count{${labels(pool, tenant)}} ${histogram.cumulative.last._2}"
      )
    }
    if series.isEmpty then series else s"# TYPE $name histogram" +: series

  private def number(v: Double) =
    if v == Math.rint(v) && v.abs < 1e15 then v.toLong.toString else v.toString

  private def add(name: String, labels: String, amount: Long): Unit =
    counters.computeIfAbsent((name, labels), _ => LongAdder()).add(amount)

  private def labels(pool: String, tenant: String, more: (String, String)*) =
    render(Seq("pool" -> pool, "tenant" -> tenant) ++ more*)

  private def render(pairs: (String, String)*) = pairs
    .map((k, v) => s"$k=\"${v.replace("\\", "\\\\").replace("\"", "\\\"").replace("\n", "\\n")}\"")
    .mkString(",")

object Metrics:
  private val WaitBucketsMs = Vector(10L, 50L, 100L, 500L, 1_000L, 2_500L, 5_000L, 15_000L, 60_000L)

  private final class Histogram:
    private val counts = Vector.fill(WaitBucketsMs.size + 1)(LongAdder())
    val sumMs = LongAdder()

    def observe(ms: Long): Unit =
      val bucket = WaitBucketsMs.indexWhere(ms <= _)
      counts(if bucket == -1 then WaitBucketsMs.size else bucket).increment()
      sumMs.add(ms)

    def cumulative: Vector[(String, Long)] =
      val bounds = WaitBucketsMs.map(b => (b / 1_000.0).toString) :+ "+Inf"
      bounds.zip(counts.map(_.sum).scanLeft(0L)(_ + _).tail)
