# Host liveness design — PROPOSED, NOT IMPLEMENTED

Doc ID: HIVE-AF-IMPL-008 · v1.0 · Status: PROPOSAL requiring separate approval

## Current state (verified Phase 0/2 baseline)
- Process manager: tmux window `WUMI-HIVE:supervisor` runs the supervisor; no launchd plist, cron or watchdog found.
- Docker: `wumi-hive-registry` restart policy `no` (Phase 0 finding); product DB containers are separate.
- macOS: `pmset sleep=1` (Phase 0 finding); no power assertion.
- tmux: windows `0 hive`, `2 supervisor`; no `founder` window. Killing tmux kills the supervisor window.
- Machine restart: nothing starts supervisor, servers or registry automatically.

## Failure scenarios and current behaviour
| Scenario | Current outcome |
|---|---|
| Supervisor process dies | No automatic restart; heartbeat stops; no alert |
| Docker daemon restarts | Registry stays down (restart `no`) |
| OpenCode server dies | No automatic restart; `start-servers.sh` must be run manually |
| Machine restarts | Nothing comes back automatically |
| macOS sleep | Turns stall; active-time deadlines not yet implemented |
| Network interruption | SSE drops; message-history reconciliation exists in Gateway but supervisor not wired live |

## Proposed implementation (files and effects)
| File / setting | Change | Rollback |
|---|---|---|
| `~/Library/LaunchAgents/com.wumi.hive.registry.plist` | CREATE; RunAtLoad + KeepAlive; `docker start wumi-hive-registry` | `launchctl unload` + delete plist |
| `~/Library/LaunchAgents/com.wumi.hive.supervisor.plist` | CREATE; KeepAlive; `node scripts/supervisor.mjs --interval-ms 60000` | same |
| `~/Library/LaunchAgents/com.wumi.hive.servers.plist` | CREATE; `scripts/start-servers.sh` (idempotent) | same |
| `wumi-hive-registry` | `restart: no` → `unless-stopped`; healthcheck | `docker update --restart=no` |
| `caffeinate` | hold `-i -m -s` while any instruction IN_FLIGHT | kill assertion process |
| stale heartbeat alert | notify when `registry.cycles.heartbeat_at` older than 2 min | remove alert rule |

tmux remains the cosmetic control room; it is no longer the liveness path.

## Order and gates
1. Checkpoint A (real registry migrations) must be approved/applied first — AF controller requires new tables.
2. Enable AF flags one at a time; verify each with `tests/supervisor-integration.test.mjs`.
3. Apply host changes only after Gate 2 tests pass.
4. Verify with a planned machine-restart drill (NOT executed).

## Status
NOT IMPLEMENTED. No plist created, no Docker policy changed, no caffeinate assertion held, no sleep setting changed.
