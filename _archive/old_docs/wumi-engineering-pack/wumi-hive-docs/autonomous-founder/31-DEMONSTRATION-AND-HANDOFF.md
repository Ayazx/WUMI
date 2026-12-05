# 31 — Five-minute HIVE demonstration, evidence index and handoff

Doc ID: HIVE-AF-031 · v1.0 · Frozen 2026-11-26 · Status: ISOLATED SUPERVISED LOOP PROVEN · LIVE NOT ACTIVATED

This document is self-contained. It does not depend on the development conversation.

## 0. Scope of the claim

Proven: the supervised Founder–Chief–specialist loop in **disposable sessions against an isolated clone**, including restart recovery. Not proven: live activation, unattended operation, full autonomy. `af_ready` is false on live and on a healthy-but-disabled clone; it becomes true in `readiness` only when required flags are enabled.

## 1. Setup requirements

- Canonical repo: `/Users/mac/Founder-OS/WUMI/wumi-hive`, branch `main`, HEAD `6b88fb5` (working tree intentionally carries modified/untracked HIVE work; preserve it).
- Docker container `wumi-hive-registry` (host port 64330), DB `postgres`. Product DB `:64322` is never a target.
- OpenCode server **2.3.2** on :4131 (CLI binary may be newer; disposable sessions run on the server).
- Free route `opencode/hy4-flash-free` for disposable agents.
- Password from `.env` key `HIVE_SERVER_PASSWORD`; never print it.

Create a disposable clone (all commands from repo root):

```bash
DB=wumi_hive_af_demo_$(date +%s)
docker exec -i wumi-hive-registry psql -U postgres -d postgres -c "create database $DB"
docker exec -i wumi-hive-registry psql -U postgres -d "$DB" -v ON_ERROR_STOP=1 -q -f - \
  < docs/af-implementation/evidence/phase2/registry-backup.sql
for f in config/migrations/00{1,2,3,4}_*.sql; do
  docker exec -i wumi-hive-registry psql -U postgres -d "$DB" -v ON_ERROR_STOP=1 -q -f - < "$f"
done
export AF_CLONE_DB=$DB
export AF_DATABASE_URL="postgresql://postgres:postgres@127.0.0.1:64330/$DB"
export OPENCODE_SERVER_PASSWORD=$(grep '^HIVE_SERVER_PASSWORD=' .env | cut -d= -f2-)
```

## 2. Five-minute demonstration script

### Step 1 — degraded live truth (30 s)

```bash
unset AF_DATABASE_URL AF_CLONE_DB
node scripts/hive-status.mjs
```

Expected: `af_ready:false`, `af_schema_ready:false`, `control_room.status:"AF_MIGRATIONS_NOT_APPLIED"`, `gates: [PASS, NOT_PASSED, NOT_TESTED, NOT_STARTED]`, no effective flags. Explain: the CLI refuses to fabricate AF state when migrations are absent. Reference: `evidence/demo-degraded-status-final.json`.

### Step 2 — healthy isolated state (30 s)

Re-export `AF_DATABASE_URL` from Step 0 setup, then:

```bash
node scripts/hive-status.mjs
```

Expected: `af_ready:false` (flags off), `af_schema_ready:true`, `control_room` with 14 sections including `founder_decisions`, `wake_retries`, `awaiting_decision`, `task_lifecycle`, `event_backlog`, `expired_approvals`. Reference: `evidence/demo-healthy-status-final.json`.

### Step 3 — deterministic three-cycle runtime (2 min)

```bash
node --test --test-concurrency=1 tests/isolated-loop.test.mjs
```

Expected: 2/2 PASS. Shows real controller call path: Founder proposal → Chief ack → plan → specialist envelope → evidence → durable report → `report.ready` → wake → Founder evaluation → next proposal, plus controller restart with no duplicate reports and a dead-letter failure path. This is **deterministic**, not an LLM agent demonstration.

### Step 4 — whole integrated suite (2 min)

```bash
node --test --test-concurrency=1 tests/*.test.mjs
```

Expected: **92 tests, 92 PASS, 0 FAIL** on the current frozen source (`evidence/final-suite-frozen.log`). Includes governance, approval binding, lease fencing, event/wake lifecycle, decision ordering, scanner, taskgen, recovery and status tests.

### Step 5 — recorded real-agent evidence (60 s, no re-run)

```bash
node -e "const e=require('./docs/af-implementation/evidence/real-agent-restart-mwxmyli6.json'); console.log(e.assert.length, e.assert.every(x=>x.ok), e.server_version)"
docker exec -i wumi-hive-registry psql -U postgres -d wumi_hive_af_recovery14_20261126 \
  -tAc "select id,scope,decision from hive.decisions where author='hive-00-founder' and scope like 'report:%' order by created_at"
```

Expected: 20 true, `2.3.2`, four ACCEPT decisions linked to report scopes. Explain: these are recorded real disposable-agent results — the presenter is **not** re-running them.

### What is real versus simulated

| Surface | Real | Simulated/deterministic |
|---|---|---|
| Four-cycle proof `mwwm2zqf` | LLM agents, MCP tools, artifacts, decisions | — |
| A/B/C/D recovery `mwxmyli6` | LLM agents, real MCP reports/decisions | — |
| Step 3 | controller/supervisor code, real DB state | executor is a deterministic local command |
| Step 5 | recorded evidence and DB rows | no live demo |

### Recovery if the demo fails

- Wrong DB: re-check `AF_DATABASE_URL` contains the demo DB name and never `64322`/`wumi-health`.
- Missing tables: recreate clone from backup + migrations 001–004 with `ON_ERROR_STOP=1`.
- Disposable sessions: probes delete their own sessions; verify with `GET /api/session` filtering titles containing `DELETE-ME`; delete only sessions created by the demo.
- Never restart, migrate, flag or prompt the live HIVE runtime to recover a demo.

## 3. Technical architecture overview

- **Founder** (`modules/autonomy.mjs`, `modules/founder-decision.mjs`): reads objectives/tasks/reports/findings, ranks candidates, records decisions; terminal decision is the only gate for next-task eligibility.
- **Task generation** (`modules/taskgen.mjs`, `modules/scanner.mjs`): fingerprints, dedupe, state history, bounded tasks with acceptance criteria; rejects missing acceptance, unknown risk, protected targets.
- **Chief** (`modules/chief.mjs`, `modules/orchestrator.mjs`): acks instruction, decomposes bounded subtasks, assigns specialists with scope/exclusions/retry/report format, reviews evidence, persists report through real MCP tool.
- **Specialist**: disposable LLM session; exact `shell` hash command; unique artifact; digest independently recomputed.
- **Report ledger / idempotency** (`modules/report-ledger.mjs`, `mcp/server.mjs`): fingerprint-ledger, interrupted-writer adoption, concurrent duplicate prevention, criteria/evidence attached on every reuse path.
- **Eventbus / wake** (`modules/eventbus.mjs`, `modules/wake-lifecycle.mjs`, `modules/conductor.mjs`): durable signals, per-signal outcomes, numbered wake attempts (`dispatching/prompt_accepted/failed_retryable`), bounded retries, decision as terminal proof.
- **Supervisor** (`scripts/supervisor.mjs`, `modules/af-controller.mjs`): flags default OFF, fail-closed dependencies, lease acquisition/renewal/reacquisition, fencing token, graceful stop, `--dry-run` with `writes:0`, product-DB exclusion.
- **Governor** (`modules/governor.mjs`, `modules/approval.mjs`): deny-by-default allow-list, explicit `hive_record_decision` authorization, canonical caller identity, action/target/database-bound approvals, expiry, self-approval denial.
- **Observability** (`modules/observability.mjs`, `scripts/hive-status.mjs`): read-only, per-field source/timestamp/verification, honest degradation.
- **Human authorization** remains mandatory for all live activation, permissions, host changes and unattended operation.

## 4. Evidence index

| Item | Path |
|---|---|
| Four-cycle real-agent proof | `docs/af-implementation/evidence/real-agent-loop-proof-mwwm2zqf.json` |
| Named-tool MCP proof | `docs/af-implementation/evidence/autonomy-completion/mcp-real-execution.json` |
| Founder identity diagnostic | `docs/af-implementation/evidence/founder-decision-diagnostic.log` |
| A/B/C/D authoritative proof (20/20) | `docs/af-implementation/evidence/real-agent-restart-mwxmyli6.json` |
| Final suite (92/92) | `docs/af-implementation/evidence/final-suite-frozen.log` |
| Healthy / degraded status | `docs/af-implementation/evidence/demo-{healthy,degraded}-status-final.json` |
| Checksums | `docs/af-implementation/evidence/recovery-complete-checksums.txt` |
| Decision IDs | `d99ee945-53d7-4ebf-a603-8931688c3f92`, `f2029d77-6bbc-448f-b0a6-2233514f58eb`, `dcae1b5c-285e-4ccf-9a84-f6085016d9d6`, `1050280c-d73f-4eb3-9efa-9e14082932f8` |
| Report IDs | `82d9d2ed…`, `844eb617…`, `ca5d48d0…`, `1d203999…` |
| Artifact digests | `20d12fa3…`, `13fef5ea…`, `6d8d74fe…`, fourth in `mwxmyli6.json` |
| Implementation | `modules/`, `scripts/supervisor.mjs`, `scripts/hive-status.mjs`, `mcp/server.mjs` |

## 5. Operator quick reference

```bash
# Health and gates
node scripts/hive-status.mjs | jq '{af_ready,af_schema_ready,gates,readiness:.readiness.checks}'
# Task lifecycle, leases, pending reviews, events, decisions
node scripts/hive-status.mjs | jq '.control_room | {task_lifecycle,leases,pending_reports,event_backlog,founder_decisions,awaiting_decision,wake_retries,dead_letters,expired_approvals}'
# Decision-to-report linkage on an isolated clone
docker exec -i wumi-hive-registry psql -U postgres -d <clone> \
  -tAc "select id,scope,decision from hive.decisions where author='hive-00-founder' and scope like 'report:%'"
```

Common failure states: `founder.wake_failed` signal → retryable wake; `awaiting_decision` non-empty → Founder prompt accepted but no terminal decision; `dead_letters` → bounded failure escalation; expired approval → human re-approval; `AF_MIGRATIONS_NOT_APPLIED` → schema prerequisite absent. Safe shutdown: `kill -TERM <isolated-supervisor-pid>` (graceful lease release). Never apply this to PID 32772.

## 6. Activation boundary

Gate 1 supervised loop: **proven in isolation, live not verified**. Gate 2 unattended readiness: **NOT TESTED**. Gate 3 full autonomy: **NOT AUTHORIZED**. Approvals AF3-A (migrations 001–003), AF3-B (supervisor restart/flags), AF3-C (Founder permissions), AF3-D (real Chief prompt), AF3-I (migration 004 for live findings) remain **outstanding** in `docs/af-implementation/13-APPROVAL-REQUESTS.md`. Full scope, rollback, monitoring and no-go checklist: `30-LIVE-ACTIVATION-REVIEW.md` sections 3–12.

**Do not activate live HIVE on the basis of this document.**
