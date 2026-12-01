# Identity & Country-Adapter Architecture

> **Document Status:** Canonical Architecture Specification (2026-11-29)  
> **Scope:** Patient & practitioner identity, CNIC/UUID anchoring, claim-code lifecycle, merge-as-relationship (`ADR-0012`), NADRA Nishan integration seam, and the generalized `CountryAdapter` SPI ("pitch the grid, sell one cell").  
> **Honesty & Verification Boundary:** Core Pakistan CNIC normalization, blind-indexing, unclaimed record creation, hash-only `claim_code`, and `patients.merged_into` pointer schema are **Live**. The `CountryAdapter` SPI, multi-country `patient_identifiers` generalization, and `G-06` family-level consent resolver are **Target Architecture**. NADRA Nishan (`G-07`) is **Disabled / Blocked** on 7 commercial, legal, and sub-tenancy prerequisites.

---

## 1. Core Identity Architecture (UUID Anchor, Never National ID as PK)

Wumi Health separates **internal clinical record identity** from **external jurisdictional identifiers**:

1. **Internal Anchor (`patients.id uuid PRIMARY KEY`):** Every clinical record, consent grant, encounter, lab order, and prescription references `patients.id` (UUIDv4). National IDs (such as Pakistan's 13-digit CNIC) are **never** used as primary keys or foreign keys.
2. **External Identifiers (`public.patient_identifiers`):**
   - **Current Live State (PK-only, `ID-01`):** `api_register_patient` and `api_lookup_patient` normalize 13-digit Pakistan CNICs, encrypt the raw value into `value_cipher bytea`, and compute a keyed HMAC blind index `value_bidx bytea` via `authz.cnic_blind_index(cnic)` using `cnic_hmac_pepper_v1`.
   - **Row-Cipher Binding (`E-07` / `G-79`):** `patient_identifiers.value_cipher` is bound to its row/patient context via `authz.bind_row_cipher()` using the tag format `wumi1.<table_name>.<row_id>.<patient_id>.<column_name>.`, raising `P0001: ciphertext_context_mismatch` on cross-row ciphertext swapping. *(Target upgrade extends this binding to all 18 `*_cipher` columns across the schema.)*
   - **Zero Raw PHI in Logs (`G-31`):** `apps/hospital-web/scripts/check-phi-logs.mjs` (enforced in `npm run lint` and `tenant_rpc_gate_test.sql`) blocks logging raw CNICs, phone numbers, or names.

---

## 2. Patient Registration, Unclaimed Records & Claim-Code Lifecycle

Clinics must be able to register walk-in patients immediately—even when the patient does not yet have a Wumi account or smartphone, or when a national ID is temporarily unavailable (`ID-05`).

### 2.1 Registration & Unclaimed Records
- **Authoritative RPC:** `public.api_register_patient(..., p_request_id uuid DEFAULT NULL)` delegates to `api_register_patient_impl`.
- **Authority Check (`DB-11`):** Enforces `auth.uid() IS NOT NULL`, `authz.is_active`, and `encounter.write OR patient.register` as the **first** executable block before any table read, lock, or mutation.
- **Unclaimed Record (`user_id IS NULL`):** When a clinic registers a patient, `patients.user_id` is `NULL`. The clinic can immediately record encounters, lab orders, and prescriptions against the `patients.id` UUID.
- **Temporary Unverified ID (`ID-05`):** When a patient lacks a national ID at intake, the system issues an internal `app_id` / temporary `unverified` identifier rather than fabricating a national ID.

### 2.2 Hash-Only Claim-Code Lifecycle
1. At registration, the server generates a one-time `claim_code`, stores **only its cryptographic hash** in the database, and returns the encrypted `claim_code_cipher` once to the registering desk (for printing on the patient's token/receipt or QR health card `wumi:card:v1:<token>`).
2. When the patient later installs the Wumi mobile app and authenticates, they scan or enter the `claim_code` to bind `patients.user_id = auth.uid()`.
3. Once claimed, subsequent clinic registrations for the same CNIC fail closed with `already_active` or `cnic_matches_existing_record`, preventing duplicate account hijacking.

### 2.3 Offline Intake & Idempotency Reconciliation (`P-12` vs `OFF-01`)
> **Reconciled Design:** `OutboxEligibleOp.patientRegister` (wire value `'patient_register'`) is formalized under an explicit `OFF-01` ADR as an approved 5th offline-eligible operation because new-patient intake creates a net-new unclaimed record (`user_id IS NULL`) and fails closed on CNIC collision without mutating existing clinical state.

- **Idempotency Contract:** When `p_request_id IS NOT NULL`, `api_register_patient_impl` locks/inserts `public.patient_registration_requests` keyed by `UNIQUE (request_scope, request_key)` with `request_fingerprint = sha256(normalized_payload)`.
- **Replay Outcomes:**
  - Same `p_request_id` + same `request_fingerprint` → `idempotent_replay = true`, returning the original `patient_id` and `claim_code_cipher`.
  - Same `p_request_id` + different `request_fingerprint` → `RAISE EXCEPTION 'idempotency_conflict' USING ERRCODE = 'P0001'`.
  - Different `p_request_id` + concurrent identical CNIC → `ON CONFLICT (value_bidx) WHERE type = 'cnic' DO NOTHING` → returns `cnic_matches_existing_record` (zero `23505` unique-violation leaks).
- **Verification Gate:** Local migrations `20261126000199`–`000201` remain uncommitted until `patient_register_replay_test.dart` (unblocked via a test-only Storage/HTTP adapter for GoTrue session hydration) and physical device-restart E2E tests pass.

---

## 3. Merge-as-Relationship & Deduplication (`ADR-0012`, `G-06`, `P-09`)

> **Contradiction Resolved:** `PATIENT-IDENTITY.md` §4 / `ID-07` previously described a destructive row-moving merge with tombstones. Wumi's canonical architecture follows **`ADR-0012` (Merge-as-Relationship)**—clinical rows are **never moved or deleted** during a merge.

### 3.1 Possible-Duplicate Detection (`P-09`)
- `public.api_find_possible_patient_duplicates` checks normalized phone + surname + DOB and name + DOB combinations.
- **Privacy Invariants:** Returns match reasons only (no cross-facility patient IDs), enforces cross-facility invisibility via `authz.has_patient_access`, and logs every invocation to `authz.audit_log` as an audited `READ` (`op = 'possible_duplicate_check'`).

### 3.2 Pointer Schema & Root Resolution (`ADR-0012`)
- **Pointer Column:** Duplicate records link to the surviving canonical record via `patients.merged_into uuid REFERENCES public.patients(id)`.
- **Canonical Resolver:** `public.patient_root(p_patient_id uuid)` walks `merged_into` pointers (with cycle protection) to return the root `patients.id`.
- **Where `patient_root()` Must Be Applied:**
  1. All identity lookups (`api_lookup_patient`).
  2. All FHIR exports (`api_export_fhir_bundle`) and legacy migration deduplication.
  3. Legal hold checks (`authz.patient_on_legal_hold(patient_root(id))`, `G-50`).
  4. De-identified research cohort snapshots (`G-47` Option B) so merged patients are never double-counted.
- **Open Tail (`G-06`):** Cross-record clinician summary reads across merged duplicates require an explicit **family-level / merged-record consent resolver** (evaluating active `consents` across the merged graph) before any clinical data from a linked record is surfaced.

---

## 4. NADRA Nishan Integration Seam (`G-07`, `ID-08`–`ID-13`)

NADRA Nishan biometric/identity verification is **intentionally disabled** in production (`verification_unavailable`) and decoupled behind an adapter seam.

### 4.1 Hard Architectural Invariants
- **Non-Blocking Registration (`ID-09`):** If NADRA is unreachable or disabled, registration succeeds with `verification_status = 'unverified'` and returns `verification_unavailable` on explicit verification attempts.
- **Event-Only, Never Overwrites Demographics (`ID-10`):** Registry responses write an immutable row to `public.identity_verifications` and update `patient_identifiers.verification_status`. They **never** overwrite `patients` demographic fields; discrepancies surface a human review task.
- **No Offline Verification Replay (`ID-11`):** Verification requires live patient consent and facility billing attribution (`ID-13`); offline verification requests remain `pending` and are never queued for blind background replay.
- **Zero Biometric Storage (`NADRA-02`):** Raw fingerprints or biometric templates are never persisted in Wumi databases or logs.

### 4.2 Seven Blocking Prerequisites (`G-07`)
NADRA Nishan cannot be enabled until all 7 prerequisites are closed:
1. Commercial NADRA Nishan licence agreement.
2. Sandbox environment access and integration certification.
3. Approved NADRA terms of service.
4. `N-3` sub-tenancy / aggregator authorization for multi-clinic verification.
5. Explicit patient consent wording for biometric/NADRA verification.
6. Verification record retention window (`G-42` alignment).
7. Legal counsel sign-off.

---

## 5. Generalized Country-Adapter SPI ("Pitch the Grid, Sell One Cell")

To support regional expansion (**PK → KSA/MENA → AE → US → EU**) without rewriting core PostgreSQL security, consent, or clinical invariants, all jurisdictional logic is isolated behind the **`CountryAdapter` Service Provider Interface (SPI)**.

### 5.1 Generalized Database Schema
1. **`public.country_profiles`:**
   ```sql
   CREATE TABLE public.country_profiles (
     country_code   char(2) PRIMARY KEY,
     config         jsonb NOT NULL,
     residency_region text NOT NULL,
     default_locale text NOT NULL,
     rtl_enabled    boolean NOT NULL DEFAULT false,
     active         boolean NOT NULL DEFAULT false
   );
   ```
2. **Generalized `public.patient_identifiers`:**
   - Evolves from CNIC-only to `(id uuid PK, patient_id uuid FK, country_code char(2), id_type text, value_cipher bytea, value_bidx bytea, issuer_system text, verification_status text, verified_at timestamptz)`.
   - Uniqueness constraint: `UNIQUE (country_code, id_type, value_bidx)`.
   - Cipher binding: `authz.bind_row_cipher` AAD bound to `(table_name, row_id, patient_id, column_name)`.
3. **Generalized Lookup RPC:**
   - `api_lookup_patient(p_country_code char(2), p_id_type text, p_raw_value text, p_organization_id uuid)` delegates normalization and blind-index computation to the active country's `identityValidator`, preserving `ID-02` (clinician-gated), `ID-03` (0 rows → `not_found`, >1 row → defect surfaced), `ID-05` (`unverified` fallback), and `ADR-0012` `patient_root()` resolution.

### 5.2 TypeScript / Edge `CountryAdapter` Interface
```ts
export type CountryCode = 'PK' | 'SA' | 'AE' | 'US' | 'EU';

export interface CountryAdapter {
  readonly countryCode: CountryCode;

  readonly identityValidator: {
    readonly supportedTypes: readonly IdentifierType[]; // e.g. ['cnic'] | ['iqama', 'national_id']
    normalize(idType: string, raw: string): NormalizedId; // format/checksum only, never fabricates (ID-05)
    formatMasked(idType: string, last4: string, recordPrefix: string): string; // ID-04 / WF-10
    computeBlindIndex(idType: string, normalized: string, keyRef: string): Uint8Array;
  };

  readonly nationalRegistryAdapter: {
    readonly providerId: 'nadra_nishan' | 'absher_yakheen' | 'nphies' | 'disabled';
    verify(req: VerificationRequest): Promise<VerificationEvent>; // ID-08..ID-13: event-only, offline -> 'pending'
  };

  readonly dataResidencyPolicy: {
    readonly storageRegion: string; // e.g. 'ap-south-1' | 'me-central-1' | 'eu-central-1'
    readonly kmsKeyRing: string;    // per-tenant/region DEK wrapping (E-06 / G-40)
    readonly crossBorderTransferAllowed: boolean;
    readonly retentionPolicyId: string; // hooks into G-42 / G-44 / G-50
  };

  readonly terminologyProfile: {
    readonly diagnosisSystems: readonly string[];   // e.g. ['icd-10-am', 'snomed-ct']
    readonly medicationSystems: readonly string[];  // e.g. ['rxnorm', 'sfda-gtin']
    readonly labSystems: readonly string[];         // e.g. ['loinc', 'ucum']
    readonly licensedSystems: ReadonlySet<string>;  // unlicensed systems fall back to CodeableConcept.text (FHIR-06)
  };

  readonly localeRtl: {
    readonly defaultLocale: string; // e.g. 'ur-PK' | 'ar-SA' | 'en-US'
    readonly dir: 'ltr' | 'rtl';
    readonly fontFamilyToken: string; // 'Noto Nastaliq Urdu' | 'IBM Plex Sans Arabic'
    readonly lineHeightMultiplier: number; // e.g. 2.05 for Nastaliq (D-22 / G-24)
  };
}
```

### 5.3 Regional Cell Matrix

| Cell | Status | Identity Types | Registry Adapter | Residency & Law | Terminology & Locale |
|---|---|---|---|---|---|
| **PK** (Cell 1) | **Live Core** (NADRA disabled) | `cnic` (13-digit), `app_id` | `nadra_nishan` (`G-07` blocked) | `ap-south-1` / PK; PHC, DRAP, PECA 2016, PDPB | ICD-10, LOINC, UCUM; `ur-PK` / `en-PK` (RTL `G-24`) |
| **SA / KSA** (Cell 2) | **Target / Modeled** | `national_id`, `iqama` | `absher_yakheen`, `nphies` | `me-central-1` (in-country); PDPL, NDMO, 72h SDAIA | ICD-10-AM, SNOMED CT, SFDA-GTIN, NPHIES ValueSets; `ar-SA` RTL |
| **EU** (Future Cell) | **Target** | `eidas_id`, national EHIC | Member-state eHealth | `eu-central-1`; GDPR, EHDS (Primary + HDAB Secondary) | SNOMED CT, ICD-10, LOINC, UCUM; multi-locale LTR |
| **US** (Future Cell) | **Target** | `mrn`, `ssn_last4` (opt.) | — | US region; HIPAA / HITECH + executed BAAs (`G-46`) | SNOMED CT, ICD-10-CM, LOINC, RxNorm; `en-US` LTR |
