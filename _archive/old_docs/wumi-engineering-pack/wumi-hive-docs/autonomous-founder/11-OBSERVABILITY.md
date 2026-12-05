# 11 — Observability and control room (K)

Doc ID: HIVE-AF-011 · v1.0
**Status:** PROPOSED (existing surfaces VERIFIED)
Evidence: `wumi-hive/scripts/{control-room-health,hive-healthcheck,check-website-freeze,start-supervisor}.sh`; `docs/{CONTROL-ROOM,VALIDATION,MASTER-006-OPERATING-BASELINE}.md`; `config/{registry_schema,cycles_schema}.sql`; `mcp/server.mjs:654-667`; migration 006 views.
Traces to: requirement 10; directive §10/§12K.

## 1. What exists today (reuse; do not replace)

| Surface | What it does | Evidence |
|---|---|---|
| tmux `WUMI-HIVE` | 10 agent panes + `founder` window + `supervisor` window; pane titles carry team identity | [VERIFIED-CODE: scripts/launch-control-room.sh, start-founder-window.sh, start-supervisor.sh] |
| `scripts/control-room-health.sh` | verifies 10 panes **by identity** (tmux reorders panes) and checks each pane's `--session`/port | [VERIFIED-CODE] |
| `scripts/hive-healthcheck.sh` | checks 10 servers on 4111–4120 via `/api/info`, message delivery count, website freeze gate; **does not check :4131** | [VERIFIED-CODE] |
| `scripts/check-website-freeze.sh` | tracked-file SHA-256 manifest + 5 live routes, Cloudflare cfemail normalised | [VERIFIED-CODE] |
| `state/*.pid`, `state/*.log` | per-server pidfiles and logs | [VERIFIED-CODE] |
| `registry.task_report`, `registry.active_cycle` | SQL views for tasks and the active cycle | [VERIFIED-DB] |
| `hive_exec_status` MCP tool | snapshot of 10 instructions, reports, escalations, memory keys | [VERIFIED-CODE: mcp/server.mjs:654-667] |
| `registry.cycles.heartbeat_at` | liveness signal, **no alert today** | [VERIFIED-CODE: findings §f] |

Gap: no status view of the six session states, no executive digest, no metrics, no alerting, no stale-heartbeat alarm, no :4131 check.

## 2. New surfaces

| Surface | File | Content |
|---|---|---|
| `hive status` | `scripts/hive-ctl.sh` (NEW) | one-screen status view (§3) |
| `hive explain <id>` | `scripts/hive-ctl.sh` | traces any INS/TSK/DEC/FND to evidence, events and audit rows |
| `hive report` | `scripts/hive-ctl.sh` | on-demand digest |
| `hive directive` / `hive approve|deny ESC-n` | `scripts/hive-cli.mjs` (NEW) | signed human events into `hive.signals` |
| tmux `exec` window | extend `launch-control-room.sh` | panes: organisation board, Founder decision feed, instruction/report ledger, escalation queue, metrics ticker |
| daily digest | `modules/reporter.mjs` (NEW) | §4 template |
| metrics endpoint | none in baseline | SQL views in migration 006; optional HTTP endpoint later |

## 3. Status view (`hive status`)

```
WUMI HIVE — <UTC timestamp> — supervisor lease: <holder> token <n> (expires <t>)
Founder :4131  ses_…Pth   <STATE>  epoch 1  turns today 3/24
Chief   :4111  ses_…AQj   <STATE>  in-flight INS-0142 (age 00:04)
Specialists: 02 <STATE> · 03 <STATE> · 04 <STATE> · 05 <STATE> · 06 <STATE> ·
             07 <STATE> · 08 <STATE> · 09 <STATE> · 10 <STATE>
Objectives: OBJ-0031 ACTIVE — key result 2/5 — journey RM2-P1 3/8 rungs
Instructions: 2 in flight · 1 reported awaiting review · 0 dead letters
Work: registry.tasks CLOSED 1 · IN_PROGRESS 0 · READY 0 · CREATED 4 (2 stale >7d)
Escalations: 1 PENDING (G-85, class C, due +2d)
Journey readiness: 0.42 (+0.06 this week)   Spend today: $x / cap $y (70%)
Signals: last seq 142 · stale heartbeat? NO · SSE reconnect count 1
```
States are the six from doc 05 §4, computed from `hive.v_agent_states`, `GET /api/session/active` and message reconciliation — never from registration alone. [VERIFIED-LIVE: L4, L5]

## 4. Executive digest template (one page)

```
# Wumi executive digest — YYYY-MM-DD
**Headline:** <one sentence, product outcome first>
**Journey readiness:** <score> (Δ <n>) — stages moved: <ids with e2e refs>
**Accepted this period:** <objective> — evidence <evd ids> — <journey delta>
**In flight:** <INS ids, ages, owners>
**Blocked / failed:** <ids + reason + recovery step>
**Decisions:** <count class A>; class B: <list>; class C pending: <ESC ids>
**Risks:** <top 3 from hive.risks>
**Spend / quotas:** <day/week vs cap; warn level>
**Anomalies:** loop-guard trips <n>, stalls <n>, dead letters <n>, SSE gaps <n>
Every claim carries an evidence id; activity with no product delta is recorded as such.
```

## 5. Metrics defined as SQL

| Metric | SQL | Source |
|---|---|---|
| Agent state | `select id, team, state, last_progress_at, progress_fingerprint from hive.v_agent_states` | 006 |
| Instructions by state | `select coalesce(state,status) s, count(*) from executive.instructions group by 1` | 003 |
| Reports awaiting evaluation | `select count(*) from executive.reports r join executive.instructions i on i.id=r.instruction_id where coalesce(i.state,i.status)='REPORTED' and r.verifier_result is null` | 003 |
| Escalation queue | `select id, class, status, deadline from executive.escalations where status='PENDING'` | 003 |
| Journey readiness | `select * from hive.v_journey_readiness` | 006 |
| Outcome: accepted objectives / week | `select count(*) from executive.objectives where state='COMPLETED' and updated_at > now()-interval '7 days'` | 003 |
| False-completion rate | `select count(*) filter (where evidence_passed=false)::numeric / nullif(count(*),0) from executive.reports` | 003/002 |
| Instruction→acceptance time | `select avg(extract(epoch from r.accepted_at - i.created_at)) from executive.reports r join executive.instructions i on i.id=r.instruction_id` | 003 |
| Rework rate | `select avg(review_cycles) from registry.task_report` | existing view |
| Spend per accepted objective | `select sum((payload->>'usd')::numeric) from hive.signals where type='inference.spend' and created_at > now()-interval '7 days'` | 001 |
| Capacity mix | `select lane, count(*) from registry.tasks where updated_at > now()-interval '30 days' group by 1` | existing |
| Stall incidents / recovery time | `select count(*), avg(extract(epoch from ended_at-started_at)) from hive.turns where status in ('INTERRUPTED','TIMED_OUT')` | 002 |
| Dead letters | `select count(*) from hive.dead_letters` | 001 |
| Rediscovery rate | `select * from hive.v_rediscovery_rate` | 006 |
| Ready backlog depth / age | `select count(*), max(now()-created_at) from registry.tasks where current_state='READY'` | existing |
| Founder no-decision rate | `select count(*) filter (where status='CLOSED_NO_DECISION')::numeric / nullif(count(*),0) from hive.turns where agent_id='hive-00-founder'` | 002 |
| Loop-guard trips | `select count(*) from hive.signals where type='loop_guard.tripped'` | 001 |
| Heartbeat freshness | `select now()-heartbeat_at as age from registry.active_cycle` | existing |
| Audit chain head | `select seq, hash from hive.audit_log order by seq desc limit 1` | 002 |

All metrics are registry-derived; none is computed from agent prose.

## 6. Alert tiers and channels

| Tier | Triggers | Channel |
|---|---|---|
| **Info** | daily digest, accepted objectives, journey deltas | digest only |
| **Warn** (digest + control-room highlight) | budget 70/90%, backlog >40, stale session, repeated suppression hits, SSE reconnect | digest + exec pane |
| **Critical** (immediate push) | class C/D escalation waiting; Founder/Chief unrecoverable; supervisor down (lease/heartbeat stale >2 min); provider outage >15 min; registry down; protected-path attempt; audit-chain break; budget 100%; charter hash mismatch | Notifier (pluggable: desktop notification / email / chat webhook) |

Notifier channel is an unresolved human decision (doc 17 D-09). No credentials are added by this assignment; the notifier uses env key names only.

## 7. Implementation order

1. Extend `hive-healthcheck.sh` to check :4131 and the six-state view (Phase 1).
2. Add `hive status` + 006 views (Phase 2).
3. Add digest + `hive explain` (Phase 3).
4. Add metrics ticker + alert tiers + stale-heartbeat alarm (Phase 5).
5. Web view is explicitly out of baseline scope.
