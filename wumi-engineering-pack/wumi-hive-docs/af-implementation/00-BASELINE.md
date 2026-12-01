# AF implementation baseline

Doc ID: HIVE-AF-IMPL-000 · v1.0 · Status: BASELINE (read-only, 2026-11-25)
Repo: `wumi-hive` · branch `main` @ `6b88fb5` · no commit made.

## Repository
- Pre-existing untracked work preserved: `docs/autonomous-founder/` (accepted architecture copy), `scripts/lanes/register-w1.sh`, `state/*`, `workspaces/lane-contracts-migrations/`, `lane-pharmacy-db/`, `lane-pharmacy-web/`, `lane-rails-web/`. None modified.
- No `modules/`, `tests/`, `config/migrations/` existed at baseline.

## Runtime
- CLI: `opencode v2.3.2` (packet reconciliation confirmed).
- Servers: 11 `opencode serve` processes, ports 4111–4120 + 4131; all report 2.3.2 via `GET /api/info`.
- Sessions: Founder `ses_e125f68d0ffe87djV0Men74Pth` (:4131); Chief `ses_e1935522fffegHFE3OaFjT0AQj` (:4111); 9 specialists unchanged. No session prompted in this baseline.
- tmux `WUMI-HIVE`: windows `0 hive`, `2 supervisor` only — **no `founder` window** (divergence from architecture). Control room is cosmetic; not a blocker.
- Supervisor: PID 32772, `node scripts/supervisor.mjs --interval-ms 60000`. No lease.
- Harness service PID 64077 (`opencode serve --service`) untouched.

## Database
- Registry container `wumi-hive-registry`, host :64330, postgres:17, volume-backed. All DB reads used `SET default_transaction_read_only = on`.
- Product DB container `supabase_db_wumi-health`, host :64322 — untouched.
- Registry counts at baseline: `executive.instructions=3`, `executive.reports=7`, `hive.sessions=15` (11 teams + 4 lane sessions), `registry.tasks=11`, `registry.events=68`.
- Discrepancy vs packet: packet recorded 11 sessions / 6 tasks / 18 events; concurrent lane work advanced the registry. **Current registry is authoritative.** No row modified.

## MCP / permissions
- Global config has no `agent`/`permission` keys. Founder workspace MCP stdio `wumi-hive` with `HIVE_TEAM=00-founder`, `HIVE_AGENT_ID=hive-00-founder`, DSN to :64330. No permission enforcement.

## Known discrepancies
1. CLI/servers 2.3.2 vs architecture pin 2.2.5 → T37 required.
2. Registry counts advanced (lanes) → backfill assertions must be count-relative, not absolute.
3. tmux founder window absent → document only.
4. 4 lane sessions registered → Gateway must not assume exactly 11 `hive.sessions` rows.

## Safety gates at baseline
- Gate 0: PASS (packet reconciled; runtime inventoried; version discrepancy resolved).
- Gate 1: NOT TESTED.
- Checkpoints A (real registry), B (live Founder permissions), C (real Chief), D (unattended), E (production): all closed pending explicit approval.
