# Wumi Health release decision

| Platform | Decision | Release gate |
| --- | --- | --- |
| Staff web and patient portal | **CONDITIONAL for a supervised clinical pilot** | The named clinical, privacy and operations owners must accept the remaining cross-device handoffs, lab disclosure policy and recovery scenarios on their staging configuration before seeing live patients. |
| Android | **BLOCKED for distribution** | The ARM64 production flavor compiled and passed bundletool validation. Distribution requires an approved signing key, deployment-specific backend settings, supported-ABI coverage and physical-device acceptance. |
| iOS | **BLOCKED for distribution** | A macOS/Xcode runner, approved signing identities and a physical iPhone are required to build, sign and exercise the release. |

## What changed in care delivery

- Sign-in, MFA, recovery and registration use the hybrid website’s identity. Saved theme choices carry into the workstation. Staff keep a denser layout for clinical work.
- Clinicians see pending care and drafts. Reception and nursing can find a patient, book a visit and check arrival. Laboratory and pharmacy staff see the status of orders they can act on. Facility and network administrators see distinct queues, review controls and unavailable-data states.
- The patient overview surfaces the next appointment with clinic time and clinician details even when trend data is unavailable. Patients can move into results, medications, bills, sharing and access history from the selected record.
- The Flutter app uses the website’s Sky and Lagoon colors and bundled Geist and Inter fonts for its default theme. Patient and staff homes expose role-specific work, and administrators can open access reviews. Offline queues, encounter drafts, verification windows and local credentials are tied to the initiating account. Reconcile any old pending device work before upgrading.
- Critical lab acknowledgments now confirm the specific acknowledged alert, and certificate views distinguish a future start from an active period. Web and native use the clinic calendar for the certificate’s effective dates.
- Protected server actions and exports now check the session and its scope. Private responses limit caching. Demo credential help is disabled by default. Android production startup checks its public backend configuration, and the production variant has no debug-signing fallback.

## What the same patient experienced

A nurse registered a synthetic walk-in and booked a physician slot. The doctor opened the appointment’s encounter, saved and signed it, and routed a lab order and prescription. A lab technician claimed the order, persisted the preliminary observation and signed the report. A pharmacist completed the verified handover. Clinic finance issued a **PKR 1,200** invoice. Replaying the payment with the same key returned the existing payment. Fresh sessions saw **1 handover, 1 ledger entry, PKR 30 in fees and PKR 0 due**.

A sixth account claimed that patient’s chart using the ordinary claim flow and the disposable mail service. The patient reopened the released result and matching paid invoice. A browser reread the identified report and invoice after reload. The nineteen-stage write rehearsal used the scoped application APIs. A separate 110.1-second golden-path test took six roles through seven stages on a fresh patient. It used the staff browser UIs and the patient’s authenticated API session. The patient’s final refresh linked the appointment, signed result, prescription handover, paid invoice and access history. The evidence matrix identifies each boundary.

A 27-stage, six-role dispensing and billing rehearsal on the signoff build followed one prescription through a one-tablet fill and a three-tablet completion. The patient saw both handovers. Two sandbox payments of PKR 400 and PKR 800 settled the same PKR 1,200 invoice, with PKR 0 outstanding and PKR 30 in combined fees. The patient saw a provisional timeline entry before the report appeared in the released reports view. Physical inventory movements require an external stock record because the current backend exposes no stock-on-hand ledger.

The native booking rehearsal used the real Flutter screen with an authenticated local account. The patient chose a published slot at 11:00–11:30 PKT. The patient repository and the clinician’s web check-in queue returned the same appointment ID, person and interval. A separate nurse, clinician and patient rehearsal linked two triage observations, a draft resumed after a new MFA session, the signed encounter, an audited addendum and one released critical report with a persisted acknowledgment. Two additional private patients verified that withdrawing one clinical or caregiver grant removed access to the intended chart while the other chart stayed available.

## Verification

| Check | Observed result |
| --- | --- |
| Web build and source gates | Next.js production build TSYPECc_bkJNyno5Sm7VB completed, including TypeScript. All 76 unit tests and the ESLint, design token, UI brand and PHI logging checks passed. None of the 81 measured client chunks exceeded 250,000 raw bytes. |
| Browser route matrix | 310 of 328 passed initially. All 18 timeouts passed targeted reruns, covering all 44 routes. Eight corrected reception variants passed. Nine patient views were checked again at both widths after the fixture’s read quota renewed. The handoff contains 88 reference captures. |
| Functional browser tests | All 121 distinct Playwright cases, including setup, have a passing receipt. The first serial run produced 97 passes, 22 failures and 2 timeouts with zero skipped. All 24 initial failures or timeouts passed focused replays. The ordinary and critical lab release, one-time dispense after valid step-up, certificate dates, emergency access, billing and all-role workflows passed. The handoff preserves each run and its build. |
| Database migration and policy suite | 2,213 assertions passed across 119 files on the complete candidate schema. Five independent concurrency suites also passed. All 161 literal RPC names in the web source resolved on the database, including the 55 missing from the historical archive. |
| Flutter | Flutter 3.44.2 analysis found no issues. The complete test directory passed 1,153 tests with zero failures in 9 min 26 s. One opt-in suite was skipped by default. Both of its live booking races passed separately against local Supabase. The final source, assets and tests matched the verification copy. The booking screen also completed a separate authenticated patient-to-clinic handoff. |
| Android build | Produced an unsigned ARM64 release AAB for com.wumihealth.app (41,365,792 bytes, Android target SDK 36). Official bundletool 1.18.1 validated it. The manifest disables debugging and Android backup. The build used a nonclinical placeholder backend. The handoff contains its SHA-256 and full build receipt. |
| Defensive security review | No reported advisories in the npm audits, in the 234 queried hosted Dart dependencies, or in the 137 resolved Android runtime Maven versions. The Android graph matched the bundle metadata. Gitleaks scanned 1,519 source files and reported four reviewed examples or synthetic fixtures and zero unclassified findings. The 83 compiled browser JavaScript files and anonymous login contained no seeded credentials. Role, consent, emergency access, exports, account switching and failed safety checks were exercised in local tests. |

Twelve matched portal measurements showed that opening the overview or sharing page now consumes one guarded self-read, down from two. Navigating to sharing from an already open profile remained at one. The account’s configured limit stayed in place.

Five independent two-session checks exercised appointment booking, pharmacy claims, dispensing and two patient registration collisions. Registration refusals were also checked over the authenticated client. Full race cases and the distinction between linked and independent checks are recorded in the source packs. External settlement, message delivery, and clinical decisions require the responsible owners’ acceptance.

## Patient usability and timing

On a 390px Chromium touch viewport with 150 ms latency, 1.6 Mbit/s downstream, 750 kbit/s upstream and a fourfold CPU slowdown, the release candidate opened the overview in 4.95 s and the next appointment in 6.34 s (median). The appointment took one activation. The preceding build recorded 7.18 s and 10.33 s for those tasks. This used two repeated warm trials on a shared test host. Six editable controls rendered at 16px or larger. The same exercise checked 200% zoom, a 320px viewport, keyboard-height focus, Escape and history restoration.

The table combines twelve cold browser-context observations per row across two widths and two themes. The delivered and candidate builds used the same seeded local database. Each timing runs from navigation to the first visible heading. CPU load varied while other suites ran, so these values are engineering observations. Field performance, task errors and handoff times with clinic staff remain unmeasured.

| Screen | Delivered web median | Candidate web median |
| --- | --- | --- |
| Login | 4.88 s | 2.95 s |
| Overview | 6.02 s | 8.16 s |
| History | 6.27 s | 5.80 s |

## Packages and reproduction

The full ZIP contains 449 web-platform files and 1070 mobile/backend files. The changed ZIP contains 354 source differences from the two upstream commits and the handoff. The file manifest identifies 256 differences introduced or updated after the earlier delivered web package. Both include the scenario matrix, defensive review, local test commands, role walkthrough, captured images and pilot/rollback runbook.

Start with handoff/START-HERE.md after extracting either ZIP. Use the source commits, migration sequence and local synthetic seed specified there. Functional tests share one disposable database and run serially. Use an approved signing runner and environment-specific configuration for release builds.

## Before the first live patient

The facility clinical lead, pharmacist, laboratory lead, privacy lead and finance owner must rehearse the unresolved cases in SCENARIO-COVERAGE.md on approved staging accounts. Confirm the clinic’s policy for displaying provisional results, the correct patient and units at handover, stock and receipt reconciliation, and recovery of interrupted work. Validate identity, accessibility, camera and deep links on representative phones, exercise mobile backgrounding and network loss, and complete the platform signing checks. The payment and email paths exercised here used local synthetic infrastructure. Verify the configured delivery and settlement providers, monitoring, backups and restore drill before enabling those integrations.

The rehearsal establishes software behavior on synthetic records. The deploying clinical lead owns care-quality acceptance and the technical release owner owns the platform decision.
