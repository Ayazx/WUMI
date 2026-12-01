# Wumi Health — Role Workspaces, Organization Hierarchy & Web-Mobile Parity Architecture

**Status:** Canonical Architecture Spec (2026-11-30)  
**Scope:** Unified role model, organization onboarding & verification, staff invites & role assignment, and screen-by-screen parity across `wumi-health` (Supabase SQL + Flutter) and `wumi-platform/apps/hospital-web` (Next.js).

---

## 1. Core Product Principles

1. **One Role Model, Two Surfaces (Web & Mobile Parity):** Every role (`patient`, `nurse`, `doctor`, `lab_technician`, `lab_admin`, `pharmacist`, `clinic_admin`, `hospital_admin`, `super_admin`) enforces identical authority rules from Postgres (`authz.role_permissions`, `facility_memberships`, `user_permission_overrides`). UI navigation is a courtesy; Postgres RPCs and RLS are the boundary.
2. **Distinct Role Workspaces — Zero Generic Dashboards:** Logging in as a Nurse, Doctor, Lab Tech, Pharmacist, Clinic Admin, Hospital Admin, or Super Admin MUST immediately present **that role's dedicated workspace, KPIs, and primary actions** — never a shared generic tile grid filled with `"— Not open to this role"` placeholders.
3. **Legal Organization → Operational Facilities → Staff Memberships:** Real healthcare businesses (e.g., *"Smile Center Dental Clinic"* or a multi-branch hospital/lab network) register as a verified legal **Organization** first, own one or more **Facilities**, and then invite staff with explicit roles.

---

## 2. Organization & Facility Hierarchy

```
public.organizations (legal entity: e.g. "Smile Center Healthcare Pvt Ltd")
  ├── verification_status: 'pending' | 'verified' | 'rejected' | 'suspended'
  ├── legal_registration_no (SECP / PHC / PMDC / NTN)
  ├── verification_docs (jsonb metadata array referencing private Storage objects)
  ├── verified_by, verified_at, rejection_reason
  └── 1:N → public.facilities (operational branches: e.g. "Smile Center Dental Clinic — Gulberg")
              ├── organization_id FK → public.organizations(id)
              ├── type: 'clinic' | 'dental' | 'hospital' | 'lab' | 'pharmacy'
              ├── booking_mode: 'token' | 'appointments' | 'both'
              ├── status: 'active' | 'inactive'
              └── 1:N → public.facility_memberships (user_id, facility_id, role)
                          └── 1:N → public.staff_invites (facility_id, role, email, invite_code, status, expires_at)
```

### 2.1 Organization Registration & Verification Flow
1. **Apply (`POST` / `/onboarding/register-organization` → `public.api_submit_organization_application`):**
   - Authenticated applicant submits: Organization legal name, registration/license number, country/city, primary facility name & type (`clinic`, `dental`, `hospital`, `lab`, `pharmacy`), booking mode, and verification document metadata (license/certificate filenames/paths).
   - Creates `public.organizations` (`verification_status = 'pending'`) and `public.facilities` (`status = 'inactive'`, linked via `organization_id`).
   - Returns `{ organization_id, facility_id, verification_status: 'pending' }`.
2. **Review (`super_admin` on `/platform` → `public.api_list_organization_applications` & `public.api_review_organization_application`):**
   - Strictly gated to active global `super_admin` (`facility_id IS NULL AND role = 'super_admin'`).
   - **Approve:** Flips `organizations.verification_status = 'verified'`, activates `facilities.status = 'active'`, and grants the applicant an active `clinic_admin` (or `hospital_admin` for `type = 'hospital'`, `lab_admin` for `type = 'lab'`) membership at the new facility + updates `authz.user_coarse_roles` (`status = 'active'`).
   - **Reject:** Flips `organizations.verification_status = 'rejected'` with mandatory `p_reason`.
3. **Staff Invite & Role Assignment (`clinic_admin` / `hospital_admin` / `lab_admin` on `/staff`):**
   - **Create Invite (`public.api_create_staff_invite`):** Admin with `staff.manage` at `p_organization_id` (facility) selects target role (`doctor`, `nurse`, `lab_technician`, `lab_admin`, `pharmacist`, `clinic_admin`, `hospital_admin` — never `super_admin`) and optional email/expiry. Generates a single-use/email-bound invite code in `public.staff_invites` (and mirrors into `authz.registration_codes` when needed).
   - **Accept Invite (`public.api_accept_staff_invite`):** Authenticated invitee submits invite code → validates active/unexpired/email-match → creates `public.facility_memberships` for `(auth.uid(), facility_id, role)` + activates `authz.user_coarse_roles` → marks invite `'accepted'`.
   - **Approve Pending Staff & Manage Overrides:** Uses existing `api_list_admin_users()`, `api_approve_staff_member(p_target_user_id, p_role)`, `api_admin_set_override(...)`, and `api_admin_clear_override(...)` — achieving 100% parity with Flutter's `AdminUsersListScreen` & `AdminUserDetailScreen`.

---

## 3. Unified Role-by-Role Workspace Matrix (Web & Mobile)

| Role | Flutter Shell | Web `/` Workspace Title | Primary KPIs & Live Lists on `/` | Primary Actions & Owned Routes | Never Shown |
|---|---|---|---|---|---|
| **`nurse`** | `NurseShell` (Home · Schedule · Tasks · Profile) | **Front Desk & Triage Hub** | Waiting room count (`arrived`), Booked today (`booked`), Quick CNIC/QR search bar | Register walk-in (`/reception/register`), Check-in & Queue (`/queue`), Book appointment (`/schedule`), Patient lookup (`/reception`), Clinical worklist (`/worklist`) | Lab inbox, Pharmacy inbox, Billing/Rails, Operations, Platform |
| **`doctor`** | `DoctorShell` (Home · Schedule · Patients · Profile) | **Clinician Desk** | Open encounters & active worklist patients, Today's waiting patients, Quick patient search | Open Worklist (`/worklist`), Open Patient Chart (`/patients/[id]`: notes, assessment/advice, lab orders, e-prescribing, sign & close), Visit Addenda (`/visits/[id]`) | Lab inbox, Pharmacy inbox, Billing/Rails, Operations, Platform |
| **`lab_technician`** | `LabShell` (Home · Results · Profile) | **Lab Workbench** | Unclaimed orders waiting, Claimed orders in progress (draft/provisional) | Open Lab Inbox (`/lab`), Claim order, Enter analyte values (`/lab/[orderId]`), Provisional save, Step-up Sign & Release | Reception, Queue, Worklist, Pharmacy, Billing, Operations, Platform |
| **`lab_admin`** | `LabShell` + Admin | **Lab Operations Workbench** | Unclaimed orders, In-progress reports, Pending staff invites | Lab Workbench (`/lab`, `/lab/[orderId]`), Staff & Invites (`/staff`), Facility Operations (`/operations`) | Pharmacy, Clinician worklist, Platform |
| **`pharmacist`** | `PharmacistShell` (Home · Prescriptions · Profile) | **Dispensary Workbench** | Unclaimed prescriptions (drug-masked), Claimed active scripts ready to dispense | Open Pharmacy Inbox (`/pharmacy`), Claim script, Fail-closed safety check + coded acks / contraindication hard-stop, Step-up Dispense | Reception, Queue, Worklist, Lab, Billing, Operations, Platform |
| **`clinic_admin` / `hospital_admin`** | `AdminShell` (Home · Authz · Settings) | **Facility Command Center** | Unpaid invoices & outstanding balance, Rails volume & take, Active staff & pending invites, Facility write status | **Staff & Roles (`/staff`)**, **Billing & Receipts (`/billing`, `/billing/[id]/receipt`)**, **Rails Ledger (`/rails`)**, **Duplicate Merge (`/merge`)**, **Operations & Freeze (`/operations`)** | Lab workbench, Pharmacy dispensary, Clinician worklist, Platform |
| **`super_admin`** | `SuperAdminShell` (Home · Users · Audit · Settings) | **Platform Governance Console** | Pending organization applications, Active facilities count, Active break-glass / incidents | **Platform Verification Queue (`/platform`)**, **Staff & Roles (`/staff`)**, **Operations (`/operations`)**, **Register Organization (`/onboarding/register-organization`)** | Direct patient chart writes without break-glass |
| **`patient`** | `PatientShell` (Home · Appointments · Health · Records · Profile) | Mobile App (RPC contract) | Claimed record, QR card token, Active consents, Longitudinal timeline | `api_claim_with_code`, `patients.card_token`, `api_grant_consent`, `api_get_my_record`, `api_get_my_timeline`, `api_get_my_access_history` | Staff web shell (`/`) |

---

## 4. Security & Constitutional Gate Compliance

Every new table and RPC introduced by this architecture MUST satisfy all automated pgTAP gates:
1. **`public.organizations` & `public.staff_invites`:**
   - Primary key `id uuid DEFAULT gen_random_uuid()`, RLS enabled (`ALTER TABLE ... ENABLE ROW LEVEL SECURITY`), `REVOKE ALL` from `anon`, `AFTER INSERT OR UPDATE OR DELETE ... EXECUTE FUNCTION authz.audit_row()` trigger (`audit_trigger_gate_test.sql`), and `BEFORE INSERT OR UPDATE ... EXECUTE FUNCTION authz.rate_limit_write()` trigger.
2. **All new `public.api_*` RPCs:**
   - `LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''`.
   - `REVOKE ALL ON FUNCTION ... FROM PUBLIC, anon; GRANT EXECUTE ON FUNCTION ... TO authenticated;`.
   - Authority checks FIRST (`auth.uid()`, `authz.is_active`, membership/permission check) before any table read/write (`DB-11`).
   - Tenant-scoped write RPCs MUST declare `p_organization_id` or `p_facility_id` (`tenant_rpc_gate_test.sql`).
   - Read-only RPCs MUST be `VOLATILE` and call `authz.rate_limit(...)` (`read_limits_coverage_test.sql`).
3. **Web Shell Compatibility:**
   - Keep `Main` nav (`role="navigation" name="Main"`), `"Overview"` (`/`), `"Sign out"`, `#active-facility` / `"Facility:"` switcher, and 15-key `CAPABILITY_KEYS` contract intact so existing shell/role/regression tests stay green while every role gets its own tailored workspace on `/`, plus dedicated `/staff`, `/platform`, and `/onboarding/register-organization` routes.
