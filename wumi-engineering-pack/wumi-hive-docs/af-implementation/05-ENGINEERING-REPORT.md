# Engineering report — AF implementation phase 1

Doc ID: HIVE-AF-IMPL-005 · v1.0 · Status: EVIDENCE-BASED (2026-11-25)

## 1–5. Implemented / tested / passed / failed / incomplete

**Implemented (code exists):** `modules/{db,failure,lease,gateway,eventbus,governor,conductor,watchdog}.mjs`; three additive migration SQL files; proposed Founder permission ruleset; four test files.

**Tested:** 16 automated tests passed (`evidence/full-suite.log`); T37 disposable-session runtime test (8 prompts, `evidence/t37/results.json`).

**Passed:** migration idempotency/backfill/trigger/uniqueness; failure classification; lease takeover + stale rejection; Governor deny-by-default and escalation; event-bus cursor idempotency; watchdog idempotency; gateway exactly-once send, fencing refusal, report wake once, restart reconciliation, failed-turn-not-completed; permissions ruleset shape and deny rules.

**Failed then fixed:** regex syntax, lease TTL placeholder, watchdog interval cast, test rerun key collisions (see `01-IMPLEMENTATION-RECORD.md`). No unresolved test failure remains.

**Incomplete / not implemented:** supervisor module wiring; task generation/scanners; real-session walking skeleton; live permission enforcement; host-level liveness; unattended mode.

## 6–10. Version and boundaries
6. Runtime verified: **OpenCode 2.3.2** (CLI + all 11 servers), T37 evidence on 2.3.2.
7. Real HIVE registry modified? **No.** Only the isolated clone `wumi_hive_af_clone_20261125` was written. Counts on real DB unchanged (instructions 3, reports 7, tasks 11, events 68).
8. Real sessions prompted or changed? **No.** Only throwaway sessions (titles `phase0-probe-DELETE-ME`, `af-loop-DELETE-ME`), all deleted and 404-verified.
9. Public website touched? **No.**
10. Desktop `Wumi` touched? **No** (not read, not written).

## 11–17. System state
11. Founder–Chief loop operational? **Partially** — end-to-end instruction → outbox → gateway → report → `report.ready` → Founder wake → review gating verified on clone with throwaway sessions. Not operational on real sessions.
12. Founder receives reports automatically? **Implemented and synthetically verified** (`wakeFounder`, `reconcileMissedWakes`), not on real sessions.
13. Recover from restart? **Partially** — outbox idempotency + wake reconciliation verified in tests; full supervisor/machine restart not executed.
14. Permissions enforced technically? **In code** (Governor + proposed ruleset tests); **not** in the active Founder workspace (Checkpoint B).
15. Leader ownership enforced? **Yes at the gateway module** (fencing token test PASS); **not wired into the supervisor**.
16. Unattended execution enabled? **No.**
17. Human approvals still required: **A** apply migrations to real registry; **B** change active Founder workspace permissions/MCP; **C** send synthetic instruction to real Chief session; **D** Gate 2 approval for unattended; **E** production/external operations. Plus D-04 model credits/quota, D-05 spend caps, D-10 backup RPO, D-13 host changes.

## 18. Exact next engineering action
Resolve provider quota (D-04) and obtain Checkpoint A approval; apply the three additive migrations to a backed-up real registry; then wire the modules into `supervisor.mjs` behind feature flags and re-run `tests/*.test.mjs` against the real registry in supervised mode. Checkpoint B (live permissions) must precede any real Founder execution; Checkpoint C (real Chief) must precede the supervised skeleton.

## Evidence paths
- `docs/af-implementation/00-BASELINE.md`, `01-IMPLEMENTATION-RECORD.md`, `02-CAPABILITY-MATRIX.md`, `03-MIGRATION-REPORT.md`, `04-ADR-012-ADDENDUM.md`
- `evidence/t37/{results.json,requests.jsonl,RESULTS.md,VERDICT.md}`, `evidence/full-suite.log`
- `modules/*.mjs`, `config/migrations/*.sql`, `config/founder-permissions.proposed.json`, `tests/*.test.mjs`

## Test commands
```
# clone-first suite
AF_CLONE_DB=<clone> AF_DATABASE_URL=<clone DSN> OPENCODE_SERVER_PASSWORD=<env> \
  node --test --test-concurrency=1 tests/*.test.mjs
# T37
OPENCODE_SERVER_PASSWORD=<env> node tests/t37.mjs
```
Secrets are supplied via environment only; values never printed.
