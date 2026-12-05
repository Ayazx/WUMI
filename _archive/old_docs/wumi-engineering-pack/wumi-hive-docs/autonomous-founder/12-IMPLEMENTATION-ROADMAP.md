# 12 — Implementation roadmap (L)

Doc ID: HIVE-AF-012 · v1.0
**Status:** PROPOSED (Phase 0 COMPLETE; no implementation performed by this assignment)
Evidence: directive §14; `phase0-findings.md`; `live-test/RESULTS.md`; docs 02–11.
Traces to: all requirements. All file targets are new/extend as marked; no migration is applied here.

## 1. Reality-adjusted phase map

| Phase | Directive intent | Reality-adjusted scope |
|---|---|---|
| 0 | Discovery + compatibility | **COMPLETE.** Corrected probe paths, OpenAPI 2.2.5, throwaway live test L1–L11, registry aggregates, source inventory. Gate 0 evidence in docs 16/14. |
| 1 | Founder identity and persistence | **Adopt and harden**, not create. Existing :4131 session; register/backfill `hive.agents`; permission ruleset; outbox + stuck-CREATED fix; leader lease; MCP reliability gate; additive migrations; charter hash pin. |
| 2 | Real session communication | Gateway + event bus + communication tools; **walking skeleton** (§3). |
| 3 | Autonomous executive loop | Conductor, briefings, basic Governor, evidence tools, supervised rollout (dry run → approved → bounded live). |
| 4 | Evidence-driven task generation | Scanners with real commands, fingerprint dedup, value gate, `registry.events` promotion, first journey contracts from WUMI-RM-002. |
| 5 | Runtime resilience | Watchdog, progress stall, RECONCILE, concurrency, launchd/Docker/tmux host changes (human-approved), full reporter. |
| 6 | Product-level autonomous management | Full Governor + budgets, journey matrix across surfaces, AI lane gated by eval framework, 72 h soak. |

## 2. Work packages

WP numbers follow the proposal but targets are corrected to this architecture.

| WP | Deliverable | File target | Phase | Dependencies |
|---|---|---|---|---|
| WP1 | Additive migrations 001–006 | `wumi-hive/config/migrations/001_*.sql` … `006_*.sql` (NEW; drafts in `schema/`) | 1 | none |
| WP2 | Lease Manager + orphan detector | `modules/lease.mjs` (NEW) | 1 | WP1 |
| WP3 | Session Gateway (ServerDriver, TmuxDriver fallback) | `modules/gateway.mjs`, `modules/gateway/drivers/*.mjs` (NEW) | 2 | WP1, WP2 |
| WP4 | MCP tool extensions (Founder/Chief + evidence guard) | `mcp/server.mjs` (EXTEND) | 1–3 | WP1 |
| WP5 | Event Bus + outbox worker | `modules/eventbus.mjs` (NEW) | 2 | WP1 |
| WP6 | Conductor + briefing generator | `modules/conductor.mjs` (NEW) | 3 | WP3, WP5 |
| WP7 | Governor (basic → full) | `modules/governor.mjs` (NEW) | 3, 6 | WP1 |
| WP8 | Evidence tooling + Verifier + Merge Queue | `modules/verifier.mjs`, `modules/merge-queue.mjs` (NEW) | 3–4 | WP1, WP4 |
| WP9 | Backlog Engine scanners + fingerprints | `workers/scanner-*.mjs` (NEW) | 4 | WP1, WP8 |
| WP10 | Watchdog + recovery ladder + RECONCILE | `modules/watchdog.mjs` (NEW) | 5 | WP3, WP6 |
| WP11 | Reporter + CLI + control room | `modules/reporter.mjs`, `scripts/hive-ctl.sh`, `scripts/hive-cli.mjs` (NEW) | 3, 5 | WP1, WP5 |
| WP12 | Environment hardening (permissions, mounts, branch protection, credential isolation) | `workspaces/*/.opencode/opencode.json` (EXTEND), repo settings (HUMAN) | 1 → before live | none |
| WP13 | Journey contracts + e2e harness | `hive.journey_stages` seed + repo test ids | 4–6 | WP9 |
| WP14 | Charter hash manifest + Core Memory authoring | `config/charter-hashes.sha256`, `modules/memory.mjs` (NEW, human-reviewed) | 1 | WP1 |

## 3. Walking skeleton milestone (first acceptance gate)

**Definition:** Founder instruction → Chief ack → report → Founder evaluation, idempotent across a supervisor restart.

Numbered steps (all use real components; no simulation):
1. `hive_founder_instruction` (shim) writes `executive.instructions` + `hive.outbox` in one txn (fixes stuck-CREATED).
2. Governor allows (class A), Event Bus NOTIFYs, Gateway claims with fencing token.
3. `ensure(01-chief)` resolves `ses_e1935522fffegHFE3OaFjT0AQj` via `GET /api/session/{id}`; `send()` posts with `msg_*` id, `delivery:'queue'`.
4. Chief calls `hive_get_instruction(id)` + `hive_ack_instruction` → `ACKED`.
5. Chief calls `hive_chief_report` with per-criterion outcomes + evidence ids → `REPORTED` row + `report.ready` signal.
6. Conductor wakes Founder with REPORT_REVIEW briefing; Founder calls `founder_accept_report` and `founder_end_turn`.
7. **Restart test:** kill supervisor between steps 3 and 4, restart; RECONCILE reads `history` for the `msg_*` id, finds it delivered, does **not** resend; ack and report proceed; final state `CLOSED` with exactly one delivered prompt.

**Acceptance evidence:** registry state trace + `raw/requests.jsonl`-style API log + `hive.audit_log` rows + screenshot of `hive status`. Tests: T22, T23, T10. Gate 1 (doc 14) passes only when all three pass.

## 4. Phase detail

### Phase 0 — COMPLETE
Acceptance: every `[U:G0-n]` closed or replaced; driver decision (ServerDriver primary); supervisor-extension decision (ADR 004); 11 L-items verified. Evidence: doc 16, live-test/RESULTS.md. Rollback: none — nothing changed.

### Phase 1 — Adopt and harden
Dependencies: Phase 0. Tasks: WP1, WP2, WP12, WP14, WP4 (communication subset).
Acceptance: :4131 session id and Chief history unchanged; `hive.agents` row backfilled; permission ruleset denies writes; charter hash verifies; one supervisor lease; `wumi-hive` MCP connected gate; no orphan CREATED instructions. Tests: T06, T23, T31, T35. Risks: migration affects live supervisor — additive-only, test in clone first. Rollback: drop new objects, remove flags; existing tick behaviour unchanged.

### Phase 2 — Real session communication / walking skeleton
Dependencies: Phase 1. Tasks: WP3, WP5, WP4 rest.
Acceptance: §3 milestone passes; real prompt visible in Chief session history; report event wakes Founder; redelivery after kill = exactly one delivery. Tests: T22, T23, T10, T11. Risks: Chief mid-turn collision (L6) — Gateway in-flight state. Rollback: `FF_GATEWAY=off`, no session mutation.

### Phase 3 — Autonomous executive loop
Dependencies: Phase 2 + WP12 hardening for Founder/Chief. Tasks: WP6, basic WP7, WP8, minimal WP11.
Rollout in three stages: **dry run** (decisions recorded, not delivered) → **supervised** (human approves each instruction) → **bounded live** objective.
Acceptance: three consecutive Founder instructions evaluated without human prompting; a seeded incomplete report is rejected; a seeded repeat is blocked. Tests: T03, T04, T05, T18, T30. Risks: low-quality decisions, spend — flags + caps. Rollback: `FF_CONDUCTOR=off`; Chief resumes manual operation.

### Phase 4 — Evidence-driven task generation
Dependencies: Phase 3. Tasks: WP9, WP13 (first journey contracts).
Acceptance: scanners produce findings from real repos using the actual commands in doc 08; second run yields no duplicates; seeded ADR-intentional deviation classified INTENTIONAL; reintroduced resolved defect REGRESSED; journey score computed from CI facts. Tests: T07, T26, T27. Risks: noisy scanners — value gate + backlog cap. Rollback: `FF_SCANNERS=off`, freeze findings.

### Phase 5 — Runtime resilience
Dependencies: Phase 3; parallel with Phase 4 from its midpoint. Tasks: WP10, full WP11, scope leases, merge queue, resource governor, host changes.
Acceptance: T01–T21 pass in a clone; cold start after reboot resumes autonomously; stale heartbeat alerts; Docker policy `unless-stopped`; no tmux dependency. Tests: T01–T21, T29, T25. Risks: fault injection damaging real sessions — clone first. Rollback: remove launchd plists, restore Docker policy; sessions untouched.

### Phase 6 — Product-level autonomous management
Dependencies: Phases 4, 5. Tasks: full WP7, WP13 J-set from WUMI-RM-002, capacity mix, stagnation reviews, weekly review.
Acceptance: 72 h soak with no manual prompts; accepted objectives move the journey score; zero authority violations; digest matches registry spot-checks; AI capability tracked under the evaluation-framework gate. Tests: T17, T25, T28. Risks: vanity activity — journey delta gate. Rollback: step autonomy back to supervised.

## 5. Cross-cutting rules

- Every migration is additive and reversible; never edit `registry_schema.sql` behaviour (R4/R15).
- Every new module has a feature flag defaulting off; existing supervisor behaviour stays intact.
- No session is created, prompted, interrupted, compacted or deleted except through the Gateway and the bounded throwaway test already completed.
- No host change is executed without human approval (R10).
- Implementation agents execute from docs 03–11; this document orders the work, not the other way around.
