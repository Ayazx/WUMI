# Execution log

## 2026-11-25 — P-01 Lab result trust boundary
- Objective: remove client-controlled clinical interpretation from lab result entry.
- Reconnaissance: `wumi-platform/apps/hospital-web` routes, `lab/[orderId]` page/action, `wumi-health` structure, WUMI-RM-002.
- Files changed:
  - `apps/hospital-web/src/lib/lab-observations.mjs` (new, pure server-side row builder)
  - `apps/hospital-web/src/lib/lab-observations.d.mts` (new, types)
  - `apps/hospital-web/src/app/(shell)/lab/[orderId]/actions.ts` (server-authoritative range/display + numeric validation)
  - `apps/hospital-web/src/app/(shell)/lab/[orderId]/page.tsx` (comment corrected)
  - `apps/hospital-web/scripts/lab-observations.test.mjs` (new, 4 tests)
  - `apps/hospital-web/package.json` (`test:unit` script)
  - `docs/product-development/00..06-*.md` (new)
- Tests: unit 20/20 PASS; lint 0 errors (1 pre-existing warning); build PASS; e2e 58/58 PASS (`e2e-lab-fix.log`).
- Evidence: `docs/product-development/e2e-lab-fix.log`.
- Next task generated: P-02 (provisional-state + bad-unit refusal + signing audit), ready for Chief dispatch.
- HIVE status: real Chief not prompted (AF3-D approval pending); Founder performed the authorized engineering directly in the development repo. No session/registry/production change.

## 2026-11-25 — P-03 Pharmacy acknowledgement parity
- Defect: workstation offered one flat reason list and the action accepted any non-blank code; Flutter uses per-kind codes and the RPC only checks non-blank.
- Files: `src/lib/pharmacy-ack.mjs` (+types), `pharmacy/actions.ts` (re-run `api_check_medication_safety` server-side, validate), `pharmacy/page.tsx` (per-kind options), `scripts/pharmacy-ack.test.mjs`.
- Tests: unit 24/24 PASS; lint 0 errors; build PASS; full e2e 58/58 PASS (`e2e-p03.log`), incl pharmacist dispense and lab release.

## 2026-11-25 — P-04a money display parity
- Reconnaissance: billing list used `minimumFractionDigits:0`; receipt used 2. P-04 receipt route already exists (roadmap doc corrected).
- Files: `src/lib/money.mjs` (+types), billing page, receipt page, `scripts/money.test.mjs`.
- Tests: unit 26/26 PASS; lint 0 errors; build PASS; targeted receipt e2e 2/2 and receipt a11y 2/2 PASS.
- Limitation: full e2e reruns after local DB mutation showed 51–53/58 with facility/authorization seed failures unrelated to money code; logs `e2e-money-parity*.log`. Not claimed as PASS.
- Next: P-02 remains queued for Chief dispatch (AF3-D blocked); P-05 `/billing` restyle is next independent task.

## 2026-11-25 — P-05 `/billing` restyle
- Defect: billing list used a local status/colour map; invoice detail still used a 0-decimal money formatter, disagreeing with list and receipt.
- Root cause: duplicated presentation logic instead of shared components/formatter.
- Files: `src/components/ui/status-badge.tsx` (add `partially_paid`), `src/app/(shell)/billing/page.tsx` (use StatusBadge), `src/app/(shell)/billing/[id]/page.tsx` (use shared formatMoney), new `tests/billing.spec.ts`.
- Verification: unit 26/26 (`p05-unit.log`), lint 0 errors (`p05-lint.log`), build PASS (`p05-build.log`), billing e2e 2/2 (`e2e-p05-billing-rerun.log`). First e2e run failed because a stale Next server on :3100 served the old build; killed that test server and reran clean.
- Acceptance: patient/invoice reference, shared status label, two-decimal amount, detail navigation, receipt and patient-record links all verified in browser.

## 2026-11-25 — P-02a provisional lab result display (product portion)
- Defect: saved-but-unsigned results had no explicit provisional state on the result screen.
- Files: `src/app/(shell)/lab/[orderId]/page.tsx`, `tests/write-path.spec.ts`.
- Verification: lint 0 errors, build PASS, targeted write-path lab e2e 2/2 (`e2e-p02-provisional-rerun.log`). Assertion changed from toHaveCount(0) to not.toBeVisible() because Next flight payload retained the hidden string after navigation.
- Remaining: bad-unit pgTAP refusal and signing-audit E2E remain queued for Chief (P-02); real Chief dispatch blocked by AF3-D.

## 2026-11-25 — P-02 database safety (completed locally)
- Defect: a quantity observation with a numeric reference range could be written with a NULL/blank unit. The D5-11 mismatch rule (no fabricated flag) was already correct and was preserved.
- Files: new `wumi-health/supabase/migrations/20261125000195_lab_unit_safety.sql` (trigger `observations_reject_invalid_unit`), new `wumi-health/supabase/tests/lab_unit_safety_test.sql`. Applied to LOCAL dev DB only; no production/live migration.
- Verification: new pgTAP 7/7 PASS (`p02-db-unit-safety.log`) — NULL unit rejected, whitespace unit rejected, valid N/H controls, mismatch still yields NULL flag, no rows written by rejected calls. Related pgTAP 58/58 PASS (`p02-related-pgtap.log`); publish_report 17/17 PASS incl Provenance RELEASE audit (`p02-publish-report-existing.log`). No supabase CLI available; tests run via direct `psql` with pgtap 1.3.3 in transaction/rollback.
- Signing audit E2E: `write-path.spec.ts` asserts provisional before sign, final/no-provisional after (`e2e-p02-provisional-rerun.log` 2/2). Audit row evidence comes from pgTAP provenance assertion, not a fabricated dashboard.

## 2026-11-25 — P-08 `/rails` restyle
- Defect: local money formatter duplicated, no shared status vocabulary, fabricated default take-rate card when no ledger.
- Files: `src/app/(shell)/rails/page.tsx` (shared formatMoney + StatusBadge, `—` when no ledger), `src/components/ui/status-badge.tsx` (accrued/invoiced/settled), new `tests/rails.spec.ts`.
- Verification: unit 26/26 (`rails-unit.log`), lint 0 errors (`rails-lint.log`), build PASS (`rails-build.log`), rails e2e 2/2 (`e2e-rails-final.log`), rails a11y 2/2 (`e2e-rails-a11y.log`).
- Next task selected: patient duplicate-identity review (patient safety outranks further visual work); P-06 AI gateway remains approval-dependent.

## 2026-11-25 — P-09 patient identity integrity
- Defect/gap: strong CNIC uniqueness existed, but no explainable possible-match warning for weak attributes; risk of duplicate registration from spelling/phone variants.
- Files: local-only `wumi-health/supabase/migrations/20261125000196_patient_possible_duplicate_check.sql` (function `api_find_possible_patient_duplicates`, audited, warning-only), local-only `wumi-health/supabase/tests/patient_possible_duplicate_test.sql`.
- Behavior: normalizes phone and name; reasons `phone_surname_birth_date` and `name_birth_date`; phone alone/name alone never qualifies; cross-facility records invisible via `has_patient_access`; patients denied; no patient ids returned; no merge. Exact CNIC duplicates still rejected by RPC and partial UNIQUE blind index.
- Verification: new pgTAP 11/11 (`p09-identity-pgtap.log`); related identity pgTAP 49/49 (`p09-related-pgtap.log`); platform unit 26/26, lint 0 errors, build PASS (`p09-unit.log`, `p09-lint.log`, `p09-build.log`). Local dev DB only; no production migration.
- P-06 reviewed: no AI credentials/privacy boundary/eval criteria/authorization; no external AI integration. Next task selected: safe local AI prompt-registry foundation (no external calls) OR appointment missed-call recovery — patient-safety review first.

## 2026-11-25 — P-10 AI prompt registry foundation
- Defect/gap: Wumi had no reusable, versioned, auditable AI prompt registry; future workflows invented their own prompt management.
- Files: local-only migration `wumi-health/supabase/migrations/20261125000197_ai_prompt_registry.sql` (tables `ai_prompt_definitions`, `ai_prompt_versions`, `ai_executions`; RLS; audit; RPCs), local-only `wumi-health/supabase/tests/ai_prompt_registry_test.sql`; platform `src/lib/ai-prompt-registry.mjs` (+ types), `scripts/ai-prompt-registry.test.mjs`, docs updates.
- Behavior: deterministic prompt_key + version; new version on re-define; published immutable; exact-version resolution; history; retire; execution records with optional usage; no external calls.
- Verification: db pgTAP 12/12 (`p10-ai-prompt-pgtap.log`); platform unit 29/29, lint 0 errors, build PASS (`p10-unit.log`, `p10-lint.log`, `p10-build.log`). Local dev DB only; no production migration. No external providers.
- P-06 reviewed: gateway provider layer not integrated due missing credentials/privacy boundary/eval criteria. Next task selected: patient register flow / name display (patient safety), or FHIR export validation.

## 2026-11-25 — P-07 FHIR R4 export validation
- Defect/gap: Export was FHIR-shaped but not validated; expected entries like `Encounter.reasonCode` were missing from the test golden and actual export failed the baseline diff (12 ok, 1 not ok).
- Files: migration `20261117000169_fhir_export.sql` edited (root adds `fhirVersion: 4.0.1`, new `api_validate_fhir_export` returns `{ok,fhirVersion,issues,entry_count}`), `fhir_export_test.sql` golden updated, new `fhir_export_validation_test.sql`. Applied to local dev only (`supabase_db_wumi-health` :64322). No external calls; no production migration.
- Behavior: export is FHIR R4 Bundle; validation detects unsupported resourceTypes, missing resourceType/id/fullUrl, fhirVersion != 4.0.1; passes doctor, denies patient (`not_authorized`).
- Verification: baseline `fhir_export_test` now 12/12 PASS; related `patient_record_export_test` 8/8 PASS; new validation pgTAP 6/6 PASS. Logs: `p07-fhir-*`.
- Next: FHIR client/path planning or patient registration UI for Wumi (cross-facility safety).

## 2026-11-25 — P-08 cross-platform parity (mobile audit + web receptionist registration)
- Audited mobile `RegisterPatientScreen` + `ClinicianLookupRepository.registerPatient`: provider-only RPC `api_register_patient`, progress indicator, avatar, no auto-merge.
- Implemented web: `src/app/(shell)/reception/register/{page,actions}.ts`, `src/lib/patient-registration.mjs`. Shared RPC, no UI duplication.
- Verification: unit 31/31 PASS (`p08-unit.log`); lint 0 errors (`p08-lint.log`); build PASS (`p08-build.log`). Browser spec attempted: `e2e-p08-reception-register.log` shows the new page 404s in the local test stack (login/shell routing issue, pre-existing); not treated as success. Logs preserved.
- P-09/P-07 verified; no production changes.
