# 02 — System architecture (B)

Doc ID: HIVE-AF-002 · v1.0
**Status:** PROPOSED (component statuses VERIFIED where marked)
Evidence: doc 16 §1; `wumi-hive/mcp/server.mjs`; `scripts/supervisor.mjs`; `config/*.sql`; `manual-http/openapi.json`.
Traces to: requirements 1, 2, 3, 4, 6, 9; directive §12B.
Linked detail: session interfaces → doc 05; runtime → doc 06; state → doc 07; generation → doc 08; governance → doc 09; failures → doc 10.

## 1. Component table

Status values: **E** = existing (verified), **X** = extend existing, **N** = new.

| # | Component | Responsibility | Status | File / module | Interfaces | Host process |
|---|---|---|---|---|---|---|
| 1 | Registry | Single Postgres source of truth; `executive.*` traffic/memory, `hive.*` infrastructure, `registry.*` work | X (additive) | `wumi-hive/config/migrations/001..006_*.sql` | SQL, LISTEN/NOTIFY | `wumi-hive-registry` :64330 |
| 2 | Supervisor Core | Dispatch, cycle tracking, stall backstop, rollover, heartbeat | E (retained) | `scripts/supervisor.mjs:26-147` | `registry.events` idempotent writes | node in launchd agent |
| 3 | Lease Manager | Leader election + fencing token; one supervisor, one Founder, one migration lane | N | `modules/lease.mjs` | `hive.leases` UPDATE RETURNING token | supervisor process |
| 4 | Event Bus | `hive.signals` append-only + cursors + NOTIFY + reconcile poll | N | `modules/eventbus.mjs` | §4 of doc 06 | supervisor process |
| 5 | Session Gateway | Only component allowed to prompt sessions; ensure/status/send/watch/history/interrupt/reconcile | N | `modules/gateway.mjs`, `modules/gateway/drivers/{server,tmux}.mjs` | VERIFIED 2.2.5 `/api` (doc 05 §3) | supervisor process |
| 6 | Conductor | Decides when to wake Founder, builds briefings, runs turns, validates outputs | N | `modules/conductor.mjs` | `hive.turns`, `hive.signals`, Gateway | supervisor process |
| 7 | Governor | Authority class, write scope, rate limits, loop guards, budgets, provider breaker | N | `modules/governor.mjs` | allow/deny API; `hive.budgets` | supervisor process |
| 8 | HIVE MCP server | Tool surface for all agents; side effects pass Governor | X | `mcp/server.mjs` (21 tools today) | stdio MCP; caller identity checks | per-workspace stdio child |
| 9 | Evidence Verifier + Merge Queue | Re-check claims; serialise integration behind gates | N | `modules/verifier.mjs`, `modules/merge-queue.mjs` | `hive.evidence`, git worktrees | supervisor process |
| 10 | Backlog Engine | Deterministic scanners, fingerprint/dedup, candidate tasks | N | `workers/scanner-*.mjs` | `hive.findings`, `registry.events` | short-lived worker processes |
| 11 | Watchdog | Heartbeats, progress-based stall detection, recovery ladder | X | `modules/watchdog.mjs` + existing 2 h backstop | `hive.signals`, Gateway | supervisor process |
| 12 | Reporter / Control Room | Status view, digests, `hive status`, `hive explain`, alerts | N | `modules/reporter.mjs`, `scripts/hive-ctl.sh` | views in 006, notifier | supervisor + tmux exec window |
| 13 | Human CLI | `hive directive`, `hive approve/deny` signed events | N | `scripts/hive-cli.mjs` | `hive.signals` + HMAC | human host |
| 14 | 11 OpenCode servers | Real persistent sessions (Founder :4131, teams :4111-4120) | E | `scripts/start-servers.sh` | `/api/...` | `opencode serve` processes |
| 15 | tmux WUMI-HIVE | Control-room TUIs (clients, not servers) | E | `scripts/launch-control-room.sh` | `opencode --server --session` | tmux server |

## 2. Data flows (numbered)

**F1 — Founder instruction to Chief (walking skeleton):**
1. Founder calls `hive_founder_instruction` (MCP tool, identity-checked [VERIFIED-CODE: mcp/server.mjs:600-622]).
2. Governor validates class/scope/budget → `executive.instructions` + `hive.outbox` inserted in one txn (fixes stuck-CREATED defect, R5).
3. Event Bus NOTIFY → Gateway claims outbox → `ensure(01-chief)` → `send()` with `msg_*` id, `delivery:'queue'`.
4. Real prompt reaches Chief session `ses_e1935522fffegHFE3OaFjT0AQj` [VERIFIED-LIVE: L2]. Chief fetches canonical text by id and acks.
5. Chief delegates to specialists (Chief-only authority, directive 6), integrates, reports via `hive_chief_report`.

**F2 — Chief report to Founder:**
6. `hive_chief_report` writes `executive.reports`, sets instruction `REPORTED` [VERIFIED-CODE: mcp/server.mjs:624-637].
7. Trigger inserts `report.ready` into `hive.signals` + NOTIFY (new; no wake exists today — R6).
8. Conductor wakes Founder with a REPORT_REVIEW briefing (doc 03 §5); Founder evaluates against evidence (doc 03 §7) and closes or reissues.

**F3 — Work generation:** Backlog scanners → `hive.findings` (fingerprint dedup) → verified findings → candidate tasks → `registry.events` → `registry.tasks` via `apply_event` [VERIFIED-DB]. Supervisor Core dispatch/cycles unchanged (R15).

**F4 — Observability:** all modules append `hive.signals` + `hive.audit_log`; Reporter renders status/digest (doc 11); human reads/approves via CLI.

**F5 — Recovery:** lease loss / SSE gap / crash → RECONCILE (doc 06 §6.3) reconciles outbox, turns and messages before any new send.

## 3. Dependencies

| Component depends on | Reason |
|---|---|
| Gateway → OpenCode servers `/api` | verified 2.2.5 contract; version pinned (R1) |
| Gateway → Event Bus | outbox claims, wake-ups |
| Conductor → Gateway + Governor + memory views | briefings and validated turns |
| Governor → `hive.budgets`, `hive.scope_leases`, `executive.escalations` | enforcement (doc 09) |
| Backlog → `registry.tasks`/`registry.events` | canonical work projection (R15) |
| Verifier → `hive.evidence` | trusted evidence only |
| Human CLI → Event Bus | signed directives/decisions |
| Everything → Registry | source of truth |
| NO component → new broker/framework/DB | directive 9; rejected alternatives in doc 13 |

## 4. Process model and boundaries

- One supervisor process holds the lease and runs modules 3–9 and 11–12 in-process; scanners (10) are separate short-lived workers; OpenCode servers (14) and Postgres (1) are separate processes; tmux (15) is cosmetic (doc 06 §2).
- **Trust boundary A (agent → runtime):** MCP tool calls are structured and Governor-validated; free prose from an agent is never a state change.
- **Trust boundary B (runtime → session):** only the Gateway prompts; envelope HMAC + registry-fetched canonical text (doc 05 §8).
- **Trust boundary C (content → reasoning):** repository/scanner/report text is fenced UNTRUSTED in briefings.
- **Trust boundary D (autonomous → human):** class C/D actions enter `executive.escalations`; infrastructure enforces the boundary (doc 09).
- **Trust boundary E (agent → customer data):** no PHI in agent contexts; synthetic/de-identified data only (doc 09 §6).

## 5. Reuse vs new — evidence summary

| Reused unchanged | Extended | New (justified) |
|---|---|---|
| `registry.tasks/events/cycles` + `apply_event` state machine; 11 sessions and tmux layout; `hive_founder_instruction`/`hive_chief_report` tool names; `hive.messages` request_id idempotency; worktrees; constitution/ADRs/roadmap; `check-website-freeze.sh` | `executive.*` and `hive.agents` (ALTER); MCP server (outbox shim, evidence guard); supervisor (modules behind flags) | Gateway, Governor, Event Bus, Lease Manager, Conductor, Evidence Verifier, Backlog Engine, Reporter — each traces to directive §5/§7/§8/§10/§11 and a failure mode in doc 10. No Redis/Kafka/Temporal/agent framework. |

## 6. Deployment view

See doc 15 diagram 9. Host = macOS; registry container restart policy changes from `no` to `unless-stopped` [PROPOSED, R10]; launchd user agents replace tmux as the liveness path; power assertion held during in-flight turns. No host change is executed by this assignment.

## 7. What changed after Phase 0 (summary; full in doc 16)

HIVE-00 is adopted not created; roster corrected; schema mapped additively onto existing schemas; driver rewritten for 2.2.5; completion detection reads `error`/`finish` (live-confirmed); stall detection becomes progress-based; MCP reliability is a gate; cost ceiling added to the Governor; liveness moves to launchd. All are recorded as ADRs in doc 13.
