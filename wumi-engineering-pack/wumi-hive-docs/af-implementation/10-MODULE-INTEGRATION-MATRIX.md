# Module integration matrix

Doc ID: HIVE-AF-IMPL-010 · v1.0 · Status: IMPLEMENTED (flags default OFF; not enabled on the running supervisor)

| Phase 1 module | Supervisor integration point | Flag | Default | Live on running supervisor? | Isolation evidence |
|---|---|---|---|---|---|
| `modules/db.mjs` | supervisor pool now prefers `AF_DATABASE_URL`; controller receives same pool | `AF_DATABASE_ENABLED` | OFF | No | `--once` test on isolated clone |
| `modules/failure.mjs` | classification used by Gateway reconcile/reply paths | (via gateway) | always on when gateway on | No | unit tests |
| `modules/lease.mjs` | controller acquires/renews/releases `supervisor` lease; gateway checks fencing on send | `AF_LEASE_ENABLED` | OFF | No | takeover/stale tests |
| `modules/gateway.mjs` | controller builds gateway; only sender to sessions | `AF_GATEWAY_ENABLED` | OFF | No | duplicate send + stale token + e2e |
| `modules/eventbus.mjs` | controller consumes `hive.signals` with durable cursor | `AF_EVENTBUS_ENABLED` | OFF | No | cursor/replay tests |
| `modules/governor.mjs` | controller instantiates Governor; MCP tool allow-list enforced for Founder | `AF_GOVERNOR_ENABLED` | OFF | No | permissions tests |
| `modules/conductor.mjs` | controller reconciles missed wakes and wakes Founder on `report.ready` | `AF_CONDUCTOR_ENABLED`, `AF_FOUNDER_WAKE_ENABLED` | OFF | No | wake-once tests |
| `modules/watchdog.mjs` | controller tick runs stuck-CREATED detection | `AF_WATCHDOG_ENABLED` | OFF | No | watchdog idempotency test |
| `modules/lifecycle.mjs` (Phase 2) | report submit/review transitions + audit chain | via conductor/gateway | on in tests only | No | lifecycle tests |

## Supervisor lifecycle coverage
Start, correct DB, schema validation, lease acquisition/ownership, unfinished-work recovery, pending-message reconciliation, report-ready reconciliation, eligible-task detection (existing Core unchanged), authorized dispatch (Governor + Gateway), outcome classification, report persistence, Founder review trigger, decision recording, next-instruction dispatch, audit trail — implemented in `modules/af-controller.mjs` and wired into `scripts/supervisor.mjs` behind the flags above.

## Not integrated
- Task generation/scanners (Phase 9 of directive): NOT IMPLEMENTED.
- Host liveness (launchd/caffeinate/Docker policy): design only (`08-HOST-LIVENESS-DESIGN.md`).
- Real registry application: Checkpoint A BLOCKED.
- Live Founder permissions: Checkpoint B BLOCKED.
- Real sessions: Checkpoint C BLOCKED.

## Enable command (after approvals)
```
AF_DATABASE_ENABLED=1 AF_LEASE_ENABLED=1 AF_GATEWAY_ENABLED=1 \
AF_EVENTBUS_ENABLED=1 AF_GOVERNOR_ENABLED=1 AF_CONDUCTOR_ENABLED=1 \
AF_WATCHDOG_ENABLED=1 AF_FOUNDER_WAKE_ENABLED=1 \
node scripts/supervisor.mjs --interval-ms 60000
```
Do not run against the real registry before Checkpoints A–C.
