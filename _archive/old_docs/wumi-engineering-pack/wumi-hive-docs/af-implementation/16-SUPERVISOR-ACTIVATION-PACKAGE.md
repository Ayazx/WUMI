# Supervisor activation package — AF3-B (not approved)

Doc ID: HIVE-AF-IMPL-020 · v1.0 · Status: PREPARED, NOT EXECUTED

## Current process (verified)
PID 32772, `node scripts/supervisor.mjs --interval-ms 60000`, started 2026-11-24 16:31:58, cwd `wumi-hive`. Env has no `AF_*` flags and no `OPENCODE_SERVER_PASSWORD`; code loaded is pre-Phase-2. Pre-restart state snapshot: `evidence/phase4/hive-status.json` (counts 3/7/11/68, no AF tables).

## Proposed updated code
`scripts/supervisor.mjs` (modified, uncommitted): imports `modules/af-controller.mjs`, honours `AF_DATABASE_URL` override, eight flags default OFF, graceful stop releases lease. `modules/af-controller.mjs` implements schema validation, lease acquire/renew/release, outbox + wake reconciliation, event-bus cursor consumption, watchdog tick, Gateway/Governor/Conductor wiring.

## Preconditions
AF3-A must be granted and applied first; AF tables must exist. `OPENCODE_SERVER_PASSWORD` must be present in the supervisor environment (currently absent) for Gateway sends.

## Activation order (one flag at a time; verify after each)
1. `AF_DATABASE_ENABLED=1` — schema validation.
2. `AF_LEASE_ENABLED=1` — one lease holder, fencing token.
3. `AF_GATEWAY_ENABLED=1` — controlled sends, no arbitrary prompts.
4. `AF_GOVERNOR_ENABLED=1` — deny-by-default tool decisions.
5. `AF_EVENTBUS_ENABLED=1` — durable signals + cursor.
6. `AF_CONDUCTOR_ENABLED=1` — lifecycle/wake logic.
7. `AF_WATCHDOG_ENABLED=1` — stuck-state detection.
8. `AF_FOUNDER_WAKE_ENABLED=1` — automatic Founder wake.
Partial activation of a dependent module without prerequisites is prevented by controller guards (gateway/conductor require database; wake requires gateway). Verified in `tests/supervisor-integration.test.mjs`.

## Controlled restart plan
1. Record PID, start time, task/instruction/report counts, lease rows.
2. `kill -TERM 32772`; graceful handler clears interval, releases lease, closes pool (if old code has no AF controller, exits 0).
3. Start new process in tmux `WUMI-HIVE:supervisor` with only approved flags and password from env.
4. Verify from process env (`ps eww`) which flags are actually set; verify heartbeat, lease holder, event cursor, no duplicate dispatch.
5. Verify `hive status` reflects real registry state.
6. Rollback: stop new process, restart original command with no AF flags; no session or registry row deleted.

## Tests already passed
38/38 isolated suite (`evidence/phase3/full-suite.log`), including `supervisor --once`, duplicate-owner rejection, lease takeover, wake reconciliation.

## Tests remaining
Post-restart health/lease/event checks against real registry; duplicate-supervisor test with real registry; unattended tests remain out of scope.

## Current vs proposed code (verified 2026-11-26)
- Running process: PID 32772, pre-Phase-2 code, no `AF_*`, no password (read-only `ps` verified).
- Proposed `scripts/supervisor.mjs` SHA-256 `ea9fe12727cc12345afafbb40fcfc9748312cc6f63f024c37bd77bf50bbeb9ec` — adds product-DB target exclusion and a no-write `--dry-run`.
- Proposed `modules/af-controller.mjs` SHA-256 `4f8312bc86714d4ebf8612587a5b1f2f28c57606a0aa70c7507a18efb2c57efb`; `modules/orchestrator.mjs` SHA-256 `160f74602607d042548559d9ac7ffc8545ed9f8efa75de5089480a3d49c97eed`; `modules/chief.mjs` SHA-256 `54a546b6ca264181fcedcaaf757725c233edd4235f97373c86be20db400378be`.

## Additional flags (do not enable without explicit decision)
9. `AF_SELF_DIRECTION_ENABLED=1` — requires database + eventbus + governor.
10. `AF_RECOVERY_ENABLED=1` — requires database + eventbus.
11. `AF_CHIEF_ORCHESTRATION_ENABLED=1` — requires database + eventbus + governor + selfDirection; drives Chief receipt → plan → specialist assignment → evidence review → durable report on the supervisor tick.

All three default OFF. Controller guards throw before lease acquisition if prerequisites are absent. Verified in `tests/engineering-completion.test.mjs` and `tests/isolated-loop.test.mjs`.

## Preflight, verification and failure response
Preflight: `node scripts/supervisor.mjs --dry-run` prints target, flags, readiness, gates and `writes:0`; assert target database is registry (`postgres` on :64330) and never :64322. Fresh backup + checksum immediately before any approved restart. After restart: verify one lease holder, heartbeat advance, `af_ready:true`, event cursor advancing, no duplicate outbox sends, no duplicate reports, Gate states from read-only `hive-status`. Failure response: SIGTERM the new process, restart original command with no flags, restore backup into a new database and repoint DSN if schema state is suspect.

## Explicit non-goals
No unattended execution, no production action, no real Founder/Chief prompt, no permission change, no host change, no product DB access, no migration application, no commit. AF3-A must precede this package.

## Approval
AF3-B NOT GRANTED. Do not restart or change the running supervisor.
