# 30 — Live activation review package (NOT AN APPROVAL)

Doc ID: HIVE-AF-030 · v1.0 · Status: PREPARED FOR HUMAN REVIEW · 2026-11-26

## 1. Evidence package

- Gate 1 acceptance and state model: `28-SUPERVISED-AUTONOMY-ACCEPTANCE.md` v3.0.
- Four-cycle real-agent proof: `evidence/real-agent-loop-proof-mwwm2zqf.json` — 4/4 complete cycles, disposable LLM agents, real MCP `hive_chief_report` and `hive_record_decision`, independently verified artifacts, no manual task injection.
- Turn reconstruction: `modules/agent-turn.mjs`; 6 regression tests.
- Founder decision contract: `modules/founder-decision.mjs`; 3 regression tests.
- Deterministic restart boundaries: `evidence/restart-boundaries-wakefailure.log` — 6/6 PASS (includes wake-delivery failure during startup reconciliation, now recorded as `founder.wake_failed` instead of crashing the controller).
- Real-agent restart recovery: `evidence/real-agent-restart-<run>.json` (results recorded by `tests/real-agent-restart.probe.mjs`; status stated in section 7). Pinned to OpenCode server **2.3.2** (the canonical server version; CLI binary is 2.4.1 and is not used by disposable sessions). The probe asserts the server version at start.
- Full post-change suite baseline: `evidence/final-suite-postchanges.log` — 79/79 PASS on fresh clone `wumi_hive_af_final3_20261126`.
- Checksums: `evidence/gate1-evidence-checksums.txt` and `evidence/final-turncapture-checksums.txt`.

## 2. Current live inventory (read-only, rechecked)

- Canonical repo: `/Users/mac/Founder-OS/WUMI/wumi-hive`, branch `main`, HEAD `6b88fb5`; modified/untracked Phase 1–4 work preserved; no commit/branch/push.
- Supervisor: PID 32772, `node scripts/supervisor.mjs --interval-ms 60000`, pre-Phase-2 code, no `AF_*` flags, no `OPENCODE_SERVER_PASSWORD` (verified via `ps eww`).
- OpenCode CLI and all 11 servers: 2.3.2. tmux `WUMI-HIVE` with `hive` + `supervisor` windows.
- Registry: container `wumi-hive-registry`, host :64330, DB `postgres`, zero AF tables (001–004 absent), `af_ready:false`.
- Product DB: `supabase_db_wumi-health` :64322, untouched; no `hive` schema.
- Flags: all ten OFF. `real_cycles_verified:0`. Gates from live `hive-status`: Gate0 PASS, Gate1 NOT_PASSED, Gate2 NOT_TESTED, Gate3 NOT_STARTED.
- Real Founder/Chief sessions exist but were never prompted or modified. All disposable sessions deleted (404 verified).

## 3. Proposed supervised activation scope (requires approval)

Stages, each separately authorized:

1. **AF3-A** — apply migrations 001–003 to `wumi-hive-registry`:64330 DB `postgres` only. Exact files/checksums, backup, verification query and rollback in `docs/af-implementation/12-REGISTRY-ACTIVATION-PACKAGE.md` and `14A-REGISTRY-ACTIVATION-APPROVAL.md`.
2. **AF3-B** — controlled supervisor restart with `OPENCODE_SERVER_PASSWORD` and approved flags in dependency order: `database → {eventbus, governor} → {gateway, lease, conductor, watchdog} → {founderWake} → {selfDirection, recovery, chiefOrchestration}`. Package: `16-SUPERVISOR-ACTIVATION-PACKAGE.md` (includes code hashes, dry-run preflight, rollback, non-goals).
3. **AF3-C** — Founder read-only permission ruleset from `config/founder-permissions.proposed.json` (SHA-256 `64c5cf…`); package `17-FOUNDER-PERMISSION-ACTIVATION-PACKAGE.md`.
4. **AF3-D** — one harmless synthetic Chief instruction via the exact prompt in `18-REAL-CHIEF-EXECUTION-PACKAGE.md`.
5. **AF3-I** (new, not requested) — migration 004 for finding-driven generation only.
6. **Gate 2/3** — not included. No unattended operation, no host liveness changes, no production access.

No broad approval. No flag may be enabled because another stage passed.

## 4. Rollback and emergency stop

- Emergency stop: `kill -TERM <supervisor-pid>`; graceful handler releases lease and closes pool. Verify no new outbox/report rows after stop.
- Flag rollback: restart original command with no `AF_*` and no password; verify `ps eww` shows none.
- Permission rollback: remove `permission` key from Founder workspace config; restore prior config copy.
- Schema rollback: restore Stage-0 backup into a new database and repoint `HIVE_DATABASE_URL`; no down-migration and no destructive improvised repair.
- Session rollback: only synthetic/disposable sessions are deletable; real session history is never deleted.
- Re-verify after any rollback: `node scripts/hive-status.mjs`, counts, lease holders, `af_ready:false`, gates.

## 5. Monitoring and failure detection

- Read-only `hive-status` exposes per-field source/timestamp/verification, effective flags, readiness checks, gates, approvals, dead letters and wake stages.
- Watch: one lease holder; cursor advancing; no duplicate `founder-decision`/`founder-review` state events; one wake per report; no `report.ready` older than the cursor without an outcome; dead-letter growth; provider failure classification; gate states.
- Expected failure behavior: provider quota → no retry, dead letter, no false completion; registry unavailable → fail closed; MCP unavailable → tool execution not claimed; agent turn error → failure state; missing evidence → no report acceptance; no approval → blocked record while unrelated safe work continues.

## 6. Approval status

AF3-A, AF3-B, AF3-C, AF3-D and AF3-I are **NOT GRANTED** in authoritative records (`13-APPROVAL-REQUESTS.md`, `14A-…`). This document is a review package, not approval.

## 7. Real-agent restart recovery — partial

Probe `tests/real-agent-restart.probe.mjs`, latest run `evidence/real-agent-restart-mwx984zc.json` on clone `wumi_hive_af_recovery6_20261126` (fresh backup + migrations 001–004). Disposable Founder/Chief/specialist sessions, all deleted with 404 verification.

| Boundary | Result |
|---|---|
| A — artifact created, no report | Specialist agent produced a real artifact and exact-byte digest; after restart the verified artifact was reused (not re-executed). **FAIL:** two report rows for objective 1 — duplicate report after recovery. |
| B — report persisted, event unconsumed | No duplicate report. **FAIL:** no `PROMPT_ACCEPTED` wake stage and no Founder decision linked to that report after restart. |
| C — `report.ready` emitted, wake failed | `founder.wake_failed` recorded; controller no longer crashes. **FAIL:** wake/decision not recovered for the target report. |
| D — decision persisted, next task not dispatched | No duplicate proposal; controller resumed. **PASS**. |

Additional root causes fixed: `wake:<report_id>` no longer suppresses numbered retries (`modules/wake-lifecycle.mjs`); states are `dispatching/prompt_accepted/failed_retryable`, bounded to 3 attempts; decision is terminal proof. Report persistence is fingerprint-idempotent (`modules/report-ledger.mjs`) and authoritative at the MCP boundary (`hive_chief_report` transaction + ledger). Founder `hive_record_decision` is Governor-authorized (`modules/governor.mjs`); `planNext` blocks new proposals until a durable Founder decision exists (`modules/autonomy.mjs`). Supervisor re-acquires an expired lease with a fresh fencing token before any wake send (`modules/af-controller.mjs`); stale-token sends are skipped, never treated as accepted. Focused lifecycle 11/11 PASS (`evidence/wake-lifecycle-tests6.log`); deterministic restart 6/6 PASS. Specialist recovery tasks now name the exact `shell` hash command and reject completion if that tool was not invoked.

Latest authoritative run `mwxmgltj` (server 2.3.2): A and D PASS; all four reports, events, wakes and terminal Founder turns occurred, but zero decisions persisted.

**Diagnosed directly** (`evidence/founder-decision-diagnostic.log`, `state/diagnose-decision.json`): `callerIdentity()` in `mcp/server.mjs` only accepts canonical team IDs from `config/teams.json`. The recovery probe's disposable Founder workspace set `HIVE_TEAM=founder` (short role), so `requireCaller()` threw `caller identity unavailable` and the tool call produced no row. With `HIVE_TEAM=00-founder`, the identical call persisted decision `72ca92c9-c9cb-4b27-975d-9913c3584eea`. Root cause fixed in `tests/real-agent-restart.probe.mjs` via canonical team mapping. `hive_record_decision` is now transactionally idempotent with `idempotency_key`, so retries adopt the original decision. No governance control was weakened: author identity must still match the caller, and Governor authorization remains explicit. Focused 11/11 PASS; full suite 91/91 PASS on fresh clone `wumi_hive_af_final14_20261126`. **Authoritative run `mwxmyli6` (server 2.3.2, clone `wumi_hive_af_recovery14_20261126`): A, B, C, D ALL PASS, 20/20 invariants, zero failures** (`evidence/real-agent-restart-mwxmyli6.json`). Four distinct objectives; four real specialist `shell` turns with independently verified digests (`20d12fa3…`, `13fef5ea…`, `6d8d74fe…`, and fourth recorded in evidence); artifact reused at A with identical digest; four real Chief MCP reports; one `founder.wake_failed` signal at C recovered to a successful wake; four durable Founder decisions (`d99ee945…`, `f2029d77…`, `dcae1b5c…`, `1050280c…`) linked to report scopes; no duplicate proposal at D. All disposable sessions deleted and verified 404.

## 8. Final regression

Fresh clone `wumi_hive_af_final14_20261126`, backup + migrations 001–004: `node --test --test-concurrency=1 tests/*.test.mjs` → **92 tests, 92 PASS, 0 FAIL** (`evidence/final-suite-frozen.log`). Includes 10 wake-lifecycle/governance/lease/decision-ordering regressions; governance and approval tests passing; no new bypass path.

## 9. Review readiness

Four-cycle real-agent proof, deterministic recovery, 89/89 regression and governance are ready. **Real-agent restart recovery is PROVEN in isolation** (A/B/C/D all pass in `mwxmyli6`). Live operation remains unverified and unauthorized. The evidence package is ready for human review of the supervised four-cycle proof but must not be presented as complete restart-recovery evidence. Gate 1 live activation remains blocked by AF3-A/B/C/D (and AF3-I) plus this recovery gap.

## 8. Gate distinctions

- Gate 1: supervised real loop — proven in isolation on disposable sessions/clone; **not live**.
- Gate 2: unattended readiness — NOT TESTED; host liveness design only.
- Gate 3: full autonomy — NOT AUTHORIZED.

## 10. Operational runbook (read-only surfaces)

`node scripts/hive-status.mjs` is the single read-only operational interface. It reports per-field `source`, `at` and `verification`; it never writes. `af_ready` is the **overall** readiness result (registry + schema + target + supervisor + governor flags); `af_schema_ready` separately reports AF table presence. A healthy clone with flags off therefore shows `af_ready:false, af_schema_ready:true` — regression-tested in `tests/observability-taskgen.test.mjs`. Operator questions:

- **What is HIVE doing now?** `gates`, `readiness`, `af_ready`, `effective_flags`, `cycle_heartbeat_age_ms`. On live today: Gate0 PASS, Gate1 NOT_PASSED, flags none, no AF tables.
- **Which task/owner?** `control_room.task_lifecycle` (counts by `current_state`), `control_room.leases` (role/holder/token/expiry), `control_room.instructions` (active objectives).
- **What evidence exists?** `control_room.pending_reports`, `control_room.recent_audit`, `evidence/autonomy-completion/` checksums.
- **What waits for review / is blocked?** `control_room.awaiting_decision`, `control_room.approvals`, `control_room.expired_approvals`, `control_room.dead_letters`, `counts.escalations`.
- **Has Founder persisted a decision?** `control_room.founder_decisions` (decision, report_id, turn_id, session_id, timestamp) — terminal text alone is never counted.
- **Why blocked / what next?** `readiness` per capability with explicit `NOT_VERIFIED` states; `wake_retries` (dispatching/prompt_accepted/failed_retryable); `event_backlog` (consumer vs last_seq).
- **Human intervention required?** Any `failed_retryable` wake, expired approval, dead letter, or Gate1 NOT_PASSED with flags off.

On live registry the CLI degrades honestly to `control_room.status='AF_MIGRATIONS_NOT_APPLIED'`; it does not fabricate AF state.

## 11. Gap register and disposition (final)

| Area | State | Disposition |
|---|---|---|
| Orchestration chain, taskgen, Chief, evidence, report ledger, wake lifecycle, Governor, recovery | Implemented, unit/integration/real-agent tested | No further work; A/B/C/D and 91/91 prove isolated behavior |
| Founder identity contract in disposable probes | Defect found and fixed | Canonical `HIVE_TEAM=00-founder`; diagnostic decision `72ca92c9…`; idempotent `hive_record_decision` |
| Stale fencing token | Defect found and fixed | Lease re-acquired before wake sends; invalid lease skips wake/event handling |
| Duplicate Chief report | Defect found and fixed | Transactional fingerprint idempotency inside MCP `hive_chief_report` |
| Adopted report missing criteria/evidence | Defect found and fixed | Ledger attaches verified `per_criterion`/`evidence_ids` on every reuse path |
| Operational visibility gaps | Found this session and fixed | Status now exposes decisions, wake retries, awaiting-decision, task lifecycle, event backlog, expired approvals with metadata |
| Live activation / host liveness / unattended | Not implemented by design | Human approval AF3-A/B/C/D/I; Gate2/3 out of scope |
| Live runtime verification | Not performed | Cannot be done without crossing approval boundary |

## 12. Go / no-go checklist for human approval

- [ ] **AF3-A** — apply migrations 001–003 to `wumi-hive-registry`:64330 DB `postgres` only. Evidence: package/checksums/backup/rollback in `12-REGISTRY-ACTIVATION-PACKAGE.md`. Not granted.
- [ ] **AF3-B** — controlled supervisor restart with approved flags and password. Evidence: `16-SUPERVISOR-ACTIVATION-PACKAGE.md` (code hashes, dry-run, rollback). Not granted.
- [ ] **AF3-C** — apply Founder read-only permission ruleset. Evidence: `17-FOUNDER-PERMISSION-ACTIVATION-PACKAGE.md`. Not granted.
- [ ] **AF3-D** — one harmless synthetic Chief instruction. Evidence: `18-REAL-CHIEF-EXECUTION-PACKAGE.md`. Not granted.
- [ ] **AF3-I** — migration 004 for live finding-driven task generation (optional). Not granted.
- [ ] Post-approval verification: `af_ready:true`, one lease holder, event cursor advancing, four-cycle trace on live, no duplicate decisions/reports.
- [ ] Gate 2 and Gate 3 remain explicitly out of scope.

**NO-GO today:** every approval box is unchecked; live flags off; no live runtime verification. The package is evidence-ready for human review, not an authorization.

**Do not activate live HIVE on the basis of this package.**
