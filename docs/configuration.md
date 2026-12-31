# Configuration

The file uses [HOCON](https://github.com/lightbend/config/blob/main/HOCON.md), a superset of JSON. `${NAME}` reads an environment variable, so keys can stay out of the file. Settings that fairweir doesn't know are rejected. `java -jar fairweir.jar check <file>` validates a file and prints what it means, without any keys.

## `upstream`

| Setting | Default | Meaning |
| --- | --- | --- |
| `base-url` | required | The provider's address without `/v1`, for example `https://api.openai.com`. |
| `api-key` | none | Sent upstream in place of the tenant's key. Leave it out for servers that need none. |
| `response-timeout` | `10m` | How long to wait for a response to start. |
| `max-attempts` | `3` | How often to send a request that the provider answers with 429, counting the first try. |

## `tenants`

One entry per team or workload. The name appears in metrics.

| Setting | Default | Meaning |
| --- | --- | --- |
| `api-key` | required | The key this tenant's clients send. At least 16 characters. |
| `weight` | `1` | Share relative to the other tenants that are waiting at the same time. |
| `max-queued` | `256` | Requests that may wait. More are refused with 429 and the code `fairweir_queue_full`. |
| `max-wait` | `60s` | How long a request may wait before it is refused with 429 and the code `fairweir_wait_timeout`. |

Set your own defaults for the last three under `tenant-defaults`.

OpenAI's SDKs send their timeout with each request. If it is shorter than `max-wait`, it is used instead, so quota isn't spent on an answer nobody is waiting for. The SDKs also retry a 429 twice by default. For a batch tenant with a long `max-wait`, set `max_retries=0` or raise the client's timeout.

## `pools`

One entry per limit at the provider. Models that share a limit belong in the same pool. The first pool, by name, that lists a model is used.

| Setting | Default | Meaning |
| --- | --- | --- |
| `models` | required | Exact names, or prefixes ending in `*`. |
| `tokens-per-minute` | none | The provider's token limit. |
| `requests-per-minute` | none | The provider's request limit. |
| `max-concurrent` | none | Requests that may run at once, for self-hosted servers. |
| `burst` | `60s` | How many seconds' worth of quota the provider allows at once after a quiet period. |
| `cushion` | `0.1` | Part of the burst to keep back for requests that turn out larger than estimated. |

Set at least one of the three limits. With both a token and a request limit, shares follow whichever a request uses more of. Lower `burst` if you see `fairweir_upstream_refusals_total` rise after quiet periods.

## `share`

By default one process owns the quota. To run more than one copy without each spending the full limit:

| Setting | Default | Meaning |
| --- | --- | --- |
| `mode` | `local` | `local`: this process owns the quota. `host`: this process keeps the shared board. `standby`: wait until the fence is free, then host the same board. `join`: use a board another process hosts. |
| `listen.host`, `listen.port` | `127.0.0.1`, `9191` | Where a host listens for other copies. |
| `connect` | none | Board URL when `mode = join`. |
| `key` | none | Shared secret, sent as `Authorization: Bearer`. Required when the board is not on loopback. At least 16 characters. |
| `stale-after` | `6s` | A copy that stops heartbeating is dropped after this. |
| `fence` | `fairweir-board.fence` | File the host locks before it may admit. A replacement reads leftover admissions from it. |
| `admission-bound` | `30s` | How long a previous board's admission stays charged if no copy settles it. |

`java -jar fairweir.jar share fairweir.conf` hosts the board without serving tenant traffic. With `share.mode = standby`, the same command waits until the fence is free. Every copy must use the same tenants and pool limits; the board uses the host's numbers. A standby must use the same fence path and the same board address joiners already have.

The board has no TLS. Keep it on a private network. Stopping the board stops sharing until a process holds the fence again: a joining copy answers `503` with `fairweir_board_unreachable` and does not spend the quota on its own. Start a replacement with the same fence path, or leave a standby waiting. Two board processes that share a fence cannot both admit. Both board processes need that same fence path on one host. Stopping a joining copy does not stop the others. `scripts/board-stop-demo.sh` starts a replacement by hand. `scripts/standby-demo.sh` leaves a standby waiting.

## Addresses

| Setting | Default | Meaning |
| --- | --- | --- |
| `listen.host`, `listen.port` | `127.0.0.1`, `8080` | Where clients connect. |
| `admin.host`, `admin.port` | `127.0.0.1`, `9090` | `/metrics` and `/status`. They have no authentication and name your tenants. |
| `admin.enabled` | `true` | |
| `max-body-size` | `10MiB` | Larger requests get 413. |

The Docker image sets both hosts to `0.0.0.0` through `FAIRWEIR_LISTEN_HOST` and `FAIRWEIR_ADMIN_HOST`. Publish port 9090 only where it should be readable.

## Metrics

| Name | Labels |
| --- | --- |
| `fairweir_requests_total` | `pool`, `tenant`, `outcome`: `answered`, `queue_full`, `waited_too_long`, `upstream_error`, `cut_off`, `client_gone` |
| `fairweir_tokens_total` | `pool`, `tenant`, `kind`: `input`, `output` |
| `fairweir_queue_wait_seconds` | `pool`, `tenant` |
| `fairweir_queued_requests`, `fairweir_running_requests` | `pool`, `tenant` |
| `fairweir_tokens_available` | `pool` |
| `fairweir_upstream_refusals_total` | `pool` |

Every answered request also carries an `x-fairweir-wait-ms` header.
