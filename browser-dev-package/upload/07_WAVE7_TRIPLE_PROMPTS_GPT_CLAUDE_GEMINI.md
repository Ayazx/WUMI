# WAVE 7 — 3-BROWSER PARALLEL PROMPTS (CHATGPT · CLAUDE · GEMINI)

**Feature Wave:** **Tamper-Evident Digital Medical Certificates, Sick Leave / Fitness Letters & Zero-PHI QR Verification**  
**Migration:** `20261202000219_medical_certificates.sql`  
**Zero-Wait Parallelism:** All 3 browser AIs share the exact locked contract below — run **ChatGPT**, **Claude**, and **Google AI Pro (Gemini)** simultaneously right now while Antigravity finishes shipping Wave 6 (`0218`)!

---

## FILES TO REFRESH / UPLOAD BEFORE PASTING
Re-upload the updated files from `/Users/mac/Founder-OS/WUMI/browser-dev-package/upload/` (now includes Migration `0218` + exact core table definitions for `consents`, `encounters`, `facility_memberships`, `patients`, `facilities`!):
- **ChatGPT:** `00_MASTER_ENGINEERING_RULES.md` + `01_BACKEND_SQL_AND_RPC_CONTRACT.md`
- **Claude:** `00_MASTER_ENGINEERING_RULES.md` + `01_BACKEND_SQL_AND_RPC_CONTRACT.md` + `02_WEB_CLINIC_OS_AND_PATIENT_PORTAL_KIT.md`
- **Google AI Pro (Gemini):** `00_MASTER_ENGINEERING_RULES.md` + `01_BACKEND_SQL_AND_RPC_CONTRACT.md` + `03_FLUTTER_MOBILE_ARCHITECTURE_KIT.md`

*(Clear `browser-dev-package/inbox/{chatgpt,claude,gemini}.txt` before pasting Wave 7 outputs!)*

---

## SHARED LOCKED CONTRACT — MIGRATION `20261202000219_medical_certificates.sql`

### Table `public.medical_certificates`
- `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`
- `verification_code text NOT NULL UNIQUE` (format `'WMC-' || upper(substr(encode(extensions.gen_random_bytes(5), 'hex'), 1, 8))` or deterministic Crockford alphanumeric `'WMC-XXXXXXXX'`)
- `patient_id uuid NOT NULL REFERENCES public.patients(id)`
- `facility_id uuid NOT NULL REFERENCES public.facilities(id)`
- `encounter_id uuid REFERENCES public.encounters(id)`
- `issued_by uuid NOT NULL REFERENCES auth.users(id)`
- `certificate_type text NOT NULL CHECK (certificate_type IN ('sick_leave', 'medical_fitness', 'discharge_summary', 'vaccination_certificate', 'referral_letter'))`
- `title text NOT NULL CHECK (char_length(btrim(title)) BETWEEN 4 AND 160)`
- `summary_text text NOT NULL CHECK (char_length(btrim(summary_text)) BETWEEN 10 AND 2000)` (printable non-sensitive attestation e.g. "Patient examined and advised 3 days of medical rest.")
- `clinical_notes text` (private internal clinical notes, never returned by `api_verify_medical_certificate`)
- `valid_from date NOT NULL`
- `valid_until date` (`CHECK (valid_until IS NULL OR valid_until >= valid_from)`)
- `status text NOT NULL DEFAULT 'issued' CHECK (status IN ('issued', 'revoked'))`
- `issued_at timestamptz NOT NULL DEFAULT now()`
- `revoked_at timestamptz`
- `revoked_by uuid REFERENCES auth.users(id)`
- `revocation_reason text`
- `created_at timestamptz NOT NULL DEFAULT now()`, `updated_at timestamptz NOT NULL DEFAULT now()`

### Four Exact RPC Signatures
1. `public.api_issue_medical_certificate(p_patient_id uuid, p_facility_id uuid, p_certificate_type text, p_title text, p_summary_text text, p_valid_from date, p_valid_until date DEFAULT NULL, p_encounter_id uuid DEFAULT NULL, p_clinical_notes text DEFAULT NULL) RETURNS jsonb`
   - Returns `{ id, verification_code, status, issued_at }`.
2. `public.api_list_patient_certificates(p_patient_id uuid DEFAULT NULL, p_facility_id uuid DEFAULT NULL) RETURNS jsonb`
   - When `p_patient_id IS NULL`, resolves caller's own patient row (`auth.uid()`).
   - Returns JSONB array ordered by `issued_at DESC` with exact keys: `id, verification_code, patient_id, facility_id, facility_name, encounter_id, issued_by_name, certificate_type, title, summary_text, clinical_notes, valid_from, valid_until, status, issued_at, revoked_at, revocation_reason, is_expired`.
3. `public.api_revoke_medical_certificate(p_certificate_id uuid, p_facility_id uuid, p_revocation_reason text) RETURNS jsonb`
   - Returns updated certificate JSONB object.
4. `public.api_verify_medical_certificate(p_verification_code text) RETURNS jsonb`
   - **ZERO-PHI authenticity check** (callable by any active authenticated user — rate-limited `'clinical_read', 120, 3600` to prevent brute force!): returns ONLY `{ found, valid, verification_code, status, certificate_type, facility_name, issued_at, valid_from, valid_until, is_expired }` — NEVER returns `patient_id`, `patient_name`, `summary_text`, or `clinical_notes`!

---

## PROMPT 1 — PASTE INTO CHATGPT (SQL Migration `0219` + Demo Seed + 35+ pgTAP Tests)

```text
You are the Principal Postgres & Zero-Trust Security Engineer for Wumi Health.
Follow EVERY invariant in 00_MASTER_ENGINEERING_RULES.md and 01_BACKEND_SQL_AND_RPC_CONTRACT.md (note: if creating merged test patients in pgTAP, always set merged_into, merged_at, AND merged_by together to satisfy patients_merge_shape_check!).

Build Wave 7 (Tamper-Evident Digital Medical Certificates & Zero-PHI Verification) using the EXACT locked contract:

1. wumi-health/supabase/migrations/20261202000219_medical_certificates.sql
   - Table public.medical_certificates with all columns, constraints, and covering indexes on (patient_id, issued_at DESC), (facility_id, status, issued_at DESC), and UNIQUE(verification_code).
   - ENABLE ROW LEVEL SECURITY + FORCE ROW LEVEL SECURITY + REVOKE ALL FROM PUBLIC, anon, authenticated + GRANT SELECT TO authenticated + fail-closed SELECT policy (patient self via authz.is_patient_self(patient_id) OR authorized facility staff via authz.has_facility_access(facility_id)).
   - Attach BOTH authz.audit_row() AFTER trigger AND authz.rate_limit_write() BEFORE trigger.
   - Implement ALL 4 VOLATILE SECURITY DEFINER SET search_path = '' RPCs, each calling PERFORM authz.rate_limit(...) directly in its body and REVOKE ALL FROM PUBLIC, anon; GRANT EXECUTE TO authenticated:
     * api_issue_medical_certificate(p_patient_id, p_facility_id, p_certificate_type, p_title, p_summary_text, p_valid_from, p_valid_until, p_encounter_id, p_clinical_notes) RETURNS jsonb
       - Requires active staff with encounter.write at p_facility_id AND authz.has_patient_access(v_root, 'encounters').
       - Generates unique WMC-XXXXXXXX verification_code using extensions.gen_random_bytes.
     * api_list_patient_certificates(p_patient_id DEFAULT NULL, p_facility_id DEFAULT NULL) RETURNS jsonb
       - Supports patient self (when p_patient_id IS NULL or self) OR authorized facility staff via authz.has_patient_access(v_root, 'encounters').
       - Computes is_expired = (valid_until IS NOT NULL AND valid_until < CURRENT_DATE).
     * api_revoke_medical_certificate(p_certificate_id, p_facility_id, p_revocation_reason) RETURNS jsonb
       - Requires active staff at p_facility_id with encounter.write OR staff.manage; requires certificate belongs to p_facility_id (0-leak not_authorized otherwise); requires char_length(btrim(p_revocation_reason)) >= 10; refuses already-revoked certificates with invalid_state.
     * api_verify_medical_certificate(p_verification_code) RETURNS jsonb
       - Requires authenticated active user; rate-limited ('clinical_read', 120, 3600); trims & uppercases p_verification_code.
       - If not found, returns { found: false, valid: false }.
       - If found, returns ONLY zero-PHI metadata: { found: true, valid: (status = 'issued' AND NOT is_expired), verification_code, status, certificate_type, facility_name, issued_at, valid_from, valid_until, is_expired }. NEVER include patient_id, names, summary_text, or clinical_notes!

2. wumi-health/scripts/seed_wave7_demo.sql
   - Idempotent demo seed adding 2 realistic certificates for Dev Patient (e0000000-0000-0000-0000-0000000000d1) at Wumi Dev Clinic (...c1): 1 active Medical Fitness Certificate + 1 Sick Leave Certificate (3 days).

3. wumi-health/supabase/tests/medical_certificates_test.sql
   - 35+ pgTAP assertions covering schema, RLS, unauthenticated refusal, cross-tenant refusal, issue -> list -> verify (confirming zero PHI keys in verify payload!) -> revoke -> verify returns valid=false -> double-revoke refused -> patient self-read.

Emit COMPLETE files using === FILE: path === ... === END FILE === format. Zero ellipses, zero placeholders.
```

---

## PROMPT 2 — PASTE INTO CLAUDE (Next.js 16 Medical Certificates UI, Printable Letterhead + QR & E2E)

```text
You are the Principal Frontend & Clinical UX Engineer for Wumi Health (Next.js 16, React 19, Tailwind v4).
Strictly obey ALL rules in 00_MASTER_ENGINEERING_RULES.md (zero raw hex/palette literals outside globals.css, zero <svg><title>, createPortal(..., document.body) for modals, zero PHI in console.*, 4-theme WCAG 2.2 AA contrast, client bundles <= 250KB).
Notice we already have src/lib/qr-svg.ts (pure-SVG QR generator) and src/components/brand/wumi-logo.tsx and src/components/print-button.tsx and src/components/copy-button.tsx!

Using the EXACT locked Migration 0219 RPC contract (api_issue_medical_certificate, api_list_patient_certificates, api_revoke_medical_certificate, api_verify_medical_certificate), build these 4 complete, drop-in files:

1. wumi-platform/apps/hospital-web/src/components/certificate-modal.tsx
   - Client modal ("Issue certificate" trigger + createPortal(..., document.body) dialog with role="dialog", aria-modal="true", Escape close, focus restore).
   - Fields: Certificate Type (sick_leave / medical_fitness / discharge_summary / vaccination_certificate / referral_letter), Title, Summary / Attestation (>=10 chars), Valid From date, Valid Until date (optional), Private Clinical Notes (optional).
   - Calls issueCertificateAction(formData) prop; displays semantic error banner on failure.

2. wumi-platform/apps/hospital-web/src/components/certificates-panel.tsx
   - Clinician panel displaying issued & revoked certificates with verification_code (<CopyButton />), type & status pills, validity dates, <PrintButton label="Print certificate" />, and inline Revoke action (requiring >=10 char reason) calling revokeCertificateAction(formData).

3. wumi-platform/apps/hospital-web/src/components/patient/patient-certificates-card.tsx
   - Patient-facing printable Digital Certificates wallet card for /patient/records featuring <WumiLogo variant="mark" size="xs" decorative />, verification code (<CopyButton />), pure-SVG verification QR code (using buildQrSvgData from @/lib/qr-svg inside a data-theme="light" bg-raised text-ink quiet zone!), validity window, and <PrintButton label="Print certificate" />.

4. wumi-platform/apps/hospital-web/tests/medical-certificates.spec.ts
   - Playwright E2E spec using { signInStaff, signInPatient } from "./support/staff":
     * Doctor issues a Medical Fitness Certificate on Dev Patient (/patients/e0000000-0000-0000-0000-0000000000d1), verifies WMC- verification code appears.
     * Patient (patient@wumihealth.dev) visits /patient/records and sees the issued certificate + SVG QR code.
     * Scans WCAG 2.2 AA across all 4 themes (dark, light, sky, navy) with 0 violations.

Emit COMPLETE files using === FILE: path === ... === END FILE === format. Zero ellipses, zero raw hex, zero <svg><title>.
```

---

## PROMPT 3 — PASTE INTO GOOGLE AI PRO / GEMINI (Flutter Mobile Digital Certificates Wallet & QR Parity)

```text
You are the Principal Flutter Mobile Engineer for Wumi Health (Flutter 3.44 / Dart 3.11 / Riverpod 3).
Strictly obey ALL rules in 00_MASTER_ENGINEERING_RULES.md and 03_FLUTTER_MOBILE_ARCHITECTURE_KIT.md:
- ZERO Color(0x...) raw hex literals in lib/features/ (use Theme.of(context).colorScheme & WumiColors).
- ZERO print() calls and ZERO .vercel.app URLs.
- Wrap panels in WumiAnimatedEntrance (lib/core/motion/wumi_motion.dart).
- Support silentOnError: true on home panels and pass 360x640 mobile viewport overflow-free rendering in both light and dark themes.
- Note: qr_flutter (^4.1.0) is already in pubspec.yaml for rendering crisp QR codes (QrImageView)!

Build COMPLETE, analyzer-clean Flutter mobile parity for Wave 7 (Migration 20261202000219_medical_certificates.sql):

1. wumi-health/lib/features/certificates/certificate_models.dart
   - Null-safe MedicalCertificate model matching exact 0219 JSONB keys (id, verificationCode, patientId, facilityId, facilityName, encounterId, issuedByName, certificateType, title, summaryText, clinicalNotes, validFrom, validUntil, status, issuedAt, revokedAt, revocationReason, isExpired) + CertificateType & CertificateStatus enums + CertificateVerificationResult model for api_verify_medical_certificate.
2. wumi-health/lib/features/certificates/certificate_repository.dart
   - Wraps api_issue_medical_certificate, api_list_patient_certificates, api_revoke_medical_certificate, api_verify_medical_certificate via SupabaseClient.
3. wumi-health/lib/features/certificates/certificate_providers.dart
   - Riverpod providers: certificateRepositoryProvider, myCertificatesProvider, patientCertificatesProvider.
4. wumi-health/lib/features/certificates/widgets/certificates_wallet_card.dart
   - PatientCertificatesWalletCard (WumiLogo.mark(height: 20), WMC- verification code chip, expandable QrImageView on high-contrast surface for employer/clinic scan, validity window, WumiAnimatedEntrance, silentOnError: true) + IssueCertificateSheet bottom sheet for clinicians.
5. wumi-health/test/features/certificates/certificates_test.dart
   - 16+ unit & 360x640 light/dark widget tests covering MedicalCertificate & CertificateVerificationResult JSON parsing, PatientCertificatesWalletCard & IssueCertificateSheet zero-overflow rendering, and validation.

Emit COMPLETE files using === FILE: path === ... === END FILE === format. Zero ellipses, zero raw hex, zero print().
```
