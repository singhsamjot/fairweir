#!/usr/bin/env bash
# Shows a waiting standby take over after the active board stops.
# Joining copies refuse during the gap, the mock count stays put, then sharing resumes.
#
#   sbt gateway/assembly && scripts/standby-demo.sh
#
# No account or API key is involved. One board process admits at a time. This is not
# high availability across machines, and it is not consensus.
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
mock_port=18099
board_port=19192
join_a=18083
join_b=18084
admin_a=19093
admin_b=19094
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

wait_log() {
  local file=$1 pattern=$2
  for _ in $(seq 40); do
    if grep -q "$pattern" "$file" 2>/dev/null; then
      return 0
    fi
    sleep 0.25
  done
  fail "timed out waiting for '$pattern' in $file"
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

cat >"$work/standby.conf" <<EOF
upstream.base-url = "http://127.0.0.1:$mock_port"
share {
  mode = standby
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
wait_log "$work/board.log" "share board on"
echo "Active board is serving"

java -jar "$jar" share "$work/standby.conf" >"$work/standby.log" 2>&1 &
standby_pid=$!
pids+=($standby_pid)
wait_log "$work/standby.log" "standby waiting for the fence"
if grep -q "share board on" "$work/standby.log"; then
  fail "the standby started serving while the active board held the fence"
fi
echo "Standby is waiting and is not admitting"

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
echo "Active board stopped"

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

wait_log "$work/standby.log" "share board on"
echo "Standby took the fence and is serving the same board address"

for _ in $(seq 20); do
  status=$(chat "$join_a" example-chat-key-1)
  [ "$status" = 200 ] && break
  sleep 0.25
done
[ "$status" = 200 ] || fail "copy A got $status after takeover"
status=$(chat "$join_b" example-batch-key-1)
[ "$status" = 200 ] || fail "copy B got $status after takeover"
echo "  sharing resumed; both copies answered 200"
echo "A standby waits on the same fence path. Two boards do not admit at once."
