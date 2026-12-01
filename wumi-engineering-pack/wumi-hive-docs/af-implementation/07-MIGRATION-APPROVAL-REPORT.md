# Migration approval report — Checkpoint A

Doc ID: HIVE-AF-IMPL-007 · v1.0 · Status: BLOCKED — approval requested, nothing applied to real registry

## 1. Database identity
- Container `wumi-hive-registry` (postgres:17), host port **64330**, database `postgres` (server-side port 5432). Product DB on 64322 is a different container and was never targeted.
- Real registry counts (read-only, before and after all Phase 2 work): instructions 3, reports 7, tasks 11, events 68.

## 2. Backup evidence
- `docs/af-implementation/evidence/phase2/registry-backup.sql` — pg_dump, 307,493 bytes, 14 CREATE TABLE statements.
- Restored into isolated database `wumi_hive_af_verify_20261125`; restore exit 0; `current_database()` confirmed; counts matched real registry exactly. Restoration feasible — verified, not assumed.
- `evidence/phase2/backup.err` and `restore.err` retained.

## 3. Exact SQL files
1. `config/migrations/001_signals_outbox.sql` — `hive.signals` (+NOTIFY trigger), `hive.consumer_cursors`, `hive.outbox`, `hive.dead_letters`.
2. `config/migrations/002_agents_turns_evidence.sql` — ALTER `hive.agents` (+7 columns), `hive.turns` (+one-in-flight index), `hive.leases`, `hive.evidence`, `hive.audit_log`.
3. `config/migrations/003_executive_extend.sql` — ALTER `executive.instructions` / `executive.reports`, legacy status backfill, `report.ready` insert trigger.

## 4. Expected schema/data changes
- No table dropped, no row deleted, no existing column renamed.
- Backfill: `DELIVERED → SENT`, `CREATED → QUEUED` for `executive.instructions.state`; existing `status` column untouched.
- New rows only in new tables; one signal inserted per new report.

## 5. Clone test results
- Fresh restored clone: migrations applied, replayed once (idempotent) — PASS.
- Phase 2 extended suite against the same restored clone with migrations applied: **35/35 PASS** (`evidence/phase2/full-suite.log`, 33.2 s). Earlier 16/16 baseline in `evidence/phase2/verify-clone-suite.log`.
- Backfill, report.ready trigger, one-in-flight constraint verified in `tests/migrations.test.mjs`.

## 6. Rollback / restore
- Preferred: restore `registry-backup.sql` into a new database and repoint `HIVE_DATABASE_URL`.
- Additive objects can be dropped (`hive.signals`, `outbox`, `turns`, `leases`, `evidence`, `audit_log`, new columns), but dropping columns requires care with live processes; no down-migration shipped.
- No real-registry change has been made, so rollback is currently a no-op.

## 7. Post-migration validation commands
```
docker exec -i wumi-hive-registry psql -U postgres -d postgres -tAc \
  "SET default_transaction_read_only=on; select 'instructions',count(*) from executive.instructions \
   union all select 'reports',count(*) from executive.reports union all select 'tasks',count(*) from registry.tasks;"
AF_CLONE_DB=<new clone> AF_DATABASE_URL=<clone DSN> node --test --test-concurrency=1 tests/migrations.test.mjs
```

## 8. Stop
**Do not apply to the real registry without explicit founder approval naming these three files and target DB `postgres` on :64330.**
