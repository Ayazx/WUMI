# 27 — Failure recovery and persistence report

Doc ID: HIVE-AF-027 · v1.0 · Status: IMPLEMENTED + ISOLATED-TESTED; LIVE NOT VERIFIED (2026-11-25)

## Implemented behavior

`modules/autonomy.mjs:recoverDueWork()` operates on `hive.outbox` rows in `failed`/`queued` state whose `next_attempt_at` has passed and whose `attempts < maxAttempts` (default 5).

- Failure is classified with `classifyFailure()` from `modules/failure.mjs`. A small durability fix was made: a failure already encoded as a canonical `FAILURE` string (e.g. `provider.quota`) is now recognized instead of being collapsed into `turn.error`.
- Retryable failures (`network`, `server`, `turn.error`, etc.) get `status='queued'`, an incremented attempt and exponential backoff via `backoffMs()` (5 s base, 600 s cap).
- Non-retryable failures (`provider.quota`, `provider.auth`, `permission.denied`, `invalid.request`, `human.approval`) are written once to `hive.dead_letters` with source `outbox` and emit a `work.dead_lettered` signal. They are never marked `sent`.
- The gateway's idempotency key + prompt id (`msg_<sha>`) and history check prevent duplicate delivery after restart.
- Stale lease holders are refused at the gateway (`ownsLease` fencing token); a new leader can acquire an expired lease.

## Coverage of directive failure classes

| Class | Handling | Verification |
|---|---|---|
| Provider quota | classified, no retry, dead-letter, not success | real probe produced 402; module unit test |
| Provider outage / 5xx | retryable with backoff | `modules.test.mjs` classification |
| Invalid responses | `TURN_ERROR`; `turnOk()` requires `time.completed`, no error, finish≠error | `modules.test.mjs`, `recovery.test.mjs` |
| Agent timeout / crash | session busy → requeue; one-in-flight turn index | `modules.test.mjs` |
| Supervisor crash | SIGTERM/SIGINT graceful lease release; startup `reconcileMissedWakes` | `supervisor-integration.test.mjs` |
| Machine restart | durable cursors/outbox/leases; no in-memory programme state | design + clone tests |
| Registry outage | fail closed; no status fabricated | `hive-status.mjs` exits non-zero on query failure |
| Duplicate events | `on conflict do nothing` on idempotency keys; cursor replay-safe | `modules.test.mjs`, `recovery.test.mjs` |
| Stale leases | fencing token check at gateway | `modules.test.mjs` |
| Orphaned tasks | watchdog emits one `instruction.stuck` per old CREATED/QUEUED instruction | `modules.test.mjs`, supervisor integration |
| Failed report delivery / wake failure | `wake:<report_id>` key + `reconcileMissedWakes` | `integration-loop.test.mjs` |
| Founder wake failure | eligible check before send; rejection publishes `report.review_rejected` | `conductor.mjs` |

## Persistence proof

All durable state is in `hive.signals`, `hive.outbox`, `hive.turns`, `hive.leases`, `hive.dead_letters`, `hive.audit_log`, `executive.state_events` and `registry.*`. No execution programme state is held only in process memory. Decision records use the unique `idempotency_key` index of `executive.state_events`.

## Verification

- `tests/autonomy-integration.test.mjs`: retry scheduled with backoff for transient failure; quota failure dead-lettered; status never `sent`; fail-closed flag tests.
- `tests/recovery.test.mjs`: nine interruption points PASS in isolation.
- Full suite: **46/46 PASS** on clone (`evidence/autonomy-completion/autonomy-integration-suite.log`).

## Not verified

Actual supervisor restart, container/machine restart, and registry outage on live infrastructure — all require AF3-B/AF3-A and are deliberately not executed. Host-level startup changes require AF3-F.
