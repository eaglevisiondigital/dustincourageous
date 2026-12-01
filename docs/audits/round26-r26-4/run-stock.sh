#!/usr/bin/env bash
set -euo pipefail

scratch=/workspace/work/r26-4-stock-scratch
runtime=/workspace/work/r26-4-stock
profile=$scratch/local-profile
cli=$scratch/cli/node_modules/.bin/netlify
ports='( sport = :48893 or sport = :3999 )'
ledger=.netlify/store-sandbox-orders
pin=91f436295b71418cff4cf538303a59e437826777
cli_env=(env -i "PATH=$PATH" "HOME=$profile" "XDG_CONFIG_HOME=$profile" "CI=1" "NO_COLOR=1" "NETLIFY_TELEMETRY_DISABLED=1" "NODE_OPTIONS=--require=$scratch/loopback-only.cjs")
local_env=(env -i "PATH=$PATH" "HOME=$profile" "NODE_OPTIONS=--require=$scratch/loopback-only.cjs")
cd "$runtime"

cleanup() {
  local status=$?
  trap - EXIT
  if [[ -n "${server_pid:-}" ]]; then
    kill -TERM -- "-$server_pid" 2>/dev/null || true
    wait "$server_pid" 2>/dev/null || true
    for _ in {1..20}; do
      if [[ -z "$(ss -H -ltn "$ports")" ]]; then
        printf 'Netlify Dev and static listeners closed (IPv4 and IPv6)\n'
        exit "$status"
      fi
      sleep 0.25
    done
    printf 'Unexpected listeners after termination\n'
    ss -H -ltn "$ports"
    exit 1
  fi
  exit "$status"
}
trap cleanup EXIT

printf '$ git rev-parse HEAD\n'
git rev-parse HEAD
test "$(git rev-parse HEAD)" = "$pin"
printf '$ git diff --exit-code HEAD (tracked source)\n'
git diff --exit-code HEAD
printf 'Tracked source diff exit=0\n'
printf '$ netlify --version in isolated environment\n'
"${cli_env[@]}" "$cli" --version
printf '$ ss -H -ltn for local ports 3999 and 48893\n'
test -z "$(ss -H -ltn "$ports")"
printf 'Both ports unused\n'

printf '$ env -i <isolated profile and loopback guard> DC_NMI_SANDBOX_ENABLED=true netlify dev --offline --internal-disable-edge-functions --no-open --port 48893\n'
setsid "${cli_env[@]}" DC_NMI_SANDBOX_ENABLED=true "$cli" dev --offline --internal-disable-edge-functions --no-open --port 48893 > "$scratch/netlify-dev.log" 2>&1 &
server_pid=$!
ready=0
for _ in {1..120}; do
  if rg -q 'Loaded function store-preview' "$scratch/netlify-dev.log"; then
    ready=1
    break
  fi
  if ! kill -0 "$server_pid" 2>/dev/null; then break; fi
  sleep 0.25
done
test "$ready" = 1
rg 'Loaded function store-preview' "$scratch/netlify-dev.log"
printf '$ ss -H -ltn on CLI and static origin (all addresses)\n'
listen="$(ss -H -ltn "$ports" | awk '{print $4}' | sort)"
printf '%s\n' "$listen"
test "$listen" = "$(printf '127.0.0.1:3999\n127.0.0.1:48893' | sort)"
printf 'Both listeners loopback-only\n'

printf '$ node scripts/store-sandbox-preflight.mjs <git HEAD> sandbox_unavailable\n'
"${local_env[@]}" node scripts/store-sandbox-preflight.mjs "$pin" sandbox_unavailable
printf '$ node scripts/store-sandbox-preflight.mjs <git HEAD> sandbox\n'
sandbox_status=0
"${local_env[@]}" node scripts/store-sandbox-preflight.mjs "$pin" sandbox || sandbox_status=$?
printf 'Configured-mode assertion exit=%s (expected 1)\n' "$sandbox_status"
test "$sandbox_status" = 1
printf '$ Check default local ledger path before requests\n'
test ! -e "$ledger"
printf 'Ledger directory absent\n'
printf '$ node cardless.mjs (three same-origin POSTs, no payment token)\n'
"${local_env[@]}" node "$scratch/cardless.mjs"
test ! -e "$ledger"
printf 'Ledger directory remains absent\n'
