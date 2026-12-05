# 21 — Autonomy completion baseline (reconciliation)

Doc ID: HIVE-AF-021 · v1.0 · Status: REBASELINED 2026-11-25 (all facts re-verified, not inherited)

## 0. Canonical repository

Session cwd `/Users/mac/Founder-OS/WUMI-HIVE` is an empty scaffold (only `config/`, `logs/`, `orchestrator/`, `registry/`). Canonical repo is **`/Users/mac/Founder-OS/WUMI/wumi-hive`**. All work below is in that repo.

Git: branch `main`, HEAD `6b88fb5`. `scripts/supervisor.mjs` modified (uncommitted, pre-existing). Untracked: `config/migrations/`, `config/founder-permissions.proposed.json`, `docs/af-implementation/`, `docs/autonomous-founder/`, `modules/`, `scripts/hive-status.mjs`, `scripts/lanes/`, `state/`, `tests/`, four lane workspaces. No commit, no branch, no stash, no deletion of untracked work.

## 1. Live reconciliation (read-only)

| Item | Verified value | Evidence |
|---|---|---|
| Supervisor | PID **32772**, `node scripts/supervisor.mjs --interval-ms 60000`, tmux `WUMI-HIVE:supervisor:0`. Env: `HIVE_DATABASE_URL` present (DSN redacted); **no `AF_*`, no `OPENCODE_SERVER_PASSWORD`**. Loaded code is pre-Phase-2. | `ps aux`, `ps eww -p 32772`, `tmux list-panes -a` |
| OpenCode CLI / servers | CLI 2.3.2; all **11 servers 2.3.2** (:4111–4120, :4131). Basic auth via `opencode:<password>`. | `opencode --version`, `GET /api/info` on each port |
| tmux | `WUMI-HIVE` (hive:10 panes + supervisor:1), `nvim1`, `wumi`. | `tmux ls`, `tmux list-panes -a` |
| Founder session | `ses_e125f68d0ffe87djV0Men74Pth`, agent `hive-00-founder`, model `hy4-flash-free`, title `HIVE-00 AI Founder`, outcome `succeeded`, last update 2026-11-18T21:24:42Z. | `GET /api/session/<id>` :4131 |
| Chief session | `ses_e1935522fffegHFE3OaFjT0AQj`, agent `hive-01-chief`, model `hy4-flash-free`, title `WUMI HIVE 01-chief`, outcome **`failed`**, last update 2026-11-24T20:25:17Z. Live model differs from registry row (`beam-free`). | `GET /api/session/<id>` :4131 |
| Real session interaction | **None.** Neither Founder nor Chief was prompted or modified in this session. | this run |
| MCP tools | `wumi-hive` server visible on :4131; `tools.webmcp.browser_*`, Supabase, wumi-hive tools available in harness. Tool catalog is partial by design. | `tools.opencode.models`, live SSE probe |
| Registry DB | container `wumi-hive-registry`, host :64330, DB `postgres`, `postgres:17`, separate from product DB. | `docker ps`, `psql` |
| Product DB | `supabase_db_wumi-health` :64322, healthy, **untouched**. | `docker ps` |
| Migration state | **001–003 NOT applied** (`hive.signals`, `hive.outbox`, `hive.audit_log`, new `hive.agents` columns absent). **004 NOT applied** (`hive.findings` absent). | `information_schema.tables/columns` |
| Registry counts (hive-status source) | instructions 3, reports 7, pending escalations 1, `registry.tasks` 11, `registry.events` 68, active cycle 1. `af_ready:false`. | `evidence/autonomy-completion/autonomy-status-live.json` |
| Raw schema counts | `hive.tasks` 5, `hive.messages` 788, `hive.sessions` 15, `hive.agents` 15 (different tables; do not conflate with `registry.*`). | direct `psql` |
| Founder permissions | Real workspace `workspaces/00-founder/.opencode/opencode.json` contains only MCP wiring; **no `permission` key**. Proposed ruleset remains unapplied. | file read |
| Flags | Eight Phase-1/2 flags OFF; two new flags (`AF_SELF_DIRECTION_ENABLED`, `AF_RECOVERY_ENABLED`) added, default OFF. | `flagsFromEnv({})` test |
| Restart/recovery behavior | Supervisor has SIGTERM/SIGINT graceful shutdown in updated source; running process predates it. Not restarted (AF3-B blocked). | `scripts/supervisor.mjs:153-154` |
| Approvals | AF3-A…AF3-H: **none granted**. No live migration, restart, permission change, real Chief prompt or host change is authorized. | `13-APPROVAL-REQUESTS.md`, `14A-…`, `20-…` |

## 2. Six-state capability matrix

States: **D** designed · **I** implemented · **T** isolated-tested · **G** integrated (wired in source, flags OFF) · **E** enabled on live supervisor · **R** runtime-verified against real sessions.

| Capability | D | I | T | G | E | R | Note |
|---|---|---|---|---|---|---|---|
| Registry migrations 001–003 | ✔ | ✔ | ✔ | ✖ | ✖ | ✖ | Clone-only; replay/rollback drill passed |
| Migration 004 review queue | ✔ | ✔ | ✔ | ✔ | ✖ | ✖ | Clone-only; wired to taskgen/self-direction |
| Supervisor AF controller + 8 flags | ✔ | ✔ | ✔ | ✔ | ✖ | ✖ | Running process is old code |
| Lease / fencing / gateway exactly-once | ✔ | ✔ | ✔ | ✔ | ✖ | ✖ | Clone + disposable sessions |
| Eventbus / report-ready signal | ✔ | ✔ | ✔ | ✔ | ✖ | ✖ | Trigger only exists on migrated clone |
| Governor deny-by-default | ✔ | ✔ | ✔ | ✔ | ✖ | ✖ | Founder/Chief allow-lists |
| Founder wake (report.ready → prompt) | ✔ | ✔ | ✔ | ✔ | ✖ | ✖ | `conductor.mjs`; no real Founder prompt |
| **Founder self-direction (new)** | ✔ | ✔ | ✔ | ✔ | ✖ | ✖ | `modules/autonomy.mjs` decision records |
| **Task generation → review queue (new wiring)** | ✔ | ✔ | ✔ | ✔ | ✖ | ✖ | `taskgen.mjs` now returns approval/risk fields |
| **Report evaluation by Founder (new)** | ✔ | ✔ | ✔ | ✔ | ✖ | ✖ | evidence-gated, no completion by response alone |
| **Failure classification / bounded retry (new)** | ✔ | ✔ | ✔ | ✔ | ✖ | ✖ | real probe hit provider.quota 402, classified correctly |
| Observability with source/timestamp/verification | ✔ | ✔ | ✔ | ✔ | ✖ | PARTIAL | live read-only CLI verified; AF fields degrade |
| Live Founder–Chief 3-cycle autonomy | ✔ | ✖ | synthetic only | ✖ | ✖ | ✖ | Blocked: AF3-A/B/C/D + provider quota |
| Host liveness / unattended | ✔ | ✖ | ✖ | ✖ | ✖ | ✖ | Design only; explicitly not activated |

## 3. Deltas from the Phase 4 handover

- No approval was granted; no live component changed. Handover facts re-verified, not assumed.
- Chief session outcome is now `failed` (provider-quota 402 observed during this session on a disposable probe; see `26-MCP-REAL-EXECUTION-REPORT.md`). No cause is attributed to HIVE code without evidence.
- New isolated implementation: `modules/autonomy.mjs`; controller wiring with two additive flags; taskgen queue fields; observability metadata.
- Test count moved 38 → **46**, all PASS on isolated clone (`evidence/autonomy-completion/autonomy-integration-suite.log`).

## 4. Gate status

Gate 0 PASS. **Gate 1 BLOCKED** (no live loop, no approvals, provider quota). Gate 2 NOT TESTED. Gate 3 NOT AUTHORIZED. Passing isolated work does not authorize any live activation.

## 5. Session 2 recheck (same environment, new code)

Re-verified before acting: canonical repo unchanged; `main` @ `6b88fb5`; supervisor still PID 32772 with `HIVE_DATABASE_URL` only; 11 servers 2.3.2; registry :64330 with `af_tables=0` and instructions=3; migrations 001–004 still absent; no approvals. Nothing live was modified.

New isolated implementation in session 2: `modules/approval.mjs` (durable action/target/database-bound approvals, no self-approval), `modules/chief.mjs` (instruction receipt, bounded decomposition, specialist envelopes, evidence-gated review, durable report), task-quality validation and finding-state history in `taskgen.mjs`, per-signal event outcome records and granular wake stages in `eventbus.mjs`/`conductor.mjs`, readiness/gate/approval/dead-letter observability, and supervisor registry-target exclusion plus a no-write `--dry-run`.

Live `hive-status.mjs` now reports `af_ready:false`, `real_cycles_verified:0`, Gate0 PASS / Gate1 NOT_PASSED / Gate2 NOT_TESTED / Gate3 NOT_STARTED, and all ten flags `false` (`evidence/session2-status-live.json`). Suite grew 46 → **54 tests, 54 PASS** (`evidence/session2-suite.log`).

| New capability | D | I | T | G | E | R |
|---|---|---|---|---|---|---|
| Approval binding / no self-approval | ✔ | ✔ | ✔ | via Governor | ✖ | ✖ |
| Chief orchestration (decompose → report) | ✔ | ✔ | ✔ | module only | ✖ | ✖ |
| Task quality gates / finding history | ✔ | ✔ | ✔ | via taskgen | ✖ | ✖ |
| Per-signal event outcome + wake stages | ✔ | ✔ | ✔ | via controller | ✖ | ✖ |
| Readiness / gate observability | ✔ | ✔ | ✔ | live CLI | ✖ | PARTIAL (read-only) |
| Supervisor dry-run / target exclusion | ✔ | ✔ | ✔ | CLI | ✖ | PARTIAL (dry-run verified) |

## 6. Runtime-integration recheck (this session)

Rechecked before acting: `main` @ `6b88fb5`, supervisor PID 32772 old code, registry :64330 with zero AF tables, all ten flags false, `real_cycles_verified:0`, no approvals. Nothing live changed.

New runtime wiring: `modules/orchestrator.mjs` is called by `af-controller.tick()` behind `AF_CHIEF_ORCHESTRATION_ENABLED` (default OFF, fail-closed on database/eventbus/governor/selfDirection). It drives instruction discovery → Chief ack → bounded decomposition → specialist assignment → evidence-gated review → durable report → `report.ready` → Founder wake → Founder evaluation → next task, using the existing durable records. Fixed a source bug: Founder proposals had a work-class string in `authority_class`; now mapped to A/C.

`modules/scanner.mjs` (B-09) adds read-only deterministic scans with source/evidence metadata, fail-closed validation, dedupe and bounded retry. `tests/isolated-loop.test.mjs` proves three consecutive cycles through the actual controller with a deterministic local executor (explicitly NOT an LLM agent). `tests/mcp-execution-probe.mjs` achieved real named-tool execution on a disposable session with the free route; see `26-…`.

Suite: **61 tests, 61 PASS** (`evidence/session2-runtime-suite.log`). Live status still `af_ready:false`, all flags false, Gate1 NOT_PASSED, `real_cycles_verified:0` (`evidence/session2-runtime-status.json`).

| New capability | D | I | T | G | E | R |
|---|---|---|---|---|---|---|
| Chief in supervisor call path | ✔ | ✔ | ✔ | ✔ | ✖ | ✖ |
| Scanner adapter B-09 | ✔ | ✔ | ✔ | via taskgen | ✖ | ✖ |
| Named MCP tool (disposable session) | ✔ | ✔ | ✔ | probe | ✖ | ✔ (disposable only) |
| Three-cycle isolated runtime loop | ✔ | ✔ | ✔ | ✔ | ✖ | ✖ (isolated; real cycles 0) |
