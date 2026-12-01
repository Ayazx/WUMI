# Registry activation package — Approval AF3-A

Doc ID: HIVE-AF-IMPL-012 · v1.0 · Status: BLOCKED — approval requested

**Approval ID:** AF3-A
**Operation:** Apply additive migrations 001–003 to the real HIVE registry.
**Reason:** Required schema for durable signals, outbox, turns, leases, audit and report-ready wake before AF controller can be activated.
**Exact target:** container `wumi-hive-registry`; host `127.0.0.1:64330`; database `postgres` (server-side port 5432). Product DB `supabase_db_wumi-health` on :64322 is not a target.
**Exact files / checksums:**
- `config/migrations/001_signals_outbox.sql` — `dd6f291e50aa00e78db5ca88fb2bbe32b0491e2517e2f9121c27363b9b82a716`
- `config/migrations/002_agents_turns_evidence.sql` — `bd8d6b10470515a7809e6e8d15174ab03002ca98eacbd5cf19c562302348bb98`
- `config/migrations/003_executive_extend.sql` — `630f2ffb0af8efb700d0aa6c2797d2575123c11c11794a40c1afdf2c4b216693`

**Current schema:** `registry.*`, `hive.*` (agents, sessions, messages, tasks, decisions), `executive.*` (state, state_events, decisions, instructions, reports, escalations), `registry.cycles`. No `hive.signals/outbox/turns/leases/audit_log` on real DB (verified: relation does not exist).
**Expected schema:** additive tables/columns/triggers exactly as in `07-MIGRATION-APPROVAL-REPORT.md`; no drops, deletes or renames.
**Backup path:** `docs/af-implementation/evidence/phase2/registry-backup.sql` (307,493 B, SHA-256 `92797968d…`).
**Backup verification:** dump restored into fresh clone `wumi_hive_af_verify_20261125`; `current_database()` confirmed; counts matched (3/7/11/68); migrations + 35/35 tests PASS on that clone.
**Exact commands (only after approval):**
```
docker exec -i wumi-hive-registry psql -U postgres -d postgres -v ON_ERROR_STOP=1 -q \
  -f - < config/migrations/001_signals_outbox.sql
docker exec -i wumi-hive-registry psql -U postgres -d postgres -v ON_ERROR_STOP=1 -q \
  -f - < config/migrations/002_agents_turns_evidence.sql
docker exec -i wumi-hive-registry psql -U postgres -d postgres -v ON_ERROR_STOP=1 -q \
  -f - < config/migrations/003_executive_extend.sql
```
**Post-migration verification:**
```
docker exec -i wumi-hive-registry psql -U postgres -d postgres -tAc \
 "SET default_transaction_read_only=on; select 'instructions',count(*) from executive.instructions \
  union all select 'reports',count(*) from executive.reports union all select 'tasks',count(*) from registry.tasks \
  union all select 'events',count(*) from registry.events;"
```
Expect unchanged 3/7/11/68, plus new tables present.
**Expected result:** schema compatible; existing rows preserved; `report.ready` trigger present; no product DB change.
**Risk:** additive but irreversible-in-practice column/trigger additions; held lease/supervisor writes during migration; backup is point-in-time.
**Rollback:** restore backup into a new DB and repoint `HIVE_DATABASE_URL`; or drop new objects (no down-migration shipped). No destructive repair SQL will be improvised.
**Tests already passed:** 35/35 isolated suite on fresh restored clone; migration replay and backfill tests PASS.
**Tests remaining:** post-migration read-only schema/count verification; application tests with real-registry connection after approval.
**What remains unchanged:** no session, tmux, host config, permissions, website, Desktop `Wumi`, production system.
**Status:** NOT APPROVED. No migration applied.
