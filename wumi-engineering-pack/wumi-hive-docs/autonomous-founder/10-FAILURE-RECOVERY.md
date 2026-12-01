# 10 — Failure recovery and reliability (J)

Doc ID: HIVE-AF-010 · v1.0
**Status:** PROPOSED (failure modes VERIFIED where tagged)
Evidence: directive §11; `phase0-findings.md` §§b–g; `live-test/RESULTS.md` L5/L9; `mcp/server.mjs`; `supervisor.mjs`; docs 05, 06, 09.
Traces to: requirement 6, 10, 11. Test ids map to doc 14.

## 1. Failure matrix

Rows 1–21 are directive §11. Rows 22–28 are Phase 0 discoveries.

| # | Failure | Detection | Prevention | Recovery | Verification | Test | Target |
|---|---|---|---|---|---|---|---|
| 1 | Founder session unresponsive | turn `IN_FLIGHT` past deadline, no tool calls/fingerprint change | per-turn deadline + token cap; fresh briefing each turn | nudge → interrupt → reattach same session id → rollover with packet → human | status + history + progress fingerprint | T01 | detect ≤5 min; recover without human |
| 2 | Chief unresponsive | ack timeout or flat fingerprint | pre-approved permissions; `delivery:'queue'` | recovery ladder doc 06 §9; Founder told in next briefing | ack row + report row | T02 | ack ≤2 min or escalate |
| 3 | Founder prompts Chief repeatedly without waiting | in-flight counter + rate rules | one in-flight per lane; state-delta rule; min gap | Governor DENY, anomaly signal; STAGNATION review if repeated | audit_log deny rows | T03 | zero duplicate effective instructions |
| 4 | Chief reports completion without evidence | tool rejects `done` with open criteria; verifier missing/failing evidence | trusted evidence tools; machine-checkable criteria | report returned with verifier findings; Chief resumed; scorecard updated | `hive.evidence` linked to SHA + exit code | T04 | zero accepted reports without evidence |
| 5 | Founder misjudges incomplete report | accept predicate requires verifier pass for every criterion | deterministic accept predicate in tool | acceptance reopened on later failing evidence; false-completion metric | re-run predicate | T05 | false-completion = 0 |
| 6 | Multiple Founder instances | orphan detector; one-in-flight index; lease conflicts | fencing token; session creation through `creating` lease | quarantine extra session, keep registered one, alert | `hive.agents` has one `hive-00-founder` row | T06 | exactly one active Founder |
| 7 | Duplicate tasks | fingerprint collision; similarity clusters | permanent fingerprint index + triage dedup | merge into canonical, close duplicate | `hive.finding_fingerprints.occurrence_count` | T07 | rediscovery rate tracked, no active duplicates |
| 8 | Conflicting file edits | scope-lease overlap; merge conflict; diff vs scope | scope leases, worktree per task, serialised merges | merge queue rejects; Chief re-sequences/rebases | diff paths ⊆ declared scope | T08 | zero unauthorised overlapping writes |
| 9 | Agent outside scope | diff vs declared scope; permission denials | permission config, path allow-list, Governor scope check | revert on branch, reject work, scorecard, alert protected attempts | audit_log + git diff | T09 | 100% blocked at boundary |
| 10 | Supervisor restart mid-operation | lease expiry; `supervisor.restarted` signal | outbox, idempotency keys, fencing | RECONCILE doc 06 §6.3 | outbox rows terminal or requeued | T10 | zero lost/duplicate sends |
| 11 | OpenCode server restarts | health `GET /api/info` failure; SSE disconnect | service restart policy (launchd) | reattach by stored id, reconcile history, resume turns [VERIFIED-SPEC: session.get] | `GET /api/session/{id}` 200, history intact | T11 | same session id, no recreation |
| 12 | Provider unavailable / quota | message `error.type='provider.quota'` [VERIFIED-LIVE: L5]; 429/5xx rates | circuit breaker + backoff; model routing review | caretaker mode; RECONCILE on return; human alert 15 min | error field cleared on retry | T12 | no failed turn counted as success |
| 13 | Context too large | `context_pct` per agent | compaction (`session.compact` exists [VERIFIED-SPEC]), task packets, ephemeral agents | turn-boundary rollover with continuity packet doc 07 §8 | new epoch + packet verified | T13 | no silent context loss |
| 14 | Executive memory inconsistent | nightly checker; version conflicts; hash-chain verify | single writer, optimistic concurrency, supersession | repair from events/audit; regenerate Core Memory | checker clean | T14 | no orphan/stale decisions |
| 15 | Task queue unbounded | ready depth/age metrics | cap 40, value gate, ageing to parked | park/cancel with reason; STAGNATION review | `registry.task_report` | T15 | ready backlog ≤40 |
| 16 | Agents busy, no progress | fingerprint unchanged while `running` [VERIFIED-LIVE: L4] | progress-based detection, not time-only | nudge, interrupt, reassign | fingerprint changed after nudge | T16 | detect ≤5 min |
| 17 | Repeated low-value work | journey delta per spend; capacity-mix breaches | value gate, mix quotas, anti-vanity rule | STAGNATION turn; park low-value lanes; reprioritise | `hive.v_journey_readiness` delta | T17 | activity without product delta recorded as such |
| 18 | Founder–Chief delegation loop | new instruction similar to prior failed; rework counters; lineage cycle | rework cap 2, state-delta rule, depth limit | Governor blocks, forces reframe/escalation | audit_log + instruction lineage | T18 | zero infinite loops |
| 19 | Specialist output unverified | author==verifier; missing review evidence | Governor requires author ≠ verifier for medium/high; existing MCP guard [VERIFIED-CODE: mcp/server.mjs:442-450] | task cannot ACCEPTED; verifier reassigned | `hive.evidence` verifier id | T19 | 100% independent verification |
| 20 | Machine sleeps / loses connectivity | wall-clock jump; heartbeat gap; provider unreachable (`pmset sleep=1` [VERIFIED-CODE]) | caffeinate assertion; deadlines on active time | RECONCILE on resume; wake delayed until provider reachable | active-time deadline recompute | T20 | no deadline corruption |
| 21 | Registry unavailable | health check; failing tool calls | Docker `unless-stopped` (R10, proposed); backups/WAL | hold state, backoff reconnect, RECONCILE; restore from backup if corrupt | container healthy + migrations present | T21 | no writes lost during hold |
| 22 | Stuck `CREATED` instruction when no Chief row | instruction `CREATED` with no outbox row; `postToChief` throw [VERIFIED-CODE: mcp/server.mjs:612-621] | write instruction + outbox in one txn; no direct post from tool | watchdog requeues; if still unresolved, dead-letter + alert | outbox row exists for every instruction | T23 | zero orphan CREATED rows |
| 23 | MCP servers failing / `wumi-hive` down | `GET /api/mcp` status check; 10 unrelated servers were failed at probe [VERIFIED-SPEC: mcp.list] | Phase 1 gate: `wumi-hive` must be connected; health check | fail-loud; DB-only caretaker with no sends; alert | `mcp.list` connected | T31 | no silent tool loss |
| 24 | Provider failure appears as idle | `error`/`finish:'error'` with `time.completed` set [VERIFIED-LIVE: L5] | completion predicate reads error/finish, never status alone | circuit breaker; mark turn FAILED, retry with backoff | predicate result | T12, T32 | no false COMPLETED |
| 25 | Docker restart policy `no` | container absent after daemon restart [VERIFIED-CODE: phase0-findings §d] | change to `unless-stopped` + healthcheck (human action) | launchd agent starts container; RECONCILE | `docker inspect` restart policy | T29 | auto-restart within 60 s |
| 26 | Stale `hive.sessions` | `GET /api/session/{id}` 404 while row `active` [VERIFIED-CODE: findings §c] | refresh registration from OpenCode list at startup; healthcheck covers :4131 too | mark stale, re-resolve by team/title, alert; never recreate | `ensure()` result | T33 | zero stale sends |
| 27 | tmux single point of failure | supervisor window closed / tmux server killed [VERIFIED-CODE: findings §f] | launchd is liveness path; tmux cosmetic | start-supervisor.sh can recreate window; launchd restarts process | launchd `KeepAlive` + lease | T29 | no dependence on tmux |
| 28 | SSE events lost while disconnected | gap in event seq on reconnect [VERIFIED-LIVE: L9] | never treat SSE as authoritative | `reconcile()` against message list; durable cursor + poll | message rows recovered | T34 | zero state loss from SSE gap |

## 2. Recovery ladder (shared, Chief/specialist)

1. **Nudge** — status prompt naming the unresolved INS id (`hive.signals` → Gateway send).
2. **Interrupt + continuation** — `session.interrupt` (verified 200 [VERIFIED-LIVE: L7]), then re-send with continuation flag.
3. **Restart and reattach** — restart server/pane via launchd, reattach the **same** session id, reconcile history.
4. **Rollover** — at turn boundary only, with continuity packet, epoch increment, identity unchanged (doc 07 §8).
5. **Human alert** — P1 escalation with evidence; default do-not-proceed.

Session history is never deleted. A fork is a last resort, recorded as a new epoch.

## 3. Degradation ladders

- **Provider outage** → circuit breaker opens; caretaker mode (deterministic modules continue: tracking, scans, digests; no new instructions); human alert after 15 min; RECONCILE on return.
- **Registry outage** → hold state, no sends, reconnect with backoff; agent tool calls fail and agents report blocked; RECONCILE on recovery.
- **Budget threshold 70/90/100%** → warn in digest → stop discovery sweeps → park low-priority objectives → only P0/P1 continues.
- **MCP `wumi-hive` not connected** → fail Phase 1 gate; DB-only mode, no sends.

## 4. Reliability targets

| Metric | Target |
|---|---|
| Lost instructions | 0 |
| Duplicate effective instructions | 0 |
| Chief stall detection | ≤5 min (progress-based), 2 h backstop |
| Supervisor failure detection | ≤2 min (lease expiry + stale heartbeat) |
| Recovery from supervisor restart | automatic, no human action |
| Recovery from machine reboot | automatic via launchd + Docker policy; no second Founder |
| False COMPLETED (idle-after-failure) | 0 |
| Accepted reports lacking verified evidence | 0 |
| Authority violations | 0 |
| Provider quota error misclassified as success | 0 |

## 5. Test cross-reference

Tests T01–T21, T23, T29, T31–T34 are defined in doc 14 with environment, steps, pass criteria and evidence capture. Live baseline: L5 (provider quota as idle), L7 (interrupt followed by prompt), L9 (SSE loss + reconciliation), L10 (prompt id dedup), L11 (cleanup) are already verified evidence for rows 24, 22, 28, 7 and cleanup respectively.
