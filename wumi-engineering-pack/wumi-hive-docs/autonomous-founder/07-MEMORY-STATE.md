# 07 — Memory and state architecture (G)

Doc ID: HIVE-AF-007 · v1.0
**Status:** PROPOSED (existing schemas VERIFIED; new objects additive only)
Evidence: `wumi-hive/config/{registry_schema,executive_schema,cycles_schema,schema}.sql`; `mcp/server.mjs:384-398,566-598,600-652`; aggregate counts in doc 16 §1.4; `architecture-run/live-test/RESULTS.md` L5, L9, L10.
Traces to: requirements 5, 6, 8, 11; failure modes J5, J7, J14, J15.

## 1. Doctrine

1. Postgres is the source of truth for **operational** state; git is the source of truth for **versioned knowledge**; session context is a disposable cache [VERIFIED-CODE: existing schema split].
2. Every fact the Founder relies on is stored in or derivable from the registry; nothing survives only in a prompt file (R2/R7).
3. One writer per domain, optimistic concurrency via `version`, append-only history, supersession instead of deletion.
4. No parallel registry, no second database (directive 9; product roadmap explicitly excludes a second database [VERIFIED-CODE: WUMI-RM-002]).
5. The complete proposal→existing mapping is in doc 16 §4 and is not repeated here.

## 2. Store inventory (what exists, what is added)

| Store | Existing objects | Added (migration) |
|---|---|---|
| `executive.*` | state, state_events, decisions, instructions, reports, escalations | `objectives`; ALTER instructions/reports/decisions/escalations (001/003) |
| `hive.*` | agents, sessions, messages, tasks, decisions | `signals`, `consumer_cursors`, `outbox`, `dead_letters`, `turns`, `leases`, `evidence`, `findings`, `finding_fingerprints`, `journeys`, `journey_stages`, `audit_log`, `budgets`, `scope_leases`, `lessons`, `risks`, `open_questions`, `milestones`, `agent_scorecards` (001/002/004/005) |
| `registry.*` | tasks, events, cycles, task_report, active_cycle | **no change** — canonical work projection (R15) |
| git | constitution, ADRs, roadmap, product docs | hash manifest `config/charter-hashes.sha256` [PROPOSED] |
| session context | Founder/Chief context | disposable cache, rebuilt from briefings (doc 03 §5) |
| event log | `registry.events` (task-scoped only) | `hive.signals` (session/executive-scoped; NOT `registry.events`) |

## 3. Thirteen memory categories → stores

| # | Category | System of record | Also in | Retention |
|---|---|---|---|---|
| 1 | Mission and strategic objectives | `GOVERNANCE.md` + `ENGINEERING-CONSTITUTION.md` hash-pinned in `executive.state`; `executive.objectives` | Core Memory | Permanent, versioned |
| 2 | Product vision and requirements | product docs in git; `hive.journeys`/`journey_stages` seeded from WUMI-RM-002 | briefing | Permanent |
| 3 | Architectural decisions | canonical ADR file (`WUMI-GOV-001`, last id ADR-0017); index in `executive.decisions` | Core Memory (active only) | Permanent; superseded never deleted |
| 4 | Constitution and standards | `GOVERNANCE.md`, `ENGINEERING-CONSTITUTION.md`, hash manifest | briefing pointers | Permanent |
| 5 | Current priorities | `executive.objectives`, `registry.tasks.priority`, `registry.cycles.objective` | briefing | Live |
| 6 | Decisions and rationale | `executive.decisions` (ALTERed) | Core Memory index | Permanent; supersession links |
| 7 | Active programmes | `executive.objectives` (kind = programme) | briefing | Live → archived |
| 8 | Task history | `registry.tasks` + `registry.events` (`apply_event` verified) | none | Task permanent; event detail rolled up after 90 d |
| 9 | Specialist performance | `hive.agent_scorecards` derived from tasks/evidence | Chief briefing | Rolling 30-day window |
| 10 | Risks and unresolved questions | `hive.risks`, `hive.open_questions` | briefing | Live; review-by expiry |
| 11 | Founder escalation queue | `executive.escalations` (ALTERed) | CLI + digest | Live until resolved |
| 12 | Lessons learned | `hive.lessons` (max 30 active, each review_by) | Core Memory | Until review-by |
| 13 | Historical milestones | `hive.milestones` | digest | Permanent |
| — | Short-term working memory | session context only | — | Reconstructable; lost safely |

## 4. Hash-pinned charter (R7)

`config/charter-hashes.sha256` [PROPOSED] stores SHA-256 of:
- `wumi-platform/docs/constitution/00-FOUNDATION/GOVERNANCE.md`
- `wumi-platform/docs/constitution/00-FOUNDATION/ENGINEERING-CONSTITUTION.md`
- `wumi-platform/docs/constitution/11-RELEASE-AND-GOVERNANCE/ARCHITECTURE-DECISIONS.md`
- `wumi-platform/docs/constitution/13-ROADMAP/IMPLEMENTATION-ROADMAP.md`

Verification algorithm, run at the first Founder turn of every epoch:
1. Recompute each hash from the read-only checkout.
2. Compare to `executive.state` keys `charter/<basename>/hash` [VERIFIED-CODE: `hive_exec_state_set` can store these].
3. Mismatch → emit `charter.drift` P0 signal, mark the turn `BLOCKED`, and require human re-pin (class D). The Founder must not silently operate on a changed charter.
4. `GOVERNANCE.md` decision rights win over any A–D overlay statement (doc 09 §2).

## 5. State machines

### 5.1 Instruction (`executive.instructions.state`; legacy `status` preserved)

| From | Event | To | Guard |
|---|---|---|---|
| CREATED | `enqueue` | QUEUED | outbox row created in same txn |
| QUEUED | `gateway.send` | SENT | fencing token valid |
| SENT | `ack` | ACKED | tool call from chief identity |
| ACKED | `plan` | IN_PROGRESS | plan submitted with scopes |
| IN_PROGRESS | `report` | REPORTED | `hive_chief_report` writes row |
| REPORTED | `accept` | CLOSED | verifier passed every criterion |
| REPORTED | `reject` | REJECTED | at least one criterion failed; rework count < 2 |
| REJECTED | `reissue` | QUEUED | new id, `supersedes` set |
| any non-terminal | `timeout` | ACK_TIMEOUT / STALLED | watchdog |
| any non-terminal | `retry_exhausted` | DEAD_LETTERED | outbox 8 attempts |
| any | `cancel` | CANCELLED | human or Governor |

Legacy mapping: existing `DELIVERED` → `SENT`; existing `REPORTED` → `REPORTED`. A migration backfills `state` from `status` (003). Current aggregate: 3 instructions, all REPORTED [VERIFIED-DB].

### 5.2 Report (`executive.reports.state` mirrored onto `executive.reports.state`)

`DRAFT → SUBMITTED → VERIFYING → VERIFIED → ACCEPTED | ACCEPTED_WITH_FOLLOWUPS`; rejection exits `VERIFYING → REJECTED → RESUBMITTED`. A tool-level guard rejects `status='done'` with open criteria (the existing tool does not do this today — [VERIFIED-CODE: mcp/server.mjs:624-637]). Evidence ids must reference `hive.evidence` rows with `produced_by` in the trusted-tool allow-list.

### 5.3 Turn (`hive.turns.status`)

`SCHEDULED → IN_FLIGHT → COMPLETED | INTERRUPTED | FAILED | TIMED_OUT | CLOSED_NO_DECISION`. In-flight uniqueness: `CREATE UNIQUE INDEX one_turn_in_flight ON hive.turns(agent_id) WHERE status='IN_FLIGHT'`. A Founder that goes idle without `founder_end_turn` is nudged once, then `CLOSED_NO_DECISION` and counted as an anomaly (doc 03 §6).

### 5.4 Finding (doc 08 owns full detail; state column here)

`SUSPECTED → VERIFIED | INTENTIONAL | ACCEPTED_LIMITATION | DUPLICATE | NEEDS_APPROVAL → TASKED → RESOLVED → REGRESSED`. Fingerprint is permanent; suppressed/resolved fingerprints carry reason + review_by.

### 5.5 Objective (`executive.objectives.state`)

`DRAFT → APPROVED → ACTIVE → AT_RISK → COMPLETED`; exits `ARCHIVED`, `SUPERSEDED`, `PARKED`. Every transition appends `hive.signals` and, for objectives, `executive.state_events`.

## 6. Integrity rules

1. Optimistic concurrency: every UPDATE carries `expected_version`; mismatch → `concurrency_conflict` signal, retry once with fresh read.
2. Supersession: a new decision contradicting an active one must set `supersedes`; Governor rejects otherwise.
3. Expiry: decisions, lessons, accepted limitations and assumptions carry `review_by`; stale items surface in the briefing for renewal/retirement.
4. Schema-validated JSON on tool writes; FK + CHECK constraints in the database (migrations).
5. Hash-chained `hive.audit_log`: `hash = sha256(seq || actor || action || subject || authority_level || payload_hash || prev_hash)`; nightly verification; head hash copied to a file outside the DB.
6. Nightly consistency checker raises findings against the system itself: orphan tasks (`registry.tasks` in CREATED older than 7 d with no events), accepted reports with failing evidence, leases without tasks, `hive.sessions` rows whose `GET /api/session/{id}` is 404, duplicate in-flight turns.

## 7. Bounded growth

| Item | Rule |
|---|---|
| `hive.signals` | partitioned monthly (`PARTITION BY RANGE (created_at)`); detail rolled into summaries after 90 d |
| `hive.evidence` | rejected-work evidence trimmed after 30 d; accepted evidence kept |
| `hive.finding_fingerprints` | kept forever (tiny; prevents rediscovery) |
| ready backlog | cap 40 candidates; older candidates parked with reason |
| briefing | 8k token cap; overflow becomes a pointer (doc 03 §5) |
| Core Memory | 4k token cap |
| lessons | max 30 active |
| `hive.turns` / `hive.audit_log` | monthly partitions; head hash retained |

## 8. Core Memory and rollover [PROPOSED]

**Core Memory** (regenerated every turn, ≤4k tokens): charter digest + hash status, strategic objectives with key-result status, one-line index of active standing decisions, ≤30 operating lessons with expiry, organisation digest (agent states, in-flight instructions). The Founder never edits it directly; it proposes via `founder_decide` / `founder_record_lesson`, validated by the Governor.

**Rollover** happens only at a turn boundary at ~70% context or 40 turns, whichever first (thresholds [PROPOSED], human-confirm in doc 17):
1. Freeze turn state; ensure no in-flight turn for the agent.
2. Build continuity packet = charter digest + Core Memory + last 10 decisions + open instructions + open escalations + last objective deltas.
3. For the Founder: **do not create a new session** without human approval (R2 — existing session may be compacted via `POST /api/session/{id}/compact`, which exists in the spec [VERIFIED-SPEC: session.compact]); if a new epoch is approved, increment `hive.agents.session_epoch`, archive the old session read-only, never delete.
4. For the Chief: prefer its existing session + OpenCode compaction; rollover only via the existing mechanism with the same packet; identity `hive-01` unchanged, epoch incremented.
5. Previous epoch's facts remain in `hive.signals`/`executive.state`; the new turn begins with a RECONCILE briefing.

## 9. File-level targets

| Change | File |
|---|---|
| NEW | `wumi-hive/config/migrations/001_signals_outbox.sql` |
| NEW | `wumi-hive/config/migrations/002_agents_turns_evidence.sql` |
| NEW | `wumi-hive/config/migrations/003_executive_extend.sql` |
| NEW | `wumi-hive/config/migrations/004_governance_tables.sql` |
| NEW | `wumi-hive/config/migrations/005_findings_journeys.sql` |
| NEW | `wumi-hive/config/migrations/006_rollup_views.sql` |
| NEW | `wumi-hive/config/charter-hashes.sha256` (generated by human-reviewed script) |
| EXTEND | `wumi-hive/scripts/supervisor.mjs` imports `modules/memory.mjs` for Core Memory generation (doc 06) |
| NO CHANGE | `wumi-hive/config/registry_schema.sql`, `cycles_schema.sql` (work projection untouched) |

Proposed DDL is in `schema/001_*.sql` … `schema/006_*.sql` next to this document, each headed `-- PROPOSED, NOT APPLIED`.
