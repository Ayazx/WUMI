# 28 — Supervised autonomy acceptance and Gate 1 evidence

Doc ID: HIVE-AF-028 · v3.0 · Status: SUPERVISED LOOP PROVEN IN ISOLATION · LIVE NOT VERIFIED (2026-11-26)

## Capability states

| Capability | States reached |
|---|---|
| Founder self-direction, task generation, Chief orchestration, event wake, Governor, recovery, observability, scanner | Designed → Implemented → Unit-tested → Isolated integration-tested → Integrated into supervisor call path |
| Four-cycle autonomous loop | Isolated end-to-end tested → **Real disposable-agent tested** (run `mwwm2zqf`) |
| Restart recovery | Isolated deterministic tested (6 tests) · real-agent restart **A/B/C/D PASS** (`mwxmyli6`) |
| Live HIVE runtime | Designed + prepared · **not enabled, not runtime-verified** |
| Authorized for live operation | **NO** |

## A. Four-cycle real-agent proof

Evidence: `docs/af-implementation/evidence/real-agent-loop-proof-mwwm2zqf.json` and `evidence/real-agent-loop-decisionfix.log`. Verified from underlying `executive.state_events`, `hive.decisions`, `executive.reports`, `hive.signals` and session transcripts — not from summary text alone.

- **Complete cycles: 4/4.**
- Tasks: `CAND-AGENT-LOOP-mwwm2zqf-1..4` — distinct, autonomously selected from the review queue; no task injected between cycles.
- Specialist: 4 terminal LLM turns (`finish:'stop'`) in one disposable session, using real `write`/`shell` tools; 4 unique artifacts under `state/af-real-agent-loop-mwwm2zqf/06-ai/`, each content and exact-byte SHA-256 independently recomputed and matched.
- Chief: 4 durable reports via the real `hive_chief_report` MCP tool (`hive-01-chief`), with report IDs in the proof file; verified criteria/evidence attached by the runtime after persistence.
- Events: 4 `report.ready` signals consumed by `af-supervisor`, with durable `wake.stages` rows (EVENT_RECEIVED → PROMPT_ACCEPTED).
- Founder: 4 terminal LLM turns in disposable session `ses_deb7a07beffe70MhH2X2lJqo6O`, each persisting `ACCEPT` via `hive_record_decision` with scope `report:<report_id>`; decisions carry turn IDs and prompt IDs.
- Continuation: each Founder evaluation ran before the next controller tick; the next task was selected by the runtime only after that decision. Cycle 4 selected task 4 after cycle 3's decision.
- Cleanup: all three disposable sessions deleted, DELETE 204 / GET 404 verified. No real Founder or Chief session was prompted.

## B. Restart recovery (separate, deterministic)

`tests/restart-boundaries.test.mjs` on fresh clone `wumi_hive_af_restart2_20261126`: **6/6 PASS** (`evidence/restart-boundaries-wakefailure.log`), including wake-delivery failure during startup reconciliation. Real-agent recovery probe `evidence/real-agent-restart-mwx6xy8b.json`: partial — artifact reuse and no-duplicate-proposal pass; post-restart Founder wake/decision at boundaries B/C fails. See `30-LIVE-ACTIVATION-REVIEW.md` §7.

| Boundary | Result |
|---|---|
| Artifact created, before Chief report | Resume without duplicate or lost report |
| Report persisted, before `report.ready` | One durable handler outcome, one wake |
| `report.ready` emitted, before Founder decision | One decision after restart, no duplicates |
| Founder decision persisted, before next dispatch | No duplicate proposal |
| Duplicate `report.ready` events | Exactly one Founder wake |

The injected gateway stub does not write `hive.outbox`; wake stages are the durable observable. These are deterministic recovery tests — **real-agent restart recovery is not claimed**.

## C. Regression and governance

Fresh clone `wumi_hive_af_final14_20261126` restored from the verified backup with migrations 001–004 (001 checksum `dd6f291e50aa…`, matches AF3-A package). `node --test --test-concurrency=1 tests/*.test.mjs`: **92 tests, 92 PASS, 0 FAIL** (`evidence/final-suite-frozen.log`), including 9 wake-lifecycle/governance/decision-ordering regressions. Includes turn reconstruction (6), Founder decision contract (3), restart boundaries (6), governance/approval (self-approval, binding, expiry, deny-by-default), scanner, taskgen, recovery, deterministic multi-cycle runtime, and supervisor target exclusion. Governance model unchanged; timeouts, missing evidence, malformed reports and ambiguous turns cannot become acceptance.

## D. Gate status

- **Gate 0: PASS** — architecture and isolated baseline.
- **Gate 1 (supervised real loop): PROVEN IN ISOLATION, NOT LIVE.** All four real-agent cycles passed on disposable sessions against an isolated clone. Live runtime has no AF migrations, no flags, no real sessions used.
- **Gate 2 (unattended readiness): NOT TESTED.** Host liveness design only.
- **Gate 3 (full autonomy): NOT STARTED / NOT AUTHORIZED.**

Live read-only status: `af_ready:false`, all ten flags false, `real_cycles_verified:0`, zero live AF tables, product DB `:64322` untouched, supervisor PID 32772 unchanged (`evidence/final-live-status-latest.json`).

Approvals required before any live activation: **AF3-A** (migrations 001–003), **AF3-B** (supervisor restart + flags), **AF3-C** (live Founder permissions), **AF3-D** (real Chief prompt); **AF3-I** (migration 004) only if finding-driven generation is required live. Unattended execution remains separate (AF3-F/G/H).

Next milestone: fix post-restart wake re-delivery so a persisted `wake:<report_id>` key resumes Founder evaluation without duplicating reports, then rerun the four recovery boundaries. Live activation review package is at `30-LIVE-ACTIVATION-REVIEW.md`; it is not an approval.
