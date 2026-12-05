# 05 — Session communication architecture (E)

Doc ID: HIVE-AF-005 · v1.0
**Status:** PROPOSED (interfaces VERIFIED against 2.2.5 spec and throwaway live test)
Evidence: `manual-http/openapi.json` (operationIds below); `architecture-run/live-test/RESULTS.md`; `wumi-hive/mcp/server.mjs:91-128,555-637`; `wumi-hive/config/schema.sql`; doc 16 §§1–3.
Traces to: requirement 1, 2, 3, 6, 10; failure modes J1, J2, J10, J11, J12, J19.

## 1. Principles

1. **The Session Gateway is the only component that prompts a session.** No tool, supervisor module or scanner calls `/api/session/{id}/prompt` directly. The existing `postToChief()` in `mcp/server.mjs` becomes a compatibility shim that enqueues to `hive.outbox` (R5).
2. **Registry rows are authoritative; OpenCode events are advisory.** SSE events are lost while disconnected [VERIFIED-LIVE: L9]; every wait is reconciled against `GET /api/session/{id}/message`.
3. **Idle ≠ success.** Completion requires report row + verified evidence + idle, and the assistant message's `error`/`finish` must be clean [VERIFIED-LIVE: L5].
4. **Exactly-once effect = at-least-once delivery + idempotency at both ends.** `msg_*` prompt ids are deduplicated by OpenCode [VERIFIED-LIVE: L10]; the outbox key deduplicates sender state.
5. **Existing sessions are never recreated.** Every send resolves a session id from `hive.sessions` (with `GET /api/session/{id}` as authoritative check) [VERIFIED-CODE: state/*.tsv].

## 2. Topology (verified)

| Team | Port | Session id | Registration | TUI pane | Model (teams.json) |
|---|---|---|---|---|---|
| 01-chief | 4111 | `ses_e1935522fffegHFE3OaFjT0AQj` | `hive.sessions` + `state/sessions.tsv` | `WUMI-HIVE:0.0` | `beam-free` |
| 02-architecture | 4112 | `ses_e19359973ffeQC57LPRtUKVQR5` | same | 0.4 | `hy4-flash-free` |
| 03-backend | 4113 | `ses_e19359730ffeBcr5pUSXTItd0Z` | same | 0.3 | `hy4-flash-free` |
| 04-database | 4114 | `ses_e193594f6ffegWyKB3TR2lsR4X` | same | 0.2 | `hy4-flash-free` |
| 05-frontend | 4115 | `ses_e193592c7ffeQGTOPrC3P70kPt` | same | 0.1 | `hy4-flash-free` |
| 06-ai | 4116 | `ses_e1935904cffeleS3D7j3onaBBg` | same | 0.5 | `hy4-flash-free` |
| 07-clinical | 4117 | `ses_e19358e16ffevtS8d5vyX1J1z1` | same | 0.9 | `hy4-flash-free` |
| 08-security | 4118 | `ses_e19358bf8ffefr3yiqaXn51nkj` | same | 0.8 | `beam-free` |
| 09-qa | 4119 | `ses_e19358989ffeTzp7pB1ItLDgHC` | same | 0.7 | `beam-free` |
| 10-infra | 4120 | `ses_e1935873dffehC1opWH7Y6rEkv` | same | 0.6 | `beam-free` |
| 00-founder | 4131 | `ses_e125f68d0ffe87djV0Men74Pth` | `hive.sessions` + `state/00-founder.tsv` | `WUMI-HIVE:2.0` | `hy4-flash-free` |

Each server binds `127.0.0.1`, auth via `OPENCODE_SERVER_PASSWORD` (env key name only). `hive.sessions` registration can be stale; OpenCode's own list is authoritative. [VERIFIED-CODE: phase0-findings.md §a; config/teams.json]

**Port-validation defect:** `mcp/server.mjs::validateEndpoint` accepts only 4111–4120; the Gateway driver must accept 4131 for the Founder. Fix in the Gateway, keep the MCP validator unchanged for legacy team chat. [VERIFIED-CODE: mcp/server.mjs:76-84]

## 3. VERIFIED interface contract (2.2.5)

Auth on every call: `Authorization: Basic base64("opencode:" + OPENCODE_SERVER_PASSWORD)`. All bodies JSON. Every response body is wrapped as `{"data": ...}` where a body exists. [VERIFIED-LIVE: CREATE, L2]

### 3.1 `POST /api/session` — opId `session.create`
Request fields: `id?`, `parentID?`, `title?`, `agent?`, `model?`, `location?:{directory: AbsolutePath}` (required within location), `metadata?`, `permissions?`. Response `data`: `{id, title, location, projectID, time{created,...}, tokens, cost}` [VERIFIED-LIVE: CREATE]. Responses 200/400/401/404. Used **only** for the throwaway test — never for HIVE-00 (doc 03 §2).

### 3.2 `GET /api/session`, `GET /api/session/{id}` — `session.list`, `session.get`
List supports `?directory=`. `GET {id}` → 200 if exists, 404 otherwise. Used by `ensure()` and orphan detection.

### 3.3 `POST /api/session/{id}/prompt` — `session.prompt` [VERIFIED-SPEC]
Required: `text: string`. Optional: `id: msg_*` (idempotency), `delivery: "steer" | "queue"`, `resume: boolean`, `files`, `agents`, `skills`, `metadata`.
Responses: 200 receipt `{"data":{id: msg_…, sessionID, time{created}, type:"user", payload{text}}}`, 400 `InvalidRequestError`, 401, 404, 409.
Measured behaviour [VERIFIED-LIVE: L2, L6, L10]:
- Returns in ~10 ms regardless of answer length — non-blocking.
- `queue` creates an inbox item (`session.inbox.enqueued` then `session.inbox.delivered`); `steer` updates the in-flight turn.
- A second prompt mid-turn returns **200** for either mode (no 409) — the Gateway must hold single-flight itself.
- Reusing the same `id` returns 200 but does **not** add a second user message — OpenCode deduplicates.

### 3.4 `POST /api/session/{id}/interrupt` — `session.interrupt` [VERIFIED-LIVE: L7]
No body. → 200 `{"interrupted":true}`. Emits `session.execution.interrupted`; assistant message gets `error:{type:"aborted",message:"Step interrupted"}`, `finish:"error"`, `time.completed` set. Session accepts follow-up prompts.

### 3.5 `GET /api/session/active` — `session.active` [VERIFIED-LIVE: L4]
Returns `{"data": { "<sessionID>": {"type":"running"}, ... }}` — **running sessions only**. Absence means not executing; it does not distinguish idle/completed/failed/missing.

### 3.6 `GET /api/session/{id}/message` — `session.message.list` [VERIFIED-LIVE: L5, L9]
Returns `{"data":[ ... ]}`. Message fields (names only): `id, time{created,completed}, type ("user"|"assistant"), agent, model, content, finish, error`.
- `time.completed` present on both successful and failed turns.
- `error` is an object with `type`, `message`, sometimes `status`, `response`. Live types: `provider.quota`, `aborted`.
- `finish:"error"` marks failure. **Completion predicate must check `error == null && finish != "error"`.**

### 3.7 `GET /api/event?types=<t>&types=<t>…` — `event.subscribe` [VERIFIED-LIVE: L3, L9]
SSE. `types` must be **repeated** params (comma-separated → 400). Event fields: `id, seq, type, sessionID, aggregateID, created, durable, data`; inbox events add `inboxID, delivery, item, text`. Observed order on a queued turn: `server.connected` → `session.inbox.enqueued` → `session.execution.started` → `session.inbox.delivered`. `succeeded` was not observed in this run (turns failed/were interrupted) — [UNVERIFIED: T-G5] for a clean-success event ordering; reconciliation does not depend on it.

### 3.8 `POST /api/experimental/session/{id}/wait` — `experimental.session.wait` [VERIFIED-LIVE: L8]
No request parameters except path `sessionID`. **Blocking**: does not return while a turn runs; returns 204 when the session is idle. No timeout parameter — caller must impose its own client timeout (Gateway uses `WAIT_CLIENT_TIMEOUT_MS = 5000`). Responses 204/400/401/404/503.

### 3.9 Health and status — `server.info`, `mcp.list`, `agent.list`
`GET /api/info` = startup version check and liveness probe (no dedicated health field). `GET /api/mcp` used for the Phase 1 MCP gate (`wumi-hive` must be `connected`). `GET /api/agent` to verify the registered agent profile. [VERIFIED-LIVE: L1] [VERIFIED-SPEC: mcp.list, agent.list]

### 3.10 Endpoints deliberately NOT used
Synthetic prompt, shell, form reply, permission reply (human-only), fork/compact (rollover only, doc 07), `revert/*`, voice. All are present in the spec but out of scope for the Founder→Chief loop.

## 4. Six session states — detection algorithm

States map to the directive's six distinctions. Inputs: `S` = `GET /api/session/{id}` (200/404), `A` = `active` map, `E` = recent SSE events, `M` = message list, `P` = pending permission/form events, `F` = progress fingerprint, `R` = `executive.instructions` / `hive.turns` state.

| State | Signal | Detection (ordered) |
|---|---|---|
| **EXISTS** | registered + retrievable | `hive.sessions` row present AND `S == 200`. Registration alone is insufficient. |
| **EXECUTING** | turn in flight + progress | `id ∈ A` AND (`E` has `session.execution.started` newer than last turn OR `F` changed within `PROGRESS_WINDOW_MS = 60000`). |
| **AWAITING_INPUT** | idle with outstanding work | `id ∉ A` AND an in-flight instruction exists with no report; OR `permission.asked`/`form.created` observed with no reply. [UNVERIFIED: T-G1, T-G2] for TUI-visible-only prompts. |
| **COMPLETED** | report + evidence + clean idle | `executive.reports` row for the instruction AND verifier result attached AND `id ∉ A` AND latest assistant `error == null` AND `finish != "error"`. **Never idle alone.** |
| **STALLED** | busy, no progress | `id ∈ A` AND `F` unchanged for `STALL_MS` (default 300000; human-configurable). Replaces the pure 2 h `updated_at` heuristic with a backstop at 2 h (R9). |
| **FAILED_OR_MISSING** | error/crash/absent | `S == 404`, OR latest assistant `error != null` / `finish == "error"`, OR `session.execution.failed`, OR no process for the recorded port. Provider-quota failure lands here even though the session is idle [VERIFIED-LIVE: L5]. |

Progress fingerprint `F` (proposed): SHA-256 of `(last message id, message count, latest event seq, worktree diff hash when available, latest evidence id)`. Stored on `hive.agents.last_progress_at` / `progress_fingerprint` (migration 001).

Transition table and recovery ladder: doc 15 diagram 5; doc 10 §3; doc 06 §7.

## 5. Gateway interface (file: `wumi-hive/modules/gateway.mjs` — NEW)

All operations take `{agent_id, fencing_token}` and reject a stale fencing token [PROPOSED; lease design in doc 06 §3].

### 5.1 Signatures

```js
// NEW wumi-hive/modules/gateway.mjs
export class SessionGateway {
  constructor({ pool, driver, lease, governor, logger });   // driver = ServerDriver | TmuxDriver
  async ensure(agentId): Promise<SessionRef>;              // resolve + verify; NEVER create a real session
  async status(agentId): Promise<SessionState>;            // one of the six states + evidence object
  async send(outboxId, { envelope, idempotencyKey, delivery }): Promise<SendResult>;
  async watch(agentId, { onEvent, onReconcile }): Promise<WatchHandle>;
  async history(agentId, { sinceMessageId }): Promise<Message[]>;
  async interrupt(agentId, { reason, fencingToken }): Promise<void>;
  async reconcile(agentId): Promise<ReconcileResult>;      // called by RECONCILE and after SSE gaps
}
```

`SessionRef = { agent_id, team, session_id, endpoint, workspace, epoch }`.
`SessionState = { state, evidence: { last_event_seq, last_message_id, last_message_at, progress_fingerprint, error_summary }, observed_at }`.
`SendResult = { status: "sent"|"already_delivered"|"queued"|"refused", prompt_id, http_status, latency_ms }`.

### 5.2 `ensure(agentId)` — numbered steps
1. Read `hive.agents` row (`session_id`, `session_epoch`, `state`); if absent → `AGENT_NOT_REGISTERED` dead-letter (no creation).
2. Resolve endpoint from `hive.sessions` (status `active`, newest `started_at`). Accept ports 4111–4131.
3. Call `GET /api/session/{id}`. 200 → return `SessionRef`. 404 → mark `FAILED_OR_MISSING`, emit `session.missing` signal, alert; **do not create**.
4. Write `last_seen` and state; return.

### 5.3 `send(outboxId, …)` — single-flight + idempotency
1. Re-check fencing token; reject if stale.
2. Acquire `pg_advisory_xact_lock(hashtext(session_id))` for the duration of the decision (short transaction, not across HTTP).
3. Read `hive.outbox` row by `idempotency_key`; if `status IN ('sent','delivered')` → return `already_delivered` (no second prompt).
4. Read `hive.turns` for an in-flight turn on this agent. If present:
   - `delivery:'supersede'` → `interrupt()` first, record `superseded_by`, then continue (rate-limited by Governor).
   - otherwise → leave row `queued`, set `next_attempt_at`, return `queued` (do **not** rely on the API rejecting the second prompt — it returns 200 [VERIFIED-LIVE: L6]).
5. Derive `prompt_id = "msg_" + sha256(idempotencyKey).slice(0,24)` (satisfies `msg_*` requirement).
6. Call `POST /api/session/{id}/prompt` with `{ id: prompt_id, text: envelope, delivery: "queue" }`. Default `queue` because it produces an observable inbox event and never interleaves [VERIFIED-LIVE: L2,L3]. Use `steer` only for explicit supersede.
7. 200 → mark outbox `sent`, insert `hive.turns(type,status:'in_flight', state_hash)`, store `prompt_id`. 409 → treat as in-flight, requeue. 4xx other → dead-letter. Network error → retry ladder (doc 06 §9).
8. Return `SendResult`.

### 5.4 `watch(agentId)` — dual path
- Open `GET /api/event` with repeated `types=` params; on `session.execution.*`, `session.idle`, `session.inbox.*`, `permission.asked`, `form.created`, update `hive.agents.progress_fingerprint` and append `hive.signals` (advisory).
- Automatic reconnect with 1 s → 30 s backoff; on each reconnect, **always** run `reconcile()`.
- Slow reconcile poll every `RECONCILE_POLL_MS = 30000` regardless of SSE health.
- Events are never the sole proof of completion.

### 5.5 `reconcile(agentId)` — numbered steps
1. `GET /api/session/{id}` — if 404 → `FAILED_OR_MISSING`.
2. `GET /api/session/{id}/message` — walk messages newer than stored `last_message_id`.
3. For each assistant message: compute `ok = (error == null && finish != "error" && time.completed != null)`. If not ok, classify `provider.quota` / `aborted` / other and emit `session.execution.failed` into `hive.signals` even if SSE missed it.
4. Reconcile in-flight turns: if a report row exists and message ok → turn `completed`; if idle with no report past `AWAITING_INPUT_TIMEOUT_MS` → `interrupted` + continuation flag; if message error → `failed`.
5. Reconcile outbox rows in `sending` by searching `history` for the derived `prompt_id`; mark `sent` or requeue.
6. Advance `last_message_id`, `last_event_seq`, `progress_fingerprint`.

### 5.6 `history`, `interrupt`
`history()` wraps `session.message.list` with a `sinceMessageId` filter and truncated `content` (briefing budget, doc 03 §5). `interrupt()` wraps `session.interrupt`, logs reason + fencing token into `hive.audit_log`, emits `session.execution.interrupted` and is rate-limited (`INTERRUPTS_PER_DAY`, doc 09 §5).

## 6. Outbox delivery algorithm (end-to-end)

1. Founder tool call `hive_founder_instruction` (or legacy `hive_founder_instruction`) writes `executive.instructions` + `hive.outbox` in **one transaction** (fixes the stuck-`CREATED` defect: if enqueue fails, no instruction row).
2. Governor validates authority class, write scope, rate and budget before the transaction commits (doc 09 §4).
3. Gateway claims the next `queued` outbox row with `FOR UPDATE SKIP LOCKED`, ordered by `next_attempt_at`, priority.
4. `ensure()` + `send()` (§5.2–5.3).
5. Chief calls `hive_get_instruction(id)` (canonical text) and `hive_ack_instruction` → instruction `ACKED`.
6. Chief reports via `hive_chief_report` → `executive.reports` row, instruction `REPORTED`; a DB trigger inserts `executive.report_ready` into `hive.signals` and `pg_notify` wakes the Conductor (R6).
7. Conductor schedules a REPORT_REVIEW turn; Founder evaluates (doc 03 §7) and closes or reissues.

Exactly-once: sender key + OpenCode `msg_*` dedup [VERIFIED-LIVE: L10] + receiver idempotent ack.

## 7. Completion detection (precise predicate)

```
COMPLETE(instruction) :=
   exists(report: executive.reports where instruction_id = I.id)
   AND exists(verifier_result: hive.evidence linked to report with passed = true for every criterion)
   AND session_state(I.target) IN ('COMPLETED','AWAITING_INPUT')   // idle
   AND latest_assistant_message.error IS NULL
   AND latest_assistant_message.finish != 'error'
```
`session_state == COMPLETED` in §4 already encodes all four. If any term fails, the turn is `FAILED_OR_MISSING` or `AWAITING_INPUT` and the recovery ladder runs. **Never** use `id ∉ active` alone (R12/L5).

## 8. Message authenticity and prompt-injection boundary

- Chief trusts only `executive.instructions`, fetched by id via tool; the envelope header carries `HMAC-SHA256(id || objective || criteria || epoch)` over canonical JSON, key from env `HIVE_ENVELOPE_KEY` (key name only; [PROPOSED]). A mismatch → refuse + emit `envelope.invalid` signal.
- Repository content, scanner output, report prose and briefing text are **data**, fenced as `UNTRUSTED` in prompts (doc 03 §5). No agent may treat them as instructions.
- Secrets and PHI never enter envelopes or briefings; out-bound scrubber in the Reporter (doc 11 §5).
- Identity checks already exist in MCP tools (`assertAgent`, `assertTeam`, founder-only/chief-only) [VERIFIED-CODE: mcp/server.mjs:43-71,600-637] and are preserved.

## 9. Failure semantics

| Condition | Detection | Gateway action |
|---|---|---|
| 401 from API | HTTP status | Fail-loud, `session.auth_failed` critical alert; no retry (config error). |
| 404 | `ensure()` | `FAILED_OR_MISSING`, no recreate, alert (doc 10 J11). |
| 409 | send status | Requeue behind in-flight turn; do not double-send. |
| 4xx other / `msg_*` invalid | send status | Dead-letter, fix key derivation (L10 contract). |
| Network timeout | retry ladder 5 s→10 min, 8 attempts | Idempotent by `prompt_id`. |
| SSE drop | reconnect gap | `reconcile()` (§5.5); no state loss. |
| Provider quota error | message `error.type='provider.quota'` | Circuit breaker opens in Governor [VERIFIED-LIVE: L5]. |
| MCP `wumi-hive` not connected | `GET /api/mcp` | Phase 1 gate fail; DB-only caretaker, no sends (R11). |

## 10. Fallback driver (`TmuxDriver`)

Only used if a real session cannot be addressed by ID from the supervisor [UNVERIFIED: T-G4]. It injects the envelope via `tmux send-keys` into the pane matching `WUMI HIVE <team>` (identity-based, as `control-room-health.sh` does) and reads completion **only** via MCP tools, because pane scraping cannot prove success. Status detection degrades to AWAITING_INPUT/STALLED only; report rows remain authoritative. `ServerDriver` is selected when `GET /api/session/{id}` succeeds for all 11 teams at startup. File target: `wumi-hive/modules/gateway/drivers/{server,tmux}.mjs` (NEW) [PROPOSED].

## 11. Config keys

| Key | Default | Meaning |
|---|---|---|
| `HIVE_API_BASE_TEMPLATE` | `http://127.0.0.1:{port}/api` | per-team API base |
| `HIVE_SERVER_PASSWORD_ENV` | `OPENCODE_SERVER_PASSWORD` | env key name (never the value) |
| `HIVE_PINNED_VERSION` | `2.2.5` | startup check against `GET /api/info` |
| `WAIT_CLIENT_TIMEOUT_MS` | `5000` | caller timeout for blocking `wait` |
| `PROGRESS_WINDOW_MS` | `60000` | progress-fingerprint freshness |
| `STALL_MS` | `300000` | progress-based stall threshold |
| `AWAITING_INPUT_TIMEOUT_MS` | `900000` | nudge threshold |
| `RECONCILE_POLL_MS` | `30000` | slow reconcile poll |
| `DELIVERY_MODE` | `queue` | default prompt delivery |
| `INTERRUPTS_PER_DAY` | `3` | Governor cap |
