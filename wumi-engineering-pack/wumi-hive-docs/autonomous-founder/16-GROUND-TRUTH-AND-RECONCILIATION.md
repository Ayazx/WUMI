# 16 — Ground truth and reconciliation

Doc ID: HIVE-AF-016 · v1.0
**Status:** PROPOSED (evidence-backed; written first as the truth baseline for all other documents)
Evidence: `phase0-findings.md`; `manual-http/openapi.json`; `manual-http/api_mcp`; `manual-http/api_info`; `registry-schema-wumi-hive-registry.sql`; `wumi-hive/mcp/server.mjs`; `wumi-hive/scripts/supervisor.mjs`; `wumi-hive/config/*.sql`; `wumi-hive/state/*.tsv`; `wumi-platform/docs/constitution/00-FOUNDATION/GOVERNANCE.md`; `wumi-platform/docs/constitution/13-ROADMAP/IMPLEMENTATION-ROADMAP.md`; `architecture-run/live-test/RESULTS.md`.

This document is the single baseline. When any other document in this set conflicts with it, this document wins. Tags follow doc 00.

---

## 1. Verified facts

### 1.1 Installed platform

| Fact | Evidence tag |
|---|---|
| Installed OpenCode is **2.2.5**; HTTP API is under `/api/...`; root paths return the web-app HTML. `GET /api/info` returns `{version,pid,hostname,urls,paths,capabilities}` and **no health/readiness field**. | [VERIFIED-SPEC: server.info] [VERIFIED-LIVE: L1] |
| OpenAPI 3.1 spec: 138 paths / 169 operations. Relevant operations: `session.create`, `session.get/list/active/remove`, `session.prompt`, `session.interrupt`, `session.message.list`, `event.subscribe`, `experimental.session.wait`, `server.info`, `agent.list`, `mcp.list`, `permission.*`. | [VERIFIED-SPEC: openapi.json] |
| No `prompt_async`, `/abort`, `/global/health`, `/session/status` equivalent, or root `/session`, `/event`, `/global/event` paths exist. | [VERIFIED-SPEC: openapi.json] [SUPERSEDED] |
| `POST /api/session/{id}/prompt` requires `text`; optional `id` (must start with `msg_`), `delivery: steer\|queue`, `resume`, `files`, `agents`, `skills`, `metadata`; responds 200/400/401/404/409. Response is `{"data": {id, sessionID, time, type:"user", payload}}` — a receipt, not the answer. | [VERIFIED-SPEC: session.prompt] [VERIFIED-LIVE: L2, L10] |
| 96-value SSE event enum includes `session.execution.started/succeeded/failed/interrupted`, `session.status`, `session.idle`, `session.inbox.enqueued/delivered/cancelled/delivery.changed`, `permission.asked/replied`, `form.created/replied`, `session.compaction.*`, `mcp.status.changed`. SSE `types` filter must be **repeated** `types=` params; comma-separated → 400. | [VERIFIED-SPEC: event.subscribe] [VERIFIED-LIVE: L3] |
| `POST /api/experimental/session/{id}/wait` blocks while a turn runs and returns 204 when idle; no timeout parameter in spec. | [VERIFIED-SPEC: experimental.session.wait] [VERIFIED-LIVE: L8] |

### 1.2 Topology and sessions

| Fact | Evidence tag |
|---|---|
| No shared server. 11 long-lived `opencode serve` processes: `01-chief` :4111 … `10-infra` :4120, plus `00-founder` :4131. | [VERIFIED-CODE: wumi-hive/scripts/start-servers.sh:6-10] [VERIFIED-CODE: phase0-findings.md §a] |
| Founder session already exists: `ses_e125f68d0ffe87djV0Men74Pth` (:4131, tmux `WUMI-HIVE:2.0`, `state/00-founder.tsv`). Chief: `ses_e1935522fffegHFE3OaFjT0AQj` (:4111, :0.0). | [VERIFIED-CODE: wumi-hive/state/00-founder.tsv; state/sessions.tsv] |
| Actual roster: `01-chief, 02-architecture, 03-backend, 04-database, 05-frontend, 06-ai, 07-clinical, 08-security, 09-qa, 10-infra` + `00-founder`. The directive's `hive-06-mobile`/`hive-09-product` and proposal's `hive-11-ai` do not match. | [VERIFIED-CODE: config/teams.json; state/session-plan.tsv] [SUPERSEDED] |
| TUI panes are clients (`opencode --server … --session … <workspace>`) in tmux `WUMI-HIVE`; `start-founder-window.sh` attaches :4131. | [VERIFIED-CODE: scripts/launch-control-room.sh; start-founder-window.sh] |
| Models per `config/teams.json`: chief, 08-security, 09-qa, 10-infra = `beam-free`; others incl. 00-founder = `hy4-flash-free`. `state/sessions.tsv` records chief as `hy4-flash-free` — config drift, flagged. | [VERIFIED-CODE: config/teams.json; state/sessions.tsv] |
| `hive.sessions` has one active row for all 11 teams including `00-founder`. Registration exists; staleness unverified. | [VERIFIED-DB: SELECT team,status,count(*) FROM hive.sessions GROUP BY 1,2] |

### 1.3 Existing code — exact current behaviour

| Fact | Evidence tag |
|---|---|
| `mcp/server.mjs` exposes 21 tools. `hive_founder_instruction` (founder-only) inserts `executive.instructions`, then `postToChief()` prompts the Chief session via `opencode api … post /api/session/{id}/prompt`, then sets status `DELIVERED`. If `postToChief` throws (no Chief row), the row stays `CREATED` — stuck defect. | [VERIFIED-CODE: mcp/server.mjs:555-564,600-622] |
| `hive_chief_report` (chief-only) inserts `executive.reports` and sets `executive.instructions.status='REPORTED'`, `acknowledged_at=now()`. **This is the existing Chief→Founder return path.** No `postToFounder`, event, NOTIFY, poll or wake of the Founder exists anywhere in the repo. | [VERIFIED-CODE: mcp/server.mjs:624-637; repo-wide grep] [UNVERIFIED: T-G2] |
| Aggregate evidence the path has worked: 3 instructions all `REPORTED`; 7 reports from `01-chief` (5) / `hive-01-chief` (2); timestamps 2026-11-18 07:49–21:48 UTC. | [VERIFIED-DB: counts + GROUP BY + min/max] |
| `hive_founder_instruction` has no outbox, ack handshake, single-flight, retry or recovery; `hive_send_message` has `request_id` idempotency and 3-attempt delivery, but only for `hive.messages`. | [VERIFIED-CODE: mcp/server.mjs:86-168,600-622] |
| `validateEndpoint` only permits localhost ports **4111–4120**; any MCP-mediated send to :4131 is rejected. | [VERIFIED-CODE: mcp/server.mjs:76-84] |
| `deliver()` and `postToChief()` use the OpenCode CLI with `OPENCODE_PASSWORD`, 3 attempts, no `delivery`/`id` fields. No raw-HTTP auth header is constructed in code. | [VERIFIED-CODE: mcp/server.mjs:91-128,555-564] |
| `scripts/supervisor.mjs`: deterministic 60 s `setInterval` daemon; reads/writes **only** `registry.tasks`, `registry.events`, `registry.cycles`; no session awareness, no OpenCode calls, no event subscription, no task generation, no leader lease. Stall = 2 h without `updated_at` change. SIGTERM/SIGINT handlers only. | [VERIFIED-CODE: scripts/supervisor.mjs:26-147] |
| Global `~/.config/opencode/opencode.json` has MCP, provider, model, plugin, skills — but **no `agent` and no `permission` keys**. Per-workspace `.opencode/opencode.json` registers local stdio `wumi-hive` MCP for :00-founder and :01-chief. ⇒ Founder read-only is **not** currently technically enforced. | [VERIFIED-CODE: opencode.json key inventory; workspaces/{00-founder,01-chief}/.opencode/opencode.json] |
| `/api/mcp` at :4111: `wumi-hive` = **connected**; supabase/vercel connected; 10 servers failed (timeout); figma/stripe need auth. | [VERIFIED-SPEC: mcp.list; manual-http/api_mcp] |
| Liveness: supervisor runs in tmux window `WUMI-HIVE:supervisor`; no launchd/cron/watchdog; macOS `sleep=1`; Docker `wumi-hive-registry` restart policy `no`; heartbeat `registry.cycles.heartbeat_at` exists with no stale alert. | [VERIFIED-CODE: scripts/start-supervisor.sh] [VERIFIED-CODE: phase0-findings.md §f] |

### 1.4 Registry schema and aggregates

| Fact | Evidence tag |
|---|---|
| Dedicated container `wumi-hive-registry` (postgres:17, volume-backed, host :64330). Schemas `registry.*`, `hive.*`, `executive.*`. | [VERIFIED-DB: docker inspect; registry-schema-*.sql] |
| `registry.events` has a NOT NULL `task_id` FK, unique `idempotency_key`, a BEFORE-INSERT `apply_event` state-machine trigger and an append-only trigger blocking UPDATE/DELETE. Reusing it for session-level signals is unsafe. | [VERIFIED-DB: registry.apply_event; registry.refuse_event_mutation] |
| Exact transition table for `apply_event` is reproduced in note 01 and used unchanged in docs 07/08. | [VERIFIED-DB: registry_schema.sql] |
| Counts: instructions 3, reports 7, escalations 1, state 7, state_events 7, exec decisions 0; hive.sessions 11, agents 11, messages 5, tasks 4, decisions 2; registry.tasks 6, events 18, cycles 2. Task states: CLOSED 1, CREATED 4, IN_REVIEW 1. | [VERIFIED-DB: SELECT count(*) / GROUP BY, read-only txn] |
| `hive.tasks` (message/task-routing, `status` default `assigned`) is a different, older object from `registry.tasks` (event-sourced projection). Neither `executive.*` nor `hive.tasks` participates in the `apply_event` state machine. | [VERIFIED-DB: config/schema.sql; registry_schema.sql] |

### 1.5 Governance and product evidence

| Fact | Evidence tag |
|---|---|
| `GOVERNANCE.md` (WUMI-FND-002) decision-rights table assigns clinical data model, production migrations, external providers, runtime/framework/database additions to **Founder & CEO = human**. Document lifecycle and ADR-only exceptions with expiry also defined. | [VERIFIED-CODE: wumi-platform/docs/constitution/00-FOUNDATION/GOVERNANCE.md] |
| Canonical ADR collection `WUMI-GOV-001`; format `id · title · status · context · decision · rejected alternatives · consequences · reversal condition`; last id `ADR-0017`. | [VERIFIED-CODE: .../11-RELEASE-AND-GOVERNANCE/ARCHITECTURE-DECISIONS.md] |
| Real product roadmap `WUMI-RM-002` v1.1 phases: 0 design system; 1 clinical loop (lab/pharmacy/receipts); 2 CI + e2e/a11y; 3 money; 4 durability; 5 **AI one proof at a time** (G-13 gateway skeleton, clinical AI only after evaluation framework has numbers); 6 interoperability. Explicitly excludes second database and microservice split. | [VERIFIED-CODE: .../13-ROADMAP/IMPLEMENTATION-ROADMAP.md] |
| Real verification commands: wumi-health `flutter analyze`, `flutter test --reporter expanded`, `bash scripts/run_dart_suite.sh` (aborts on coverage mismatch), `supabase start/db reset/test db` (287 SQL files), gitleaks; wumi-platform `npm ci`, `npm run lint` (lint + token gate G-75 + PHI-log gate G-31), `npm run build`, `npm audit --omit=dev --audit-level=critical`, `npx playwright test`; `scripts/check-website-freeze.sh`. | [VERIFIED-CODE: both repos' .github/workflows/*.yml and package scripts] |

---

## 2. Live-test summary (baseline evidence)

Full detail in `architecture-run/live-test/RESULTS.md`. Headline:

| ID | Verified result |
|---|---|
| L1 | 2.2.5; no health field. |
| L2 | Both `queue` and `steer` prompts return HTTP 200 in ~10 ms; answer arrives seconds later. Non-blocking. |
| L3 | SSE works with repeated `types=` params; order `connected → inbox.enqueued → execution.started → inbox.delivered`. |
| L4 | `GET /api/session/active` shows `{id:{type:"running"}}` during a turn. |
| L5 | **Completed turns carry `error` and `finish:"error"` even when `time.completed` is set**; live `provider.quota` and `aborted` errors observed. Status ≠ success. |
| L6 | Mid-turn second prompt accepted with 200 for both delivery modes; no 409. Single-flight must be enforced by the Gateway, not by the API. |
| L7 | Interrupt → 200 `{"interrupted":true}`; follow-up prompt accepted; session usable. |
| L8 | `wait` blocks while running; returns 204 when idle; no timeout parameter. |
| L9 | SSE reconnect loses events emitted while disconnected; message history recovers all turns. |
| L10 | Prompt `id` (`msg_*`) is deduplicated by OpenCode: same id twice → one user message. |
| L11 | Delete 204, `GET` 404. Verified. |

---

## 3. Reconciliation R1–R15

Each row states the conflict, the resolution adopted across this document set, and the evidence.

| ID | Resolution | Evidence / tag |
|---|---|---|
| **R1** | Driver contract rewritten against 2.2.5 `/api`. Startup `GET /api/info` must return version `2.2.5` (pinned behind the driver) or refuse to start. All `prompt_async`/`/abort`/`/global/health`/root-path references are marked [SUPERSEDED] and appear only here and in the ADRs as rejected assumptions. Non-blocking prompt = `POST /api/session/{id}/prompt` with `delivery`. | [VERIFIED-LIVE: L1,L2] [VERIFIED-SPEC: session.prompt] |
| **R2** | HIVE-00 already exists at :4131 with session id recorded. Phase 1 = **adopt, register, harden, make single-instance**; never create a new Founder session. Inspection: per-workspace MCP registration present; no custom agent/permission profile; model `hy4-flash-free`; read-only not enforced — that is a Phase 1 gap. | [VERIFIED-CODE: state/00-founder.tsv; workspaces/00-founder/.opencode/opencode.json; global opencode.json] |
| **R3** | Actual roster adopted. No `hive-11-ai`. `06-ai` and `07-clinical` already exist. AI ownership is handled as a coverage/quality question (doc 08 AI-capability scanner + evaluation framework gate), not a new agent. | [VERIFIED-CODE: config/teams.json] [SUPERSEDED] |
| **R4** | Proposal schema mapped to existing objects; **additive migrations only** in `executive.*`, `hive.*`, `registry.*`; no parallel tables/schema. Full mapping in §4 below. `registry.events` explicitly not reused for session signals. | [VERIFIED-DB: config/*.sql] |
| **R5** | Existing path documented exactly (§1.3): `hive_founder_instruction` → row + `postToChief` → Chief prompt → `DELIVERED`; chief reports via `hive_chief_report`. The stuck-`CREATED` defect is fixed in design by writing the outbox row and instruction in one transaction and never calling the server directly from the tool; `postToChief` is retained only as a compatibility shim that delegates to the Gateway. Tool names preserved so existing prompt text keeps working. | [VERIFIED-CODE: mcp/server.mjs:555-564,600-637] |
| **R6** | Return path determined: `hive_chief_report` writes `executive.reports` and sets instruction `REPORTED`; **nothing wakes the Founder** (repo-wide grep). Design adds `executive.report_ready` signal + NOTIFY from the report insert (trigger/proposed migration), consumed by the Conductor to schedule a REPORT_REVIEW turn. | [VERIFIED-CODE: mcp/server.mjs:624-637; grep] [UNVERIFIED: T-G2] |
| **R7** | No invented Founder Charter ownership. The authoritative charter is the hash-pinned pair `GOVERNANCE.md` + `ENGINEERING-CONSTITUTION.md` + ADR collection; **GOVERNANCE.md decision rights win**, and "Founder & CEO" there means the human. A–D is only an overlay mapped onto its rows (doc 09). Amendments are human decisions in doc 17. | [VERIFIED-CODE: GOVERNANCE.md] |
| **R8** | J1–J8, 50/20/20/10 capacity mix, thresholds and timers marked [PROPOSED]. Real journeys come from `WUMI-RM-002` phases 0–6 and its named slices (G-01, G-10, G-03, …). Everything requiring human confirmation is listed in doc 17. AI-first-class is real but gated by `EVALUATION-FRAMEWORK.md` numbers per product governance. | [VERIFIED-CODE: WUMI-RM-002] [PROPOSED] |
| **R9** | Stall detection redefined as progress-based: no change in progress fingerprint (events/message/tool/diff hash) within a threshold while `type:"running"`. Existing 2 h `updated_at` rule retained as backstop only. | [VERIFIED-CODE: scripts/supervisor.mjs:110-123] [VERIFIED-LIVE: L3,L4] |
| **R10** | macOS launchd user agents, `caffeinate` power assertion while a turn is in flight, Docker `restart: unless-stopped`, stale-`heartbeat_at` alert and an explicit cold-start sequence are specified in docs 06/10/12 — **proposed, not executed**. tmux control room retained. | [VERIFIED-CODE: phase0-findings.md §f] [PROPOSED] |
| **R11** | `wumi-hive` MCP = connected; the failing servers are unrelated. MCP reliability becomes a Phase 1 gate: startup `GET /api/mcp` check that `wumi-hive` is connected, fail-loud, fallback to DB-only mode with no sends. | [VERIFIED-SPEC: mcp.list; manual-http/api_mcp] |
| **R12** | Provider failure as idle **confirmed live** (L5): `error:{type:"provider.quota"}` + `finish:"error"` + `time.completed` set. Completion predicate reads `error`/`finish`, never `active` emptiness. Provider circuit breaker added to the Governor; model map from `teams.json` (free-tier ids) recorded. | [VERIFIED-LIVE: L5] [VERIFIED-CODE: config/teams.json] |
| **R13** | `queue` returns immediately and enqueues; `steer` updates the in-flight turn; prompt `id` (`msg_*`) deduplicates; `wait` blocks with no timeout param. Single-flight/supersede/idempotency design uses Gateway-owned in-flight state + `msg_*` id from outbox key + reconciling `wait` with caller timeout. | [VERIFIED-LIVE: L2,L6,L8,L10] |
| **R14** | Every `[UNVERIFIED]` carries a test id in doc 14. Throwaway-closable items closed by L1–L11. Real-session items are gated tests T-G1 (TUI visibility), T-G2 (permission-prompt behaviour), T-G3 (provider failure on a registered team session), T-G4 (tmux fallback) requiring human authorisation. | [UNVERIFIED: T-G1..T-G4] |
| **R15** | `registry.tasks` is canonical for **generated work**, entered only via `registry.events` so `apply_event`, dispatch, cycles and stall detection keep working. `hive.tasks` remains the legacy message-routing/task-assignment object and receives no generated work. `executive.*` carries Founder/Chief traffic and executive memory. | [VERIFIED-DB: config/schema.sql; registry_schema.sql; aggregate counts] |

---

## 4. Proposal-concept → existing-object mapping (R4)

Every new object is additive, inside an existing schema. "New" objects live beside—not instead of—the existing ones.

| Proposal concept | Existing object today | Action |
|---|---|---|
| `events` (append-only signals) | `registry.events` has task FK + state-machine trigger — **unsafe to reuse** | NEW `hive.signals` (seq, type, subject, payload, correlation, producer). `registry.events` untouched. |
| `outbox` | `hive.messages` has request_id idempotency + delivery attempts but message semantics | ALTER `executive.instructions` (fencing_token, outbox status columns) + NEW `hive.outbox` for all session sends. Keep `hive.messages` for legacy team chat. |
| `consumer_cursors` | none | NEW `hive.consumer_cursors`. |
| `agents` | `hive.agents` (id, team, role, model, capabilities, last_seen) | ALTER: add session_id, session_epoch, state, last_progress_at, context_pct. No new table. |
| `instructions` | `executive.instructions` (CREATED→DELIVERED→REPORTED) | ALTER: add objective_id, criteria, scope, authority_class, deadline, token_budget, supersedes, turn_id, fencing_token, state. Keep existing columns for compatibility. |
| `reports` | `executive.reports` (instruction_id, from_agent, body) | ALTER: add status, per_criterion jsonb, evidence_ids jsonb, accepted_at, verifier_result jsonb. |
| `decisions` | `executive.decisions` (author, decision, rationale, supersedes) | ALTER: add class, alternatives, evidence_ids, reversible, review_by, turn_id, audit_hash. |
| `escalations` | `executive.escalations` (issue, evidence_text, options, recommendation, PENDING) | ALTER: add class, default_action, deadline, resolved_by, resolved_at. |
| `tasks` (generated work) | `registry.tasks` + `registry.events` | REUSE as canonical. No new task table; `hive.tasks` stays legacy. |
| `evidence` | none | NEW `hive.evidence` (trusted-tool writes only). |
| `findings` / fingerprint index | none | NEW `hive.findings`, `hive.finding_fingerprints`. |
| `turns` / leases | none | NEW `hive.turns`, `hive.leases`. |
| `journeys`, `journey_stages` | none | NEW `hive.journeys`, `hive.journey_stages` seeded from WUMI-RM-002. |
| `lessons/risks/open_questions/milestones/scorecards/budgets/dead_letters` | none | NEW `hive.*` tables, each traceable to a directive requirement or doc 10 failure mode. |
| `audit_log` | `executive.state_events` (idempotent audit of state writes) | EXTEND pattern; NEW `hive.audit_log` hash-chained for all side-effecting tool calls. |
| `objectives` | `executive.state` (scope/key/value) + `registry.cycles.objective` | NEW `executive.objectives` in the existing `executive` schema. |

Proposed DDL for every NEW/ALTER is in `schema/001_*.sql` … `schema/006_*.sql`, each headed `-- PROPOSED, NOT APPLIED`.

---

## 5. Truth-precedence conflicts register

Any directive/proposal statement that conflicts with §1 is [SUPERSEDED] here and in doc 13:

1. "OpenCode 1.19.4" → 2.2.5 (R1). [SUPERSEDED]
2. "`prompt_async`, `/abort`, `/global/health`, root paths" → `/api` equivalents (R1). [SUPERSEDED]
3. "Create HIVE-00 in Phase 1" → adopt existing :4131 session (R2).
4. Roster `hive-06-mobile`, `hive-09-product`, `hive-11-ai` → actual roster (R3). [SUPERSEDED]
5. Proposal standalone schemas/tables → additive migrations in existing schemas (R4).
6. "Founder-to-Chief path does not exist" → it exists and has worked; it is defective and must be evolved (R5).
7. "Chief-to-Founder path unknown" → `hive_chief_report` writes a row; no wake exists (R6).
8. "Founder Charter is agent-authored" → human-owned constitution/governance, hash-pinned (R7).
9. "J1–J8 / capacity mix are given" → PROPOSED; real journeys from WUMI-RM-002 (R8).
10. "2 h stall rule is adequate" → progress-based with 2 h backstop (R9).
11. "tmux liveness is adequate" → launchd + power assertion + Docker policy proposed (R10).
12. "HIVE MCP may be failing" → connected; unrelated servers fail (R11).
13. "idle means success" → false; read `error`/`finish` (R12).
14. "API rejects a second prompt" → false; it returns 200 (R13/L6).
15. "No prompt-level dedup" → false; `msg_*` id deduplicates (R13/L10).
