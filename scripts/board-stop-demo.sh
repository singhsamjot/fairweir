#!/usr/bin/env bash
# Shows what happens when the shared board stops: joining copies refuse new work,
# the mock provider sees no further requests, and a fenced replacement can admit again.
#
#   sbt gateway/assembly && scripts/board-stop-demo.sh
#
# No account or API key is involved. This is one board process at a time, not high availability.
set -euo pipefail

root=$(cd "$(dirname "$0")/.." && pwd)
jar=${1:-}
if [ -z "$jar" ]; then
  if [ -f "$root/fairweir.jar" ]; then
    jar=$root/fairweir.jar
  else
    jar=$(ls "$root"/modules/gateway/target/scala-*/fairweir.jar 2>/dev/null | head -n 1 || true)
  fi
fi
[ -n "$jar" ] && [ -f "$jar" ] || {
  echo "build the JAR first: sbt gateway/assembly" >&2
  exit 1
}

work=$(mktemp -d)
mock_port=18089
board_port=19191
join_a=18081
join_b=18082
admin_a=19091
admin_b=19092
pids=()

cleanup() {
  for pid in "${pids[@]+"${pids[@]}"}"; do
    kill "$pid" 2>/dev/null || true
    wait "$pid" 2>/dev/null || true
  done
  rm -rf "$work"
}
trap cleanup EXIT

fail() {
  echo "FAILED: $1" >&2
  exit 1
}

wait_http() {
  local url=$1
  for _ in $(seq 40); do
    if curl -sS --fail "$url" >/dev/null 2>&1; then
      return 0
    fi
    sleep 0.25
  done
  fail "timed out waiting for $url"
}

chat() {
  local port=$1 key=$2
  curl -sS --max-time 20 -o "$work/body" -w '%{http_code}' \
    -H "authorization: Bearer $key" -H 'content-type: application/json' \
    -d '{"model":"mock-1","max_tokens":20,"messages":[{"content":"hello"}]}' \
    "http://127.0.0.1:$port/v1/chat/completions"
}

cat >"$work/board.conf" <<EOF
upstream.base-url = "http://127.0.0.1:$mock_port"
share {
  mode = host
  listen { host = "127.0.0.1", port = $board_port }
  fence = "$work/board.fence"
  admission-bound = 8s
}
tenants {
  chat  { api-key = "example-chat-key-1", weight = 3 }
  batch { api-key = "example-batch-key-1", weight = 1 }
}
pools {
  main { models = ["mock-*"], tokens-per-minute = 6000000, burst = 60s }
}
EOF

write_join() {
  local file=$1 listen=$2 admin=$3
  cat >"$file" <<EOF
listen.port = $listen
admin.port = $admin
upstream.base-url = "http://127.0.0.1:$mock_port"
share { mode = join, connect = "http://127.0.0.1:$board_port" }
tenants {
  chat  { api-key = "example-chat-key-1", weight = 3 }
  batch { api-key = "example-batch-key-1", weight = 1 }
}
pools {
  main { models = ["mock-*"], tokens-per-minute = 6000000, burst = 60s }
}
EOF
}

write_join "$work/join-a.conf" "$join_a" "$admin_a"
write_join "$work/join-b.conf" "$join_b" "$admin_b"

java -jar "$jar" mock "$mock_port" 6000000 >"$work/mock.log" 2>&1 &
pids+=($!)
wait_http "http://127.0.0.1:$mock_port/v1/models"

java -jar "$jar" share "$work/board.conf" >"$work/board.log" 2>&1 &
board_pid=$!
pids+=($board_pid)
for _ in $(seq 40); do
  if grep -q "share board on" "$work/board.log"; then
    break
  fi
  sleep 0.25
done
grep -q "share board on" "$work/board.log" || fail "the board did not start"

java -jar "$jar" serve "$work/join-a.conf" >"$work/join-a.log" 2>&1 &
pids+=($!)
java -jar "$jar" serve "$work/join-b.conf" >"$work/join-b.log" 2>&1 &
pids+=($!)
wait_http "http://127.0.0.1:$join_a/healthz"
wait_http "http://127.0.0.1:$join_b/healthz"

echo "Two copies sharing one board"
status=$(chat "$join_a" example-chat-key-1)
[ "$status" = 200 ] || fail "copy A got $status while sharing"
status=$(chat "$join_b" example-batch-key-1)
[ "$status" = 200 ] || fail "copy B got $status while sharing"
echo "  both copies answered 200"
accepted=$(curl -sS "http://127.0.0.1:$mock_port/stats")
echo "  mock $accepted"

kill "$board_pid"
wait "$board_pid" 2>/dev/null || true
echo "Board stopped"

status=$(chat "$join_a" example-chat-key-1)
echo "  copy A refused with HTTP $status"
[ "$status" = 503 ] || fail "copy A got $status instead of 503"
grep -q fairweir_board_unreachable "$work/body" || fail "copy A did not name the missing board"

status=$(chat "$join_b" example-batch-key-1)
echo "  copy B refused with HTTP $status"
[ "$status" = 503 ] || fail "copy B got $status instead of 503"
grep -q fairweir_board_unreachable "$work/body" || fail "copy B did not name the missing board"
after=$(curl -sS "http://127.0.0.1:$mock_port/stats")
echo "  mock $after"
[ "$after" = "$accepted" ] || fail "the mock received a request after the board stopped"
echo "  joining copies did not switch to local mode"

java -jar "$jar" share "$work/board.conf" >"$work/board-2.log" 2>&1 &
pids+=($!)
for _ in $(seq 40); do
  if grep -q "share board on" "$work/board-2.log"; then
    break
  fi
  sleep 0.25
done
grep -q "share board on" "$work/board-2.log" || fail "the replacement board did not start"
echo "Replacement board started under the fence"

for _ in $(seq 20); do
  status=$(chat "$join_a" example-chat-key-1)
  [ "$status" = 200 ] && break
  sleep 0.25
done
[ "$status" = 200 ] || fail "copy A got $status after the replacement"
status=$(chat "$join_b" example-batch-key-1)
[ "$status" = 200 ] || fail "copy B got $status after the replacement"
echo "  sharing resumed; both copies answered 200"
echo "The board is still one process. A fence is a lock and a ledger, not consensus."
