# Directive 002 — consolidated engineering status (2026-11-17)

Source: status messages from team leads through the HIVE bus plus direct inspection of every team
branch. Agent claims are labelled; only orchestrator-run commands count as verified.

## Team state

| Team | Reported work | Branch state | Orchestrator verification |
|---|---|---|---|
| 01-chief | Status collection, roadmap addendum, integration decisions | `hive/01-chief`, 1 commit (`5dfc5a9`) | main repos clean before integration |
| 02-architecture | ADR-0016 shell contract; C-5/C-6/C-7/C-8 resolution; phased nav plan | `hive/02-architecture`, 9 commits, clean | read; docs only; no tests claimed by team |
| 03-backend | `api_get_my_dashboard_capabilities` (…0186), `api_get_my_facilities` (…0188), read-model inventory | dirty worktree, 0 commits | **verified**: migrations copied to main, clean reset + 90 files/1602 assertions PASS |
| 04-database | outbox version bump (…0187), ADR-0017, earlier baseVersion audit | files were left uncommitted in **main** working tree (disclosed) | **verified** in same full DB gate |
| 05-frontend | `/outbox` desk, capability-aware nav, 9 unit tests | dirty worktree, 0 commits | **verified**: lint, build, 9/9 node tests, full Playwright 42 PASS after integration |
| 06-ai | AI Scribe readiness register (blocked lane) | untracked doc, 0 commits | doc only; no integration claim |
| 07-clinical | dashboard workflow map, 28 rows, 7 contradictions, G-82 held | untracked doc, 0 commits | doc only; no integration claim |
| 08-security | HIVE bus hardening: identity, RLS on hive tables, spoof tests | hardened `mcp/server.mjs` + schema in place | bus worked under new identity after director/team config fix |
| 09-qa | hive healthcheck; review of …0187 | script in team workspace, no product files | reported 11/11 + 10/10 pgTAP PASS; orchestrator full gate PASS |
| 10-infra | deployment/secret checklist | untracked doc, 0 commits | docs only |

03-backend did not send a full 10-field status report despite the broadcast; its state is derived from
branch inspection. Counted as a reporting defect, not as completed work.

## Verified deliverables (integrated into main working tree, not yet committed)

- 3 migrations + 3 pgTAP files: 90 files / 1602 assertions PASS from clean reset.
- Frontend: 42 Playwright PASS, production build, lint, 9 capability-nav unit tests PASS.
- Website freeze gate PASS after all integration.

## Not integrated / awaiting review

- Team docs on branches: ADR-0016, dashboard read models, clinical workflows, AI readiness, infra checklist.
- Team 03/04/05 work is in main working tree pending independent QA/security review and commit.
- No merges to protected branches without review.

## Open blockers

G-85, G-41, G-82, retention family (human decisions); device `baseVersion` capture still not live at
6 Flutter call sites (guard now moves the version token server-side, so two-device conflict is closer
but device-side capture remains unverified); `WUMI_SCHEMA_REPO_TOKEN`, branch protection, deployment
protection, named clinician/reviewer, missing p95.
