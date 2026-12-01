# Phase 2 baseline

Doc ID: HIVE-AF-IMPL-006 · v1.0 · Status: BASELINE (2026-11-25)

## Repository / worktree
- Branch `main` @ `6b88fb5`; no commit, branch or push.
- Pre-existing untracked work preserved: `docs/autonomous-founder/`, `scripts/lanes/`, `state/`, four `workspaces/lane-*` dirs. New Phase 2 files are additive only.

## Runtime
- CLI `opencode v2.3.2`. All 11 servers (4111–4120 + 4131) reported 2.3.2 via read-only `GET /api/info` at Phase 1 baseline; re-verified in Phase 2 suite evidence.
- tmux `WUMI-HIVE`: windows `0 hive`, `2 supervisor`; no `founder` window. Cosmetic only.
- Supervisor PID 32772 running `scripts/supervisor.mjs --interval-ms 60000` from the pre-edit file; **not restarted** after Phase 2 wiring (flags default off).
- Sessions: Founder `ses_e125f68d0ffe87djV0Men74Pth` (:4131), Chief `ses_e1935522fffegHFE3OaFjT0AQj` (:4111), 9 specialists unchanged. No real session prompted in Phase 2.

## Databases
- Real HIVE registry: container `wumi-hive-registry`, DB `postgres`, host :64330, server-side 5432.
- Product DB: `supabase_db_wumi-health`, host :64322 — untouched.
- Real registry counts before Phase 2: instructions 3, reports 7, tasks 11, events 68. Read-only checks only.
- Isolated clones used: `wumi_hive_af_clone_20261125` (Phase 1), `wumi_hive_af_verify_20261125` (fresh pg_dump/restore of real registry, Phase 2).

## MCP / permissions
- Global config: default model `orcarouter/orcarouter/auto` (paid) — root cause of T37 quota errors. Available free models include `opencode/hy4-flash-free`, `opencode/beam-free`.
- No `permission` key in global or Founder workspace config; proposed ruleset not applied (Checkpoint B).

## Provider finding
- T37 quota errors came from the paid default model, not from team model config. `opencode/hy4-flash-free` completed a real answer on a disposable session (`evidence/phase2/provider-success.json`).
- No credits purchased, no billing settings changed, no paid provider used.

## Gates entering Phase 2
Gate 0 PASS · Gate 1 PARTIAL · Gate 2 NOT TESTED · Gate 3 NOT STARTED. Checkpoints A–E closed.
