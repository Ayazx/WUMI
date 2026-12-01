# 00 — Index and reading guide

Doc ID: HIVE-AF-000 · v1.0
**Status:** PROPOSED (documentation set; nothing implemented)
Generated: 2026-11-19 · Output root: `architecture-run/docs/autonomous-founder/`
Changelog: v1.0 — first complete set after Phase 0 discovery and the bounded throwaway live test.

## 1. Document catalogue and reading order

| Order | File | Doc ID | Part | Status |
|---|---|---|---|---|
| 1 | `16-GROUND-TRUTH-AND-RECONCILIATION.md` | HIVE-AF-016 | Truth baseline, R1–R15 | evidence-backed |
| 2 | `05-SESSION-COMMUNICATION.md` | HIVE-AF-005 | E — interfaces, states, Gateway, outbox | interfaces VERIFIED |
| 3 | `07-MEMORY-STATE.md` | HIVE-AF-007 | G — memory, state machines, migrations | existing VERIFIED, new PROPOSED |
| 4 | `06-SUPERVISOR-RUNTIME.md` | HIVE-AF-006 | F — process, lease, events, recovery | existing VERIFIED, new PROPOSED |
| 5 | `02-SYSTEM-ARCHITECTURE.md` | HIVE-AF-002 | B — components, flows, boundaries | PROPOSED |
| 6 | `03-FOUNDER-SPEC.md` | HIVE-AF-003 | C — Founder role, tools, turns, prompt | current VERIFIED, target PROPOSED |
| 7 | `04-CHIEF-SPEC.md` | HIVE-AF-004 | D — Chief contract, reports, delegation | current VERIFIED, target PROPOSED |
| 8 | `08-TASK-GENERATION.md` | HIVE-AF-008 | H — scanners, findings, promotion | commands VERIFIED |
| 9 | `09-GOVERNANCE-AUTHORITY.md` | HIVE-AF-009 | I — decision rights, Governor, audit | governance VERIFIED |
| 10 | `10-FAILURE-RECOVERY.md` | HIVE-AF-010 | J — 28 failure modes | PROPOSED |
| 11 | `11-OBSERVABILITY.md` | HIVE-AF-011 | K — status, digest, metrics, alerts | existing VERIFIED |
| 12 | `12-IMPLEMENTATION-ROADMAP.md` | HIVE-AF-012 | L — phases, WPs, walking skeleton | Phase 0 COMPLETE |
| 13 | `13-ADRS.md` | HIVE-AF-013 | M — 24 decisions | accepted (design) |
| 14 | `14-VERIFICATION-PLAN.md` | HIVE-AF-014 | N — tests, gates | L1–L11 VERIFIED |
| 15 | `15-DIAGRAMS.md` | HIVE-AF-015 | O — 10 Mermaid diagrams | PROPOSED |
| 16 | `17-ACCEPTANCE-AND-OPEN-DECISIONS.md` | HIVE-AF-017 | P, Q — 14 answers, decisions, verdict | YES WITH MODIFICATIONS |
| 17 | `01-EXECUTIVE-ARCHITECTURE.md` | HIVE-AF-001 | A — system on one page | PROPOSED (written last) |
| 18 | `00-INDEX.md` | HIVE-AF-000 | reading guide | this file |

Proposed DDL: `schema/001_signals_outbox.sql`, `002_agents_turns_evidence.sql`, `003_executive_extend.sql`, `004_governance_tables.sql`, `005_findings_journeys.sql`, `006_rollup_views.sql` — each headed `-- PROPOSED, NOT APPLIED`.

## 2. Tag legend

| Tag | Meaning |
|---|---|
| `[VERIFIED-CODE: path:line]` | read directly from repository source |
| `[VERIFIED-DB: query or object]` | observed via read-only aggregate/schema query |
| `[VERIFIED-SPEC: operationId]` | present in `manual-http/openapi.json` (2.2.5) |
| `[VERIFIED-LIVE: L#]` | observed in the bounded throwaway live test |
| `[PROPOSED]` | new design decision; not present today |
| `[UNVERIFIED: T#]` | not observed; must be closed by the named test in doc 14 |
| `[SUPERSEDED]` | directive/proposal assumption replaced by evidence (R1–R15) |

Rule: no unverified claim is written in the present tense. Every `[UNVERIFIED]` has a test in doc 14. Every new table/tool/module/file traces to a requirement in the directive §15 or a failure mode in doc 10.

## 3. How an implementation agent uses this set

1. **Read doc 16 first.** It is the truth baseline; later documents defer to it. Check any `[SUPERSEDED]` string before coding.
2. **Work by work package** from doc 12 §2, in phase order. Do not start Phase 3 live until Gate 1 (doc 14 §7) passes.
3. **For each WP**, read the linked component docs (02–11) and the file-level targets table at the end of each. Create NEW files exactly where named; EXTEND existing files only as marked. Never edit `registry_schema.sql` behaviour or the canonical ADR collection.
4. **Apply migrations only after human approval**, in numeric order, against a clone first. All DDL is additive. No migration has been applied by this assignment.
5. **Use the exact API contract in doc 05 §3** — it is verified against 2.2.5. Do not reintroduce `prompt_async`, `/abort`, `/global/health`, comma-separated `types=` or an id that does not start with `msg_`. [SUPERSEDED]
6. **Every side effect goes through the Gateway and Governor.** Never prompt a session from a tool or scanner; never parse agent prose as a state change.
7. **Run the named test** from doc 14 after each WP; attach evidence artefacts. A test without evidence is not passed.
8. **Respect human decisions** in doc 17 §3 — if an item is open, do not assume it; record it and continue with work that does not depend on it.

## 4. Hard constraints for implementers

- Never create/restart/delete/compact/fork any existing session except through the approved Gateway paths.
- Never modify the Desktop `Wumi` directory, the public website, production data or any host service without human approval.
- Never print secrets; env key names only.
- Keep the existing `registry.events` state machine and the existing MCP tool names intact (doc 16 R5/R15).
- No competing constitution, roadmap or second registry.

## 5. Changelog

| Version | Date | Change |
|---|---|---|
| v1.0 | 2026-11-19 | Full 18-document set + 6 proposed DDL files; Phase 0 complete; L1–L11 baseline; final assessment YES WITH MODIFICATIONS. Architecture only — no implementation performed. |
