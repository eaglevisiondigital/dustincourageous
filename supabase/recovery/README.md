# Isolated database recovery baseline

This directory reconstructs the **2026-09-26 current application schema** from a
read-only capture of `vrixketvinzhsfwwcqiu`. It does not replay or repair production
migration history. No production data, Auth accounts, files or secret values are
included. Nothing in this package activates providers or deploys Edge Functions.

- `catalog.json` / `catalog-query.sql`: current definitions and explicit ACL evidence.
- `generate.py` / `bootstrap.sql`: deterministic current-state schema restore.
- `history/`: 40 exact historical SQL records, evidence only; **do not execute**.
- `platform.json`: five schedules and four Auth function dependencies, no secrets.
- `run.py`, `verify.py`, `invariants.sql`: localhost-only restore and security gate.
- `test-seed.sql`: clearly synthetic test references, never approved business data.
- `native-platform.sql`: limited PostgreSQL adapter for development without Docker.
- `local/`: separate Supabase CLI project with historical migration replay disabled.

Read [the recovery runbook](../../docs/recovery/RECOVERY_RUNBOOK.md) and
[legacy grant inventory](../../docs/recovery/LEGACY_GRANTS.md) before using this
baseline. The captured broad legacy table/default grants are preserved explicitly
for isolated fidelity; they remain a security hardening decision for Chat.

## Full local Supabase gate (Docker, Python 3, Supabase CLI 2.118.0)

Install the pinned official Supabase CLI release on PATH. Use the same executable
for starting the platform and for the HTTP runner's local status lookup.

```sh
supabase --version
supabase start --workdir supabase/recovery/local --exclude studio,postgres-meta,realtime,imgproxy,mailpit,edge-runtime,logflare,vector,supavisor
python3 supabase/recovery/run.py --supabase --port 55432
python3 supabase/tests/client_http_regression.py
python3 supabase/recovery/run.py --supabase --port 55432 --verify-only
supabase stop --workdir supabase/recovery/local --no-backup
```

Use a fresh disposable instance. The runner refuses remote hosts and an existing
application schema, strips inherited database connection/credential settings,
compares the entire application catalog and effective privileges, runs 14 SQL
suites and real concurrent PIN, checkout and handoff attempts, then rechecks the
catalog. Schedules are installed inactive in the same transaction. The HTTP
runner checks Auth and PostgREST, followed by a final schema verification.
Storage HTTP, provider callbacks and browser user journeys need separate acceptance.

The Supabase runner uses the existing administrator inside the fixed disposable
CLI container to restore captured owner default ACLs. It never grants client roles
extra privileges or reads production credentials.

No `db push`, `db reset`, link, migration repair or production credentials are used.


Current baseline: deployed least-privilege migration `20260927013941`.
See [the current report](../../docs/audits/2026-09-26-privilege-hardening.md).
The frozen 40-record historical archive is unchanged; `forward/` preserves the
new exact recorded SQL. Internal platform-owner defaults and hosted leaked-password
protection remain unresolved; do not treat restore success as their completion.
