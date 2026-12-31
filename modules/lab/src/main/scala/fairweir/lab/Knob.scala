package fairweir.lab

import fairweir.sim.Scenario

/** One slider: how it reads a scenario, changes it and names its value. */
final case class Knob(
    id: String,
    label: String,
    min: Int,
    max: Int,
    step: Int,
    get: Scenario => Int,
    set: (Scenario, Int) => Scenario,
    show: Int => String
)

object Knob:
  val all: Vector[Knob] = Vector(
    Knob(
      "quota",
      "Provider quota",
      30_000,
      600_000,
      10_000,
      _.tokensPerMinute,
      (s, v) => s.copy(tokensPerMinute = v),
      v => s"${v / 1_000}k tokens/min"
    ),
    Knob(
      "workers",
      "Batch workers",
      0,
      60,
      1,
      _.batchWorkers,
      (s, v) => s.copy(batchWorkers = v),
      v => if v == 1 then "1 at a time" else s"$v at a time"
    ),
    Knob(
      "batch",
      "Batch request size",
      200,
      6_000,
      100,
      _.batchTokens,
      (s, v) => s.copy(batchTokens = v),
      v => s"~$v tokens"
    ),
    Knob(
      "rate",
      "Chat requests",
      1,
      60,
      1,
      _.chatPerMinute,
      (s, v) => s.copy(chatPerMinute = v),
      v => s"$v a minute"
    ),
    Knob(
      "chat",
      "Chat request size",
      200,
      6_000,
      100,
      _.chatTokens,
      (s, v) => s.copy(chatTokens = v),
      v => s"~$v tokens"
    ),
    Knob(
      "weight",
      "Chat weight in fairweir",
      1,
      8,
      1,
      _.chatWeight.toInt,
      (s, v) => s.copy(chatWeight = v),
      v => s"$v : 1"
    )
  )

  def toHash(scenario: Scenario): String =
    all.map(k => s"${k.id}=${k.get(scenario)}").mkString("#", "&", "")

  /** Reads a shared link. Unknown names and impossible values are ignored or clamped. */
  def fromHash(hash: String): Scenario =
    hash.stripPrefix("#").split('&').foldLeft(Scenario()) { (scenario, pair) =>
      pair.split('=') match
        case Array(id, value) =>
          val change = for
            knob <- all.find(_.id == id)
            v <- value.toIntOption
          yield knob.set(scenario, v.max(knob.min).min(knob.max))
          change.getOrElse(scenario)
        case _ => scenario
    }

final case class Preset(name: String, scenario: Scenario)

object Preset:
  val all: Vector[Preset] = Vector(
    Preset("Batch flood", Scenario()),
    Preset("Flood, chat weighted 4 : 1", Scenario(chatWeight = 4)),
    Preset("Small chat requests", Scenario(chatTokens = 600, batchTokens = 3_000)),
    Preset("Room for everyone", Scenario(batchWorkers = 2, tokensPerMinute = 240_000)),
    Preset("Too much chat", Scenario(chatPerMinute = 60, tokensPerMinute = 90_000))
  )
