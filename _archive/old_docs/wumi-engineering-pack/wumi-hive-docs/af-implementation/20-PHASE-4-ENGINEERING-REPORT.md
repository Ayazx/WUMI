# Phase 4 engineering report — registry activation preparation

Doc ID: HIVE-AF-IMPL-024 · v1.0 · Status: EVIDENCE-BASED (2026-11-25)

## 1. What was actually implemented
`scripts/hive-status.mjs` — internal read-only status CLI that degrades explicitly when AF migrations are absent. Documentation packages: `14-PHASE-4-BASELINE.md`, `14A-REGISTRY-ACTIVATION-APPROVAL.md`, `15-REGISTRY-ACTIVATION-REPORT.md`, `16-SUPERVISOR-ACTIVATION-PACKAGE.md`, `17-FOUNDER-PERMISSION-ACTIVATION-PACKAGE.md`, `18-REAL-CHIEF-EXECUTION-PACKAGE.md`, `19-LIVE-FOUNDER-CHIEF-INTEGRATION-REPORT.md`. Test fix: bounded 300 s lease in e2e test. No live component changed. No commit.

## 2. What was actually activated
Nothing. No migration applied, no supervisor restart, no flags enabled, no live permissions changed, no real session prompted, no host change.

## 3. What was tested in isolation
Full suite `node --test --test-concurrency=1 tests/*.test.mjs` on clone `wumi_hive_af_verify_20261125`: **38 tests, 38 PASS, 0 FAIL** (`evidence/phase4/full-suite.log`). Backup restore, migration apply/replay, and rollback drill on disposable DBs (`evidence/phase4/*`). `hive-status.mjs` run read-only against real registry (`hive-status.json`).

## 4. What was verified against live infrastructure
Read-only only: CLI/servers 2.3.2; supervisor PID 32772 pre-Phase-2 code, no AF flags; registry :64330 DB `postgres`, counts 3/7/11/68; product :64322 separate; 15 session rows; real Chief session identity/model; backup file present with verified checksum and restorable into disposable clones.

## 5. What remains blocked
AF3-A (migrations), AF3-B (supervisor restart), AF3-C (live Founder permissions), AF3-D (real Chief prompt), AF3-E (live MCP execution scope), AF3-F (host liveness), AF3-G (unattended), AF3-H (production). Live Founder–Chief loop not executed.

## 6–7. Approvals requested / received
Requested previously: AF3-A..D (Phase 3) and packages 14A/16/17/18 restate them precisely. **Received: none.** Phase 4 directive does not explicitly grant AF3-A; per §2/A2/§16/§18 we stopped before migrations.

## 8. Database state and counts
Real HIVE registry container `wumi-hive-registry`, host :64330, DB `postgres`: instructions 3, reports 7, tasks 11, events 68, escalations 1, active cycle 1. `af_ready:false`. Product DB :64322 untouched. Checksums in `evidence/phase4/checksums.txt`; backup SHA-256 `92797968d11e9c7d4b98901a59a2c6a53cfbd6b78ec9831fc86790b779a1f6e0`, 307,493 B.

## 9. Supervisor
PID 32772; command `node scripts/supervisor.mjs --interval-ms 60000`; start 2026-11-24 16:31:58; no AF flags in env; pre-Phase-2 code. Updated code exists uncommitted but is not loaded.

## 10. Founder / Chief sessions
Founder `ses_e125f68d0ffe87djV0Men74Pth` :4131, Chief `ses_e1935522fffegHFE3OaFjT0AQj` :4111 — both active, neither prompted or modified. Chief live model `opencode/hy4-flash-free`; registry row says `beam-free` (drift recorded).

## 11. MCP execution evidence
Phase 3 matrix unchanged: Available/Discoverable YES, Callable/Executed PARTIAL, Authorised YES, Completed/Verified NO on disposable sessions; real agents NOT TESTED. No harness event claimed as agent execution.

## 12. Test totals
38 tests / 38 PASS / 0 FAIL / 37.2 s. One transient failure (e2e lease TTL expired mid-run) fixed by extending lease TTL to 300 s; re-run green. No test weakened or skipped.

## 13. Rollback readiness
Backup verified restorable; rollback drill restored backup into `wumi_hive_af_phase4_rollbacktest` with counts 3/7/11/68. No down-migration; recovery path = restore + repoint DSN. Supervisor rollback = restart original command with no AF flags. Permission rollback = remove `permission` key.

## 14. Gate status
Gate 0 PASS (already). Gate 1 **BLOCKED** — no live loop. Gate 2 NOT TESTED. Gate 3 NOT STARTED.

## 15. Next action
Request AF3-A alone. On explicit approval: fresh backup + checksum, apply 001–003 in order, verify schema/counts, then present AF3-B. Keep unattended disabled.

## Six-state capability model
| Capability | Designed | Implemented | Isolated-tested | Integrated | Enabled | Runtime-verified |
|---|---|---|---|---|---|---|
| Registry migrations 001–003 | yes | yes | yes | no | no | NO |
| Supervisor AF controller/flags | yes | yes | yes | code wired | no | NO |
| Gateway / lease / Governor / event bus / watchdog | yes | yes | yes | no | no | NO |
| Founder wake + lifecycle | yes | yes | yes | no | no | NO |
| Founder permissions | yes | yes | yes | no | no | NO |
| Real MCP tool execution | yes | partial | partial | no | no | NO |
| Task generation review queue | yes | yes | yes | no | no | NO |
| Observability / control room | yes | yes (CLI) | yes | read-only live query | no | PARTIAL (read-only) |
| Live Founder–Chief loop | yes | prepared | synthetic only | no | no | NO |

## Stage G/H/I status
- G task generation: review queue implemented/tested in isolation; no real registry table (migration 004 excluded from AF3-A); no auto-dispatch.
- H control room: `hive-status.mjs` reads real registry read-only with explicit `af_ready:false` degradation; no UI, no fabricated status, website untouched.
- I host liveness: design only (`08-HOST-LIVENESS-DESIGN.md`); no host changes.
