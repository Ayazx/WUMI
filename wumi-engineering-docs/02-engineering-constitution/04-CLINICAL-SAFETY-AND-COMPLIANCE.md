# Clinical Safety and Compliance Constitution

Doc ID: WUMI-CON-004 · Version: 2.0 (Consolidated) · Status: **In Force** (Legal & CSO sign-offs marked `[PENDING]` where unexecuted)  
Supersedes: `constitution/05-HEALTHCARE/CLINICAL-SAFETY.md`, `CLINICAL-DATA-INTEGRITY.md`, `08-SECURITY-AND-PRIVACY/DATA-GOVERNANCE.md`, `FHIR-R4-STANDARDS.md`, `PATIENT-IDENTITY.md`

---

## 1. Clinical Safety Rules (`CS-01`..`CS-06`) & Hazard Controls

Wumi is not a certified medical device; no document may claim regulatory clearance.

- **CS-01 (No Silent Safety Bypass):** No allergy, drug-interaction, or unit safety check may be bypassed without a recorded actor, timestamp, and non-empty reason (`HS-02`).
- **CS-02 (Clinical Refusal Language):** Safety refusals MUST name the hazard in clinical language (e.g., *"Allergy to penicillin recorded 2026-03-02"*), never only a raw error code.
- **CS-03 (Server-Enforced Safety):** A safety-critical screen must never rely on a client-side check; all safety rules execute inside PostgreSQL RPCs.
- **CS-04 (Clinician Sign-Off on Safety Changes):** Any change to a clinical safety check requires written Clinical Safety Officer (`G-68`) sign-off in the PR.
- **CS-05 (AI Draft Gate):** AI output is strictly a draft until a named clinician signs (`AI-01`).
- **CS-06 (Compensating Controls):** A known hazard may ship only with a documented compensating control and a dated review.

### 1.1 High-Risk Clinical Integrity Invariants (`DI-01`..`DI-08`)
- **Immutable Signed Encounters:** Signed encounters cannot be edited; corrections append `encounter_addenda` (`HS-03`).
- **Provisional vs. Final Lab Results:** Unreleased lab results MUST render as `PROVISIONAL` (`H-05`); unit mismatches are hard-rejected without implicit conversion (`H-04`); panel-to-analyte FK validation (`G-67`) prevents mismatched analytes.
- **Patient Merge-as-Relationship (ADR-0012 / `G-06`):** Duplicate patients are linked via `patients.merged_into` and resolved via `public.patient_root(uuid)` with **no row movement** and full audit lineage (cross-record clinician summary requires explicit family-level consent resolution).
- **Timestamps & Provenance (`DI-01`..`DI-04`):** `created_at`/`updated_at` are DB-assigned; offline writes preserve device time alongside server receipt time; `provenance` distinguishes human-authored, imported, and AI-drafted facts.

---

## 2. Contraindication Governance (`G-82` & `G-68`)

### 2.1 Mandatory Governance Prerequisite (`G-68`)
Before commercial clinical launch, Wumi MUST appoint a named **Clinical Safety Officer (CSO)** and establish a **Clinical Incident & Hazard Review Board** with `CS-04` sign-off authority.

### 2.2 Resolving the `G-82` UI/RPC Contradiction
Previously, `api_dispense_medication` hard-stopped `contraindicated` pairs (`contraindicated_blocked`), while `pharmacy/page.tsx`, `errors.ts`, and `API-STANDARDS.md` promised an override picker. This contradiction is resolved by the CSO signing **one** of two mutually exclusive contracts:
- **Option B (Hard Stop — Recommended, matches RPC):** Rename refusal code to `interaction_override_forbidden`; remove all 6 override reasons from the contraindicated branch in `pharmacy/page.tsx`; update `errors.ts` and `API-STANDARDS` to instruct the pharmacist to contact the prescriber to cancel or substitute, with patient-facing counselling copy.
- **Option A (Prescriber Re-Authorisation):** Require a separate prescriber-signed `medication_reauthorizations (id, medication_request_id, finding_id, prescriber_uid, coded_reason, authorized_at, expires_at)` record with a CSO-approved closed reason set (excluding `benefit_outweighs_risk`) and `aal2` step-up.

**Invariant:** `api_dispense_medication`, `errors.ts`, `API-STANDARDS`, and `pharmacy/page.tsx` MUST be 1:1 aligned and gated by `contraindication_policy_test.sql` + Playwright picker tests.

---

## 3. Immutable Audit, Retention, Erasure & Legal Hold (`G-42`, `G-44`, `G-50`)

### 3.1 Immutable Audit & Revoked Direct `DELETE`
- `authz.audit_log` is append-only (`audit_log_no_mutate`, `audit_log_no_truncate`). Archiving old encounters (`encounters_archive`, `G-48`) MUST preserve `audit_log.row_pk` resolution (`DG-03`).
- **Direct `DELETE` on `observations` Revoked:** `FOR DELETE` RLS policy is dropped and `REVOKE DELETE ON public.observations FROM authenticated, anon` is enforced. Clinical retractions flow exclusively through `api_retract_observation(p_observation_id, p_reason)` (`SECURITY DEFINER`), which marks `status = 'entered-in-error'` and refuses if `authz.patient_on_legal_hold(v_patient_id)` is true.

### 3.2 Legal Hold (`G-50`), Retention (`G-42`) & Erasure (`G-44`)
- **Legal Hold (`G-50`):** `public.legal_holds` + `authz.patient_on_legal_hold(uuid)` (resolving via `patient_root()`). `BEFORE DELETE` triggers on `patients` and `observations` block any purge while a legal hold is active.
- **Retention Policies (`G-42`):** `public.retention_policies` + `api_retention_dry_run()` (`action = 'none'` until legal sign-off). Draft baselines `[PENDING LEGAL]`: C4 clinical 10y, C3 identifiers life of record, C2 financial 7y, C1 operational 2y, Audit 7y immutable, Logs 30d.
- **Erasure / Anonymisation (`G-44`):** `public.deletion_requests` + `api_deletion_dry_run()` tombstones `patients` direct identifiers and removes `patient_identifiers` while preserving `invoices`/`identity_verifications` (`ON DELETE RESTRICT`) and `authz.audit_log` integrity, blocked by `legal_holds`. `pdpb_consents` binds to `patient_root(id)` rather than `auth.users(id) ON DELETE CASCADE` so consent history survives account deletion.

### 3.3 Processor Register & Legal Honesty (`G-46`)
- `public.processors` (`api_list_processors()`) tracks every external vendor (`Supabase`, `Kong`, future AI/SMS/NADRA). Production PHI processing is **forbidden** for any processor with `contract_status = 'unknown'` or without a signed DPA/BAA (`AG-02`/`C1`).
- **Jurisdictional Compliance Status:** Pakistan PDPB, US HIPAA/HITECH, KSA PDPL/NPHIES, and EU GDPR/EHDS technical controls are mapped, but certifications and legal determinations remain **`[PENDING LEGAL]`** until signed by counsel.

---

## 4. Country-Adapter SPI & FHIR R4 Conformance (`FHIR-01`..`FHIR-06`)

- **Country-Adapter SPI (`CountryAdapter`):** Decouples the clinical/consent kernel from regional identity (`cnic` vs `iqama`/`national_id` in generalized `patient_identifiers` with `UNIQUE(country_code, id_type, value_bidx)`), national registries (`nadra_nishan` gated on 7 prerequisites `G-07`, `absher_yakheen`, `nphies`, `disabled`), data residency/KMS key rings, terminology profiles (`licensedSystems` fallback to `CodeableConcept.text`), and `localeRtl` (`ur-PK`, `ar-SA`, `en-US`).
- **FHIR R4 Conformance:** `GET /fhir/r4/metadata` (`CapabilityStatement`), `GET /fhir/r4/Patient/{id}/$everything` (`api_export_fhir_bundle` with `Bundle.type = 'searchset'`, `Provenance` resource replacing non-standard root `exported_by`, consent-scoped filtering inside Postgres, expensive-read rate limit `G-18`, and `EXPORT` audit), `POST /fhir/r4/$validate`, all 17 domain resources mapped, and blocking HL7 `validator_cli.jar` (v4.0.1) CI gate (`FHIR-03`).
