package fairweir.lab

import fairweir.sim.{Result, Scenario, Simulation, Strategy}
import org.scalajs.dom
import org.scalajs.dom.{document, window, html}

/** The browser lab. It runs the gateway's scheduler, compiled to JavaScript, inside a simulation.
  */
object Lab:
  private var scenario = Scenario()
  private var frame: Option[Int] = None

  def main(args: Array[String]): Unit =
    scenario = Knob.fromHash(window.location.hash)
    buildControls()
    showControls()
    render()
    window.addEventListener("resize", (_: dom.Event) => scheduleRender())
    window.addEventListener(
      "hashchange",
      (_: dom.Event) => change(Knob.fromHash(window.location.hash))
    )

  private def change(next: Scenario): Unit =
    scenario = next
    showControls()
    scheduleRender()

  private def scheduleRender(): Unit =
    frame.foreach(window.cancelAnimationFrame)
    frame = Some(window.requestAnimationFrame(_ => render()))

  private def buildControls(): Unit =
    byId("presets").innerHTML = Preset.all.zipWithIndex
      .map((p, i) => s"""<button type="button" data-preset="$i">${p.name}</button>""")
      .mkString
    Preset.all.zipWithIndex.foreach { (preset, i) =>
      document
        .querySelector(s"[data-preset='$i']")
        .addEventListener("click", (_: dom.Event) => share(preset.scenario))
    }
    byId("knobs").innerHTML = Knob.all.map { k =>
      s"""<div class="knob"><label for="${k.id}">${k.label}</label><output id="${k.id}-value" for="${k.id}"></output>""" +
        s"""<input type="range" id="${k.id}" min="${k.min}" max="${k.max}" step="${k.step}"></div>"""
    }.mkString
    Knob.all.foreach { k =>
      val slider = input(k.id)
      slider.addEventListener(
        "input",
        (_: dom.Event) => change(k.set(scenario, slider.value.toInt))
      )
      slider.addEventListener("change", (_: dom.Event) => share(scenario))
    }

  /** Keeps the address in step, so any setup can be passed on as a link. */
  private def share(next: Scenario): Unit =
    window.history.replaceState(null, "", Knob.toHash(next))
    change(next)

  private def showControls(): Unit =
    Knob.all.foreach { k =>
      val value = k.get(scenario)
      input(k.id).value = value.toString
      input(k.id).setAttribute("aria-valuetext", k.show(value))
      byId(s"${k.id}-value").textContent = k.show(value)
    }
    Preset.all.zipWithIndex.foreach { (preset, i) =>
      document
        .querySelector(s"[data-preset='$i']")
        .setAttribute("aria-pressed", (preset.scenario == scenario).toString)
    }

  private def render(): Unit =
    val results = Simulation.compare(scenario)
    val axes = Chart.axes(results)
    byId("verdict").textContent = Verdict.of(results)
    val rows = byId("results")
    val width = (rows.clientWidth.toDouble).max(280)
    rows.innerHTML = results.map(row(_, axes, width)).mkString

  private def row(r: Result, axes: Chart.Axes, width: Double): String =
    val total = r.chat.answered + r.chat.failed
    val wait = if r.chat.answered == 0 then "none" else Verdict.seconds(r.chat.p95WaitMs)
    val own = if r.strategy == Strategy.Fair then " class=\"own\"" else ""
    s"""<section$own><h2>${r.strategy.label}</h2><dl>""" +
      fact("chat answered", s"${r.chat.answered} of $total") +
      fact("95% of those waited under", wait) +
      fact("batch answered", r.batch.answered.toString) +
      fact("refusals (429)", r.refusals.toString) +
      s"</dl>${Chart.svg(r, scenario, axes, width)}</section>"

  private def fact(name: String, value: String) = s"<div><dt>$name</dt><dd>$value</dd></div>"

  private def byId(id: String) = document.getElementById(id).asInstanceOf[html.Element]
  private def input(id: String) = document.getElementById(id).asInstanceOf[html.Input]
