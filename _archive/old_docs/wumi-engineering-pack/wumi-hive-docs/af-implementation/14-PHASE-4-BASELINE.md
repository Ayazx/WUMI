# Phase 4 baseline

Doc ID: HIVE-AF-IMPL-017 · v1.0 · Status: VERIFIED (read-only, 2026-11-25)

## Repository
- `main` @ `6b88fb5`; `scripts/supervisor.mjs` modified (Phase 2 wiring, uncommitted). No commit/branch.
- Pre-existing untracked work preserved (`docs/autonomous-founder/`, `scripts/lanes/`, `state/`, four `workspaces/lane-*`).
- Phase 3 docs 11–15 present; Phase 4 evidence dir `docs/af-implementation/evidence/phase4/` created.

## Runtime
- CLI `opencode v2.3.2`; 11 serve processes (PIDs 31031,31041,31046,31051,31056,31061,31066,31071,31077,31082,34905) — Phase 2 verified all 2.3.2.
- Running supervisor PID **32772**, command `node scripts/supervisor.mjs --interval-ms 60000`, started 2026-11-24 16:31:58. Phase 3 env inspection: no `AF_*` flags, no `OPENCODE_SERVER_PASSWORD`; executing pre-Phase-2 code. Not restarted.
- tmux `WUMI-HIVE`: `hive`, `supervisor` windows; no founder window.

## Databases (identity verified independently)
- HIVE registry container `wumi-hive-registry`, host :64330, DB `postgres` (read-only `current_database()` = postgres). Counts: instructions 3, reports 7, tasks 11, events 68.
- Product container `supabase_db_wumi-health`, host :64322, DB `postgres` — separate container/port; untouched.
- `scripts/hive-status.mjs` run read-only against real registry: `af_ready:false` (migrations not applied), 15 session rows, active_cycle 1, heartbeat present; evidence `evidence/phase4/hive-status.json`. Model drift recorded: `hive.sessions` says Chief `beam-free`, live API says `opencode/hy4-flash-free`.

## Checksums (`evidence/phase4/checksums.txt`)
- 001 `dd6f291e…`, 002 `bd8d6b10…`, 003 `630f2ffb…`; 004 `e81af16d…` (excluded from AF3-A).
- Backup `docs/af-implementation/evidence/phase2/registry-backup.sql`, 307,493 B, SHA-256 `92797968d11e9c7d4b98901a59a2c6a53cfbd6b78ec9831fc86790b779a1f6e0`.

## Preflight / rollback drills
- Backup restored into disposable `wumi_hive_af_phase4_preflight`; counts matched 3/7/11/68.
- Migrations 001–003 applied to that clone; counts unchanged (`evidence/phase4/preflight-post-counts.txt`).
- Rollback drill: backup restored into fresh `wumi_hive_af_phase4_rollbacktest`; counts 3/7/11/68 (`evidence/phase4/rollback-counts.txt`).
- Only destructive SQL in 001–003: `drop trigger if exists` for own new triggers (idempotency), no DELETE/TRUNCATE/DROP TABLE/column rename.

## Discrepancies vs Phase 3
None material. Same PID, same counts, same versions. Chief model drift noted above (pre-existing).

## Approval state
AF3-A..D requested, none explicitly granted. Gate 0 PASS · Gate 1 BLOCKED · Gate 2 NOT TESTED · Gate 3 NOT STARTED.
