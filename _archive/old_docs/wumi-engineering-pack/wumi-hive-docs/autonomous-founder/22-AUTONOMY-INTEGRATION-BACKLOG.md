# 22 — Persistent HIVE completion backlog

Doc ID: HIVE-AF-022 · v1.0 · Status: LIVE BACKLOG · Owner: Founder (as executor in this session) · Updated 2026-11-25

Rule: after each completed task, the next safe task is selected from this file. Approval-blocked items stay visible but never block unrelated safe work. No item here authorizes a protected operation.

## A. Completed this session (safe, isolated)

| ID | Task | Evidence | State |
|---|---|---|---|
| B-01 | Rebaseline live environment; produce six-state matrix | `21-AUTONOMY-COMPLETION-BASELINE.md` | DONE |
| B-02 | Implement durable Founder self-direction + report evaluation | `modules/autonomy.mjs`, `23-FOUNDER-SELF-DIRECTION-REPORT.md` | DONE (isolated) |
| B-03 | Wire taskgen review queue into self-direction; expose approval/risk fields | `modules/taskgen.mjs`, `24-TASKGEN-INTEGRATION-REPORT.md` | DONE (isolated) |
| B-04 | Add taskgen/self-direction/recovery to AF controller with fail-closed flags | `modules/af-controller.mjs`, integration test | DONE (isolated) |
| B-05 | Upgrade observability with per-field source/timestamp/verification | `modules/observability.mjs`, `scripts/hive-status.mjs` | DONE (live read-only) |
| B-06 | Real-agent MCP execution probe with named tool capture + independent verification | `tests/mcp-execution-probe.mjs`, `26-MCP-REAL-EXECUTION-REPORT.md` | DONE (result NEGATIVE: provider quota) |
| B-07 | Bounded retry / dead-letter recovery | `modules/autonomy.mjs:recoverDueWork`, `27-RECOVERY-AND-PERSISTENCE-REPORT.md` | DONE (isolated) |
| B-08 | Regression suite 38 → 46 tests | `evidence/autonomy-completion/autonomy-integration-suite.log` | DONE: 46/46 PASS |

## B. Next safe tasks (no approval needed; isolated only)

| ID | Task | Depends on | Acceptance |
|---|---|---|---|
| B-09 | Add scanner adapter that emits deterministic findings from real repo checks into `ingestFindings` (no writes to product repos) | 004 on clone | Findings land in review queue with evidence path; dedupe holds on replay; test added |
| B-10 | Extend `recoverDueWork` with a real gateway retry path that re-sends using a NEW idempotency key and records attempt lineage | B-07 | Retry produces exactly one live prompt on disposable session; quota never retried; test added |
| B-11 | Demonstrate isolated three-cycle chain (report → wake → founder decision → next instruction → second report) with a fake gateway, capturing a single trace file | B-02,B-03,B-04 | Three consecutive cycles in one trace; no manual prompt between cycles; explicitly labeled ISOLATED |
| B-12 | Re-run MCP probe after provider credit restoration; capture named `session.tool.called/success` payloads | external credit | states.executed_named = true and states.verified = true with independent value match |
| B-13 | Add a permission self-check to the supervisor `--once` path so the Founder ruleset cannot be silently absent when AF flags are enabled | AF3-C (design only until approved) | Test proves fail-closed when ruleset missing |

## C. Approval-blocked (do not execute)

| ID | Task | Approval | Target | Package |
|---|---|---|---|---|
| B-14 | Apply migrations 001–003 to real registry | **AF3-A** | `wumi-hive-registry` :64330 DB `postgres` | `14A-REGISTRY-ACTIVATION-APPROVAL.md` |
| B-15 | Restart supervisor with AF flags in dependency order | **AF3-B** | tmux `WUMI-HIVE:supervisor`, PID 32772 | `16-SUPERVISOR-ACTIVATION-PACKAGE.md` |
| B-16 | Apply Founder permission ruleset to live workspace | **AF3-C** | `workspaces/00-founder/.opencode/opencode.json` | `17-FOUNDER-PERMISSION-ACTIVATION-PACKAGE.md` |
| B-17 | Prompt real Chief with harmless synthetic instruction | **AF3-D** | Chief session `ses_e1935522fffegHFE3OaFjT0AQj` | `18-REAL-CHIEF-EXECUTION-PACKAGE.md` |
| B-18 | Apply migration 004 to real registry (self-direction needs it for findings; module degrades without it) | **new AF3-I** (proposed) | same registry | `config/migrations/004_findings_review_queue.sql` |
| B-19 | Host liveness (launchd / caffeinate / container restart policy) | **AF3-F** | host config | `08-HOST-LIVENESS-DESIGN.md` |
| B-20 | Unattended operation | **AF3-G** | whole system | not requested |
| B-21 | Production activation | **AF3-H** | production | not requested |

## C2. Session 2 additions

| ID | Task | State |
|---|---|---|
| B-22 | Durable approval boundary (action/target/database binding, expiry, no self-approval), enforced by Governor | DONE (isolated) |
| B-23 | Chief orchestration: receipt, validation, bounded decomposition, specialist envelopes, evidence review, durable report | DONE (isolated) |
| B-24 | Task quality gate + finding state history + full task envelopes | DONE (isolated) |
| B-25 | Per-signal event outcomes + granular wake stages | DONE (isolated) |
| B-26 | Readiness/gate/approval/dead-letter observability and no-write supervisor dry-run with product-DB exclusion | DONE (live read-only) |
| B-27 | Full suite 46 → 54 tests | DONE: 54/54 PASS |

Next safe tasks after B-27: B-09 (scanner adapter), B-10 (real retry via new idempotency key), B-11 (isolated three-cycle chain trace), B-12 (named MCP success after credits), B-13 (permission fail-closed when ruleset missing). None require live approval. B-14…B-21 remain blocked.

## C3. Runtime-integration additions

| ID | Task | State |
|---|---|---|
| B-28 | Chief orchestration wired into supervisor/controller call path behind fail-closed flag | DONE (isolated) |
| B-29 | Scanner adapter B-09 (read-only, source/evidence, dedupe, state metadata, bounded retry) | DONE (isolated) |
| B-30 | Named MCP tool proof B-12 on disposable session, free route, independently verified | DONE (disposable agent only) |
| B-31 | Three consecutive isolated cycles through real runtime path; restart recovery; dead-letter failure path | DONE (deterministic executor, not LLM) |
| B-32 | Full suite 54 → 61 tests | DONE: 61/61 PASS |

Next safe tasks: B-10 (real gateway retry with new idempotency key), B-13 (permission fail-closed when ruleset missing), repeat B-12 on real Founder/Chief **only after AF3-C/D**, and convert the deterministic executor in B-31 to real agent sessions after approvals and provider setup.

## C4. Final verification additions

| ID | Task | State |
|---|---|---|
| B-33 | Three disposable-agent probe runs with cycle-by-cycle evidence | DONE: 0 genuine complete cycles; blocker = probe turn-capture (see 28) |
| B-34 | Clean clone restore + checksum verification + full suite | DONE: 65/65 PASS |
| B-35 | Integrated governance suite on separate clone | DONE: 4/4 PASS |
| B-36 | Live read-only status + product/registry separation | DONE: af_ready:false, flags off, PID 32772 unchanged |

Next engineering milestone (B-37): fix `tests/real-agent-loop.probe.mjs` turn capture to merge all assistant tool parts until terminal `stop`, then repeat the three-cycle proof with per-instruction artifacts. Do not count intermediate `tool-calls` messages as completed turns; do not retry exhausted providers.

## C5. Turn-capture completion

| ID | Task | State |
|---|---|---|
| B-37 | `modules/agent-turn.mjs` reconstructs complete turns from real message payloads; 6 regression tests | DONE: 6/6 PASS |
| B-38 | Full suite rerun with turn-capture tests | DONE: 71/71 PASS on `wumi_hive_af_final2_20261126` |
| B-39 | Real-agent probe using reconstructed turns | RUNNING after guard fix (isolated clone only) |

Next after B-39: evaluate genuine cycle count; fix any remaining handoff defect; do not repeat exhausted-provider failures.

## D. Blocked-but-independent rule

B-14…B-21 remain pending. B-09…B-13 are safe to continue without them. Deliberately **not** done in this session: no live migration, no supervisor restart, no live permission change, no real-session prompt, no host change, no commit/branch, no product-code or website modification, no Desktop `Wumi` writes, no secret exposure.
