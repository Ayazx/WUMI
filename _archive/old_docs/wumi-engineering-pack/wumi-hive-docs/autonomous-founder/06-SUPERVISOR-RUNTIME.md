# 06 — Supervisor and runtime architecture (F)

Doc ID: HIVE-AF-006 · v1.0
**Status:** PROPOSED (existing supervisor behaviour VERIFIED from source)
Evidence: `wumi-hive/scripts/supervisor.mjs:26-147`; `scripts/start-supervisor.sh`, `start-servers.sh`, `launch-control-room.sh`; `config/cycles_schema.sql`; `phase0-findings.md §f`; doc 05 §3-§6.
Traces to: requirements 4, 5, 6, 9, 10; failure modes J6, J10, J11, J16, J20, J21.

## 1. Extend vs sibling decision

**Decision: extend `scripts/supervisor.mjs` with module boundaries and feature flags.** [PROPOSED; ADR HIVE-AF-ADR-004 in doc 13]

Evidence from source:
- The supervisor already owns the hardest deterministic work: `ensureCycle`, `dispatchReady` (exactly-once per cycle via `sup:<cycle>:<task>:…` keys), `detectStalled` (2 h `updated_at`), `rollCycleIfComplete`, heartbeat, idempotent event writes and graceful SIGTERM/SIGINT handling [VERIFIED-CODE: scripts/supervisor.mjs:26-147].
- It already holds a `pg.Pool({max:3})` [VERIFIED-CODE: line 20]. A LISTEN/NOTIFY listener can take one dedicated client via `pool.connect()` and hold it; two remain for tick work. No evidence of connection starvation at current volume (18 events total) [VERIFIED-DB].
- `setInterval(async …)` does not block on the async tick; a long-lived event manager can run as a module attached at startup with its own client and reconnect logic. No source evidence that the tick loop cannot host it.
- A second supervisor would create two owners of `registry.tasks` writes and two lock namespaces, violating directive 9.

**Reversal condition (sibling):** measured overlap of ticks (a tick exceeding `INTERVAL_MS`) or LISTEN client contention in Phase 5 load tests, demonstrated in a clone. If triggered, move the event/executive modules to `wumi-hive/modules/executive-daemon.mjs` sharing `modules/db.mjs` and the same `hive.leases` role — never a second registry.

Module boundaries (all inside the supervisor process unless reversed):

| Module | File | Flag |
|---|---|---|
| Supervisor Core (existing, untouched logic) | `scripts/supervisor.mjs` | always on |
| Lease Manager | `wumi-hive/modules/lease.mjs` | `FF_LEASE=on` |
| Event Bus + cursors | `wumi-hive/modules/eventbus.mjs` | `FF_EVENTBUS=on` |
| Session Gateway | `wumi-hive/modules/gateway.mjs` (+ drivers) | `FF_GATEWAY=on` |
| Conductor + briefing | `wumi-hive/modules/conductor.mjs` | `FF_CONDUCTOR=off` until Phase 3 |
| Governor | `wumi-hive/modules/governor.mjs` | `FF_GOVERNOR=off` until Phase 3 |
| Watchdog + recovery | `wumi-hive/modules/watchdog.mjs` | `FF_WATCHDOG=on` |
| Backlog Engine workers | `wumi-hive/workers/scanner-*.mjs` (separate short-lived processes) | `FF_SCANNERS=off` until Phase 4 |

Each flag defaults off for new capability; the existing tick behaviour is unchanged when all are off. Rollback = flip flags back.

## 2. Process model

```
macOS launchd (user agents, PROPOSED — not executed)
├── com.wumi.hive.registry      → Docker Desktop dependency; container wumi-hive-registry
├── com.wumi.hive.supervisor    → node scripts/supervisor.mjs --interval-ms 60000
│                                  (holds supervisor lease + event bus + gateway + governor)
├── com.wumi.hive.servers       → scripts/start-servers.sh (11 opencode serve, 4111-4120 + 4131)
├── com.wumi.hive.scanners      → short-lived worker processes (Phase 4+)
└── caffeinate assertion        → held while any instruction is IN_FLIGHT (R10)
tmux WUMI-HIVE                  → control-room TUIs + supervisor window (removed from liveness path)
Docker                          → wumi-hive-registry (postgres:17) with restart: unless-stopped
```
Only one process holds the `supervisor` lease. TUIs are clients; killing a pane does not kill a session.

## 3. Leader lease and fencing

```sql
-- hive.leases rows: 'supervisor', 'founder', 'migration' (migration 002)
-- acquire (atomic):
UPDATE hive.leases
   SET holder=$holder, token=token+1, expires_at=now()+interval '30 seconds'
 WHERE role=$role AND (expires_at < now() OR holder=$holder)
RETURNING token;
-- renew every 10 s; if UPDATE affects 0 rows, another holder won → step down immediately.
```
Rules:
1. A holder may act only if its token equals the current `hive.leases.token` for the role. Every Gateway send, outbox claim and state write carries the token; the module re-reads and compares before acting (fencing).
2. A paused/partitioned old supervisor cannot act after a new one takes over — the token changed.
3. One Founder lease enforces a single active Founder turn; `one_turn_in_flight` unique index is the second barrier.
4. Orphan detection: any session claiming to be HIVE-00 that the registry does not reference → quarantine (alert, no delete) [VERIFIED-CODE: directive requires; doc 10 J6].
5. No existing session is ever created or deleted to satisfy a lease (R2).

## 4. Event bus and consumers

- Transport: `hive.signals` append-only + `pg_notify('hive_signal', {seq,type})` (migration 001). Durable cursors in `hive.consumer_cursors`.
- Consumers: `conductor`, `watchdog`, `reporter`, `verifier`, `backlog`. Each owns one cursor row.
- Delivery: at-least-once. A consumer processes a batch in a transaction that advances its cursor; handlers are idempotent by `(type, subject_id, correlation_id)`.
- Reconcile poll every `RECONCILE_POLL_MS = 30000` reads signals newer than each cursor — covers missed NOTIFY.
- OpenCode SSE (`GET /api/event`) is wired into the Gateway as an **advisory** producer: it appends to `hive.signals` but never drives state alone [VERIFIED-LIVE: L9].
- Signal catalogue (subset; full table in doc 11 §4): `report.ready`, `instruction.ack_timeout`, `finding.created` (P0 for verified security), `test.run.failed`, `integration.failed`, `task.blocked`, `session.stalled`, `session.missing`, `milestone.completed`, `journey.status.changed`, `budget.threshold`, `repo.changed`, `scan.completed`, `supervisor.restarted`, `human.directive`, `human.decision`, `charter.drift`.
- `registry.events` is **not** used as a signal bus (task FK + state-machine trigger — R4/R15).

## 5. Timers (supplement events only)

| Timer | Interval | Action | Model calls |
|---|---|---|---|
| Lease renewal | 10 s | renew supervisor/founder leases | none |
| Heartbeat | 30 s | update `registry.cycles.heartbeat_at` | none |
| Supervisor tick | 60 s | existing Core: dispatch, stall, rollover | none |
| Event reconcile poll | 30 s | catch missed NOTIFY | none |
| Progress/stall evaluation | 60 s | fingerprint comparison | none |
| Digest generation | daily 08:00 local | daily executive digest (doc 11) | none (template) |
| Strategic review | daily + on milestone | Founder STRATEGIC_REVIEW turn | yes |
| Weekly outcome review | weekly | journey/spend/rework review | yes |
| Full deterministic scan | nightly | Backlog Engine workers | no |
| LLM-assisted discovery sweep | weekly or ready-backlog < 10 | Chief-led specialist sweep | yes |

All thresholds are [PROPOSED] pending human confirmation (doc 17).

## 6. Startup, shutdown, RECONCILE

### 6.1 Startup (ordered; abort on any failed gate)
1. Verify registry container reachable; assert schema versions via a `hive.schema_version` row [PROPOSED].
2. Apply additive migrations 001–006 if `NOT APPLIED` (human-approved action; never automatic in Phase 1).
3. `GET /api/info` on ports 4131 and 4111: version must equal `HIVE_PINNED_VERSION` (2.2.5). Mismatch → fail-loud [VERIFIED-LIVE: L1].
4. `GET /api/mcp` per workspace: `wumi-hive` must be `connected` (R11 Phase 1 gate).
5. Acquire `supervisor` lease; on failure, exit 0 (standby).
6. `ensure()` all 11 agents: resolve session id from `hive.sessions`, verify with `GET /api/session/{id}` (404 → `FAILED_OR_MISSING`, alert, no create).
7. Run RECONCILE (§6.3).
8. Enable Founder wake; attach control-room windows (tmux is cosmetic).
9. Emit `supervisor.restarted` signal → RECONCILE Founder turn.

### 6.2 Graceful shutdown
1. Stop claiming new outbox rows; release event-bus consumer batch.
2. Wait up to `SHUTDOWN_DRAIN_MS = 30000` for in-flight turns to reach a boundary; checkpoint cursor positions.
3. Release lease (token invalidates immediately); leave sessions and Postgres alone.
4. Log `supervisor.stopped` signal; exit 0.

### 6.3 RECONCILE algorithm (every start and after every lease change)
1. For each `hive.outbox` row in `sending`: read target `history` for its derived `prompt_id`; mark `sent` or requeue.
2. For each `executive.instructions` row `SENT` without ack: restart ack timer with a fresh deadline (active-time based, §8).
3. For each `hive.turns` row `IN_FLIGHT`: query session state (doc 05 §4). Busy → adopt and resume watch; idle with no `end_turn` → `INTERRUPTED` and re-brief with continuation flag; missing → failure path.
4. Release `hive.scope_leases` held by tasks no longer IN_PROGRESS.
5. Detect clock discontinuity (sleep/time change) and recompute deadlines on active time.
6. Verify charter hashes (doc 07 §4); mismatch → P0 signal, block Founder turns.
7. Emit `reconcile.completed` with counts.

## 7. Concurrency control

| Mechanism | Rule |
|---|---|
| Worker slots | `MAX_TURNS_IN_FLIGHT` derived from free RAM/CPU at startup, not a fixed headcount. Heavy test runs use a separate slot class. |
| Scope leases | Every task declares `path_globs` + named resources; overlapping scopes cannot run concurrently — Governor refuses or serialises. |
| Worktree per task | Each task uses its own branch/worktree with its own ports and test DB from a registry-allocated pool (existing worktrees reused). |
| Migration lane | One global `migration` lease serialises DB migrations. |
| Merge queue | Only the queue writes the integration branch: rebase → gates → merge if green. |
| Delegation depth | Chief → specialist → one sub-agent level; no deeper. |
| Context control | Task packets sized to task; ephemeral reviewers preferred. |

## 8. Host integration (PROPOSED — NOT executed)

| File | Purpose |
|---|---|
| `~/Library/LaunchAgents/com.wumi.hive.registry.plist` | `docker start wumi-hive-registry` if stopped; RunAtLoad + KeepAlive |
| `~/Library/LaunchAgents/com.wumi.hive.supervisor.plist` | `node scripts/supervisor.mjs --interval-ms 60000`; KeepAlive, stdout/stderr → `wumi-hive/state/supervisor.launchd.log` |
| `~/Library/LaunchAgents/com.wumi.hive.servers.plist` | `scripts/start-servers.sh` (idempotent) |
| `scripts/hive-ctl.sh` (NEW) | `start|stop|status|restart` across all three; `status` prints the doc 11 status view |
| Docker compose override | change registry `restart: no` → `restart: unless-stopped`; add healthcheck |
| `scripts/start-supervisor.sh` | retained for manual tmux use; no longer the liveness path |
| tmux `WUMI-HIVE` | control room + an `exec` window with board/digest/esc queue; TUIs unchanged |

Power: acquire `caffeinate -i -m -s` while any instruction is IN_FLIGHT; release at RECONCILE. `pmset sleep=1` is a host setting we do not change; the assertion plus active-time deadlines and RECONCILE-on-wake handle it (R10). Cold-start sequence = startup §6.1 in order.

**None of these host changes are performed by this assignment.**

## 9. Retry, dead-letter, degradation

**Outbox retry:** exponential backoff with jitter, base 5 s, cap 10 min, 8 attempts. Exhausted → `hive.dead_letters` + P1 signal; if target is Founder/Chief → immediate human alert.

**Recovery ladder (Chief or specialist):** 1 nudge with INS id → 2 interrupt + continuation → 3 restart server/pane and reattach the **same** session id → 4 rollover with continuity packet (doc 07 §8) → 5 human alert. History is never deleted; fork only as a last resort and recorded as a new epoch.

**Degradation ladder:** discovery sweeps stop first → low-priority objectives park → only P0/P1 continues. Provider outage opens the Governor circuit breaker, entering caretaker mode (deterministic modules keep running, no new instructions, human alert after 15 min). Registry unavailable → hold state, no sends, backoff reconnect, RECONCILE on recovery.

## 10. Failure targets

No lost instruction; no duplicate effective instruction; Chief stall detected within 5 min (progress fingerprint) with 2 h backstop; supervisor failure detected within 2 min (lease expiry + stale heartbeat alert); recovery from restart without human action; cold start after reboot returns to autonomous operation without a second Founder. Verified by tests T10, T11, T12, T20, T21, T29 (doc 14).
