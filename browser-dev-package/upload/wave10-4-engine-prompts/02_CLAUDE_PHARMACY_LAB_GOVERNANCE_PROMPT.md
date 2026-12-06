# PROMPT 2 (CLAUDE) — Wumi Health OS: Pharmacy Full Lifecycle (Inventory, Recalls, Partial Fill, Substitution, Shift Reconciliation) & Lab Governance (Analyzers, Intervals, Amendments & Partner Billing)

## 1. Mission & Quality Bar
You are a **Principal Clinical Safety & PostgreSQL Systems Architect** working on **Wumi Health OS**.
Your assignment is **Track 2 of a 4-agent parallel engineering sprint** closing all open Pharmacy and Laboratory governance requirements from `TRACEABILITY.csv` and `OPEN-ITEMS.md`.

**Quality Bar:** Top-tier clinical-safety engineering. Fail closed on every missing approval, missing registry snapshot, expired lot, wrong formulation, or unverified lab method. **NEVER fabricate real DRAP/FDA drug registries or clinical reference ranges** — build the authoritative, auditable governance & ingestion contracts + clearly labeled synthetic fixtures for automated tests, and ensure production fails closed until a verified snapshot/policy is installed by an authorized operator.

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
Three other agents (GPT, Gemini-Browser, Gemini-Antigravity) are running in parallel. **You MUST ONLY create/modify files in your owned scope:**

- **Requirements Owned (`TRACEABILITY.csv`):**
  - Pharmacy: `PH01`, `PH02`, `PH03`, `PH04`, `PH05`, `PH06`, `PH07`, `ST09`, `ST10`, `A10`
  - Lab: `LB01`, `LB02`, `LB03`, `LB05`, `LB06`, `ST05`, `ST06`, `A08`, `A09`
- **Pinned Migration Numbers (DO NOT use any other numbers):**
  1. `supabase/migrations/20261206000252_pharmacy_inventory_recalls_and_reconciliation.sql`
  2. `supabase/migrations/20261206000253_lab_analyzer_policy_and_amendments.sql`
- **pgTAP Suites Owned:**
  1. `supabase/tests/pharmacy_inventory_recalls_test.sql`
  2. `supabase/tests/lab_analyzer_policy_and_amendments_test.sql`
- **Web App Files Owned (`wumi-platform/apps/hospital-web/`):**
  - `src/app/(shell)/pharmacy/inventory/**`, `src/app/(shell)/pharmacy/reconciliation/**`, `src/components/pharmacy/**`
  - `src/app/(shell)/lab/catalog/**`, `src/app/(shell)/lab/amendments/**`, `src/components/lab/**`
  - `tests/e2e/pharmacy-lifecycle.spec.ts`, `tests/e2e/lab-governance.spec.ts`
- **DO NOT MODIFY:** `/operations/inpatient/*`, `/patient/*`, `/visits/[id]/rehabilitation`, `/operations/quality`, `/operations/communications`, `globals.css` palette tokens, or any Flutter (`lib/`) files.

---

## 4. Exact Engineering Specification

### 4.1 Migration `20261206000252_pharmacy_inventory_recalls_and_reconciliation.sql` (`PH01`–`PH07`, `ST09`, `ST10`, `A10`)
Build cleanly on `20261206000243_prescribing_market_catalog.sql`:
1. **Verified Stock, Lot & Expiry Ledger (`authz.pharmacy_inventory_lots` & `authz.pharmacy_inventory_movements`):**
   - Tracks `facility_id`, `catalog_product_id` (or `formulary_code`), `lot_number`, `expiry_date`, `quantity_on_hand`, `status` (`'available' | 'quarantined_recall' | 'expired' | 'depleted'`), `supplier_ref`, `received_by`, `received_at`.
   - Append-only `pharmacy_inventory_movements` (`'receive' | 'dispense' | 'partial_dispense' | 'return' | 'recall_quarantine' | 'adjustment'`), with `request_id` idempotency and non-negative stock constraint (`quantity_on_hand >= 0`).
   - **Hard Safety Guard:** Block dispensing from any lot where `status <> 'available'` OR `expiry_date <= current_date`.
2. **Partial Fill, Formulation/Substitution & Restricted-Order Rules (`PH03`, `PH04`, `ST10`):**
   - `authz.pharmacy_substitution_events`: Records generic/brand substitution linked to `medication_request_id`, enforcing:
     - Same normalized active ingredient (`authz.resolve_ingredient_rxcuis`) AND compatible dosage form / release characteristic (NEVER allow silent substitution between immediate-release and extended-release!).
     - Blocks substitution on restricted/controlled orders unless explicit prescriber authorization is recorded.
   - `authz.pharmacy_partial_fills`: Tracks `dispensed_qty`, `remaining_qty`, `counseling_confirmed boolean NOT NULL`, `handover_recipient_type` (`'patient' | 'proxy'`), preventing over-dispensing beyond `medication_requests.dispense_quantity` across concurrent fills (`FOR UPDATE` on `medication_requests`).
3. **Recall Quarantine, Returns/Refunds & Shift-Exception Reconciliation (`PH06`, `PH07`):**
   - `api_quarantine_recalled_lot(...)`: Atomically marks lot `quarantined_recall`, logs audit event, and returns list of affected recent dispense IDs for patient notification (zero PHI leaked in logs).
   - `api_record_pharmacy_return(...)`: Links return/refund to original dispense, prevents duplicate refund via `request_id`, and quarantines returned stock (never silently re-shelves returned patient meds as `'available'`).
   - `api_list_pharmacy_shift_exceptions(p_facility_id uuid)` & `api_assign_prescription_owner(...)`: Surfaces open prescriptions with no assigned pharmacist owner, unresolved partial fills, and overdue operational holds.

### 4.2 Migration `20261206000253_lab_analyzer_policy_and_amendments.sql` (`LB01`–`LB06`, `ST05`, `ST06`, `A08`, `A09`)
Build cleanly on `20261206000237_lab_report_payload_and_catalog.sql` and `20261206000239_critical_result_follow_up.sql`:
1. **Performing-Lab Analyzer, Method, Specimen & Interval Governance (`LB01`, `ST05`):**
   - `authz.lab_analyzer_policies`: `id`, `facility_id`, `loinc_code`, `analyzer_name`, `method_name`, `specimen_type`, `unit`, `age_group` (`'neonate' | 'pediatric' | 'adult' | 'geriatric' | 'all'`), `sex_scope` (`'male' | 'female' | 'all'`), `ref_low`, `ref_high`, `decision_limit_note`, `critical_low`, `critical_high`, `approved_by`, `approved_at`, `effective_from`, `retired_at`.
   - **Explicit Distinction (`ST05`):** Reference intervals (`ref_low`/`ref_high`), clinical decision limits (`decision_limit_note`), and critical limits (`critical_low`/`critical_high`) are stored as distinct columns — never conflated.
2. **Specimen Accession, Rejection & Recollect Lineage (`LB02`, `LB03`, `A08`):**
   - `authz.lab_specimens`: `id`, `facility_id`, `service_request_id`, `accession_barcode` (unique per facility), `specimen_type`, `collected_at`, `status` (`'accessioned' | 'rejected' | 'recollect_requested' | 'completed'`), `rejection_reason`, `replaces_specimen_id`, `request_id` (idempotency preventing duplicate accessioning).
3. **Corrected / Amended Report Lineage & Legacy Validation (`LB05`, `ST06`, `A09`):**
   - `authz.lab_report_amendments`: Immutable version chain (`diagnostic_report_id`, `amendment_seq`, `prior_status`, `new_status` in `('amended', 'corrected')`, `reason_cipher bytea`, `changed_observation_ids uuid[]`, `amended_by`, `amended_at`, `request_id`).
   - `api_amend_lab_report(...)`: Locks report (`FOR UPDATE`), requires `status IN ('final', 'amended', 'corrected')`, records immutable lineage, re-triggers critical alert evaluation if a corrected value crosses `critical_low`/`critical_high`, and marks legacy reports as `originating_lab_validated` only via explicit signed attestation (`api_attest_legacy_lab_report`).
4. **Lab Partner Invoicing & Duplicate-Accession Charge Guard (`LB06`):**
   - `authz.lab_accession_charges`: Unique constraint on `(facility_id, service_request_id, accession_barcode)` preventing duplicate accession billing, with explicit rejection/reversal status and `request_id` idempotency.

### 4.3 Web UI (`apps/hospital-web/`)
- Follow `07-UI-UX-BRAND-MOTION-AND-PARITY-RULES.md` (zero hex literals outside `globals.css`, zero PHI in logs, zero `<svg><title>`, WCAG 2.2 AA across all 4 themes).
- Build:
  - `/pharmacy/inventory`: Lot/expiry stock ledger, receive stock modal, one-click recall quarantine with affected-dispense alert, return/refund workflow.
  - `/pharmacy/reconciliation`: Shift exception queue (unowned open prescriptions, partial-fill balances, substitution audit log).
  - `/lab/catalog`: Performing-lab analyzer/method/specimen & reference vs decision vs critical limit policy manager (clearly displaying "Unconfigured — requires lab director approval" when empty).
  - `/lab/amendments`: Specimen rejection/recollect tracker + Corrected/Amended report lineage viewer & signed amendment workflow + accession billing reconciliation.

---

## 5. Mandatory Verification & Output Format
Before finishing, verify and provide:
1. **pgTAP:** Both suites (`pharmacy_inventory_recalls_test.sql`, `lab_analyzer_policy_and_amendments_test.sql`) with ≥ 40 assertions each proving: expired/recalled lot dispense blocked, IR↔ER substitution blocked, over-dispense across partial fills blocked, returned meds quarantined, duplicate accession charge blocked, amendment lineage immutable, critical re-trigger on correction, cross-tenant RLS isolation.
2. **Web Gates:** `WUMI_MIGRATIONS_DIR=... npm run lint` (0 errors, tokens + PHI + brand rules PASS), `npm run test:unit`, `npx next build --webpack`, and Playwright specs (`pharmacy-lifecycle.spec.ts`, `lab-governance.spec.ts`) with `axe-core` WCAG 2.2 AA.
3. **Deliverable:** Output clean `git format-patch` patches (one for `WUMI-V1.01`, one for `WUMI-Platform`) OR complete full-file outputs with exact paths, plus a requirement-by-requirement verification table for `PH01`–`PH07`, `LB01`–`LB06`, `ST05`, `ST06`, `ST09`, `ST10`, `A08`–`A10`.
