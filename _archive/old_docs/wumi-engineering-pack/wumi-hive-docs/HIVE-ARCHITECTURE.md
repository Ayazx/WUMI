# WUMI HIVE — architecture (as built, 2026-11-17)

## What exists

| Layer | Implementation | Verified |
|---|---|---|
| Ten independent servers | `opencode serve --hostname 127.0.0.1 --port 4111..4120`, one per team workspace | 10/10 `/api/info` reachable; PIDs in `state/*.pid` |
| Ten persistent primary agents | global definitions `~/.config/opencode/agents/hive-*.md`; one session per team, agent + model set at creation | 10 agents + 10 sessions registered in `hive.agents` / `hive.sessions` |
| Isolated workspaces | `workspaces/<team>/CONTEXT.md` + per-team git worktrees on branches `hive/<team>` | 14 worktrees; both main repos stayed clean |
| Communication bus | `mcp/server.mjs` registered globally as `wumi-hive` via V2 `mcp.servers` | 11 tools listed; `opencode mcp list` connected |
| Persistence | local Supabase Postgres schema `hive` (5 tables), Realtime publication on messages/tasks | 10 agents, 10 sessions, messages with delivery state |
| Delivery | native `opencode api --server <endpoint> post /api/session/{id}/prompt` through `OPENCODE_PASSWORD` | message text observed in target session's message list |
| Website protection | 0600 backup + 349-file sha256 manifest + 6 route captures + `scripts/check-website-freeze.sh` | PASS with Cloudflare email-cipher normalization |

## Message flow

1. `hive_send_message` writes a row with a caller-supplied `request_id` (idempotent replay returns the existing row).
2. It resolves the target team to an endpoint + session ID from `hive.sessions`.
3. It POSTs to that session's OpenCode API. Only a 2xx sets `status='delivered'` and `delivered_at`.
4. Failure retries twice with bounded backoff; after three failures the row is `failed` with `last_error`.
5. Writing a row is never reported as delivery. `hive_get_messages` acknowledges reads.

`hive_broadcast`, `hive_assign_task`, `hive_request_review` and `hive_report_blocker` all go through the same sender, so every primitive has the same delivery semantics.

## Models (per the founding directive)

- `opencode/beam-free` — coordination, triage, infrastructure, security review (fast, cheap lanes).
- `opencode/hy4-flash-free` — architecture, backend, database, frontend, AI, clinical, QA (engineering lanes).

## Security caveat (review finding 002-F2)

RLS is enabled on all `hive.*` tables, but the policies only grant to `service_role`; the bus connects
as a local superuser, which bypasses RLS. Cross-team isolation is enforced by `assertTeam`/
`assertAgent` and explicit `WHERE team = caller.team` clauses in the MCP tools, **not by PostgreSQL
RLS**. Any process holding the local DSN can read every team's rows. This is acceptable only because
the DSN is a 0600 local file and all agents run as one OS user. It must not be described as
RLS-enforced isolation; a future non-superuser role plus GUC-keyed policies would close it.

## Boundaries

- `hive` schema is **local only**, never a product migration and never applied to the hosted demo project.
- No production deploy, DNS, credential rotation, destructive DB action or public-website edit is permitted by HIVE without human approval.
- The Wumi Engineering Constitution in `wumi-platform/docs/constitution/` remains the single source of truth. HIVE docs describe the organization, not a competing product plan.
- Subagent nesting/concurrency: OpenCode exposes subagents to primary sessions; the number is task-driven. No claim is made about unlimited nesting — it has not been load-tested.

## Operations

```
wumi-hive/scripts/start-servers.sh          # idempotent: skips live PIDs
wumi-hive/scripts/discover-sessions.sh      # maps team -> session from the API
wumi-hive/scripts/check-website-freeze.sh   # source + live route regression gate
opencode mcp list                            # wumi-hive must show connected
```

Server auth: standalone servers use `OPENCODE_SERVER_PASSWORD`; the bus uses `OPENCODE_PASSWORD`.
Both come from `wumi-hive/.env` (0600). No credential is in OpenCode config, Git or logs.

## Correction — registry location (MASTER-006)

The first durability change placed the registry in a separate **database in the Supabase cluster**.
Measured result: `supabase db reset` dropped that database too. It is now in a dedicated Docker
container `wumi-hive-registry` (port `64330`, named volume `wumi-hive-registry`). Verified: after a
product `db reset`, registry tasks and agent registrations were still present. `.env`,
`scripts/hive-healthcheck.sh` and `scripts/restore-hive-registry.sh` point at the dedicated container.
The earlier separate-database design is recorded here as a failed assumption, not silently replaced.

## HIVE-00 — AI Founder (MASTER-009, 2026-11-18)

New persistent identity `hive-00-founder` (agent definition in `~/.config/opencode/agents/`,
workspace `workspaces/00-founder/`, server `127.0.0.1:4131`, session recorded in
`state/00-founder.tsv`). It is separate from HIVE-01 and has its own executive memory tables in the
durable registry database: `executive.state`, `state_events`, `decisions`, `instructions`, `reports`,
`escalations`. MCP tools grew from 15 to 21 and now include:
`hive_exec_state_get/set`, `hive_founder_instruction` (records + actually prompts the Chief session
through the OpenCode API), `hive_chief_report`, `hive_founder_escalation`, `hive_exec_status`.

Founder-to-Chief communication is a real session prompt, not a task row: the tool posts to the
Chief's existing session ID on its server; the Chief's message history contains the prompt, and the
instruction row is marked DELIVERED. Reviewer-only gates remain in force; the Founder cannot approve
its own instruction and reserved human decisions go through `hive_founder_escalation`, which performs
no restricted action.

### Acceptance evidence (honest statuses)

| Test | Status | Evidence |
|---|---|---|
| 1 persistent Founder identity | PASS | session on :4131, identity/memory recovered from registry |
| 2 real Founder→Chief prompt | PASS | 2 instructions DELIVERED; Chief session message history contains them |
| 3 Chief-driven specialist orchestration | PARTIAL | Chief processed first instruction with tool calls; no new specialist assignment before its provider hit `free-limit`; model switched to hy4-flash-free and resend delivered, outcome pending |
| 4 Founder evaluation + continuation | PASS | Founder diagnosed the stall, switched the Chief model, issued a specific follow-up with acceptance criteria |
| 5 autonomous multi-stage operation | NOT PROVEN | two human prompts were used to trigger Founder cycles |
| 6 restart recovery | NOT PROVEN | identity/session persisted to files; restart drill not executed |
| 7 human escalation boundary | NOT PROVEN | tool implemented, no simulated escalation executed |
| 8 MASTER-008 execution | IN PROGRESS | instruction delivered, Chief report not yet received |

### Operational limits

Local machine, OpenCode servers and model-provider quota must be available. A powered-off machine
cannot run a local agent. `beam-free` hit a free-usage limit during this cycle; the Chief session was
switched to `hy4-flash-free`. Continuous operation is bounded by provider availability; no claim of
indefinite autonomy is made.

### MASTER-009 acceptance update (2026-11-19)

| Test | Status | Evidence |
|---|---|---|
| 3 Chief-driven specialist orchestration | PASS (with stall caveat) | Chief produced MASTER-008 doc + test, filed `hive_chief_report` (`4d798e3f...`) after an earlier provider free-limit stall and model switch |
| 4 Founder evaluation + continuation | PASS | Founder accepted report, recorded decision `40a3d74b...`, issued instruction `f1b31fe8...` delivered to the same Chief session |
| 5 Autonomous multi-stage operation | PARTIAL | Report → evaluation → next instruction happened without a human prompt; each Founder cycle is still started by an orchestrator prompt |
| 6 Restart recovery | PASS | All 11 OpenCode servers restarted; session IDs and identities preserved; three instructions remained unique (idempotency keys); registry intact |
| 7 Human escalation boundary | PASS | `hive_founder_escalation` created PENDING escalation for G-82/G-68; no restricted action performed; unrelated work continued |
| 8 MASTER-008 execution | IN PROGRESS | Discovery accepted; G-27 joined E2E instruction delivered; documentation is not a substitute for the E2E gate |

### Durable registry DSN defect found and fixed (2026-11-19)

The 10 long-running HIVE servers inherited `HIVE_DATABASE_URL=...:64322` (product DB) at startup;
only the newer Founder server used the dedicated `:64330` container. Chief reports were therefore
written into the reset-prone product DB. Fixed by pinning `HIVE_DATABASE_URL` explicitly in all 11
workspace `opencode.json` files, making `scripts/start-servers.sh` preserve the real port map
(4111–4120, Founder 4131), reconciling 6 reports / 1 task / 1 event into `:64330`, and restarting
all servers. Verified: 11 live MCP processes point to `:64330`; a Chief write landed in `:64330`;
a product `npx supabase db reset` left the HIVE registry and executive state intact.
