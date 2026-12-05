# WAVE 5 — 3 PARALLEL BROWSER DEV PROMPTS (LOCKED SHARED CONTRACT FOR MIGRATION `0217`)

> All 3 browser AIs (**ChatGPT**, **Claude**, **Gemini**) share the **EXACT SAME `0217` SQL/JSON contract below**, so you can paste all 3 prompts at the exact same moment and get 3× parallel engineering output!
> When each finishes, copy its full response into:
> - `browser-dev-package/inbox/chatgpt.txt`
> - `browser-dev-package/inbox/claude.txt`
> - `browser-dev-package/inbox/gemini.txt`
> Then tell Antigravity: **"apply browser inbox & verify"**!

---

## SHARED LOCKED CONTRACT — MIGRATION `20261202000217_chronic_care_plans.sql`

**Table:** `public.chronic_care_plans`
- `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`
- `patient_id uuid NOT NULL REFERENCES public.patients(id)`
- `facility_id uuid NOT NULL REFERENCES public.facilities(id)`
- `authored_by uuid NOT NULL REFERENCES auth.users(id)`
- `title text NOT NULL` (e.g. `"Type 2 Diabetes Glycemic Control"`, `"Hypertension Blood Pressure Target"`)
- `condition_code text` (ICD-10 e.g. `'E11.9'`, `'I10'`)
- `category text NOT NULL CHECK (category IN ('diabetes', 'hypertension', 'cardiac', 'respiratory', 'renal', 'maternal', 'general'))`
- `status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'on_hold', 'completed', 'cancelled'))`
- `target_metric text NOT NULL` (e.g. `'HbA1c'`, `'Systolic BP'`, `'Fasting Glucose'`, `'Weight'`)
- `target_value text NOT NULL` (e.g. `'< 7.0 %'`, `'< 130/80 mmHg'`)
- `current_value text` (latest clinician/patient logged progress e.g. `'6.7 %'`, `'124/79 mmHg'`)
- `review_interval_days integer NOT NULL DEFAULT 30 CHECK (review_interval_days BETWEEN 7 AND 365)`
- `next_review_date date NOT NULL`
- `care_instructions text NOT NULL` (≥10 chars)
- `created_at timestamptz NOT NULL DEFAULT now()`, `updated_at timestamptz NOT NULL DEFAULT now()`

**4 Exact RPCs:**
1. `public.api_create_care_plan(p_patient_id uuid, p_facility_id uuid, p_title text, p_category text, p_target_metric text, p_target_value text, p_care_instructions text, p_condition_code text DEFAULT NULL, p_current_value text DEFAULT NULL, p_review_interval_days integer DEFAULT 30, p_next_review_date date DEFAULT NULL) RETURNS uuid`
2. `public.api_list_patient_care_plans(p_patient_id uuid, p_facility_id uuid DEFAULT NULL) RETURNS jsonb` — returns JSONB array of plan objects with keys: `id, patient_id, facility_id, facility_name, authored_by_name, title, condition_code, category, status, target_metric, target_value, current_value, review_interval_days, next_review_date, care_instructions, is_overdue, created_at, updated_at`.
3. `public.api_list_my_care_plans() RETURNS jsonb` — patient self-read returning the exact same JSONB object array shape for caller's own patient row (or `'[]'::jsonb`).
4. `public.api_update_care_plan(p_plan_id uuid, p_facility_id uuid, p_status text DEFAULT NULL, p_current_value text DEFAULT NULL, p_next_review_date date DEFAULT NULL, p_care_instructions text DEFAULT NULL) RETURNS jsonb` — returns updated JSONB plan object.

---

## TAB 1 — PASTE INTO CHATGPT (SQL Migration `0217` + Demo Seed + 20+ pgTAP Tests)
**Upload files:** `00_MASTER_ENGINEERING_RULES.md` + `01_BACKEND_SQL_AND_RPC_CONTRACT.md`

```text
You are the Principal Postgres & Security Engineer for Wumi Health.
Follow every rule in 00_MASTER_ENGINEERING_RULES.md and match the exact style of 20261202000216_clinical_referrals.sql in 01_BACKEND_SQL_AND_RPC_CONTRACT.md.

Build the Chronic Care Plans backend (Migration 0217) using the EXACT locked table & 4-RPC contract:
1. wumi-health/supabase/migrations/20261202000217_chronic_care_plans.sql
   - Table public.chronic_care_plans with RLS + FORCE RLS + REVOKE ALL + SELECT policy (patient self via authz.is_patient_self(patient_id) OR authorized facility staff via authz.has_facility_access(facility_id))
   - Attach BOTH authz.audit_row() AFTER trigger AND authz.rate_limit_write() BEFORE trigger
   - Implement all 4 VOLATILE SECURITY DEFINER SET search_path = '' RPCs:
     * api_create_care_plan(p_patient_id, p_facility_id, p_title, p_category, p_target_metric, p_target_value, p_care_instructions, p_condition_code, p_current_value, p_review_interval_days, p_next_review_date) RETURNS uuid
     * api_list_patient_care_plans(p_patient_id, p_facility_id) RETURNS jsonb (includes computed boolean is_overdue: status = 'active' AND next_review_date < CURRENT_DATE; supports treating clinicians via authz.has_patient_access(v_root, 'encounters') OR patient self!)
     * api_list_my_care_plans() RETURNS jsonb
     * api_update_care_plan(p_plan_id, p_facility_id, p_status, p_current_value, p_next_review_date, p_care_instructions) RETURNS jsonb
   - Each RPC MUST call PERFORM authz.rate_limit(...) directly in its body and REVOKE ALL FROM PUBLIC, anon; GRANT EXECUTE TO authenticated.
2. wumi-health/supabase/tests/chronic_care_plans_test.sql
   - Complete pgTAP suite (20+ assertions) testing schema, unauthenticated refusal, cross-tenant refusal, invalid category/status/interval refusal, create -> list -> update -> complete lifecycle, overdue flag, and patient self-read via api_list_my_care_plans().

Emit COMPLETE files using the exact === FILE: path === ... === END FILE === format. Zero ellipses, zero placeholders.
```

---

## TAB 2 — PASTE INTO CLAUDE (Next.js 16 Web Clinic OS + Patient Portal Care Plans UI + E2E)
**Upload files:** `00_MASTER_ENGINEERING_RULES.md` + `01_BACKEND_SQL_AND_RPC_CONTRACT.md` + `02_WEB_CLINIC_OS_AND_PATIENT_PORTAL_KIT.md`

```text
You are the Principal Frontend & Clinical UX Engineer for Wumi Health (Next.js 16, React 19, Tailwind v4).
Strictly obey ALL rules in 00_MASTER_ENGINEERING_RULES.md (zero raw hex/palette literals outside globals.css, zero <svg><title>, createPortal(..., document.body) for modals, zero PHI console logs, 4-theme WCAG 2.2 AA contrast).

Using the EXACT locked Migration 0217 RPC signatures (api_create_care_plan, api_list_patient_care_plans, api_list_my_care_plans, api_update_care_plan), create these 4 standalone, drop-in files:

1. wumi-platform/apps/hospital-web/src/components/care-plan-modal.tsx
   - Client modal ("New Care Plan" trigger + createPortal dialog with role="dialog", aria-modal="true", Escape close, focus restore).
   - Fields: Title, Category (diabetes/hypertension/cardiac/respiratory/renal/maternal/general), Condition ICD-10 (optional), Target Metric (e.g. HbA1c, Systolic BP), Target Value, Current Value, Review Interval Days (7-365), Next Review Date, Care Instructions (>=10 chars).
   - Calls an onSubmit Server Action passed via props; shows inline semantic error banner on failure.

2. wumi-platform/apps/hospital-web/src/components/care-plans-panel.tsx
   - Displays a patient's active & completed Chronic Care Plans for clinicians (with category badge, Target vs Current metric display in tabular-nums, Overdue warning badge when is_overdue=true, Next Review Date, quick status actions: Update Progress / Complete / Put On Hold wired via Server Action callback props).
   - 100% semantic tokens, crisp empty state, <MotionEnter> animation.

3. wumi-platform/apps/hospital-web/src/components/patient/patient-care-plans-card.tsx
   - Patient-facing read-only Care Plans & Goals tracker card for /patient and /patient/records (shows active goals, current vs target progress pill, next review countdown, clinician care instructions, facility attribution).

4. wumi-platform/apps/hospital-web/tests/care-plans.spec.ts
   - Playwright E2E spec testing clinician creating a Diabetes Care Plan on Dev Patient (/patients/e0000000-0000-0000-0000-0000000000d1), updating current value, verifying it appears in patient@wumihealth.dev's Patient Portal (/patient), and verifying 0 axe-core WCAG 2.2 AA violations.

Emit COMPLETE files using the exact === FILE: path === ... === END FILE === format. Zero ellipses, zero raw hex, zero <svg><title>.
```

---

## TAB 3 — PASTE INTO GOOGLE AI PRO / GEMINI (Flutter Mobile Care Plans + Allergy Guard Parity)
**Upload files:** `00_MASTER_ENGINEERING_RULES.md` + `01_BACKEND_SQL_AND_RPC_CONTRACT.md` + `03_FLUTTER_MOBILE_ARCHITECTURE_KIT.md`

```text
You are the Principal Flutter Mobile Engineer for Wumi Health (Flutter 3.44 / Dart 3.11 / Riverpod 3).
Strictly obey ALL rules in 00_MASTER_ENGINEERING_RULES.md and match lib/features/referrals/ in 03_FLUTTER_MOBILE_ARCHITECTURE_KIT.md:
- ZERO Color(0x...) raw hex literals in lib/features/ (use Theme.of(context).colorScheme & WumiColors).
- ZERO print() calls.
- Wrap panels in WumiAnimatedEntrance (lib/core/motion/wumi_motion.dart).
- Support silentOnError: true on home/worklist panels and verify 360x640 mobile viewport overflow-free rendering.

Build COMPLETE, analyzer-clean Flutter mobile parity for BOTH Chronic Care Plans (Migration 0217) AND Real-Time Prescribing Allergy Cross-Reactivity Safety:

1. wumi-health/lib/features/care_plans/care_plan_models.dart
   - Typed null-safe ClinicalCarePlan model matching the exact 0217 JSONB envelope (id, patientId, facilityId, facilityName, authoredByName, title, conditionCode, category, status, targetMetric, targetValue, currentValue, reviewIntervalDays, nextReviewDate, careInstructions, isOverdue, createdAt, updatedAt) + CarePlanCategory & CarePlanStatus enums.
2. wumi-health/lib/features/care_plans/care_plan_repository.dart
   - Wraps api_create_care_plan, api_list_patient_care_plans, api_list_my_care_plans, api_update_care_plan via SupabaseClient.
3. wumi-health/lib/features/care_plans/care_plan_providers.dart
   - Riverpod providers: carePlanRepositoryProvider, myCarePlansProvider, patientCarePlansProvider.
4. wumi-health/lib/features/care_plans/widgets/care_plans_card.dart
   - PatientCarePlansCard (for PatientHomeScreen, with silentOnError: true, target vs current goal chips, overdue warning badge, WumiAnimatedEntrance) + CreateCarePlanSheet modal bottom sheet for clinicians.
5. wumi-health/lib/features/clinician/data/prescription_safety_checker.dart
   - Pure Dart clinical prescribing safety engine matching our web engine: detects direct allergy matches + 5 cross-reactivity classes (beta-lactam/Penicillin, Sulfa/Sulfonamide, NSAID/Aspirin, Cephalosporin, Macrolide) + duplicate generic active therapy!
6. wumi-health/test/features/care_plans/care_plans_and_safety_test.dart
   - Comprehensive unit + 360x640 light/dark widget tests covering CarePlan JSON parsing, PatientCarePlansCard rendering with zero overflow, and all 5 allergy cross-reactivity + duplicate therapy test cases.

Emit COMPLETE files using the exact === FILE: path === ... === END FILE === format. Zero ellipses, zero raw hex, zero print().
```
