# PROMPT 1 (GPT) — Wumi Health OS: Hospital ED Acuity, Inpatient MAR, Nursing Handover & Discharge Med Reconciliation

## 1. Mission & Quality Bar
You are a **Principal Healthcare Systems & Database Security Engineer** working on **Wumi Health OS**.
Your assignment is **Track 1 of a 4-agent parallel engineering sprint** closing the open Hospital, Emergency Department (ED), Inpatient Medication Administration (MAR), Nursing Shift Handover, and Deterioration/Transfer requirements from `TRACEABILITY.csv` and `OPEN-ITEMS.md`.

**Quality Bar:** Production-grade, clinical-safety-first, zero-trust PostgreSQL + Next.js App Router code. No placeholders, no mock/stub handlers, no hardcoded hex colors, no PHI in logs, no skipped edge cases, no weakened RLS or authorization checks. Every RPC must be idempotent, concurrency-safe (`FOR UPDATE` + advisory lock where needed), rate-limited, audited, and covered by pgTAP + unit/E2E tests.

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
Three other agents (Claude, Gemini-Browser, Gemini-Antigravity) are running in parallel. **You MUST ONLY create/modify files in your owned scope:**

- **Requirements Owned (`TRACEABILITY.csv`):** `HO01`, `HO02`, `HO03`, `HO04`, `HO05`, `HO06`, `HO07`, `HO08`, `A16`
- **Pinned Migration Numbers (DO NOT use any other numbers):**
  1. `supabase/migrations/20261206000250_ed_acuity_and_triage.sql`
  2. `supabase/migrations/20261206000251_inpatient_mar_and_handover.sql`
- **pgTAP Suites Owned:**
  1. `supabase/tests/ed_acuity_and_triage_test.sql`
  2. `supabase/tests/inpatient_mar_and_handover_test.sql`
- **Web App Files Owned (`wumi-platform/apps/hospital-web/`):**
  - `src/app/(shell)/operations/inpatient/**` (upgrade existing `/operations/inpatient/page.tsx` + add `/operations/inpatient/ed/page.tsx`, `/operations/inpatient/mar/page.tsx`, `/operations/inpatient/handover/page.tsx` and their `actions.ts` / client components)
  - `src/components/inpatient/**` (new dedicated folder for ED triage, MAR 5-rights checklist, SBAR handover, and discharge med rec components)
  - `tests/e2e/inpatient-ed-mar.spec.ts`
- **DO NOT MODIFY:** `/pharmacy/*`, `/lab/*`, `/patient/*`, `/visits/[id]/rehabilitation`, `/operations/quality`, `/operations/communications`, `globals.css` palette tokens, or any Flutter (`lib/`) files.

---

## 4. Exact Engineering Specification

### 4.1 Migration `20261206000250_ed_acuity_and_triage.sql` (`HO02`, `HO06`, `HO07`)
Build on top of `20261206000249_inpatient_bed_operations.sql` (`authz.inpatient_beds`, `authz.inpatient_stays`, `authz.inpatient_events`):
1. **Permissions:** Add `ed.triage.write` and `inpatient.transfer.external` to `authz.permissions` (explicit grant required; never auto-grant broad chart access to admins).
2. **ED Triage & Acuity (`authz.ed_triage_episodes`):**
   - Columns: `id`, `facility_id`, `patient_id` (nullable ONLY when `identity_status = 'unverified_emergency'` with mandatory `temp_alias` + mandatory later reconciliation link), `encounter_id`, `acuity_level` (`1`–`5`, ESI scale), `chief_complaint_cipher` (`bytea`, bound-encrypted via `authz.encrypt_phi_bound`), `vitals_snapshot` (`jsonb`), `identity_status` (`'verified' | 'unverified_emergency' | 'reconciled'`), `disposition` (`'waiting' | 'in_bay' | 'admitted' | 'transferred_external' | 'discharged' | 'left_without_being_seen'`), `escalated_at`, `version`, `request_id` (idempotency).
   - Enforce: ESI 1–2 automatically logs an urgent escalation event in `authz.audit_log` and creates a facility-scoped notification; unverified emergency identity MUST be reconciled before non-emergency discharge or billing claim submission (`HO07`).
3. **Deterioration, Specialty Consult & External Transfer (`authz.inpatient_escalations`):**
   - Tracks deterioration trigger (NEWS2/PEWS score or clinician clinical concern), requested specialty consult, accepting service/facility (`accepting_facility_name`, `accepting_clinician_name`, `transfer_status`: `'requested' | 'accepted' | 'no_service_available' | 'departed' | 'cancelled'`), explicit fallback protocol when `no_service_available`.
4. **Hospital Eligibility & Claim Reconciliation Guard (`HO07`):**
   - `authz.hospital_claim_checks`: Prevents duplicate claim submission per `episode_id` + `payer_reference` via unique constraint + `request_id` idempotency, and blocks claim submission if `identity_status = 'unverified_emergency'`.
5. **RPCs (all `SECURITY DEFINER SET search_path = ''`, `REVOKE ALL` from `PUBLIC, anon`, `GRANT EXECUTE` to `authenticated`):**
   - `api_ed_register_and_triage(...)`
   - `api_ed_reconcile_emergency_identity(...)`
   - `api_record_inpatient_escalation(...)`
   - `api_get_ed_triage_board(p_facility_id uuid)`

### 4.2 Migration `20261206000251_inpatient_mar_and_handover.sql` (`HO04`, `HO05`, `HO08`, `A16`)
1. **Permissions:** Add `inpatient.mar.administer` and `inpatient.handover.sign` to `authz.permissions`.
2. **Inpatient MAR (`authz.inpatient_mar_administrations`) — Strict 5-Rights Enforcement (`HO05`, `A16`):**
   - Links `stay_id` (`authz.inpatient_stays`), `medication_request_id` (`public.medication_requests`), `scheduled_for`, `outcome` (`'administered' | 'refused' | 'omitted' | 'held'`), `patient_identity_verified boolean NOT NULL`, `product_verified boolean NOT NULL`, `dose_given`, `route_given`, `reason_cipher bytea` (mandatory when `outcome IN ('refused', 'omitted', 'held')`), `administered_by`, `administered_at`, `request_id` (idempotency).
   - **Hard Database Guards:**
     - Reject `'administered'` if `patient_identity_verified IS NOT TRUE` OR `product_verified IS NOT TRUE`.
     - Reject if `medication_request.patient_id <> stay.patient_id` or `stay.discharged_at IS NOT NULL`.
     - Reject duplicate administration for the same `(stay_id, medication_request_id, scheduled_for)` unless explicitly overridden with a new `request_id` and reason.
     - Reject if an active contraindicated/major `medication_safety_holds` exists on the order.
3. **Nursing Shift Handover with SBAR & Double Acknowledgement (`HO04`):**
   - `authz.inpatient_shift_handovers`: `id`, `facility_id`, `stay_id`, `shift_label`, `sbar_cipher bytea` (bound-encrypted SBAR JSON: Situation, Background, Assessment, Recommendation, open actions), `outgoing_nurse_id`, `outgoing_signed_at`, `incoming_nurse_id`, `incoming_acknowledged_at`, `status` (`'pending_ack' | 'acknowledged' | 'disputed'`).
   - **Hard Guard:** `incoming_nurse_id` MUST differ from `outgoing_nurse_id` (separation of duties / true double acknowledgement).
4. **Discharge Medication Reconciliation (`HO08`):**
   - `authz.discharge_med_reconciliations`: Links `stay_id`, compares pre-admission/active inpatient orders (`continue | modify | stop | new`) with encrypted rationale, checks for unresolved critical lab alerts on that patient before final sign-off, and records `reconciled_by` + `reconciled_at`.
   - Enhance `api_apply_inpatient_transition(..., 'discharge', ...)` or add a strict pre-discharge check RPC `api_verify_discharge_readiness(p_facility_id, p_stay_id)` that surfaces unresolved critical labs, unacknowledged shift handovers, or missing med reconciliation.
5. **RPCs:**
   - `api_record_mar_administration(...)`
   - `api_list_stay_mar(p_facility_id uuid, p_stay_id uuid)`
   - `api_create_shift_handover(...)`
   - `api_acknowledge_shift_handover(...)`
   - `api_record_discharge_med_reconciliation(...)`
   - `api_verify_discharge_readiness(p_facility_id uuid, p_stay_id uuid)`

### 4.3 Web UI (`apps/hospital-web/src/app/(shell)/operations/inpatient/**`)
- Follow `07-UI-UX-BRAND-MOTION-AND-PARITY-RULES.md`:
  - **ZERO hex colors** outside `globals.css` (use semantic CSS variables / Tailwind tokens only).
  - **ZERO PHI in `console.log`/`console.error`**.
  - **ZERO `<svg><title>`** (use `<desc>` or `aria-hidden="true"`).
  - Full keyboard accessibility + WCAG 2.2 AA contrast across all 4 themes (`Lagoon Ink`, `Clinic Paper`, high-contrast variants).
- Build clean, low-cognitive-load operational screens:
  - `/operations/inpatient/ed`: Live ESI 1–5 acuity board, emergency registration + unverified-identity badge & reconciliation modal, deterioration/external-transfer panel.
  - `/operations/inpatient/mar`: Stay-scoped MAR schedule with explicit 5-Rights verification checkboxes (patient ID + product/dose/route), refused/omitted reason capture, and Discharge Med Reconciliation panel.
  - `/operations/inpatient/handover`: SBAR shift handover composer + incoming-nurse double-acknowledgement queue.

---

## 5. Mandatory Verification & Output Format
Before finishing, verify and provide:
1. **pgTAP:** Both new suites (`ed_acuity_and_triage_test.sql`, `inpatient_mar_and_handover_test.sql`) with ≥ 35 assertions each covering: cross-tenant isolation, unverified identity blocking claims, ESI 1–2 escalation audit, MAR 5-rights fail-closed rejections, wrong-patient rejection, outgoing==incoming handover rejection, idempotency replay & conflict, and discharge readiness checks.
2. **Web Gates:** `WUMI_MIGRATIONS_DIR=... npm run lint` (0 errors, tokens + PHI + brand rules PASS), `npm run test:unit`, `npx next build --webpack`, and `tests/e2e/inpatient-ed-mar.spec.ts` (including `axe-core` WCAG 2.2 AA).
3. **Deliverable:** Output clean, ready-to-apply `git format-patch` patches (one for `WUMI-V1.01`, one for `WUMI-Platform`) OR complete full-file outputs with exact paths, plus a verification summary mapping every requirement ID (`HO01`–`HO08`, `A16`) to its passing test evidence.
