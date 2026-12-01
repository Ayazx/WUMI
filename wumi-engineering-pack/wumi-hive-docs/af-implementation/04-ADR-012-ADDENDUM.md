# ADR-012 addendum — supported OpenCode versions

Doc ID: HIVE-AF-IMPL-004 · v1.0 · Status: PROPOSED amendment, history preserved

Original ADR-012 in `docs/autonomous-founder/13-ADRS.md` pinned `2.2.5`. Not edited — this addendum records the verified change.

**Context:** 2026-11-25 inventory: CLI `2.3.2`; all 11 servers `2.3.2`; probe/live-test baseline `2.2.5`. Captured 2.3.2 OpenAPI (`docs/.../notes/openapi-232.json` in architecture-run) shows all used endpoints, `delivery` enum and `msg_` id pattern unchanged; event enum grew 96→98 with no removals. T37 (`docs/af-implementation/evidence/t37/`) verified non-blocking prompt, inbox events, `active` map, `msg_*` dedup, interrupt+follow-up, wait-idle, SSE reconnect + history recovery, delete→404, and `provider.quota` error completion on 2.3.2. Successful-answer path NOT TESTED (provider out of credits).

**Decision:** support range `{2.2.5, 2.3.2}`. Startup check reads `GET /api/info` and refuses unknown versions. Driver owns version-specific behaviour; no upgrade performed by this work.

**Rejected:** silent pin change; assuming schema compatibility implies runtime identity; upgrading OpenCode.

**Consequences:** T37 must be re-run if a new version appears; ADR remains a doc change only.

**Reversal condition:** a version outside the tested set is observed in production, or 2.3.2 runtime shows a behavioural divergence on a re-run.
