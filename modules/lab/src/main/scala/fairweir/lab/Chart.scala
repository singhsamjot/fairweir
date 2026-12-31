package fairweir.lab

import fairweir.sim.{Result, Scenario, Simulation}

/** Draws one strategy as SVG: every chat request by how long it waited, and below it who got the
  * tokens. All strategies share the same axes, so the rows can be compared by eye.
  */
object Chart:
  private val Left = 46.0
  private val Right = 10.0
  private val WaitTop = 22.0
  private val WaitHeight = 104.0
  private val TokensTop = 158.0
  private val TokensHeight = 46.0
  private val Height = 232.0

  final case class Axes(maxWaitMs: Long, maxSliceTokens: Long)

  def axes(results: Vector[Result]): Axes =
    val longest = results.flatMap(_.chatPoints).filter(_.answered).map(_.waitMs).maxOption
    val busiest = results.flatMap(_.served).map(s => s.chatTokens + s.batchTokens).maxOption
    Axes(
      niceSeconds(longest.getOrElse(0L)) * 1_000L,
      busiest.getOrElse(1L).max(1L)
    )

  def svg(result: Result, scenario: Scenario, axes: Axes, width: Double): String =
    val plot = width - Left - Right
    def x(ms: Long) = Left + ms.toDouble / scenario.durationMs * plot
    def y(ms: Long) = WaitTop + WaitHeight * (1 - ms.toDouble / axes.maxWaitMs)

    val waitGrid = Vector(0.0, 0.5, 1.0).map { share =>
      val ms = (axes.maxWaitMs * share).toLong
      line(Left, y(ms), width - Right, y(ms), "grid") +
        text(Left - 8, y(ms) + 4, s"${trim(ms / 1_000.0)} s", "tick end")
    }
    val answered = result.chatPoints
      .filter(_.answered)
      .map(p =>
        s"""<circle class="answered" cx="${n(x(p.arrivedAt))}" cy="${n(y(p.waitMs))}" r="4"/>"""
      )
    val failed = result.chatPoints.filterNot(_.answered).map { p =>
      val (cx, cy, r) = (x(p.arrivedAt), WaitTop - 9, 3.5)
      s"""<path class="failed" d="M${n(cx - r)} ${n(cy - r)}L${n(cx + r)} ${n(cy + r)}M${n(
          cx + r
        )} ${n(
          cy - r
        )}L${n(cx - r)} ${n(cy + r)}"/>"""
    }

    val barWidth = plot * Simulation.SliceMs / scenario.durationMs
    val bars = result.served.map { s =>
      val chat = TokensHeight * s.chatTokens / axes.maxSliceTokens
      val batch = TokensHeight * s.batchTokens / axes.maxSliceTokens
      val base = TokensTop + TokensHeight
      bar(x(s.startMs), base - chat, barWidth, chat, "chat") +
        bar(x(s.startMs), base - chat - batch, barWidth, batch, "batch")
    }
    val time = (0L to scenario.durationMs by 60_000L).map { ms =>
      val anchor = if ms == 0 then "start" else if ms == scenario.durationMs then "end" else "mid"
      text(x(ms), Height - 8, s"${ms / 60_000} min", s"tick $anchor")
    }
    val captions =
      text(Left, TokensTop - 9, "tokens served, by tenant", "tick start") +
        line(Left, TokensTop + TokensHeight, width - Right, TokensTop + TokensHeight, "grid")

    (waitGrid ++ bars ++ answered ++ failed ++ time :+ captions).mkString(
      s"""<svg viewBox="0 0 ${n(width)} ${n(Height)}" width="${n(width)}" height="${n(
          Height
        )}" """ +
        s"""role="img" aria-label="${describe(result)}">""",
      "",
      "</svg>"
    )

  private def describe(r: Result) =
    s"${r.strategy.label}: ${r.chat.answered} chat requests answered, ${r.chat.failed} failed"

  /** The next round number of seconds, so the axis does not jitter while a slider moves. */
  private def niceSeconds(ms: Long): Long =
    Vector(4L, 10L, 20L, 40L).find(_ * 1_000 >= ms).getOrElse(60L)

  private def line(x1: Double, y1: Double, x2: Double, y2: Double, style: String) =
    s"""<line class="$style" x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}"/>"""

  private def text(x: Double, y: Double, content: String, style: String) =
    s"""<text class="$style" x="${n(x)}" y="${n(y)}">$content</text>"""

  private def bar(x: Double, y: Double, width: Double, height: Double, style: String) =
    if height <= 0 then ""
    else
      s"""<rect class="$style" x="${n(x)}" y="${n(y)}" width="${n(
          (width - 1).max(0.5)
        )}" height="${n(height)}"/>"""

  private def n(v: Double) = trim(math.rint(v * 10) / 10)
  private def trim(v: Double) = if v == math.rint(v) then v.toLong.toString else v.toString
