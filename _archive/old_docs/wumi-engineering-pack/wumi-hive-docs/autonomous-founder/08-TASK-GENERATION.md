# 08 — Autonomous task generation (H)

Doc ID: HIVE-AF-008 · v1.0
**Status:** PROPOSED (commands and roadmap slices VERIFIED from repo evidence)
Evidence: both product repos' `.github/workflows/*.yml`, `package.json`, `scripts/`; `WUMI-RM-002`; `registry_schema.sql` (`apply_event`); `mcp/server.mjs:426-524`; doc 07 migration 005.
Traces to: requirements 4, 8, 9, 11; directive §5.
Linked: state model doc 07 §5.4; fingerprints DDL `schema/005_findings_journeys.sql`.

## 1. Pipeline (numbered)

1. **SCAN** — deterministic scanners run in sandboxed workers with read-only access to a worktree; emit findings with evidence path, not prose.
2. **NORMALISE + FINGERPRINT** — §3.
3. **DEDUPE** — exact fingerprint match first; then near-duplicate clustering (subject overlap + trigram similarity in Postgres); LLM adjudication only for ambiguous clusters, and only through the Chief (directive 6).
4. **CLASSIFY** — check against ADRs, active decisions and accepted limitations; then verify by deterministic re-run or independent verifier.
5. **VALUE GATE** — §5; reject/park anything without a product link.
6. **COMPILE** — verified finding → candidate task payload (objective, criteria, scope, risk, evidence) → Founder curates into an objective.
7. **PROMOTE** — Chief creates the task through `hive_task_create` → `registry.events` → `registry.tasks` via `apply_event` (R15). **Never** write `registry.tasks` directly.
8. **TRACK** — outcome verified by `hive.evidence`; resolution keeps the detecting check as a regression guard.

Ownership: Founder owns *what*, Backlog Engine owns *discovering/deduplicating*, Chief owns *how*. No scanner addresses a specialist directly.

## 2. Scanner catalogue — ACTUAL commands (not generic)

All commands are read-only against a throwaway/checkout worktree; heavy runs use a bounded worker slot (doc 06 §7).

| Scanner | Evidence source | Actual command / file | Mode | Cadence |
|---|---|---|---|---|
| Test suite (Flutter) | unit/widget tests | `bash wumi-health/scripts/run_dart_suite.sh` (derives batches, **aborts on coverage mismatch**), or CI's `flutter test --reporter expanded` | deterministic | on repo change |
| Static analysis (Flutter) | analyzer | `flutter analyze` (CI job `app`) | deterministic | on repo change |
| Workstation lint + token/PHI gates | ESLint + scripts | `npm run lint` in `wumi-platform/apps/hospital-web` = `eslint && node scripts/check-tokens.mjs && node scripts/check-phi-logs.mjs` (G-75, G-31, planted-violation self-tests) | deterministic | on repo change |
| Workstation typecheck/build | Next | `npm run build` in `apps/hospital-web` (CI sets throwaway Supabase env) | deterministic | on repo change |
| Dependency audit | runtime deps | `npm audit --omit=dev --audit-level=critical` (CI security job) | deterministic | nightly |
| Secret scan | whole history | `gitleaks` via `gitleaks/gitleaks-action@v2` (both repos, `fetch-depth: 0`) | deterministic | on change + nightly |
| DB schema / pgTAP | migrations + tests | `supabase start && supabase db reset && supabase test db` in `wumi-health` (287 SQL files under `supabase/`; roadmap reports 91 pgTAP files / 1617 assertions at milestone 003) | deterministic | on migration change |
| E2E + a11y | Playwright | `npx playwright test` in `apps/hospital-web` after Supabase reset; **CI gate currently inactive** until `WUMI_SCHEMA_TOKEN`/`WUMI_SCHEMA_REPO` are set (G-76) — scanner must report this as a finding, not a pass | deterministic | every integration |
| Access-control review | SQL policy audit | `psql -f wumi-platform/scripts/access_review.sql` against a scratch DB | deterministic | weekly |
| Restore rehearsal | backup/restore | `bash wumi-health/scripts/rehearse_restore.sh` (records RTO/RPO) | deterministic | weekly |
| WCAG audit | rendered pages | `python3 wumi-health/scripts/wcag_audit.py` | deterministic | on UI change |
| Website freeze | frozen site | `bash wumi-hive/scripts/check-website-freeze.sh` (tracked hashes + 5 live routes; class D — scan only, never modify) | deterministic | every integration |
| Requirements traceability | roadmap slices | parse `WUMI-RM-002` G-ids vs code/tests/journey stages | deterministic + LLM mapping | nightly |
| Journey readiness | executable checks | `hive.v_journey_readiness` from `hive.journey_stages.e2e_ref` | deterministic | every integration |
| AI capability / evaluations | AI features vs eval framework | inventory 06-ai features against `06-ARTIFICIAL-INTELLIGENCE/EVALUATION-FRAMEWORK.md`; clinical AI blocked until numbers exist (WUMI-RM-002 Phase 5) | deterministic + LLM | weekly |
| Discovery sweep | area rubric | Chief-led specialist review, returns via `hive_file_finding` | LLM-assisted | weekly or ready-backlog < 10 |
| Docs/ADR drift | claims vs code | compare constitution/ADR claims to command outputs; drift becomes SUSPECTED | LLM-assisted then verified | weekly |

Scanner that fails to run is itself a finding (`SCANNER_UNAVAILABLE`), never a silent pass (ADR-0009: an always-red or silently-skipped gate teaches the team to ignore red).

## 3. Sandboxing

- Workers run with a read-only bind of the worktree; no network egress except package registries; no credentials; no DB write role except a restricted `hive_findings` role that may INSERT into `hive.findings`/`finding_fingerprints` only.
- Commands with side effects (`supabase start`, restore rehearsal) run in a disposable clone with its own ports/database from the allocated pool, never against a live environment.
- Findings carry `evidence_path` and `command` + exit code/output digest (`hive.evidence`); raw output is never pasted into a briefing.

## 4. Finding model and fingerprint

```js
fingerprint = sha256(
  normalize(scanner) + '|' + normalize(rule) + '|' +
  normalize(subject) + '|' + normalize(claim)
)
// subject = repo-relative path / symbol / route, lowercased, line numbers stripped
// claim = whitespace-collapsed, version strings and hashes stripped
```
Fields: `fnd_id`, `fingerprint`, `scanner`, `rule`, `subject`, `claim`, `evidence_ids[]`, `evidence_path`, `state`, `priority`, `value_link`, `task_id`, `produced_by`, `created_at` (DDL 005).

Classification states and transitions (doc 07 §5.4): `SUSPECTED → VERIFIED | INTENTIONAL | ACCEPTED_LIMITATION | DUPLICATE | NEEDS_APPROVAL → TASKED → RESOLVED → REGRESSED`. INTENTIONAL links an ADR/decision; ACCEPTED_LIMITATION requires owner, rationale, review_by; REGRESSED reopens at raised priority with a root-cause task.

## 5. Deduplication, prioritisation, value gate

- Fingerprint index is permanent; scanners emit **deltas** against it, so unchanged known state produces no signal.
- Near-duplicates: subject overlap + trigram similarity (>0.85 [PROPOSED]) in Postgres; ambiguous clusters get LLM adjudication via the Chief, never silent merge.
- Priority score `[PROPOSED] = (impact × confidence × urgency + unblock_value) / effort`. Impact weighted by journey criticality and user visibility. A verified P0 (security, data integrity, blocked integration branch) outranks everything.
- **Value gate** — a task is approved only if it links to a journey stage, a key result, a verified security/reliability defect, or a constitution requirement. Otherwise `PARKED` with reason + review_by.
- Capacity mix (50/20/20/10) and all numeric thresholds are [PROPOSED] and require human confirmation (doc 17 D-06); they are not asserted as policy.

## 6. Promotion into `registry.tasks`

1. Founder approves candidate → objective link.
2. Chief calls `hive_task_create` with a unique `idempotency_key` and independent reviewers [VERIFIED-CODE: mcp/server.mjs:426-472].
3. Tool inserts `registry.tasks` (state `CREATED`) and `registry.events` (`TASK_CREATED`) in one transaction; `apply_event` validates and projects state [VERIFIED-DB].
4. Supervisor Core dispatch moves READY→ASSIGNED→IN_PROGRESS exactly once per cycle [VERIFIED-CODE: scripts/supervisor.mjs:89-108].
5. Finding state → TASKED with `task_id`; resolution writes evidence; regression guard is the original deterministic check.

## 7. Anti-rediscovery and loop guards

- Permanent fingerprint index; suppression and resolution always carry reason + review_by.
- Every resolved finding keeps its detecting check as a regression guard.
- Task has at most 2 rework attempts, then Founder must reframe or escalate (doc 03 §7).
- Founder may not reissue a substantially identical instruction after failure (`state_hash` delta rule, doc 03 §6).
- Health metrics: rediscovery rate, suppression hits, backlog depth/age (`hive.v_rediscovery_rate`, migration 006).
- Ready backlog capped at 40; older candidates parked, not deleted.

## Appendix A — Illustrative seed backlog (real evidence, ≤25 findings)

All rows are **ILLUSTRATIVE** — derived from verified repository/findings evidence; they are scan *inputs*, not asserted defects. Each must pass the pipeline (verify, classify, value-gate) before promotion.

| # | Finding (illustrative) | Evidence path | Initial class |
|---|---|---|---|
| F01 | Supervisor has no leader lease or session awareness | `wumi-hive/scripts/supervisor.mjs:26-147` | VERIFIED (design gap) |
| F02 | Chief report writes a row but wakes nobody | `wumi-hive/mcp/server.mjs:624-637`; repo-wide grep | VERIFIED |
| F03 | `hive_founder_instruction` leaves row `CREATED` when `postToChief` throws | `mcp/server.mjs:612-621`; `executive_schema.sql` default | VERIFIED |
| F04 | MCP `validateEndpoint` rejects :4131 | `mcp/server.mjs:76-84` | VERIFIED |
| F05 | Founder has no permission ruleset / read-only enforcement | global `opencode.json` key inventory | VERIFIED |
| F06 | `hive_chief_report` accepts `done` with unresolved criteria | `mcp/server.mjs:624-637` | VERIFIED |
| F07 | Provider quota failure returns idle-looking completed turn | `live-test/RESULTS.md` L5 | VERIFIED |
| F08 | Chief model drift between teams.json (`beam-free`) and sessions.tsv (`hy4-flash-free`) | `config/teams.json`; `state/sessions.tsv` | VERIFIED |
| F09 | e2e CI gate inactive until schema token secret set (G-76) | `wumi-platform/.github/workflows/e2e.yml` guard step | VERIFIED / NEEDS_APPROVAL |
| F10 | PHI-log gate depends on external private schema repo token | `wumi-platform/.github/workflows/ci.yml` | VERIFIED / NEEDS_APPROVAL |
| F11 | Website freeze covers tracked files + 5 routes only | `scripts/check-website-freeze.sh` | SUSPECTED (coverage) |
| F12 | Registry container restart policy `no` | `phase0-findings.md §d/f` | VERIFIED |
| F13 | No launchd/cron/watchdog for supervisor | `phase0-findings.md §f`; no plist found | VERIFIED |
| F14 | 4 registry.tasks stuck in CREATED with no events | aggregate counts (read-only) | SUSPECTED |
| F15 | G-42/G-44/G-47/G-50/G-66/G-85 remain NEEDS DECISION | `wumi-platform/docs/decisions/G-*.md` | NEEDS_APPROVAL |
| F16 | Clinical AI blocked until evaluation framework has numbers | `WUMI-RM-002` Phase 5; `EVALUATION-FRAMEWORK.md` | VERIFIED / gating |
| F17 | G-11 rails settlement not yet implemented | `WUMI-RM-002` Phase 3 | VERIFIED (roadmap) |
| F18 | G-10 lab result entry not yet implemented | `WUMI-RM-002` Phase 1 | VERIFIED (roadmap) |
| F19 | G-03 pharmacy ack payload port outstanding | `WUMI-RM-002` Phase 1 | VERIFIED (roadmap) |
| F20 | G-04 printable receipts outstanding | `WUMI-RM-002` Phase 1 | VERIFIED (roadmap) |
| F21 | Offline hardening residual [UNPROVEN] real handset/keystore | `WUMI-RM-002` addendum 2026-11-17 | SUSPECTED |
| F22 | pgTAP file count (287 SQL files) vs milestone claim (91 files/1617 assertions) needs reconciliation | `wumi-health/supabase`; `WUMI-RM-002` addendum | SUSPECTED |
| F23 | `hive.sessions` has no freshness check for :4131 in healthcheck | `scripts/hive-healthcheck.sh` checks 4111–4120 only | VERIFIED |
| F24 | No stale-heartbeat alert on `registry.cycles.heartbeat_at` | `phase0-findings.md §f` | VERIFIED |
| F25 | Session-prompt `types` SSE filter contract (comma → 400) undocumented in HIVE code | `live-test/RESULTS.md` L3 | VERIFIED |

Promotion of any row is a human-visible action through `registry.events`; none is auto-created by this document.
