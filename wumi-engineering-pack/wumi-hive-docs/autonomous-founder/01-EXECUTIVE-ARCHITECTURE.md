# 01 — Executive architecture (A)

Doc ID: HIVE-AF-001 · v1.0
**Status:** PROPOSED (written last; grounded in docs 02–17)
Evidence: doc 16 truth baseline; `live-test/RESULTS.md`; `wumi-hive/scripts/supervisor.mjs`; `mcp/server.mjs`; 2.2.5 OpenAPI spec.
Traces to: directive §12A, §15, §17.

## 1. The system on one page

Wumi HIVE already has the hard part: eleven real, persistent OpenCode sessions (Founder :4131, Chief :4111, specialists :4112–4120), a Postgres registry with an event-sourced task projection, and a deterministic supervisor. **HIVE-00 exists** (`ses_e125f68d0ffe87djV0Men74Pth`) and can already send a real prompt to the Chief through `hive_founder_instruction`/`postToChief` [VERIFIED-CODE]. What is missing is the organisation around it: a durable instruction/report loop, authority enforcement, independent work discovery, and liveness after failure.

The architecture adds exactly those, with no second database, framework or agent roster change:

```
Human (charter, class C approvals)
   ↓ hash-pinned GOVERNANCE.md / constitution / ADRs / roadmap
HIVE-00 Founder :4131 — read-only, acts only through MCP tool calls
   ↓ executive.instructions + hive.outbox  (one txn, Governor-checked)
Session Gateway — the ONLY component that prompts sessions
   ↓ POST /api/session/01-chief-id/prompt  (2.2.5, msg_* id, delivery=queue)
HIVE-01 Chief :4111 — owns delegation (specialists 02–10, ephemeral reviewers)
   ↓ hive_chief_report + hive.evidence → executive.reports → report.ready signal
Conductor wakes Founder with a bounded briefing → evaluate → next instruction → repeat
```

Operational state lives in `executive.*` (Founder/Chief traffic), `hive.*` (signals, outbox, turns, leases, findings) and `registry.*` (work). Git owns versioned knowledge; session context is a disposable cache. A deterministic supervisor holds one fenced lease and runs the modules behind feature flags; scanners are separate read-only workers; launchd replaces tmux as the liveness path (proposed).

## 2. Why it is autonomous

Autonomy comes from four properties, not from "an agent that thinks forever":

1. **It wakes itself on meaningful state changes.** Every report, verified P0 finding, blocked task, stale session, human decision or restart emits a durable `hive.signals` row; `LISTEN/NOTIFY` wakes the Conductor, a 30 s poll covers missed notifications [VERIFIED-SPEC: LISTEN/NOTIFY available in Postgres] [PROPOSED].
2. **It acts through structured tools, never prose.** Decisions are Governor-checked MCP calls with `turn_id`, authority class and idempotency keys (doc 03 §6, doc 09 §5).
3. **It finds its own work.** Deterministic scanners run the repositories' real commands (doc 08 §2), deduplicate by permanent fingerprints, pass a value gate tied to `WUMI-RM-002` slices, and promote through `registry.events` into the existing task state machine (R15).
4. **It survives failure without a human.** Leader lease + fencing, outbox + `msg_*` idempotency [VERIFIED-LIVE: L10], RECONCILE against message history [VERIFIED-LIVE: L9], recovery ladder, circuit breaker, caretaker mode, launchd/Docker restart policy and power assertion (R10).

It is silent when nothing changed: turns skip on unchanged `state_hash`, timers only supplement events, and progress is measured by product journeys rather than activity (doc 08 §5, doc 11 §5).

## 3. Layers

| Layer | Component | Nature | Detail |
|---|---|---|---|
| Executive | HIVE-00 Founder :4131 | Judgement: priorities, acceptance, escalation | doc 03 |
| Operational | HIVE-01 Chief :4111 + specialists 02–10 + ephemeral reviewers | Judgement and execution | doc 04 |
| Runtime | `supervisor.mjs` + modules (lease, eventbus, gateway, conductor, governor, watchdog, verifier, reporter), scanners as workers | Deterministic control | docs 06, 02 |
| State | `wumi-hive-registry` :64330 — `executive.*`, `hive.*`, `registry.*` | Operational truth + audit | doc 07 |
| Repository | git worktrees, hash-pinned constitution/ADRs/roadmap | Versioned knowledge | docs 07 §4, 08 |
| Host | macOS launchd, Docker, tmux control room | Liveness + human surface | doc 06 §8, doc 11 |

## 4. Reused vs new — with evidence

| Reused (verified) | Extended | New (justified) |
|---|---|---|
| 11 sessions and their ids [VERIFIED-CODE: state/*.tsv]; `registry.tasks/events/cycles` + `apply_event` [VERIFIED-DB]; supervisor dispatch/stall/rollover [VERIFIED-CODE]; 21 MCP tools and their identity guards [VERIFIED-CODE]; worktrees; tmux control room; constitution/ADRs/WUMI-RM-002 | `executive.instructions/reports/decisions/escalations`, `hive.agents` (ALTER — additive); `mcp/server.mjs` (outbox shim + evidence guard); 2.2.5 API driver pinned behind a version check | Session Gateway, Event Bus + cursors, Lease Manager, Conductor, Governor + budgets/circuit breaker, Evidence Verifier + Merge Queue, Backlog Engine scanners, Reporter + CLI, six migrations, charter hash manifest. Each traces to directive §5/§7/§8/§10/§11 or a failure mode in doc 10. |

Explicitly **not** added: Redis, Kafka, NATS, Temporal, LangGraph, a second registry, a competing constitution or roadmap, `hive-11-ai` (R3). Pinning is to **2.2.5**, not 1.19.4 (R1). [SUPERSEDED]

## 5. What changed from the directive and proposal after Phase 0

| Change | Before | After | Reconciliation |
|---|---|---|---|
| OpenCode version/API | 1.19.4, `prompt_async`, `/abort`, `/global/health`, root paths | 2.2.5, `/api`, `delivery: queue\|steer`, `interrupt`, `GET /api/info` | R1 [SUPERSEDED] |
| Founder creation | create HIVE-00 in Phase 1 | adopt existing :4131 session, harden | R2 |
| Roster | 06-mobile, 09-product, proposed 11-ai | actual 06-ai, 07-clinical; no new agent | R3 |
| Schema | standalone `events/outbox/agents/…` | additive migrations inside `executive.*`, `hive.*`, `registry.*` | R4 |
| Founder→Chief | assumed absent / to be built | exists and worked; evolve via outbox, fix stuck-CREATED | R5 |
| Chief→Founder | "unknown" | `hive_chief_report` writes a row; no wake — add signal | R6 |
| Charter | invented human-owned charter + A–D | derived from GOVERNANCE.md, hash-pinned; A–D overlay only | R7 |
| Journeys | invented J1–J8, 50/20/20/10 | WUMI-RM-002 phases/slices; thresholds [PROPOSED] | R8 |
| Stall | 2 h `updated_at` | progress fingerprint, 2 h backstop | R9 |
| Liveness | tmux only | launchd + power assertion + Docker policy (proposed) | R10 |
| MCP | possibly HIVE MCP failing | `wumi-hive` connected; Phase 1 reliability gate | R11 |
| Completion | idle implies success | report + evidence + clean idle; read `error`/`finish` | R12 [VERIFIED-LIVE: L5] |
| Delivery/idempotency | theoretical | measured: 200 mid-turn, `msg_*` dedup, blocking wait | R13 [VERIFIED-LIVE: L2,L6,L8,L10] |
| Unverified items | `[U:G0-n]` | L1–L11 closed; T-G1..T-G4 gated | R14 |
| Task tables | two ambiguous task tables | `registry.tasks` canonical via `registry.events`; `hive.tasks` legacy | R15 |
| Cost | no ceiling | Governor spend/rate budgets added | design decision 6.7 |

## 6. Honest status

The design is implementable on this installation (**YES WITH MODIFICATIONS**, doc 17 §4), but nothing here is implemented. The loop cannot close until the `report.ready` wake exists; live autonomy cannot start until the Founder is read-only and the budgets are ratified; unattended operation cannot start until launchd/Docker/host changes are applied and Gates 1–2 pass (doc 14 §7). The throwaway live test created one session, deleted it and verified 404 — no real session was touched.
