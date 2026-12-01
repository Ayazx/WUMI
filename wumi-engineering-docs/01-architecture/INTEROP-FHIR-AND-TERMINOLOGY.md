# Interoperability: HL7 FHIR R4 & Terminology Governance

> **Document Status:** Canonical Architecture Specification (2026-11-29)  
> **Scope:** HL7 FHIR R4 (v4.0.1) endpoints, Bundle structure (`exported_by` → `Provenance`), 17-resource domain mapping, consent-scoped filtering, blocking HL7 CI validator (`FHIR-03`), round-trip import (`FHIR-01`), and clinical terminology/unit governance.  
> **Honesty & Verification Boundary:** `api_export_fhir_bundle` (migration `20261117000169`) and `api_validate_fhir_export` are **Live** in local dev DB for 8 core resource types (`fhir_export_test` 12/12, `fhir_export_validation_test` 6/6). HTTP endpoints (`CapabilityStatement`, `$validate`, `$everything`), `Provenance`-based attribution replacing `exported_by`, all 17 resource mappings, consent-scoped bundle filtering, `G-18` read rate-limiting, and CI `validator_cli.jar` (`FHIR-03`) are **Target Architecture**.

---

## 1. Architectural Principle: Disclosure Enforcement Inside PostgreSQL

Wumi's interoperability layer never relies on application-layer filtering to enforce patient privacy. All FHIR R4 exports, searches, and imports execute through `SECURITY DEFINER SET search_path = ''` PostgreSQL RPCs that enforce `DB-11` authority checks, `ADR-0012` `patient_root()` resolution, and `consents` / `break_glass_grants` predicates **before** decrypting any `*_cipher` column.

---

## 2. FHIR R4 HTTP & RPC Surface

| Endpoint / RPC | Method | Purpose & Contract | Rate Limit & Audit |
|---|---|---|---|
| `/fhir/r4/metadata` | `GET` | Returns `CapabilityStatement` (`fhirVersion: "4.0.1"`), declaring normative vs Trial Use maturity per resource (`FHIR-R4-STANDARDS.md` §2), supported `_search` params, `$validate`, and `$everything`. | Public/authenticated metadata; `read` bucket (`G-18`). |
| `/fhir/r4/Patient/{id}/$everything` | `GET` | Backed by `api_export_fhir_bundle(p_patient_id uuid, p_bundle_type text DEFAULT 'searchset', p_consent_scope text[] DEFAULT NULL)`. | Dedicated expensive-export bucket (`G-18`); `VOLATILE` with `authz.audit_log` `EXPORT` entry (`FHIR-04`). |
| `/fhir/r4/$validate` | `POST` | Validates inbound or outbound resources against Wumi's R4 `StructureDefinition` profiles; returns FHIR `OperationOutcome`. | Authenticated; `read` bucket. |
| `api_validate_fhir_export(p_patient_id uuid)` | `RPC` | Live SQL validator returning `{ok, fhirVersion, issues, entry_count}`. | `VOLATILE` audited read. |
| `api_import_fhir_bundle(p_batch_id uuid, ...)` | `RPC` | Target round-trip import (`FHIR-01` / `FHIR-05`) staged via `migration_staging` with dry-run validation before commit. | `super_admin_access` + `pending_approvals` or authorized facility migration role. |

---

## 3. Bundle Schema Fixes (`exported_by` → `Provenance`)

> **Contradiction Resolved:** `FHIR-EXPORT.md` line 29 emitted a non-standard top-level `exported_by` field on `Bundle` (violating HL7 R4 `Bundle` schema and `FHIR-03`) and used `Bundle.type = 'collection'`, conflicting with `FHIR-R4-STANDARDS.md` §4.

1. **Remove Non-Standard Root Fields:** Strip `exported_by` from the `Bundle` root object. `Bundle` contains only standard R4 elements (`resourceType`, `id`, `meta`, `type`, `timestamp`, `total`, `entry`).
2. **Standard `Bundle.type`:**
   - Use `Bundle.type = 'searchset'` for `$everything` and `_search` responses.
   - Use `Bundle.type = 'document'` (with a leading `Composition` resource) for signed clinical summaries.
3. **Exporter Attribution via `Provenance`:** Emit a `Provenance` resource inside `Bundle.entry[]`:
   - `Provenance.target`: references to the exported `Patient` / clinical resources.
   - `Provenance.recorded`: export timestamp (`now()`).
   - `Provenance.activity`: coded `EXPORT` (`http://terminology.hl7.org/CodeSystem/v3-DataOperation`).
   - `Provenance.agent[].who`: `Practitioner/<id>` and/or `Organization/<facility_id>`.
4. **Source Timestamp Fidelity (`FHIR-02`):** `meta.lastUpdated` on every resource entry MUST come from the source row's `updated_at` column—never synthesized from the export execution time.

---

## 4. Complete 17-Resource Domain Mapping

### 4.1 Core & Existing Resources (12)
1. **`Patient`**: Uses generalized `CountryAdapter` identifiers (`patient_identifiers` with `system` URI per country/id_type) + internal `app_id`.
2. **`Organization`**: Facility metadata (`facilities`).
3. **`Practitioner`**: Clinician / lab tech / pharmacist licensing & specialties (`api_set_practitioner_specialties`).
4. **`Consent`**: Active/revoked `consents` and `pdpb_consents` mapped to R4 `Consent.provision`.
5. **`Encounter`**: Visit records (`reasonCode` validated; `assessment_cipher`, `note_cipher`, `reason_narrative_cipher` bound via `authz.bind_row_cipher`).
6. **`ServiceRequest`**: Lab/diagnostic orders.
7. **`DiagnosticReport`**: Lab reports with `PROVISIONAL` vs `FINAL` (`released_at`) status parity (`P-02`).
8. **`Observation`**: Quantitative/coded lab results & vitals, enforcing `G-67` panel-to-analyte FK validation and `P-02` unit safety (`lab_unit_safety.sql`).
9. **`MedicationRequest`**: Prescriptions with `G-82` contraindication/re-authorization provenance.
10. **`MedicationDispense`**: Pharmacy dispenses with batch/lot traceability and `interaction_override_reason_cipher`.
11. **`Provenance`**: Export attribution, encounter signing, and lab release events (`G-25`).
12. **`Appointment`**: Scheduled visits (`P-10` scheduling).

### 4.2 Newly Mapped Resources (5)
13. **`AllergyIntolerance`**: Mapped from `public.allergy_intolerances` (`note_cipher` decrypted only when consented).
14. **`Condition`**: Mapped from `public.conditions` and `encounter_diagnoses`.
15. **`DocumentReference`**: Mapped from `public.attachments` using short-lived signed URLs or SHA-256 content hash pointers—never raw un-audited storage bucket URLs.
16. **`EpisodeOfCare`**: Mapped from `public.episode_of_care`.
17. **`AuditEvent`**: Mapped from `authz.audit_log` for patient-facing access history (`api_get_my_access_history`) and compliance exports.

---

## 5. Consent-Scoped Bundle Filtering

When `api_export_fhir_bundle` executes:
1. **Authority & Root Resolution:** Verify caller `authz.has_permission` / `authz.has_patient_access` (`DB-11`), then resolve `v_root_id := public.patient_root(p_patient_id)` (`ADR-0012`).
2. **Category Predicate Evaluation:** Evaluate active `public.consents` (`category IN ('labs', 'prescriptions', 'encounters', 'imaging')`) and active `break_glass_grants` inside PostgreSQL.
3. **Pre-Decryption Exclusion:** Unconsented resource categories are excluded in the SQL `WHERE` clause **before** `authz.decrypt_phi(...)` is ever called. Unconsented `*_cipher` columns never enter memory or JSON serialization.
4. **Denial Wins:** Consistent with Wumi's consent constitution, any active denial or missing grant excludes the category.

---

## 6. Blocking HL7 R4 CI Validator Gate (`FHIR-03`) & Round-Trip Import (`FHIR-01`)

- **CI Validator (`FHIR-03`):** CI runs the official HL7 FHIR R4 Validator (`validator_cli.jar`, v4.0.1) against:
  1. `GET /fhir/r4/metadata` (`CapabilityStatement`).
  2. Exported `golden-bundle.json` covering **all 17 resource types**.
  3. Synthetic round-trip import (`FHIR-01` / `FHIR-05`).
  - **Gate Rule:** Zero HL7 validation `error` issues permitted; structural regressions fail the build.
- **Round-Trip & Legacy Migration Import (`FHIR-01`):**
  - Inbound FHIR R4 `Bundle`s (alongside CSV and HL7 v2 `ADT^A04/A08`, `ORU^R01`, `RDE^O11`) stage into `migration_staging` (`raw_payload_cipher bytea`), undergo `api_migration_dry_run(p_batch_id)` (`ROLLBACK`-only check of schema, `unit_map`, terminology codes, and `cnic_blind_index` deduplication), and commit atomically with `migration_batch_id` + `Provenance`.

---

## 7. Terminology, Unit Safety & Licensing Governance

### 7.1 Canonical Code Systems & Regional Profiles
| Domain | Primary Systems | Country-Adapter Extensions (`CountryAdapter.terminologyProfile`) |
|---|---|---|
| **Diagnoses / Problems** | `ICD-10`, `SNOMED CT` | `ICD-10-AM` (KSA/NPHIES), `ICD-10-CM` (US) |
| **Medications** | `RxNorm` | `SFDA-GTIN` (KSA), local DRAP/formulary mappings (PK) |
| **Laboratory & Vitals** | `LOINC`, `UCUM` | Facility/panel-validated `unit_map` + `codes.aliases` |

### 7.2 Licensing & Unmapped-Code Fallback (`TM-*`, `FHIR-06`)
- **Licensed-System Check:** `CountryAdapter.terminologyProfile.licensedSystems` gates which proprietary code systems (e.g., `SNOMED CT`, `ICD-10-AM`) may be emitted as coded `Coding` entries in a given deployment.
- **Zero Silent Code Drops (`FHIR-06`):** If a clinical concept uses an unseeded or unlicensed code system, Wumi preserves the clinician's narrative in `CodeableConcept.text` and flags the unmapped status rather than dropping the concept or fabricating a code.
- **Version Pinning:** Terminology lookups pin against `authz.pin_terminology_version()` so historical lab interpretations and cohort queries remain reproducible.

### 7.3 Unit Safety & Reference Range Governance (`P-01`, `P-02`, `G-67`)
- **Server-Authoritative Lab Ranges (`P-01`):** `apps/hospital-web/src/lib/lab-observations.mjs` and SQL RPCs enforce server-authoritative reference ranges and display names; non-numeric values in numeric analyte slots are rejected.
- **Panel-to-Analyte FK (`G-67`):** Observations must reference a valid analyte belonging to the ordered panel.
- **Mandatory Unit Trigger (`P-02`):** `lab_unit_safety.sql` (`BEFORE INSERT OR UPDATE` trigger) rejects `NULL` or blank `value_unit` whenever `reference_range_low` or `reference_range_high` is present, and preserves `D5-11` unit-mismatch checks against `unit_map`.
- **Numeric Observation Policy (`G-66` Option A):** `observations.value_quantity`, `reference_range_low`, and `reference_range_high` remain plaintext `numeric` (behind RLS and audited RPCs) so server-side `interpretation` (`N/L/H/LL/HH/A`) and unit-safe trends (`GROUP BY code_code, value_unit`) remain functional in SQL.
