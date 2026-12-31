#!/usr/bin/env bash
# Runs a built image the way a user would and checks what comes back over HTTP.
#
#   docker build -t fairweir . && scripts/smoke-test-image.sh fairweir
#
# Needs ports 8080 and 9090 to be free. No account or API key is involved.
set -euo pipefail

image=${1:-fairweir}
root=$(cd "$(dirname "$0")/.." && pwd)
gateway=fairweir-smoke-gateway
mock=fairweir-smoke-mock
work=$(mktemp -d)

finish() {
  status=$?
  if [ "$status" -ne 0 ]; then
    for container in "$gateway" "$mock"; do
      echo "--- logs of $container"
      docker logs "$container" 2>&1 || true
    done
  fi
  docker rm --force "$mock" "$gateway" >/dev/null 2>&1 || true
  rm -rf "$work"
  exit "$status"
}
trap finish EXIT

fail() {
  echo "FAILED: $1" >&2
  exit 1
}

# Ignores case, because HTTP header names do.
expect() {
  grep -qiF -- "$2" "$1" || { cat "$1" >&2; fail "$3"; }
  echo "ok: $3"
}

version=$(sed -n 's/^ThisBuild \/ version := "\(.*\)"$/\1/p' "$root/build.sbt")
docker run --rm "$image" version >"$work/version"
expect "$work/version" "fairweir $version" "the image reports version $version"

user=$(docker run --rm --entrypoint id "$image" -u)
[ "$user" != 0 ] || fail "the image runs as root"
echo "ok: runs as user $user, not root"

docker run -d --name "$gateway" -p 127.0.0.1:8080:8080 -p 127.0.0.1:9090:9090 \
  -v "$root/examples:/work:ro" "$image" serve local-mock.conf >/dev/null
# The mock listens on loopback, which the example configuration expects too, so it shares the
# gateway's network.
docker run -d --name "$mock" --network "container:$gateway" "$image" mock >/dev/null

curl -sS --fail --retry 30 --retry-delay 1 --retry-all-errors \
  http://127.0.0.1:8080/healthz >"$work/health" 2>"$work/health-errors" ||
  { cat "$work/health-errors" >&2; fail "the gateway did not become healthy"; }
expect "$work/health" "ok" "the gateway is healthy"

chat() {
  curl -sS --max-time 30 -D "$work/headers" -o "$work/body" -w '%{http_code}' \
    -H "authorization: Bearer $1" -H 'content-type: application/json' -d "$2" \
    http://127.0.0.1:8080/v1/chat/completions
}

message='"model": "mock-1", "max_tokens": 5, "messages": [{"role": "user", "content": "hello"}]'

status=$(chat not-a-tenant-key "{$message}")
[ "$status" = 401 ] || fail "a wrong key got $status instead of 401"
expect "$work/body" "invalid_api_key" "a wrong key is refused"

# The mock may still be starting, which the gateway reports as 502.
for _ in $(seq 30); do
  status=$(chat example-chat-key-1 "{$message}")
  [ "$status" = 502 ] || break
  sleep 1
done
[ "$status" = 200 ] || { cat "$work/body" >&2; fail "a chat request got $status"; }
expect "$work/body" '"content":"word word word word word ' "a chat request is answered"
expect "$work/headers" "x-fairweir-wait-ms" "the answer went through the scheduler"

status=$(chat example-batch-key-1 "{\"stream\": true, $message}")
[ "$status" = 200 ] || { cat "$work/body" >&2; fail "a streamed request got $status"; }
expect "$work/body" "data: [DONE]" "a streamed request is answered to the end"

curl -sS --fail http://127.0.0.1:9090/metrics >"$work/metrics"
for tenant in chat batch; do
  expect "$work/metrics" \
    "fairweir_requests_total{pool=\"mock\",tenant=\"$tenant\",outcome=\"answered\"} 1" \
    "metrics count the $tenant request"
done

docker stop --time 20 "$gateway" >/dev/null
code=$(docker inspect --format '{{.State.ExitCode}}' "$gateway")
# 143 is the JVM's own exit after SIGTERM. 137 would mean Docker had to kill it.
[ "$code" = 143 ] || fail "stopping the gateway ended with exit code $code"
echo "ok: the gateway stops when asked"
