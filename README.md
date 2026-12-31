# fairweir

[![ci](https://github.com/singhsamjot/fairweir/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/singhsamjot/fairweir/actions/workflows/ci.yml)

**Share one LLM rate limit fairly between teams, so a batch job can't lock out your live product.**

[Try the lab in your browser](https://singhsamjot.github.io/fairweir/) ·
[Configuration](docs/configuration.md) ·
[How it works](docs/how-it-works.md)

LLM providers set rate limits per account, not per team. When a nightly backfill and a chat product share an account, the backfill keeps the quota at zero and the chat requests get `429 Too Many Requests`. A higher limit only helps until the backfill grows into it.

fairweir is a small gateway that sits in front of an OpenAI-compatible API. Each team gets its own key and a weight. When the quota is tight, requests wait in one queue per team, and the team that has used the least for its weight goes next. When a team is idle, the others use its share.

![The fairweir lab comparing three ways to share a quota: going direct, one shared queue, and fairweir](docs/images/lab.png)

*A simulation from the [lab](https://singhsamjot.github.io/fairweir/). For numbers measured over HTTP, run the demo below.*

## See it on your machine

You need Java 21 or later (tested on 21). No account or API key is involved.

```bash
curl -LO https://github.com/singhsamjot/fairweir/releases/download/v0.3.0/fairweir.jar
java -jar fairweir.jar demo
```

The demo runs a batch job and a chat product against two identical mock providers over real HTTP. One side calls its provider directly, the other goes through the gateway:

```text
One quota of 600000 tokens per minute, shared for 20 s by:
  batch  24 workers sending 2,000-token requests without a pause
  chat   one 2,000-token request per second, a fifth of the quota

                          chat answered  chat p95  batch answered  batch gave up  429s
straight to the provider        4 of 19     0.5 s             113            998  3249
through fairweir               19 of 19     0.5 s              94              0     0

429s are refusals sent by the provider. Chat p95 is the full response time.
```

Your numbers will differ a little from run to run. Both sides got about the same amount of work out of the quota. What changed is who got it.

## Use it

1. Describe your teams and your provider's limit:

```hocon
upstream {
  base-url = "https://api.openai.com"
  api-key = ${OPENAI_API_KEY}
}

tenants {
  chat  { api-key = ${CHAT_KEY},  weight = 3 }
  batch { api-key = ${BATCH_KEY}, weight = 1, max-wait = 10m }
}

pools {
  main { models = ["gpt-*"], tokens-per-minute = 200000, requests-per-minute = 500 }
}
```

2. Start the gateway. `check` prints what a file means without starting anything.

```bash
java -jar fairweir.jar check fairweir.conf
java -jar fairweir.jar serve fairweir.conf
```

3. Point each team's client at it. Only the URL and the key change:

```python
from openai import OpenAI

client = OpenAI(base_url="http://127.0.0.1:8080/v1", api_key=CHAT_KEY)
```

To try this without an account, run `java -jar fairweir.jar mock` in one terminal and serve [`examples/local-mock.conf`](examples/local-mock.conf) in another. For a self-hosted model server, [`examples/vllm.conf`](examples/vllm.conf) shares a number of concurrent requests instead of a token quota. It is a starting point and has not been tested against vLLM.

To see two copies share a board, then refuse work when that board stops, and share again after a fenced replacement:

```bash
sbt gateway/assembly
scripts/board-stop-demo.sh
```

To see a waiting standby take the fence after the active board stops, without starting a replacement by hand:

```bash
sbt gateway/assembly
scripts/standby-demo.sh
```

### Docker

```bash
git clone https://github.com/singhsamjot/fairweir.git
cd fairweir
docker build -t fairweir .
docker run --rm fairweir demo
docker run --rm -p 8080:8080 -v "$PWD:/work" \
  -e OPENAI_API_KEY -e CHAT_KEY -e BATCH_KEY \
  fairweir serve examples/fairweir.conf
```

No image is published, so you build it yourself. [CI](https://github.com/singhsamjot/fairweir/actions/workflows/ci.yml) builds it on every change and sends plain and streamed chat requests through a running container to the mock provider. That runs on x86-64 only; the image has not been tested on ARM.

The bundled mock provider listens on loopback only. To use it from Docker, run it in the gateway's network:

```bash
docker run --rm --name fairweir -p 8080:8080 -v "$PWD/examples:/work" fairweir serve local-mock.conf
docker run --rm --network container:fairweir fairweir mock    # in another terminal
```

## How it fits together

```mermaid
flowchart LR
  chat["Chat product"] -->|chat key| auth
  batch["Batch job"] -->|batch key| auth
  subgraph fairweir
    auth["Check key,<br/>estimate tokens"] --> q1["chat queue"]
    auth --> q2["batch queue"]
    q1 --> s["Fair scheduler<br/>lowest use per weight first"]
    q2 --> s
    s --> f["Forward and stream"]
    f -.->|"real usage, 429s,<br/>remaining quota"| s
  end
  f --> p["OpenAI-compatible API"]
```

The scheduler is an immutable value that never reads a clock. The gateway, the simulator and the browser lab (through Scala.js) all run the same code.

| Module | What it holds |
| --- | --- |
| [`modules/core`](modules/core) | The scheduler, token buckets and cost estimates, and a deterministic simulator. No dependencies. |
| [`modules/gateway`](modules/gateway) | HTTP, streaming, configuration, metrics, the mock provider and the demo. The JDK HTTP server runs each request on its own platform thread, because on Java 21 that server pins a virtual thread while it reads or writes a socket. |
| [`modules/lab`](modules/lab) | The browser lab. |

## What you get

- **Fair shares by weight**, counted in tokens. An idle team's share goes to whoever is waiting.
- **Fair when requests run out first, too.** A request is charged for whichever limit it uses more of, so a team sending many tiny requests can't take every slot.
- **Limits on tokens per minute, requests per minute and concurrent requests**, in any combination.
- **Streaming** passed through as it arrives.
- **Refusals handled once, centrally.** If the provider still sends a 429, the gateway waits as long as it asks and tries again.
- **Bounded waiting.** Each team has a queue limit and a maximum wait, and the timeout that OpenAI's SDKs announce is respected.
- **Prometheus metrics** and a JSON status page on a separate port.

## When you don't need it

- **There is enough quota for everyone.** The lab's "Room for everyone" example shows no difference.
- **Your live requests are much smaller than the batch job's.** Small requests slip through the gaps that large ones leave. Try "Small chat requests" in the lab.
- **Your provider can separate the traffic.** A second account or project with its own limit, or the provider's batch API, is simpler if you can use it.

## Limits of this version

- By default it runs as **one process**, which owns the quota. Two copies can share one quota through a small board (`share.mode = host` on one process, or `fairweir share`, and `share.mode = join` on the others). The board is still one active process. A standby (`share.mode = standby`) waits and does not admit while another process holds the fence. When the active board stops and the fence is free, one standby takes the fence, restores leftover admissions, and serves the same board address joiners already use. Two boards do not admit at once.
- This is not high availability across machines. The fence is a file lock and a ledger. Both board processes need that same path. A network filesystem that does not honor the lock is out of scope unless it is tested. The fence is not consensus, not a replicated log, and not a replacement for Redis, Postgres leases, or go-llmflow's failover.
- While no board is reachable, joining copies refuse new work with `fairweir_board_unreachable`. They do not switch to local mode and do not spend the provider limit on their own. Takeover does not remove that refusal window. After the standby is up, sharing resumes.
- Leftover admissions stay charged until they settle or `share.admission-bound` expires. A restart still must not treat the quota as untouched. Queued tickets that lived only in the dead board's memory are gone; clients retry. Stopping a joining copy still leaves the other copies serving.
- Similar gateways already share model traffic. The idea of sharing a quota, of a standby, or of a file lock is not new. Redis is not required. This has not been run against a real provider. No container image is published.
- Output length is unknown until a response ends, so each request is charged an estimate that is corrected afterwards. **Shares even out over time, not request by request.**
- A client that disappears while its request is queued is noticed only when the answer is sent. SDK timeouts are handled; a killed process is not.
- If a stream doesn't report usage, output is estimated from the text. Set `stream_options.include_usage` for exact numbers.
- It speaks OpenAI-style APIs: chat completions, responses, completions and embeddings. Limits that count input and output separately, as Anthropic's do, are not modelled.
- There is no TLS. Run it on a private network or behind a proxy that adds it.
- It has been tested against the bundled mock provider and with OpenAI's Python SDK as the client. It has **not been run against a real provider yet**.

## Alternatives

- [LiteLLM](https://github.com/BerriAI/litellm) is a full gateway with a much wider scope. Its [priority reservation](https://docs.litellm.ai/docs/proxy/dynamic_rate_limit) needs an enterprise licence and refuses requests over a share. It can also [queue by priority](https://github.com/BerriAI/litellm/pull/51892) after a provider refuses a request, for chat without streaming. Taking turns between tenants is [requested](https://github.com/BerriAI/litellm/issues/50054) and [proposed](https://github.com/BerriAI/litellm/pull/42029).
- [obleth-gateway](https://github.com/thediymaker/obleth-gateway) (Rust) also does weighted fair queueing with cost estimates that are corrected later. It is a much larger platform, with budgets, a dashboard, and Postgres, Redis and ClickHouse alongside.
- [Backpressure](https://github.com/3s-rg/backpressure) (Python and Go) puts the gate in the workers instead of a proxy and shares state through Valkey. Its [paper](https://arxiv.org/abs/2611.02926) is a good description of the problem.
- [llm-d](https://llm-d.ai/docs/architecture/router/flow-control) takes turns between tenants, request by request, in front of model servers you run on Kubernetes.
- [go-llmflow](https://github.com/go-llmflow/gateway) shares a fair quota across replicas. One owner per pool holds a PostgreSQL lease with an epoch. Other replicas forward admissions. Failover is a lease takeover.
- [tokengate](https://github.com/vivekkeshava/tokengate) (Java), [Tyr](https://github.com/janbalangue/tyr-admission-controller) (TypeScript) and [Overlaat](https://github.com/tdamsma/overlaat) (Python, beside LiteLLM) work on the same problem in other ways.
- [ollamaMQ](https://github.com/Chleba/ollamaMQ) (Rust) queues per user in front of Ollama.

The idea of charging tenants by tokens and correcting the charge later comes from [Fairness in Serving Large Language Models](https://www.usenix.org/conference/osdi24/presentation/sheng) (OSDI '24). Charging for the scarcer limit follows *Multi-Resource Fair Queueing for Packet Processing* (Ghodsi and others, SIGCOMM 2012).

What fairweir aims to add is a scheduler small enough to check: one JAR without other services, rules tested as properties, and the same code in a simulator you can open in a browser.

## Where this is going

- [Several copies of the gateway](https://github.com/singhsamjot/fairweir/issues/1) can share one quota through the board. If the active board stops and a standby is already waiting on the same fence, that standby can take over. The board is still one active process on one host.
- [Separate input and output limits](https://github.com/singhsamjot/fairweir/issues/3), which extends the charging rule to more than two limits.
- [Real providers](https://github.com/singhsamjot/fairweir/issues/4): how good the estimates are, reasoning models included.
- [Fairness between agent runs](https://github.com/singhsamjot/fairweir/issues/6) inside one team, not only between teams.

## Develop

You need JDK 21 and [sbt](https://www.scala-sbt.org/download/).

```bash
sbt test                # all tests, on the JVM and in JavaScript
sbt gateway/assembly    # builds fairweir.jar under modules/gateway/target
sbt lab/site            # builds the browser lab into site/
```

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)
