# Changelog

## Unreleased

- Several gateway copies can share one quota. One process hosts a board; the others join it. Without that setting, a single process still owns the limit. Tests cover two copies in front of one mock provider, and a busy copy leaving the other a fair share.
- The Docker image is tested. CI builds it and sends chat requests through a running container. The Dockerfile itself needed no changes.
- CI checks formatting, runs all tests, builds the JAR and updates the browser lab when it changes.

## 0.1.1

- **Fixed:** when requests per minute ran out before tokens, a tenant with many tiny requests got far more than its share. A request is now charged for whichever limit it uses more of.
- The README names more alternatives, corrects what LiteLLM offers, and says more clearly what has not been tested.

## 0.1.0

First release.

- A gateway for OpenAI-compatible APIs that shares token, request and concurrency limits between tenants by weight.
- Streaming, central handling of 429 responses, bounded queues and waiting times, Prometheus metrics and a status page.
- `demo`, which compares direct access with the gateway over HTTP, and `mock`, a local provider to try things against.
- A deterministic simulator and a browser lab that run the gateway's own scheduler.
