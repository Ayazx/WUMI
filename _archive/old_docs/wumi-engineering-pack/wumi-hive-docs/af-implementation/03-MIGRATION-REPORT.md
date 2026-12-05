# Migration report — Checkpoint A (real registry NOT touched)

Doc ID: HIVE-AF-IMPL-003 · v1.0 · Status: BLOCKED pending explicit approval

## Targets
- Real registry: container `wumi-hive-registry`, database `postgres`, host port 64330 — **UNCHANGED**.
- Isolated clone used: database `wumi_hive_af_clone_20261125` inside the same container. Verified `current_database()` equals the clone name before every test. Product DB :64322 untouched.

## Migration files (new, additive)
1. `config/migrations/001_signals_outbox.sql` — `hive.signals` + NOTIFY trigger, `hive.consumer_cursors`, `hive.outbox` (unique `idempotency_key`, status CHECK, fencing_token), `hive.dead_letters`.
2. `config/migrations/002_agents_turns_evidence.sql` — ALTER `hive.agents` (7 additive columns), `hive.turns` + `one_turn_in_flight` index, `hive.leases`, `hive.evidence`, `hive.audit_log`.
3. `config/migrations/003_executive_extend.sql` — ALTER `executive.instructions` / `executive.reports`, legacy status backfill (`DELIVERED→SENT`, `CREATED→QUEUED`), `executive.report_ready_signal()` trigger writing one `hive.signals` row per inserted report.

## Clone results (all PASS)
- Base schema applied: `config/schema.sql`, `registry_schema.sql`, `cycles_schema.sql`, `executive_schema.sql`.
- Migrations applied twice (idempotency/replay): PASS — `tests/migrations.test.mjs` 4/4.
- Backfill: legacy `DELIVERED` → `SENT`, `CREATED` → `QUEUED`; backfilled rows not overwritten on replay: PASS.
- `report.ready`: exactly one signal per report insert, payload carries report_id/instruction_id/from_agent: PASS.
- `one_turn_in_flight`: second IN_FLIGHT turn for same agent rejected: PASS.

## Existing-record compatibility
Real registry counts at baseline and after all work (read-only): instructions **3**, reports **7**, tasks **11**, events **68**. No delete, rewrite or trigger change. The `registry.apply_event` state machine was not modified.

## Backup / recovery
- Reversible by dropping the clone database; no down-migration provided.
- Real-registry rollback limitation: migrations are additive but `hive.agents` columns and triggers cannot be trivially reversed once live; take a `pg_dump` before any approved application.
- Post-migration verification plan: re-run `tests/migrations.test.mjs` against a fresh clone with real-schema column assertions, then read-only aggregate checks on the real registry.

## Status
Checkpoint A: **BLOCKED**. Do not apply to the real registry without explicit approval naming these three files and the target database `postgres` on :64330.
