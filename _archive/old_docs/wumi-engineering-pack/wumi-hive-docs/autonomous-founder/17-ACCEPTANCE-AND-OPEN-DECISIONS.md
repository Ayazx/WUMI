# 17 — Acceptance, limitations and open decisions (P, Q)

Doc ID: HIVE-AF-017 · v1.0
**Status:** PROPOSED (answers grounded in verified evidence)
Evidence: directive §17; docs 02–16; `live-test/RESULTS.md`; doc 14 gates.
Traces to: all 14 acceptance questions; directive §16/§17.

## 1. The 14 acceptance questions answered

| # | Question | Answer | Document / evidence |
|---|---|---|---|
| 1 | How does HIVE-00 exist as a persistent OpenCode session? | It **already exists**: session `ses_e125f68d0ffe87djV0Men74Pth` on :4131, tmux `WUMI-HIVE:2.0`, registered in `hive.sessions`. Phase 1 adopts and hardens it; never recreated. | doc 03 §1–2; [VERIFIED-CODE: state/00-founder.tsv] |
| 2 | How does it remain addressable after restarts? | Session id is persisted in registry/state files; `ensure()` verifies with `GET /api/session/{id}`; RECONCILE on every start/lease change; compaction preferred over rollover. | doc 05 §5.2, doc 06 §6.3; [VERIFIED-SPEC: session.get] |
| 3 | How does it send a real prompt to the existing `hive-01-chief`? | `hive_founder_instruction` shim writes `executive.instructions` + `hive.outbox` in one txn; the Gateway posts `POST /api/session/{id}/prompt` with `msg_*` id and `delivery:'queue'` to `ses_e1935522fffegHFE3OaFjT0AQj`. Real prompt, non-blocking. | doc 05 §3.3/§6; [VERIFIED-CODE: mcp/server.mjs:600-622] [VERIFIED-LIVE: L2] |
| 4 | How does the Chief respond? | `hive_chief_report` writes `executive.reports` + sets instruction `REPORTED`; structured per-criterion + evidence ids; a signal wakes the Founder (new). | doc 04 §3; [VERIFIED-CODE: mcp/server.mjs:624-637] |
| 5 | How does the Founder know when a response is complete? | Completion = report row + verifier pass + idle + `error == null` + `finish != 'error'`. Idle alone is insufficient — live quota failures look completed. | doc 05 §7; [VERIFIED-LIVE: L5] |
| 6 | How does it autonomously decide what to do next? | Deterministic briefing + tool-call decisions + end-turn protocol; wake coalescing, state-hash skip, budgets; event-driven not timer-driven. | doc 03 §5–6; doc 06 §4–5 |
| 7 | How does it discover new work without human prompting? | Deterministic scanners using the **actual** repo commands → findings → fingerprint dedup → value gate → `registry.events` → `registry.tasks`; LLM sweeps only via the Chief. | doc 08; [VERIFIED-CODE: both CI workflows] |
| 8 | How does it prevent duplicate work and infinite loops? | Permanent fingerprints; outbox + `msg_*` idempotency [VERIFIED-LIVE: L10]; one in-flight per lane; rework cap 2; state-delta rule; loop guards; scope leases. | docs 07 §5–7, 09 §5, 10 rows 3/7/18 |
| 9 | How does it preserve executive memory and organisational state? | Postgres operational truth, git versioned knowledge hash-pinned, Core Memory regenerated, epochs, append-only/supersession integrity rules. | doc 07; [VERIFIED-DB: schema + aggregates] |
| 10 | How does it recover from process, session and machine failures? | Leader lease + fencing, outbox/RECONCILE, recovery ladder, circuit breaker, caretaker mode, launchd + Docker policy + power assertion (proposed). | docs 06, 10; [VERIFIED-LIVE: L7, L9, L11] |
| 11 | How does it ensure the Chief delegates to the right specialists? | Chief-only `hive_task_create` with reviewer-integrity guards; plan declares scopes; Governor enforces author ≠ verifier and scope leases; scorecards. | doc 04 §4; [VERIFIED-CODE: mcp/server.mjs:426-451,488-511] |
| 12 | How does it measure actual Wumi product progress? | Journey readiness from `WUMI-RM-002` slices, computed from CI facts and review records; activity without product delta is explicitly not progress. | doc 08 §5; doc 11 §5; [VERIFIED-CODE: WUMI-RM-002] |
| 13 | How does it operate without constant human supervision? | Class A/B autonomy via tools; class C escalations only; one-page digest; silent when nothing changed. | docs 09, 11; [VERIFIED-CODE: GOVERNANCE.md] |
| 14 | What specifically must be implemented? | WP1–WP14 (doc 12), migrations 001–006 (doc 07/schema), Gateway/Governor/Conductor/Event Bus/Lease/Backlog/Reporter modules (doc 02), MCP extensions (docs 03–04), host changes (doc 06 §8) — all behind feature flags, Phase 0 complete. | doc 12 §2; docs 02–11 file-level targets |

## 2. Known limitations

1. **Model/quota risk.** A live `provider.quota` error was observed on the throwaway session's free-tier model [VERIFIED-LIVE: L5]. Team models include `hy4-flash-free` and `beam-free`; without a model decision (D-04), autonomy can stall on quota. Circuit breaker and caretaker mode contain but do not remove this.
2. **No Chief wake today.** `hive_chief_report` writes a row but nothing prompts the Founder [VERIFIED-CODE: grep]. The design adds the signal; it must be built before the loop closes (T22).
3. **Permission enforcement gap.** No `permission` ruleset exists; the Founder is not read-only today [VERIFIED-CODE: opencode.json]. Live autonomy must wait for WP12.
4. **TUI/permission/provider real-session behaviour unverified** — T-G1..T-G4 need human authorisation (doc 14 §6).
5. **Journey contracts incomplete.** Readiness scoring is only as meaningful as `hive.journey_stages` + executable `e2e_ref`s; partial until WP13. AI clinical work is gated by the evaluation framework per WUMI-RM-002 Phase 5.
6. **Chief is a deliberate delegation bottleneck**; parallel delegation mitigates, does not remove.
7. **Single host** is a single point of failure: restart recovery is covered, hardware loss is not.
8. **SSE is advisory**; correctness depends on reconcile polls and message history, which cost extra API calls.
9. **Config drift**: Chief model differs between `teams.json` (`beam-free`) and `state/sessions.tsv` (`hy4-flash-free`); must be reconciled in Phase 1.
10. **Host changes are proposed, not executed**: launchd, Docker policy, power assertion, filesystem ACLs — until applied, tmux remains a single point and machine sleep can stall the system.
11. **No cost ceiling exists today**; the Governor's caps need human ratification before live operation.
12. **This is architecture only** — no implementation, migration, session prompt (beyond the authorised throwaway), host change or repo modification was performed.

## 3. Open decisions requiring the human founder

Each has options and a recommendation. "Who" is the human founder unless stated.

| ID | Decision | Options | Recommendation | Who |
|---|---|---|---|---|
| D-01 | Adopt vs recreate HIVE-00 | (a) adopt existing :4131 session; (b) create new | **(a)** — preserves identity/history, requirement 2 | Human founder |
| D-02 | Repository location for the finished docs | (a) `wumi-hive/docs/autonomous-founder/` if clean and absent; (b) leave in `architecture-run/docs/` | **(a)** if final checks pass, else (b); no commit | Human founder (final copy conditions §12) |
| D-03 | A–D overlay formally added to GOVERNANCE.md | (a) appendix; (b) leave as architecture-only overlay | **(a)**, with five human-owned rows untouched | Human founder |
| D-04 | Model routing for Founder/Chief/specialists | (a) keep free models + circuit breaker; (b) upgrade paid tier for Founder/Chief; (c) per-task routing | **(b)** for Founder and Chief, (c) for specialists; quota evidence L5 | Human founder |
| D-05 | Spend caps and rate/budget defaults | (a) adopt doc 09 §5 defaults; (b) set higher/lower | **(a)** as starting caps; revisit after first week's digest | Human founder |
| D-06 | Capacity mix 50/20/20/10 and numeric thresholds | (a) accept proposed; (b) replace with WUMI-RM-002-derived priorities | **(b)** — real roadmap phases should drive lanes; mix is PROPOSED | Human founder |
| D-07 | Journey set and weights | (a) WUMI-RM-002 phases 0–6 as journeys; (b) proposal J1–J8 | **(a)**; J1–J8 [SUPERSEDED] | Human founder + product owner |
| D-08 | GOVERNANCE.md amendment for internal AI execution | (a) add class A/B row; (b) no amendment, architecture-only | **(a)** to give the overlay governing force | Human founder |
| D-09 | Notifier channel | (a) macOS desktop notification; (b) email; (c) chat webhook | **(a)** first, (c) for critical | Human founder |
| D-10 | Backup policy / RPO for registry | (a) nightly dump + 24 h RPO; (b) WAL archiving + 15 min RPO | **(b)** given autonomous writes | Human founder |
| D-11 | Provider-failure gate T-G3 on a real team session | (a) authorise; (b) defer and rely on L5 | **(a)** before Phase 3 live | Human founder |
| D-12 | e2e CI gate activation (G-76) and schema-token secret | (a) activate with PAT; (b) leave inactive | **(a)** — journey scoring needs CI facts | Human founder |
| D-13 | Registry restart policy + launchd agents | (a) apply host changes; (b) keep tmux-only | **(a)** before unattended operation | Human founder |
| D-14 | Who may approve class C besides the human | (a) human only; (b) named delegate | **(a)** default | Human founder |
| D-15 | `hive-11-ai` / clinical-informatics role | (a) no new role; (b) add | **(a)** — 06-ai and 07-clinical exist; R3 | Human founder  [SUPERSEDED] |
| D-16 | PIPL/G-85 and related G-* clinical decisions | (a) resolve before clinical work; (b) defer | **(a)** — blocks class C clinical lane | Human founder + clinician advisor |

## 4. Final assessment

**Can this architecture be implemented on the existing Wumi HIVE infrastructure? YES WITH MODIFICATIONS.**

Justification from verified evidence: the two hard prerequisites are satisfied. First, HIVE-00 already exists as a persistent session on :4131 [VERIFIED-CODE], and a real Founder-to-Chief path exists, has been used (3 instructions, 7 Chief reports [VERIFIED-DB]) and uses the documented `/api/session/{id}/prompt` mechanism [VERIFIED-CODE]. Second, the installed 2.2.5 API provides every primitive the design needs: non-blocking prompting, interrupt, message history, blocking wait, SSE and version info [VERIFIED-SPEC] [VERIFIED-LIVE: L1–L11]; prompt ids are deduplicated [VERIFIED-LIVE: L10], which makes exactly-once delivery achievable without a new broker. The registry already supplies an event-sourced work projection, cycles and a stable state machine [VERIFIED-DB], so no second database or framework is needed (requirement 9).

The "with modifications" is material and must not be read as "already works": the Chief-to-Founder wake does not exist; the Founder is not read-only; the supervisor has no session awareness or leader lease; the MCP server leaves `CREATED` rows on failure; MCP reliability is uneven across unrelated servers; provider quota failures masquerade as completed turns; and liveness depends on tmux with a `no`-restart container. All of these have concrete, file-level remedies in docs 03–12 and are gated by tests in doc 14. Host changes (launchd, Docker policy, power assertion, filesystem ACLs) and the spend cap require human approval and are **not** performed here. Until Gate 1 and Gate 2 pass, the honest statement is: *implementable on this installation, not yet implemented, and not safe to leave unattended*.

Assessment recorded: **YES WITH MODIFICATIONS**.
