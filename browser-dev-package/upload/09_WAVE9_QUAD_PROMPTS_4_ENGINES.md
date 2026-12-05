# WAVE 9 — QUAD-ENGINE PARALLEL DEVELOPMENT PROMPTS (4 ENGINES, ZERO OVERLAP)

> **Feature:** **Medication Adherence Tracking & Patient Prescription Refill Requests** (`Migration 0221`)
> - **Why this matters:** Every chronic patient (Diabetes / Hypertension from Wave 5) runs out of prescriptions every 30 days. Patients and active family proxies (Wave 8) can track daily adherence streaks and request 1-tap prescription refills; clinicians and pharmacists review refill requests on Clinic OS with automatic allergy/interaction context and approve or decline with audited clinical rationale.
> - **Upload files for this wave (from `browser-dev-package/upload/`):**
>   - **ChatGPT:** `00_MASTER_ENGINEERING_RULES.md` + `01_BACKEND_SQL_AND_RPC_CONTRACT.md`
>   - **Claude:** `00_MASTER_ENGINEERING_RULES.md` + `01_BACKEND_SQL_AND_RPC_CONTRACT.md` + `02_WEB_CLINIC_OS_AND_PATIENT_PORTAL_KIT.md`
>   - **Google AI Pro (Gemini):** `00_MASTER_ENGINEERING_RULES.md` + `01_BACKEND_SQL_AND_RPC_CONTRACT.md` + `03_FLUTTER_MOBILE_ARCHITECTURE_KIT.md`
> - **Save outputs into:**
>   - ChatGPT → `browser-dev-package/inbox/chatgpt.txt`
>   - Claude → `browser-dev-package/inbox/claude.txt`
>   - Gemini → `browser-dev-package/inbox/gemini.txt`

---

## LOCKED SHARED CONTRACT (ALL 4 ENGINES MUST MATCH THIS EXACTLY)

### New Tables (`20261202000221_prescription_refills_and_adherence.sql`)
1. **`public.prescription_refill_requests`**
   - `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`
   - `medication_request_id uuid NOT NULL REFERENCES public.medication_requests(id) ON DELETE CASCADE`
   - `patient_id uuid NOT NULL REFERENCES public.patients(id) ON DELETE CASCADE` (always resolved to `public.patient_root(...)`)
   - `facility_id uuid NOT NULL REFERENCES public.facilities(id) ON DELETE RESTRICT` (prescribing organization from `medication_requests.organization_id`, or explicit target facility if `organization_id` is NULL)
   - `requested_by uuid NOT NULL REFERENCES auth.users(id) ON DELETE RESTRICT`
   - `status text NOT NULL DEFAULT 'requested' CHECK (status IN ('requested', 'approved', 'declined', 'cancelled'))`
   - `patient_note_cipher bytea` (optional encrypted note via `authz.encrypt_phi`, max 500 chars plaintext)
   - `reviewed_by uuid REFERENCES auth.users(id) ON DELETE SET NULL`
   - `reviewed_at timestamptz`
   - `decision_note_cipher bytea` (optional encrypted clinician/pharmacist decision note via `authz.encrypt_phi`, max 500 chars plaintext; REQUIRED >= 5 chars when `decision = 'declined'`)
   - `created_at timestamptz NOT NULL DEFAULT now()`
   - `updated_at timestamptz NOT NULL DEFAULT now()`
   - Partial unique index: `idx_prescription_refill_open_uq ON public.prescription_refill_requests (medication_request_id) WHERE status = 'requested'` (prevents duplicate open refill requests for the same prescription!)
   - RLS enabled, NO direct client INSERT/UPDATE/DELETE grants, `authz.audit_row()` trigger (`AFTER INSERT OR UPDATE OR DELETE`), `authz.rate_limit_write()` trigger (`BEFORE INSERT OR UPDATE OR DELETE`).

2. **`public.medication_adherence_logs`**
   - `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`
   - `medication_request_id uuid NOT NULL REFERENCES public.medication_requests(id) ON DELETE CASCADE`
   - `patient_id uuid NOT NULL REFERENCES public.patients(id) ON DELETE CASCADE` (always `public.patient_root(...)`)
   - `logged_by uuid NOT NULL REFERENCES auth.users(id) ON DELETE RESTRICT`
   - `status text NOT NULL CHECK (status IN ('taken', 'skipped', 'delayed'))`
   - `taken_at timestamptz NOT NULL DEFAULT now()` (cannot be > 1 day in future or > 90 days in past)
   - `note_cipher bytea` (optional encrypted note via `authz.encrypt_phi`, max 300 chars)
   - `created_at timestamptz NOT NULL DEFAULT now()`
   - Index: `(patient_id, taken_at DESC)` and `(medication_request_id, taken_at DESC)`.
   - RLS enabled, NO direct client INSERT/UPDATE/DELETE grants, `authz.audit_row()` trigger, `authz.rate_limit_write()` trigger.

### Exact Live `public.medication_requests` Columns (Reference)
`id, patient_id, organization_id, encounter_id, prescriber_id, status ('active'|'completed'|'stopped'|'cancelled'|'entered-in-error'|...), intent, medication_code_system, medication_code_code, medication_code_display, note_cipher, dosage_instruction_narrative_cipher, authored_on, dose_quantity, dose_unit, route, frequency, duration_days, dispense_quantity, dispense_unit, refills_allowed, valid_until, priority, created_at, updated_at`.

### Exact 6 RPC Signatures & JSON Return Shapes (LOCKED)
1. **`public.api_request_prescription_refill(p_medication_request_id uuid, p_patient_note text DEFAULT NULL) RETURNS jsonb`**
   - Caller: authenticated active user who is patient self (`authz.is_patient_self(v_root)`) OR active proxy (`authz.is_patient_proxy(v_root)`).
   - Must validate `medication_requests` exists (0-leak: missing or unauthorized → `not_authorized`), `mr.status = 'active'` (else `invalid_state`), `mr.organization_id IS NOT NULL` (else `invalid_state`), no open `'requested'` refill already exists (else `already_requested`), `p_patient_note` trimmed length <= 500 (else `invalid_argument`).
   - Returns single Refill JSON object (shape below).
2. **`public.api_list_prescription_refills(p_patient_id uuid DEFAULT NULL, p_facility_id uuid DEFAULT NULL, p_status text DEFAULT NULL) RETURNS jsonb`**
   - Returns JSON array of Refill JSON objects ordered by `CASE WHEN status = 'requested' THEN 0 ELSE 1 END, created_at DESC`.
   - **Patient / Proxy mode (`p_facility_id IS NULL`):**
     - If `p_patient_id IS NULL`: resolves caller's own unmerged patient root (`patients.user_id = v_uid AND merged_into IS NULL`).
     - If `p_patient_id IS NOT NULL`: requires `authz.is_patient_self(v_root)` OR `authz.is_patient_proxy(v_root)` (0-leak `not_authorized`).
   - **Facility Staff mode (`p_facility_id IS NOT NULL`):**
     - Requires active `facility_memberships` at `p_facility_id` with role IN `('doctor', 'nurse', 'pharmacist', 'clinic_admin', 'hospital_admin')`.
     - Lists refills for `facility_id = p_facility_id` (optionally narrowed by `p_patient_id` after verifying `v_root` belongs to the query / access check) and optional `p_status`.
   - Emits AUDIT-02 `READ` audit row when cross-actor (proxy or facility staff) reads a specific patient's refills.
   - **Refill JSON object keys:**
     ```json
     {
       "id": "uuid",
       "medication_request_id": "uuid",
       "patient_id": "uuid",
       "patient_name": "Dev Patient",
       "facility_id": "uuid",
       "facility_name": "Wumi Dev Clinic",
       "medication_name": "Metformin 500 mg",
       "dose_summary": "500 mg · Twice daily",
       "refills_allowed": 2,
       "status": "requested",
       "patient_note": "Running low, 3 days remaining",
       "decision_note": null,
       "requested_by": "uuid",
       "requested_by_name": "Dev Patient",
       "reviewed_by": null,
       "reviewed_by_name": null,
       "reviewed_at": null,
       "created_at": "2026-12-02T...",
       "updated_at": "2026-12-02T..."
     }
     ```
3. **`public.api_review_prescription_refill(p_refill_request_id uuid, p_facility_id uuid, p_decision text, p_decision_note text DEFAULT NULL) RETURNS jsonb`**
   - Caller: active `facility_memberships` at `p_facility_id` with role IN `('doctor', 'pharmacist')` (0-leak `not_authorized` if not member or refill belongs to another facility / missing).
   - `p_decision` MUST be `'approved'` or `'declined'` (else `invalid_argument`).
   - Current row must have `status = 'requested'` (else `invalid_state`).
   - If `p_decision = 'declined'`, trimmed `p_decision_note` MUST be >= 5 chars (else `invalid_argument`).
   - Updates `status`, `reviewed_by = v_uid`, `reviewed_at = now()`, `decision_note_cipher`, `updated_at = now()`.
   - When `p_decision = 'approved'`, also increments `medication_requests.refills_allowed = COALESCE(refills_allowed, 0) + 1` (if `mr.status = 'active'`).
   - Returns updated Refill JSON object.
4. **`public.api_cancel_prescription_refill(p_refill_request_id uuid) RETURNS jsonb`**
   - Caller: `requested_by = v_uid` OR `authz.is_patient_self(v_root)` OR `authz.is_patient_proxy(v_root)` (0-leak `not_authorized`).
   - Current row must have `status = 'requested'` (else `invalid_state`).
   - Sets `status = 'cancelled'`, `updated_at = now()`. Returns updated Refill JSON object.
5. **`public.api_log_medication_adherence(p_medication_request_id uuid, p_status text, p_taken_at timestamptz DEFAULT now(), p_note text DEFAULT NULL) RETURNS jsonb`**
   - Caller: `authz.is_patient_self(v_root)` OR `authz.is_patient_proxy(v_root)` (0-leak `not_authorized`).
   - Validates `p_status IN ('taken', 'skipped', 'delayed')`, `p_taken_at` between `now() - interval '90 days'` and `now() + interval '1 day'`, trimmed `p_note` <= 300 chars, `mr.status = 'active'` (else `invalid_state`).
   - Returns `{ id, medication_request_id, patient_id, status, taken_at, note, created_at }`.
6. **`public.api_get_medication_adherence_summary(p_patient_id uuid DEFAULT NULL, p_days integer DEFAULT 30) RETURNS jsonb`**
   - Caller: `authz.is_patient_self(v_root)` OR `authz.is_patient_proxy(v_root)` OR `authz.has_patient_access(v_root, NULL)` (0-leak `not_authorized`).
   - `v_days := LEAST(GREATEST(COALESCE(p_days, 30), 7), 90)`.
   - Emits AUDIT-02 `READ` when `NOT v_is_self`.
   - Returns:
     ```json
     {
       "patient_id": "uuid",
       "window_days": 30,
       "total_logs": 6,
       "taken_count": 5,
       "skipped_count": 1,
       "delayed_count": 0,
       "adherence_rate_pct": 83,
       "current_streak_days": 3,
       "per_medication": [
         {
           "medication_request_id": "uuid",
           "medication_name": "Metformin 500 mg",
           "total_logs": 4,
           "taken_count": 4,
           "skipped_count": 0,
           "delayed_count": 0,
           "adherence_rate_pct": 100,
           "last_logged_at": "2026-12-02T...",
           "last_status": "taken"
         }
       ],
       "recent_logs": [
         {
           "id": "uuid",
           "medication_request_id": "uuid",
           "medication_name": "Metformin 500 mg",
           "status": "taken",
           "taken_at": "2026-12-02T...",
           "note": "With breakfast"
         }
       ]
     }
     ```

---

## PROMPT 1 — CHATGPT (Backend SQL Migration `0221` + Idempotent Demo Seed + pgTAP Suite)

> **Attach:** `00_MASTER_ENGINEERING_RULES.md`, `01_BACKEND_SQL_AND_RPC_CONTRACT.md`

```text
You are Wumi Health's Principal PostgreSQL Security Engineer.
Read the attached `00_MASTER_ENGINEERING_RULES.md` and `01_BACKEND_SQL_AND_RPC_CONTRACT.md` carefully.

Build **Wave 9 — Medication Adherence Tracking & Patient Prescription Refill Requests** (`Migration 0221`).

### Output Format (MANDATORY)
Output ONLY complete file blocks using exact `=== FILE: <repo-relative-path> ===` headers and `=== END FILE ===` footers (zero ellipses, zero placeholders):
1. `=== FILE: wumi-health/supabase/migrations/20261202000221_prescription_refills_and_adherence.sql ===`
2. `=== FILE: wumi-health/scripts/seed_wave9_demo.sql ===`
3. `=== FILE: wumi-health/supabase/tests/prescription_refills_and_adherence_test.sql ===`

### Exact Requirements
1. **Migration (`20261202000221_prescription_refills_and_adherence.sql`):**
   - Wrap in `BEGIN; ... COMMIT;`
   - Create `public.prescription_refill_requests` and `public.medication_adherence_logs` with exact columns, constraints, partial unique index `idx_prescription_refill_open_uq`, indexes, RLS enabled (SELECT policies for patient self / active proxy / authorized facility staff; NO client INSERT/UPDATE/DELETE grants), `authz.audit_row()` triggers (`AFTER INSERT OR UPDATE OR DELETE`), and `authz.rate_limit_write()` triggers (`BEFORE INSERT OR UPDATE OR DELETE`).
   - Encrypt free-text notes (`patient_note_cipher`, `decision_note_cipher`, `note_cipher`) using `authz.encrypt_phi(text)` and decrypt via `authz.decrypt_phi(bytea)`.
   - Implement ALL 6 `VOLATILE SECURITY DEFINER SET search_path = ''` RPCs with direct `PERFORM authz.rate_limit(...)`, `authz.is_active(v_uid)` checks, `public.patient_root(...)` resolution, 0-leak `not_authorized` refusals, `REVOKE ALL FROM PUBLIC, anon`, and `GRANT EXECUTE TO authenticated`:
     1. `public.api_request_prescription_refill(p_medication_request_id uuid, p_patient_note text DEFAULT NULL) RETURNS jsonb`
     2. `public.api_list_prescription_refills(p_patient_id uuid DEFAULT NULL, p_facility_id uuid DEFAULT NULL, p_status text DEFAULT NULL) RETURNS jsonb`
     3. `public.api_review_prescription_refill(p_refill_request_id uuid, p_facility_id uuid, p_decision text, p_decision_note text DEFAULT NULL) RETURNS jsonb`
     4. `public.api_cancel_prescription_refill(p_refill_request_id uuid) RETURNS jsonb`
     5. `public.api_log_medication_adherence(p_medication_request_id uuid, p_status text, p_taken_at timestamptz DEFAULT now(), p_note text DEFAULT NULL) RETURNS jsonb`
     6. `public.api_get_medication_adherence_summary(p_patient_id uuid DEFAULT NULL, p_days integer DEFAULT 30) RETURNS jsonb`
   - Exact live `public.medication_requests` columns: `id, patient_id, organization_id, encounter_id, prescriber_id, status, intent, medication_code_display, dose_quantity, dose_unit, route, frequency, duration_days, dispense_quantity, dispense_unit, refills_allowed, valid_until`.
   - Exact JSON shapes:
     - Refill object: `{ id, medication_request_id, patient_id, patient_name, facility_id, facility_name, medication_name, dose_summary, refills_allowed, status, patient_note, decision_note, requested_by, requested_by_name, reviewed_by, reviewed_by_name, reviewed_at, created_at, updated_at }`.
     - Adherence log object: `{ id, medication_request_id, patient_id, status, taken_at, note, created_at }`.
     - Adherence summary: `{ patient_id, window_days, total_logs, taken_count, skipped_count, delayed_count, adherence_rate_pct, current_streak_days, per_medication: [{ medication_request_id, medication_name, total_logs, taken_count, skipped_count, delayed_count, adherence_rate_pct, last_logged_at, last_status }], recent_logs: [{ id, medication_request_id, medication_name, status, taken_at, note }] }`.
   - `adherence_rate_pct`: `CASE WHEN total_logs = 0 THEN 0 ELSE ROUND((taken_count::numeric / total_logs::numeric) * 100)::int END`.
   - `current_streak_days`: consecutive UTC calendar days ending today (or yesterday if nothing logged today yet) where the patient has at least 1 `'taken'` log and 0 `'skipped'` logs on that day.
   - When `api_review_prescription_refill` approves (`p_decision = 'approved'`), set `status = 'approved'`, `reviewed_by = v_uid`, `reviewed_at = now()`, `decision_note_cipher`, AND increment `public.medication_requests.refills_allowed = COALESCE(refills_allowed, 0) + 1` (bypassing audit lock ONLY if needed, or letting audit trigger record cleanly — check `wumi.bypass_audit_lock` pattern from reference migrations).
   - Decline requires trimmed `p_decision_note` length >= 5 chars (else `invalid_argument`).
   - Keep `authz.is_active` inactive user test convention in mind: in `authz.user_coarse_roles`, inactive status is `'pending'` (not `'suspended'`).
   - Do NOT call `authz.*` functions directly while `ROLE authenticated` inside the pgTAP test (schema `authz` has no USAGE for `authenticated` — test via `public.api_*` RPCs or `pg_temp` `SECURITY DEFINER` helpers!).

2. **Demo Seed (`wumi-health/scripts/seed_wave9_demo.sql`):**
   - Strictly idempotent (safe when executed twice!).
   - Finds Dev Patient (`e0000000-0000-0000-0000-0000000000d1`)'s active `medication_requests` at Wumi Dev Clinic (`00000000-0000-0000-0000-0000000000c1`) (and if none exists yet in a bare reset, skips cleanly or checks `IF v_mr_id IS NOT NULL`).
   - Seeds:
     - 1 open `'requested'` refill request (note: `"3 days remaining before next follow-up visit"`)
     - 4 `'taken'` adherence logs across the past 4 days + 1 `'delayed'` log so the dashboard shows a real streak and adherence percentage.

3. **pgTAP Test Suite (`wumi-health/supabase/tests/prescription_refills_and_adherence_test.sql`):**
   - `BEGIN; ... ROLLBACK;` with exact `SELECT plan(N);` (aim for 55–65 thorough assertions!).
   - Test: schema/RLS/audit/write-rate triggers, `SECURITY DEFINER` + `search_path = ''` + `REVOKE/GRANT`, anon/unauth/inactive (`authz.user_coarse_roles.status = 'pending'`) refusals, patient self request refill + duplicate open refill blocked (`already_requested`), active family proxy requests refill & logs adherence for dependent, stranger 0-leak `not_authorized`, nurse/receptionist refused on `api_review_prescription_refill`, cross-facility doctor refused, clinic doctor declines without note (`invalid_argument`), doctor declines with note, patient re-requests after decline, pharmacist/doctor approves + verifies `medication_requests.refills_allowed` incremented by +1, patient cancels own open refill, double-review refused (`invalid_state`), adherence log date/status validation, adherence summary math (`adherence_rate_pct`, `current_streak_days`, `per_medication`, `recent_logs`), and AUDIT-02 cross-actor `READ` logging!
```

---

## PROMPT 2 — CLAUDE (Web Clinic OS Refill Queue + Patient Adherence & Refill UI + Playwright E2E)

> **Attach:** `00_MASTER_ENGINEERING_RULES.md`, `01_BACKEND_SQL_AND_RPC_CONTRACT.md`, `02_WEB_CLINIC_OS_AND_PATIENT_PORTAL_KIT.md`

```text
You are Wumi Health's Staff Frontend & Design Systems Engineer.
Read the attached `00_MASTER_ENGINEERING_RULES.md`, `01_BACKEND_SQL_AND_RPC_CONTRACT.md`, and `02_WEB_CLINIC_OS_AND_PATIENT_PORTAL_KIT.md`.

Build the Web UI components, Server Actions, and Playwright E2E spec for **Wave 9 — Medication Adherence Tracking & Patient Prescription Refill Requests** (`Migration 0221`).

### Strict Constitution 07 & Repo Rules
- ZERO raw hex colors (`#...`), `rgb()`, or Tailwind palette classes (`bg-emerald-500`, `text-slate-400`, etc.) — use ONLY semantic tokens from `globals.css` (`bg-[var(--surface)]`, `bg-[var(--surface-2)]`, `text-[var(--ink)]`, `text-[var(--ink-muted)]`, `border-[var(--line)]`, `bg-[var(--accent)]`, `text-[var(--accent-ink)]`, `var(--success)`, `var(--warning)`, `var(--danger)`).
- ZERO `<svg><title>` (causes React 19 Hydration Error `#418`).
- ALL modals MUST render via `createPortal(..., document.body)` with Escape + backdrop close and accessible `role="dialog" aria-modal="true"`.
- ZERO PHI in `console.*`.
- Use `<StatusBadge />` from `@/components/ui/status-badge`, `lucide-react` icons, and `tabular-nums` for counts/streaks/percentages.
- Must pass 4-theme (`dark`, `light`, `sky`, `navy`) `axe-core` WCAG 2.2 AA with 0 violations and zero 390px mobile horizontal overflow.

### Output Format (MANDATORY)
Output ONLY complete file blocks using exact `=== FILE: <repo-relative-path> ===` headers and `=== END FILE ===` footers (zero ellipses, zero placeholders):
1. `=== FILE: wumi-platform/apps/hospital-web/src/app/(patient)/patient/medications/actions.ts ===`
2. `=== FILE: wumi-platform/apps/hospital-web/src/components/patient/patient-refills-and-adherence.tsx ===`
3. `=== FILE: wumi-platform/apps/hospital-web/src/components/refill-requests-panel.tsx ===`
4. `=== FILE: wumi-platform/apps/hospital-web/tests/prescription-refills.spec.ts ===`

### Locked Backend RPC Contract (Migration `0221`)
- `api_request_prescription_refill({ p_medication_request_id, p_patient_note })`
- `api_list_prescription_refills({ p_patient_id, p_facility_id, p_status })` → array of `{ id, medication_request_id, patient_id, patient_name, facility_id, facility_name, medication_name, dose_summary, refills_allowed, status: 'requested'|'approved'|'declined'|'cancelled', patient_note, decision_note, requested_by, requested_by_name, reviewed_by, reviewed_by_name, reviewed_at, created_at, updated_at }`
- `api_review_prescription_refill({ p_refill_request_id, p_facility_id, p_decision: 'approved'|'declined', p_decision_note })` (declined requires >= 5 chars note)
- `api_cancel_prescription_refill({ p_refill_request_id })`
- `api_log_medication_adherence({ p_medication_request_id, p_status: 'taken'|'skipped'|'delayed', p_taken_at, p_note })`
- `api_get_medication_adherence_summary({ p_patient_id, p_days })` → `{ patient_id, window_days, total_logs, taken_count, skipped_count, delayed_count, adherence_rate_pct, current_streak_days, per_medication: [...], recent_logs: [...] }`

### Exact Component Specifications
1. **`src/app/(patient)/patient/medications/actions.ts`** (`"use server"`):
   - Export `requestPrescriptionRefillAction(prevState, formData)`, `cancelPrescriptionRefillAction(prevState, formData)`, and `logMedicationAdherenceAction(prevState, formData)`.
   - Use `createClient()` from `@/lib/supabase/server`, `refusal(error.message)` from `@/lib/errors`, and `revalidatePath('/patient/medications')`, `revalidatePath('/patient')`, `revalidatePath('/pharmacy')`, `revalidatePath('/worklist')`.
2. **`src/components/patient/patient-refills-and-adherence.tsx`** (`"use client"`):
   - Props:
     - `activeMedications: Array<{ id: string; name: string; doseSummary?: string | null; refillsAllowed?: number | null }>`
     - `refills: PrescriptionRefillItem[]`
     - `adherence: MedicationAdherenceSummary | null`
   - Renders two clean cards:
     - **Adherence Pulse Card**: 30-day adherence percentage (`tabular-nums`), current streak days badge, taken/delayed/skipped pill counts, and per-medication 1-tap **"Log taken"** / **"Skipped"** / **"Delayed"** quick buttons wired to `logMedicationAdherenceAction` (with inline toast/status confirmation and disabled pending state).
     - **Prescription Refills Card**: Active medications with 1-click **"Request refill"** button (opens a `createPortal` modal for optional patient note <= 500 chars; disables button when an open `'requested'` refill already exists for that medication) + Refill history list with `<StatusBadge />`, clinician decision note, and **"Cancel request"** button on open `'requested'` items.
3. **`src/components/refill-requests-panel.tsx`** (`"use client"`):
   - Props: `facilityId: string`, `refills: PrescriptionRefillItem[]`, `canReview: boolean`, `onReviewAction: (prevState, formData) => Promise<ActionResult>` (we will pass a server action from `/pharmacy/actions.ts` and `/patients/[id]/actions.ts`).
   - Renders clinic/pharmacy **Refill Requests Queue** (open `'requested'` items first with patient name, medication, dose summary, refills allowed, patient note; plus collapsible/compact recent decisions).
   - When `canReview` is true and `status === 'requested'`, renders **Approve refill (+1)** button and **Decline** inline form requiring >= 5 char clinical reason (`p_decision_note`).
4. **`tests/prescription-refills.spec.ts`**:
   - Follows exact Playwright patterns from `02_WEB_CLINIC_OS_AND_PATIENT_PORTAL_KIT.md` (login helpers, Demo TOTP Fill & Verify, finite-animation settlement before `AxeBuilder`).
   - Tests:
     1. Patient logs in → visits `/patient/medications` → sees Adherence Pulse card + logs a `"Taken"` check-in → verifies updated state & zero console errors.
     2. Patient requests a refill (or sees seeded open refill) → Doctor/Pharmacist logs in → visits `/pharmacy` (or `/worklist`) → approves or reviews refill request cleanly.
     3. Runs 4-theme (`dark`, `light`, `sky`, `navy`) `AxeBuilder` WCAG 2.2 AA scan on `/patient/medications` with zero violations.
```

---

## PROMPT 3 — GOOGLE AI PRO / GEMINI (Flutter Mobile Adherence & Refills Wallet + Unit & 360×640 Widget Tests)

> **Attach:** `00_MASTER_ENGINEERING_RULES.md`, `01_BACKEND_SQL_AND_RPC_CONTRACT.md`, `03_FLUTTER_MOBILE_ARCHITECTURE_KIT.md`

```text
You are Wumi Health's Senior Flutter & Dart Engineer (Flutter 3.44 / Dart 3.11 / Riverpod 3).
Read the attached `00_MASTER_ENGINEERING_RULES.md`, `01_BACKEND_SQL_AND_RPC_CONTRACT.md`, and `03_FLUTTER_MOBILE_ARCHITECTURE_KIT.md`.

### CRITICAL COPY-SAFETY FORMATTING RULE (MUST FOLLOW!)
Wrap your ENTIRE response inside ONE SINGLE outer fenced `text` code block (using four backticks ```` ````text ```` at the very start and ```` ```` ```` at the very end) so the browser NEVER strips Dart `<Generic>` angle brackets or mangles underscores/URLs! Inside that single block, separate files using ONLY `=== FILE: <path> ===` and `=== END FILE ===` markers (NO inner triple-backtick fences!).

Build **Wave 9 — Flutter Mobile Medication Adherence & Prescription Refills Parity** (`Migration 0221`).

### Output Files (5 complete files, zero ellipses)
1. `wumi-health/lib/features/refills/refill_models.dart`
2. `wumi-health/lib/features/refills/refill_repository.dart`
3. `wumi-health/lib/features/refills/refill_providers.dart`
4. `wumi-health/lib/features/refills/widgets/adherence_and_refills_card.dart`
5. `wumi-health/test/features/refills/refills_and_adherence_test.dart`

### Locked Backend RPC Contract (`20261202000221_prescription_refills_and_adherence.sql`)
- `api_request_prescription_refill`: params `{ 'p_medication_request_id': id, 'p_patient_note': note }` → Refill JSON
- `api_list_prescription_refills`: params `{ 'p_patient_id': patientId, 'p_facility_id': facilityId, 'p_status': status }` → List of Refill JSON
- `api_review_prescription_refill`: params `{ 'p_refill_request_id': id, 'p_facility_id': facilityId, 'p_decision': decision, 'p_decision_note': note }` → Refill JSON
- `api_cancel_prescription_refill`: params `{ 'p_refill_request_id': id }` → Refill JSON
- `api_log_medication_adherence`: params `{ 'p_medication_request_id': id, 'p_status': status, 'p_taken_at': iso, 'p_note': note }` → Log JSON
- `api_get_medication_adherence_summary`: params `{ 'p_patient_id': patientId, 'p_days': days }` → `{ patient_id, window_days, total_logs, taken_count, skipped_count, delayed_count, adherence_rate_pct, current_streak_days, per_medication: [...], recent_logs: [...] }`
- Refill JSON keys: `id, medication_request_id, patient_id, patient_name, facility_id, facility_name, medication_name, dose_summary, refills_allowed, status, patient_note, decision_note, requested_by, requested_by_name, reviewed_by, reviewed_by_name, reviewed_at, created_at, updated_at`.

### Exact Flutter Requirements (Constitution 07)
1. **ZERO** raw `Color(0x...)` or `Colors.*` palette literals in `lib/features/` (use `Theme.of(context).colorScheme` and `Theme.of(context).extension<WumiColors>()`), **ZERO** `print()` / `debugPrint()` with PHI, **ZERO** `.vercel.app` URLs.
2. `AdherenceAndRefillsCard`:
   - `ConsumerStatefulWidget` with `bool silentOnError = false` and `EdgeInsetsGeometry? margin`.
   - Wrapped in `WumiAnimatedEntrance`.
   - Shows 30-day adherence percentage, streak days badge, recent dose check-in action buttons (`Taken` / `Skipped` / `Delayed` for active medications from `per_medication`), and open/recent prescription refill requests with **Request Refill** bottom sheet and **Cancel** button on `'requested'` items.
   - Zero RenderFlex overflow at `360×640` in BOTH Dark and Light themes!
3. **`refills_and_adherence_test.dart`** (aim for 14+ tests):
   - Model parsing tests (`PrescriptionRefill.fromJson`, `MedicationAdherenceSummary.fromJson`, `AdherenceLogEntry.fromJson`, status helpers, streak/percentage formatting).
   - Widget tests for `AdherenceAndRefillsCard` in BOTH Dark & Light themes at `360×640` (`ValueKey<Brightness>(brightness)` on `ProviderScope`), testing populated state, empty state, `silentOnError: true`, 1-tap adherence check-in callback, and refill cancel callback!
```

---

## PROMPT 4 — ANTIGRAVITY (Autonomous Parallel Track — Running RIGHT NOW While Your 3 Browsers Run Wave 9!)

> **Antigravity executes this automatically right now — zero waiting!**
> 1. Complete **Wave 8A (Web `/patient/family` + `PatientShell` nav + `family-proxy-care.spec.ts` + 4-theme WCAG 2.2 AA)** and **Wave 8B (Flutter `lib/features/family/` + `patient_home_screen.dart` + `demo-seed-rich.sql` Section 17)**.
> 2. Run full **116-file / 2,126+ assertion pgTAP suite** + double `demo-prepare.sh` idempotency check.
> 3. Commit & push both repos (`Ayazx/WUMI-V1.01` + `Ayazx/WUMI-Platform`) to `main` and deploy **`https://app.wumihealth.com`** to Vercel production.
> 4. Capture & visually inspect fresh 2× Retina screenshot **`24-patient-family-care.png`** (`/patient/family` showing `Amina Patient` + caregivers delegation panel).
> 5. Sync **`vault/04_decks/wumi_global_deck_v5.{html,pdf}`** (exact 14 pages) to live Wave 8 CI counts (`3,500+` CI tests, `2,126+` DB assertions, `1,108+` Flutter tests), refresh `browser-dev-package/upload/`, and update `SESSION_STATE.md` & `LOGS.md`.
