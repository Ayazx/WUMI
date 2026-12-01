# 29 — Autonomy completion report

Doc ID: HIVE-AF-029 · v1.0 · Status: ISOLATED LAYER COMPLETE · LIVE SUPERVISED AUTONOMY NOT COMPLETE (2026-11-25)

## Outcome

The isolated autonomy layer is complete and integration-wired behind default-OFF flags. The live autonomous organisation is **not** complete: no protected operation was executed without approval, and no real multi-cycle Founder–Chief demonstration exists.

## What was actually delivered

1. Rebaselined the real environment from scratch. Canonical repo identified; git, untracked work, supervisor PID/env, 11 servers, tmux, session identities, DB ports, migration state, permissions and flags all re-verified. No fact inherited from Phase 4 without checking. → `21-…`
2. Persistent completion backlog with safe vs approval-blocked lanes. → `22-…`
3. Founder self-direction: durable 13-step cycle, work-class classification, approval isolation, decision records, report evaluation with evidence gate. → `23-…`
4. Task generation integrated into the cycle; queue fields extended; reviewed promotion with no auto-dispatch. → `24-…`
5. Founder wake chain completed through report evaluation and next-task proposal. → `25-…`
6. Real-agent MCP probe executed on a disposable session with named-tool capture intent and independent verification. Result: provider.quota 402; states recorded as NOT callable/executed/completed/verified. → `26-…`
7. Bounded retry, backoff, dead-letter escalation, and failure/success separation. → `27-…`
8. Observability: per-field source, timestamp and verification state; live read-only status verified; AF fields degrade explicitly. → `21-…`, `evidence/autonomy-completion/autonomy-status-live.json`
9. Regression suite grew 38 → **46 tests, 46 PASS**, one test pollution issue found and fixed without weakening assertions.

## What was deliberately not done

No live migration (AF3-A), supervisor restart (AF3-B), live permission change (AF3-C), real Chief prompt (AF3-D), host change (AF3-F), unattended mode (AF3-G) or production change (AF3-H). No commit or branch. No product functionality, website, Desktop `Wumi` research directory or product database modified. No secret exposed. No unverified work marked complete.

## Approval package status

Existing packages remain valid and were not silently reinterpreted as approval: `14A-REGISTRY-ACTIVATION-APPROVAL.md`, `16-SUPERVISOR-ACTIVATION-PACKAGE.md`, `17-FOUNDER-PERMISSION-ACTIVATION-PACKAGE.md`, `18-REAL-CHIEF-EXECUTION-PACKAGE.md`. Two additions are proposed for the next authorization round: AF3-I (migration 004, needed for finding-driven generation) and an updated staged activation order that includes `AF_SELF_DIRECTION_ENABLED` and `AF_RECOVERY_ENABLED` after the original eight flags. Flag dependency order: `database → {eventbus, governor} → {gateway, lease} → {conductor, founderWake, watchdog} → {selfDirection, recovery}`. New flags fail closed if prerequisites are absent.

## Staged activation and rollback (prepared, not executed)

Stage 0 — fresh backup of real registry with recorded SHA-256; verify restore into a disposable clone.
Stage 1 (AF3-A) — apply 001 → 002 → 003 only; verify counts 3/7/11/68 and `af_ready:true`. Hold here.
Stage 2 (AF3-B) — stop PID 32772 with SIGTERM; start in tmux with `OPENCODE_SERVER_PASSWORD` and flags `database, eventbus, governor, lease, gateway, conductor, founderWake, watchdog`; verify one lease holder, startup reconcile, no duplicate outbox sends.
Stage 3 (AF3-C/D) — apply Founder ruleset; send one harmless synthetic Chief instruction; verify durable instruction/report/wake with captured session ids.
Stage 4 (AF3-I, new) — apply 004 only if finding-driven generation is required; verify review queue and `planNext` on real findings.
Stage 5 (new flags) — restart with `AF_SELF_DIRECTION_ENABLED=1 AF_RECOVERY_ENABLED=1` added; verify decision records and dead-letter handling; keep unattended OFF.

Rollback, in reverse: restart supervisor without the new flags → restart original command with no `AF_*` and no password → restore Stage 0 backup into a new database and repoint `HIVE_DATABASE_URL` (no down-migration; no destructive repair). All stages require their named approval first; none was executed.

## Acceptance

Gate 1 **NOT PASSED** (18 criteria assessed in `28-…`). First blocker: real registry has no AF migrations; second: running supervisor is old code with no flags/password; third: no live permission enforcement; fourth: provider quota 402. Gate 2 NOT TESTED. Gate 3 NOT AUTHORIZED.

## Continuation

Next safe work is backlog B-09…B-13 in `22-…`. It continues without a new human prompt and without touching protected surfaces. Live completion resumes only when AF3-A/B/C/D (and AF3-I for findings) are explicitly granted and provider credits are restored; then a real three-cycle trace must be captured before any Gate 1 claim.

## Session 2 additions

Rechecked mutable state; nothing live changed. Added real behavior, not architecture:

- `modules/approval.mjs` — approvals bound to action + target + database, expiry, immutable decisions, self-approval denied. Governor now accepts a matched approval for class C/D and escalates otherwise.
- `modules/chief.mjs` — instruction validation/ack, bounded decomposition with scope-violation rejection, specialist envelopes with explicit exclusions/retry/report format, evidence-gated review, consolidation into a durable report via `lifecycle.submitChiefReport`.
- `taskgen.mjs` — `validateTask()` fail-closed quality gate, finding state machine with append-only history, full task envelopes.
- `eventbus.mjs` / `conductor.mjs` / `af-controller.mjs` — durable per-signal outcomes and granular wake stages.
- `observability.mjs` / `hive-status.mjs` — per-capability readiness, separate gate states, approval queue, dead letters, wake stages; live CLI verified read-only.
- `scripts/supervisor.mjs` — product-database target exclusion and a no-write `--dry-run` that reports target, flags, readiness and gates.

Verification: **54 tests, 54 PASS** on isolated clone (`evidence/session2-suite.log`); live status (`evidence/session2-status-live.json`) reports `af_ready:false`, `real_cycles_verified:0`, Gate0 PASS / Gate1 NOT_PASSED / Gate2 NOT_TESTED / Gate3 NOT_STARTED, all flags false. Provider quota 402 was not re-probed. AF3-A/B/C/D packages verified present and unchanged; AF3-A approval file lives at `docs/af-implementation/14A-REGISTRY-ACTIVATION-APPROVAL.md` (the directive's `docs/autonomous-founder/14A-…` path does not exist). No commit, no live activation.

## Runtime integration + isolated proof (this session)

- `modules/orchestrator.mjs` is now called from `af-controller.tick()` behind `AF_CHIEF_ORCHESTRATION_ENABLED` (default OFF, requires database+eventbus+governor+selfDirection). Chief receipt, bounded decomposition, specialist envelopes, evidence-gated review, durable report and wake are on the real runtime call path in isolated mode. Fixed authority-class bug in `autonomy.mjs` (work class was written into `authority_class`).
- `modules/scanner.mjs` (B-09): read-only command execution, source/evidence/risk/scope/acceptance metadata in `executive.state_events`, dedupe, protected-target rejection, bounded retry with `SCANNER_UNAVAILABLE` finding.
- B-12: real disposable agent invoked `tools["wumi-hive"].hive_exec_status({})`, returned a result, completed a turn with final answer `3`, independently verified 3, deleted session verified 404. Free route `opencode/hy4-flash-free`; no live session or billing changed. See `26-…` v2.0.
- `tests/isolated-loop.test.mjs`: three consecutive cycles through the actual controller — Founder proposal → Chief ack → plan → specialist assignment → deterministic local execution with real evidence rows → Chief review → durable report → `report.ready` → eventbus wake → Founder evaluation → next proposal — plus controller restart with no duplicate reports, and a failure path with bounded attempts and dead-letter signals. Deterministic executor and gateway stub are explicitly labeled; **not** LLM agents.
- Suite **61 tests, 61 PASS** (`evidence/session2-runtime-suite.log`). Live status read-only: `af_ready:false`, no flags, Gate1 NOT_PASSED, `real_cycles_verified:0` (`evidence/session2-runtime-status.json`). Nothing live changed; no commit.

## Real-agent proof outcome and final verification

Three disposable-agent probe runs were completed and preserved. **Genuine complete LLM cycles: 0.** One partial cycle was verified in run 2 (specialist wrote and hashed an artifact with its own `shell` tool; Chief persisted a report via `hive_chief_report`). Run 3 created three correct artifacts but the probe captured only intermediate `tool-calls` messages, so no agent-attributed digest exists and no cycle counts as genuine. Blocker is the probe's turn-capture logic, not orchestration or provider quota. All disposable sessions were deleted (404 verified); no live session was touched.

Final clean-suite run: **65/65 PASS** on `wumi_hive_af_final_20261126` (`evidence/final-suite-20261126.log`). Governance suite 4/4 is included. Live status `af_ready:false`, no flags, Gate1 NOT_PASSED, `real_cycles_verified:0` (`evidence/final-live-status-20261126.json`).

Gate 1 remains **NOT PASSED**. Exact approvals still required: AF3-A (migrations 001–003), AF3-B (supervisor restart + flags), AF3-C (live Founder permissions), AF3-D (real Chief prompt); AF3-I (migration 004) only if finding-driven generation is wanted live. Unattended operation (Gate 2/3) is not requested.

Next milestone: fix the real-agent probe's turn-capture to merge all assistant tool parts until terminal `stop`, then repeat three-cycle proof with per-instruction artifacts; no live activation.

## Final real-agent result

Root causes fixed: turn capture (new `modules/agent-turn.mjs`, 6 regression tests), exact-byte digest verification, agent-ID mapping for wake, and report criteria/evidence attachment after MCP persistence. Full suite 71/71 PASS; live unchanged.

Real-agent proof remains partial: 3–4 consecutive cycles with real specialist execution, verified artifacts and real Chief MCP reports passed; one run produced a real Founder terminal ACCEPT decision; another selected a next task after reports. No single run contains all stages for three complete cycles, so fully complete real LLM cycles = **0**. Founder terminal turns are nondeterministic under the current wake prompt; retries stopped. Gate 1 NOT PASSED. AF3-A/B/C/D (and AF3-I for live findings) still required.

Next milestone: simplify Founder wake to a single deterministic evaluation tool call with a hard terminal-answer contract, then repeat the three-cycle proof and a controlled real-agent restart.

## Final state (2026-11-26)

Supervised autonomous loop is proven in isolation: four consecutive real-agent cycles (`mwwm2zqf`) with real specialist tools, independently verified artifacts, real Chief MCP reports, real Founder terminal `ACCEPT` decisions, and autonomous next-task selection without manual prompts. Restart recovery passed 6/6 deterministic boundary tests and, in authoritative run `mwxmyli6`, A/B/C/D with real agents. Full post-change suite: **92/92 PASS** on fresh clone `wumi_hive_af_final14_20261126` (server version pinned to 2.3.2). Real-agent restart recovery is proven in isolation: authoritative run `mwxmyli6` passed A/B/C/D with four durable Founder decisions linked to real Chief MCP reports; diagnosis fixed the Founder workspace identity contract (`HIVE_TEAM=00-founder`) and made `hive_record_decision` idempotent. Governance unchanged and passing. Live HIVE remains disabled: `af_ready:false`, flags off, zero AF tables, PID 32772, no real sessions prompted, no commit.

Gate 1: proven in isolation, not live. Gate 2 not tested. Gate 3 not authorized. AF3-A/B/C/D (and AF3-I for live findings) remain required. See `28-SUPERVISED-AUTONOMY-ACCEPTANCE.md` v3.0 for the full evidence package.

## Evidence

`docs/af-implementation/evidence/autonomy-completion/`: `checksums.txt`, `autonomy-integration-suite.log` (46/46), `autonomy-baseline-suite.log` (38/38), `autonomy-status-live.json`, `mcp-real-execution.json`, `mcp-probe-run.log`. Session 2: `evidence/session2-suite.log` (54/54), `evidence/session2-status-live.json`, `evidence/session2-checksums.txt`.
