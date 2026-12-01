# MASTER-006 — operating baseline (2026-11-18)

New document. Historical audits remain immutable: `HIVE-BEFORE-AFTER-ENGINEERING-AUDIT.md`.

## Repository state

| Repo | HEAD | Branch | Dirty | Worktrees |
|---|---|---|---:|---:|
| wumi-health | `a53ff5b6a6c33fc39268e0f39e986eb715c0eb55` | main | 0 | 7 |
| wumi-platform | `9f38a249d4acf42655b1638f7a6bf23f58c64724` | main | 0 | 11 |
| wumi-hive | `2542230e2fd13b7d2179000234e606120a949bd4` + uncommitted MASTER-006 files | main | 3+ | — |

Historical baseline for comparison: health `75c8592`, platform `1031d41`; HIVE did not exist.

## Control room and infrastructure

- 10 OpenCode servers alive; 10 tmux panes in `WUMI-HIVE`; `control-room-health.sh` PASS.
- HIVE registry moved from the product `postgres` database (reset-prone) to its own database
  `wumi_hive_registry` on the same local Postgres cluster. `.env` points the MCP server there;
  `scripts/hive-healthcheck.sh` and `restore-hive-registry.sh` updated.
- Durable registry: `registry.tasks` projection + append-only `registry.events` with a state machine,
  idempotency keys and `registry.task_report` view. Verified: full lifecycle, duplicate replay,
  invalid-transition rejection, 6-way concurrent idempotency (1 event), pg_dump/restore (36 events).
- Backup: `_hive_backups/20261117-043358` immutable; new registry backups in `wumi-hive/backups/`.

## Test baseline (reference measurements, not re-run here)

- pgTAP: 91 files / 1,617 assertions (last clean reset, PASS).
- Playwright: 55 tests including 20 axe routes (last full run, PASS).
- Flutter: 1,013 tests (last full run, PASS); `flutter analyze` clean.
- Website freeze: PASS. Last integration: platform `9f38a24`, health `a53ff5b`.

## Active investigations (durable task IDs)

| Task | Agent | Status |
|---|---|---|
| `a0862f2d…` durable registry | 01-chief | implemented, awaiting independent review |
| `6c54a248…` R1 split-race | 04-database | IN_PROGRESS |
| `132576eb…` facility mismatch | 02-architecture | IN_PROGRESS |
| `5429ea91…` auth validity windows | 07-security | IN_PROGRESS |
| `b849d462…` HIVE bus privileges | 07-security | IN_PROGRESS |
| `440d78af…` device/joined E2E readiness | 09-qa | IN_PROGRESS |
| `a8eb547e…` p95 baseline plan | 10-infra | IN_PROGRESS |

## Known open issues carried forward

R1 sync race; real-device/joined E2E; `authz.has_permission` validity windows; HIVE bus RLS/least
privilege; G-85/G-41/G-82; retention family; named clinician/reviewer; CI secret; branch/deployment
protection; measured p95; `facilities.limit(1)` data-source mismatch.

No production deploy. Frozen public website unchanged.
