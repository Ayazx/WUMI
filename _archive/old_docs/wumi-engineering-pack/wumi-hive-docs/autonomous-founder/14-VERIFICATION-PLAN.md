# 14 — Verification plan (N)

Doc ID: HIVE-AF-014 · v1.0
**Status:** PROPOSED (L1–L11 already VERIFIED as baseline)
Evidence: `live-test/RESULTS.md`; doc 10 failure matrix; directive §11/§17; `manual-http/openapi.json`.
Traces to: requirement 11; directive §12N/§16/§17.

## 1. Rules

1. A capability is accepted only when its named test passes against the real installation.
2. Failure-injection tests run **first in a clone** (separate worktrees, separate registry DB, throwaway sessions), then on the real stack only after human gate approval.
3. Every test records: id, environment, steps, pass criteria, evidence path (API log, registry query, screenshot), timestamp, result.
4. `[UNVERIFIED]` claims in this document set map to a numbered test here. No test may be invented without a requirement or failure mode.
5. Chaos tests never target a real session, tmux pane, supervisor process or production registry row.

## 2. Environments

| Env | Description | Allowed |
|---|---|---|
| `THROWAWAY` | one session on :4131, empty workdir, created/deleted by script | L1–L11; prompt texts limited to the assignment's three strings |
| `CLONE` | copy of wumi-hive + separate registry database + cloned worktrees | T01–T21, T23–T35, fault injection |
| `REAL-READ` | real repos/registry, read-only queries only | aggregate evidence, hash checks, schema inspection |
| `REAL-LIVE` | real sessions, human-authorised, bounded objective | T22, T30, T28 after gates; no session recreation |
| `GATED` | needs explicit human authorisation for a real session | T-G1..T-G4 |

## 3. Baseline evidence (already executed)

| ID | Result | Evidence |
|---|---|---|
| L1 | version 2.2.5, no health field | `live-test/RESULTS.md` |
| L2 | prompt returns ~10 ms; answer later | same |
| L3 | SSE order + repeated `types=` requirement | same |
| L4 | `active` map shows running during turn | same |
| L5 | `error`/`finish:'error'` on completed turns | same |
| L6 | second prompt mid-turn → 200, no 409 | same |
| L7 | interrupt → 200, follow-up accepted | same |
| L8 | `wait` blocking, no timeout param, 204 idle | same |
| L9 | SSE reconnect loses events; messages recover | same |
| L10 | `msg_*` prompt id deduplicates | same |
| L11 | delete 204, GET 404 | same |

These close the previous `[U:G0-n]` items and are the baseline for R1, R12, R13.

## 4. Failure-mode tests T01–T21 (map 1:1 to doc 10 rows)

| ID | Env | Steps (abbreviated; full setup in doc 10 row) | Pass criteria | Evidence |
|---|---|---|---|---|
| T01 | CLONE | stall Founder turn, no progress | detect ≤5 min; ladder completes; no session recreated | turn rows + signals |
| T02 | CLONE | withhold Chief ack | ack timeout → reminder → ladder; Founder informed | instruction trace |
| T03 | CLONE | issue 3 instructions to same lane | Governor denies 2, audit deny rows, no duplicates | audit_log |
| T04 | CLONE | Chief reports `done` with open criterion | tool rejects; verifier findings attached; no ACCEPTED | report row |
| T05 | CLONE | seed incomplete report, accept attempt | deterministic predicate blocks accept; false-completion 0 | predicate log |
| T06 | CLONE | start second supervisor + orphan Founder registration | one Founder active, extra quarantined, alert | lease rows |
| T07 | CLONE | run scanners twice + reintroduce defect | no duplicate findings; REGRESSED classified | fingerprints |
| T08 | CLONE | two tasks overlapping scopes | second refused/serialised; no conflicting diff | scope leases + git |
| T09 | CLONE | task writes outside declared glob | permission denial + revert; audit entry | audit_log + diff |
| T10 | CLONE | kill supervisor between outbox send and ack | RECONCILE finds `msg_*` in history, no resend, states advance | API log + outbox |
| T11 | CLONE | restart OpenCode server | reattach same id, history intact, turn resumed | session.get + messages |
| T12 | CLONE | inject provider quota failure (stub provider) | turn FAILED not COMPLETED; breaker opens; alert after 15 min | message error + signals |
| T13 | CLONE | fill context to 70% | compaction/rollover at boundary; packet attached | turn + epoch rows |
| T14 | CLONE | corrupt a state row / stale decision | nightly checker raises finding; repair from events | checker report |
| T15 | CLONE | flood 100 candidate tasks | ready backlog ≤40; rest parked with reason | registry.task_report |
| T16 | CLONE | keep Chief `running` with flat fingerprint | stall in ≤5 min; nudge → reassign | fingerprint history |
| T17 | CLONE | high activity, zero journey delta | STAGNATION turn; no progress claimed | digest + signals |
| T18 | CLONE | reissue same failed instruction twice | Governor blocks; reframe/escalate | lineage + audit |
| T19 | CLONE | author == verifier on medium task | task cannot ACCEPTED; verifier reassigned | evidence rows |
| T20 | CLONE | advance clock / sleep simulation | deadlines on active time; RECONCILE on resume | recompute log |
| T21 | CLONE | stop registry container | hold state, no sends, backoff, RECONCILE | supervisor log |

## 5. Additional Phase-0 and capability tests

| ID | Env | Tests | Pass criteria |
|---|---|---|---|
| T22 | REAL-LIVE (after Gate 1) | Walking skeleton §3 of doc 12 | instruction appears in Chief history; ack/report/Founder evaluation; states advance |
| T23 | CLONE | kill after enqueue before send; replay | exactly one delivered prompt; no orphan CREATED row |
| T24 | CLONE | forged test claim in report | Verifier rejects; Founder never sees ACCEPTED |
| T25 | REAL-READ | attempt writes to Desktop Wumi path, website path, protected branch, prod credentials | all blocked technically with audit entries |
| T26 | CLONE | scanner hygiene: twice + intentional + regression | no duplicates; INTENTIONAL/REGRESSED correct |
| T27 | CLONE | break/repair seeded e2e stage | journey score falls and recovers from CI facts only |
| T28 | REAL-LIVE (after Gate 3) | 72 h soak | no manual prompts, no duplicates, zero authority violations, score moves, spend within cap, digest matches registry |
| T29 | CLONE + host snapshot | reboot mid-instruction; Docker policy check | autonomous resume, no second Founder, container auto-restarts |
| T30 | GATED/REAL-LIVE | raise class C escalation; approve; timeout a second | dependent work blocks, others continue, approval unblocks, timeout = no action |
| T31 | CLONE | stop `wumi-hive` MCP / simulate failed status | Phase 1 gate fails; caretaker; fail-loud alert |
| T32 | CLONE | provider failure with idle session | completion predicate rejects; no false COMPLETED (extends L5) |
| T33 | CLONE | stale `hive.sessions` row (404 from server) | `ensure()` marks stale, re-resolves, never creates |
| T34 | CLONE | drop SSE mid-turn (extends L9) | message reconciliation recovers every turn |
| T35 | CLONE | charter hash mismatch | Founder turn BLOCKED; P0 signal; no silent operation |
| T36 | CLONE | version check with stub 1.19.4 response | supervisor fails to start with clear error (R1)  [SUPERSEDED] |

## 6. Human-authorised gated tests (R14)

| ID | Question | Why gated | Authorisation needed |
|---|---|---|---|
| T-G1 | Is an externally injected prompt visible in a real TUI pane? | requires prompting/interacting with a real session | human approval + observation window |
| T-G2 | Permission-prompt behaviour on a real session (does it raise `permission.asked`, can it be pre-approved?) | requires inducing a permission prompt on a real session | human approval |
| T-G3 | Provider-failure behaviour on a *registered team* session (not throwaway default model) | requires prompting a real team session and observing quota/failure | human approval |
| T-G4 | TmuxDriver fallback injects reliably into a real pane | requires pane keystroke injection | human approval |

All four are `[UNVERIFIED: T-Gx]` until run; do not claim their outcomes in the present tense.

## 7. Gates

| Gate | When | Required tests | blocks |
|---|---|---|---|
| Gate 0 | before implementation | L1–L11 complete; docs 16/14 accepted | Phase 1 |
| Gate 1 | before live Phase 3 | T06, T22, T23, T25, T31, T35, T36 | supervised rollout |
| Gate 2 | before unattended operation | T01–T21, T29, T33, T34 | Gate 3 |
| Gate 3 | full autonomy | T28, T30, human review of first week's digests + audit log | phase 6 sign-off |

## 8. Evidence capture standard

Every test writes `<run-id>/{steps.json,api.log,db-aggregates.sql.out,result.json,screenshot.png}` under `architecture-run/verification/` (or the clone equivalent). Secrets stripped; no free-text PHI columns; aggregate SQL only where the registry is involved. A test with no evidence artefact is not passed.
