# WAVE 8 — 4-ENGINE PARALLEL PROMPTS (CHATGPT · CLAUDE · GEMINI · ANTIGRAVITY)

**Feature Wave:** **Family & Dependent Profiles + Proxy Care Delegation** (Parents managing children's vaccination passports & visits; adult caregivers managing elderly parents' chronic care plans & lab results — built cleanly atop Wumi's existing `public.patient_relationships` + `authz.is_patient_proxy` kernel!)  
**Migration:** `20261202000220_family_dependents_and_proxy_care.sql`  
**4-Engine Simultaneous Execution:** Run Prompts 1, 2, and 3 in **ChatGPT**, **Claude**, and **Google AI Pro (Gemini)** RIGHT NOW while **Antigravity (Prompt 4)** ships Wave 7 (`0219` Medical Certificates + Public `/verify` Zero-PHI Authenticity Checker) AND runs its own autonomous upgrade track (fresh 2× Retina screenshots + `wumi_global_deck_v5` sync to 2,014+ DB assertions / 3,400+ CI tests)!

---

## FILES TO REFRESH IN YOUR BROWSER PROJECTS
Re-upload [`01_BACKEND_SQL_AND_RPC_CONTRACT.md`](file:///Users/mac/Founder-OS/WUMI/browser-dev-package/upload/01_BACKEND_SQL_AND_RPC_CONTRACT.md) to all 3 browser tabs (now includes `0219` + exact `public.patient_relationships` & `public.patients` column definitions!).
*(Clear `browser-dev-package/inbox/{chatgpt,claude,gemini}.txt` before pasting Wave 8 outputs!)*

---

## SHARED LOCKED CONTRACT — MIGRATION `20261202000220_family_dependents_and_proxy_care.sql`

Uses existing `public.patient_relationships` (`id, patient_id, proxy_user_id, relationship, status ('active'|'inactive'), created_at`, RLS + audit + write-rate triggers ALREADY attached!) and extends cleanly with `revoked_at timestamptz`, `revoked_by uuid`, `can_manage_consents boolean NOT NULL DEFAULT false`, plus partial unique active index `(patient_id, proxy_user_id) WHERE status = 'active'`.

### Four Exact RPC Signatures
1. `public.api_create_dependent_patient(p_given_name text, p_family_name text, p_gender text, p_birth_date date, p_relationship text DEFAULT 'child') RETURNS jsonb`
   - Authenticated active caller creates a dependent patient record (`user_id IS NULL`, `app_id = authz.issue_app_id()`, `record_sharing_posture = 'private'`) AND inserts an active `public.patient_relationships` row linking `proxy_user_id = auth.uid()` with `relationship IN ('child', 'parent', 'spouse', 'sibling', 'guardian', 'caregiver')` and `can_manage_consents = true`.
   - Returns `{ patient_id, relationship_id, app_id, given_name, family_name, gender, birth_date, relationship, status: 'active' }`.
2. `public.api_grant_family_proxy(p_proxy_email text, p_relationship text DEFAULT 'caregiver', p_can_manage_consents boolean DEFAULT false) RETURNS jsonb`
   - Authenticated patient owner grants an existing active Wumi user (resolved via `auth.users.email` case-insensitively — returns safe `'not_found'` if email doesn't match a user, refuses self-proxy with `'invalid_argument'`) proxy access to caller's own canonical patient chart.
   - Returns `{ relationship_id, patient_id, proxy_user_id, relationship, can_manage_consents, status: 'active' }`.
3. `public.api_revoke_family_proxy(p_relationship_id uuid) RETURNS jsonb`
   - Callable by the patient owner OR the proxy user (self-leave) to set `status = 'inactive', revoked_at = now(), revoked_by = auth.uid()`.
   - Returns `{ relationship_id, status: 'inactive', revoked_at }`.
4. `public.api_list_my_family_care() RETURNS jsonb`
   - Returns `{ dependents: [ { relationship_id, patient_id, app_id, full_name, given_name, family_name, gender, birth_date, relationship, can_manage_consents, status, created_at } ], caregivers: [ { relationship_id, proxy_user_id, caregiver_name, relationship, can_manage_consents, status, created_at } ] }` where `dependents` are charts the caller is an active proxy for, and `caregivers` are active proxies on the caller's own chart!

---

## PROMPT 1 — PASTE INTO CHATGPT (SQL Migration `0220` + Demo Seed + 35+ pgTAP Tests)

```text
You are the Principal Postgres & Zero-Trust Security Engineer for Wumi Health.
Follow EVERY invariant in 00_MASTER_ENGINEERING_RULES.md and 01_BACKEND_SQL_AND_RPC_CONTRACT.md.
Note: public.patient_relationships ALREADY exists with (id, patient_id, proxy_user_id, relationship, status IN ('active','inactive'), created_at), RLS, patient_relationships_audit, and rate_limit_write! And authz.is_patient_proxy(p_patient_id) already checks r.status = 'active'.

Build Wave 8 (Family & Dependent Profiles + Proxy Care Delegation) using the EXACT locked contract:

1. wumi-health/supabase/migrations/20261202000220_family_dependents_and_proxy_care.sql
   - Safely alter public.patient_relationships ADD COLUMN IF NOT EXISTS:
     * can_manage_consents boolean NOT NULL DEFAULT false
     * revoked_at timestamptz
     * revoked_by uuid REFERENCES auth.users(id)
   - Add unique partial index idx_patient_relationships_active_uq ON public.patient_relationships (patient_id, proxy_user_id) WHERE status = 'active'.
   - Implement ALL 4 VOLATILE SECURITY DEFINER SET search_path = '' RPCs, each calling PERFORM authz.rate_limit(...) directly in its body and REVOKE ALL FROM PUBLIC, anon; GRANT EXECUTE TO authenticated:
     * api_create_dependent_patient(p_given_name text, p_family_name text, p_gender text, p_birth_date date, p_relationship text DEFAULT 'child') RETURNS jsonb
       - Validates active authenticated caller, non-empty names, valid gender ('male','female','other','unknown'), p_birth_date <= CURRENT_DATE AND p_birth_date >= DATE '1900-01-01', p_relationship IN ('child','parent','spouse','sibling','guardian','caregiver').
       - Enforces cap of max 12 active dependents per user ('limit_exceeded') to prevent abuse.
       - Inserts dependent into public.patients (app_id => authz.issue_app_id(), user_id => NULL, record_sharing_posture => 'private') + active row in public.patient_relationships (can_manage_consents => true).
       - Returns { patient_id, relationship_id, app_id, given_name, family_name, gender, birth_date, relationship, status: 'active' }.
     * api_grant_family_proxy(p_proxy_email text, p_relationship text DEFAULT 'caregiver', p_can_manage_consents boolean DEFAULT false) RETURNS jsonb
       - Resolves caller's own canonical patient row (patients.user_id = v_uid AND merged_into IS NULL); refuses with 'not_authorized' if none.
       - Validates relationship IN ('child','parent','spouse','sibling','guardian','caregiver') and non-empty email.
       - Looks up active target auth.users row by lower(btrim(email)); refuses self-grant ('invalid_argument') and missing/inactive user ('not_found').
       - Upserts/inserts active relationship (if already active, refuses with 'already_exists').
       - Returns { relationship_id, patient_id, proxy_user_id, relationship, can_manage_consents, status: 'active' }.
     * api_revoke_family_proxy(p_relationship_id uuid) RETURNS jsonb
       - Allows patient owner (patients.user_id = v_uid) OR the proxy user (proxy_user_id = v_uid); 0-leak 'not_authorized' otherwise; refuses already inactive with 'invalid_state'.
       - Sets status = 'inactive', revoked_at = now(), revoked_by = v_uid; returns { relationship_id, status: 'inactive', revoked_at }.
     * api_list_my_family_care() RETURNS jsonb
       - Returns { dependents: [...], caregivers: [...] } with exact keys specified in the locked contract.

2. wumi-health/scripts/seed_wave8_demo.sql
   - Idempotent demo seed (advisory lock + NOT EXISTS guard) creating 1 realistic child dependent ("Amina Patient", female, 2021-05-14, relationship 'child') linked to Dev Patient's user account (d0000000-0000-0000-0000-000000000001).

3. wumi-health/supabase/tests/family_dependents_and_proxy_care_test.sql
   - 35+ pgTAP assertions testing schema, unauthenticated refusal, dependent creation + verifying authz.is_patient_proxy(dependent_id) returns TRUE AND api_get_patient_health_analytics(dependent_id) works for the parent proxy, granting proxy to another user, self-proxy refusal, revoking proxy + verifying authz.is_patient_proxy flips FALSE, unauthorized third-party revoke refusal, and api_list_my_family_care() output shape.

Emit COMPLETE files using === FILE: path === ... === END FILE === format. Zero ellipses, zero placeholders.
```

---

## PROMPT 2 — PASTE INTO CLAUDE (Next.js 16 Family & Dependent Care UI + Proxy Delegation + E2E)

```text
You are the Principal Frontend & Clinical UX Engineer for Wumi Health (Next.js 16, React 19, Tailwind v4).
Strictly obey ALL rules in 00_MASTER_ENGINEERING_RULES.md (zero raw hex/palette literals outside globals.css, zero <svg><title>, createPortal(..., document.body) for modals, zero PHI in console.*, 4-theme WCAG 2.2 AA contrast, client bundles <= 250KB).

Using the EXACT locked Migration 0220 RPC contract (api_create_dependent_patient, api_grant_family_proxy, api_revoke_family_proxy, api_list_my_family_care), build these 4 complete, drop-in files:

1. wumi-platform/apps/hospital-web/src/components/patient/dependent-modal.tsx
   - Client modal ("Add family dependent" trigger + createPortal(..., document.body) dialog with role="dialog", aria-modal="true", Escape close, focus restore).
   - Fields: Given name, Family name, Gender (male/female/other/unknown), Birth date, Relationship (child/parent/spouse/sibling/guardian/caregiver).
   - Calls createDependentAction(formData) prop; displays semantic error banner on failure.

2. wumi-platform/apps/hospital-web/src/components/patient/family-care-panel.tsx
   - Clean 2-section client panel for /patient/family (and summary on /patient/profile):
     * Section 1 — Dependents I manage: cards showing full_name, relationship pill, WMH App ID (<CopyButton />), birth date, gender, "Consent management enabled" badge, and 1-click "Remove link" revoke button calling revokeProxyAction(formData).
     * Section 2 — Trusted caregivers with access to my chart: list of active proxies + inline "Invite trusted caregiver" form (proxy email, relationship select, can_manage_consents checkbox) calling grantProxyAction(formData) + 1-click Revoke button.
   - 100% semantic tokens, <MotionEnter>, crisp empty states.

3. wumi-platform/apps/hospital-web/src/app/(patient)/patient/family/actions.ts
   - Server Actions: createDependent, grantFamilyProxy, revokeFamilyProxy calling the exact 0220 RPCs with refusal() error mapping and revalidatePath("/patient/family") + revalidatePath("/patient/profile") + revalidatePath("/patient").

4. wumi-platform/apps/hospital-web/tests/family-proxy-care.spec.ts
   - Playwright E2E spec using { signInPatient } from "./support/staff":
     * Patient (patient@wumihealth.dev) visits /patient/family, clicks "Add family dependent", creates a child dependent ("Zainab Test", female, 2022-03-15, child), verifies the dependent card + WMH- App ID renders cleanly, removes the test link cleanly, and verifies 0 axe-core WCAG 2.2 AA violations across all 4 themes (dark, light, sky, navy).

Emit COMPLETE files using === FILE: path === ... === END FILE === format. Zero ellipses, zero raw hex, zero <svg><title>.
```

---

## PROMPT 3 — PASTE INTO GOOGLE AI PRO / GEMINI (Flutter Mobile Family & Dependent Care Parity)

```text
You are the Principal Flutter Mobile Engineer for Wumi Health (Flutter 3.44 / Dart 3.11 / Riverpod 3).
Strictly obey ALL rules in 00_MASTER_ENGINEERING_RULES.md and 03_FLUTTER_MOBILE_ARCHITECTURE_KIT.md:
- ZERO Color(0x...) raw hex literals in lib/features/ (use Theme.of(context).colorScheme & WumiColors).
- ZERO print() calls and ZERO .vercel.app URLs.
- Wrap panels in WumiAnimatedEntrance (lib/core/motion/wumi_motion.dart).
- Support silentOnError: true on home cards and pass 360x640 mobile viewport overflow-free rendering in both light and dark themes.
- IMPORTANT FORMATTING RULE: Wrap your ENTIRE response inside ONE outer ```text ... ``` block (do NOT use nested markdown fences inside files) so Dart <Generic> angle brackets and __underscores__ are preserved verbatim!

Build COMPLETE, analyzer-clean Flutter mobile parity for Wave 8 (Migration 20261202000220_family_dependents_and_proxy_care.sql):

1. wumi-health/lib/features/family/family_models.dart
   - Null-safe FamilyDependent, FamilyCaregiver, and FamilyCareSummary models matching exact 0220 JSONB keys + FamilyRelationship enum (child, parent, spouse, sibling, guardian, caregiver).
2. wumi-health/lib/features/family/family_repository.dart
   - Wraps api_create_dependent_patient, api_grant_family_proxy, api_revoke_family_proxy, api_list_my_family_care via SupabaseClient.
3. wumi-health/lib/features/family/family_providers.dart
   - Riverpod providers: familyRepositoryProvider, myFamilyCareProvider.
4. wumi-health/lib/features/family/widgets/family_care_card.dart
   - FamilyCareCard (for PatientHomeScreen, with silentOnError: true, dependent chips showing WMH App ID & relationship badge, caregiver list, WumiAnimatedEntrance) + AddDependentSheet modal bottom sheet.
5. wumi-health/test/features/family/family_care_test.dart
   - 14+ unit & 360x640 light/dark widget tests covering FamilyCareSummary JSON parsing, FamilyCareCard & AddDependentSheet zero-overflow rendering, and form validation.

Emit COMPLETE files using === FILE: path === ... === END FILE === format inside one single outer text block. Zero ellipses, zero raw hex, zero print().
```

---

## PROMPT 4 — ANTIGRAVITY AUTONOMOUS EXECUTION TRACK (RUNNING RIGHT NOW IN PARALLEL!)

While you run Prompts 1, 2, and 3 in ChatGPT, Claude, and Gemini, Antigravity is autonomously executing:
1. **Wave 7 Full-Stack Integration & Ship (`0219` Digital Medical Certificates):**
   - Verify ChatGPT's Migration `0219` + pgTAP suite (115+ suites, 2,050+ DB assertions!).
   - Wire Claude's `CertificateModal`, `CertificatesPanel`, `PatientCertificatesCard` into `/patients/[id]` and `/patient/records` + build **Public Zero-PHI Certificate Verification Page (`/verify`)** on `app.wumihealth.com` (employer/school enters `WMC-XXXXXXXX` → verifies authenticity with ZERO PHI!).
   - Verify & wire Gemini's 5 Flutter Certificates Wallet files (`lib/features/certificates/**`) into Patient Home + pass `check_ui_rules.sh`, `flutter analyze`, and `flutter test` (`1,095+` passing!).
   - Commit, push green `main` on BOTH repos, deploy `https://app.wumihealth.com`!
2. **Antigravity Independent Upgrade Track (Zero Overlap with Wave 8):**
   - Capture crisp 2× Retina screenshots of all new Waves 5–7 screens (`19-chronic-care-plans.png`, `20-patient-care-messages.png`, `21-immunization-passport.png`, `22-medical-certificates-qr.png`, `23-public-certificate-verify.png`) into [`/Users/mac/Founder-OS/WUMI/product-screenshots/`](file:///Users/mac/Founder-OS/WUMI/product-screenshots)!
   - Sync [`wumi_global_deck_v5.html`](file:///Users/mac/Founder-OS/WUMI/vault/04_decks/wumi_global_deck_v5.html) & [`wumi_global_deck_v5.pdf`](file:///Users/mac/Founder-OS/WUMI/vault/04_decks/wumi_global_deck_v5.pdf) Slide 9/12/13/14 proof counts to the brand-new live-verified CI totals (`2,050+` DB assertions, `1,095+` Flutter tests, `3,400+` total CI tests)!
   - Ready to immediately absorb your Wave 8 inbox drop the second your 3 browser tabs finish!
