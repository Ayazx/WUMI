# Web app and mobile app: parity check, 9 Dec 2026

**Question:** do the web app (app.wumihealth.com, `WUMI-Platform`) and the Flutter mobile app (`WUMI-V1.01/lib`) work in harmony, and is mobile up to date with the latest web app?

**Short answer:** they share one backend and nothing in the mobile app is broken by it, but mobile had fallen behind. The web app took about 80 commits on 7 and 8 Dec (clinic simulation, Matrix rounds, Final Boss) and the database took migrations 270 to 347. The mobile code had not changed since 6 Dec (Track 7). This pass fixes the places where mobile no longer matched the server, adds the missing patient features that the parity rules (07 §5 P-01) name, and lists the staff features that remain web-only.

Compared against: GitHub `main` on 9 Dec, `WUMI-Platform` `f1b50f6` (includes Final Boss, perf and the loader/favicon) and `WUMI-V1.01` `f56639b` (migrations up to 347). The UI parity restyle patches in `wumi-ui-parity/` are **not** in `main` (they were made against the 3 Dec zips and no longer apply cleanly), so they are not part of this comparison. See "Open items".

## 1. Backend contracts (do both apps call the same server correctly?)

Method: every `api_*` name the mobile app calls was matched against the final definition of that function after all 344 migrations, including overloads and drops.

| Check | Result |
|---|---|
| Mobile RPCs that no longer exist | **0** of 209 |
| Mobile calls that pass a parameter name the server no longer has | **0** |
| Mobile RPCs whose server body changed after 6 Dec | **20** (reviewed one by one below) |
| RPCs the web calls that mobile never calls | 216 (feature gaps, section 3) |

The 20 changed functions, and what mobile needed:

| Server change | Effect on mobile before this patch | Fixed |
|---|---|---|
| `api_update_emergency_contact` (…0285): name and phone must be given together, phone format checked | Mobile allowed a name with no phone; the server now refuses it, and the phone showed a generic error | Yes: the form asks for the phone, and server refusals use the web sentence |
| `api_arrive_appointment` (…0340): only on the day of the booking | Mobile said "this appointment has already moved on", which is wrong | Yes: "Patients can be checked in only on the day of their appointment." |
| `api_finalize_encounter` (…0294, …0307): only the author signs; a hospital-stay visit needs a note | Generic error | Yes: the two web sentences |
| `api_set_vault_pin` (…0309): refuses 111111, 123456 and similar | The reset-PIN screen sent them and got a generic error (the set-PIN screen already blocked them) | Yes: both screens block them first |
| `api_get_clinician_summary` (…0311, …0313): `can_write`, `break_glass_until` | Mobile ignored both | Yes: view-only and "Emergency access, audited, until …" notices on the chart |
| `api_list_my_family_care` (…0275): adolescent lock state | Not shown | Yes: shown, with the toggle (see section 2) |
| `api_lookup_patient` (…0310): accepts the WMH- App ID | Works through the existing card-token path | No change needed |
| `api_request/review_prescription_refill`, `api_log_medication_adherence`, `api_get_patient_health_analytics`, `api_list_prescription_refills` (…0273, …0276, …0332): dispensed courses count as current | Server-side only | No change needed |
| `api_update_consent_scope` (…0298): a pending request can be narrowed | Mobile does not offer this yet | Open item |
| `api_grant_scoped_consent`, `api_search_consent_grantees` (…0336), `api_get_my_facilities` (…0281), `api_get_patient_longitudinal_timeline` (…0312), `api_list_my_consents` (…0297), `api_apply_inpatient_transition`, `api_get_inpatient_board` (…0334) | Server-side filtering or wording only | No change needed |

**Shared refusal wording.** Mobile mapped server refusal codes screen by screen, so any new code read "Something went wrong". This patch adds `lib/core/net/refusal_copy.g.dart`, generated from the web's `src/lib/errors.ts` (233 codes) by `scripts/sync_refusal_copy.mjs`, and uses it where this patch touches error handling. Re-run the script whenever `errors.ts` changes.

**Booking.** Patients on the web book through the retry-safe `api_book_patient_appointment` (…0241, a repeated tap returns the same appointment). Mobile used the older `api_book_appointment`, so a lost reply could book twice. Patient bookings on mobile now use the same RPC with a request id per patient and slot. Staff and overbook bookings are unchanged.

## 2. Patient features (07 §5 P-01)

| Capability | Web | Mobile before | Mobile now |
|---|---|---|---|
| Sessions and security: list signed-in devices, sign one or all others out | `/patient/security` | Missing | **Added** to Security settings ("Signed-in devices") |
| Billing receipts | `/patient/billing` | Missing | **Added**: Profile → "Bills and receipts", grouped Balance due / Paid / Voided, tap for items, total, paid and balance |
| Lab report corrections | `/patient/reports` | Missing | **Added** to the report detail sheet ("Corrected by … on …", each changed value, the lab's reason) |
| Hide mental and reproductive health from a caregiver | `/patient/family` | Missing | **Added** to Trusted caregivers |
| Health card, profile, timeline, reports, medications, booking and cancel, consents and vault, access history, family, find care, lab tests, health history, welcome, symptom check, feedback | yes | yes | unchanged |
| Online dental booking and WhatsApp reminders (`/patient/appointments`, dental flags) | yes | missing | Open item |
| Approve or decline a dental treatment stage (`/patient/dental`) | yes | missing | Open item |
| Share a symptom check with the clinician before the visit (`api_share_navigation_summary`) | yes | missing | Open item |
| Narrow a pending consent request before approving (…0298) | yes | missing | Open item |
| Print a receipt or invoice | yes | no printing on mobile | Open item (mobile has no print path today) |

## 3. Staff features that are still web-only

The mobile app's staff side covers lookup, registration, encounter, orders, prescribing, lab results, pharmacy dispensing, rooming, rehab, dental, inpatient and ED/MAR basics, analytics and admin. The 7–8 Dec web work added these, which mobile does not have. They are workstation tools, and building them for phones is a separate wave.

| Area (web route) | Web-only capabilities |
|---|---|
| Billing desk (`/billing`, `/billing/prices`, `/billing/dental`) | Create, issue, take payment, void; price list; dental stage billing, stock and daily close |
| Lab (`/lab/amendments`, `/lab/bookings`, `/lab/catalog`, `/lab/menu`) | Specimens and accession, report amendments and lineage, lab booking desk, analyzer policies, lab menu and home collection |
| Pharmacy (`/pharmacy/inventory`, `/pharmacy/reconciliation`) | Stock receive, adjust, recall and returns; dispense from lot; shift reconciliation |
| Reception (`/reception/*`, `/queue`) | Identity verification, in-person record claims, deferred intakes, duplicate check, check-in slots, queue transitions |
| Clinician chart (`/patients/[id]`, `/visits/[id]`) | Consultation save and finalize, visit diagnoses, declined prescriptions, patient-reported history reconcile, shared symptom summaries, dental plans, chart and imaging, rehab governance |
| Worklist (`/worklist`, `/worklist/results`) | Referral review worklist, critical result follow-up queue |
| Schedule (`/schedule/availability`, `/schedule/dental`) | Dental resources, waitlist, recalls, lab cases, online team |
| Operations (`/operations/*`) | Incidents, facility freeze, automations, communications and voice, quality, inpatient handover and discharge reconciliation, security report |
| Staff (`/staff`) | Staff invites, role changes, offboarding |
| Platform (`/platform/*`) | Org applications, practitioner verification, directory moderation, feature flags, catalog import |
| Settings | Facility public profile and branding |

## 4. How it was checked

- `flutter analyze`: no issues.
- `bash scripts/check_ui_rules.sh`: pass.
- New `test/features/web_parity_20261209_test.dart` (8 tests): the refusal copy, the PIN rule against the server's, the new chart fields, the family lock field, invoice maths and the device label.
- Full `flutter test` (Flutter 3.44.2, Linux): **1,250 pass, 1 skipped, 8 fail.** The 8 are the Wave 13 golden images (`w13_golden_test.dart`), and they fail the same way on untouched `main` in this environment, because the goldens were rendered on another machine. Re-run them on the machine that made them.
- Not run on a phone or against a live server. Everything is checked with the analyzer and unit or widget tests. The new screens read only tables and RPCs that the web app already reads as a patient, under the same RLS.

## 5. Open items for you

1. **UI restyle on mobile.** The lime-button restyle (`wumi-ui-parity/mobile-app-restyle.patch`) is not in `main` and does not apply to it any more. If you still want it, it needs re-basing on today's `main`. Its open question on mobile button styling is still open.
2. The patient items marked "Open item" in section 2.
3. A staff-on-mobile wave for section 3, if staff are expected to work from phones.
