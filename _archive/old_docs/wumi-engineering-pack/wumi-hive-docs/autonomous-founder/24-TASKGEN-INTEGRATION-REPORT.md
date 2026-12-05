# 24 — Task generation integration

Doc ID: HIVE-AF-024 · v1.0 · Status: INTEGRATED IN SOURCE; ISOLATED-TESTED; NOT ENABLED LIVE (2026-11-25)

## Before vs after

Before: `modules/taskgen.mjs` existed with `ingestFindings`, `compileCandidates`, `reviewQueue`, tested in isolation, but was referenced by no runtime component. Migration 004 existed on clones only.

After:

1. `reviewQueue()` now returns `finding_id`, `scope`, `acceptance`, `risk`, `approval_required` in addition to the prior fields. This is what lets the Founder rank work, identify dependencies, assign risk and honor approval boundaries. The original test's contract (`status='REVIEW_QUEUE'`, `approval_required !== false` for candidates created by `compileCandidates`) still holds.
2. `modules/autonomy.mjs:planNext()` consumes the review queue and converts a candidate into a proposed instruction with acceptance criteria, scope, priority, risk class and evidence path.
3. `modules/af-controller.mjs:tick()` calls `autonomyTick()` behind `AF_SELF_DIRECTION_ENABLED`, so task generation now participates in the supervisor cycle — flag OFF by default.
4. Migration 004 remains **not applied** to real registry. Without `hive.findings`, `planNext()` reports `findings: 'NOT_AVAILABLE (migration 004 not applied)'` and continues using instructions/tasks/reports; it does not fabricate findings.

## Required task fields coverage

| Field | Source | Present |
|---|---|---|
| Task ID | `candidate_id` → `founder-next:<sha>` idempotency key | yes |
| Objective / description | candidate `objective`, generated body | yes |
| Project / repository | candidate `scope` | carried as scope (not yet split into repo field) |
| Owner | `work_class` (`FOUNDER`/`SPECIALIST`/`CHIEF`/`HUMAN_APPROVAL`) | yes |
| Priority | candidate `priority` | yes |
| Risk | candidate `risk` | yes |
| Dependencies | `scope`/`acceptance` payload | partial (explicit `depends_on` field not in 004) |
| Acceptance criteria | `acceptance` → `executive.instructions.criteria` | yes |
| Required tools | not modeled in 004 | no — recorded gap |
| Authorization class | `authority_class` on instruction; Governor check | yes |
| Expected evidence | `evidence_path` → instruction `evidence` | yes |
| Retry policy | `recoverDueWork` bounded attempts + backoff | yes (outbox scope) |
| Deadline / escalation | watchdog `instruction.stuck`, 7-day default | yes |

## Gates preserved

- No unrestricted automatic dispatch: proposals are `CREATED` + `requires_review=true`; supervisor's dispatcher only moves `registry.tasks` rows marked `READY`.
- No duplicate candidates: `compileCandidates` skips findings already having a candidate; replay test asserts `c2.candidates.length === 0`.
- No duplicate findings: `ingestFindings` fingerprints with whitespace/line-number normalization; replay reports `duplicates = 1`.
- `approval_required=true` candidates are never auto-promoted; they are recorded as BLOCKED with Governor `ESCALATE`.

## Verification

`tests/observability-taskgen.test.mjs` 3/3 PASS; `tests/autonomy-integration.test.mjs` covers queue-driven selection and dedupe. Full suite 46/46 PASS on isolated clone. Log: `evidence/autonomy-completion/autonomy-integration-suite.log`.

## Session 2 hardening

- `validateTask()` now fails closed: missing objective/source/scope, empty acceptance criteria, missing verification plan, unknown risk/work class/authority class, missing retry policy or report format are rejected. Findings that fail validation are transitioned to `REJECTED` with a preserved history row instead of silently becoming candidates.
- Finding state machine added (`NEW`, `SUSPECTED`, `UNDER_REVIEW`, `VERIFIED`, `ACCEPTED`, `REJECTED`, `DUPLICATE`, `CONVERTED`, `RESOLVED`, `SUPERSEDED`, `NEEDS_APPROVAL`, `UNABLE_TO_REPRODUCE`, `REGRESSED`) with explicit transitions. Rejections and duplicates are never deleted; `findingHistory()` is append-only.
- Full task envelopes (title, description, source, scope, exclusions, dependencies, acceptance, verification, priority, risk, work class, authority class, approval requirement, retry policy, report format) are stored in `executive.state_events` and retrieved with `taskEnvelope()`. No schema change was made outside the existing 004 proposal.
- Candidate queue rows remain `approval_required=true`: the queue is for human review, not auto-dispatch. This preserves the original test contract.
- Tests: `validateTask` rejection cases, append-only finding history, invalid transition rejection, envelope generation. Full suite 54/54 PASS (`evidence/session2-suite.log`).

## Open gaps (backlog B-09)

Deterministic scanners still need an adapter that emits real repo findings into `ingestFindings`; explicit `depends_on` and `required_tools` fields are not in migration 004 and were not added without approval. Risk is derived from a default (`low`) because findings table has no risk column.
