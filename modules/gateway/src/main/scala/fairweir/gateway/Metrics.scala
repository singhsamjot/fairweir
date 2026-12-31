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
  case UpstreamError extends Outcome("upstream_error")
  case CutOff extends Outcome("cut_off")
  case ClientGone extends Outcome("client_gone")

/** Counters in the Prometheus text format. Label values only come from the configuration, so the
  * number of series is bounded.
  */
final class Metrics:
  private val counters = ConcurrentHashMap[(String, String), LongAdder]()

  def finished(pool: String, tenant: String, outcome: Outcome): Unit =
    add("fairweir_requests_total", labels(pool, tenant, "outcome" -> outcome.label), 1)

  def used(pool: String, tenant: String, usage: Usage): Unit =
    add("fairweir_tokens_total", labels(pool, tenant, "kind" -> "input"), usage.input)
    add("fairweir_tokens_total", labels(pool, tenant, "kind" -> "output"), usage.output)

  def refusedUpstream(pool: String): Unit =
    add("fairweir_upstream_refusals_total", render("pool" -> pool), 1)

  def waited(pool: String, tenant: String, ms: Long): Unit =
    val name = "fairweir_queue_wait_seconds"
    Metrics.WaitBucketsMs
      .filter(ms <= _)
      .foreach(b => add(s"${name}_bucket", labels(pool, tenant, "le" -> (b / 1_000.0).toString), 1))
    add(s"${name}_bucket", labels(pool, tenant, "le" -> "+Inf"), 1)
    add(s"${name}_count", labels(pool, tenant), 1)
    add(s"${name}_sum_ms", labels(pool, tenant), ms)

  def exposition(pools: Seq[(String, Snapshot)]): String =
    val counted = counters.asScala.toVector.map { case ((name, labels), n) =>
      if name.endsWith("_sum_ms") then (name.stripSuffix("_ms"), labels, n.sum / 1_000.0)
      else (name, labels, n.sum.toDouble)
    }
    val gauges = pools.toVector.flatMap { (pool, s) =>
      s.tenants.flatMap { t =>
        Vector(
          ("fairweir_queued_requests", labels(pool, t.name), t.queued.toDouble),
          ("fairweir_running_requests", labels(pool, t.name), t.inFlight.toDouble)
        )
      } ++ s.tokensAvailable.map(("fairweir_tokens_available", render("pool" -> pool), _))
    }
    (counted ++ gauges)
      .groupBy((name, _, _) => family(name))
      .toVector
      .sortBy(_._1)
      .flatMap { (family, samples) =>
        s"# TYPE $family ${kind(family)}" +:
          samples.sortBy(s => (s._1, s._2)).map((name, labels, v) => s"$name{$labels} ${number(v)}")
      }
      .mkString("", "\n", "\n")

  private def family(name: String) =
    if name.startsWith("fairweir_queue_wait_seconds") then "fairweir_queue_wait_seconds" else name

  private def kind(family: String) =
    if family.endsWith("_total") then "counter"
    else if family.endsWith("_seconds") then "histogram"
    else "gauge"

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
