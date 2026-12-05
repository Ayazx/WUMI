# WAVE 6 — NON-STOP 3-ENGINE PARALLEL PROMPTS (CHATGPT · CLAUDE · ANTIGRAVITY)

**Feature Wave:** **Patient ↔ Clinic Asynchronous Care Messaging & EPI / WHO Immunization Registry**  
**Migration:** `20261202000218_care_messaging_and_immunizations.sql`  
**Zero-Wait Parallelism:** All 3 engines share the exact locked contract below — run **ChatGPT** and **Claude** in your browser RIGHT NOW while **Antigravity** finishes shipping Wave 5 (`0217`) and builds Flutter Wave 6 parity!

---

## FILES TO UPLOAD / REFRESH IN YOUR BROWSER PROJECTS
Re-upload these freshly updated files from `/Users/mac/Founder-OS/WUMI/browser-dev-package/upload/`:
- **Into ChatGPT:** `00_MASTER_ENGINEERING_RULES.md` + `01_BACKEND_SQL_AND_RPC_CONTRACT.md` *(freshly updated with Migration `0217`!)*
- **Into Claude:** `00_MASTER_ENGINEERING_RULES.md` + `01_BACKEND_SQL_AND_RPC_CONTRACT.md` + `02_WEB_CLINIC_OS_AND_PATIENT_PORTAL_KIT.md` *(freshly updated with Care Plans components!)*

*(Tip: Clear `browser-dev-package/inbox/chatgpt.txt` and `browser-dev-package/inbox/claude.txt` before pasting Wave 6 outputs so `apply-inbox.mjs` applies only Wave 6!)*

---

## SHARED LOCKED CONTRACT — MIGRATION `20261202000218_care_messaging_and_immunizations.sql`

### 1. Table `public.care_messages`
- `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`
- `patient_id uuid NOT NULL REFERENCES public.patients(id)`
- `facility_id uuid NOT NULL REFERENCES public.facilities(id)`
- `sender_user_id uuid NOT NULL REFERENCES auth.users(id)`
- `sender_role text NOT NULL CHECK (sender_role IN ('patient', 'clinician', 'nurse', 'pharmacist', 'lab', 'admin'))`
- `category text NOT NULL DEFAULT 'general' CHECK (category IN ('general', 'follow_up', 'lab_question', 'medication', 'appointment'))`
- `body text NOT NULL CHECK (char_length(btrim(body)) BETWEEN 2 AND 2000)`
- `reply_to_id uuid REFERENCES public.care_messages(id)`
- `read_by_patient_at timestamptz`
- `read_by_facility_at timestamptz`
- `created_at timestamptz NOT NULL DEFAULT now()`

### 2. Table `public.patient_immunizations`
- `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`
- `patient_id uuid NOT NULL REFERENCES public.patients(id)`
- `facility_id uuid NOT NULL REFERENCES public.facilities(id)`
- `recorded_by uuid NOT NULL REFERENCES auth.users(id)`
- `vaccine_code text NOT NULL` (WHO/CVX e.g. `'CVX-08'` HepB, `'CVX-19'` BCG, `'CVX-03'` MMR, `'CVX-190'` Typhoid TCV, `'CVX-141'` Influenza, `'CVX-115'` Tdap, `'CVX-208'` COVID-19)
- `vaccine_name text NOT NULL`
- `dose_number integer NOT NULL DEFAULT 1 CHECK (dose_number BETWEEN 1 AND 10)`
- `administered_on date NOT NULL`
- `lot_number text`
- `site text CHECK (site IS NULL OR site IN ('left_deltoid', 'right_deltoid', 'left_thigh', 'right_thigh', 'oral', 'other'))`
- `next_due_date date`
- `notes text`
- `status text NOT NULL DEFAULT 'completed' CHECK (status IN ('completed', 'entered-in-error'))`
- `created_at timestamptz NOT NULL DEFAULT now()`, `updated_at timestamptz NOT NULL DEFAULT now()`

### 3. Five Exact RPC Signatures
1. `public.api_send_care_message(p_patient_id uuid, p_facility_id uuid, p_body text, p_category text DEFAULT 'general', p_reply_to_id uuid DEFAULT NULL) RETURNS uuid`
2. `public.api_list_care_messages(p_patient_id uuid DEFAULT NULL, p_facility_id uuid DEFAULT NULL, p_limit integer DEFAULT 50) RETURNS jsonb`
   - Returns JSONB array ordered chronologically ASC (`id, patient_id, facility_id, facility_name, sender_user_id, sender_name, sender_role, category, body, reply_to_id, read_by_patient_at, read_by_facility_at, is_mine, created_at`).
3. `public.api_mark_care_messages_read(p_patient_id uuid, p_facility_id uuid) RETURNS integer`
4. `public.api_record_immunization(p_patient_id uuid, p_facility_id uuid, p_vaccine_code text, p_vaccine_name text, p_dose_number integer, p_administered_on date, p_lot_number text DEFAULT NULL, p_site text DEFAULT NULL, p_next_due_date date DEFAULT NULL, p_notes text DEFAULT NULL) RETURNS uuid`
5. `public.api_list_patient_immunizations(p_patient_id uuid DEFAULT NULL) RETURNS jsonb`
   - When `p_patient_id IS NULL`: resolves caller's own patient row (`auth.uid()`).
   - Returns JSONB array ordered by `administered_on DESC` (`id, patient_id, facility_id, facility_name, recorded_by_name, vaccine_code, vaccine_name, dose_number, administered_on, lot_number, site, next_due_date, notes, status, is_due_soon, is_overdue, created_at`).

---

## PROMPT 1 — PASTE INTO CHATGPT (SQL Migration `0218` + Demo Seed + 35+ pgTAP Tests)

```text
You are the Principal Postgres & Zero-Trust Security Engineer for Wumi Health.
Follow EVERY invariant in 00_MASTER_ENGINEERING_RULES.md and match the exact style of 20261202000216_clinical_referrals.sql and 20261202000217_chronic_care_plans.sql in 01_BACKEND_SQL_AND_RPC_CONTRACT.md.

Build Wave 6 (Patient <-> Clinic Care Messaging & WHO/EPI Immunization Registry) using the EXACT locked contract:

1. wumi-health/supabase/migrations/20261202000218_care_messaging_and_immunizations.sql
   - Create BOTH tables: public.care_messages and public.patient_immunizations with all columns, CHECK constraints, and covering indexes.
   - Enable RLS + FORCE ROW LEVEL SECURITY + REVOKE ALL FROM PUBLIC, anon, authenticated + GRANT SELECT TO authenticated + fail-closed SELECT policies on BOTH tables (patient self via authz.is_patient_self(patient_id) OR authorized facility staff via authz.has_facility_access(facility_id)).
   - Attach BOTH authz.audit_row() AFTER triggers AND authz.rate_limit_write() BEFORE triggers on BOTH tables (mandatory for audit_trigger_gate_test.sql and write-rate gates!).
   - Implement ALL 5 VOLATILE SECURITY DEFINER SET search_path = '' RPCs, each calling PERFORM authz.rate_limit(...) directly in its body and REVOKE ALL FROM PUBLIC, anon; GRANT EXECUTE TO authenticated:
     * api_send_care_message(p_patient_id uuid, p_facility_id uuid, p_body text, p_category text DEFAULT 'general', p_reply_to_id uuid DEFAULT NULL) RETURNS uuid
       - Allow patient self (when patient has an active consent or existing encounter at p_facility_id; auto-stamps read_by_patient_at = now(), sender_role = 'patient') OR active facility staff with encounter.write / appointment.manage / medication_dispense.write / diagnostic_report.write / staff.manage AND authz.has_patient_access(v_root, 'encounters') (auto-stamps read_by_facility_at = now(), maps role to clinician/nurse/pharmacist/lab/admin).
       - Reject empty/too-long body or invalid category with 'invalid_argument'; reject unauthorized/foreign with 0-leak 'not_authorized'.
     * api_list_care_messages(p_patient_id uuid DEFAULT NULL, p_facility_id uuid DEFAULT NULL, p_limit integer DEFAULT 50) RETURNS jsonb
       - When p_patient_id IS NULL, resolves caller's own patient row.
       - Supports patient self (optionally filtered by p_facility_id) OR authorized facility staff (requires p_facility_id with authz.has_facility_access + authz.has_patient_access(v_root, 'encounters')).
       - Clamp p_limit BETWEEN 1 AND 200; return chronological ASC array with exact keys: id, patient_id, facility_id, facility_name, sender_user_id, sender_name, sender_role, category, body, reply_to_id, read_by_patient_at, read_by_facility_at, is_mine, created_at.
     * api_mark_care_messages_read(p_patient_id uuid, p_facility_id uuid) RETURNS integer
       - Marks unread messages from the opposite side as read (patient sets read_by_patient_at; staff sets read_by_facility_at) and returns updated row count.
     * api_record_immunization(p_patient_id uuid, p_facility_id uuid, p_vaccine_code text, p_vaccine_name text, p_dose_number integer, p_administered_on date, p_lot_number text DEFAULT NULL, p_site text DEFAULT NULL, p_next_due_date date DEFAULT NULL, p_notes text DEFAULT NULL) RETURNS uuid
       - Requires active staff at p_facility_id with encounter.write (or staff.manage) AND authz.has_patient_access(v_root, 'encounters').
       - Validate administered_on <= CURRENT_DATE + 1 and next_due_date IS NULL OR next_due_date >= administered_on.
     * api_list_patient_immunizations(p_patient_id uuid DEFAULT NULL) RETURNS jsonb
       - When p_patient_id IS NULL, resolves caller's own patient row.
       - Allows patient self, proxy, or treating staff via authz.has_patient_access(v_root, 'encounters').
       - Exclude status = 'entered-in-error'. Compute booleans: is_overdue (next_due_date IS NOT NULL AND next_due_date < CURRENT_DATE), is_due_soon (next_due_date IS NOT NULL AND next_due_date BETWEEN CURRENT_DATE AND CURRENT_DATE + 30).

2. wumi-health/scripts/seed_wave6_demo.sql
   - Idempotent demo seed (advisory lock + NOT EXISTS guards) adding 3 realistic care messages between Dev Patient and Dr. at Wumi Dev Clinic + 3 realistic immunizations for Dev Patient (Hepatitis B Dose 3 completed, Seasonal Influenza completed with next_due_date in 14 days [is_due_soon=true], Typhoid TCV completed).

3. wumi-health/supabase/tests/care_messaging_and_immunizations_test.sql
   - Comprehensive pgTAP suite (35+ assertions) testing schema, RLS, unauthenticated refusal, cross-tenant refusal, patient<->clinician messaging + mark-read counts, immunization recording + validation + overdue/due-soon flags + patient self-read.

Emit COMPLETE files using === FILE: path === ... === END FILE === format. Zero ellipses, zero placeholders.
```

---

## PROMPT 2 — PASTE INTO CLAUDE (Next.js 16 Web UI + Patient Immunization Passport + Messaging + E2E)

```text
You are the Principal Frontend & Clinical UX Engineer for Wumi Health (Next.js 16, React 19, Tailwind v4).
Strictly obey ALL rules in 00_MASTER_ENGINEERING_RULES.md (zero raw hex/palette literals outside globals.css, zero <svg><title>, createPortal(..., document.body) for modals, zero PHI in console.*, 4-theme WCAG 2.2 AA contrast, client bundles <= 250KB).
Match the exact component quality and semantic tokens in 02_WEB_CLINIC_OS_AND_PATIENT_PORTAL_KIT.md.

Using the EXACT locked Migration 0218 RPC contract (api_send_care_message, api_list_care_messages, api_mark_care_messages_read, api_record_immunization, api_list_patient_immunizations), build these 5 standalone, drop-in files:

1. wumi-platform/apps/hospital-web/src/components/care-messages-thread.tsx
   - Reusable client thread component working for BOTH Clinic OS (/patients/[id]) and Patient Web Portal (/patient/messages).
   - Props: messages: CareMessageRecord[], viewerKind: "patient" | "staff", facilityName: string, sendMessageAction: (formData: FormData) => Promise<{ ok: boolean; error?: string }>, markReadAction?: () => Promise<void>.
   - Renders clean chronological bubbles (aligned right for is_mine with bg-accent-surface / border-accent-ink/35, aligned left for counterpart with bg-sunken / border-line), category pill (general / follow_up / lab_question / medication / appointment), sender role badge, tabular-nums timestamp, read receipt tick, and accessible message composer with category select + character counter (max 2000) + Submit button.

2. wumi-platform/apps/hospital-web/src/components/immunization-modal.tsx
   - Client modal ("Record immunization" trigger + createPortal(..., document.body) dialog with role="dialog", aria-modal="true", Escape close, focus restore).
   - Quick-pick WHO/EPI vaccine presets dropdown (Hepatitis B CVX-08, BCG CVX-19, MMR CVX-03, Typhoid TCV CVX-190, Seasonal Influenza CVX-141, Tdap CVX-115, COVID-19 CVX-208, Custom) that auto-fills vaccine_code & vaccine_name, plus dose_number (1-10), administered_on date, optional lot_number, anatomical site select, next_due_date, and notes.
   - Calls recordImmunizationAction(formData) prop and renders semantic error banner on failure.

3. wumi-platform/apps/hospital-web/src/components/immunizations-panel.tsx
   - Clinician & shared vaccination history list with dose badges (Dose 1..N), CVX code monospace chip, administered date, lot/site metadata, Due Soon (warn) / Overdue (danger) booster badges, and <PrintButton label="Print immunization record" />.

4. wumi-platform/apps/hospital-web/src/components/patient/patient-immunizations-card.tsx
   - Patient-facing "Immunization Passport" card for /patient/records featuring official <WumiLogo variant="mark" size="xs" decorative />, verified vaccine badges, upcoming booster alerts, and @media print support.

5. wumi-platform/apps/hospital-web/tests/messaging-and-immunizations.spec.ts
   - Playwright E2E spec using our existing helpers (import { signInStaff, signInPatient } from "./support/staff") testing:
     * Doctor records a Seasonal Influenza (CVX-141) immunization on Dev Patient (/patients/e0000000-0000-0000-0000-0000000000d1) + sends a follow-up care message.
     * Patient (patient@wumihealth.dev) opens /patient/messages, sees doctor's message, sends a reply, and opens /patient/records to verify the Seasonal Influenza Immunization Passport entry.
     * Scans WCAG 2.2 AA with AxeBuilder across all 4 themes (dark, light, sky, navy) with 0 violations.

Emit COMPLETE files using === FILE: path === ... === END FILE === format. Zero ellipses, zero raw hex, zero <svg><title>.
```

---

## PROMPT 3 — PASTE INTO GOOGLE AI PRO / GEMINI (Flutter Mobile Care Messaging & Immunization Passport Parity)
**Upload files:** `00_MASTER_ENGINEERING_RULES.md` + `01_BACKEND_SQL_AND_RPC_CONTRACT.md` + `03_FLUTTER_MOBILE_ARCHITECTURE_KIT.md`

```text
You are the Principal Flutter Mobile Engineer for Wumi Health (Flutter 3.44 / Dart 3.11 / Riverpod 3).
Strictly obey ALL rules in 00_MASTER_ENGINEERING_RULES.md and match lib/features/referrals/ in 03_FLUTTER_MOBILE_ARCHITECTURE_KIT.md:
- ZERO Color(0x...) raw hex literals in lib/features/ (use Theme.of(context).colorScheme & WumiColors).
- ZERO print() calls and ZERO .vercel.app URLs.
- Wrap panels in WumiAnimatedEntrance (lib/core/motion/wumi_motion.dart).
- Support silentOnError: true on home panels and pass 360x640 mobile viewport overflow-free rendering in both light and dark themes.

Build COMPLETE, analyzer-clean Flutter mobile parity for Wave 6 (Migration 20261202000218_care_messaging_and_immunizations.sql) using the EXACT locked 5-RPC contract:
- api_send_care_message(p_patient_id, p_facility_id, p_body, p_category, p_reply_to_id)
- api_list_care_messages(p_patient_id, p_facility_id, p_limit)
- api_mark_care_messages_read(p_patient_id, p_facility_id)
- api_record_immunization(p_patient_id, p_facility_id, p_vaccine_code, p_vaccine_name, p_dose_number, p_administered_on, p_lot_number, p_site, p_next_due_date, p_notes)
- api_list_patient_immunizations(p_patient_id)

Create these 8 complete, drop-in files:
1. wumi-health/lib/features/messaging/care_message_models.dart
   - Null-safe CareMessage model matching the exact 0218 JSONB shape + CareMessageCategory enum (general, follow_up, lab_question, medication, appointment) + CareMessageSenderRole enum.
2. wumi-health/lib/features/messaging/care_message_repository.dart
   - Wraps api_send_care_message, api_list_care_messages, api_mark_care_messages_read via SupabaseClient.
3. wumi-health/lib/features/messaging/care_message_providers.dart
   - Riverpod providers: careMessageRepositoryProvider, careMessagesProvider.
4. wumi-health/lib/features/messaging/widgets/care_messages_thread_card.dart
   - Reusable CareMessagesThreadCard with chronological chat bubbles (aligned right for isMine using colorScheme.primaryContainer, left for counterpart using colorScheme.surfaceContainerHighest), category chips, read ticks, inline message composer + category selector, and silentOnError: true support.
5. wumi-health/lib/features/immunizations/immunization_models.dart
   - Null-safe PatientImmunization model matching the exact 0218 JSONB shape (including isDueSoon, isOverdue) + kWhoEpiVaccinePresets list (Hepatitis B CVX-08, BCG CVX-19, MMR CVX-03, Typhoid TCV CVX-190, Seasonal Influenza CVX-141, Tdap CVX-115, COVID-19 CVX-208).
6. wumi-health/lib/features/immunizations/immunization_repository.dart
   - Wraps api_record_immunization & api_list_patient_immunizations via SupabaseClient.
7. wumi-health/lib/features/immunizations/immunization_providers.dart
   - Riverpod providers: immunizationRepositoryProvider, myImmunizationsProvider, patientImmunizationsProvider.
8. wumi-health/lib/features/immunizations/widgets/immunization_passport_card.dart
   - PatientImmunizationPassportCard (with WumiLogo.mark(height: 20), dose badges, Due Soon / Overdue chips, WumiAnimatedEntrance, silentOnError: true) + RecordImmunizationSheet modal bottom sheet for clinicians with WHO/EPI preset dropdown.
9. wumi-health/test/features/wave6/messaging_and_immunizations_test.dart
   - 16+ unit & 360x640 light/dark widget tests covering CareMessage & PatientImmunization JSON parsing, CareMessagesThreadCard & PatientImmunizationPassportCard zero-overflow rendering, and RecordImmunizationSheet validation.

Emit COMPLETE files using === FILE: path === ... === END FILE === format. Zero ellipses, zero raw hex, zero print().
```

---

## PROMPT 4 — FOR ANTIGRAVITY (ME — INTEGRATION, WIRING, VERIFICATION & SHIP)

```text
Antigravity Execution Plan (Running Now + Upon Wave 6 Inbox Drop):
1. [IN PROGRESS NOW] Complete Wave 5 (Migration 0217 Chronic Care Plans):
   - Run full 113-file pgTAP suite + fold demo care plans into demo-seed-rich.sql.
   - Wire Claude's CarePlanModal, CarePlansPanel, PatientCarePlansCard into /patients/[id], /patient, and /patient/records + adapt care-plans.spec.ts to support/staff.ts.
   - Build full Flutter Mobile Chronic Care Plans + Prescribing Allergy Cross-Reactivity Guard Parity (lib/features/care_plans/ + lib/features/clinician/data/prescription_safety_checker.dart + 360x640 tests).
   - Pass ALL gates (113 pgTAP, flutter analyze/test, lint, 41 unit, next build, client-bundles, Playwright + 4-theme WCAG 2.2 AA), commit, push green main on both repos, deploy https://app.wumihealth.com!
2. [NEXT — ON WAVE 6 INBOX DROP] Complete Wave 6 (Migration 0218 Care Messaging & Immunizations):
   - Apply ChatGPT + Claude Wave 6 inbox via apply-inbox.mjs.
   - Create /patient/messages route + wire PatientShell nav link + wire CareMessagesThread & ImmunizationsPanel into /patients/[id] and /patient/records + add /patient/messages to route-health.spec.ts (all 4 themes!).
   - Build full Flutter Mobile Care Messaging + Immunization Passport Parity (lib/features/messaging/ + lib/features/immunizations/ + 360x640 tests).
   - Run full verification gate (114+ pgTAP, 1,075+ Flutter tests, 220+ Playwright 4-theme WCAG 2.2 AA), capture fresh 2x Retina screenshots into product-screenshots/, deploy https://app.wumihealth.com, push green main, and refresh browser-dev-package/upload/ for Wave 7!
```
