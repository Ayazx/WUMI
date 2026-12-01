# Phase 3 approval requests (one at a time)

Doc ID: HIVE-AF-IMPL-013 · v1.0 · Status: REQUESTED, NONE GRANTED

## AF3-A — Real registry migration
**Operation:** Apply migrations 001–003 to real HIVE registry. **Target:** `wumi-hive-registry`, :64330, DB `postgres`. **Files/checksums/commands/rollback:** `12-REGISTRY-ACTIVATION-PACKAGE.md`. **Status:** BLOCKED.

## AF3-B — Controlled supervisor restart with AF flags
**Operation:** Restart the supervisor process after AF3-A, with AF flags enabled in dependency order.
**Reason:** Running PID 32772 started 2026-11-24 and holds pre-Phase-2 code with no AF flags; controller cannot be active without a restart.
**Exact target:** tmux window `WUMI-HIVE:supervisor`, PID 32772, command `node scripts/supervisor.mjs --interval-ms 60000`.
**Exact files/records affected:** process only; no session, no registry rows deleted. New rows only in `hive.signals/outbox/turns/leases/audit_log` after AF3-A.
**Exact command:** controlled stop (`kill -TERM 32772`, graceful handler releases lease) then `cd wumi-hive && AF_DATABASE_ENABLED=1 AF_LEASE_ENABLED=1 AF_GATEWAY_ENABLED=1 AF_GOVERNOR_ENABLED=1 AF_EVENTBUS_ENABLED=1 AF_CONDUCTOR_ENABLED=1 AF_WATCHDOG_ENABLED=1 AF_FOUNDER_WAKE_ENABLED=1 OPENCODE_SERVER_PASSWORD=<env> node scripts/supervisor.mjs --interval-ms 60000` in tmux window.
**Expected result:** one lease holder, startup RECONCILE, no duplicate outbox sends, `hive status` reflects real state.
**Risk:** brief dispatch pause; stale lease if graceful stop fails.
**Backup:** registry backup from AF3-A; pre-restart state snapshot in evidence.
**Rollback:** stop new process, restart original command with no AF flags.
**Tests already passed:** 38/38 isolated suite; supervisor `--once` with flags off; takeover/stale-owner tests.
**Tests remaining:** post-restart health, lease, duplicate-supervisor and reconciliation checks against real registry.
**Unchanged:** sessions, permissions, host config, website, Desktop `Wumi`, production.
**Status:** NOT APPROVED.

## AF3-C — Live Founder workspace permissions
**Operation:** Insert proposed ruleset into `workspaces/00-founder/.opencode/opencode.json` and restrict MCP tool exposure to Founder allow-list.
**Reason:** Founder is currently unrestricted; Gate 1 requires technical enforcement.
**Exact target:** that one workspace config file; no session change.
**Files/checksums:** `config/founder-permissions.proposed.json` SHA-256 `64c5cf210bd76cc680780341007cffe8723870d0d0a99eb6079b66a172ee3370`.
**Expected result:** edit/write/patch/bash denied; protected paths denied; Founder tools limited to 23 allow-list entries.
**Risk:** Founder loses direct repo writes (intended); possible server restart needed for config reload — not part of this approval.
**Backup:** copy of current workspace config in evidence before change.
**Rollback:** remove `permission` key; restore prior MCP exposure.
**Tests passed:** 7/7 isolated permission tests.
**Status:** NOT APPROVED.

## AF3-D — First real Chief synthetic instruction
**Operation:** Send one harmless synthetic instruction to existing Chief session.
**Exact session/server/directory/prompt/files:** `14-REAL-CHIEF-SYNTHETIC-PLAN.md`.
**Risk:** real session history gains one instruction/answer; no repo outside isolated dir.
**Rollback:** mark instruction cancelled; delete isolated dir; session history retained (never deleted).
**Status:** NOT APPROVED. Do not infer approval from Phase 3 directive.

## AF3-I — Migration 004 (findings review queue) — NEW, NOT REQUESTED
`config/migrations/004_findings_review_queue.sql` is applied on the isolated clone only. Self-direction degrades without it (`findings: NOT_AVAILABLE`). Required only for finding-driven task generation on the real registry; not part of AF3-A. Separate approval if that capability is wanted live.

## AF3-E — Unattended execution / Gate 2
Separate later decision. Not requested now.

## Package verification (2026-11-26, read-only)
AF3-A package `12-REGISTRY-ACTIVATION-PACKAGE.md` states exact target, files/checksums, current schema, backup/checksum, exact commands, verification query, expected result, risk, rollback and exclusions. AF3-B package `16-SUPERVISOR-ACTIVATION-PACKAGE.md` now states current vs proposed code hashes, all eleven flags and dependencies, dry-run preflight, controlled restart, verification, failure response and non-goals. AF3-C and AF3-D packages remain separate. None of these documents is an approval.
