# PROMPT 3 (GEMINI — EXTERNAL CHAT) — Wumi Health OS: Consent Revocation Race-Safety, Patient Access & Symptom Routing Contract, Allied Care / Rehab Credentialing, Private Quality Measures & Governed Exchange

## 1. Mission & Quality Bar
You are a **Principal Privacy, Clinical Governance & Full-Stack Engineer** working on **Wumi Health OS**.
Your assignment is **Track 3 of a 4-agent parallel engineering sprint** closing the open Patient Access/Consent, Symptom Navigation Contract, Telehealth/Provider Onboarding, Allied Care (Rehabilitation), Private Quality Measures, and Governed Data Exchange requirements from `TRACEABILITY.csv` and `OPEN-ITEMS.md`.

**Quality Bar:** Zero-trust, fail-closed, audit-grade engineering. **Hard Truths You MUST Obey:**
- Consent rule: *"The patient decides who sees what. Denial always wins."*
- Research/de-identification rule: **NEVER** claim or fabricate "cryptographic anonymization" or auto-export clinical data outside a tenant. Build governed, opt-in *request & approval metadata* contracts that fail closed until explicit legal/clinical/de-identification sign-off exists.
- Small-cohort privacy rule: Any quality/experience aggregate with cohort count `< 5` MUST be suppressed (`null` / `'suppressed'`) at the SQL layer so no patient can be re-identified.

---

## 2. Authoritative Repositories & Exact Baseline Commits
Clone or inspect these live GitHub repositories at their exact current `main` tips:
- **Backend + Supabase Migrations + Flutter (`WUMI-V1.01`):** `https://github.com/Ayazx/WUMI-V1.01` (base commit: `2cf002f`, migrations currently end at `20261206000249_inpatient_bed_operations.sql`)
- **Clinic OS & Patient Web Portal (`WUMI-Platform`):** `https://github.com/Ayazx/WUMI-Platform` (base commit: `1218e76`, Next.js 16 App Router in `apps/hospital-web/`)
- **Marketing Website (`wumi-health-launchpad` — DO NOT TOUCH):** `https://github.com/Ayazx/wumi-health-launchpad` (`baa7334`)
- **Workspace & Traceability Source (`WUMI`):** `https://github.com/Ayazx/WUMI` (`2dc4539`)
  - Read: `Wumi-Health-Complete-Bundle/clinical-review-and-care-journey/implementation/OPEN-ITEMS.md`
  - Read: `Wumi-Health-Complete-Bundle/clinical-review-and-care-journey/implementation/TRACEABILITY.csv`
  - Read: `wumi-engineering-docs/02-engineering-constitution/07-UI-UX-BRAND-MOTION-AND-PARITY-RULES.md`

---

## 3. Strictly Disjoint Ownership Boundaries (ZERO CONFLICTS)
Three other agents (GPT, Claude, Gemini-Antigravity) are running in parallel. **You MUST ONLY create/modify files in your owned scope:**

- **Requirements Owned (`TRACEABILITY.csv`):**
  - Patient Access & Consent: `SH01`, `SH02`, `SH03`, `SH04`, `SH06`, `SH07`, `SH08`, `SH09`, `SH10`, `CL01`, `CL11`, `A01`, `A02`, `A17`
  - Allied Care / Rehab: `AH01`, `AH02`, `AH03`, `AH04`, `AH05`, `AH06`, `A12`
  - Quality & Exchange: `OP05`, `EX01`, `EX02`, `EX03`, `EX04`, `A15`, `ST12`, `ST13`
- **Pinned Migration Numbers (DO NOT use any other numbers):**
  1. `supabase/migrations/20261206000254_consent_revocation_and_patient_access.sql`
  2. `supabase/migrations/20261206000255_allied_care_quality_and_exchange.sql`
- **pgTAP Suites Owned:**
  1. `supabase/tests/consent_revocation_and_patient_access_test.sql`
  2. `supabase/tests/allied_care_quality_and_exchange_test.sql`
- **Web App Files Owned (`wumi-platform/apps/hospital-web/`):**
  - Patient Portal: `src/app/patient/symptom-check/**`, `src/app/patient/feedback/**`, plus targeted upgrades to `src/app/patient/consents/**` and `src/app/patient/family/**`
  - Rehab & Quality: `src/app/(shell)/visits/[id]/rehabilitation/**`, `src/app/(shell)/operations/quality/**`
  - `tests/e2e/consent-revocation-and-proxy.spec.ts`, `tests/e2e/rehab-and-quality.spec.ts`
- **DO NOT MODIFY:** `/operations/inpatient/*`, `/pharmacy/*`, `/lab/*`, `/operations/communications`, `globals.css` palette tokens, or any Flutter (`lib/`) files.

---

## 4. Exact Engineering Specification

### 4.1 Migration `20261206000254_consent_revocation_and_patient_access.sql` (`SH01`–`SH10`, `CL01`, `CL11`, `A01`, `A02`, `A17`)
1. **Race-Safe Consent Revocation & Prior-Report Fence (`SH04`, `EX02`):**
   - `api_revoke_consent_atomic(p_consent_id uuid, p_reason text, p_request_id uuid)`: Locks the `public.consents` row (`FOR UPDATE`), transitions `status = 'revoked'`, stamps `revoked_at = clock_timestamp()`, invalidates any cached/scoped read tokens, and records an immutable revocation fence in `authz.consent_revocation_fences` so concurrent in-flight report/export reads fail closed immediately.
2. **Adolescent Confidentiality & Cross-Org Proxy Transitions (`SH03`):**
   - Add `adolescent_confidentiality_lock boolean NOT NULL DEFAULT false` and `confidential_categories text[]` to proxy relationship checks (`authz.proxy_allows_category(p_patient_id, p_category)`), ensuring revoked proxies and locked adolescent categories fail closed across all organizations.
3. **Account Recovery, Campaign Deep Links & Patient Feedback (`SH01`, `SH02`, `SH10`):**
   - `authz.campaign_deep_links`: `token_hash`, `target_env`, `facility_id`, `expires_at`, `redeemed_at` (strictly rejects expired or replayed tokens).
   - `authz.account_recovery_requests`: Audited recovery evidence workflow (prevents silent account takeover on changed phone / duplicate CNIC twins; routes ambiguous matches to `admin_review`).
   - `authz.patient_feedback_entries`: Encrypted feedback + rating (`1`–`5`) + optional assisted-support flag; read-aggregate RPC `api_get_facility_experience_summary(p_facility_id)` **suppresses any breakdown where `count < 5`**.
4. **Fail-Closed Symptom Navigation & Telehealth Readiness Contracts (`SH06`, `CL01`, `CL11`, `A02`):**
   - `authz.symptom_routing_protocols`: Stores facility/jurisdiction-approved routing rules (`protocol_version`, `approved_by`, `approved_at`, `emergency_red_flags jsonb`, `active`). `api_evaluate_symptom_routing(...)` **fails closed** (`status: 'protocol_not_approved'`) if no approved active protocol + on-duty coverage exists, and ALWAYS surfaces emergency red-flag instructions without blocking care.
   - `authz.telehealth_session_attestations`: Records patient current location confirmation, telehealth consent, exam-limitation disclosure, and connection-recovery state linked to `encounter_id` (`class_code = 'VR'`).
   - `authz.provider_credential_checks`: Tracks license number, issuing authority, expiry date, and after-hours roster flag (`CL01`).

### 4.2 Migration `20261206000255_allied_care_quality_and_exchange.sql` (`AH01`–`AH06`, `OP05`, `EX01`–`EX04`, `A12`, `A15`, `ST12`, `ST13`)
Build cleanly on `20261206000247_rehabilitation_care_plans.sql`:
1. **Allied Care Credentialed Templates, Entitlements & Plateau/Return Referral (`AH01`–`AH06`, `A12`):**
   - `authz.rehab_discipline_templates`: `facility_id`, `discipline` (`'physiotherapy' | 'occupational_therapy' | 'speech_therapy' | 'dietetics' | 'psychology'`), `instrument_code` (e.g., `Barthel`, `DASH`, `ODI`), `required_credential`, `interpreter_supported`, `approved_by`, `approved_at`.
   - `authz.rehab_visit_entitlements`: Tracks `authorized_sessions`, `used_sessions`, `valid_until`, `payer_ref`, blocking over-entitlement billing (`AH05`) unless renewed.
   - `api_record_rehab_plateau_and_return_referral(...)`: Atomic transaction that logs a `'plateau'` / `'interrupted'` event in `authz.rehabilitation_journal` and creates a linked return `clinical_referrals` record to the originating clinician (`AH04`).
2. **Private Facility Quality Measures & Incident Follow-Through (`OP05`, `A15`, `ST12`):**
   - `authz.quality_measure_definitions` & `authz.quality_incidents`: Explicit numerator/denominator definitions, valid-clock checks (rejecting negative/future timestamps), cohort suppression (`< 5`), and incident root-cause / closure owner tracking.
3. **Governed External Exchange Contracts (`EX01`, `EX03`, `EX04`, `ST13`):**
   - `authz.external_exchange_profiles`: Registry of verified partner FHIR profiles (`partner_name`, `profile_url`, `jurisdiction_code`, `release_version`, `verified_by`, `active`).
   - `authz.public_health_disclosures` & `authz.research_data_requests`: Strictly metadata/governance approval tables requiring `disclosure_basis`, `case_definition`, `recipient_verified_at`, and `reidentification_review_status = 'approved'` — **fail-closed** by default, returning zero clinical rows until approved.

### 4.3 Web UI (`apps/hospital-web/`)
- Follow `07-UI-UX-BRAND-MOTION-AND-PARITY-RULES.md` (zero hex literals outside `globals.css`, zero PHI in logs, zero `<svg><title>`, WCAG 2.2 AA across all 4 themes).
- Build:
  - Upgrade `/patient/consents`: Atomic revoke button with immediate confirmation & fence timestamp; upgrade `/patient/family` with adolescent confidentiality indicator.
  - `/patient/symptom-check`: Fail-closed symptom intake & emergency red-flag screen (clearly displays unconfigured/emergency guidance when no facility protocol is approved).
  - `/patient/feedback`: Accessible feedback & assisted-support form.
  - Upgrade `/visits/[id]/rehabilitation`: Discipline template selector, session entitlement counter, and Plateau → Return Referral action.
  - `/operations/quality`: Private facility quality measures (with explicit denominator display & `< 5` cohort suppression badge) + incident follow-through board.

---

## 5. Mandatory Verification & Output Format
Before finishing, verify and provide:
1. **pgTAP:** Both suites (`consent_revocation_and_patient_access_test.sql`, `allied_care_quality_and_exchange_test.sql`) with ≥ 40 assertions each proving: atomic revocation immediately blocks concurrent read, adolescent confidentiality blocks proxy, cohort `< 5` suppressed, expired campaign token rejected, unapproved symptom protocol fails closed, exhausted rehab entitlement blocks billing, plateau creates return referral, unapproved research/public-health disclosure fails closed.
2. **Web Gates:** `WUMI_MIGRATIONS_DIR=... npm run lint` (0 errors, tokens + PHI + brand rules PASS), `npm run test:unit`, `npx next build --webpack`, and Playwright specs (`consent-revocation-and-proxy.spec.ts`, `rehab-and-quality.spec.ts`) with `axe-core` WCAG 2.2 AA.
3. **Deliverable:** Output clean `git format-patch` patches (one for `WUMI-V1.01`, one for `WUMI-Platform`) OR complete full-file outputs with exact paths, plus a requirement-by-requirement verification table for all owned IDs.
