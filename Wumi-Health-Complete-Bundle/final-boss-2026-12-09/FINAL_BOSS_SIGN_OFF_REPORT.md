# FINAL BOSS sign-off report: does Wumi work end to end?

Run of 8–9 Dec 2026 (PKT) against a clean local stack: Supabase CLI (Postgres 17, `db reset --no-seed`, 317 baseline migrations), hospital-web production build (`next build --webpack`, `next start` on 127.0.0.1:3100), Mailpit. Baselines: wumi-platform `aea15a9`, WUMI-V1.01 `362d3f5`. Every journey ran in Chrome for Testing (Playwright), one browser context per persona, Asia/Karachi time. Nothing touched hosted production.

## Verdict

**GO for the 12 Dec pilot, on one condition: the 27 database migrations (321–347) and the hospital-web patch from this run must be deployed first.** Each pillar passes only with those fixes. On the baseline code, 4 P0 and 21 P1 defects block real use: a vaulted visit was readable by its author, any treating facility could read every other organization's visit notes, no doctor could admit, the hospital could not start its ED, and a lab could release a critical result with no specimen. All 65 defects are fixed, re-run in Chrome and shown in an AFTER screenshot. None is open.

| Pillar | Verdict | In one line |
|---|---|---|
| 1. Patients | **PASS** (after fixes) | PAT-HERO crossed all 6 organizations with one record; every entry path, vault, consent, break-glass and adolescent lock held. |
| 2. Providers | **PASS** (after fixes) | Solo, clinic, hospital, dental and rehab teams ran their full days; switching facilities leaks nothing; billing and 2.5% rails are exact to the paisa. |
| 3. Diagnostic labs | **PASS** (after fixes) | Capital's two branches and Al-Shifa's in-house lab ran booking to amendment; the branch race had one winner; F1B saw nothing of Capital's work. |
| 4. Pharmacies | **PASS** (after fixes) | The cross-organization contraindicated pair was blocked at dispensing; major-interaction overrides need a coded reason and password; hold, recall and refills work. |
| 5. Engineering, security and visual | **PASS** (after fixes) | 116/116 pages, 83/83 action modules, 5/5 races, 0 cross-org leaks after fixes, 0 product 5xx, 0 open P0/P1, 0 audit flags on the final sweep. |

Numbers: 2,057 screenshots (each audited automatically for error banners, clipped text and buttons, flush padding, horizontal overflow, cut-off dropdown values and phone tap size), 36 browser identities (the 30 spec personas, of which PAT-05 was operated through staff, plus LAB-DIR-5, PAT-03-TEEN, an employer, a signed-out visitor and two second devices), 65 defects fixed (P0 4, P1 21, P2 22, P3 18), 57 observations left for product decisions.

## Pillar 1: Patients — PASS

| Criterion | Result | Evidence |
|---|---|---|
| Cross-city journey across all 6 orgs | PAT-HERO: F3 evening visit, Capital F-8 home HbA1c, Margalla simvastatin dispensed at CityCare, Al-Shifa clarithromycin blocked, Al-Shifa ED follow-up, Pearl dental booking. Her bills from 4 clinics sit on one /patient/billing. | FB-04-0606 to 0738, FB-05-0852, 0853, FB-09 billing |
| 6 entry and claim flows | New sign-up (PAT-HERO), walk-in then claim by code with "That's not me" (PAT-02), desk claim (PAT-09), OTP claim fails closed with SMS off, Finish later (PAT-04), dependent and teen accounts (PAT-03, Ali, Hania). | FB-03-0569 to 0605, FB-11 |
| Unified records, reports, medicines, billing | Released and amended reports, medicines with refills, certificates, FHIR export, 5 invoices across clinics. | FB-04-0738, FB-05-0840, FB-08-1074 to 1077 |
| Vault, consent, break-glass, adolescent lock | Weak PINs refused; vault hides the visit from everyone incl. its author (FB-D53); category consent opens only visits (FB-D54); revoke fences at once; break-glass shows a red banner in access history; teen lock refuses the parent. | FB-11-1193 to 1239 |
| Zero `request_failed` | None on patient pages after fixes. A `rate_limited` answer appeared only after the harness loaded one patient's pages several hundred times (O55, limiter working). | shot-index flags |
| Clean 375×812 and 1024×768 | Final phone sweep: 103 pages, 0 small taps, 0 overflow, 0 clipped values (one long clinic name is repeated under its select, FB-D63). | FB-14 sweep4, FB-15 taps-375-AFTER |

## Pillar 2: Providers — PASS

| Criterion | Result | Evidence |
|---|---|---|
| Onboarding | Four orgs applied, ORG-1 rejected then approved; Dr. Ayesha's specialty rejected, draft resubmitted, approved; second facilities added (FB-D1). 14 staff invited and enrolled TOTP. | FB-00, FB-01 |
| Multi-facility switching, no cookie leakage | Dr. Ayesha's worklist, schedule, queue and billing follow the switch; a chart opened by URL at the wrong facility is now gated (FB-D52). Phone header fixed (FB-D61). | FB-10-1137 to 1141, FB-15-2027 |
| Booking, reschedule, cancel, no-show | All four from patient and desk sides; arrival only on the visit's own day (FB-D48). | FB-04, FB-07, FB-09, FB-15-2050 |
| A06 autocomplete | "denies chest pain", "left wheeze" and five vocabulary packs kept negation and laterality. | FB-04, FB-08 |
| `encounter_conflict` | Two tabs: one save, one refusal with the draft kept. | FB-08, FB-12-1298 to 1301 |
| ED, IPD, MAR, disputed handover, discharge gate | ESI 2 triage, ward then ICU, three doses (given, held, cancelled), dispute then correction then acknowledgement, discharge refused before med-rec then allowed. | FB-06-0871 to 0930 |
| Dental | Odontogram, imaging link and void, two-stage plan, crown approved and veneer declined by the patient, lab case with remake, stage billed. | FB-07-0962 to 1003 |
| `/billing/prices` and 2.5% rails | Four price lists without leakage; per-org invoice numbers (FB-D47); fees exact to the paisa (FB-D50). | FB-02, FB-09 |
| Rehab | Referral, plan, payer authorization and session entitlements (FB-D45). | FB-08 |

## Pillar 3: Diagnostic labs — PASS

| Criterion | Result | Evidence |
|---|---|---|
| Lab admin invites | LAB-ADM-5 hired both techs; second director added for four-eyes policies. | FB-01, FB-02 |
| Public menu and home collection | Menu, prices and F-8/G-9 zones published; patients booked from /find-care/labs. | FB-02, FB-04-0688 |
| Cross-org orders | F3 and Margalla orders reached Capital; results returned to the ordering clinician (FB-D26). | FB-04, FB-05-0760 to 0770 |
| Branch claim race | G-9 won, F-8 got already_accepted. | FB-12-1294 to 1297 |
| Rejection and recollection | CAP-0001 rejected as haemolysed, CAP-0002 replaces it. | FB-04-0708 to 0710 |
| Critical alert and step-up release | Potassium 6.5 provisional, wrong password refused, released; doctor acknowledged and logged follow-up. Release without a specimen is now refused (FB-D27). | FB-04-0718 to 0728, FB-05-0765 |
| Post-release amendment | Visible to both doctor and patient with the lab's reason. | FB-04-0733 to 0738 |
| Tenant isolation F1B vs F5 | Al-Shifa's lab sees no order, report or amendment, and the order URL is refused. | FB-04-0740, FB-10 |

## Pillar 4: Pharmacies — PASS

| Criterion | Result | Evidence |
|---|---|---|
| Drug-masked queue | Before claiming, CityCare saw only "Unclaimed prescription · Cardiovascular". | FB-05-0792 |
| Competing claim race F1C vs F6 | CityCare won, Al-Shifa got already_accepted and the card left its queue. | FB-12-1290 to 1293 |
| Cross-org contraindicated hard stop and decline | Margalla simvastatin + Al-Shifa clarithromycin: red "Contraindicated combination · Dispensing blocked", no Dispense; declined with reason, seen by the prescriber. The prescriber form now blocks the pair too (FB-D30). | FB-05-0793 to 0799 |
| Major DDI coded override with step-up | Warfarin + aspirin dispensed only with coded reasons and password. | FB-05-0831 to 0836 |
| Operational hold, recall quarantine, resume | Azithromycin held, lot AZI-2611R quarantined, dispensed from AZI-2612A. | FB-05-0804 to 0813 |
| Refills and shift reconciliation | Two refills requested, duplicate blocked, one cancelled, approved and dispensed (FB-D33, FB-D34). Reconciliation is a read-only snapshot (O26). | FB-05-0840 to 0851 |

## Pillar 5: Engineering, security and visual — PASS

| Criterion | Result |
|---|---|
| 116/116 pages | Every route in `state/pages.txt` has at least one live screenshot (ledger below). |
| 83/83 action modules | 84 `"use server"` modules: 83 submitted live, 1 retired (`patient/symptom-check`, its page redirects to /patient/find-care). Ledger below. |
| 5/5 races | Exactly one winner each, no 5xx, no duplicate rows or fees (table below). |
| 0 cross-org leaks | Two leaks found and fixed (FB-D52 chart at the wrong facility, FB-D54 other orgs' visit notes) plus FB-D53 vault. After the fixes every probe in FB-10 and FB-11 was refused without names. |
| 0 console / 5xx | No product 5xx in any phase. Console errors were harness only: Mailpit web fonts through the sandbox proxy, connection refused while the server rebuilt, and one 500 from a malformed harness cookie (FB-05, H2). |
| 0 clipped buttons, dates, names | Final sweep across 1440/1280/1024/375 and Lagoon Ink, Clinic Paper, Sky Clinical, Teal · Navy · Gold: 0 flags (FB-D59 to D63 fixed). Print of receipt, health card and certificate is white, black text, no navigation. |
| 0 open P0/P1 | 4 P0 and 21 P1 found, all fixed and re-shot. |
| Automated checks | hospital-web lint clean, 241/241 unit tests, token, PHI-log and brand checks pass. pgTAP on a second, clean database (seeded, all migrations through 347): 3,829 assertions pass in 173 files; 1 fails (`family_dependents_and_proxy_care_test` #37, a roster-shape check) and failed identically on the untouched baseline. The run's own new test `final_boss_encounter_scope_test.sql` passes 7/7. |

## The five races

| Race | Who | Winner | Loser saw | Integrity check |
|---|---|---|---|---|
| 1. Three-way slot | PAT-HERO, PAT-08, PAT-09 on Dr. Salman 10 Dec 10:00 | PAT-08 | slot_taken with six alternatives (FB-D56 fixed the clinician field) | one live appointment row |
| 2. Pharmacy claim | PHARM-1C (F1C) vs PHARM-6 (F6) | CityCare | already_accepted | one claim, one audit UPDATE |
| 3. Lab branch claim | LAB-TECH-5A (F-8) vs 5B (G-9) | G-9 | already_accepted | one claim |
| 4. Encounter CAS | two tabs of DOC-SHARED | tab B | encounter_conflict, draft kept | only tab B's text stored |
| 5. Double payment | two tabs of CA-1, PKR 6,200 | tab A | exceeds_outstanding | one payment, one rails entry of 155.00 |

## What this run could not prove

- WhatsApp, voice and SMS are disabled locally and fail closed, so handoff routing, voice callbacks, OTP claims and WhatsApp reminders were checked only as refusals (O33).
- The AI scribe was left off on purpose: no patient data goes to an outside model.
- Some steps needed a disclosed clock or data fixture where real time could not pass during the run: a lab booking moved into the past for a no-show (FB-04) and PAT-HERO's Pearl booking moved to 9 Dec 00:00 for the dental follow-up (FB-15).
- The fixes are verified locally. They are not deployed and need the normal review before the pilot.

## Defects and observations

All 65 defects, with root cause, fix and BEFORE → AFTER screenshots: `FINAL_BOSS_DEFECTS.md`. The 57 observations (product decisions, gaps and harness notes): `OBSERVATIONS.md`. Phase-by-phase narrative: `LOGS.md`.

## Page ledger (116 routes)

| # | Page | Shots | Phases | Viewports | First … last evidence |
|---|---|---|---|---|---|
| 1 | `/` | 47 | 00, 01, 02, 14 | 1024×768, 1440×900 | FB-00-0006-SA-01-signed-in … FB-14-1907-CA-2-B-signed-in |
| 2 | `/billing` | 22 | 09, 10, 14, 15 | 1024×768, 1280×800, 1440×900, 375×812 | FB-09-1081-DOC-SHARED-F3-billing-list … FB-15-2011-CA-1-taps-375-AFTER |
| 3 | `/billing/[id]` | 32 | 04, 07, 09, 10, 12 | 1440×900 | FB-04-0669-DOC-SHARED-f3-billing-open … FB-12-1308-CA-1-race5-tabB-result |
| 4 | `/billing/[id]/receipt` | 38 | 09, 14, 15 | 1024×768, 1024×900, 1280×800, 1440×900, 375×812 | FB-09-1087-DOC-SHARED-F3-receipt … FB-15-2008-CA-1-taps-375-AFTER |
| 5 | `/billing/dental` | 2 | 07, 09 | 1440×900 | FB-07-1000-DENT-ADM-4-dental-billing … FB-09-1083-DOC-SHARED-F3-dental-charges-link |
| 6 | `/billing/dental/daily` | 2 | 07 | 1440×900 | FB-07-1004-DENT-ADM-4-dental-daily … FB-07-1010-DENT-ADM-4-D42-after-daily-receipt |
| 7 | `/billing/dental/stock` | 8 | 02, 07 | 1440×900 | FB-02-0466-DENT-ADM-4-open-billing-dental-stock … FB-07-1009-DENT-ADM-4-dental-stock-used-expense |
| 8 | `/billing/prices` | 12 | 01, 02, 07 | 1440×900 | FB-01-0426-NURSE-1B-billing-prices-with-deny … FB-07-0975-DENT-ADM-4-prices-configured |
| 9 | `/clinics/[slug]` | 3 | 00 | 1440×900 | FB-00-0178-PUBLIC-public-clinics-capital-diagnostics-f8 … FB-00-0192-PUBLIC-discovery-clinics-zzz |
| 10 | `/dashboard` | 5 | 01, 14 | 1440×900 | FB-01-0444-HA-1-dashboard-7D … FB-14-1911-CA-2-this-device-still-signed-in |
| 11 | `/dentists/[slug]` | 2 | 00 | 1440×900 | FB-00-0182-PUBLIC-public-doctors-omar-qureshi-079178 … FB-00-0183-PUBLIC-public-dentists-omar-qureshi-079178 |
| 12 | `/doctors/[slug]` | 3 | 00, 04 | 1440×900, 375×812 | FB-00-0181-PUBLIC-public-doctors-ayesha-khan-fd7458 … FB-04-0629-PAT-HERO-doctor-profile-ayesha |
| 13 | `/find-care` | 4 | 00, 04 | 1440×900, 375×812 | FB-00-0186-PUBLIC-discovery-find-care … FB-04-0614-PAT-HERO-find-care-all |
| 14 | `/find-care/[specialty]` | 4 | 00, 04 | 1440×900, 375×812 | FB-00-0188-PUBLIC-discovery-find-care-medicine … FB-04-0628-PAT-HERO-find-care-medicine-ayesha-listed |
| 15 | `/find-care/labs` | 2 | 00, 04 | 1440×900, 375×812 | FB-00-0189-PUBLIC-discovery-find-care-labs … FB-04-0672-PAT-HERO-find-care-labs |
| 16 | `/hospitals/[slug]` | 2 | 00 | 1440×900 | FB-00-0177-PUBLIC-public-hospitals-al-shifa-pilot-general-hospital … FB-00-0190-PUBLIC-discovery-hospitals-no-such-hospital-xyz |
| 17 | `/join` | 1 | 15 | 1440×900 | FB-15-1912-ANON-ledger-join … FB-15-1912-ANON-ledger-join |
| 18 | `/join/dentist` | 2 | 00 | 1440×900 | FB-00-0077-DENT-4-join-dentist … FB-00-0078-DENT-4-join-dentist-submitted |
| 19 | `/join/doctor` | 3 | 00 | 1440×900 | FB-00-0069-DOC-SHARED-join-doctor … FB-00-0071-DOC-SHARED-join-doctor-submitted |
| 20 | `/join/organization` | 1 | 00 | 1440×900 | FB-00-0019-HA-1-join-organization … FB-00-0019-HA-1-join-organization |
| 21 | `/lab` | 46 | 04, 05, 12, 14 | 1024×768, 1280×800, 1440×900, 375×812 | FB-04-0698-LAB-TECH-5A-f8-lab-orders … FB-14-1536-LAB-TECH-5B-sweep2-lab-375-navy |
| 22 | `/lab/[orderId]` | 15 | 04, 05, 10 | 1440×900 | FB-04-0712-LAB-TECH-5A-cmp-result-entry-open … FB-10-1151-LAB-TECH-1B-tamper-org5-lab-order |
| 23 | `/lab/amendments` | 13 | 04, 05 | 1440×900 | FB-04-0705-LAB-TECH-5A-f8-specimens-amendments … FB-05-0768-LAB-TECH-5A-chol-accessioned |
| 24 | `/lab/bookings` | 10 | 04, 10 | 1440×900 | FB-04-0692-LAB-TECH-5B-g9-lab-bookings … FB-10-1184-LAB-TECH-5A-during-F1A-freeze-booking-confirmed |
| 25 | `/lab/catalog` | 12 | 02 | 1440×900 | FB-02-0469-LAB-ADM-5-open-lab-catalog … FB-02-0498-LAB-ADM-5-policy-proposed-2951-2 |
| 26 | `/lab/menu` | 4 | 02 | 1440×900 | FB-02-0470-LAB-ADM-5-open-lab-menu … FB-02-0511-LAB-ADM-5-menu-copy-AFTER |
| 27 | `/labs/[slug]` | 4 | 00, 04 | 1440×900, 375×812 | FB-00-0179-PUBLIC-public-labs-capital-diagnostics-f8 … FB-04-0673-PAT-HERO-lab-f8-public-page |
| 28 | `/login` | 73 | 00, 01, 02, 03, 04, 05, 07, 08, 10, 11, 14, 15 | 1024×768, 1280×800, 1440×900, 375×812 | FB-00-0005-SA-01-verify-link-landed … FB-15-2045-DENT-REC-4-queue-pearl-hero-passed |
| 29 | `/login/forgot-password` | 2 | 14 | 375×812 | FB-14-1889-PAT-08-forgot-password-page … FB-14-1890-PAT-08-forgot-password-sent |
| 30 | `/login/mfa` | 28 | 00, 01, 02, 14, 15 | 1024×768, 1280×800, 1440×900 | FB-00-0012-SA-01-mfa-challenge … FB-15-2046-DENT-REC-4-mfa-challenge |
| 31 | `/login/reset-password` | 2 | 14 | 375×812 | FB-14-1892-PAT-08-reset-password-page … FB-14-1893-PAT-08-reset-password-filled |
| 32 | `/merge` | 6 | 03 | 1440×900 | FB-03-0549-CA-1-merge-open … FB-03-0557-CA-1-FB-D16-merge-message-AFTER |
| 33 | `/onboarding/register-organization` | 18 | 00 | 1440×900 | FB-00-0020-HA-1-register-org-open … FB-00-0196-HA-1-FB-D2-applications-table-AFTER |
| 34 | `/operations` | 78 | 10, 11, 14, 15 | 1024×768, 1280×800, 1440×900, 375×812 | FB-10-1170-HA-1-operations … FB-15-2029-HA-1-header-switcher-1440-AFTER |
| 35 | `/operations/automations` | 3 | 13 | 1440×900 | FB-13-1328-CA-1-automations-page … FB-13-1330-CA-1-automations-real-run |
| 36 | `/operations/branding` | 3 | 15 | 1440×900 | FB-15-1916-HA-1-ledger-branding … FB-15-2042-HA-1-branding-saved |
| 37 | `/operations/communications` | 5 | 13 | 1440×900 | FB-13-1322-CA-1-communications-page … FB-13-1333-CA-1-downtime-task-completed |
| 38 | `/operations/communications/voice` | 2 | 13 | 1440×900 | FB-13-1326-CA-1-voice-monitor … FB-13-1327-CA-1-voice-refreshed |
| 39 | `/operations/inpatient` | 15 | 02, 06, 10 | 1440×900 | FB-02-0515-HA-1-inpatient-open … FB-10-1149-CA-2-tamper-org1-inpatient |
| 40 | `/operations/inpatient/ed` | 14 | 06 | 1440×900 | FB-06-0857-NURSE-1A-ed-board … FB-06-0921-DOC-SHARED-hero-ed-discharged-by-doctor |
| 41 | `/operations/inpatient/handover` | 12 | 06 | 1440×900 | FB-06-0901-NURSE-1A-handover-page … FB-06-0912-NURSE-1B-handover-acknowledged |
| 42 | `/operations/inpatient/mar` | 13 | 06 | 1440×900 | FB-06-0889-DOC-SHARED-mar-page … FB-06-0929-DOC-SHARED-discharge-medrec-signed |
| 43 | `/operations/quality` | 9 | 13, 14 | 1440×900 | FB-13-1313-CA-2-quality-f2-3-responses-suppressed … FB-14-1886-CA-1-double-click-incident-once |
| 44 | `/operations/security-report` | 1 | 13 | 1440×900 | FB-13-1331-CA-1-security-report … FB-13-1331-CA-1-security-report |
| 45 | `/outbox` | 1 | 13 | 1440×900 | FB-13-1332-CA-1-outbox … FB-13-1332-CA-1-outbox |
| 46 | `/patient` | 47 | 01, 03, 14, 15 | 1024×768, 1280×800, 1440×900, 375×812 | FB-01-0440-NURSE-1B-signed-in … FB-15-2017-PAT-04-taps-375-AFTER |
| 47 | `/patient/access-history` | 4 | 11, 15 | 375×812 | FB-11-1229-PAT-HERO-access-history-breakglass-banner … FB-15-1984-PAT-HERO-taps-375-AFTER |
| 48 | `/patient/appointments` | 78 | 04, 05, 07, 08, 12, 14, 15 | 1024×768, 1280×800, 1440×900, 375×812 | FB-04-0633-PAT-HERO-book-f3-confirmed … FB-15-2057-PAT-06-appointments-after-347 |
| 49 | `/patient/appointments/move/[appointmentId]` | 3 | 04, 15 | 375×812 | FB-04-0637-PAT-HERO-move-appointment-open … FB-15-1946-PAT-HERO-taps-375-AFTER |
| 50 | `/patient/appointments/self-service/[facility]/[task]` | 26 | 07, 09, 15 | 375×812 | FB-07-0943-PAT-06-dental-selfservice-book … FB-15-1973-PAT-HERO-taps-375-AFTER |
| 51 | `/patient/appointments/whatsapp` | 4 | 07, 15 | 375×812 | FB-07-0957-PAT-06-whatsapp-prefs … FB-15-1967-PAT-HERO-taps-375-AFTER |
| 52 | `/patient/billing` | 22 | 09, 14, 15 | 1024×768, 1280×800, 1440×900, 375×812 | FB-09-1129-PAT-HERO-patient-billing-all-orgs … FB-15-1975-PAT-HERO-taps-375-AFTER |
| 53 | `/patient/book/[practitionerSlug]` | 7 | 04, 15 | 375×812 | FB-04-0630-PAT-HERO-book-f3-slot-picker … FB-15-2030-PAT-04-book-long-clinic-375-AFTER |
| 54 | `/patient/card` | 38 | 03, 14, 15 | 1024×768, 1024×900, 1280×800, 1440×900, 375×812 | FB-03-0595-PAT-04-health-card … FB-15-2018-PAT-04-taps-375-AFTER |
| 55 | `/patient/consents` | 76 | 08, 11, 14, 15 | 1024×768, 1280×800, 1440×900, 375×812 | FB-08-1025-PAT-07-consents-page … FB-15-2016-PAT-04-taps-375-AFTER |
| 56 | `/patient/dental` | 8 | 07, 15 | 375×812 | FB-07-0983-PAT-06-dental-plan-review … FB-15-1971-PAT-06-taps-375-AFTER |
| 57 | `/patient/family` | 11 | 11, 15 | 375×812 | FB-11-1257-PAT-03-TEEN-family-page … FB-15-1994-PAT-03-taps-375-AFTER |
| 58 | `/patient/feedback` | 8 | 13, 14, 15 | 1024×900, 1280×800, 1440×900, 375×812 | FB-13-1309-PAT-HERO-feedback-page … FB-15-2004-PAT-HERO-taps-375-AFTER |
| 59 | `/patient/find-care` | 15 | 04, 15 | 375×812 | FB-04-0606-PAT-HERO-symptom-check-open … FB-15-2023-PAT-04-taps-375-AFTER |
| 60 | `/patient/health-history` | 8 | 03, 11, 15 | 375×812 | FB-03-0526-PAT-HERO-health-history-start … FB-15-1995-PAT-03-taps-375-AFTER |
| 61 | `/patient/health-history/[section]` | 16 | 03, 15 | 375×812 | FB-03-0527-PAT-HERO-hh-allergies-open … FB-15-1935-PAT-HERO-taps-375-AFTER |
| 62 | `/patient/health-history/review` | 2 | 03, 15 | 375×812 | FB-03-0537-PAT-HERO-hh-review … FB-15-1936-PAT-HERO-taps-375-AFTER |
| 63 | `/patient/lab-tests` | 2 | 04 | 1280×800 | FB-04-0691-PAT-10-lab-tests-list … FB-04-0702-PAT-10-lab-tests-after-outcomes |
| 64 | `/patient/lab-tests/[bookingId]` | 8 | 04, 10, 15 | 1280×800, 375×812 | FB-04-0676-PAT-HERO-lab-book-requested … FB-15-1949-PAT-HERO-taps-375-AFTER |
| 65 | `/patient/lab-tests/book` | 8 | 04, 10, 15 | 1280×800, 375×812 | FB-04-0674-PAT-HERO-lab-book-open … FB-15-1977-PAT-HERO-taps-375-AFTER |
| 66 | `/patient/medications` | 8 | 05, 15 | 1440×900, 375×812 | FB-05-0839-PAT-07-medications … FB-15-1951-PAT-HERO-taps-375-AFTER |
| 67 | `/patient/messages` | 4 | 08 | 1440×900 | FB-08-1055-PAT-07-messages-page … FB-08-1060-PAT-07-message-reply-received |
| 68 | `/patient/profile` | 22 | 01, 02, 03, 15 | 1440×900, 375×812 | FB-01-0207-CA-1-join-code-entered … FB-15-1938-PAT-HERO-taps-375-AFTER |
| 69 | `/patient/records` | 8 | 08, 14 | 1024×900, 1440×900 | FB-08-1074-PAT-07-records-after-addendum … FB-14-1880-PAT-07-print-certificate-navy |
| 70 | `/patient/reports` | 4 | 04, 05, 15 | 375×812 | FB-04-0732-PAT-HERO-patient-reports-list … FB-15-1950-PAT-HERO-taps-375-AFTER |
| 71 | `/patient/security` | 3 | 14 | 375×812 | FB-14-1897-PAT-08-patient-security-two-sessions … FB-14-1899-PAT-08-revoke-others-done |
| 72 | `/patient/symptom-check` (redirects to /patient/find-care by design) | 1 | 15 | 375×812 | FB-15-1914-PAT-04-ledger-symptom-check … FB-15-1914-PAT-04-ledger-symptom-check |
| 73 | `/patient/welcome` | 1 | 15 | 375×812 | FB-15-1915-PAT-04-ledger-welcome … FB-15-1915-PAT-04-ledger-welcome |
| 74 | `/patient/welcome/[step]` | 93 | 00, 01, 02, 03, 04, 05, 07, 10, 11, 12, 15 | 1280×800, 1440×900, 375×812 | FB-00-0018-HA-1-signed-in … FB-15-2032-PAT-04-welcome-defer-to-clinician |
| 75 | `/patients/[id]` | 160 | 04, 05, 06, 07, 08, 10, 11, 12, 14, 15 | 1024×768, 1280×800, 1440×900, 375×812 | FB-04-0647-DOC-SHARED-consultation-open … FB-15-2056-DOC-SHARED-chart-after-347 |
| 76 | `/pharmacy` | 94 | 05, 12, 14, 15 | 1024×768, 1280×800, 1440×900, 375×812 | FB-05-0755-PHARM-6-pharmacy-inbox … FB-15-2009-PHARM-6-taps-375-AFTER |
| 77 | `/pharmacy/inventory` | 10 | 02, 05, 10 | 1440×900 | FB-02-0501-PHARM-6-inventory-open … FB-10-1179-PHARM-6-stock-received |
| 78 | `/pharmacy/reconciliation` | 1 | 05 | 1440×900 | FB-05-0851-PHARM-6-reconciliation … FB-05-0851-PHARM-6-reconciliation |
| 79 | `/platform` | 18 | 00, 01 | 1440×900 | FB-00-0050-SA-01-platform-queue-4-pending … FB-01-0424-SA-01-support-access-opened-AFTER |
| 80 | `/platform/catalog-import` | 12 | 00 | 1440×900 | FB-00-0126-SA-01-catalog-import-open … FB-00-0137-SA-01-catalog-republished-v2 |
| 81 | `/platform/directory-moderation` | 21 | 00, 04 | 1440×900 | FB-00-0159-SA-01-directory-moderation-pending … FB-04-0626-SA-01-moderated-Publish-Ayesha-Khan |
| 82 | `/platform/feature-flags` | 11 | 00 | 1440×900 | FB-00-0115-SA-01-feature-switches … FB-00-0125-SA-01-dental-on-done |
| 83 | `/platform/practitioner-verifications` | 1 | 00 | 1440×900 | FB-00-0082-SA-01-practitioner-queue … FB-00-0082-SA-01-practitioner-queue |
| 84 | `/platform/practitioner-verifications/[id]` | 9 | 00 | 1440×900 | FB-00-0083-SA-01-ayesha-application-detail … FB-00-0195-SA-01-FB-D3-doc-labels-AFTER |
| 85 | `/practice/setup` | 7 | 00 | 1440×900 | FB-00-0073-DOC-SHARED-practice-setup-landing … FB-00-0095-DOC-SHARED-practice-setup-after-approval |
| 86 | `/practice/setup/[step]` | 29 | 00, 04 | 1440×900 | FB-00-0096-DOC-SHARED-setup-1-practice-filled … FB-04-0627-DOC-SHARED-FB-D19-publish-step-live-copy-AFTER |
| 87 | `/practice/setup/status` | 5 | 00 | 1440×900 | FB-00-0075-DOC-SHARED-pmdc-send-clicked … FB-00-0090-DOC-SHARED-resubmitted |
| 88 | `/queue` | 77 | 04, 05, 06, 07, 08, 09, 10, 14, 15 | 1024×768, 1280×800, 1440×900, 375×812 | FB-04-0644-DOC-SHARED-f3-waiting-room-dec9 … FB-15-2050-DENT-REC-4-noshow-marked |
| 89 | `/queue/rooming/[appointmentId]` | 3 | 15 | 375×812 | FB-15-1920-DOC-SHARED-rooming-vitals-open … FB-15-2026-DOC-SHARED-taps-375-AFTER |
| 90 | `/rails` | 4 | 09 | 1440×900 | FB-09-1088-DOC-SHARED-F3-rails … FB-09-1127-DENT-ADM-4-F4-rails |
| 91 | `/reception` | 13 | 03, 05 | 1440×900 | FB-03-0546-REC-1-lookup-appid-other-org … FB-05-0825-REC-2-lookup-app-id-with-check-symbol |
| 92 | `/reception/claims` | 2 | 03 | 1440×900 | FB-03-0582-REC-1-claims-queue … FB-03-0583-REC-1-claim-in-person-linked |
| 93 | `/reception/intake` | 2 | 15 | 1024×768, 375×812 | FB-15-1917-REC-1-ledger-reception-intake … FB-15-2035-REC-1-intake-list-with-hamza |
| 94 | `/reception/intake/[patientId]` | 5 | 15 | 375×812 | FB-15-2036-REC-1-intake-hub-hamza … FB-15-2040-REC-1-intake-hub-after-save |
| 95 | `/reception/register` | 18 | 03, 06 | 1440×900 | FB-03-0540-REC-2-register-walkin-open … FB-06-0856-REC-1-walkin-registered-Adeel |
| 96 | `/register` | 61 | 00, 01, 02, 03, 04, 05, 07, 10, 11 | 1280×800, 1440×900, 375×812 | FB-00-0001-SA-01-register-open … FB-11-1245-PAT-03-TEEN-register-submitted |
| 97 | `/schedule` | 84 | 04, 05, 10, 14, 15 | 1024×768, 1280×800, 1440×900, 375×812 | FB-04-0636-DOC-SHARED-f3-schedule-dec9-before-move … FB-15-2007-REC-1-taps-375-AFTER |
| 98 | `/schedule/availability` | 19 | 02, 09, 11 | 1024×768, 1440×900, 375×812 | FB-02-0456-DOC-SHARED-availability-F1A-open … FB-11-1207-DENT-ADM-4-hira-hours-closed-banner-AFTER-D51 |
| 99 | `/schedule/dental` | 12 | 02, 07 | 1440×900 | FB-02-0465-DENT-ADM-4-open-schedule-dental … FB-07-1011-DENT-REC-4-D41-after-lookup-label |
| 100 | `/schedule/dental/followups` | 7 | 07, 15 | 1280×800, 1440×900 | FB-07-0998-DENT-4-followups … FB-15-2055-DENT-4-followup-completed-again |
| 101 | `/schedule/dental/lab` | 8 | 07 | 1440×900 | FB-07-0987-DENT-4-lab-cases … FB-07-0994-DENT-4-lab-chair-reassigned |
| 102 | `/sessions` | 3 | 14 | 1440×900 | FB-14-1905-CA-2-signed-in … FB-14-1909-CA-2-staff-revoke-others-open |
| 103 | `/settings/public-profile` | 22 | 00 | 1440×900 | FB-00-0138-HA-1-public-profile-open … FB-00-0163-CA-2-public-profile-resubmitted |
| 104 | `/staff` | 39 | 01, 02, 06 | 1440×900 | FB-01-0200-HA-1-staff-page … FB-06-0858-CA-1-staff-list |
| 105 | `/staff/[userId]` | 29 | 01, 06, 08, 10 | 1440×900 | FB-01-0417-CA-1-staff-member-NURSE-1B … FB-10-1148-CA-2-tamper-org1-staff |
| 106 | `/staff/profile` | 44 | 00, 01, 02 | 1440×900 | FB-00-0007-SA-01-my-profile … FB-02-0481-LAB-DIR-5-mfa-enabled |
| 107 | `/unavailable` | 1 | 15 | 1440×900 | FB-15-1913-ANON-ledger-unavailable … FB-15-1913-ANON-ledger-unavailable |
| 108 | `/verify` | 3 | 08 | 1440×900 | FB-08-1064-DOC-2-verify-valid … FB-08-1070-DOC-2-verify-revoked |
| 109 | `/visits/[id]` | 21 | 04, 05, 06, 08, 10, 11 | 1440×900 | FB-04-0667-DOC-SHARED-sign-visit-step … FB-11-1211-DOC-SHARED-hero-emer-signed |
| 110 | `/visits/[id]/dental` | 5 | 07 | 1440×900 | FB-07-0968-DENT-4-dental-visit … FB-07-0997-DENT-4-crown-stage-completed-at-fitting |
| 111 | `/visits/[id]/dental/imaging` | 3 | 07 | 1440×900 | FB-07-0970-DENT-4-imaging-linked … FB-07-0972-DENT-4-imaging-voided |
| 112 | `/visits/[id]/dental/plan` | 8 | 07 | 1440×900 | FB-07-0974-DENT-4-plan-page … FB-07-0995-DENT-4-lab-work-accepted |
| 113 | `/visits/[id]/dental/scribe` | 1 | 07 | 1440×900 | FB-07-0973-DENT-4-scribe-page … FB-07-0973-DENT-4-scribe-page |
| 114 | `/visits/[id]/rehabilitation` | 12 | 08 | 1440×900 | FB-08-1037-REHAB-2-rehab-workspace … FB-08-1048-REHAB-2-plateau-logged |
| 115 | `/worklist` | 10 | 04, 05, 08, 10 | 1440×900 | FB-04-0663-DOC-SHARED-worklist-orders … FB-10-1137-DOC-SHARED-after-switch-F3-worklist |
| 116 | `/worklist/results` | 8 | 04 | 1440×900 | FB-04-0720-DOC-SHARED-worklist-results-before-release … FB-04-0737-DOC-SHARED-amendment-visible-to-doctor |

## Server-action ledger (84 modules)

| # | Server-action module | Status | Evidence |
|---|---|---|---|
| 1 | `app/(onboarding)/onboarding/register-organization/actions.ts` | run | FB-00-0023-HA-1-org1-submitted |
| 2 | `app/(onboarding)/practice/setup/actions.ts` | run | FB-00-0074-DOC-SHARED-pmdc-form-filled |
| 3 | `app/(patient)/patient/appointments/actions.ts` | run | FB-04-0633-PAT-HERO-book-f3-confirmed |
| 4 | `app/(patient)/patient/appointments/self-service/[facility]/[task]/actions.ts` | run | FB-07-0943-PAT-06-dental-selfservice-book |
| 5 | `app/(patient)/patient/appointments/whatsapp/actions.ts` | run | FB-15-1966-PAT-06-taps-375-AFTER |
| 6 | `app/(patient)/patient/card/actions.ts` | run | FB-03-0601-PAT-04-card-replaced |
| 7 | `app/(patient)/patient/consents/actions.ts` | run | FB-08-1025-PAT-07-consents-page |
| 8 | `app/(patient)/patient/consents/vault-actions.ts` | run | FB-08-1025-PAT-07-consents-page |
| 9 | `app/(patient)/patient/dental/actions.ts` | run | FB-07-0984-PAT-06-approve-before-ack |
| 10 | `app/(patient)/patient/family/actions.ts` | run | FB-11-1259-PAT-03-TEEN-caregiver-granted |
| 11 | `app/(patient)/patient/feedback/actions.ts` | run | FB-13-1309-PAT-HERO-feedback-page |
| 12 | `app/(patient)/patient/find-care/actions.ts` | run | FB-04-0607-PAT-HERO-red-flag-chest-pain-hard-stop |
| 13 | `app/(patient)/patient/health-history/actions.ts` | run | FB-03-0529-PAT-HERO-hh-allergy-filled |
| 14 | `app/(patient)/patient/lab-tests/actions.ts` | run | FB-04-0674-PAT-HERO-lab-book-open |
| 15 | `app/(patient)/patient/medications/actions.ts` | run | FB-05-0840-PAT-07-medications-refill-D33-after |
| 16 | `app/(patient)/patient/messages/actions.ts` | run | FB-08-1056-PAT-07-message-filled |
| 17 | `app/(patient)/patient/profile/actions.ts` | run | FB-01-0207-CA-1-join-code-entered |
| 18 | `app/(patient)/patient/reports/actions.ts` | run | FB-04-0738-PAT-HERO-amended-report-visible-to-patient |
| 19 | `app/(patient)/patient/security/actions.ts` | run | FB-14-1898-PAT-08-revoke-others-open |
| 20 | `app/(patient)/patient/security/contact-actions.ts` | run | FB-14-1898-PAT-08-revoke-others-open |
| 21 | `app/(patient)/patient/symptom-check/actions.ts` | retired | page permanently redirects to /patient/find-care; its actions ran in FB-04 (FB-04-0607) |
| 22 | `app/(patient)/patient/welcome/actions.ts` | run | FB-00-0018-HA-1-signed-in |
| 23 | `app/(shell)/billing/actions.ts` | run | FB-01-0426-NURSE-1B-billing-prices-with-deny |
| 24 | `app/(shell)/billing/dental/actions.ts` | run | FB-02-0468-DENT-ADM-4-dental-materials-added |
| 25 | `app/(shell)/billing/dental/stock/actions.ts` | run | FB-02-0468-DENT-ADM-4-dental-materials-added |
| 26 | `app/(shell)/billing/prices/actions.ts` | run | FB-01-0426-NURSE-1B-billing-prices-with-deny |
| 27 | `app/(shell)/lab/[orderId]/actions.ts` | run | FB-02-0471-LAB-ADM-5-policy-proposed-2823-3 |
| 28 | `app/(shell)/lab/actions.ts` | run | FB-02-0471-LAB-ADM-5-policy-proposed-2823-3 |
| 29 | `app/(shell)/lab/amendments/actions.ts` | run | FB-04-0705-LAB-TECH-5A-f8-specimens-amendments |
| 30 | `app/(shell)/lab/bookings/actions.ts` | run | FB-04-0692-LAB-TECH-5B-g9-lab-bookings |
| 31 | `app/(shell)/lab/catalog/actions.ts` | run | FB-02-0471-LAB-ADM-5-policy-proposed-2823-3 |
| 32 | `app/(shell)/lab/menu/actions.ts` | run | FB-02-0499-LAB-ADM-5-lab-menu-F8-published |
| 33 | `app/(shell)/merge/actions.ts` | run | FB-03-0549-CA-1-merge-open |
| 34 | `app/(shell)/operations/actions.ts` | run | FB-06-0865-NURSE-1A-ed-board-D35-after |
| 35 | `app/(shell)/operations/automations/actions.ts` | run | FB-13-1329-CA-1-automations-dry-run |
| 36 | `app/(shell)/operations/branding/actions.ts` | run | FB-15-2042-HA-1-branding-saved |
| 37 | `app/(shell)/operations/communications/actions.ts` | run | FB-13-1323-CA-1-followup-filled |
| 38 | `app/(shell)/operations/communications/voice/actions.ts` | run | Refresh sessions, FB-13 (routeVoiceCallback has nothing to route: voice disabled, fail-closed) |
| 39 | `app/(shell)/operations/inpatient/actions.ts` | run | FB-06-0865-NURSE-1A-ed-board-D35-after |
| 40 | `app/(shell)/operations/inpatient/ed/actions.ts` | run | FB-06-0865-NURSE-1A-ed-board-D35-after |
| 41 | `app/(shell)/operations/inpatient/handover/actions.ts` | run | FB-06-0903-NURSE-1A-handover-sbar-filled |
| 42 | `app/(shell)/operations/inpatient/mar/actions.ts` | run | FB-06-0894-DOC-SHARED-mar-schedule-filled |
| 43 | `app/(shell)/operations/quality/actions.ts` | run | FB-13-1314-CA-2-quality-f2-5-entries-3-patients-BEFORE |
| 44 | `app/(shell)/patients/[id]/actions.ts` | run | FB-04-0648-DOC-SHARED-reconcile-allergy-confirmed |
| 45 | `app/(shell)/patients/[id]/market-medications.ts` | run | FB-04-0648-DOC-SHARED-reconcile-allergy-confirmed |
| 46 | `app/(shell)/pharmacy/actions.ts` | run | FB-02-0509-PHARM-6-inventory-open-AFTER |
| 47 | `app/(shell)/pharmacy/inventory/actions.ts` | run | FB-02-0509-PHARM-6-inventory-open-AFTER |
| 48 | `app/(shell)/pharmacy/reconciliation/actions.ts` | run | FB-05-0851-PHARM-6-reconciliation |
| 49 | `app/(shell)/platform/actions.ts` | run | FB-00-0050-SA-01-platform-queue-4-pending |
| 50 | `app/(shell)/platform/catalog-import/actions.ts` | run | FB-00-0127-SA-01-catalog-malformed-dry-run-filled |
| 51 | `app/(shell)/platform/directory-moderation/actions.ts` | run | FB-00-0159-SA-01-directory-moderation-pending |
| 52 | `app/(shell)/platform/feature-flags/actions.ts` | run | FB-00-0115-SA-01-feature-switches |
| 53 | `app/(shell)/platform/practitioner-verifications/actions.ts` | run | FB-00-0085-SA-01-ayesha-request-info-filled |
| 54 | `app/(shell)/queue/actions.ts` | run | FB-04-0645-DOC-SHARED-check-in-verify-open |
| 55 | `app/(shell)/queue/rooming/actions.ts` | run | FB-15-1922-DOC-SHARED-rooming-375-AFTER |
| 56 | `app/(shell)/reception/actions.ts` | run | FB-03-0541-REC-2-walkin-filled-Abdul |
| 57 | `app/(shell)/reception/claims/actions.ts` | run | FB-03-0582-REC-1-claims-queue |
| 58 | `app/(shell)/reception/register/actions.ts` | run | FB-03-0541-REC-2-walkin-filled-Abdul |
| 59 | `app/(shell)/schedule/actions.ts` | run | FB-02-0457-CA-1-hours-filled |
| 60 | `app/(shell)/schedule/availability/actions.ts` | run | FB-02-0457-CA-1-hours-filled |
| 61 | `app/(shell)/schedule/dental/actions.ts` | run | FB-02-0467-DENT-ADM-4-dental-resources-added |
| 62 | `app/(shell)/schedule/dental/followups/actions.ts` | run | FB-07-0998-DENT-4-followups |
| 63 | `app/(shell)/schedule/dental/lab/actions.ts` | run | FB-07-0991-DENT-4-lab-remake-requested |
| 64 | `app/(shell)/sessions/actions.ts` | run | FB-14-1905-CA-2-signed-in |
| 65 | `app/(shell)/settings/public-profile/actions.ts` | run | FB-00-0140-HA-1-public-profile-filled |
| 66 | `app/(shell)/staff/[userId]/actions.ts` | run | FB-00-0008-SA-01-mfa-enroll-open |
| 67 | `app/(shell)/staff/actions.ts` | run | FB-00-0008-SA-01-mfa-enroll-open |
| 68 | `app/(shell)/visits/[id]/actions.ts` | run | FB-04-0667-DOC-SHARED-sign-visit-step |
| 69 | `app/(shell)/visits/[id]/dental/actions.ts` | run | FB-07-0969-DENT-4-odontogram-charted |
| 70 | `app/(shell)/visits/[id]/dental/chart-actions.ts` | run | FB-07-0969-DENT-4-odontogram-charted |
| 71 | `app/(shell)/visits/[id]/dental/imaging/actions.ts` | run | FB-07-0970-DENT-4-imaging-linked |
| 72 | `app/(shell)/visits/[id]/dental/plan/actions.ts` | run | FB-07-0977-DENT-4-plan-created |
| 73 | `app/(shell)/visits/[id]/rehabilitation/actions.ts` | run | FB-08-1038-REHAB-2-rehab-plan-filled |
| 74 | `app/(shell)/worklist/actions.ts` | run | FB-04-0663-DOC-SHARED-worklist-orders |
| 75 | `app/(shell)/worklist/results/actions.ts` | run | FB-04-0720-DOC-SHARED-worklist-results-before-release |
| 76 | `app/join/actions.ts` | run | FB-00-0019-HA-1-join-organization |
| 77 | `app/login/actions.ts` | run | FB-00-0005-SA-01-verify-link-landed |
| 78 | `app/login/forgot-password/actions.ts` | run | FB-14-1890-PAT-08-forgot-password-sent |
| 79 | `app/login/mfa/actions.ts` | run | every staff TOTP sign-in, e.g. FB-15-2046 area; FB-01 enrolments |
| 80 | `app/login/reset-password/actions.ts` | run | FB-14-1892-PAT-08-reset-password-page |
| 81 | `app/register/actions.ts` | run | FB-00-0002-SA-01-register-filled |
| 82 | `lib/auth/enrollment-actions.ts` | run | TOTP enrolment, FB-00-0008 and FB-01 |
| 83 | `lib/facility-actions.ts` | run | facility switch, FB-10-1137 to 1141 |
| 84 | `lib/notification-actions.ts` | run | critical result acknowledged, FB-04-0727; D31 FB-05-0800 |
