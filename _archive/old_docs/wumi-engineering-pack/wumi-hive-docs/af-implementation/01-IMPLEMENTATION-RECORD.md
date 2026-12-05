# AF implementation record

Doc ID: HIVE-AF-IMPL-001 · v1.0 · Status: LIVE RECORD (2026-11-25)

## Phase log

| Phase | Objective | Files | Tests | Status |
|---|---|---|---|---|
| 0 | Re-baseline | `00-BASELINE.md` | read-only inventory | PASS |
| 7 | T37 2.3.2 verification | `tests/t37.mjs`, `evidence/t37/*` | 8 prompts, 0 unexpected errors, delete 204→404 | PARTIAL — provider quota blocked successful-turn path |
| 8 | Durable state | `config/migrations/001..003_*.sql`, `modules/db.mjs` | migrations 4/4 on clone | PASS on clone; real registry BLOCKED (A) |
| 9 | Gateway + idempotency + fencing | `modules/gateway.mjs`, `modules/lease.mjs` | integration 4/4 (throwaway sessions, clone DB) | PASS in isolation |
| 10 | report.ready + wake + review | `modules/eventbus.mjs`, `modules/conductor.mjs`, migration 003 trigger | migration + integration PASS; one wake, no duplicate after reconcile | PASS in isolation |
| 11 | Permissions | `modules/governor.mjs`, `config/founder-permissions.proposed.json`, `02-CAPABILITY-MATRIX.md` | permissions 3/3 | PARTIAL — live workspace unchanged (B) |
| 12 | Lease/fencing | `modules/lease.mjs` | stale owner rejected after takeover | PASS |
| 13 | Failure classification + watchdog | `modules/failure.mjs`, `modules/watchdog.mjs` | unit 5/5; quota observed in T37 | PASS (unit/live observation) |
| 14 | Supervisor/conductor wiring | — | — | NOT IMPLEMENTED (modules not wired into `supervisor.mjs`; no flags added) |
| 15 | Task generation | — | — | NOT IMPLEMENTED (phase 9 of directive) |
| 16 | Supervised synthetic skeleton with real Chief | — | — | BLOCKED (C) |
| 18 | Real registry migration | `03-MIGRATION-REPORT.md` | clone only | BLOCKED (A) |
| 19 | Unattended readiness | — | — | DISABLED (D) |

## Runtime / DB
- CLI and servers: 2.3.2. ADR addendum: `04-ADR-012-ADDENDUM.md`.
- Clone DB: `wumi_hive_af_clone_20261125` on :64330. Real registry DB `postgres` on :64330 **not modified**: instructions 3, reports 7, tasks 11, events 68 before and after.
- Sessions touched: only throwaway sessions created/deleted by `tests/t37.mjs` and `tests/integration-loop.test.mjs`; all verified 404 after deletion. No Founder/Chief/specialist session prompted, interrupted or changed.

## Full suite evidence
`evidence/full-suite.log`: 16 tests, 16 pass, 0 fail (migrations 4, modules 5, permissions 3, integration 4). Command:
```
AF_CLONE_DB=wumi_hive_af_clone_20261125 \
AF_DATABASE_URL=<clone DSN from .env, value not printed> \
OPENCODE_SERVER_PASSWORD=<env> \
node --test --test-concurrency=1 tests/*.test.mjs
```

## Errors encountered and fixed
- T37 JS regex inline flag `(?i)` invalid in Node → replaced with `/gi`.
- `inet_server_port()` reports container-side 5432 → test asserts DB name, not host port.
- Lease `renewLease` used `$3` for both token and TTL → corrected to `$4`.
- Watchdog interval cast invalid → `now() - $1::bigint * interval '1 millisecond'`.
- Tests were not rerunnable on the same clone (fixed keys) → keys made unique per run.
- Provider quota (402) on every throwaway turn → recorded, not hidden; successful-answer path remains NOT TESTED.

## Remaining defects / gaps
- No live Founder permission ruleset (B).
- No real Chief instruction (C) — the loop has not run on production sessions.
- Provider quota must be resolved before any live loop (model/credits decision D-04).
- Supervisor module wiring and task generation not implemented.
- Full restart of supervisor, machine-sleep and host liveness (D-13) untested.

## Checkpoints
A real registry migration: BLOCKED. B live Founder permissions: BLOCKED. C real Chief session: BLOCKED. D unattended: DISABLED. E production/external: not attempted.

## Gate status
Gate 0: PASS. Gate 1: PARTIAL (T37 partial; synthetic loop PASS in isolation; real-session skeleton not run). Gate 2: NOT TESTED. Gate 3: NOT STARTED.
