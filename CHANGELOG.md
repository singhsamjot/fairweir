# Changelog

## Unreleased

## 0.3.0

- A standby board waits while another process holds the fence, then takes the fence, restores leftover admissions, and serves the same board address. Joining copies still refuse while no board is reachable and do not switch to local mode. Takeover leaves a refusal window until the standby is serving, so stopping the active board still interrupts service. Two boards cannot both admit. This is not high availability and not consensus. `scripts/standby-demo.sh` shows the wait, the refusals, and sharing resuming against the mock provider.
- HTTP requests run on a platform thread each. On Java 21 the JDK HTTP server pins a virtual thread while it reads or writes a socket, and a burst of concurrent requests could stall the mock provider until callers timed out. Two copies sharing one mock now finish that burst without the upstream timing out.

fairweir has not been run against a real provider. No container image is published.

## 0.2.1

- If the shared board stops, joining copies refuse new work with `fairweir_board_unreachable` and do not switch to local mode. A replacement board admits again only under the fence file. Admissions the previous board already made stay charged until they settle or `share.admission-bound` expires. Two board processes cannot both admit against the same fence. The board is still one process. This is not high availability. `scripts/board-stop-demo.sh` shows the stop, the refusals, and sharing resuming against the mock provider.

fairweir has not been run against a real provider.

## 0.2.0

- Several gateway copies can share one quota through a host board. One process hosts the board; the others join it. Without that setting, a single process still owns the limit. The board itself is still one process: if it stops, sharing stops. Tests cover two copies in front of one mock provider, and a busy copy leaving the other a fair share.
- The Docker image is tested. CI builds it and sends chat requests through a running container. The Dockerfile itself needed no changes.
- CI checks formatting, runs all tests, builds the JAR and updates the browser lab when it changes.

The browser lab is a simulation of the scheduler. fairweir has not been run against a real provider.

## 0.1.1

- **Fixed:** when requests per minute ran out before tokens, a tenant with many tiny requests got far more than its share. A request is now charged for whichever limit it uses more of.
- The README names more alternatives, corrects what LiteLLM offers, and says more clearly what has not been tested.

## 0.1.0

First release.

- A gateway for OpenAI-compatible APIs that shares token, request and concurrency limits between tenants by weight.
- Streaming, central handling of 429 responses, bounded queues and waiting times, Prometheus metrics and a status page.
- `demo`, which compares direct access with the gateway over HTTP, and `mock`, a local provider to try things against.
- A deterministic simulator and a browser lab that run the gateway's own scheduler.
