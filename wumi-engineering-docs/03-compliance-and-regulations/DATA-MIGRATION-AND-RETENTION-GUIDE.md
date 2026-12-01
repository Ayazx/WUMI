# Data Migration, Schema Safety & Retention Engineering Guide

**Status:** Active Reference · Honest Baseline (`[IMPLEMENTED]` vs `[LOCAL-ONLY]` vs `[PENDING ENGINEERING]` vs `[PENDING LEGAL]`)  
**Applies to:** `wumi-health` (PostgreSQL / Supabase) & `wumi-platform` (`apps/hospital-web`)  
**Primary Sources:** `compliance/ARCHIVE.md`, `compliance/LINEAGE.md`, `decisions/G-42-retention.md`, `decisions/G-44-deletion-anonymisation.md`, `decisions/G-47-de-identification.md`, `decisions/G-50-legal-hold.md`, `SESSION_STATE.md` (`P-09`, `P-12`)

---

## Part A: Legacy Clinic Onboarding & Data Migration (`[PENDING ENGINEERING]`)

> [!IMPORTANT]
> **Current Reality:** No legacy clinic data-migration pipeline exists today (`FHIR-01` round-trip import is absent; `G-14` is export-only). New clinics cannot bulk-import historical CSV, Excel, HL7 v2, or FHIR R4 charts without implementing the staged pipeline below.

### A.1 Core Architecture: Staged Intake (Zero Direct Production Writes)

Never insert legacy clinic exports directly into `public.patients`, `public.encounters`, or `public.observations`. All inbound data must land in an isolated staging schema first:

```sql
-- Target schema (to be added via migration)
CREATE TABLE migration_staging (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_id          uuid NOT NULL,
  organization_id   uuid NOT NULL REFERENCES public.facilities(id),
  source_format     text NOT NULL CHECK (source_format IN ('csv', 'xlsx', 'hl7v2', 'fhir_r4')),
  source_record_id  text NOT NULL,
  raw_payload_cipher bytea NOT NULL, -- encrypted with target facility DEK
  normalized_json   jsonb,
  validation_errors jsonb DEFAULT '[]'::jsonb,
  status            text NOT NULL CHECK (status IN ('staged', 'validated', 'dry_run_ok', 'committed', 'rolled_back', 'failed')),
  created_at        timestamptz NOT NULL DEFAULT now()
);
```

**Supported Inbound Parsers & Mapping Contracts:**
1. **CSV / Excel (`.csv`, `.xlsx`):** Map to canonical templates (`patients`, `encounters`, `observations`, `allergies`, `conditions`, `medications`); enforce UTF-8, ISO-8601 dates, and integer paisa for any legacy balances.
2. **HL7 v2 (`ADT^A04/A08`, `ORU^R01`, `RDE^O11`):** Parse segments (`PID`, `PV1`, `OBR`, `OBX`, `RXE`) into normalized JSON; validate units against `public.unit_map` (`api_list_unmapped_units()`).
3. **FHIR R4 `Bundle`:** Validate against `StructureDefinition` profiles (`FHIR-03` HL7 `validator_cli.jar`); map `Patient`, `Encounter`, `Observation`, `AllergyIntolerance`, `Condition`, `MedicationRequest`, `DiagnosticReport`.

### A.2 CNIC Normalization & Duplicate Resolution (No Auto-Merge)

1. **Normalization:** Strip hyphens/spaces and validate 13-digit CNIC (`/^\d{13}$/`) using `normalizeCnic` (already live in `P-08` `patient-registration.mjs`; generalize via `CountryAdapter.identityValidator` for non-PK markets).
2. **Blind-Index Lookup:** Compute `authz.cnic_blind_index(normalized_cnic)` (using `cnic_hmac_pepper_v1`) and match against `public.patient_identifiers.value_bidx`.
3. **P-09 Duplicate Foundation (`[LOCAL-ONLY]` in `20261125000196_patient_possible_duplicate_check.sql`):**
   - `api_find_possible_patient_duplicates` checks normalized phone + surname + DOB / name + DOB **without auto-merging** and without leaking cross-facility patient IDs (`has_patient_access`).
4. **Deterministic Routing Rules:**
   - **Exact CNIC + Demographic Match:** Attach legacy encounters/observations to `public.patient_root(existing_patient_id)` (`ADR-0012`) with `provenance` tagging `source_system` + `batch_id`.
   - **Exact CNIC + Demographic Mismatch (Name/DOB conflict):** **Quarantine** into `migration_conflicts` for human adjudication. **Never auto-overwrite.**
   - **No CNIC + Suspected Duplicate (P-09 match):** Create an unclaimed record (`user_id IS NULL`) with hash-only `claim_code`, or link via `patients.merged_into` (`ADR-0012`, never deleting rows) after human review.

### A.3 Dry-Run Validation, Cryptographic Commit & Rollback

1. **Dry-Run (`api_migration_dry_run(p_batch_id uuid)`):**
   - Executes inside a `ROLLBACK`-only transaction (or read-only validator) verifying:
     - Required fields & schema types
     - `unit_map` coverage (zero unmapped lab units; `P-02` rejects NULL/blank units when numeric range exists)
     - Terminology code validity (`authz.pin_terminology_version()` compatibility; unmapped codes preserved in `CodeableConcept.text` per `FHIR-06`)
     - Referential integrity & duplicate/conflict counts
     - `authz.bind_row_cipher` compatibility for all `*_cipher` columns
   - Returns a signed summary: `{ total_rows, matched_patients, new_patients, conflicts, rejected_rows }`.
2. **Atomic Commit & Cryptographic Verification:**
   - Every committed row receives `migration_batch_id uuid` + `provenance` (`agent`, `source_hash = sha256(raw_payload)`, `migrated_at`).
   - All `*_cipher` columns are encrypted at commit time using the facility's active DEK and bound via `authz.bind_row_cipher` (`wumi1.<table_name>.<row_id>.<patient_id>.<column_name>.`).
   - Bulk-import rate-limit slots must be explicitly authorized via `super_admin_access` + `pending_approvals` (`G-41`) rather than disabling `authz.rate_limit_write()`.
3. **Rollback (`api_rollback_migration_batch(p_batch_id uuid)`):**
   - Permitted **only** if no post-migration clinical mutations (new addenda, dispenses, invoices, or merges) depend on rows in `p_batch_id`.
   - Deletes staged clinical rows in reverse FK order inside one transaction and writes a single `MIGRATION_ROLLBACK` event to `authz.audit_log`.
   - If post-migration clinical mutations already exist, hard rollback is refused; corrections must use `api_retract_observation` (`entered-in-error`) or `encounter_addenda`.

---

## Part B: Schema Migration Safety (Zero-Downtime Postgres)

Wumi's PostgreSQL kernel (192+ migrations, 60+ RLS tables, 144 `api_*` RPCs) enforces strict migration discipline:

1. **Immutable Migration History:** Never edit an already-applied migration file. All schema changes are additive, forward-only numbered files in `wumi-health/supabase/migrations/`.
2. **Expand-Contract Pattern for Zero Downtime:**
   - **Expand:** Add nullable columns, new tables, or new RPC signatures (`DEFAULT NULL`, e.g., `p_request_id uuid DEFAULT NULL` in `P-12` `…0200`) while keeping existing callers working.
   - **Backfill:** Populate new columns/ciphertexts in bounded batches (e.g., `phi_dek_v1` -> `phi_dek_v2` dual-read/write).
   - **Contract:** Enforce `NOT NULL` / drop old overloads (as in `MASTER-006` `…0191..0193`) only after all Flutter and Next.js callers are deployed.
3. **Mandatory Security & Structural Gates (`supabase test db`):**
   - **DB-11 Fail-First Authz:** Every `SECURITY DEFINER SET search_path = ''` RPC must check `auth.uid()`, `authz.is_active`, `authz.has_permission`, and `authz.has_patient_access` as its **first** executable block (`tenant_rpc_gate_test.sql`).
   - **Audit Triggers:** Every new table containing PHI or financial state must attach `authz.audit_row()` (`audit_trigger_gate_test.sql`).
   - **Read Rate Limits:** Every new `api_get_*` / `api_list_*` / `api_export_*` RPC must be wired to `authz.rate_limit_read` (`read_limits_coverage_test.sql`, `G-18`).
   - **Negative pgTAP Assertions (`SQL-07`):** Every migration must include negative tests proving cross-tenant invisibility, unprivileged refusal (`P0001`), and `ciphertext_context_mismatch` rejection.
   - **Never Use `supabase db reset` Against HIVE Registry:** HIVE registry lives on dedicated `:64330`; product DB on `:64322`.

---

## Part C: Retention, Cold Archival, Legal Hold & Research Export

### C.1 Cold Encounter Archival (`public.encounters_archive`, `G-48`) — `[IMPLEMENTED]`

- **Migration:** `20261117000176_archive_tier.sql` · **Evidence:** `archive_tier_test.sql` (22 pgTAP assertions).
- **How It Works:**
  - Moves finished encounters older than `authz.archive_settings.age_threshold` (currently `2 years`, `is_legal_retention_period = false` — an operational guess, **not** a legal policy) from `public.encounters` to `public.encounters_archive`.
  - **Lossless Conservation:** `count(encounters) + count(encounters_archive)` is conserved; `api_restore_encounter` reverses the move.
  - **Ciphertext Re-Binding:** `note_cipher`, `reason_narrative_cipher`, and `assessment_cipher` are re-bound to `encounters_archive` on move and re-bound to `encounters` on restore.
  - **Honest Limit (`encounter_has_dependents`):** Encounters with child rows (`observations`, `service_requests`, `medication_requests`, `attachments`, `invoices`) are **skipped** (`skipped_referenced`) rather than cascaded or broken.
  - **Manual Only:** `public.archive_old_encounters(p_age, p_dry_run, p_limit)` is deliberately **unscheduled** until `G-42` retention periods are signed and `G-50` legal hold exclusion is wired.

### C.2 Retention Policy & Dry-Run (`G-42`) — `[PENDING LEGAL]` + `[PENDING ENGINEERING]`

- **Current State:** **Nothing purges clinical data.** Only `cron.job_run_details` has a 7-day housekeeping purge (`…0121:670`). Meanwhile, `public.observations` still has a `FOR DELETE` RLS policy and `GRANT DELETE` from `…0033` that must be revoked.
- **Target Implementation (`decisions/G-42-retention.md` Option B):**
  1. Create `public.retention_policies (record_class PK, retention_period interval NULL, action text CHECK (action IN ('none','anonymise','delete')), signed_by uuid, signed_at timestamptz, version int)`.
  2. Enforce `CHECK (action = 'none' OR retention_period IS NOT NULL)` (`retention_period_unsigned` refusal).
  3. Ship `api_retention_dry_run()` returning `{ record_class, candidates, oldest_candidate_at, policy_version }` while excluding any patient under `authz.patient_on_legal_hold()` (`G-50`).
  4. Verify with `retention_policy_test.sql` (`plan(6)`). Do **not** enable scheduled deletion (Option C) until Legal + Clinical Governance sign each class's period and `reports` storage bucket deletion is implemented.

### C.3 Legal Hold (`G-50`) — `[PENDING LEGAL]` + `[PENDING ENGINEERING]`

- **Target Implementation (`decisions/G-50-legal-hold.md` Option B):**
  1. Create `public.legal_holds (id uuid PK, patient_id uuid NOT NULL, scope text, matter_reference text NOT NULL, reason text NOT NULL, placed_by uuid NOT NULL, placed_at timestamptz, released_by uuid, released_at timestamptz, release_reason text)`.
  2. Implement `authz.patient_on_legal_hold(p_patient_id uuid)` resolving through `public.patient_root(p_patient_id)` (`ADR-0012`) so merged duplicate charts are covered.
  3. Attach `BEFORE DELETE` trigger on `patients` (and revoke direct `DELETE` on `observations`, routing retractions through `api_retract_observation` which checks `patient_on_legal_hold`).
  4. Gate `api_place_legal_hold` / `api_release_legal_hold` on `legal.hold` permission.
  5. Verify with `legal_hold_test.sql` (`plan(8)`).

### C.4 Anonymized Research Export (`G-47`) — `[PENDING LEGAL]` + `[PENDING ENGINEERING]`

- **Current State:** `[NOT BUILT]` Zero research tables or de-identification pipelines exist (`G-47`, `G-74`).
- **Target Implementation (`decisions/G-47-de-identification.md` Option B):**
  1. **Materialized, Frozen Snapshots:** `public.research_datasets (id, version, salt_secret_ref, created_by, approved_by, row_count, created_at)` + `public.research_observations (dataset_id, pseudonym, age_band, sex, code_system, code_code, value_quantity, value_unit, effective_month, interpretation)`.
  2. **Hard Privacy Invariants:**
     - **Resolve `patient_root()` first** so merged patients are never double-counted.
     - **Per-dataset salted HMAC pseudonym** (separate Vault secret, never reusing `cnic_hmac_pepper_v1`, never storing a `patient_id -> pseudonym` lookup table).
     - **Zero free-text `*_cipher` columns** (enforced by `hasnt_column` pgTAP gate).
     - **Generalization from day one:** `age_band` and month-truncated `effective_month`.
     - **Consent exclusion:** Join against `consents` research opt-in/opt-out predicate before materialization.
  3. Verify with `research_deidentification_test.sql` (`plan(7)`).
