# Final AF3-A approval package — NOT APPROVED

Doc ID: HIVE-AF-IMPL-018 · v1.0 · Status: BLOCKED. STOP before executing migrations.

**Approval ID:** AF3-A
**Exact database target:** container `wumi-hive-registry`, host `127.0.0.1:64330`, database `postgres` (server-side 5432). Product DB `supabase_db_wumi-health` :64322 excluded.
**Exact migration filenames and actual checksums:**
- `config/migrations/001_signals_outbox.sql` — `dd6f291e50aa00e78db5ca88fb2bbe32b0491e2517e2f9121c27363b9b82a716`
- `config/migrations/002_agents_turns_evidence.sql` — `bd8d6b10470515a7809e6e8d15174ab03002ca98eacbd5cf19c562302348bb98`
- `config/migrations/003_executive_extend.sql` — `630f2ffb0af8efb700d0aa6c2797d2575123c11c11794a40c1afdf2c4b216693`
**Excluded:** `config/migrations/004_findings_review_queue.sql` (`e81af16d…`), all other files, all sessions, host config, permissions, website, Desktop `Wumi`, production systems.
**Backup path/checksum:** `docs/af-implementation/evidence/phase2/registry-backup.sql`, 307,493 B, SHA-256 `92797968d11e9c7d4b98901a59a2c6a53cfbd6b78ec9831fc86790b779a1f6e0`. Verified restorable: fresh clone `wumi_hive_af_phase4_preflight`, counts 3/7/11/68.
**SQL execution order:** 001 → 002 → 003, each `docker exec -i wumi-hive-registry psql -U postgres -d postgres -v ON_ERROR_STOP=1 -q -f - < <file>`. Fresh backup immediately before execution; its checksum recorded.
**Expected schema changes:** new `hive.signals` (+NOTIFY trigger), `hive.consumer_cursors`, `hive.outbox`, `hive.dead_letters`, `hive.turns` (+one-in-flight index), `hive.leases`, `hive.evidence`, `hive.audit_log`; additive columns on `hive.agents`, `executive.instructions`, `executive.reports`; `executive.report_ready_signal()` trigger. No table/column dropped; no DELETE/TRUNCATE on existing tables.
**Expected record-count impact:** zero — clone drills showed instructions 3, reports 7, tasks 11, events 68 before and after.
**Rollback:** restore backup into a new database and repoint `HIVE_DATABASE_URL`; or drop new objects (no down-migration). Drill restored into `wumi_hive_af_phase4_rollbacktest` with counts 3/7/11/68. Limitation: additive columns/triggers need care if live processes are using them; no destructive improvised repair.
**Preflight evidence:** `evidence/phase4/checksums.txt`, `restore.log`, `restore-counts.txt`, `preflight-migrations.log`, `preflight-post-counts.txt`, `rollback-restore.log`, `rollback-counts.txt`, `hive-status.json`.
**Statement:** This document is a request, not approval. The Phase 4 directive does not explicitly grant AF3-A; therefore no migration was applied. Explicit founder approval must name AF3-A and the three files above.
