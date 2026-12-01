# Wumi Health OS — Complete Web Product Blueprint (Screen-by-Screen & Button-by-Button)

**Status:** Canonical Product & UI/UX Specification (2026-11-30)  
**References:** `WUMI_Company_Brief.pdf`, `Wumi-Health-Stack-Briefing.extract.md`, `wumi-health/docs/{DESIGN-SYSTEM,UX-PATTERNS,REQUIREMENTS}.md`, `wumi-health/lib/core/routing/app_router.dart` (72 mobile screens), and `wumi-health-launchpad/docs/DESIGN_SYSTEM.md` (**Lagoon Ink** dark + **Clinic Paper** light).

---

## 1. Product Philosophy & Design Grammar

1. **One Health OS, Every Stakeholder:** Patients, Front Desk/Nurses, Doctors/Dentists, Diagnostic Labs, Pharmacies, Clinic/Hospital Admins, and Platform Governance all operate over one shared, FHIR-aligned, consent-governed, CNIC-anchored clinical record (*"The record is the product"*).
2. **Lagoon Ink (Dark) + Clinic Paper (Light):**
   - **Lagoon Ink (default):** Deep lagoon canvas (`#09181b`), sidebar band (`#0c2124`), rim-elevated cards (`#0f2429`), crisp hairlines, acid lime (`#c7ff2e` with `#041e23` 14.6:1 ink) for primary CTAs (≤5% viewport), tide (`#00cec9`) for data/KPIs.
   - **Clinic Paper (`[data-theme="light"]`):** Warm clinic paper (`#f7f7f1`), signature pale-cream sidebar (`#f1f8dd`), hard white cards (`#ffffff`), solid ink CTAs (`#0a0a0a` with `#f7f7f1` 18.4:1 ink), deep emerald (`#1a7b4d`) accent text.
3. **Never Color-Only (Clinical Safety):** Every status chip (`Normal`, `Out of range`, `Critical`, `Pending`, `Claimed`, `Contraindicated`, `Paid`, `Void`) pairs **AA color + Lucide icon + explicit text label**.
4. **6 Canonical Screen States (`P2`):** Every data screen implements: **Loading skeleton**, **Empty state** (icon + heading + 1-line next step + CTA), **Inline error** (plain cause + Retry), **Offline/queued banner**, **Explicit success confirmation**, and **Quiet permission-denied state**.
5. **Production UI Kit (`src/components/ui/`):** Zero raw unstyled HTML inputs/tables. Every page uses `PageHeader`, `StatCard`/`KpiGrid`, `SectionCard`, `DataTable` styling, `FormField`/`Input`/`Select`/`Textarea`, `Button`/`SubmitButton`, `StatusBadge`, `Banner`, `EmptyState`, `Tabs`, and crisp `lucide-react` 16px icons.

---

## 2. Global App Shell & Navigation (`src/components/shell.tsx`, `nav.tsx`)

- **Desktop (`lg:`):** Sticky `248px` left sidebar (`bg-band border-e border-line`) with Wumi brand mark, role-scoped vertical navigation with Lucide icons, active-route highlight, **Lagoon Ink ↔ Clinic Paper** theme toggle, and **Sign out** footer.
- **Top Context Bar:** Sticky hairline bar displaying active facility switcher (`#active-facility` + `Switch facility` when multi-facility, or `Facility: {name} · {Role}` pill) + contextual quick links.
- **Mobile (`< lg`):** Compact wrapped header with zero horizontal overflow at `390x844`.

---

## 3. Complete Screen-by-Screen & Button-by-Button Specification

### A. Authentication & Organization Onboarding

| Route | Flutter Ref | Layout & Sections | Every Button / Control → Destination or RPC | States |
|---|---|---|---|---|
| `/login` | `LoginScreen` | 2-col split: Left Lagoon/Paper editorial Health OS panel; Right elevated card (`Staff email`, `Password`, `Sign in`). | `Sign in` (primary) → `loginAction` (`supabase.auth.signInWithPassword` → `/login/mfa` or `/`) | Error alert box (`role="alert"`) |
| `/login/mfa` | `MfaChallengeScreen` | 2-col split: Left AAL2 security notes; Right elevated card with tracked monospace `000000` input. | `Verify` (primary) → `verifyMfaAction` (`mfa.challengeAndVerify` → `/`) | Error alert box (`role="alert"`) |
| `/onboarding/register-organization` | New (Health OS) | `PageHeader` + 2-col layout: Application form card (Org legal name, Reg/license no, Facility name, Type `clinic\|dental\|hospital\|lab\|pharmacy`, City, Booking mode, Verification doc ref) + Submitted Applications table. | `Submit organization application` (primary) → `api_submit_organization_application` → `?ok=submitted` | Empty table state; `pending` / `verified` / `rejected` badges with rejection reason |

---

### B. Role-Specific Home Workspaces (`/`)

Every role renders its **own dedicated home workspace** directly at `/` (zero `"Not open to this role"` dead tiles):

| Role | Flutter Ref | Workspace Title & Sections | Key Buttons / Links → Destination |
|---|---|---|---|
| `nurse` | `NurseHomeScreen` | **Front Desk & Triage Hub**: 3 KPI cards (Waiting room, Booked today, Completed), Quick Actions grid, Live Waiting Room list. | `Register walk-in` → `/reception/register`; `Open queue` → `/queue`; `Book appointment` → `/schedule`; `Patient lookup` → `/reception`; `Clinical worklist` → `/worklist` |
| `doctor` | `DoctorHomeScreen` | **Clinician Desk**: 3 KPI cards (Active worklist, Waiting today, Draft notes), Quick Actions, Top 6 Worklist Patients list. | `Open worklist` → `/worklist`; `Search patient` → `/reception`; `Schedule` → `/schedule`; Patient row → `/patients/[id]` |
| `lab_technician` / `lab_admin` | `LabHomeScreen` | **Lab Workbench** / **Lab Operations Workbench**: 3 KPI cards (Unclaimed, In progress, Total), Quick Actions, Top 6 Orders list. | `Open lab inbox` → `/lab`; Claimed row → `/lab/[orderId]`; (`lab_admin`) `Staff & invites` → `/staff`, `Operations` → `/operations` |
| `pharmacist` | `PharmacistHomeScreen` | **Dispensary Workbench**: 3 KPI cards (Unclaimed masked, Ready to dispense, Total), Quick Action, Top 6 Masked Prescriptions list. | `Open pharmacy inbox` → `/pharmacy` |
| `clinic_admin` / `hospital_admin` | `AdminHomeScreen` | **Facility Command Center**: KPI strip (Unpaid invoices, Outstanding balance, Rails volume & take), Command Actions grid. | `Staff & invites` → `/staff`; `Billing & receipts` → `/billing`; `Rails ledger` → `/rails`; `Operations` → `/operations`; `Merge duplicates` → `/merge`; `Register organization` → `/onboarding/register-organization` |
| `super_admin` | `SuperAdminHomeScreen` | **Platform Governance Console**: Active facilities KPI, Governance Actions grid, Managed Facilities table. | `Organization verification` → `/platform`; `Staff & global users` → `/staff`; `Operations` → `/operations`; `Register organization` → `/onboarding/register-organization` |

---

### C. Front Desk, Reception, Queue & Schedule (`nurse`, `doctor`, `clinic_admin`)

| Route | Flutter Ref | Layout & Sections | Every Button / Control → Destination or RPC |
|---|---|---|---|
| `/reception` | `PatientLookupScreen` | `PageHeader` (+ `Register new patient` CTA) + Search card (`CNIC or card` input + `Search`) + Structured Results table (App ID, Name, App status badge, CNIC verification status, Actions). | `Search` (primary) → POST `/api/v1/patients/lookup`; `Register new patient` → `/reception/register`; Patient name/App ID → `/patients/[id]`; `Verify CNIC` → `verifyIdentity` (`api_request_identity_verification`); `Book a visit →` → `/schedule` |
| `/reception/register` | `RegisterPatientScreen` | `PageHeader` (back to `/reception`) + 2-section structured intake card (Identity: Given/Family name, CNIC, DOB, Gender; Contact: Phone, Email) + Duplicate warning panel + Claim-code confirmation banner with `Open patient record →`. | `Check duplicates` (secondary) → `checkDuplicates` (`api_check_possible_duplicate_patient`); `Register patient` / `Register anyway` (primary) → `registerPatient` (`api_register_patient`); `Open patient record →` → `/patients/[id]` |
| `/queue` | `ProviderScheduleScreen` | `PageHeader` (+ `Book appointment` CTA → `/schedule`) + 3 KPI cards (`Waiting`, `Booked`, `Completed`) + Styled Waiting Room table (`Time`, `Patient`, `Provider`, `Status`, `Visit`, `Actions`). | Patient link → `/patients/[id]`; `Arrive` (primary) → `api_arrive_appointment`; `No-show` (secondary) → `api_mark_noshow`; `Cancel` (ghost/danger) → `api_cancel_appointment`; `Bill` (primary) → `api_create_invoice` → `/billing/[id]` |
| `/schedule` | `BookAppointmentScreen` | `PageHeader` (+ `View queue` → `/queue`) + Filter/Lookup card (`Patient CNIC or card`, `Date`, `Practitioner`, `Find`) + Selected patient banner + Visual 2-col Slot Grid (`HH:MM–HH:MM` clickable slot cards) + Conflict alternatives recovery card. | `Find` (primary) → `lookupSchedulePatient`; Slot button → `api_book_appointment` → `/queue?ok=booked` (or inline alternatives card on `slot_taken`) |

---

### D. Doctor / Clinician EHR (`doctor`, `nurse`)

| Route | Flutter Ref | Layout & Sections | Every Button / Control → Destination or RPC |
|---|---|---|---|
| `/worklist` | `ClinicianWorklistScreen` | `PageHeader` (+ `Find patient` → `/reception`, `Schedule` → `/schedule`) + Typed KPI strip (Open encounters, Pending orders, Patients seen) + Clean typed **Active Patients** & **Open Orders** tables (replacing raw `Object.keys` dumps!). | `Find patient` → `/reception`; Patient row → `/patients/[id]`; Visit link → `/visits/[id]` |
| `/patients/[id]` | `PatientRecordScreen`, `EncounterScreen`, `OrderTestScreen`, `PrescribeScreen` | Top **Patient Identity Banner** (avatar initials, name, WMH ID, gender/DOB, allergy alert pills, consent bar, `Download record`) + 2-col EHR split: Left = **Encounter Documentation**, **Care Thread**, **Order a Test**, **Prescribe**, **Sign & Close** cards; Right = **Clinical Summary Rail** (Active problems, Allergies, Current medications, Recent results, Encounter history). | `Download record` → `/api/patients/[id]/export`; `Save encounter` → `api_save_encounter`; `Send to lab` → `api_create_service_request`; `Prescribe` → `api_create_medication_request`; `Sign and close encounter` → `api_finalize_encounter`; Visit link → `/visits/[id]` |
| `/visits/[id]` | `ClinicianVisitDetailScreen` | `PageHeader` (back to patient chart, status badge) + Structured Visit Detail cards (`Reason for visit`, `Diagnosis`, `Clinical note`, `Observations`, `Addenda`) + Author-only `Add addendum` card. | `Add addendum` (primary) → `api_add_encounter_addendum` → `?ok=1` |

---

### E. Lab & Pharmacy Clinical Workbenches (`lab_technician`, `lab_admin`, `pharmacist`)

| Route | Flutter Ref | Layout & Sections | Every Button / Control → Destination or RPC |
|---|---|---|---|
| `/lab` | `LabHomeScreen`, `LabResultsScreen` | `PageHeader` + Live polling indicator + 3 KPI cards (Unclaimed, In progress, Total) + Styled Lab Orders table (`Patient`, `Test & LOINC`, `Priority`, `Status`, `Action`) with priority badges and clean action buttons. | `Accept` (primary) → `api_accept_service_request` → `?ok=accepted`; `Enter results` (secondary/primary) → `/lab/[orderId]` |
| `/lab/[orderId]` | `LabOrderDetailScreen`, `LabResultEntryScreen` | `PageHeader` (back to `/lab`, test title, priority, patient App ID, demographics, decrypted clinical reason) + Provisional warning banner (when saved, unreleased) + Structured Analyte Entry table (`Analyte`, `Reference Range`, `Value`, `Unit`, `Flag`) + Step-up Sign & Release card. | `Save results` (primary) → `api_upsert_result_observation` → `?ok=N`; `Sign and release` (primary, password step-up) → `publish_report` → `/lab?ok=released` |
| `/pharmacy` | `PharmacistHomeScreen`, `PharmacistDispenseScreen` | `PageHeader` + Live polling indicator + 3 KPI cards (Waiting unclaimed, Claimed ready, Total) + Structured Pharmacy Queue table (drug name masked pre-claim, revealed post-claim) + Expandable Safety Check & Contraindication Hard-Stop cards + Inline Step-up Dispense form. | `Accept` (primary) → `api_accept_medication_request` → `?ok=accepted`; Per-finding safety ack `<select>`s; `Dispense` (primary, password step-up) → `api_dispense_medication` → `?ok=dispensed` (blocked with red hazard banner on `contraindicated`) |

---

### F. Facility Admin, Staff, Billing, Rails, Merge, Operations & Platform (`clinic_admin`, `hospital_admin`, `super_admin`)

| Route | Flutter Ref | Layout & Sections | Every Button / Control → Destination or RPC |
|---|---|---|---|
| `/staff` | `AdminUsersListScreen`, `AdminUserDetailScreen` | `PageHeader` + 3 KPI cards (Active staff, Pending approvals, Active invites) + **Accept Invite** card + Admin **Create Staff Invite** card (role + optional email + copyable `WUMI-` code banner) + **Active Invites** table + **Staff Directory** table with inline `Approve` + role select + override management (`Grant` / `Deny` / `Clear`). | `Join facility` → `api_accept_staff_invite`; `Create invite` → `api_create_staff_invite`; `Approve` → `api_approve_staff_member` |
| `/billing` | Web Finance | `PageHeader` + 3 KPI cards (Total billed, Collected, Outstanding) + Status filter pills (`All`, `Draft`, `Issued`, `Partially paid`, `Paid`, `Void`) + Invoices table (`Number`, `Patient`, `Status`, `Total`, `Paid`, `Balance`, `Action`). | Status filter links → `/billing?status=...`; `Open` → `/billing/[id]` |
| `/billing/[id]` | Web Finance | `PageHeader` (back to `/billing`, `Receipt →`, `Patient record →`) + Invoice summary KPIs + Line Items table + Add Line form (`draft`) + Issue Invoice button (`draft`) + Record Payment form (`issued`/`partially_paid`) + Void Invoice panel. | `Add line` → `api_add_invoice_line`; `Issue invoice` → `api_issue_invoice`; `Record payment` → `api_record_payment`; `Void invoice` → `api_void_invoice`; `Receipt →` → `/billing/[id]/receipt` |
| `/billing/[id]/receipt` | Web Finance | Nav-free monochrome-print-ready Receipt / Statement (A4 + 80mm thermal `@media print`). | `Print` → `window.print()`; `← Invoice` → `/billing/[id]` |
| `/rails` | Web Finance | `PageHeader` + 4 KPI cards (Take rate, Volume, Take, Entries) + Immutable Rails Ledger table. | Read-only ledger |
| `/merge` | Web Admin | `PageHeader` + Warning banner explaining merge-as-relationship (`ADR-0012`) + Structured Source/Target App-ID + Reason card. | `Merge duplicate` (danger/primary) → `api_merge_patient` |
| `/operations` | Web Admin | `PageHeader` + 2-col Governance grid: **Facility Write Control** card (Freeze/Unfreeze with reason) + **Record Incident** card + **Open Incidents** table with Acknowledge / Resolve actions. | `Stop all writes` / `Allow writes again` → `api_set_facility_freeze`; `Record incident` → `api_record_incident`; `Acknowledge` → `api_acknowledge_incident`; `Resolve` → `api_resolve_incident` |
| `/platform` | `SuperAdminHomeScreen` | `PageHeader` + Pending Verification Queue cards (Org name, Legal reg no, Facility & type, City, Verification docs, Approve / Reject-with-reason) + Reviewed Organizations table. | `Approve organization` (primary) → `api_review_organization_application(approve)`; `Reject` (danger) → `api_review_organization_application(reject)` |
| `/sessions` | `SecuritySettingsScreen` | `PageHeader` + Active Sessions table + Sign out other devices button. | `Sign out` (row) / `Sign out every other device` → `api_revoke_my_session` / `api_revoke_other_sessions` |
| `/outbox` | `OutboxDeadLetterScreen` | `PageHeader` + `Refresh status` CTA + Sync Outbox Status table with empty state. | `Refresh status` → reloads `/outbox` |
