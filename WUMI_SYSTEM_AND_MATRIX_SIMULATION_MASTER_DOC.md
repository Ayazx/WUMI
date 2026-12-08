# WUMI HEALTH OS — COMPLETE SYSTEM ARCHITECTURE, FULL FEATURE/ACTION CATALOG & LIVE-CHROME MULTI-AGENT "MATRIX" HOSPITAL SIMULATION SPECIFICATION

---

## SECTION 0 — SUPREME END GOAL & DECEMBER 12 DEPLOYMENT MANDATE

### 0.1 The End Goal of This Document & Simulation
**Target Live Hospital Pilot Date:** **December 12, 2026**  
**The End Goal:**
> **To deploy Wumi Health OS into a full-scale, live, multi-agent simulated medium-sized hospital ("The Matrix") operated entirely through real, concurrent Chrome browser sessions—NOT code tests, NOT headless script assertions, NOT SQL shortcuts—and to exercise, screenshot, and visually verify EVERY role, EVERY possible path, EVERY workflow, EVERY feature, EVERY link, EVERY button, EVERY input field, EVERY dropdown, EVERY modal, EVERY cancellation, EVERY reschedule, EVERY hold, EVERY decline, EVERY rejection, EVERY consent revocation, EVERY concurrent conflict, and EVERY recovery path until ZERO functional errors, ZERO broken flows, and ZERO visual/UI defects remain.**

When Wumi Health OS walks into a real hospital on **December 12**, nothing may fail, nothing may clip, nothing may throw `(request_failed)`, and no receptionist, nurse, doctor, dentist, lab technician, pharmacist, administrator, or patient may hit a dead end.

### 0.2 The Five Iron Laws of "The Matrix" Simulation
1. **LIVE CHROME BROWSER SESSIONS ONLY (ZERO CODE-TEST SUBSTITUTES):**
   - Passing `pgTAP`, `npm run test:unit`, `eslint`, or headless DOM queries counts for **0%** of this simulation.
   - Every role agent MUST operate an **actual, isolated Chrome browser session/profile** (real rendered viewport, real mouse clicks, real keyboard typing, real dropdown selection, real file uploads, real browser Back/Forward navigation, real Mailpit email clicking).
   - Multiple Chrome profiles/contexts stay open simultaneously—just like 15+ hospital workstations and patient smartphones operating concurrently in a live hospital building.
2. **EVERY ACTION -> SCREENSHOT -> VISUAL INSPECTION LOOP (NON-NEGOTIABLE):**
   - **Rule:** No click, navigation, form fill, toggle, cancellation, or submission happens silently.
   - **Before** critical form submit -> capture PNG screenshot -> visually inspect layout, labels, padding, button visibility, and dropdown options.
   - **Immediately after** EVERY click/navigation/submission -> capture PNG screenshot -> visually inspect the actual image for:
     - Any yellow/red error or warning banner (`request_failed`, `could not be loaded`, `not_authorized`, raw codes),
     - Any clipped button or input inside a card (`overflow: hidden` cutting off `"Find slots"`, time inputs, table actions),
     - Any flush `0px`-padding text touching card borders, overlapping elements, or truncated labels,
     - Expected state transition (new row in list, status badge flip, slot flipping from clickable to `BOOKED`, counter increment/decrement),
     - **Cross-Role Visual Confirmation:** Open the receiving role's Chrome session, refresh/view their screen, screenshot it, and visually confirm the handoff arrived!
3. **DEDICATED ROLE AGENTS WITH REALISTIC HUMAN PERSONALITIES & RESPONSIBILITIES:**
   - The simulation orchestrator MUST spawn **distinct autonomous role agents** (Super Admin, Hospital Admin, Clinic Admin, Front-Desk Receptionist, Triage/Ward Nurse, OPD Physician, Rehab Clinician, Dentist, Dental Receptionist, Dental Admin, Lab Admin, Lab Technician, Pharmacist, and 8 distinct Patient personas).
   - Each agent owns **only** its real hospital responsibilities, logs in through `/login` (+ TOTP MFA for staff), thinks and acts like a real human in that job, and tests both happy paths AND realistic human mistakes/reversals (typos, double-clicks, changing minds, cancelling, rescheduling, declining, disputing handovers, forgetting passwords).
4. **100% PATH & REVERSAL COVERAGE (LEAVE NOTHING UNTESTED):**
   - Every creation action MUST also have its **reversal / negative twin** tested in Chrome:
     - Book -> **Reschedule/Move** -> **Cancel** -> **No-Show**
     - Order Lab -> **Cancel Order** | Accession Specimen -> **Reject Specimen** -> **Recollect** | Release Report -> **Amend Released Report**
     - Prescribe Rx -> **Hold Rx** -> **Resume Rx** -> **Decline Rx** | Request Refill -> **Cancel Refill** -> **Approve/Decline Refill**
     - Issue Invoice -> **Partial Payment** -> **Full Payment** | Issue Invoice -> **Void Invoice**
     - Issue Medical Certificate -> **Verify Certificate** -> **Revoke Certificate** -> **Re-verify Revoked Code**
     - Grant Consent -> **Edit Scope/Expiry** -> **Atomic Revoke Single** -> **Revoke All** -> **Break-Glass Emergency Override** -> **Admin Break-Glass Review**
     - Propose Dental Stage / Org App / Doctor PMDC -> **Reject/Decline First** -> **Resubmit & Approve**
     - Inpatient Admit -> **Attempt Premature Discharge (Must Block)** -> **Reconcile Discharge Meds** -> **Discharge**
5. **FIX-AND-RE-SCREENSHOT MANDATE:**
   - Whenever any agent spots a functional error or visual imperfection in a screenshot, pause, fix the root cause in code/SQL (obeying `07-UI-UX-BRAND-MOTION-AND-PARITY-RULES.md`), rebuild, re-execute the exact human step in Chrome, and capture an **AFTER** screenshot proving the defect is 100% eliminated.

---

## PART 1 — SYSTEM ARCHITECTURE & ENGINEERING FOUNDATION

### 1.1 Verified System Baseline
- **Repositories & Commits:**
  - Backend + Flutter Mobile (`wumi-health` / `Ayazx/WUMI-V1.01@eb0e1e7`): `267` SQL migrations, `117` `public` tables, `113` `authz` tables, `136` RLS policies, `454` budgeted `public.api_*` RPCs, `160` pgTAP test suites, `43` Flutter feature modules.
  - Web Workstation & Patient Portal (`wumi-platform/apps/hospital-web` / `Ayazx/WUMI-Platform@88bb48a`): Next.js 16 App Router, `115` UI pages (`page.tsx`), `12` API/route handlers (`route.ts`), `82` Server Action modules (`~220` exported actions).
  - Public Website (`wumi-health-launchpad@baa7334`): `wumihealth.com`.
  - Engineering Constitution (`wumi-engineering-docs/`): `32` canonical specification documents.

### 1.2 How Wumi Is Engineered (Core Mechanics)
```mermaid
flowchart TB
    subgraph Surfaces["Live User Surfaces"]
        CHROME_STAFF["Staff Chrome Sessions<br/>Clinic OS & Hospital Workstation<br/>/(shell)/* · AAL2 TOTP Mandatory"]
        CHROME_PAT["Patient Chrome Sessions<br/>Patient Portal /(patient)/patient/*<br/>AAL1 + Optional 2FA + Vault PIN"]
        CHROME_PUB["Public & Onboarding Chrome Sessions<br/>/login · /register · /join/* · /find-care/*<br/>/practice/setup/* · /onboarding/*"]
        FLUTTER["Flutter Handset (Android/iOS)<br/>43 Feature Modules · 360x640<br/>Drift Encrypted SQLite + Outbox"]
    end

    subgraph WebLayer["Next.js 16 App Router (Zero Service-Role Key)"]
        MW["Middleware / Proxy<br/>Auth Redirect · AAL2 Enforcement · /unavailable"]
        RSC["Server Components + 220 Server Actions<br/>Caller JWT Only · Sealed Selection Cookies<br/>P0001 -> Human Refusal Copy (errors.ts)"]
        API["12 Route Handlers (/api/*)<br/>FHIR/Record Export · Lookup · Worklist<br/>WhatsApp · Voice · AI Gateway · Facility Logo"]
    end

    subgraph Kernel["PostgreSQL / Supabase Authoritative Kernel"]
        AUTH["GoTrue Auth + TOTP MFA + Mailpit (:64324)"]
        RPC["454 Budgeted public.api_* RPCs<br/>SECURITY DEFINER SET search_path = ''<br/>Fail-First Authz + Rate Limiting"]
        RLS["230 Domain & Authz Tables · 136 RLS Policies<br/>12 Explicit authz.* RLS Helper Grants (0270)"]
        ENC["pgcrypto *_cipher + bind_row_cipher<br/>Append-Only authz.audit_log"]
    end

    CHROME_STAFF & CHROME_PAT & CHROME_PUB --> MW --> RSC & API
    RSC & API --> RPC & RLS
    FLUTTER --> RPC & AUTH
    CHROME_STAFF & CHROME_PAT & CHROME_PUB --> AUTH
    RPC --> RLS --> ENC
```

### 1.3 Ten Architectural Invariants Every Test Must Respect & Verify
1. **Zero Client Trust:** Next.js and Flutter hold zero business-rule authority and zero Supabase `service_role` keys. Every write and sensitive read goes through PostgreSQL RLS or `SECURITY DEFINER SET search_path = ''` RPCs.
2. **One Canonical Patient Record (`public.patients.id`):** Patients are global across facilities. CNICs live encrypted + blind-indexed (`value_bidx`) in `public.patient_identifiers`. Duplicate merges (`api_merge_patient`) link `patients.merged_into -> survivor` via `patient_root(uuid)` with **zero row movement**.
3. **Four Doors to Patient Clinical Data (`authz.has_patient_access`):**
   - Door 1: Patient self (`authz.is_patient_self`) or active proxy (`authz.is_patient_proxy`, gated by adolescent confidentiality lock).
   - Door 2: Active open treatment encounter (`in-progress`) at the clinician's facility.
   - Door 3: Standing patient `consents` grant (unless blocked by `authz.consent_revocation_fences` or locked in `vault_items`).
   - Door 4: Emergency `break_glass_grants` (`reason >= 10 chars`, rate-limited, immediately visible to patient on `/patient/access-history` and queued for admin review on `/operations`).
4. **Organization -> Facility -> Membership Hierarchy:**
   - Legal entity (`public.organizations`, `verification_status: pending -> verified | rejected`) owns 1:N operational branches (`public.facilities`, `type: clinic | dental | hospital | lab | pharmacy`), which hold `public.facility_memberships(user_id, facility_id, role)` and `public.staff_invites`.
   - Active facility is stored in `wumi_active_org` (`src/lib/facility-context.ts`). `NULL` facility is **never** "all facilities" (`TI-01`). Switching facilities clears all patient/encounter/invoice selection cookies.
5. **AAL2 MFA Step-Up Boundary:**
   - Staff accounts with enrolled TOTP must pass `/login/mfa` (`aal2`) before entering `/(shell)/*`.
   - High-consequence clinical/financial actions (`releaseReport`, `dispensePrescription`, `amend_lab_report`, `approve_lab_analyzer_policy`, `setSharingPosture`, `triggerBreakGlass`) require fresh password/step-up verification.
6. **Append-Only Clinical & Financial Truth:**
   - Signed encounters (`final`) cannot be edited or deleted; corrections append via `encounter_addenda` (`/visits/[id]`). Concurrent draft edits check `p_expected_updated_at` CAS and fail closed with `encounter_conflict`.
   - Money is stored in integer minor units (paisa); every recorded payment accrues 2.5% to append-only `public.rails_entries`.
7. **Clinical Safety Hard-Stops:**
   - Symptom Checker (`/patient/symptom-check`) fails closed on any red-flag warning sign with immediate emergency guidance.
   - Specialty Clinical Autocomplete (`A06` / `CL09` on `/patients/[id]`) requires `>= 2` non-qualifier prefix characters, never auto-inserts without explicit `Tab`/`Enter`/click, and preserves denied qualifiers (`"denies "`, `"no "`, `"without "`) and laterality (`"left"`, `"right"`, `"bilateral"`) verbatim.
   - Pharmacy Dispense (`/pharmacy`) hard-stops `contraindicated` drug-drug pairs (`contraindicated_blocked`), requires per-finding coded clinical reasons for `major` interactions, and enforces unit matching.
   - Inpatient Discharge (`/operations/inpatient`) is blocked fail-closed until `api_record_discharge_med_reconciliation` is recorded.
8. **Small-Cohort Anonymity (`< 5` Suppression):**
   - Facility experience summaries and `/operations/quality` suppress aggregate metrics whenever cohort size is `< 5` so individual patients cannot be re-identified.
9. **Zero PHI in URLs or Logs:**
   - CNICs and card tokens entered on `/reception` or `/schedule` are POSTed via Server Actions into sealed HttpOnly cookies—never placed in `?q=...` query strings or `console.*`.
10. **4-Theme Design & Visual Constitution (`07-UI-UX-BRAND-MOTION-AND-PARITY-RULES.md`):**
    - Themes: `Lagoon Ink` (`dark`), `Clinic Paper` (`light` + `@media print`), `Sky Clinical` (`sky`), `Teal · Navy · Gold` (`navy`); Auth pages locked to `dark`/`light`.
    - Zero hex literals outside `globals.css`, `tabular-nums` on all numbers/currency/timers, `#000000`-on-`#FFFFFF` QR quiet zones in all themes, zero `<svg><title>`, WCAG 2.2 AA contrast in all 4 themes.

---

## PART 2 — COMPLETE ROLE, PERMISSION & WORKSPACE MATRIX

### 2.1 Live Database Roles (`authz.role_permissions`) & Operational Personas
*(Note: In PostgreSQL `facility_memberships`, front-desk reception duties use `nurse` or `clinic_admin`; in the Dental Wing, dental staff operate at a `type = 'dental'` facility with `doctor`, `nurse`, and `clinic_admin` roles.)*

| Role / Persona | Auth Level | Landing Workspace | Live Permissions (`authz.role_permissions`) | Primary Owned Surfaces | Forbidden Surfaces (Must Fail Closed) |
|---|---|---|---|---|---|
| **`patient`** | AAL1 (opt. AAL2 + 6-digit Vault PIN) | `/patient` (or `/patient/welcome/question` if unlinked) | Self (`is_patient_self`) & Proxy (`is_patient_proxy`) | All 25 `/patient/*` routes + `/find-care/*` + `/api/patients/me/export` | All `/(shell)/*` staff routes, `/platform/*` |
| **Solo Practitioner Applicant (`doctor` / `dentist`)** | AAL1 -> AAL2 | `/practice/setup` | Onboarding RPCs (`api_upsert_availability_template`, `api_submit_practitioner_verification`) | `/join/doctor`, `/join/dentist`, `/practice/setup/*`, `/practice/setup/status` | Other facilities' charts, `/platform/*` |
| **Front-Desk Receptionist (`nurse` at Front Desk)** | AAL2 TOTP | `/` -> Front Desk (`/reception`, `/queue`, `/schedule`) | `appointment.write`, `encounter.write`, `patient.register`, `observation.write`, `service_request.write`, `provenance.write`, `break_glass.access`, `dental.stock.use`, `staff.view` | `/reception`, `/reception/register`, `/reception/intake/*`, `/reception/claims`, `/schedule`, `/schedule/availability`, `/queue` | `/billing`, `/rails`, `/pharmacy`, `/lab`, `/merge`, `/platform/*` |
| **Triage & Ward Nurse (`nurse` in OPD/ED/Ward)** | AAL2 TOTP | `/queue` & `/operations/inpatient/*` | Same 9 `nurse` permissions (+ hospital ward membership) | `/queue/rooming/[appointmentId]`, `/operations/inpatient`, `/operations/inpatient/ed`, `/operations/inpatient/mar`, `/operations/inpatient/handover` | `/billing`, `/rails`, `/platform/*`, `/staff` management |
| **OPD / Hospital Doctor (`doctor`)** | AAL2 TOTP | `/` -> `/worklist` | 15 perms: `encounter.write`, `service_request.write`, `medication_request.write`, `observation.write`, `diagnostic_report.write`, `appointment.write`, `patient.register`, `identity.verify`, `break_glass.access`, `provenance.write`, `dental.stage.write`, `dental.stock.use`, `ai.*`, `staff.view` | `/worklist`, `/worklist/results`, `/patients/[id]`, `/visits/[id]`, `/visits/[id]/rehabilitation`, `/schedule`, `/verify`, `/api/patients/[id]/export` | `/pharmacy` dispense, `/lab` release, `/billing` management, `/platform/*` |
| **Dentist / Dental Team (`doctor`, `nurse`, `clinic_admin` at Dental Facility)** | AAL2 TOTP | `/schedule/dental` | Respective `doctor` / `nurse` / `clinic_admin` perms + `dental_enabled_facilities` | `/schedule/dental`, `/schedule/dental/lab`, `/schedule/dental/followups`, `/visits/[id]/dental/*`, `/billing/dental/*` | `/platform/*`, unrelated hospital wards |
| **Lab Technician (`lab_technician`)** | AAL2 TOTP | `/lab` | 6 perms: `observation.write`, `diagnostic_report.write`, `lab.specimen.manage`, `lab.booking.manage`, `lab.policy.propose`, `provenance.write` | `/lab`, `/lab/[orderId]`, `/lab/amendments`, `/lab/bookings`, `/lab/catalog` (propose only) | `/lab/catalog` policy approval, `/pharmacy`, `/patients/[id]` SOAP, `/billing`, `/platform/*` |
| **Lab Admin (`lab_admin`)** | AAL2 TOTP | `/lab` & `/staff` | 11 perms: all `lab_technician` perms + `lab.policy.approve`, `lab.menu.manage`, `lab.report.amend`, `lab.billing.manage`, `directory.profile.manage` | All `/lab/*` routes (including `/lab/menu` & policy approval), `/staff`, `/settings/public-profile` | `/pharmacy`, `/operations/inpatient/*`, `/platform/*` |
| **Pharmacist (`pharmacist`)** | AAL2 TOTP | `/pharmacy` | 4 perms: `medication_dispense.write`, `pharmacy.inventory.manage`, `pharmacy.shift.manage`, `provenance.write` | `/pharmacy`, `/pharmacy/inventory`, `/pharmacy/reconciliation` | `/patients/[id]`, `/lab`, `/reception`, `/billing`, `/platform/*` |
| **Clinic Admin (`clinic_admin`)** | AAL2 TOTP | `/` & `/dashboard` | 19 perms: `billing.manage`, `staff.manage`, `staff.view`, `users.view`, `patient.merge`, `patient.register`, `identity.lookup`, `identity.verify`, `appointment.write`, `availability.write`, `rooming.vitals.write`, `directory.profile.manage`, `comms.handoff.manage`, `automation.sweep.run`, `dental.guardian.verify`, `dental.stock.manage`, `terminology.review`, `ai.*` | `/dashboard`, `/billing/*`, `/rails`, `/staff/*`, `/operations` (freeze/incidents/break-glass), `/operations/branding`, `/operations/communications/*`, `/operations/quality`, `/operations/security-report`, `/operations/automations`, `/merge`, `/settings/public-profile`, `/verify`, `/outbox` | `/operations/inpatient` config, `/pharmacy` dispense, `/lab` result entry, `/platform/*` |
| **Hospital Admin (`hospital_admin`)** | AAL2 TOTP | `/` & `/operations/inpatient` | 20 perms: All 19 `clinic_admin` perms + **`inpatient.configure`** | Everything `clinic_admin` owns + `/operations/inpatient` bed configuration & hospital-wide inpatient/ED/MAR/handover oversight | `/platform/*` global governance |
| **Super Admin (`super_admin`)** | AAL2 TOTP | `/platform` | 10 global governance perms + `super_admin` gate (`facility_id IS NULL`) | `/platform` (org approvals), `/platform/practitioner-verifications/*`, `/platform/directory-moderation`, `/platform/catalog-import`, `/platform/feature-flags` | Direct patient clinical writes without explicit facility membership / break-glass |

---

## PART 3 — COMPLETE 115-ROUTE & 220-ACTION PRODUCT MAP (EVERY SCREEN, FORM, BUTTON & MUTATION)

Every single route and exported Server Action below exists in `wumi-platform/apps/hospital-web/src/` and **MUST** be exercised and screenshotted during the Matrix simulation.

### 3.1 Public, Authentication & Onboarding Surfaces (23 Pages + 15 Actions)
| Route | User / Persona | Exact Interactive Forms, Links, Buttons & Server Actions |
|---|---|---|
| `/login` | All users | Email input, `<PasswordInput />` (with Reveal toggle), `"Sign in"` (`signIn`), links to `/register`, `/login/forgot-password`, `/join`, `"← Back to wumihealth.com"`, Light/Dark auth theme inheritance |
| `/login/mfa` | All staff + 2FA patients | 6-digit TOTP input, `"Verify code"` (`verifyTotp`), demo TOTP helper (ONLY for `@wumihealth.dev` when `WUMI_DEMO_MODE=true`) |
| `/login/forgot-password` | Any user | Email input, `"Send reset link"` (`requestPasswordReset` -> Mailpit email) |
| `/login/reset-password` | User from email link | New password + confirm, `"Update password"` (`updatePassword`) |
| `/register` | New patient | Full name, Email, Password (`>= 12` chars), `"Create account"` (`registerPatient` -> Mailpit confirmation email), links to `/login` & `/join` |
| `/auth/signout` | Signed-in user | `POST` sign-out handler clearing session cookies |
| `/unavailable` | Any user | Clean outage/maintenance fallback screen |
| `/join` | Doctors, Dentists, Orgs | Hub cards linking to `/join/doctor`, `/join/dentist`, `/join/organization` |
| `/join/doctor` | Solo Doctor | Name, Email, Password, PMDC registration number, Specialty, City, Phone -> `joinAsPractitioner` |
| `/join/dentist` | Solo Dentist | Name, Email, Password, PMDC dental license, Specialty, City, Phone -> `joinAsPractitioner` |
| `/join/organization` | Hospital/Clinic Founder | Entry to organization registration flow -> `/onboarding/register-organization` |
| `/onboarding/register-organization` | Authenticated Applicant | Org legal name, Legal registration no (SECP/PHC/PMDC/NTN), Facility name, Facility type (`clinic`/`dental`/`hospital`/`lab`/`pharmacy`), City, Booking mode (`token`/`appointments`/`both`), Verification docs -> `submitOrganizationApplication` |
| `/practice/setup` & `/practice/setup/[step]` | Onboarding Doctor/Dentist | Multi-step wizard: `practice` (`savePractice`: address, city, province, map lat/lng), `fee_and_modes` (`saveFeeAndModes`: PKR fee, show/hide fee reason, in-person/video modes), `services` (`saveServices`), `hours` (`saveHours` -> `api_upsert_availability_template`), `profile` (`saveProfile`: title, display name, gender, bio, languages, qualifications), `credentials` (`POST /practice/setup/upload` + `submitVerification`), `publish` (`submitForPublication`) |
| `/practice/setup/status` | Onboarding Doctor/Dentist | Verification status tracker (pending / approved / rejected with `decisionReasonText` & resubmit link) |
| `/find-care` & `/find-care/[specialty]` | Public / Patient | Search query, specialty filter, city/mode filters (`SearchView`), clickable cards to `/doctors/[slug]`, `/dentists/[slug]`, `/clinics/[slug]`, `/hospitals/[slug]` |
| `/find-care/labs` & `/labs/[slug]` | Public / Patient | Diagnostic lab test search, home-collection filter, lab profile & test pricing, link to `/patient/lab-tests/book` |
| `/doctors/[slug]` & `/dentists/[slug]` | Public / Patient | Verified PMDC badge, bio, qualifications, languages, fee, clinic locations, weekly hours, `"Book appointment"` -> `/patient/book/[practitionerSlug]` |
| `/clinics/[slug]` & `/hospitals/[slug]` | Public / Patient | Facility public profile, services, clinicians roster, address/map, booking CTAs |

### 3.2 Patient Portal Surfaces (25 Pages + 52 Server Actions)
| Route | Exact Interactive Forms, Links, Buttons & Server Actions |
|---|---|
| `/patient/welcome` & `/patient/welcome/[step]` | **All 6 Onboarding Branches:** `answerEntryQuestion` ("Been to a Wumi clinic before?"), `findClinicRecord` (CNIC/phone lookup), `markRecordNotMe` ("That is not my record"), `claimWithClinicCode` (8-char desk claim code), `requestClaimOtp` + `claimWithOtp`, `requestInPersonClaim` (queues desk verification), `chooseOnboardingPath` + `saveMinimumIdentity` (brand-new profile), `finishLater` ("Not now, take me to my home page") |
| `/patient` | Health overview KPIs, health analytics charts (`7D/14D/30D/90D`), upcoming visit summary, quick actions to Health Card & Record Sharing |
| `/patient/health-history`, `/[section]`, `/review` | Multi-section intake wizard (conditions, allergies, medications, surgeries, immunizations, family history, social/reproductive history): `searchIntakeCodes` (ICD/SNOMED/RxNorm search), `saveIntakeSection`, `skipIntakeSection`, `submitIntake` (with `share_with_future_providers` toggle) |
| `/patient/card` | High-contrast QR Digital Health Card (`WMH-...`), `<PrintButton />` wallet card print, `"Rotate / Regenerate QR card token"` (`regenerateCardToken` — invalidates lost/stolen card QR!) |
| `/patient/records` | Longitudinal clinical timeline (encounters, diagnoses, vitals, procedures, medical certificates, export button -> `GET /api/patients/me/export`) |
| `/patient/reports` | Released lab & diagnostic reports list with Normal/Out-of-range/Critical badges + `"Open attachment"` (`openReportAttachment`) |
| `/patient/medications` | Active & historical prescriptions + Self-asserted medications/allergies/conditions (`addAssertedFact`, `updateAssertedFact`, `deleteAssertedFact`) + Refill workflow (`requestPrescriptionRefillAction`, `cancelPrescriptionRefillAction`) + Daily adherence logger (`logMedicationAdherenceAction`) |
| `/patient/symptom-check` | Step 1 Red-flag warning signs checklist (11 emergency signs + `"None of these are happening"`) -> `evaluateSymptomCheck` (red flag = immediate emergency call screen; none = redirects to `/patient/find-care?s=<session>`) |
| `/patient/find-care` | Guided symptom questions (`startNavigation`, `submitDetails`), specialty pathway suggestion, `"Share symptom summary with appointment"` (`shareSummary`), provider cards |
| `/patient/appointments` | **Upcoming visits** card (`Change appointment time` -> `/move/[id]`, `Cancel appointment` -> `cancelMyAppointment`) + **Book an appointment** card (`Booking for` self/dependent selector, `Clinician`, `Clinic / Hospital`, `Preferred date`, `"Find slots"` -> `fetchAvailableSlotsAction` showing clickable `available` + locked `BOOKED` chips, `Reason for visit`, `"Confirm appointment"` -> `bookMyAppointment`) + **Past & cancelled visits** `<details>` + **Specialist Referrals** (`PatientReferralsCard`) |
| `/patient/appointments/move/[appointmentId]` | Reschedule flow: pick new date/slot -> `"Confirm new time"` (`bookMyAppointment` in move mode -> `api_reschedule_patient_appointment`) |
| `/patient/book/[practitionerSlug]` | Direct booking page reached from public `/doctors/[slug]` or `/dentists/[slug]` |
| `/patient/appointments/self-service/[facility]/[task]` | Dental online self-service booking, rescheduling (`commitOnlineDentalSlot` `book` / `move`), and cancellation (`cancelOnlineDentalVisit`) |
| `/patient/appointments/whatsapp` | Opt-in / lead-time preferences for WhatsApp appointment reminders (`setDentalWhatsAppPreference`) |
| `/patient/lab-tests`, `/book`, `/[bookingId]` | Lab bookings list, book clinic-visit or home-collection lab test (`bookLabVisit`), view booking status & cancel (`cancelLabBooking`) |
| `/patient/dental` | Staged dental treatment plans, cost estimates (`acknowledgeDentalEstimate`), approve/decline stage (`decideDentalStage`), dental recalls |
| `/patient/messages` | Care team messaging threads by facility (`sendPatientCareMessage`, `markPatientMessagesRead`) |
| `/patient/family` | Create child/dependent record (`createDependent`), grant caregiver proxy access (`grantFamilyProxy`), revoke proxy (`revokeFamilyProxy`), toggle **Adolescent Confidentiality Lock** (`setAdolescentConfidentiality`) |
| `/patient/feedback` | Select facility, 1–5 rating, language (`en`/`ur`/`ar`), `"Request assisted support follow-up"` checkbox, encrypted feedback note -> `submitPatientFeedback` |
| `/patient/billing` | Invoices grouped into `Balance due`, `Paid`, `Voided`; click invoice `?invoice=<id>` for line items & `<PrintButton />` receipt |
| `/patient/consents` | Global sharing posture (`setSharingPosture` with step-up password), pending clinic consent requests (`approveConsentRequest`, `declineConsentRequest`), grant new facility/clinician consent (`grantScopedConsent`), modify scope/expiry (`updateConsentScope`), **Atomic Revoke Single** (`revokeSingleConsent` -> `api_revoke_consent_atomic`), **Revoke All** (`revokeAllConsents`), and **Privacy Vault** (`managePatientVault`: set 6-digit PIN, unlock, add/remove sensitive records, lock) |
| `/patient/access-history` | Immutable audit feed of every clinician/facility read + prominent **Emergency Break-Glass Alert Banner** whenever emergency override was used |
| `/patient/profile` | Identity & demographics form (`savePatientIdentity`), Emergency contact form (`updateEmergencyContact`), and `?section=medical` **Medical Profile** read-back of health-history answers with Edit links |
| `/patient/security` | Enroll/manage TOTP 2FA, change password (`changeAccountPassword`), email/phone contact change (`requestContactChange`, `confirmAccountPhone`), active sessions list (`revokeAccountSession`, `revokeOtherAccountSessions`) |

### 3.3 Clinic & Hospital OS Surfaces (67 `(shell)` + Print Pages & ~155 Server Actions)

#### A. Workspace, Analytics, Account & Shell Chrome
- **Global Shell Chrome:** Facility switcher (`switchFacility`), `Cmd+K` / Search destination launcher, Notification bell (`acknowledgeNotificationAction`, `acknowledgeReportAlerts`), 4-theme switcher (`Lagoon Ink`, `Clinic Paper`, `Sky Clinical`, `Teal · Navy · Gold`), `"Sign out"`.
- `/` (Role-adaptive home workspace) & `/dashboard` (Interactive SVG role analytics with `7D / 14D / 30D / 90D` range selector & tooltips).
- `/staff/profile` (Staff password change, email/phone contact management, TOTP status), `/sessions` (`revokeSession`, `revokeOtherSessions`), `/outbox` (Sync outbox monitor), `/verify` (Public/staff medical certificate verification code lookup).

#### B. Front Desk, Scheduling & Waiting Room
- `/reception`: CNIC / Health Card QR lookup (`lookupReceptionPatient`), identity verification trigger (`verifyIdentity`).
- `/reception/register`: Walk-in registration form (`submitPatientRegistration` with `api_find_possible_patient_duplicates` warning + printable 8-char claim code).
- `/reception/intake` & `/reception/intake/[patientId]`: Assisted desk intake workflow.
- `/reception/claims`: Verify patient ID in person & link online account (`completeInPersonClaim`).
- `/schedule`: Patient CNIC/card lookup (`lookupSchedulePatient`), date & practitioner selector, live slot grid showing clickable open `<details><summary>` slots alongside locked amber **`BOOKED`** cards, `"Book appointment"` (`bookAppointment`), automatic `slot_taken` conflict recovery (`Alternative times` panel), header links to **Clinic hours** (`/schedule/availability`), **Dental schedule** (`/schedule/dental`), and **View waiting room** (`/queue`).
- `/schedule/availability`: Select clinician (`Load hours`), choose slot duration (`10/15/20/30/45/60` mins), toggle weekday `Open` checkboxes + `From`/`To` times -> `"Save booking hours"` (`saveClinicAvailability`).
- `/queue`: Today/Tomorrow/Date filter (`View`), summary KPIs (`Waiting room`, `Expected`, `Completed`, `Appointments`), row actions: `"Verify and check in"` (`arriveAppointment` with two-identifier confirmation), `"Mark as no-show"` (`markNoShow`), `"Cancel appointment"` (`cancelAppointment`), `"Rooming vitals"` (`/queue/rooming/[appointmentId]`), `"Open consultation"` (`openArrivedConsultation`), `"Open billing"` (`billAppointment`).
- `/queue/rooming/[appointmentId]`: Nurse rooming vitals entry (BP systolic/diastolic, HR, Temp, SpO2, Respiratory rate, Weight, Height, Pain score, measurement timestamp confirmation -> `recordRoomingVitals`).

#### C. Clinician Desk, Patient Chart, Visits & Rehabilitation
- `/worklist`: Visits to finish (`Continue visit`), Open diagnostic/lab orders (`Open chart`, `"Cancel order"` -> `cancelOrder`), Incoming & outgoing referrals (`updateReferralStatus`, `reviewReferralResponse`).
- `/worklist/results`: Critical & abnormal result inbox (`acknowledgeResult`, `recordResultFollowUp`).
- `/patients/[id]` (**The Master Clinical Chart**):
  - **Consent & Access Gate:** If no active consent, prompts `"Request consent"` (`requestPatientConsent`) or audited `"Emergency Break-Glass"` (`triggerBreakGlass` with reason `>= 10` chars + step-up proof).
  - **Patient-Reported History & Shared Symptom Summaries (`PatientReportedHistoryPanel`):** Reconcile patient intake items via `"Confirm"`, `"Correct"` (edits `display` + `Confirm corrected`), or `"Not relevant"` (`reconcileReportedFact`).
  - **Consultation Editor (`ConsultationEditor` + `ClinicalAutocompleteInput` `A06`):** Vocabulary specialty pack switcher (`General practice`, `Pediatrics`, `Dental`, `OB/GYN`, `Internal medicine`), ARIA combobox autocomplete on `chiefComplaint` (`#encounter-reason`), `examFindings`, `advice`, `returnPrecautions`, `followUp` preserving denied/laterality qualifiers + Undo completion, structured SOAP fields, `"Save draft"` (`saveEncounter` with CAS `encounter_conflict` protection), `"Sign and finalize"` (`finalizeEncounter`).
  - **Vitals, Diagnoses & Immunizations:** `recordVitals`, `addDiagnosis` (ICD-10/SNOMED search), `recordImmunization`.
  - **Orders & e-Prescribing:** Lab/imaging panel & test ordering (`createOrder` with `routine`/`urgent`/`stat` priority), e-Rx prescribing (`prescribe` with `searchMarketMedications`, dose, unit, frequency, duration, quantity, refills, allergy/DDI safety warnings), refill request review (`reviewPrescriptionRefill`).
  - **Referrals, Care Plans, Messaging & Certificates:** Specialist referral creation (`createClinicalReferral`), chronic care plans (`createCarePlan`, `updateCarePlan`), care team chat (`sendCareMessage`), medical certificate issuance & revocation (`issueMedicalCertificate`, `revokeMedicalCertificate`), duplicate merge (`mergeDuplicate`), FHIR/JSON export (`GET /api/patients/[id]/export`).
- `/visits/[id]`: Read-only signed encounter summary + `"Add addendum"` (`addAddendum`), links to `/visits/[id]/dental` and `/visits/[id]/rehabilitation`.
- `/visits/[id]/rehabilitation`: Select rehab discipline template (PT/OT/Speech), create/update plan (`createRehabilitationPlan`, `updateRehabilitationPlan`), consume authorized visit entitlement (`consumeRehabEntitlement`), record clinical plateau & return referral (`recordRehabPlateauAndReferral`).

#### D. Dental Wing (9 Pages + 22 Actions)
- `/schedule/dental`: Patient lookup (`selectDentalPatient`, `clearDentalPatient`), configure operatories/chairs & assistants (`addDentalResource`, `setDentalResourceHours`), joint chair+dentist+assistant availability check & booking (`bookDentalSlot`), waitlist (`addDentalWaitlist`, `dismissDentalWaitlist`), dental recalls (`closeDentalRecall`).
- `/schedule/dental/lab`: Prosthodontic/crown lab case tracking (`createDentalLabCase`, `updateDentalLabCase` — dispatch, mark received, request remake, revise due time) & fitting chair reassignment (`reassignDentalChair`).
- `/schedule/dental/followups`: Recall & post-op callback queue (`completeDentalFollowup`).
- `/visits/[id]/dental`: Staged dental visit execution (`saveDentalStage`, `completeDentalStage`, `closeDentalRecall`) + interactive **Odontogram / Tooth Chart** (`recordDentalChartEntry`).
- `/visits/[id]/dental/imaging`: Link X-ray/CBCT/intraoral imaging (`linkImagingReference`) & void erroneous reference (`voidImagingReference`).
- `/visits/[id]/dental/plan`: Multi-stage treatment plan builder (`createDentalPlan`, `linkDentalPlanStage`, `addStageLabCase`, `acceptStageLabCase`).
- `/visits/[id]/dental/scribe`: Reviewed dental note generator (`POST /visits/[id]/dental/scribe/generate` — consent-gated, draft-only).
- `/billing/dental`, `/billing/dental/daily`, `/billing/dental/stock`: Stage invoicing (`billDentalStage`), daily cash drawer & expense reconciliation, and dental consumable lots/usage/POs (`changeDentalStock`).

#### E. Diagnostic Laboratory (6 Pages + 13 Actions)
- `/lab`: Orders to claim (`acceptOrder`), In-progress claimed orders, Report history, navigation to Analyzer Policy & Specimens/Amendments.
- `/lab/[orderId]`: Quantitative & coded analyte result entry (`saveResults` with `PROVISIONAL` badge, server-authoritative reference ranges, unit mismatch refusal, abnormal/critical flags), `"Hold order"` (`holdLabOrder`), `"Reject order"` (`rejectLabOrder`), `"Open attachment"` (`openLabAttachment`), and `aal2` password step-up **"Sign and release"** (`releaseReport`).
- `/lab/amendments`: Barcode specimen accessioning, coded specimen rejection, recollection replacement (`replaces`), post-release formal report amendment with step-up password, and legacy report attestation (`changeLabRecord`).
- `/lab/catalog`: Analyzer & reference-interval policy proposals and `lab_admin` step-up approvals (`changeLabPolicy`).
- `/lab/menu`: Public/facility lab test offerings & pricing (`saveLabOffering`) and home-collection service areas (`saveHomeCollectionAreas`).
- `/lab/bookings`: Patient online/home-collection lab bookings (`decideLabBooking`: `confirm` / `decline` / `no_show`, `startAccessionFromBooking`).

#### F. Pharmacy Dispensary (3 Pages + 7 Actions)
- `/pharmacy`: Drug-masked unclaimed prescription queue (`acceptPrescription`), refill request queue (`reviewPrescriptionRefill`), automated DDI & allergy safety engine:
  - **Contraindicated combination** (e.g., Simvastatin + Clarithromycin): red hard-stop card (`Dispensing blocked`) -> pharmacist uses `"Hold"` or `"Decline prescription"` (`declinePrescription` with reason `>= 10` chars).
  - **Major interactions**: per-finding coded clinical reason selector + `aal2` password step-up `"Dispense"` (`dispensePrescription`).
  - **Operational Hold**: `"Hold for stock or another operational issue"` / `"Resume pharmacy review"` (`manageOperationalHold`).
- `/pharmacy/inventory`: Stock lots, expiry/recall quarantine, stock adjustments, partial fills, returns, and authorized generic substitutions (`changePharmacyInventory`).
- `/pharmacy/reconciliation`: Prescription ownership handoff (`assignPrescriptionOwner`) and end-of-shift stock/controlled-substance reconciliation.

#### G. Billing, Wumi Rails, Inpatient/ED/MAR/Handover & Admin Operations
- `/billing` & `/billing/[id]`: Status filters (`All`, `Draft`, `Issued`, `Partially paid`, `Paid`, `Void`), CSV export, statement print, add line items (`addInvoiceLine`), issue draft (`issueInvoice`), record partial or full payment (`recordPayment` -> accrues 2.5% to `rails_entries`), void invoice (`voidInvoice`).
- `/billing/[id]/receipt`: Nav-free high-contrast Clinic Paper printable receipt (`<PrintButton />`).
- `/rails`: Wumi Rails fee ledger, payout/settlement batches.
- `/operations/inpatient`: Hospital bed configuration (`setBed`) & stay transitions (`applyTransition`: admit, transfer bed, discharge gated on med reconciliation).
- `/operations/inpatient/ed`: Emergency Department triage board (`triage`, `escalation`, `reconcile`, `disposition`).
- `/operations/inpatient/mar`: Inpatient Medication Administration Record (`scheduleDose`, `recordDose`, `cancelDose`, `reconcileMedications` for discharge).
- `/operations/inpatient/handover`: Nursing/clinician shift handover board (`sendHandover`, `acknowledgeHandover` — both accept & dispute!).
- `/operations`: **Facility Write Freeze** (`setFreeze`: `"Stop all writes"` & unfreeze), operational incidents (`logIncident`, `acknowledgeIncident`, `resolveIncident`), and **Break-Glass Emergency Reviews** (`reviewBreakGlass`: `justified` / `needs_follow_up` / `unjustified`).
- `/operations/branding`: Facility logo & header branding (`saveFacilityBranding`, served via `/api/facility-logo`).
- `/operations/communications` & `/voice`: WhatsApp/SMS/Voice human handoff queue (`resolveHandoff`, `createFollowUp`, `completeFollowUp`, `refreshVoiceMonitor`, `routeVoiceCallback`).
- `/operations/quality`: Facility quality indicators & patient experience summary (enforcing `< 5` small-cohort suppression) + quality incident tracker (`upsertQualityIncident`).
- `/operations/security-report`: Security event audit log (password changes, email changes, MFA enrollments, session revocations).
- `/operations/automations`: Background worker health monitor + dry-run and confirmed sweep controls (`runAutomationSweep`).
- `/staff` & `/staff/[userId]`: Create single-use/email-bound staff invite (`createStaffInvite`), accept invite code (`acceptStaffInvite`), approve pending staff (`approveStaffMember`, `approveStaffDetail`), per-user permission overrides (`setStaffOverride` `grant`/`deny`, `clearStaffOverride`), role change (`changeStaffRole`), revoke membership (`endStaffAccess`).
- `/settings/public-profile`: Edit facility public directory listing (`saveFacilityProfile`) & submit for moderation (`submitFacilityProfile`).
- `/merge`: Human-reviewed duplicate patient pointer merge (`mergeRecords`).

#### H. Super Admin Platform Console (6 Pages + 7 Actions)
- `/platform`: Organization verification queue (`reviewOrganizationApplication` — approve & reject with reason).
- `/platform/practitioner-verifications` & `/[id]`: Solo/facility doctor & dentist PMDC credential verification (`reviewPractitioner` — verify specialties, approve, or reject with reason).
- `/platform/directory-moderation`: Public clinic/hospital/practitioner listing moderation (`decideListing`).
- `/platform/catalog-import`: Medication & lab policy CSV/JSON snapshot validator (`dryRunCatalogSnapshot`), publisher (`publishCatalogSnapshot`), and emergency withdrawal (`withdrawCatalogRelease`).
- `/platform/feature-flags`: Global & per-facility feature flag toggles (`setFeatureFlag`).

---

## PART 4 — MULTI-AGENT PERSONA ARCHITECTURE ("THE MATRIX" CAST)

Whoever orchestrates this simulation MUST instantiate **separate role-specific agents**, each controlling its own **isolated Chrome browser profile/context**, imbued with a realistic hospital personality, domain vocabulary, and behavioral mandate:

### 4.1 The 11 Hospital & Platform Staff Agents
1. **`AGENT-SA` — Tariq Mahmood (Super Admin · Platform Compliance Director):**
   - *Personality:* Strict, bureaucratic, zero-trust regulator. Rejects applications that have missing or vague fields on the first try to verify rejection banners and resubmission flows before approving clean applications.
   - *Chrome Profile:* `chrome-super-admin` (`1440×900`).
2. **`AGENT-HA` — Dr. Kamran Siddiqui (Hospital Admin · Medical Superintendent of Al-Shifa Pilot Hospital):**
   - *Personality:* Operations hawk. Registers the hospital organization from scratch, configures 6 inpatient beds across General Ward & ICU, runs an unannounced 5-minute **Facility Write-Freeze drill** mid-shift to make sure reads stay up while writes fail closed cleanly, audits every Break-Glass event, and checks `/operations/quality` and `/operations/automations`.
   - *Chrome Profile:* `chrome-hospital-admin` (`1440×900`).
3. **`AGENT-CA` — Nadia Malik (Clinic Admin · Outpatient & Billing Manager):**
   - *Personality:* Detail-obsessed finance and HR manager. Invites every staff member via `/staff`, tests a `deny` permission override on a nurse and clears it, tests partial payments + full payments + voiding a mistaken invoice on `/billing`, verifies 2.5% Wumi Rails accrual on `/rails`, merges a duplicate walk-in record on `/merge`, uploads branding on `/operations/branding`, and publishes the clinic's public profile.
   - *Chrome Profile:* `chrome-clinic-admin` (`1440×900`).
4. **`AGENT-REC` — Bilal Hussain (Front-Desk Receptionist · OPD Main Desk):**
   - *Personality:* Fast-typing front-desk coordinator juggling walk-ins, phone calls, and impatient patients. Registers walk-ins, catches CNIC duplicate warnings, completes in-person record claims (`/reception/claims`), sets and edits doctors' weekly clinic hours (`/schedule/availability`), books appointments, handles `slot_taken` collisions, processes cancellations/no-shows/arrivals on `/queue`, and checks mobile/tablet responsiveness (`1280×800` & `375×812`).
   - *Chrome Profile:* `chrome-receptionist` (`1280×800` + `375×812`).
5. **`AGENT-NURSE` — Sister Saima Bibi (OPD Rooming, ED Triage & Inpatient Ward Nurse):**
   - *Personality:* Methodical clinical nurse. Never skips two-identifier check-in, tests invalid BP (systolic without diastolic) before saving clean rooming vitals on `/queue/rooming/[id]`, triages acute arrivals in `/operations/inpatient/ed`, administers/holds/cancels MAR doses on `/operations/inpatient/mar`, and disputes one incomplete shift handover before acknowledging the corrected handover on `/operations/inpatient/handover`.
   - *Chrome Profile:* `chrome-nurse` (`1440×900` + `375×812`).
6. **`AGENT-DOC` — Dr. Ayesha Khan (Senior Consultant Physician · Internal Medicine & GP):**
   - *Personality:* High-throughput clinician seeing 35+ patients/day. Onboards a solo evening clinic via `/join/doctor` AND works hospital shifts. Tests `A06` autocomplete with denied/laterality qualifiers (`"denies chest pain"`, `"left lower lobe crepitations"`), opens two Chrome tabs on the same encounter to trigger `encounter_conflict` protection, reconciles patient-reported history (Confirm, Correct, Not Relevant), orders STAT and routine labs, cancels a mistaken lab order on `/worklist`, prescribes complex regimens, replies to patient messages, issues & revokes medical certificates, reviews referrals, signs notes, writes post-sign addenda on `/visits/[id]`, and invokes emergency Break-Glass when a critically ill patient's record is fenced.
   - *Chrome Profile:* `chrome-doctor` (`1440×900` & `1280×800`).
7. **`AGENT-REHAB` — Zainab Farooq (Physiotherapist · Allied Care & Rehab):**
   - *Personality:* Outcome-driven rehab specialist. Creates PT plans on `/visits/[id]/rehabilitation`, consumes session entitlements visit-by-visit, and logs clinical plateau with a formal return referral to `AGENT-DOC`.
   - *Chrome Profile:* `chrome-rehab` (`1280×800`).
8. **`AGENT-DENT` + `AGENT-DENT-REC` + `AGENT-DENT-ADM` (The 3-Person Dental Wing Pod):**
   - *Personalities:* Dr. Omar Qureshi (Prosthodontist/Dentist), Hira (Dental Receptionist), Salman (Dental Manager). Together they test joint chair+dentist+assistant scheduling, waitlist add/dismiss, odontogram tooth charting, X-ray link/void, multi-stage treatment plans, patient estimate acknowledgement, AI dental scribe draft generation, dental lab dispatch/remake/due-time revision + chair reassignment, recalls, stage billing, daily cash reconciliation, and dental stock lot usage.
   - *Chrome Profiles:* `chrome-dentist`, `chrome-dental-rec`, `chrome-dental-admin`.
9. **`AGENT-LAB-ADM` + `AGENT-LAB-TECH` (Hospital Diagnostic Lab Pod):**
   - *Personalities:* Dr. Faisal (Pathologist / Lab Admin) & Usman (Senior Lab Technologist). Publish lab test menu & home-collection zones (`/lab/menu`), propose & step-up approve analyzer reference ranges (`/lab/catalog`), confirm/decline/no-show patient lab bookings (`/lab/bookings`), accession specimen barcodes, reject a hemolyzed blood sample and link its recollection (`replaces`), test unit-mismatch refusals, save `PROVISIONAL` drafts, trigger critical-potassium alerts, step-up **Sign & release**, and execute a post-release **formal report amendment** on `/lab/amendments`.
   - *Chrome Profiles:* `chrome-lab-admin`, `chrome-lab-tech`.
10. **`AGENT-PHARM` — Amna Siddiqui (Chief Hospital Pharmacist):**
    - *Personality:* Safety-first clinical pharmacist who refuses unsafe prescriptions. Claims masked scripts on `/pharmacy`, hits the Simvastatin + Clarithromycin **Contraindicated** hard-stop and formally declines it, resolves **Major** DDI alerts with per-finding coded clinical reasons + `aal2` password step-up dispense, places an out-of-stock script on **Operational Hold** and resumes it after receiving a new inventory lot on `/pharmacy/inventory`, processes a refill request, and completes shift reconciliation on `/pharmacy/reconciliation`.
    - *Chrome Profile:* `chrome-pharmacist`.

### 4.2 The 8 Realistic Patient Agents (Operating Desktop & `375×812` Mobile Chrome Profiles)
1. **`PAT-01` (Zara, 29 — Digital-Native First-Timer on Mobile `375×812`):** Full online signup -> Mailpit confirm -> new profile -> complete health history -> symptom check (red-flag test + routine finder + share summary) -> self-book -> reschedule -> cancel -> rebook -> lab self-book -> care team message -> pay/view bill -> 5-star feedback -> 2FA enrollment -> JSON record export.
2. **`PAT-02` (Haji Abdul Rehman, 67 — Walk-In CNIC Patient Claiming Online Later):** Registered at reception desk -> paper claim code -> OPD + STAT Lab + Pharmacy + Cash Invoice -> later signs up online -> tests `"That's not me"` on wrong lookup, then claims record via 8-char claim code -> verifies entire hospital history appears in `/patient/records`, `/patient/reports`, `/patient/medications`, `/patient/billing`.
3. **`PAT-03` (Mariam, 38 — Mother Managing Two Dependents: 6yo Child & 16yo Adolescent):** Creates child dependent & proxy on `/patient/family`, books pediatric & dental visits using `Booking for` selector, while 16yo enables **Adolescent Confidentiality Lock** -> verifies parent proxy respects confidentiality boundary.
4. **`PAT-04` (hamza, 34 — Privacy Hawk Testing Vault, Consent Scopes & Atomic Revocation):** Configures 6-digit Vault PIN, locks sensitive encounter/report in Vault, rotates QR health card token (`regenerateCardToken`), declines one clinic consent request, approves another with 7-day expiry, then triggers **Atomic Consent Revocation** mid-treatment -> verifies Doctor is fenced out and Break-Glass alert banner appears on `/patient/access-history`.
5. **`PAT-05` (adeel, 52 — Acute Chest Pain ED -> Inpatient Ward -> MAR -> Discharge Patient):** Brought into ED triage -> escalated -> admitted to Ward Bed 3 -> receives 3 MAR medication slots (1 administered, 1 held, 1 cancelled) across nursing shift handover -> tests premature discharge block -> discharged cleanly after med reconciliation.
6. **`PAT-06` (Sana, 41 — Multi-Stage Dental Crown + Prosthodontic Lab Patient):** Books online dental slot -> declines stage 2 optional veneer, approves stage 1 crown & acknowledges estimate on `/patient/dental` -> lab case delayed & fitting chair reassigned -> stage completed & billed -> WhatsApp reminder preference toggled.
7. **`PAT-07` (Tariq, 58 — Chronic Diabetes/CKD Polypharmacy + Specialist Referral + Rehab Patient):** Triggers pharmacy contraindication decline + replacement Rx dispense, logs daily medication adherence, requests & cancels a refill, receives chronic care plan + physiotherapy referral + 4 rehab sessions -> plateau & return referral.
8. **`PAT-08` (Imran, 24 — Chaotic Edge-Case & Adversarial User on `375×812` Mobile):** Races `PAT-01` for the exact same 09:00 slot (`slot_taken` test), double-clicks submit buttons, hits browser Back mid-form, uses `/login/forgot-password` -> Mailpit reset -> `/login/reset-password`, switches all 4 themes (`Lagoon Ink`, `Clinic Paper`, `Sky Clinical`, `Teal · Navy · Gold`), and probes unauthorized staff URLs (`/dashboard`, `/billing`, `/platform`) to confirm fail-closed redirects.

---

## PART 5 — MASTER STEP-BY-STEP LIVE-CHROME HOSPITAL SIMULATION ("THE MATRIX" RUNBOOK)

Execute Phases **M0 through M12** in order. **Every numbered checkpoint below requires real Chrome interaction + PNG screenshot + visual analysis of that PNG.**

### PHASE M0 — Birth of the Hospital & Platform Governance (`AGENT-HA`, `AGENT-CA`, `AGENT-SA`)
1. `AGENT-HA` signs up on `/register`, confirms email in Mailpit, navigates to `/onboarding/register-organization`, and submits *"Al-Shifa Pilot General Hospital"* with an intentionally incomplete license note. **[Screenshot -> Inspect]**
2. `AGENT-SA` opens `/platform`, reviews the pending organization application, and **Rejects** it with a clear compliance reason. **[Screenshot -> Inspect]**
3. `AGENT-HA` views the rejection reason, resubmits the complete application (Hospital + OPD + Lab + Pharmacy + Dental facilities), and `AGENT-SA` **Approves** it on `/platform`. **[Screenshot -> Inspect]**
4. `AGENT-SA` visits `/platform/feature-flags` (toggles & verifies flags) and `/platform/catalog-import` (runs `dryRunCatalogSnapshot` on a malformed CSV to confirm clean error reporting, then `publishCatalogSnapshot` on a valid catalog, and tests `withdrawCatalogRelease` on a superseded test release). **[Screenshots -> Inspect]**
5. `AGENT-HA` / `AGENT-CA` logs in (enrolling TOTP MFA -> `/login/mfa`), configures hospital logo & colors on `/operations/branding`, edits `/settings/public-profile`, and submits for directory publication; `AGENT-SA` approves it on `/platform/directory-moderation` -> visually verify live public `/hospitals/[slug]` & `/clinics/[slug]` pages! **[Screenshots -> Inspect]**

### PHASE M1 — Hiring the Entire Hospital Staff & RBAC Stress (`AGENT-CA`, `AGENT-SA`, All Staff Agents)
1. `AGENT-DOC` signs up via `/join/doctor` and `AGENT-DENT` signs up via `/join/dentist` -> confirm emails in Mailpit -> complete all 7 steps of `/practice/setup/[step]` (practice address/map pin, PKR fee & modes, services, weekly hours, bio/qualifications, credential upload, submit for verification). **[Screenshots of every step -> Inspect]**
2. `AGENT-SA` opens `/platform/practitioner-verifications/[id]`, rejects one unverified specialty claim (`decisionReasonText` verified on `/practice/setup/status`), then approves the resubmitted PMDC verifications -> visually verify `/doctors/[slug]` and `/dentists/[slug]` live on `/find-care`! **[Screenshots -> Inspect]**
3. `AGENT-CA` opens `/staff`, creates role-specific email invites (`createStaffInvite`) for `AGENT-REC`, `AGENT-NURSE`, `AGENT-REHAB`, `AGENT-LAB-ADM`, `AGENT-LAB-TECH`, `AGENT-PHARM`, `AGENT-DENT-REC`, `AGENT-DENT-ADM`, plus a temporary float nurse. **[Screenshot -> Inspect]**
4. Each staff agent accepts their invite (`acceptStaffInvite`), enrolls TOTP MFA, and verifies their tailored workspace on `/` and `/dashboard` (`7D/14D/30D/90D` analytics charts). **[Screenshots of all 10 staff dashboards -> Inspect]**
5. `AGENT-CA` opens `/staff/[userId]` on the temporary float nurse: tests `setStaffOverride` (`grant`, then `deny` — confirming **deny always wins**), `clearStaffOverride`, `changeStaffRole`, and `endStaffAccess` (confirming terminated user is immediately locked out on their Chrome session!). **[Screenshots -> Inspect]**

### PHASE M2 — Hospital Readiness Configuration (`AGENT-REC`, `AGENT-DENT`, `AGENT-LAB-ADM`, `AGENT-HA`)
1. `AGENT-REC` opens `/schedule/availability`, configures weekly booking hours & 20-minute slots for `AGENT-DOC` across Monday–Saturday, saves (`?ok=saved`), and checks both `1440×900` desktop and `375×812` mobile screenshots. **[Screenshots -> Inspect]**
2. `AGENT-DENT-ADM` opens `/schedule/dental`, adds Operatory Chairs 1–3 and Dental Assistants (`addDentalResource`, `setDentalResourceHours`), and stocks initial dental consumables/lots on `/billing/dental/stock`. **[Screenshots -> Inspect]**
3. `AGENT-LAB-ADM` opens `/lab/menu` (publishes CBC, CMP, HbA1c, Lipid Panel offerings + Islamabad F-8/G-9 home-collection areas) and `/lab/catalog` (proposes & step-up approves analyzer reference intervals). **[Screenshots -> Inspect]**
4. `AGENT-PHARM` opens `/pharmacy/inventory` and receives initial stock lots (Amoxicillin, Atorvastatin, Simvastatin, Clarithromycin, Metformin, Paracetamol). **[Screenshot -> Inspect]**
5. `AGENT-HA` opens `/operations/inpatient` and configures General Ward Beds 1–4 and ICU Beds 1–2 (`setBed`). **[Screenshot -> Inspect]**

### PHASE M3 — Patient Onboarding Matrix: All 6 Entry & Claim Paths (`PAT-01`–`PAT-08`, `AGENT-REC`)
1. **Path A (Brand-New Online Patient):** `PAT-01` registers on `/register` -> clicks Mailpit link -> `/patient/welcome` -> chooses new profile (`saveMinimumIdentity`) -> completes every section of `/patient/health-history` (searching codes via `searchIntakeCodes`, skipping 1 optional section via `skipIntakeSection`, submitting via `submitIntake`) -> visually verifies `/patient/profile?section=medical` read-back! **[Screenshots -> Inspect]**
2. **Path B (Walk-In Desk Registration + Duplicate Check):** `AGENT-REC` registers `PAT-02` on `/reception/register` with CNIC -> re-enters similar details to trigger & screenshot the **Possible Duplicate Warning** -> records the 8-char claim code. **[Screenshots -> Inspect]**
3. **Path C ("That's Not Me" + Paper Claim Code):** `PAT-02` registers online -> `/patient/welcome` -> `"Yes, a clinic registered me"` -> tests `markRecordNotMe`, then claims with the 8-char code (`claimWithClinicCode`). **[Screenshots -> Inspect]**
4. **Path D & E (OTP Claim + In-Person Desk Claim):** Test `requestClaimOtp` / `claimWithOtp` AND `requestInPersonClaim` -> `AGENT-REC` completes verification on `/reception/claims` (`completeInPersonClaim`). **[Screenshots -> Inspect]**
5. **Path F (Finish Later + Card Token Rotation):** `PAT-04` clicks `"Not now, take me to my home page"` (`finishLater`), later completes `/patient/profile` + Emergency Contact (`updateEmergencyContact`), opens `/patient/card`, screenshots QR code, and clicks `"Regenerate QR card token"` (`regenerateCardToken`), verifying `AGENT-REC` scanning the old token fails closed while the new token resolves! **[Screenshots -> Inspect]**

### PHASE M4 — Care Discovery, Symptom Navigator & Every Appointment / Calendar Permutation
1. `PAT-01` opens `/patient/symptom-check`:
   - Ticks `"Chest pain or pressure"` -> clicks Continue -> **visually verify Emergency Guidance stop screen**! **[Screenshot -> Inspect]**
   - Goes back, ticks `"None of these are happening"` -> completes `/patient/find-care` questions -> receives GP recommendation -> clicks `"Share symptom summary"` (`shareSummary`). **[Screenshots -> Inspect]**
2. `PAT-01` books `AGENT-DOC` from `/doctors/[slug]` -> `/patient/book/[practitionerSlug]` AND books a follow-up on `/patient/appointments` (visually verifying `"Find slots"` is completely unclipped inside its card at `1440px`, `1280px`, and `375px`!). **[Screenshots -> Inspect]**
3. **Live Simultaneous Double-Booking Collision:** `PAT-01` and `PAT-08` both load slots for `AGENT-DOC` tomorrow in their separate Chrome windows and click the exact same `10:00–10:20` slot -> first gets green `"The appointment was booked."`, second gets `slot_taken` warning banner + **Alternative times** chips and books `10:20–10:40`! **[Screenshots of BOTH Chrome windows -> Inspect]**
4. **Live Calendar Sync Check:** Refresh `/patient/appointments` (`PAT-01`) AND `/schedule` (`AGENT-REC`) -> visually confirm `10:00–10:20` and `10:20–10:40` both show amber **`BOOKED`** badges and `Upcoming visits` lists the exact appointment! **[Screenshots -> Inspect]**
5. **Reschedule (Move) & Patient Cancellation:**
   - `PAT-01` clicks `"Change appointment time"` (`/patient/appointments/move/[id]`), moves `10:00–10:20` to `11:00–11:20` -> visually verify `10:00–10:20` is clickable/available again and `11:00–11:20` is now **`BOOKED`**! **[Screenshots -> Inspect]**
   - `PAT-08` expands `"Cancel appointment"` and clicks `"Confirm cancellation"` (`cancelMyAppointment`) -> visually verify visit moves to `Past and cancelled visits` and `10:20–10:40` returns to clickable/available! **[Screenshots -> Inspect]**
6. **Desk Booking, Desk Cancellation, No-Show & Two-Identifier Check-In (`AGENT-REC`, `AGENT-NURSE`):**
   - `AGENT-REC` books 3 walk-in slots on `/schedule` -> on `/queue`, marks one **`No-show`** (`markNoShow`), **`Cancels`** one (`cancelAppointment`), and checks in `PAT-01` & `PAT-02` (`arriveAppointment`, testing refusal when two-identifier confirmation is unchecked, then succeeding when confirmed). **[Screenshots -> Inspect]**
   - `AGENT-NURSE` clicks `"Rooming vitals"` (`/queue/rooming/[appointmentId]`), tests validation error on half-entered BP, then saves full vitals (`128/82 mmHg`, `HR 78`, `Temp 37.2°C`, `SpO2 98%`, `72 kg`, `170 cm`). **[Screenshots -> Inspect]**

### PHASE M5 — Outpatient Consultations, `A06` Autocomplete, Conflicts, Orders, Referrals & Certificates (`AGENT-DOC`)
1. `AGENT-DOC` opens `/worklist` -> clicks into `PAT-01`'s chart (`/patients/[id]`):
   - Visually verifies `AGENT-NURSE`'s rooming vitals AND `PAT-01`'s shared symptom summary + self-reported health history!
   - Reconciles 3 reported history items: `Confirm` on allergy, `Correct` (editing description + `Confirm corrected`) on hypertension, `Not relevant` on minor note. **[Screenshots -> Inspect]**
   - Tests **Specialty Clinical Autocomplete (`A06`)** across packs (`General practice`, `Pediatrics`, `Dental`, `OB/GYN`, `Internal medicine`): types `"denies chest pai"` -> accepts suggestion -> visually verifies `"denies chest pain"` (qualifier preserved!); types `"left whee"` -> verifies `"left wheeze"`! **[Screenshots -> Inspect]**
   - **2-Tab Concurrent Edit Conflict (`encounter_conflict`):** Opens the exact same encounter in Tab 2, saves draft in Tab 1, tries saving stale draft in Tab 2 -> visually verifies `encounter_conflict` banner prevents silent overwrite! **[Screenshot -> Inspect]**
   - Adds ICD-10/SNOMED diagnoses (`addDiagnosis`), records an immunization (`recordImmunization`), creates a chronic care plan (`createCarePlan` + `updateCarePlan`), sends a care message (`sendCareMessage` -> `PAT-01` replies on `/patient/messages`!). **[Screenshots -> Inspect]**
   - Orders 2 lab panels (`createOrder`: 1 STAT CMP, 1 duplicate CBC) -> goes to `/worklist` and **Cancels** the duplicate CBC (`cancelOrder`). **[Screenshots -> Inspect]**
   - Prescribes medications (`prescribe`): clean regimen for `PAT-01`, and deliberate Simvastatin + Clarithromycin contraindication + major interaction regimen for `PAT-07`. **[Screenshots -> Inspect]**
   - Creates a specialist referral to Rehab (`createClinicalReferral`) -> tests `updateReferralStatus` & `reviewReferralResponse` on `/worklist`. **[Screenshots -> Inspect]**
   - Issues a 3-day medical certificate (`issueMedicalCertificate`) -> `AGENT-REC` verifies code as **VALID** on `/verify` -> `AGENT-DOC` revokes certificate (`revokeMedicalCertificate`) -> `AGENT-REC` re-checks `/verify` and visually confirms **REVOKED** status! **[Screenshots -> Inspect]**
   - Signs & finalizes encounter (`finalizeEncounter`), then opens `/visits/[id]` and appends a post-sign clinical addendum (`addAddendum`), and exports `/api/patients/[id]/export`. **[Screenshots -> Inspect]**

### PHASE M6 — Allied Care & Rehabilitation (`AGENT-REHAB`, `PAT-07`)
1. `AGENT-REHAB` opens `/visits/[id]/rehabilitation`, creates a Physiotherapy plan (`createRehabilitationPlan`), updates functional goals (`updateRehabilitationPlan`), consumes authorized rehab visit entitlements (`consumeRehabEntitlement`), and records clinical plateau + return referral (`recordRehabPlateauAndReferral`) -> `PAT-07` visually verifies the referral card on `/patient/appointments`! **[Screenshots -> Inspect]**

### PHASE M7 — Diagnostic Lab Closed-Loop, Specimen Rejection & Report Amendments (`AGENT-LAB-TECH`, `AGENT-LAB-ADM`, `PAT-01`)
1. `PAT-01` books an outpatient HbA1c test on `/patient/lab-tests/book`, and a second test which `PAT-01` immediately **Cancels** (`cancelLabBooking`). **[Screenshots -> Inspect]**
2. `AGENT-LAB-TECH` opens `/lab/bookings`, confirms `PAT-01`'s booking (`decideLabBooking`), starts accession (`startAccessionFromBooking`), and tests `decline` / `no_show` on test bookings. **[Screenshots -> Inspect]**
3. On `/lab`, `AGENT-LAB-TECH` claims `PAT-01`'s STAT CMP order (`acceptOrder`), accessions barcode `LAB-2026-0001` on `/lab/amendments`, then **Rejects** specimen `LAB-2026-0001` as hemolyzed and accessions recollection `LAB-2026-0002` with `Replaces = Recollect of LAB-2026-0001`! **[Screenshots -> Inspect]**
4. On `/lab/[orderId]`, `AGENT-LAB-TECH` tests `holdLabOrder`, enters analyte values (testing invalid unit refusal first, then valid values including a **Critical High Potassium 6.4 mmol/L**), saves draft (`PROVISIONAL` badge visible on `AGENT-DOC`'s chart!), and performs `aal2` password step-up **Sign and release** (`releaseReport`). **[Screenshots -> Inspect]**
5. **Cross-Role Check:** `AGENT-DOC` receives critical result alert on `/worklist/results`, acknowledges it (`acknowledgeResult`), and logs follow-up (`recordResultFollowUp`); `PAT-01` sees the final report on `/patient/reports`! **[Screenshots -> Inspect]**
6. `AGENT-LAB-ADM` opens `/lab/amendments` and executes a formal **Post-Release Report Amendment** (with step-up password & reason) -> `AGENT-DOC` and `PAT-01` both refresh and visually confirm the amended value & amendment provenance! **[Screenshots -> Inspect]**

### PHASE M8 — Pharmacy Safety Engine, Holds, Declines, Refills & Reconciliation (`AGENT-PHARM`, `PAT-01`, `PAT-07`)
1. `AGENT-PHARM` opens `/pharmacy` (confirming drug names are masked before claiming!). Claims `PAT-07`'s Simvastatin + Clarithromycin script -> visually verifies the red **`Contraindicated combination · Dispensing blocked`** card -> clicks **Decline prescription** (`declinePrescription` with clinical note to prescriber). **[Screenshots -> Inspect]**
2. `AGENT-PHARM` claims a script with a **Major interaction** -> selects coded clinical reason per finding, enters `aal2` step-up password, and dispenses (`dispensePrescription`). **[Screenshots -> Inspect]**
3. `AGENT-PHARM` places an out-of-stock script on **Operational Hold** (`manageOperationalHold`), adjusts/receives stock on `/pharmacy/inventory`, returns to `/pharmacy`, **Resumes** review, and dispenses! **[Screenshots -> Inspect]**
4. `PAT-01` logs medication adherence (`logMedicationAdherenceAction`), requests a refill (`requestPrescriptionRefillAction`), cancels a duplicate refill (`cancelPrescriptionRefillAction`), and `AGENT-DOC` / `AGENT-PHARM` reviews the active refill (`reviewPrescriptionRefill`). **[Screenshots -> Inspect]**
5. `AGENT-PHARM` assigns prescription ownership and completes shift reconciliation on `/pharmacy/reconciliation`. **[Screenshot -> Inspect]**

### PHASE M9 — Dental Wing End-to-End (`AGENT-DENT`, `AGENT-DENT-REC`, `AGENT-DENT-ADM`, `PAT-06`)
1. `AGENT-DENT-REC` books `PAT-06` on `/schedule/dental` (Dentist + Operatory 1 + Assistant), adds a second patient to the **Waitlist** (`addDentalWaitlist`) and tests **Dismiss** (`dismissDentalWaitlist`). `PAT-06` also tests `/patient/appointments/self-service/[facility]/[task]` (`book`, `move`, `cancel`) and `/patient/appointments/whatsapp`. **[Screenshots -> Inspect]**
2. `AGENT-DENT` opens `/visits/[id]/dental`: records tooth findings on the **Odontogram** (`recordDentalChartEntry`), links & voids an X-ray on `/imaging` (`linkImagingReference`, `voidImagingReference`), builds a 2-stage Crown plan with a lab case on `/plan` (`createDentalPlan`, `linkDentalPlanStage`, `addStageLabCase`), and tests draft generation on `/scribe`. **[Screenshots -> Inspect]**
3. `PAT-06` opens `/patient/dental`, acknowledges the PKR estimate (`acknowledgeDentalEstimate`), approves Stage 1, and declines optional Stage 2 (`decideDentalStage`). **[Screenshots -> Inspect]**
4. `AGENT-DENT` tracks the crown on `/schedule/dental/lab`: marks dispatched -> revises due time -> requests remake -> marks received -> reassigns fitting chair (`reassignDentalChair`) -> accepts lab case & completes stage (`completeDentalStage`), and closes recall on `/schedule/dental/followups`. **[Screenshots -> Inspect]**
5. `AGENT-DENT-ADM` bills the completed stage on `/billing/dental` (`billDentalStage`), checks `/billing/dental/daily`, and logs stock lot usage on `/billing/dental/stock`. **[Screenshots -> Inspect]**

### PHASE M10 — Emergency Department, Inpatient Ward, MAR, Handover & Discharge Gate (`AGENT-NURSE`, `AGENT-HA`, `PAT-05`)
1. `PAT-05` arrives at ED -> `AGENT-NURSE` triages on `/operations/inpatient/ed` (`triage`), triggers clinical escalation (`escalation`), reconciles intake meds (`reconcile`), and sets disposition to Inpatient Admission (`disposition`). **[Screenshots -> Inspect]**
2. On `/operations/inpatient`, `AGENT-HA` / `AGENT-NURSE` admits `PAT-05` to General Ward Bed 1 (`applyTransition`), then transfers `PAT-05` to ICU Bed 1. **[Screenshots -> Inspect]**
3. On `/operations/inpatient/mar`, `AGENT-NURSE` schedules 3 doses (`scheduleDose`): records Dose 1 as **Administered** (`recordDose`), Dose 2 as **Held/Refused**, and **Cancels** Dose 3 (`cancelDose`). **[Screenshots -> Inspect]**
4. On `/operations/inpatient/handover`, outgoing nurse sends shift handover (`sendHandover`); incoming nurse **Disputes** an ambiguous note first (`acknowledgeHandover` with dispute reason), then acknowledges the updated handover. **[Screenshots -> Inspect]**
5. **Mandatory Clinical Safety Gate:** Attempt to discharge `PAT-05` on `/operations/inpatient` BEFORE discharge med reconciliation -> **visually verify fail-closed refusal banner!** Complete `reconcileMedications` on `/operations/inpatient/mar` -> retry discharge -> **visually verify clean discharge!** **[Screenshots -> Inspect]**

### PHASE M11 — Billing, Partial/Full Payments, Voiding, Wumi Rails & Receipts (`AGENT-CA`, `PAT-01`, `PAT-02`)
1. `AGENT-CA` clicks `"Open billing"` from `/queue` (`billAppointment`), adds consultation + procedure lines (`addInvoiceLine`), and issues the invoice (`issueInvoice`). **[Screenshot -> Inspect]**
2. Records a **50% partial payment** (`recordPayment`) -> visually verifies status flips to `PARTIALLY PAID` and remaining balance updates -> records the **remaining 50% payment** -> status flips to `PAID`! **[Screenshots -> Inspect]**
3. Opens `/rails` and visually verifies the exact 2.5% Wumi Rails fee entry accrued in `tabular-nums` PKR! **[Screenshot -> Inspect]**
4. Opens `/billing/[id]/receipt` -> screenshots the nav-free high-contrast Clinic Paper receipt. `PAT-01` opens `/patient/billing` -> visually verifies zero `(request_failed)` banners and opens the paid receipt! **[Screenshots -> Inspect]**
5. `AGENT-CA` creates a second draft/issued mistake invoice and **Voids** it (`voidInvoice` with reason) -> verifies `PAT-02` sees it cleanly under `Voided`. **[Screenshots -> Inspect]**

### PHASE M12 — Privacy Vault, Atomic Consent Fence, Break-Glass, Family Proxy, Write-Freeze & Chaos Drills
1. **Family Proxy & Adolescent Confidentiality (`PAT-03`):** Creates 6yo child & 16yo adolescent on `/patient/family`, books appointment for 6yo, grants & revokes second caregiver proxy, enables **Adolescent Confidentiality Lock** -> verifies restricted categories stay hidden from proxy! **[Screenshots -> Inspect]**
2. **Privacy Vault, Consent Scope & Atomic Revocation -> Break-Glass (`PAT-04`, `AGENT-DOC`, `AGENT-CA`):**
   - `PAT-04` sets 6-digit Vault PIN on `/patient/consents`, unlocks Vault, puts sensitive encounter in Vault, locks Vault.
   - `AGENT-DOC` sends consent request (`requestPatientConsent`) -> `PAT-04` **Declines** first request (`declineConsentRequest`), grants a scoped 7-day consent (`grantScopedConsent`), edits expiry (`updateConsentScope`), then clicks **Atomic Revoke** (`revokeSingleConsent`) AND tests **Revoke All** (`revokeAllConsents`).
   - `AGENT-DOC` immediately refreshes `/patients/[id]` -> **visually verifies longitudinal history is fenced out!**
   - `AGENT-DOC` invokes **Emergency Break-Glass** (`triggerBreakGlass` with clinical reason + password) -> regains emergency view -> `PAT-04` refreshes `/patient/access-history` and **visually verifies the red/amber Emergency Break-Glass Alert Banner** -> `AGENT-CA` opens `/operations` and records a formal Break-Glass audit review (`reviewBreakGlass`)! **[Screenshots of all 3 Chrome sessions -> Inspect]**
3. **Hospital Write-Freeze & Incident Drill (`AGENT-HA`, `AGENT-REC`):**
   - `AGENT-HA` logs an operational incident on `/operations` (`logIncident`), clicks **"Stop all writes"** (`setFreeze`) -> `AGENT-REC` refreshes `/queue` (reads still work!) and tries booking a slot on `/schedule` -> **visually verifies `facility_frozen` refusal banner!**
   - `AGENT-HA` unfreezes writes, acknowledges (`acknowledgeIncident`) and resolves (`resolveIncident`) the incident -> `AGENT-REC` retries booking -> succeeds! **[Screenshots -> Inspect]**
4. **Quality Anonymity, Comms Handoff, Voice & Automation Workers (`AGENT-CA`, `PAT-01`):**
   - `PAT-01` submits `/patient/feedback` with `"Request assisted support follow-up"` checked -> `AGENT-CA` checks `/operations/quality` (verifying `< 5` cohort suppression + `upsertQualityIncident`), `/operations/communications` (`resolveHandoff`, `createFollowUp`, `completeFollowUp`), `/operations/communications/voice` (`refreshVoiceMonitor`, `routeVoiceCallback`), `/operations/automations` (dry-run + confirmed `runAutomationSweep`), and `/operations/security-report`. **[Screenshots -> Inspect]**
5. **Duplicate Patient Pointer Merge (`AGENT-CA`):** Merges two duplicate test walk-in records on `/merge` (`mergeRecords`) -> opens the old patient UUID URL and visually verifies redirect/survivor banner! **[Screenshots -> Inspect]**
6. **Password Reset, 4-Theme Visual Sweep, Mobile `375×812` & Session Logout Hygiene (`PAT-08`):**
   - Runs `/login/forgot-password` -> clicks Mailpit reset email -> sets new password on `/login/reset-password` -> signs in.
   - Switches through all 4 themes (`Lagoon Ink`, `Clinic Paper`, `Sky Clinical`, `Teal · Navy · Gold`) at `1440×900`, `1280×800`, and `375×812` mobile.
   - Revokes other sessions on `/sessions` / `/patient/security`, clicks `"Sign out"`, and presses browser **Back** button -> **visually verifies immediate redirect to `/login` with ZERO cached PHI on screen!** **[Screenshots -> Inspect]**

---

## PART 6 — DECEMBER 12 ZERO-DEFECT SIGN-OFF LEDGER

The simulation is **NOT COMPLETE** until every single box below is checked with screenshot evidence:
- [ ] **115 / 115 Web UI pages** and **all ~220 Server Actions** executed in real Chrome sessions with BEFORE/AFTER screenshots visually inspected.
- [ ] **All 19 Role & Patient Personas** onboarded from zero and exercised through every happy path AND every cancellation/reschedule/decline/revocation/conflict reversal path.
- [ ] **0 `(request_failed)` or `could not be loaded` banners** on any healthy workflow.
- [ ] **0 clipped buttons, clipped inputs, flush `0px`-padding text, or overlapping controls** across `1440×900`, `1280×800`, and `375×812` mobile in all 4 themes.
- [ ] **100% cross-role handoff continuity** visually confirmed in receiving roles' Chrome screenshots (Patient <-> Reception <-> Nurse <-> Doctor <-> Rehab <-> Dental <-> Lab <-> Pharmacy <-> Admin <-> Super Admin).
- [ ] **0 P0 or P1 defects open** ahead of the December 12 hospital deployment.
