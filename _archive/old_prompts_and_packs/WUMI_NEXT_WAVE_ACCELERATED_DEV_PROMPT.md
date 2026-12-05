# WUMI HEALTH — ACCELERATED NEXT-WAVE PRODUCT DEVELOPMENT MASTER PROMPT (WAVE 4)

**Workspace:** `/Users/mac/Founder-OS/WUMI`  
**Constitution:** `wumi-engineering-docs/02-engineering-constitution/07-UI-UX-BRAND-MOTION-AND-PARITY-RULES.md`  
**Prerequisites Verified:** `Ayazx/WUMI-V1.01@2d5f7e3` (CI GREEN: 111 pgTAP / 1,853 assertions, 1,034 Flutter tests), `Ayazx/WUMI-Platform@6284ea6` (CI GREEN: 200/200 Playwright WCAG 2.2 AA, 41/41 unit, 0/77 oversized chunks), `Ayazx/wumi-health-launchpad@245a462` (`https://wumihealth.com` & `https://app.wumihealth.com` LIVE with HTTPS TLS).

---

## MISSION
Ship the next high-leverage wave of clinical, operational, mobile, and investor-facing capabilities across Wumi Health with zero regressions, 100% Webapp ↔ Flutter parity, and strict adherence to Constitution 07.

---

## TRACK A — Hosted Cloud Sync Kit & Cross-Facility Clinical Referrals Backend (`wumi-health/`)

### A.1 Production-Safe Hosted Cloud Sync Script (`wumi-health/scripts/cloud-push-and-seed.sh`)
- Create an executable, fail-closed bash runner `scripts/cloud-push-and-seed.sh`:
  - Defaults `SUPABASE_PROJECT_REF="${SUPABASE_PROJECT_REF:-gqztkqgqqcboykoimwqv}"`.
  - Checks `SUPABASE_ACCESS_TOKEN` or active `npx -y supabase` session; exits clearly with exact login command if missing.
  - Links cleanly (`npx -y supabase link --project-ref "$SUPABASE_PROJECT_REF"`) and applies all pending migrations (`npx -y supabase db push --include-all`).
  - Supports explicit `--seed-demo` flag (NEVER runs demo seed by default!) requiring `SUPABASE_DB_URL` to apply `scripts/demo-seed-rich.sql` idempotently.
  - Probes PostgREST RPCs (`0208`–`0216`) post-push to verify zero schema-cache drift.

### A.2 Cross-Facility Specialist Referrals Migration (`supabase/migrations/20261202000216_clinical_referrals.sql`)
- Table `public.clinical_referrals`:
  - `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`
  - `patient_id uuid NOT NULL REFERENCES public.patients(id)`
  - `encounter_id uuid REFERENCES public.encounters(id)`
  - `from_organization_id uuid NOT NULL REFERENCES public.organizations(id)` (verify exact org/facility FK table — `facilities(id)` vs `organizations(id)` — match `encounters.organization_id` / `service_requests`!)
  - `to_organization_id uuid REFERENCES public.facilities(id)` (nullable for open specialty referrals)
  - `referring_user_id uuid NOT NULL REFERENCES auth.users(id)`
  - `target_specialty text NOT NULL`
  - `priority text NOT NULL DEFAULT 'routine' CHECK (priority IN ('routine', 'urgent', 'stat'))`
  - `status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'completed', 'declined', 'cancelled'))`
  - `reason_text text NOT NULL` (≥10 chars clinical indication)
  - `clinical_notes text`
  - `response_note text`
  - `responded_by uuid REFERENCES auth.users(id)`
  - `responded_at timestamptz`
  - `created_at timestamptz NOT NULL DEFAULT now()`, `updated_at timestamptz NOT NULL DEFAULT now()`
- Security & Audit Gates (MANDATORY — must pass ALL existing security/RLS/audit/rate-limit pgTAP gates!):
  - Enable RLS + force RLS + fail-closed policies (patient self read + authorized facility staff read; writes ONLY via `SECURITY DEFINER` RPCs).
  - Attach immutable audit trigger matching existing clinical tables (check `audit_trigger_gate_test.sql`!).
  - Attach write rate-limit trigger if required by `rate_limit_write_trigger.sql`!
  - Implement 4 `VOLATILE SECURITY DEFINER SET search_path = ''` RPCs with direct `PERFORM authz.rate_limit(...)` in body, `REVOKE ALL FROM PUBLIC, anon; GRANT EXECUTE TO authenticated;`, 0-leak authority-first checks:
    1. `public.api_create_clinical_referral(p_patient_id uuid, p_from_organization_id uuid, p_target_specialty text, p_reason_text text, p_priority text DEFAULT 'routine', p_to_organization_id uuid DEFAULT NULL, p_encounter_id uuid DEFAULT NULL, p_clinical_notes text DEFAULT NULL) RETURNS uuid`
    2. `public.api_list_facility_referrals(p_organization_id uuid, p_direction text DEFAULT 'all', p_status text DEFAULT NULL) RETURNS jsonb`
    3. `public.api_list_my_referrals() RETURNS jsonb` (patient self-read; resolves `patients.user_id = auth.uid()`)
    4. `public.api_update_referral_status(p_referral_id uuid, p_organization_id uuid, p_status text, p_response_note text DEFAULT NULL) RETURNS jsonb`
- Extend `scripts/demo-seed-rich.sql` idempotently with 3 realistic specialist referrals for `Dev Patient` (Cardiology urgent, Endocrinology accepted, Ophthalmology completed).
- Add `supabase/tests/clinical_referrals_test.sql` (15+ pgTAP assertions covering schema, RLS, unauthenticated refusal, cross-tenant refusal, create/list/accept/complete lifecycle, patient self-read, invalid priority/status refusal).
- **Verify:** `scripts/demo-reset.sh && npx supabase test db` (100% PASS across ALL 112+ test files) + double `scripts/demo-prepare.sh` idempotency!

---

## TRACK B — Live Zero-PHI QR Scanner, Prescribing Allergy Guard, Referrals UI & Rails Polish (`wumi-platform/apps/hospital-web/`)

1. **Live Camera & Hardware QR Health Card Scanner (`src/components/qr-card-scanner.tsx`):**
   - Zero heavy third-party bundle (uses native `BarcodeDetector` when supported + clean webcam stream preview + instant USB barcode scanner / paste token input fallback).
   - Wired into `/reception` (instant zero-PHI QR check-in lookup via existing `card_token` lookup flow) and `/worklist`.
   - Zero raw hex, zero `<svg><title>`, accessible dialog (`createPortal(..., document.body)` so `<MotionEnter>` transforms never trap `position: fixed`), Escape/close focus restoration.
2. **Real-Time Prescribing Allergy & Duplicate Therapy Safety Preview (`src/components/prescription-safety-preview.tsx`):**
   - Wired into the prescribing form on `/patients/[id]`: evaluates draft medication name live against the patient's active allergies (including β-lactam cross-reactivity class rules: Penicillin ↔ Amoxicillin/Ampicillin/Augmentin/Piperacillin, Sulfa ↔ Co-trimoxazole, NSAID ↔ Ibuprofen/Naproxen/Aspirin) AND active current medications (duplicate therapy alert).
   - Renders high-contrast semantic danger/warning callouts with explicit acknowledgement confirmation before submitting — zero PHI console logging, 4-theme WCAG 2.2 AA compliant!
3. **Cross-Facility Clinical Referrals UI (Clinic OS + Patient Web Portal):**
   - On `/patients/[id]`: add `"Refer to specialist"` modal/drawer (`api_create_clinical_referral`) + referral history section.
   - On `/worklist`: add **Specialist Referrals** card (`api_list_facility_referrals` with `Accept` / `Complete` / `Decline` server actions via `api_update_referral_status`).
   - On `/patient/records` (and summary strip on `/patient/appointments`): display active & past specialist referrals from `api_list_my_referrals` so patients have full visibility!
4. **Visual QA Spacing Polish on `/rails?view=batches`:**
   - Add crisp horizontal cell padding/gap between `Net Payable` (`text-right`) and `Status` badge in `src/app/(shell)/rails/page.tsx` so numeric currency never crowds the `RECONCILED` badge.
5. **E2E & Full Verification Gate:**
   - Add `tests/referrals-and-clinical-safety.spec.ts` covering live QR scanner modal open/manual token lookup on `/reception`, prescribing allergy clash warning (`Amoxicillin` on Penicillin-allergic `Dev Patient`), creating + accepting a specialist referral, and verifying it appears in `patient@wumihealth.dev`'s Patient Portal!
   - Run `npm run lint`, `npm run test:unit`, `npx next build --webpack`, `node scripts/client-bundles.mjs` (`0` chunks > 250KB), and full Playwright + 4-theme `axe-core` WCAG 2.2 AA suite (**100% PASS**).

---

## TRACK C — Flutter Mobile Referrals Parity (`wumi-health/lib/features/referrals/`)

- Create `lib/features/referrals/`:
  - `referral_models.dart` (typed `ClinicalReferral` model matching `0216` JSONB envelope)
  - `referral_repository.dart` (`createReferral`, `listFacilityReferrals`, `listMyReferrals`, `updateReferralStatus`)
  - `referral_providers.dart` (Riverpod providers)
  - `widgets/referrals_panel.dart` (theme-token-driven `ReferralsPanel` + `CreateReferralSheet` with `WumiAnimatedEntrance`, priority chips, zero raw hex)
- Wire cleanly into `patient_home_screen.dart` / `clinician_worklist_screen.dart` with `silentOnError` fallback for isolated tests.
- Add unit + 360×640 widget tests in `test/features/referrals/referrals_test.dart`.
- **Verify:** `bash scripts/check_ui_rules.sh` (PASS), `flutter analyze` (`No issues found!`), `flutter test` (100% PASS).

---

## TRACK D — 5 Regional Pitch Decks Refresh + 60fps Studio Demo Video Refresh (`vault/04_decks/` & `wumi-intro-video/`)

1. **Refresh All 5 Regional Pitch Decks (`master`, `pk`, `mena`, `us-eu`, `africa-seasia`):**
   - Copy our crisp 2× Retina screenshots (`04-dashboard-dark-lagoon.png`, `09-patient-health-card.png`, `10-patient-chart-timeline.png`, `11-rails-settlement-batches.png`) into `vault/04_decks/assets/`, update Slide 4 product visuals & `wumihealth.com` / `app.wumihealth.com` links without changing any verified financial or market metrics, and re-export all 5 PDFs verifying **exact 16 pages** each!
2. **Refresh `wumi-intro-video/` 60fps Studio Demo Video:**
   - Replace stale screenshots in `wumi-intro-video/public/` with our fresh 2× Retina `product-screenshots/` (Aurora Login, Executive Analytics, Patient QR Health Card, Clinician EHR, Lab Escalation, Pharmacy Hard-Stop, Wumi Rails Settlement) and re-render `wumi-intro-video/out/Wumi_Intro_2026.mp4` (`1920x1080`, `60fps`, verified via `ffprobe` + visual frame inspection).

---

## FINAL RELEASE GATE
- Commit & push verified `main` commits on `Ayazx/WUMI-V1.01` and `Ayazx/WUMI-Platform` (confirming 100% GREEN GitHub Actions CI on both!).
- Deploy `wumi-platform/apps/hospital-web` to Vercel production (`https://app.wumihealth.com`) and verify live `HTTP/2 200`.
- Leave local `:3100` live with rich 14-day demo data (`demo-prepare.sh`), capture any new screenshots into `/Users/mac/Founder-OS/WUMI/product-screenshots/`, and update `SESSION_STATE.md` + `LOGS.md`.
