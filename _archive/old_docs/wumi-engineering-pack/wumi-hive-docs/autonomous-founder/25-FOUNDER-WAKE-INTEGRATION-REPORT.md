# 25 — Founder wake / report processing integration

Doc ID: HIVE-AF-025 · v1.0 · Status: CHAIN INTEGRATED IN SOURCE; ISOLATED-TESTED; LIVE NOT VERIFIED (2026-11-25)

## The chain as wired

1. `executive.reports` insert fires `executive.report_ready_signal()` → one `report.ready` row in `hive.signals` (migration 003; clone-tested).
2. `af-controller.tick()` with `AF_EVENTBUS_ENABLED=1` calls `consumeOnce(pool, 'af-supervisor', handler)`; durable cursor advances only after handler completion.
3. For `report.ready`, controller calls `wakeFounder()` (`modules/conductor.mjs`) with the current lease holder/token.
4. `wakeFounder` checks `reportEligible()` (criteria + evidence), then `gateway.send()` with idempotency key `wake:<report_id>`; stale fencing tokens are refused at the gateway.
5. `reconcileMissedWakes()` runs each startup tick so a wake lost to a restart is reattempted without duplication.
6. **New:** after wake, `af-controller.tick()` calls `evaluatePendingReports()` (when `AF_SELF_DIRECTION_ENABLED=1`), which writes an idempotent Founder decision and does not close the task by itself.
7. **New:** `planNext()` then proposes the next instruction, completing report → evaluation → next work.

## What is proved

- `tests/integration-loop.test.mjs`: `report.ready wakes Founder once and survives restart reconciliation`; `wake-before-review and review-before-next-instruction do not duplicate`.
- `tests/supervisor-integration.test.mjs`: `controller consumes report.ready and wakes Founder through the gateway`.
- `tests/recovery.test.mjs`: persisted report wakes Founder exactly once; no invented report; provider-quota turn is never recorded as completed.
- `tests/autonomy-integration.test.mjs`: report evaluation requires criteria + verified evidence; ACCEPT alone never closes the instruction; evaluation replay is idempotent.
- All on isolated clone with disposable sessions; full suite 46/46 PASS.

## What is explicitly NOT proved

A report in the database is not proof of delivery; a wake event is not proof of Founder action; an HTTP 200 is not proof of agent completion. On live infrastructure:

- migration 003 absent → no `report.ready` trigger exists on real registry;
- AF flags absent and supervisor running pre-Phase-2 code → no consumer is active;
- real Founder session was not prompted; Chief was not prompted (AF3-D blocked);
- no three-cycle live trace exists.

Therefore **Gate 1 remains BLOCKED**. `28-SUPERVISED-AUTONOMY-ACCEPTANCE.md` records the precise failure point.

## Session 2: granular wake stages

A single `woken:true` flag is no longer the only signal. `recordWakeStage()` writes idempotent `executive.state_events` rows for `EVENT_RECEIVED`, `EVENT_VALIDATED` (controller), `WAKE_REQUESTED`, `WAKE_DISPATCHED`, `PROMPT_ACCEPTED` (conductor), and `founder-decision`/`founder-review` decisions (self-direction). `hive-status.mjs` exposes these as `control_room.wake_stages`. `consumeOnce()` now records per-signal `HANDLED`/`FAILED` outcomes in `executive.state_events`, so a failed handler is visible and the cursor still advances; tests assert no duplicate outcome on replay. Stages remain ISOLATED-TESTED only — no live wake occurred.

## Live prerequisites (in order)

AF3-A (001–003) → AF3-B (restart with flags, `OPENCODE_SERVER_PASSWORD` must be present) → AF3-C (Founder ruleset) → AF3-D (harmless synthetic Chief instruction) → provider credits available → then measure with `tests/t37.mjs`-style SSE capture. AF3-I (004) needed only for finding-driven task generation; wake works without it.
