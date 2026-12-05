# 13 — Architecture decision records (M)

Doc ID: HIVE-AF-013 · v1.0
**Status:** PROPOSED (decisions adopted for this architecture; none implemented)
**Numbering prefix:** `HIVE-AF-ADR-0nn` — deliberately distinct from the canonical `ADR-0001..0017` in `wumi-platform/docs/constitution/11-RELEASE-AND-GOVERNANCE/ARCHITECTURE-DECISIONS.md` (WUMI-GOV-001), which is **not edited**.
Format: `id · title · status · context · decision · rejected alternatives · consequences · reversal condition`.
Evidence tags referenced here are defined in docs 00/16.

---

**HIVE-AF-ADR-001 · The Founder is the existing persistent OpenCode session, adopted not created**
**Status:** accepted (design)
**Context:** directive requires a real persistent session; proposal planned to create one in Phase 1. HIVE-00 already exists at :4131 with id `ses_e125f68d0ffe87djV0Men74Pth` [VERIFIED-CODE: state/00-founder.tsv].
**Decision:** adopt, register, harden and make single-instance; never create a replacement.
**Rejected:** new session (destroys identity/history); script with a Founder prompt (not a session, fails requirement 1); subagent of the Chief (not independent).
**Consequences:** Phase 1 closes four gaps (permission, turn protocol, report wake, fencing) without touching the session.
**Reverse if:** the session is verifiably unrecoverable and the human approves an epoch rollover.

**HIVE-AF-ADR-002 · Mediated action tools and an outbox, not direct prompting by the Founder**
**Status:** accepted
**Context:** `hive_founder_instruction` prompts the Chief directly and leaves `CREATED` rows if it throws [VERIFIED-CODE: mcp/server.mjs:612-621].
**Decision:** tool call writes instruction + `hive.outbox` in one transaction; only the Gateway prompts sessions. Keep tool names as compatibility shims.
**Rejected:** Founder calls `/api` via bash (bypasses authority/idempotency/audit); direct tool posting (current defect).
**Consequences:** one extra hop (<1 s); full auditability; stuck-CREATED defect eliminated.
**Reverse if:** measured latency makes the hop untenable (no evidence today).

**HIVE-AF-ADR-003 · Postgres is the sole event bus and state store**
**Status:** accepted
**Context:** registry container already provides transactional tables, LISTEN/NOTIFY and advisory locks; event volume is tens/hour.
**Decision:** `hive.signals` append-only + cursors + slow poll; no second datastore.
**Rejected:** Redis Streams, NATS, Kafka, Temporal, LangGraph — new services violate requirement 9.
**Consequences:** fan-out implemented with cursors; handlers must be idempotent.
**Reverse if:** sustained event volume exceeds Postgres capacity with evidence.

**HIVE-AF-ADR-004 · Extend the existing supervisor**
**Status:** accepted
**Context:** `supervisor.mjs` owns dispatch, cycles, stall backstop, rollover and already holds a pg.Pool [VERIFIED-CODE].
**Decision:** add modules behind feature flags in the same process; one owner of locks and task writes.
**Rejected:** separate executive supervisor (dual ownership of `registry.tasks` writes); replacing the supervisor (requirement 9).
**Consequences:** larger blast radius, mitigated by flags and module boundaries.
**Reverse if:** clone load test shows tick overlap or LISTEN client contention → sibling daemon sharing `modules/db.mjs` and the same lease.

**HIVE-AF-ADR-005 · Session Gateway with a ServerDriver and a TmuxDriver fallback**
**Status:** accepted
**Context:** API contract VERIFIED against 2.2.5; tmux panes are clients; MCP tools are authoritative.
**Decision:** ServerDriver primary (`/api`), TmuxDriver only if a session cannot be addressed by id; completion never depends on the driver.
**Rejected:** HTTP only (no fallback); tmux only (cannot prove completion).
**Consequences:** two driver implementations to maintain; correctness rests on report rows.
**Reverse if:** live test T-G4 proves tmux injection unreliable → remove the fallback.

**HIVE-AF-ADR-006 · Structured reports and a trusted evidence ledger**
**Status:** accepted
**Context:** agents can misstate results; `executive.reports.body` is free text today.
**Decision:** per-criterion structured reports + `hive.evidence` from trusted tools; verifier re-checks commits, diffs and test runs.
**Rejected:** free-text reports; LLM-only judge.
**Consequences:** tooling must wrap every command (doc 08 commands).
**Reverse if:** a deterministic check cannot be built for a criterion → fall back to human review, not prose.

**HIVE-AF-ADR-007 · Event-driven waking with coalescing and sparse timers**
**Status:** accepted
**Context:** constant polling wastes spend and creates meaningless activity (directive 4).
**Decision:** wake on meaningful `hive.signals`; timers only supplement; skip turns when `state_hash` unchanged.
**Rejected:** fixed-interval Founder prompting.
**Consequences:** missed NOTIFY must be covered by the 30 s reconcile poll.
**Reverse if:** event loss rate makes reconcile dominant (no evidence today).

**HIVE-AF-ADR-008 · Authority enforced by infrastructure**
**Status:** accepted
**Context:** no permission ruleset exists today [VERIFIED-CODE: global opencode.json].
**Decision:** OpenCode permissions, filesystem ACLs, git protections, credential isolation, DB roles and Governor — prompt text never the control.
**Rejected:** prompt-only rules (ignorable/injectable).
**Consequences:** Phase 1 hardening is a prerequisite for live autonomy.
**Reverse if:** a control is provably unenforceable on macOS → document gap and escalate, never assume prompt compliance.

**HIVE-AF-ADR-009 · Journey readiness from WUMI-RM-002 is the primary progress measure**
**Status:** accepted
**Context:** proposal invented J1–J8; real roadmap phases and G-slices exist [VERIFIED-CODE].
**Decision:** seed `hive.journeys` from WUMI-RM-002; score from CI/review facts only; activity without product delta is recorded as such.
**Rejected:** journeys J1–J8; tasks closed / LOC / documents as progress.
**Consequences:** journey contracts must be built (WP13); score partial until then.
**Reverse if:** product roadmap is formally superseded by the human.

**HIVE-AF-ADR-010 · Chief retains delegation; Founder cannot address specialists**
**Status:** accepted
**Context:** directive 6; existing MCP integrity guards already restrict task creation/review [VERIFIED-CODE].
**Decision:** Founder→Chief only; Chief→specialists; emergency lever via supervisor.
**Rejected:** Founder prompting specialists (conflicting instructions); no ceiling vs fixed 10-agent ceiling — concurrency bounded by slots, not headcount.
**Consequences:** Chief is a deliberate bottleneck, mitigated by parallel delegation.
**Reverse if:** Chief unavailable long-term and human approves a temporary delegation bridge.

**HIVE-AF-ADR-011 · Founder is read-only**
**Status:** accepted
**Context:** judgement/execution separation; current session has write permissions (gap).
**Decision:** deny repo writes; only MCP tool calls change state.
**Rejected:** allowing quick fixes by the Founder.
**Consequences:** all action is instruction to Chief; no direct commits.
**Reverse if:** human grants a narrow write scope via an ADR exception with expiry.

**HIVE-AF-ADR-012 · Pin OpenCode 2.2.5 behind the driver**
**Status:** accepted (supersedes the directive/proposal's 1.19.4 assumption) [SUPERSEDED]
**Context:** installed version is 2.2.5; API under `/api`; no `prompt_async`/`/abort`/`/global/health`; startup `GET /api/info` reports 2.2.5 [VERIFIED-SPEC, VERIFIED-LIVE L1]. [SUPERSEDED]
**Decision:** startup version check; mismatch → fail-loud; driver owns all version-specific behaviour.
**Rejected:** upgrade OpenCode (unnecessary); coding against 1.19.4 APIs [SUPERSEDED].
**Consequences:** an upgrade is a driver change.
**Reverse if:** a future version adds verified capabilities and the human approves.

**HIVE-AF-ADR-013 · Finding fingerprints and a permanent suppression ledger**
**Status:** accepted
**Context:** directive forbids endless rediscovery; `hive.finding_fingerprints` proposed.
**Decision:** hash(scanner|rule|normalised subject|normalised claim); suppressed/resolved rows keep reason + review_by; regression guards retained.
**Rejected:** free-text dedup; deleting resolved findings.
**Consequences:** fingerprint index is tiny and never trimmed.
**Reverse if:** fingerprint collisions become material (measure rediscovery rate).

**HIVE-AF-ADR-014 · Worktree per task, scope leases and a serialised merge queue**
**Status:** accepted
**Context:** existing worktrees; failure mode J8/J9.
**Decision:** declared path globs + named resources; only merge queue writes integration branch; one migration lane.
**Rejected:** shared working copy; unlimited concurrent migrations.
**Consequences:** integration latency, offset by conflict avoidance.
**Reverse if:** measured merge-queue wait exceeds an agreed SLO.

**HIVE-AF-ADR-015 · Hash-chained audit log**
**Status:** accepted
**Context:** autonomous actions need tamper evidence; `executive.state_events` already uses an idempotency-key audit pattern [VERIFIED-CODE].
**Decision:** `hive.audit_log` hash chain, nightly verification, head hash outside the DB.
**Rejected:** ordinary log table (mutable).
**Consequences:** small write cost per tool call.
**Reverse if:** write overhead measurably throttles turns (reconsider granularity, not the chain).

**HIVE-AF-ADR-016 · Completion = report + verified evidence + clean idle**
**Status:** accepted
**Context:** live test showed `time.completed` set with `error:{type:'provider.quota'}`, `finish:'error'` while the session went idle [VERIFIED-LIVE: L5].
**Decision:** completion predicate requires report row, verifier pass, idle, `error == null`, `finish != 'error'`. Never idle alone.
**Rejected:** `/api/session/active` emptiness as success; SSE `succeeded` alone.
**Consequences:** message reconciliation is mandatory on every wait.
**Reverse if:** a provider exposes a trustworthy first-class outcome field (still verify before use).

**HIVE-AF-ADR-017 · Progress-based stall detection with a time backstop**
**Status:** accepted
**Context:** supervisor uses 2 h `updated_at` only [VERIFIED-CODE]; SSE/message signals now available.
**Decision:** stall = `running` + unchanged progress fingerprint beyond threshold; keep 2 h `updated_at` as backstop.
**Rejected:** time-only heuristic (too slow for a 5 min target).
**Consequences:** fingerprint hash must be computed on every event/message poll.
**Reverse if:** fingerprint produces false stalls above an agreed rate.

**HIVE-AF-ADR-018 · Additive migrations in existing schemas; `registry.events` not a signal bus**
**Status:** accepted
**Context:** `registry.events` has a task FK, `apply_event` state-machine trigger and append-only trigger [VERIFIED-DB].
**Decision:** `hive.signals` for session signals; ALTER `executive.*`/`hive.agents`; no parallel tables/schema; `registry.tasks` canonical for generated work via `registry.events` (R15).
**Rejected:** proposal's standalone schema; reusing `registry.events` for non-task signals.
**Consequences:** two event tables with distinct responsibilities; documented in docs 07/08.
**Reverse if:** evidence shows `registry.events` can safely host session signals — none exists.

**HIVE-AF-ADR-019 · Deterministic Governor with an explicit cost ceiling**
**Status:** accepted
**Context:** directive has no spend cap; free-tier quota failure observed live [VERIFIED-LIVE: L5].
**Decision:** Governor enforces class, scope, rate, loop guards, budgets and provider circuit breaker; deny by default.
**Rejected:** trusting prompt instructions; unbounded autonomy.
**Consequences:** numeric defaults are PROPOSED and need human ratification (doc 17 D-04/D-05).
**Reverse if:** human changes caps (class C action).

**HIVE-AF-ADR-020 · launchd + Docker `unless-stopped` + power assertion, tmux cosmetic**
**Status:** accepted (NOT executed)
**Context:** tmux-only liveness, `pmset sleep=1`, Docker restart `no`, no stale-heartbeat alert [VERIFIED-CODE].
**Decision:** launchd user agents as liveness path; `caffeinate` while a turn is in flight; registry restart policy `unless-stopped`; stale-heartbeat alert; cold-start sequence.
**Rejected:** relying on tmux or on keepawake alone.
**Consequences:** host changes require human approval; none performed here.
**Reverse if:** host policy forbids launchd agents → document a watchdog alternative and re-gate.

**HIVE-AF-ADR-021 · MCP reliability is a Phase 1 gate**
**Status:** accepted
**Context:** `wumi-hive` MCP connected on :4111 while 10 unrelated servers failed [VERIFIED-SPEC: mcp.list]; design depends on MCP tools.
**Decision:** startup `GET /api/mcp` check that `wumi-hive` is connected; fail-loud; DB-only caretaker otherwise.
**Rejected:** assuming MCP availability; silently degrading to prose.
**Consequences:** one more startup gate.
**Reverse if:** MCP becomes unreliably available and a non-MCP authoritative channel is built and tested.

**HIVE-AF-ADR-022 · One leader lease with a fencing token**
**Status:** accepted
**Context:** supervisor has no lease [VERIFIED-CODE]; requirement 6 forbids duplicate Founders/instructions after restart.
**Decision:** `hive.leases` rows with 10 s renewal, 30 s TTL, monotonic token; every send/state write carries the token; orphans quarantined, never deleted.
**Rejected:** process-existence checks (useless across a partition).
**Consequences:** brief step-down on renew failure.
**Reverse if:** a supervised HA framework is adopted with its own fencing (not in baseline).

**HIVE-AF-ADR-023 · Charter derived from GOVERNANCE.md and hash-pinned**
**Status:** accepted
**Context:** proposal invented a human-owned Founder Charter and A–D classes; `GOVERNANCE.md` has a binding decision-rights table and "Founder & CEO" means the human [VERIFIED-CODE].
**Decision:** charter = hash-pinned constitution/governance/ADRs/roadmap; A–D is an overlay mapped onto GOVERNANCE rows; GOVERNANCE wins; amendments are human decisions.
**Rejected:** agent-authored charter; A–D as independent authority.
**Consequences:** charter drift blocks Founder turns.
**Reverse if:** human formally amends GOVERNANCE.md (then re-pin hashes).

**HIVE-AF-ADR-024 · Compatibility shims preserve existing tool names**
**Status:** accepted
**Context:** 3 instructions and 7 reports already exist using `hive_founder_instruction`/`hive_chief_report` [VERIFIED-DB].
**Decision:** keep names and signatures; change internals to outbox/signals.
**Rejected:** rename tools (breaks existing prompt text and history).
**Consequences:** new `founder.*` tools coexist with legacy names.
**Reverse if:** a clean migration of historical rows is human-approved.
