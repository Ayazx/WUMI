# Verification

Candidate code was exercised against an isolated loopback Supabase stack and synthetic accounts. The original application revisions were reviewed. Migration checks used PostgreSQL 17, a separately initialized synthetic database, and rollback tests. The final rooming read-budget definitions were reapplied and the affected suites rerun after the first migration replay.

| Check | Result | Scope |
|---|---|---|
| PostgreSQL | **140 suites, 2,704 assertions passed** | Includes authorization, replay and concurrency guards, clinical records, booking, lab and critical results, pharmacy, dental, rehabilitation and inpatient bed operations. See the suite summary. |
| Web build | **Passed** | Production Next.js build including the consultation and workstation routes. It emitted the existing middleware deprecation warning. |
| Web unit tests and lint | **106 tests passed; lint passed** | Includes software-provided token, brand, and PHI logging checks. |
| Signed-in browser workflows | **Nine scenarios passed** | Eight focused scenarios plus the six-role golden path. Newly released HbA1c was verified in the patient portal. Registration, booking, arrival, record claim, consent, clinic signing, lab release, pharmacy dispensing, billing and patient audit ran in the golden path. Local Auth needed its standard authenticated default group configured before the golden retry passed. |
| Accessibility | **Five automated checks passed** | Axe serious and critical AA checks for queue, registration, scheduling, clinician worklist and chart. Other role and device combinations remain open. |
| Flutter web release build | **Passed** | JavaScript target. The optional Wasm compatibility dry run was disabled. Flutter warned that the Cupertino icon font was absent. |
| Flutter analysis | **Passed** | Whole-repository Dart analyzer reported no issues. |
| Flutter test suite | **1,159 passed, one existing live-stack test skipped** | Linux fixture test run with the needed SQLite shared library present. Includes consultation, lab and prescribing. Native Android release and device verification remain open. |
| Source delivery | **Both patches replayed** | Patch application from the pinned baselines produced the exact candidate file trees. Use `git am --keep-cr --3way` to preserve committed line endings. |

## Evidence boundaries

- Browser tests cover the listed integrated scenarios and a representative six-role normal journey. The full urgent and multi-organization report trajectories have no complete signed-in browser evidence.
- Medication-market tests use synthetic product records. Registry data, actual inventory, lab reference intervals and facility approvals require separate verification before clinical use.
- WhatsApp adapter tests use synthetic HTTP requests. No provider messages, real calls, or external approvals were exercised.
- The staged source covers portions of hospital and allied workflows, with hospital and rehabilitation scoped to SQL and code checks. Browser and native platform acceptance for those workstreams remains open.
- Screenshots show synthetic consultation and result fixtures. Live browser traces and authentication states are excluded.
- The local performance sample compares the same authenticated browser task across the baseline and candidate against the same test database. These runs do not establish production or mobile network performance.

## Local web timing sample

Median milliseconds from navigation to a visible page heading. Three repeats per build, task and browser context. Both builds used the same loopback synthetic database.

| Task | Browser context | Baseline | Candidate |
|---|---|---:|---:|
| doctor opens chart | new context | 3242 | 2912 |
| doctor opens chart | warm context | 2833 | 3346 |
| doctor opens worklist | new context | 1972 | 1430 |
| doctor opens worklist | warm context | 911 | 997 |

The candidate was faster on the new-context measurements and slower on the warm-context measurements in this sample. The sample is small and a visible heading is a readiness proxy. The raw records include time to first byte. No UX or production speed claim was made from these results.
