# Phase 3 baseline (read-only)

Date: 2026-11-25 · Status: VERIFIED

- Repo `main` @ `6b88fb5`; `scripts/supervisor.mjs` modified (Phase 2 wiring, uncommitted). Pre-existing untracked work preserved.
- CLI `opencode v2.3.2`; 11 servers previously verified 2.3.2 (Phase 2).
- Running supervisor PID 32772, started 2026-11-24 16:31:58, command `node scripts/supervisor.mjs --interval-ms 60000`. **No AF_* flags in its environment; no OPENCODE_SERVER_PASSWORD. It is running pre-Phase-2 code.** Not restarted.
- tmux `WUMI-HIVE`: `hive` + `supervisor` windows; no founder window (cosmetic).
- Real registry container `wumi-hive-registry`, host :64330, DB `postgres`; counts instructions 3, reports 7, tasks 11, events 68. Product DB container :64322 untouched.
- Backup `docs/af-implementation/evidence/phase2/registry-backup.sql` present, 307,493 B, SHA-256 `92797968d11e9c7d4b98901a59a2c6a53cfbd6b78ec9831fc86790b779a1f6e0`, header `-- PostgreSQL database dump`. Previously restored successfully into `wumi_hive_af_verify_20261125`.
- Migration checksums: 001 `dd6f291e…`, 002 `bd8d6b10…`, 003 `630f2ffb…`; founder permissions `64c5cf21…`.
- Phase 2 suite baseline: 35/35 PASS on isolated clone.
- Approval state: Checkpoints A (registry migration), B (live Founder permissions), C (real Chief prompt), D (unattended), E (production) — all closed.
