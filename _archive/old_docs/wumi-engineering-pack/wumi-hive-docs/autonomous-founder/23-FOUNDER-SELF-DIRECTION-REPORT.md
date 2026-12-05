# 23 — Founder self-direction implementation

Doc ID: HIVE-AF-023 · v1.0 · Status: IMPLEMENTED + ISOLATED-TESTED; NOT ENABLED LIVE (2026-11-25)

## What changed

New `modules/autonomy.mjs` implements the durable decision cycle. No existing module was rewritten.

| Directive step | Implementation | Source |
|---|---|---|
| 1–4 Read objectives, tasks, reports, findings | `planNext()` queries `executive.state`, `executive.instructions`, `registry.tasks`, `executive.reports`, then `reviewQueue()` | `autonomy.mjs:planNext` |
| 5 Inspect project state | Caller supplies findings via taskgen review queue; module itself performs no shell/FS side effects | `taskgen.reviewQueue` |
| 6–7 Identify gaps, evaluate dependencies | Candidate scope/acceptance carried into proposed instruction | `workClass()`, `planNext` |
| 8 Rank candidates | review queue ordered by priority/created_at; first safe candidate selected per cycle | `taskgen.mjs:reviewQueue` |
| 9 Check authorization | Governor `authorize()` called before selection; class C/D or unknown action → ESCALATE/DENY | `governor.mjs` |
| 10 Generate next task | One `executive.instructions` row, status `CREATED`, `requires_review=true` | `planNext` |
| 11 Dispatch | **Not automatic.** Proposal only; no gateway call, no `registry.tasks` write | by design |
| 12 Evaluate report | `evaluatePendingReports()` requires all criteria passed and verified evidence | `autonomy.mjs:evaluatePendingReports` |
| 13 Repeat | `autonomyTick()` called by controller each tick when `AF_SELF_DIRECTION_ENABLED=1` | `af-controller.mjs:tick` |

## Distinguishing work classes

- `HUMAN_APPROVAL` — candidate has `approval_required=true` → recorded as BLOCKED, skipped, cycle continues.
- `CHIEF` — risk `high`/`critical`.
- `SPECIALIST` — candidate has scope.
- `FOUNDER` — candidate with empty scope (independent work).

Approval-blocked tasks never stop safe work: test `approval-blocked high-priority candidate does not stop lower-priority safe work` proves a priority-1 blocked candidate is recorded while a priority-9 safe candidate is selected.

## Dedupe / idempotency

- Decision records written once to `executive.state_events` with `idempotency_key` = `founder-decision:<candidate_id>`, `founder-review:<report_id>`, `founder-cycle:<hash>`. Unique index on that column enforces it.
- Proposed instructions use `founder-next:<sha256(candidate_id)>`; conflict does nothing.
- Replay test: second `planNext()` neither duplicates the instruction nor overwrites the first decision (`value.x === 1` after two `recordDecision` calls with different payloads).

## Completion truth rule

`evaluatePendingReports()` returns `ACCEPT` only when every `per_criterion.passed === true` and every `evidence_ids` entry has a passing `hive.evidence` row. `ACCEPT` writes a Founder decision — it does **not** close the instruction. Closure remains in `lifecycle.reviewReport` and requires verified evidence. Test asserts instruction is not `CLOSED` after either REJECT or ACCEPT.

## Verification

- `tests/autonomy-integration.test.mjs`: 7 tests, all PASS.
- Full suite on isolated clone `wumi_hive_af_verify_20261125`: **46/46 PASS** (`evidence/autonomy-completion/autonomy-integration-suite.log`).
- New flag `AF_SELF_DIRECTION_ENABLED` defaults OFF and fails closed unless `AF_DATABASE_ENABLED`, `AF_EVENTBUS_ENABLED`, `AF_GOVERNOR_ENABLED` are all set (test asserted).
- No live supervisor restart, no real session prompt, no migration applied.

## Not verified

Live self-direction. Requires AF3-A (+004 for findings), AF3-B, AF3-C and a working provider. No claim of autonomous live operation is made.
