# Phase 2 engineering report — HIVE integration and supervised cycle

Doc ID: HIVE-AF-IMPL-011 · v1.0 · Status: EVIDENCE-BASED (2026-11-25)

## 1. Phase 2 baseline
See `06-PHASE-2-BASELINE.md`. Repo `main` @ `6b88fb5`; pre-existing untracked work preserved. CLI and all 11 servers 2.3.2. tmux `WUMI-HIVE` has `hive` + `supervisor` windows. Real registry :64330 DB `postgres`; product DB :64322 untouched. Counts 3 instructions / 7 reports / 11 tasks / 68 events before and after.

## 2. Provider investigation
- Global default model: `orcarouter/orcarouter/auto` (paid). T37 quota errors (402, `error.type=provider.quota`) came from this default, not from team model config.
- Team models available: `opencode/hy4-flash-free`, `opencode/beam-free`; 59 free-tagged models listed by `opencode models`.
- Error propagated correctly into `modules/failure.mjs` (`PROVIDER_QUOTA`, `shouldRetry=false`, no retry loop).

## 3. Successful-answer evidence
`tests/provider-success.mjs` created one disposable session with `opencode/hy4-flash-free`, prompted it, and captured a completed assistant turn: `finish:stop`, `error:null`, `time.completed` set, answer contains `PONG`, delete 204 → GET 404. Evidence: `evidence/phase2/provider-success.json`. **PASS.** No credits purchased, no billing changes, no paid provider used.

## 4. Migration preparation / approval status
`07-MIGRATION-APPROVAL-REPORT.md`: pg_dump (307,493 B) restored into fresh clone `wumi_hive_af_verify_20261125`; counts matched; migrations 001–003 applied + replayed; 35/35 tests pass against that clone. Real registry **NOT modified**. **BLOCKED** pending Checkpoint A approval.

## 5. Supervisor integration
`modules/af-controller.mjs` starts, validates schema, acquires/renews/releases `supervisor` lease, reconciles outbox and missed wakes, consumes signals with durable cursor, runs watchdog, and wires Gateway/Governor/Conductor. Hooked into `scripts/supervisor.mjs` behind eight `AF_*_ENABLED` flags, all default OFF. `AF_DATABASE_URL` is an explicit isolated-test override; production still uses `HIVE_DATABASE_URL`. The running supervisor was **not restarted**; integration is verified by tests, not live operation.

## 6. Module integration matrix
`10-MODULE-INTEGRATION-MATRIX.md` — all eight Phase 1 modules plus Phase 2 lifecycle module mapped to supervisor integration point, flag, default and isolated evidence.

## 7. Recovery test results
`tests/recovery.test.mjs` — 5/5 PASS covering all nine interruption points: pre-send, post-send/pre-ack, post-ack, specialist-completed-before-report, report-before-wake, wake-before-review, review-before-next-instruction, lease-renewal/takeover, provider-failure turn classified FAILED. No lost instruction, no duplicate wake, no stale owner accepted, no error turn marked COMPLETED. Evidence: `evidence/phase2/full-suite.log`.

## 8. Permission test results
`tests/permissions.test.mjs` + `tests/permissions-phase2.test.mjs` — 7/7 PASS: ruleset schema shape; write/bash/protected-path denies; Founder deploy/prod-DB/migration/self-permission tools DENY; class C/D ESCALATE; scope mismatch DENY; Chief cross-role DENY. Plan: `09-PERMISSION-DEPLOYMENT-PLAN.md`. Live Founder workspace unchanged — **BLOCKED** at Checkpoint B.

## 9. Synthetic workflow results
`tests/e2e-synthetic.test.mjs` — PASS (26.1 s). Three disposable free-model sessions (Founder/Chief/specialist) mapped in the isolated clone; 15-step trace in `evidence/phase2/e2e-synthetic-trace.json`: instruction → real Chief prompt → registry task + TASK_CREATED → specialist prompt → isolated `add.mjs` + unit test executed → `hive.evidence` → Chief report → `report.ready` signal → real Founder wake prompt → VERIFYING/VERIFIED/ACCEPTED → next Chief prompt → no duplicate wake → audit rows. All prompts went to disposable sessions; no real session touched. Limitation: disposable sessions do not run HIVE MCP tools, so Chief/Founder tool side effects were performed by the test harness in the clone; prompt delivery and turn completion were real.

## 10. Host-liveness assessment
`08-HOST-LIVENESS-DESIGN.md`: current tmux-only liveness, Docker restart `no`, `pmset sleep=1`; proposed launchd agents, `unless-stopped`, caffeinate, stale-heartbeat alert, rollback per file. **NOT IMPLEMENTED** — separate approval required.

## 11–12. Runtime and DB versions / targets
11. CLI + all 11 servers: **2.3.2**.
12. DB targets: real registry :64330 `postgres` — read-only queries only, **not modified**. Isolated clones `wumi_hive_af_clone_20261125` and `wumi_hive_af_verify_20261125` — written by tests. Product DB :64322 — untouched.

## 13. Sessions touched
Only disposable sessions titled `af-provider-DELETE-ME`, `af-e2e-{founder,chief,specialist}-DELETE-ME`, `af-loop-DELETE-ME`, `phase0-probe-DELETE-ME`. All deleted, 404 verified; final list empty. Real Founder/Chief/specialist sessions were never prompted, interrupted or modified.

## 14. Files changed
New: `modules/af-controller.mjs`, `modules/lifecycle.mjs`, `config/migrations/001..003` (Phase 1, unchanged), six new test files, `docs/af-implementation/06..10-*.md`, evidence files. Modified: `scripts/supervisor.mjs` (import + optional controller hook + AF_DATABASE_URL override; default behaviour unchanged when flags off).

## 15. Tests run and results
Command:
```
AF_CLONE_DB=wumi_hive_af_verify_20261125 \
AF_DATABASE_URL=<clone DSN from .env, value not printed> \
OPENCODE_SERVER_PASSWORD=<env> \
node --test --test-concurrency=1 tests/*.test.mjs
```
`evidence/phase2/full-suite.log`: **35 tests, 35 pass, 0 fail, 33.2 s**. Earlier restored-clone baseline 16/16 in `verify-clone-suite.log`. T37 and provider-success evidence retained. No PASS claimed without execution.

## 16. Remaining defects
- Real registry migrations not applied (A).
- Live Founder permissions not applied (B); real Chief not prompted (C).
- Supervisor integration not enabled on the running process; flags untested against real registry.
- Host liveness not implemented; machine-restart drill not run.
- Task generation/scanners not implemented.
- Synthetic cycle relies on harness-simulated MCP tool calls; real agent tool use on live sessions remains unverified.

## 17. Approval requests
A: apply migrations 001–003 to real registry `postgres` :64330 (report `07-...`). B: apply Founder permission ruleset + MCP allow-list. C: run one synthetic instruction on the real Chief session. D: Gate 2 unattended approval. E: production/external. Plus host-liveness changes and model/credits decisions D-04/D-05/D-10/D-13.

## 18. Gate status
Gate 0 PASS · Gate 1 PARTIAL (provider success + synthetic loop PASS; real-session loop not run) · Gate 2 NOT TESTED · Gate 3 NOT STARTED. Checkpoints A–E closed.

## 19. Exact next action
Obtain Checkpoint A approval, back up real registry (backup already verified), apply the three additive migrations, run `tests/migrations.test.mjs` against the real registry read-only verification, then enable AF flags one at a time in a controlled restart and re-run `tests/supervisor-integration.test.mjs` + `tests/e2e-synthetic.test.mjs` in a clone. Checkpoints B and C remain separate approvals before any live session use.
