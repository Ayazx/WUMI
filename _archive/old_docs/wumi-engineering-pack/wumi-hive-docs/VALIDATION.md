# WUMI HIVE — validation record (2026-11-17)

Every claim below was executed. No inference from configuration alone.

| Check | Command / tool | Result |
|---|---|---|
| Backup mirror integrity | `git fsck` on 3 mirrors | 0 errors each |
| Backup completeness | file counts src vs backup | 8827/8827, 197/197, 422/422 |
| Backup restore | `git clone <mirror>` + checkout HEAD | launchpad HEAD `6ba6982`, `src/pages/Index.tsx` present |
| Backup SHA-256 | `shasum` of a dirty launchpad file | identical in source and backup |
| Website baseline | curl + sha256 of 6 routes; 6 PNGs in backup | home/security/about/contact/request-demo captured; `/signin` is 404 |
| 10 servers | `opencode api --server :4111..4120 get /api/info` | 10/10 responded with distinct PIDs |
| 10 agents + sessions | `hive_list_agents`, `hive_register_*` | 10/10 registered; models beam-free / hy4-flash-free |
| Worktree isolation | `git worktree add` on 14 branches | 14 created; both main repos `git status` = 0 |
| Cross-session delivery | `hive_send_message` 01-chief → 09-qa | status `delivered`, attempts 1, message text observed in QA session |
| Persistence | `select * from hive.messages` | row with status, attempts, timestamps, recipient team |
| Subagent-style routing | sender `qa-test-engineer` (09-qa) → 04-database | delivered to target team's primary, which delegates |
| Task delegation | `hive_assign_task` to 04-database | task row + delivered message |
| Review routing | `hive_request_review` 10-infra → 08-security | review task + delivered message |
| Blocker escalation | `hive_report_blocker` about CI secret | critical task + delivered to 01-chief |
| Decision record | `hive_record_decision` | append-only row with author/scope/rationale |
| Broadcast | `hive_broadcast` from 01-chief | 9/9 active teams delivered |
| Session recovery | killed 10-infra server, restarted, sent message | new PID, routing delivered |
| Website freeze gate | `scripts/check-website-freeze.sh` | PASS (349 tracked files + 5 live routes) |

## Known limits

- Delivery uses the OpenCode CLI rather than a raw HTTP header because standalone-server auth uses an undocumented header form; the CLI is the documented client and performs the real API call.
- The MCP server process was restarted once during implementation; the failed first delivery (3 retries) is retained in `hive.messages` as evidence, not deleted.
- Subagent nesting and concurrency were not load-tested. No claim is made beyond primary sessions plus task-driven subagents.
- Supabase Realtime publication is enabled on `hive.messages` and `hive.tasks`; no browser client subscribes yet.


## Post-reset registry note (directive 003)

Local `db reset` during the sync milestone truncates all `hive.*` tables. Sessions and agent
definitions survive in their config files and the visible control room keeps working; the message
history does not. `scripts/hive-healthcheck.sh` reports `delivered messages: 0/0` after a reset —
this is an empty registry, not a delivery failure. Agent rows were restored from `config/teams.json`.
A durable HIVE registry outside the product DB remains a known infrastructure improvement, not a
blocker for product work.
