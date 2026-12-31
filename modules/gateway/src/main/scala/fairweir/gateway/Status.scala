package fairweir.gateway

import fairweir.core.Snapshot

object Status:
  def render(pools: Seq[(String, Snapshot)]): String =
    ujson
      .Obj(
        "pools" -> ujson.Arr.from(pools.map { (name, s) =>
          ujson.Obj(
            "name" -> name,
            "tokens_available" -> s.tokensAvailable.fold(ujson.Null)(v => ujson.Num(v.floor)),
            "requests_available" -> s.requestsAvailable.fold(ujson.Null)(v => ujson.Num(v.floor)),
            "paused_for_ms" -> s.pausedForMs.toDouble,
            "tenants" -> ujson.Arr.from(s.tenants.map { t =>
              ujson.Obj(
                "name" -> t.name,
                "weight" -> t.weight,
                "queued" -> t.queued,
                "running" -> t.inFlight,
                "tokens_served" -> t.tokensServed.toDouble
              )
            })
          )
        })
      )
      .render(indent = 2)
