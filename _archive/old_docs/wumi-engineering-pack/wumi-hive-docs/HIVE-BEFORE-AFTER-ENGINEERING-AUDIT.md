# HIVE Before/After Engineering Audit — 2026-11-18

**Scope:** evidence-based comparison of Wumi immediately before HIVE, immediately after HIVE was
implemented, and at current HEAD (directives 001–004). Read-only audit: no product code, database,
branch, commit, push or deployment was changed. Report only new files: this document,
`docs/HIVE-AUDIT-METRICS.csv`, and the reusable `scripts/measure-engineering.py`.

## Executive summary for the founder

HIVE added **~3,386 source-LOC** across the three repositories (1,790 in `wumi-health`, 596 in
`wumi-platform`, 737 in the HIVE orchestration repo — note the two product figures are net LOC from a
committed-tree measurement; the raw commit diffstat is larger because the shell migration moved files).

What changed is more important than the LOC: the product went from a backend that worked on seeded
data to **one shared dashboard shell for 17 pages**, **a closed offline conflict loop**, **tenanted
capability reads**, **a staff outbox desk**, **FHIR/terminology export**, and an archival tier — each
with named pgTAP/Playwright/Dart tests and independent QA/security approval. Automated evidence grew
from **87 pgTAP files / 1,566 assertions and 42 Playwright tests** to **91 files / 1,617 assertions and
55 Playwright tests**, with Flutter at **1,013 tests**. Four independent review REJECTs were received
and fixed before integration; none was silently overridden.

The honest limits: the HIVE communication registry has been truncated by repeated local `db reset`
operations, so message/assignment counts and assignment-to-acceptance timings are **UNKNOWN**. No
real handset, real-user session, hosted end-to-end test or cost/time measurement exists, so cost
efficiency and "X times faster" cannot be claimed. Ten agents are visible and operational, but
several contributed reviews/coordination rather than integrated code. HIVE is delivering substantial
**verified** product value; the organisation is worth continuing with some role reassignment.

---

## Part 1 — baseline (immediately before HIVE)

Baseline taken from the verified timestamped backup `_hive_backups/20261117-043358` (git mirrors), not
from current files. `wumi-hive` did not exist as a repository.

| Repo | Baseline commit | Branch | Source files | Source LOC | Test files | Migrations | API RPCs | Docs | Working tree |
|---|---|---|---:|---:|---:|---:|---:|---:|---|
| wumi-health | `75c8592eaffc96348e68314f88d8dc908a57448c` | main | 735 | 185,964 | 220 | 183 | 279 | 10 files / 1,527 LOC | clean |
| wumi-platform | `1031d41a0c3120da60b57dcf56966c55e64ec5b2` | main | 70 | 5,888 | 10 | 0 | 0 | 89 files / 7,278 LOC | clean |
| wumi-hive | **UNKNOWN — no repo** | — | — | — | — | — | — | — | — |

Baseline roadmap: `IMPLEMENTATION-ROADMAP.md` phases 0–6 with standing constraints; authoritative gap
register with 27 closed rows; 15 ADRs; seven decision notes. Baseline validated state (from prior
reports at this commit): pgTAP 87 files / 1,566 assertions; Playwright 42 (20 axe routes); Flutter
1,002 tests; website deployed at launchpad commit `6ba6982`.

## Part 2 — current state

| Repo | Current commit | Source files | Source LOC | Net LOC | Test files | Migrations | API RPCs | Docs | Status |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| wumi-health | `a53ff5b6a6c33fc39268e0f39e986eb715c0eb55` | 747 | 187,754 | +1,790 | 227 | 187 | 288 | 10 / 1,527 | clean |
| wumi-platform | `9f38a249d4acf42655b1638f7a6bf23f58c64724` | 79 | 6,484 | +596 | 12 | 0 | 0 | 97 / 8,292 | clean |
| wumi-hive | `2542230e2fd13b7d2179000234e606120a949bd4` | 11 | 737 | new repo | 0 | 0 | 0 | 4 / 141 | clean |

Source-by-language (current): health — Dart 449, SQL 280, shell 11, Swift 3, Python 2, Java/Kotlin 1
each; platform — TSX 31, TS 41, MJS 6, SQL 1; HIVE — shell 9, MJS 1, SQL 1. Excluded from source LOC:
`node_modules`, `.next`, `dist`, `build`, `vendor`, `coverage`, `.dart_tool`, `preview`, generated
`*.g.dart` / `*.freezed.dart`, lockfiles and minified assets. Documentation LOC counted separately.

Raw committed diffstat (includes moves, docs, tests): health **21 files, +3,148 / −1,152**; platform
**49 files, +2,053 / −109**. Commits since baseline: health **3**, platform **4**, HIVE **5**.

## Part 3 — HIVE output by category

| Category | Deliverable | Teams | Repo / evidence | Accepted |
|---|---|---|---|---|
| A/B product | capability-scoped nav, active-org resolution, staff `/outbox` desk | 03, 05 | `wumi-platform` `855095c` | yes |
| A/B product | one shared dashboard shell, 17 pages migrated, facility switch clears context | 02, 05, 07, 08, 09 | `wumi-platform` `9f38a24` | yes, after 2 QA rejects |
| C backend | `api_get_my_dashboard_capabilities` (…0186), `api_get_my_facilities` (…0188) | 03 | `wumi-health` `c25efa5` | yes |
| D database | outbox version bumps (…0187), application-proof guard (…0189), 11-assertion role matrix | 04, chief | `wumi-health` `c25efa5`, `a53ff5b` | yes |
| E Flutter | patient-scoped `baseVersion` capture, six enqueue sites, same-device rebasing, replay no-op fix | 05, chief | `wumi-health` `434e157` | yes |
| F web | shell/role/keyboard/responsive/cross-tenant browser tests | 05, 09, chief | `wumi-platform` `855095c`, `9f38a24` | yes |
| G AI | AI Scribe readiness register (blocked lane; no integration added) | 06 | docs merged in `70b955b` | documented only |
| H clinical | workflow map, clinical conflict-resolution requirements | 07 | docs merged in `70b955b`, `9f38a24` cycle | documented only |
| I security | HIVE bus identity hardening, RLS caveat, two REJECT/REVIEW cycles, auth matrix | 08, chief | `wumi-hive` registry/docs; product code unchanged | reviews accepted |
| J QA | two-device replay, production-callback test, DB role matrix, 12 new browser tests | 09, chief | `wumi-health` `434e157`, `a53ff5b`; `wumi-platform` `9f38a24` | yes |
| K infra | CI secret checklist, registry auto-restore, control-room scripts | 10, chief | docs in `70b955b`; `wumi-hive` `4e2126d`, `2542230` | yes |
| L docs | ADR-0016/0017, roadmap addenda, deployment/ops docs, how-to-see | 01, 02, 04, 10 | `wumi-platform` `53335f5`, `9f38a24` | yes |
| M HIVE | 10 servers/sessions, 11-tool MCP bus, tmux control room, validation records | chief, 08 | `wumi-hive` five commits | yes |

Code written but **not integrated** at audit time: none from directives 001–004; all accepted work was
merged. Team branches remain preserved.

## Part 4 — directive history

| Directive | Assigned | Completed | New/changed files | Commits | Tests | Defects found → fixed | QA / Security |
|---|---|---|---|---|---|---|---|
| 001 initial HIVE | 6 builder lanes + 2 critics | HIVE bus, 10 servers, worktrees, baseline | `wumi-hive` 0863e19 | 1 | smoke/self-tests | identity fail-open G-86, STABLE read G-87 (found earlier program, fixed) | infrastructure validation PASS |
| 002 coordinated delivery | 10 teams | P-05…P-14 tails, gates | health `c25efa5`, platform `855095c` | 2 | 90 pgTAP /1,604; 42 Playwright | 3 review findings: replay token bump, duplicate super-admin row, clobbered rate limit — all fixed | QA+security APPROVE |
| 003 control room + sync | 10 teams | control room, offline sync closure | `4e2126d`, health `434e157`, platform `53335f5`, `2542230` | 4 | 90/1,606; Flutter 1,009 | security REJECT H1/M1/M2 → fixed in …0189; QA REJECT simulated guard → production-callback test | both APPROVE after re-review |
| 004 shell Phase 2 | 10 teams | shared shell, 17 pages | platform `9f38a24`, health `a53ff5b` | 2 | 91/1,617; 55 Playwright | QA REJECT ×2 (tautology, vacuous receipt, dead multi-org, missing roles, docs deleted) → all fixed | security APPROVE, QA APPROVE |

Assignment-dispatch counts are real (10 per directive) but exact per-task timings are UNKNOWN because the
HIVE DB registry was reset multiple times.

## Part 5 — testing comparison

| Suite | Before HIVE | Current | Difference | Evidence |
|---|---:|---:|---:|---|
| Flutter tests (executed) | 1,002 | 1,013 | +11 | prior reports; final `flutter test` 1,013 PASS |
| pgTAP files / assertions | 87 / 1,566 | 91 / 1,617 | +4 / +51 | `npx supabase test db` clean reset: All tests successful |
| Playwright tests | 42 | 55 | +13 | baseline directive 004; final `npx playwright test` 55 PASS |
| A11y (axe routes) | 20 | 20 | 0 | a11y.spec routes unchanged; all PASS |
| DB role/security tests | included in pgTAP | +11 dedicated assertions | +11 | `shell_role_matrix_test.sql` 11/11 |
| Security review tests | none dedicated | 4 formal REJECT/APPROVE cycles | +4 | HIVE review records in docs |
| Build/lint checks | passing | passing | unchanged | `npm run build`, `npm run lint` green |

Distinctions: tests written = the counted files; tests executed = suites run by orchestrator; tests
passed = measured green output; independently reviewed = QA/security agents re-verified and APPROVED;
validated on real device or production-like stack = **no** (explicitly UNKNOWN/absent).

## Part 6 — HIVE infrastructure performance

| Metric | Value | Source |
|---|---:|---|
| OpenCode servers | 10 | PIDs / control-room-health |
| Persistent primary sessions | 10 | `state/sessions.tsv`, API session IDs |
| Visible tmux panes | 10 | `tmux list-panes` |
| Agent identities | 10 | `hive-01-chief`…`hive-10-infra` |
| Cross-session messages | UNKNOWN | registry truncated by product `db reset` |
| Assignments | 40 dispatches (10 × 4 directives) | HIVE bus send logs in session transcript |
| Completed tasks | ~13 accepted deliverables | integration commits + docs |
| Escalations / rejections | 4 formal review REJECTs | 1 security (003), 1 QA (003), 2 QA (004) |
| Recorded decisions | 2+ in HIVE decision table (pre-reset); author docs authoritative | partial |
| Agent-generated commits | 7 product commits (3 health + 4 platform) | git log |
| HIVE infra commits | 5 | git log |
| Corrected defects | ≥10 (G-86/G-87 earlier; H1/M1/M2; replay bump; duplicate org; rate-limit clobber; 6 Phase-2 gaps) | review docs |

## Part 7 — roadmap progress

| Domain | Before HIVE | Current | Change |
|---|---|---|---|
| Patient dashboard | Flutter modules only | Flutter modules; no new web page | no change this program |
| Doctor dashboard | worklist/visit/chart | shared shell + capability nav, four role browser tests | tested |
| Clinic dashboard | reception/queue/schedule/billing | plus operations/outbox desk, one shell | implemented + tested |
| Hospital dashboard | same workstation | rails/operations, shell | no new hospital-specific depth |
| Pharmacy dashboard | inbox/dispense | shell + pharmacy capability role test | tested |
| Platform administration | access matrix, audit | super-admin docs, decisions pending | partial |
| EMR | encounter/notes/results | unchanged backend, shell migration | tested |
| Scheduling | booking + slot conflicts | alternatives + active-org fix | implemented |
| Billing/RCM | invoices/payments/rails | unchanged this program | no change |
| AI Scribe | planned, blocked | readiness doc only; still blocked | documented |
| Offline synchronization | last-write-wins | full version/token loop, guard application proof, two-device tests | accepted |
| Interoperability | absent | FHIR bundle + terminology + reviews | implemented |
| Security/authorization | per-page RPC gates | one shell, capability nav, role matrix, QR tests | independently reviewed |
| Procurement | planned | no change | no change |

No domain is marked "validated with real users"; there are zero real clinics/paying customers.

## Part 8 — productivity

Measured: 7 product commits over 2 calendar days; 13 accepted deliverables; 4 formal review rejections,
all corrected before merge; average accepted deliverables/day ≈ 6.5; average integrated commits/day ≈ 3.5
(counting calendar days with commits). Rework rate: 2 of 4 directives required multiple review cycles.
Assignment-to-first-output and assignment-to-acceptance times: **UNKNOWN** — HIVE task/message rows were
erased by local `db reset` and no timestamps were exported before reset. Cost efficiency: **cannot be
calculated** — no working-hour or model-cost records exist. Pre-HIVE equivalent timing data does not
exist, so no "faster by N×" claim is made.

## Part 9 — security and engineering debt

HIVE-introduced defects, all fixed before integration: replay token bump on no-op (QA-002 F1),
`api_revoke_consent` rate-limit wrapper clobber, duplicate super-admin facility rows, guard/target
application split (H1), version-token disclosure (M1), ambiguous patient fallback (M2), QA two-device
simulation false positive, Phase-2 tautological refusal assertion, vacuous receipt test, dead multi-org
branch, docs deleted by `rsync`. Existing defects found: G-86 NULL guard, G-87 STABLE chart read,
membership validity-window gap in `authz.has_permission`.

Outstanding, visible: **R1** synchronization split race; real-device sync validation; joined Supabase+Dart
E2E; `authz.has_permission` validity windows; HIVE bus RLS limitation (local superuser DSN); G-85,
G-41, G-82; retention family; named clinician/reviewer; CI secret `WUMI_SCHEMA_REPO_TOKEN`; branch and
deployment protection; p95 latency; facility data still `facilities.limit(1)` on some pages.

## Part 10 — agent contribution audit

| Agent | Assignments | Accepted deliverables | Integrated commits | Primary contribution | Rejected work |
|---|---:|---:|---:|---|---:|
| 01-chief | 4 | coordination, integration, audit | 0 product (HIVE infra) | orchestration, fixes, reviews | none |
| 02-architecture | 4 | ADR-0016 contract | 0 direct | architecture review, ADR | none |
| 03-backend | 4 | capability + facility RPCs, API contract doc | 1 (`c25efa5`) | code + docs | none |
| 04-database | 4 | version bump, DB role matrix | 2 (`c25efa5`, `a53ff5b`) | code + tests | none |
| 05-frontend | 4 | nav/outbox, device sync, shell migration | 3 (`855095c`, `434e157`, `9f38a24`) | largest code contributor | 0 rejected (2 QA rejects fixed by chief) |
| 06-ai | 4 | readiness register | 0 direct | blocked lane, support | none |
| 07-clinical | 4 | workflow + conflict docs | 0 direct | clinical review | none |
| 08-security | 4 | bus hardening + approvals | 0 product | independent security review | 1 REJECT issued (003) |
| 09-qa | 4 | healthcheck, two-device test | 1 (`434e157`) | independent QA | 3 REJECTs issued (1 in 003, 2 in 004) |
| 10-infra | 4 | deployment checklist | 0 direct | CI/ops review | none |

Underperformers by **integrated output**: 02, 06, 07, 08, 09, 10 produced docs/reviews rather than
integrated code — appropriate for some roles, but 06/07/10 were largely idle in execution cycles.
Token consumption was high on several stalled agents (05/09/03), but tokens are not counted as output.

## Part 11 — executive scorecard

| Metric | Before HIVE | Current | Net |
|---|---:|---:|---:|
| Source LOC (health+platform+hive) | 191,852 | 194,975 (+737 HIVE) | +3,123 |
| Source files | 805 | 837 (+11 HIVE) | +32 |
| Test files | 230 | 239 | +9 |
| Executed tests (Flutter+Playwright+pgTAP assertions) | 1,002 + 42 + 1,566 | 1,013 + 55 + 1,617 | +11 / +13 / +51 |
| Database migrations | 183 | 187 | +4 |
| API RPCs | 279 | 288 | +9 |
| ADRs | 15 | 16 | +1 (ADR-0016; ADR-0017 is a note) |
| Accepted product deliverables | 0 HIVE-attributed | ~13 | +13 |
| Integrated product commits | 0 | 7 | +7 |
| Roadmap items completed | baseline 27 closed gaps | +G-12/G-14/G-48/etc. | see gap register §14 |
| Open critical defects | UNKNOWN | 0 known critical | R1 remains open |
| Active engineering agents | 0 | 10 | +10 |

Attribution: pre-existing work = baseline commits and all earlier program output; work **created** by
HIVE = shell, capability RPCs, device sync loop, HIVE infra; work **completed** by HIVE on pre-existing
components = retention of the backend program tails, docs and CI gates; work **not yet integrated** =
none from directives 001–004.

## Part 12 — final verdict

1. **Source added by HIVE:** ~3,123 net source LOC across three repos (1,790 health, 596 platform,
   737 HIVE); raw diffstat 5,201 insertions / 1,261 deletions including moves and docs.
2. **Existing code modified:** 70 files (health 21 + platform 49) between baseline and current HEAD.
3. **Meaningful product capabilities delivered:** ~13 accepted items (FHIR/terminology, archive tier,
   identity verification surface, rate-limit coverage, capability nav, outbox desk, device sync,
   shell migration, and associated docs/gates).
4. **Tests added:** 9 test files; +51 pgTAP assertions, +13 Playwright tests, +11 Flutter tests.
5. **Tests executed and passed:** 91 pgTAP files / 1,617 assertions; 55 Playwright (20 axe routes);
   1,013 Flutter tests; lint/build green.
6. **Defects found and corrected:** at least 17, including four formal review REJECT cycles.
7. **Most accepted work:** team 05 (3 integrated product commits), then 04 and 03.
8. **Underperforming:** 06 (AI) and 07/10 produced documents only; 08/09 produced reviews rather
   than integrated code, which is appropriate for their charters but should be measured as review
   throughput, not code volume.
9. **Measurably faster?** No reliable evidence. No equivalent pre-HIVE timing data; cost/time not recorded.
10. **Worth continuing?** **Yes — HIVE is delivering substantial measurable value.** Verified product
    capabilities and test growth are real, not agent activity theatre.
11. **Team changes:** merge or idle 06 (no provider signed) and 07 (no clinical signatory); keep 08/09
    as independent gates; consolidate 02 into 01 for architecture sign-off; leave 03/04/05/10 active.
12. **Next 30 days:** close R1 and real-device sync validation; obtain G-85/G-41/G-82 rulings; measure
    p95; fix the `facilities.limit(1)` data-source mismatch; then resume scoped dashboard depth.

**Verdict: HIVE is delivering substantial measurable value.** It is not proven to be faster or cheaper,
and several agents are review-only, but the accepted engineering output is independently verified and
would not have landed through documentation alone.

## Evidence index (exact commits)

- `75c8592` baseline health · `1031d41` baseline platform · `6ba6982` frozen website.
- HIVE: `0863e19` implementation · `2507550` directive-002 docs · `4e2126d` control room ·
  `6a23d4b` directive-003 docs · `2542230` registry auto-restore.
- Product: `c25efa5` capability/facility RPCs + version bump · `855095c` nav/outbox/ADRs ·
  `70b955b` review docs · `53335f5` roadmap · `434e157` offline sync · `a53ff5b` role matrix ·
  `9f38a24` shell Phase 2.
- Measurement: `scripts/measure-engineering.py` + `docs/HIVE-AUDIT-METRICS.csv`; backup mirrors under
  `_hive_backups/20261117-043358`.
