# Workstation Shell, Facility Context & Read Models

> **Document Class:** Unified Workstation Architecture (`01-architecture/WORKSTATION-SHELL-AND-READ-MODELS.md`)  
> **Status Vocabulary:** `[SHIPPED]` · `[IN FLIGHT]` · `[TARGET DESIGN]` · `[UNVERIFIED]`  
> **Authority:** Unifies `ADR-0016` (`DASHBOARD-SHELL.md`), `DASHBOARD-READ-MODELS.md`, `MASTER-006` / `MASTER-007` facility-context & worklist fixes, and target UX/token upgrades.

---

## 1. Shell Architecture (`ADR-0016` — `[SHIPPED]` Phase 2)

**One shell component, one nav registry, one active facility** serve all staff archetypes inside `apps/hospital-web`.

- **S-1 (Single Layout Mount):** `[SHIPPED]` Mounted once in `apps/hospital-web/src/app/(shell)/layout.tsx` (`components/shell.tsx`). All **17 protected pages** were migrated into `(shell)` (fixing `ADR-0016`'s original count of 16, which omitted `/outbox`). Per-page `<Nav/>` imports and the local `Shell()` in `/lab/[orderId]` are removed.
- **S-2 (Single Nav Registry):** `[SHIPPED]` `src/lib/dashboard-nav.ts` declares every link's route, label, and required capability key from the 15-key DB capability object.
- **S-3 (Token Discipline):** `[SHIPPED]` Consumes CSS custom properties from `globals.css` (`@theme inline`) and shared UI primitives (`Button`, `Banner`, `StatusBadge`, `SubmitButton`). Zero hex literals outside `globals.css` (enforced by `check-tokens.mjs`).
- **S-4 (Concrete Active Facility):** `[SHIPPED]` Every shell-owned server read receives a concrete `organization_id` (`NULL` is never "all facilities", `TI-01`).
- **S-5 (Facility Switch Context Boundary):** `[SHIPPED]` Switching facilities in `lib/facility-actions.ts` validates membership, clears 4 patient-scoped context cookies (patient ID, encounter ID, invoice ID, inbox selection), revalidates `(shell)`, and redirects to `/`.
- **S-6 (Hidden Link ≠ Denied Access):** `[SHIPPED]` Nav visibility is a courtesy (`AC-01`); deep-linked URLs still reach the RPC and fail closed with persistent `Banner` refusal copy.
- **Nav-Free & Public Routes:** `/billing/[id]/receipt` stays outside `(shell)` (nav-free print view); `/login`, `/login/mfa`, `/unavailable`, `/auth/signout` are outside `(shell)`.

---

## 2. Six Dashboard Archetypes vs. Nine Database Roles

The six archetypes are **shell configurations**, not a separate role system (`ACCESS-CONTROL.md` §2 keeps 9 DB roles).

| Archetype | Surface | DB Roles Mapped | Purpose |
|---|---|---|---|
| **patient** | Separate Patient Portal (`ADR-0001`, **not** `hospital-web`) | `patient` | Own record, consents, vault, access history (`AC-09`) |
| **doctor** | Clinician Desk | `doctor`, `nurse` (per policy) | Worklist, chart, orders, Rx, result review, sign/addenda |
| **clinic** | Clinic Front Desk & Ops | `nurse`, `clinic_admin` | Reception lookup/register, schedule, queue, clinic billing |
| **hospital** | Hospital Operations | `hospital_admin` | Org ledger, rails, incidents/freeze, cross-desk oversight |
| **pharmacy** | Dispensing & Lab Desks | `pharmacist`, `lab_technician`, `lab_admin` | Pharmacy claim/dispense (`aal2`), lab accession/entry/release |
| **admin** | Global Administration | `super_admin` (`facility_id IS NULL`) | Cross-facility admin (must select concrete facility; bounded by `G-41` `[TARGET DESIGN]`) |

---

## 3. Facility Context & Capability Resolution (`[SHIPPED]`)

### 3.1 Authoritative Facility Selection (`MASTER-006` / `MASTER-007`)
- **Single Membership Source (`C-7`):** `public.api_get_my_facilities()` (`...0188`, 9/9 pgTAP) returns `(organization_id uuid, name text, role text)` for active memberships (expanding `super_admin` into concrete facility rows). `facilities.limit(1)` and client-supplied org inputs are eliminated (`lib/facility-selection.ts`, `lib/facility-context.ts`).
- **Selection Rules (`C-8`):**
  - 0 active memberships -> persistent `"No facility selected"` state with 0 nav links.
  - 1 active membership -> auto-selected.
  - >1 active memberships -> requires explicit selection persisted in `wumi_active_org` cookie; fail closed until chosen.
- **Worklist Fix (`MASTER-007`, `...0194`):** `api_get_clinician_worklist(p_organization_id)` fails closed on `NULL` when the caller has 0 or >1 memberships.
- **Residual Known Limit (`MASTER-006`):** ID-keyed PHI routes (`/patients/[id]`, `/visits/[id]`, `/lab/[orderId]`, `/billing/[id]/receipt`, `/api/patients/[id]/export`) authorize via DB membership/consent rather than restricting to `wumi_active_org`.

### 3.2 Capability-Driven Navigation (`C-6`, `...0186`)
- `public.api_get_my_dashboard_capabilities(p_organization_id uuid)` (`...0186`, 16/16 pgTAP) returns 15 fixed route-level booleans:
  `overview`, `reception`, `queue`, `schedule`, `worklist`, `patients`, `visits`, `billing`, `rails`, `lab`, `pharmacy`, `merge`, `operations`, `sessions`, `outbox`.
- `claims.ts` (`app_metadata.role`) is display-only and **never** drives nav (`AC-02`).

---

## 4. Complete 17-Route & Read-Model Inventory

| # | Route | Owner Archetype(s) | Nav Gate | Backing Read RPC(s) | Exact P0001 Refusals | Named Proof |
|---|---|---|---|---|---|---|
| 1 | `/` | All 5 staff | Authenticated + facility | `api_get_provider_schedule`, `api_get_lab_inbox`, `api_get_pharmacy_inbox`, `api_list_invoices` | Tiles render `"—"` on refusal | `shell-roles.spec.ts` |
| 2 | `/reception` | `clinic` (desk) | `reception` (`encounter.write` / `patient.register`) | `api_lookup_patient_demographics`, `api_lookup_patient`, `api_list_identity_services` | `not_authenticated`, `not_authorized` | `front_desk_identity_lookup_test.sql`, `verification.spec.ts` |
| 3 | `/reception/register` | `clinic` (desk) | `reception` (`patient.register` / `encounter.write`) | `api_find_possible_patient_duplicates` (`P-09`) + `api_register_patient` (`P-08`) | `not_authorized`, `invalid_cnic`, `cnic_matches_existing_record`, `already_active` | `patient_possible_duplicate_test.sql` (11), `e2e` (4) |
| 4 | `/queue` | `clinic` | `queue` (`appointment.write`) | `api_get_provider_schedule`, `api_get_appointment_patient_labels` | `not_authenticated`, `not_authorized`, `invalid_range` | `appointment_booking_test.sql` |
| 5 | `/schedule` | `clinic` | `schedule` (`availability.write`) | `api_get_available_slots` | `not_authenticated`, `not_authorized`, `invalid_arguments` | `availability_test.sql`, `slot_alternatives_test.sql`, `schedule-recovery.spec.ts` |
| 6 | `/worklist` | `doctor` | `worklist` (`encounter.write`) | `api_get_clinician_worklist(p_organization_id)` | `not_authenticated`, `not_authorized`, `facility_required` | `clinical_write_rpc_test.sql` |
| 7 | `/patients/[id]` | `doctor` | `patients` (consent at read) | `api_get_patient_record`, `api_get_clinician_summary` | `not_authenticated`, `not_authorized`, `patient_not_found` | `owner_decrypt_test.sql`, `patient_record_read_only_test.sql`, `records.spec.ts` |
| 8 | `/visits/[id]` | `doctor` | `visits` (authored visit) | `api_get_encounter_visit` | `not_authenticated`, `not_authorized` | `encounter_lifecycle_test.sql` |
| 9 | `/merge` | `admin`, `clinic`, `hospital` | `merge` (`patient.merge`) | `api_find_patient_for_merge`, `api_has_permission` | `not_authenticated`, `not_authorized`, `not_found` | `patient_merge_test.sql` (24), `auth_rls_test.sql` |
| 10 | `/billing` | `clinic`, `hospital` | `billing` (`billing.manage`) | `api_list_invoices(p_organization_id, p_status)` | `not_authenticated`, `not_authorized`, `invalid_arguments` | `billing_core_test.sql`, `billing.spec.ts` |
| 11 | `/billing/[id]` | `clinic`, `hospital` | `billing` (`billing.manage`) | `api_get_invoice` | `not_authenticated`, `not_authorized`, `invoice_not_found` | `billing_core_test.sql` |
| 12 | `/rails` | `hospital`, `admin` | `rails` (`billing.manage`) | `api_get_rails_ledger(p_organization_id, ...)` | `not_authenticated`, `not_authorized`, `invalid_amount` | `rails_ledger_test.sql`, `e2e-rails` (2) |
| 13 | `/lab` | `pharmacy` (lab desk) | `lab` (lab membership) | `api_get_lab_inbox` | `not_authenticated`, `not_authorized`, `not_a_lab_member` | `lab_inbox_rls_test.sql` |
| 14 | `/lab/[orderId]` | `pharmacy` (lab desk) | `lab` (lab membership) | `api_get_lab_order_detail`, `api_get_lab_results` | `not_authenticated`, `not_authorized`, `not_a_lab_member` | `lab_results_read_test.sql`, `result_entry_test.sql` |
| 15 | `/pharmacy` | `pharmacy` | `pharmacy` (`pharmacist` + `aal2`) | `api_get_pharmacy_inbox`, `api_get_pharmacy_prescriptions`, `api_get_dispense_draft` | `not_authenticated`, `not_authorized`, `not_a_pharmacy_member` | `pharmacy_inbox_rls_test.sql`, `dispense_test.sql` |
| 16 | `/operations` | `hospital`, `admin` | `operations` (`staff.view`/`manage`) | `api_get_facility_state`, `api_list_incidents` | `not_authenticated`, `not_authorized` | `operations_reads_test.sql` |
| 17 | `/sessions` | All 5 staff | `sessions` (own account) | `api_list_my_sessions` | `not_authenticated` | `session_revocation_test.sql` |
| 18* | `/outbox` | All 5 staff | `outbox` (active org) | `api_get_outbox_status` (caller-only, no PHI/payload) | `not_authenticated` | `outbox_status_test.sql` (9) |
| *Print* | `/billing/[id]/receipt` | *Nav-free* | `billing` (`billing.manage`) | `api_get_invoice`, `api_get_patient_record` | `not_authenticated`, `not_authorized`, `invoice_not_found` | `e2e-receipt-targeted` (2) |

*(Note: `/` + 16 routes + `/outbox` = 17 `(shell)` routes, plus `/billing/[id]/receipt` outside `(shell)` and `/reception/register` under `/reception`.)*

---

## 5. Target Workstation UX, Token & Ergonomics Upgrades (`[TARGET DESIGN]`)

| Upgrade | Current State | Target World-Class Design |
|---|---|---|
| **Unified 4-Theme Token Pipeline (`G-23`)** | `globals.css` uses ad-hoc dark slate (`#020617`) contradicting `WF-03` Sky Clinical light; zero shared Dart/CSS token generator. | W3C DTCG `packages/tokens/*.tokens.json` -> Style Dictionary v4 generating Flutter `app_color_tokens.g.dart` + Next.js `tokens.css` (`[data-theme][data-mode]`). Workstation defaults to **Sky Clinical** (Light `#F2FAFC` / Dark `#08222A`) with **Teal·Navy·Gold** institutional alternate; clinical status tokens (`labNormal`, `labAbnormal`, `labCritical`) remain theme-neutral + icon+label paired. |
| **Keyboard-First Command Palette & Tabs (`WF-05`, `G-02`)** | Zero keyboard shortcuts; zero multi-patient tabs; only 3 shared UI primitives. | `Cmd+K` / `Ctrl+K` Command Palette (Patient Jump via blind-index, Route Jump, Clinical Verbs `E`/`L`/`R`/`D`/`P`). Max 6 pinned patient tabs (`Ctrl+1..6`, cleared on facility switch). Shared `DataTable` primitive with `j`/`k`/`Enter`, sticky headers, `tabular-nums` right-aligned paisa, and `<3-click` Order/Rx/Dispense flows (`Cmd+Enter` submit). |
| **USB/HID Barcode & CNIC/QR Wedge Scanner** | Mobile has `mobile_scanner`; workstation has zero HID scanner support. | Global `useHidScanner` hook classifying burst keystrokes (`<35ms` delta, len `>=8`, Enter/Tab): routes 13-digit CNICs, `wumi:card:v1:` QRs, and `LAB-*`/`RX-*`/GS1-128 barcodes directly to lookup/accession/dispense without logging raw PHI. |
| **Inline `aal2` Step-Up Modal (`G-59`)** | `aal2` expiry forces navigation/re-auth that wipes unsaved dispense or encounter forms. | RPC/Server Action interceptor catches `P0001 step_up_required` / `aal2_required`, freezes the in-flight payload (including `idempotency_key`) in memory, renders `StepUpAuthDialog` (TOTP/passkey/password), and auto-replays upon `aal2` upgrade. |
| **80mm Thermal & A4 Print + Urdu/Arabic RTL (`G-04`, `G-24`, `D-22`)** | Printed receipts/Rx/lab reports unverified; English-only; physical `ml-`/`mr-` CSS. | Dedicated `/print/[type]/[id]` routes locked to Clinic Paper (`#0a0a0a` on `#ffffff`) with `80mm` thermal and `A4` `@page` profiles. Full `<html dir="rtl" lang="ur|ar">` using Tailwind logical utilities (`ms-`/`me-`/`ps-`/`pe-`), `Noto Nastaliq Urdu` (`line-height: 2.05`), and isolated `dir="ltr"` `JetBrains Mono` for CNICs, units, and paisa. |
| **`perm_catalog` Budget Exhaustion (`G-18`)** | `300/hr` `perm_catalog` limit trips during multi-tab clinic use and E2E suites. | Request-memoized / 60s facility-scoped capability cache in Next.js + raised `authz.rate_limit_read` burst ceiling (`3000/hr/user`). |
