# GDPR & Pakistan Personal Data Protection Bill (PDPB) Engineering Guide

**Status:** Active Reference · Honest Baseline (Current Code vs `[PENDING ENGINEERING]` vs `[PENDING LEGAL]`)  
**Applies to:** `wumi-health` (PostgreSQL / Supabase / Flutter) & `wumi-platform` (`apps/hospital-web` Next.js)  
**Primary Sources:** `decisions/G-42-retention.md`, `decisions/G-44-deletion-anonymisation.md`, `decisions/G-47-de-identification.md`, `decisions/G-50-legal-hold.md`, `decisions/G-66-numeric-observation-values.md`, `compliance/PROCESSORS.md`, `compliance/ARCHIVE.md`, `compliance/LINEAGE.md`

---

## 1. Executive Summary & Honest Readiness Posture

Wumi Health's PostgreSQL-authoritative architecture already provides strong primitives for **access control**, **patient-held consent**, **immutable auditing**, and **portable data export**. However, full statutory compliance under the **EU General Data Protection Regulation (GDPR)** and **Pakistan's Personal Data Protection Bill (PDPB)** is **NOT** yet complete.

### What Exists vs. What Is Blocked

| Domain | Current State | Blocking Gaps / Owners |
|---|---|---|
| **Consent & Access Control** | `[IMPLEMENTED]` Scoped `public.consents`, `api_grant_consent`, `api_revoke_consent`, `public.vault_items`, `public.break_glass_grants`, `public.pdpb_consents`. | `[PENDING ENGINEERING]` `pdpb_consents` is keyed on `auth.users(id) ON DELETE CASCADE` (`…0005`), erasing accountability on account deletion; no `research` consent category (`consents.category` is `('labs','prescriptions','encounters','imaging')`). |
| **Access & Portability** | `[IMPLEMENTED]` `/api/patients/[id]/export`, `api_export_fhir_bundle` (`…0169`), `api_get_my_access_history`. | `[PENDING ENGINEERING]` `api_export_fhir_bundle` lacks consent-scoped filtering, emits non-standard root `exported_by`, omits 5 domain tables, and lacks dedicated `G-18` rate limiting. |
| **Retention & Minimisation** | `[IMPLEMENTED]` `public.encounters_archive` + `authz.archive_settings` (`G-48`, `2 years`, `is_legal_retention_period = false`). | `[PENDING LEGAL]` + `[PENDING ENGINEERING]` `G-42` (`retention_policies` + `api_retention_dry_run()`), `observations` direct `FOR DELETE` policy still open (`…0033`). |
| **Erasure / Anonymisation** | `[NOT BUILT]` No erasure RPC; 23 `ON DELETE CASCADE` FKs vs `ON DELETE RESTRICT` on `invoices` and `identity_verifications`. | `[PENDING LEGAL]` + `[PENDING ENGINEERING]` `G-44` (`deletion_requests` + `api_deletion_dry_run()` + tombstone `api_anonymise_patient`). |
| **Legal Hold** | `[NOT BUILT]` No `legal_holds` table or `patient_on_legal_hold()` helper. | `[PENDING LEGAL]` + `[PENDING ENGINEERING]` `G-50` (`legal_holds` + `patient_root()` resolution + `BEFORE DELETE` triggers). |
| **De-Identification / AI** | `[NOT BUILT]` Zero research/AI schema or de-identification pipeline. | `[PENDING LEGAL]` + `[PENDING ENGINEERING]` `G-47` Option B, `G-74`, `G-69..G-73`. |
| **Processors & Transfers** | `[IMPLEMENTED]` `public.processors` register (`api_list_processors()`, `G-46`). | `[PENDING LEGAL]` All production-relevant rows (`Supabase`, `Kong`) have `contract_status = 'unknown'` and `verified_at = NULL`; region residency unsigned. |
| **Breach Notification (72h)** | `[PARTIAL]` `authz.audit_log` + incident lifecycle RPCs (`G-54`). | `[PENDING ENGINEERING]` + `[PENDING LEGAL]` Automated alerting (`G-53`), `Server-Timing`/structured logs (`G-20/G-51`), statutory 72h SLA runbook & DPO appointment. |

> [!CAUTION]
> **Compliance Rule:** Never claim "GDPR compliant" or "PDPB compliant" externally until `[PENDING LEGAL]` baselines (retention periods, erasure scope, processor DPAs, data residency, and DPO/breach SLAs) are signed and the corresponding `[PENDING ENGINEERING]` migrations and pgTAP gates pass.

---

## 2. GDPR Articles Mapped to Wumi Postgres & Application Controls

### 2.1 Lawfulness, Fairness, Transparency & Principles (GDPR Art. 5 & Art. 6)

| GDPR Provision | Requirement | Wumi Technical Control | Status & Remediation |
|---|---|---|---|
| **Art. 5(1)(a)** Lawfulness, fairness, transparency | Clear lawful basis; patient visibility into who accessed their chart. | `public.consents`, `public.pdpb_consents`, `public.api_get_my_access_history()` (includes `break_glass_grants` visibility). | `[IMPLEMENTED]` Core consent & access history.<br>`[PENDING LEGAL]` Privacy notice & lawful-basis register per processing activity. |
| **Art. 5(1)(b)** Purpose limitation | Data collected for care is not silently reused for research or marketing. | `consents.category` (`labs`, `prescriptions`, `encounters`, `imaging`); `PRIVACY.md` P-10 blocks clinical data from leaving tenant for research/AI. | `[IMPLEMENTED]` Strict category scoping.<br>`[PENDING ENGINEERING]` Add explicit `research` / `scribe_audio` opt-in categories before enabling AI/research. |
| **Art. 5(1)(c)** Data minimisation | Collect and expose only what is necessary for the clinical purpose. | `api_lookup_patient_demographics` vs full chart; `vault_items` + `authz.is_vault_blocked()` hides patient-vaulted items even from clinicians. | `[IMPLEMENTED]` Vault blocking & scoped RPCs.<br>`[PENDING ENGINEERING]` Pre-claim pharmacy masking (current RLS is row-level, not column-level). |
| **Art. 5(1)(d)** Accuracy | Rectification of inaccurate clinical or demographic data. | `encounter_addenda` (immutable append-only corrections); `api_save_patient_identity` with CAS (`patients.updated_at`); `NADRA` non-overwrite (`ID-10`). | `[IMPLEMENTED]` Addenda & identity CAS.<br>`[PENDING ENGINEERING]` Resolve `G-27` (`baseVersion <= 0` bypass in `api_replay_outbox_write`). |
| **Art. 5(1)(e)** Storage limitation | Keep identifiable data no longer than necessary. | `encounters_archive` (`G-48`, `2 years`, `is_legal_retention_period = false`). | `[PENDING LEGAL]` + `[PENDING ENGINEERING]` `G-42` Option B (`retention_policies` + `api_retention_dry_run()`). |
| **Art. 5(1)(f)** Integrity & confidentiality | Encryption, RLS, auditability, tamper resistance. | 60+ tables under RLS (102 policies), `*_cipher` (`phi_dek_v1`), `authz.audit_log` (`audit_log_no_mutate`, `audit_log_no_truncate`), `check-phi-logs.mjs` (`G-31`). | `[PARTIAL]`<br>`[PENDING ENGINEERING]` Bind remaining 17 `*_cipher` columns (`G-79`), KMS per-tenant DEKs (`E-06/E-09`), mobile `ColumnCipher` wiring (`G-26`), encrypt `patients` demographics. |
| **Art. 6(1)** Lawful basis | Explicit basis per operation (Care/Contract/Legal Obligation/Consent). | Facility care via `authz.has_patient_access`; patient-controlled sharing via `consents`; emergency via `break_glass_grants`. | `[PENDING LEGAL]` Formal mapping of Art. 6(1)(b)/(c)/(f) vs Art. 9(2)(a)/(h) per workflow. |

### 2.2 Special Category Health Data (GDPR Art. 9)

Health and biometric data are prohibited from processing under **Art. 9(1)** unless an **Art. 9(2)** exception applies (e.g., **Art. 9(2)(a)** explicit consent, **Art. 9(2)(c)** vital interests, **Art. 9(2)(h)** preventive/occupational medicine & healthcare provision, **Art. 9(2)(i)** public health, **Art. 9(2)(j)** scientific research).

- **Healthcare Provision (`Art. 9(2)(h)`):** Enforced via `authz.is_active(facility_id)` + `authz.has_permission(...)` + `authz.has_patient_access(patient_id, category)`. Clinicians only access charts with an active encounter (`in-progress`), explicit `consents`, or a `break_glass_grants` emergency override (`Art. 9(2)(c)`).
- **Patient Vault (`Art. 9(2)(a)`):** `public.vault_items` + `authz.is_vault_blocked()` enforces patient-held denial ("Denial always wins") across 7 `SELECT` policies.
- **Biometrics (`NADRA Nishan`):** `NADRA-02` forbids storing raw biometric templates (`[IMPLEMENTED]` in spec; `nadra_nishan` is `disabled` returning `verification_unavailable` pending 7 prerequisites under `G-07`).
- **AI & Research (`Art. 9(2)(a)` / `Art. 9(2)(j)`):** `[NOT BUILT]` All AI Scribe audio (`scribe_audio`) and secondary research exports are blocked until `G-47` Option B de-identification and explicit consent predicates ship.

### 2.3 Data Subject Rights (GDPR Articles 15–22)

#### Art. 15 — Right of Access
- **Current Code:** `api_get_patient_record()`, `api_get_my_access_history()` (shows clinician reads and `break_glass_grants`).
- **Pending Engineering:** Ensure merged records resolved via `public.patient_root(uuid)` (`ADR-0012`) include family-level consent semantics (`G-06`) so a patient sees their complete unified history.

#### Art. 16 — Right to Rectification
- **Current Code:**
  - Demographics: `api_save_patient_identity` (with optimistic CAS via `patients.updated_at`).
  - Clinical records: Never overwritten after signing (`HC-01`); rectified via append-only `encounter_addenda` (`…0030`) and `api_retract_observation` (`entered-in-error`).
- **Pending Engineering:** Revoke direct `GRANT DELETE` / `FOR DELETE` policy on `public.observations` (`…0033`) and route all retractions through `api_retract_observation` checking `authz.patient_on_legal_hold()`.

#### Art. 17 — Right to Erasure ("Right to be Forgotten") — `G-44`
- **Current Reality:** **No erasure operation exists.** `patients` has no `DELETE` policy; 23 FKs use `ON DELETE CASCADE`, while `invoices.patient_id` (`…0131:49`) and `identity_verifications.patient_id` (`…0133:95`) use `ON DELETE RESTRICT`. Furthermore, `authz.audit_log` stores `to_jsonb(OLD)` permanently, and `reports` storage bucket bytes (`<patient_id>/…`) have no SQL delete path.
- **Target Engineering Design (`decisions/G-44-deletion-anonymisation.md` Option D → Option B):**
  1. **Phase 1 (Immediate — Option D):** Create `public.deletion_requests (id, patient_id, requested_by, request_type, reason, status, dry_run_report jsonb, reviewed_by, reviewed_at, executed_at)` and `api_deletion_dry_run(p_patient_id uuid)`.
  2. **Phase 2 (Post-Legal Sign-Off — Option B):** Implement `api_anonymise_patient(p_patient_id uuid, p_reason text)` (`SECURITY DEFINER SET search_path = ''`, DB-11 authz first):
     - Refuse with `P0001: patient_on_legal_hold` if `authz.patient_on_legal_hold(patient_root(p_patient_id))` is true (`G-50`).
     - Refuse with `P0001: already_anonymised` if already tombstoned.
     - Overwrite `patients` direct identifiers (`given_name = NULL`, `family_name = NULL`, `birth_date = NULL`, `app_id = 'anon-' || gen_random_uuid()`, `card_token = 'anon-' || gen_random_uuid()`).
     - Delete rows from `public.patient_identifiers` (removing `value_cipher` and `value_bidx` so CNIC lookup no longer resolves).
     - Preserve `encounters`, `observations`, `invoices`, and `identity_verifications` intact (clinical & financial integrity).
     - **Known Residual Limit:** `authz.audit_log.old_data` retains historical `given_name` / `app_id` snapshots; `reports` bucket PDFs require an out-of-band Storage API purge job.
     - **Verification:** `patient_anonymisation_test.sql` (`plan(8)`).

#### Art. 18 — Right to Restriction of Processing & Legal Hold (`G-50`)
- **Current Code:** `[NOT BUILT]` No restriction or litigation hold mechanism exists.
- **Target Engineering Design (`decisions/G-50-legal-hold.md` Option B):**
  - Table `public.legal_holds (id uuid PK, patient_id uuid NOT NULL, scope text, matter_reference text NOT NULL CHECK (length(trim(matter_reference)) > 0), reason text NOT NULL, placed_by uuid NOT NULL, placed_at timestamptz NOT NULL DEFAULT now(), released_by uuid, released_at timestamptz, release_reason text)`.
  - Helper `authz.patient_on_legal_hold(p_patient_id uuid)` resolving through `public.patient_root(p_patient_id)` (`ADR-0012`) so merged duplicate charts cannot bypass an active hold.
  - `BEFORE DELETE` trigger on `patients` and `observations` blocking purge when `authz.patient_on_legal_hold()` is true.
  - RPCs: `api_place_legal_hold`, `api_release_legal_hold` (gated on `legal.hold` permission).
  - **Verification:** `legal_hold_test.sql` (`plan(8)`).

#### Art. 20 — Right to Data Portability
- **Current Code:**
  - `/api/patients/[id]/export` (Next.js audited export).
  - `api_export_fhir_bundle(p_patient_id uuid)` (`…0169`, `VOLATILE`, writes `EXPORT` to `authz.audit_log`).
- **Pending Engineering:**
  - Remove non-standard top-level `exported_by` from FHIR `Bundle` (move to `Provenance` resource); use `Bundle.type = 'searchset'` or `'document'`.
  - Add consent-scoped filtering inside Postgres so unconsented categories are excluded before decryption.
  - Map remaining 5 resources (`AllergyIntolerance`, `Condition`, `DocumentReference`, `EpisodeOfCare`, `AuditEvent`).
  - Wire `api_export_fhir_bundle` to an expensive-read rate-limit bucket (`G-18`) and validate against HL7 `validator_cli.jar` in CI (`FHIR-03`).

#### Art. 21 & 22 — Right to Object & Automated Decision-Making
- **Art. 21 (Objection to Secondary Use):** Blocked by `G-47` (`consents` needs a `research` opt-in/opt-out predicate).
- **Art. 22 (Automated Decision-Making):** Wumi enforces human-in-the-loop by architecture:
  - AI Scribe (`AI-SCRIBE.md` `SC-03`): `[NOT BUILT]`, designed as `draft -> edited -> approved -> signed` — AI **never** auto-writes signed clinical records.
  - Lab reference flags (`observations.interpretation`): Deterministic mathematical band comparison (`…0082`), not profiling, and clinician-overridable (`interpretation_overridden`).

### 2.4 Privacy by Design, Records of Processing, Security & DPIA (GDPR Art. 25, 30, 32–35)

| Article | Control Area | Wumi Implementation & Gaps |
|---|---|---|
| **Art. 25** Data Protection by Design & Default | Default-private posture, DB-enforced RLS, blind-indexed CNICs. | `[IMPLEMENTED]` Per-patient consent defaults to `'private'` (`…0065`); `authz.cnic_blind_index` separates lookup from plaintext; `vault_items` denies by default.<br>`[PENDING ENGINEERING]` `pdpb_consents` FK must move from `auth.users(id) ON DELETE CASCADE` to `patient_root(id)` so consent accountability survives account deletion. |
| **Art. 30** Records of Processing Activities (RoPA) | Register of processors, data categories, and lineage. | `[IMPLEMENTED]` `public.processors` (`api_list_processors()`, `G-46`) and `api_get_lineage()` (`G-49`).<br>`[PENDING LEGAL]` Populate RoPA purposes, retention schedules (`G-42`), and verify `public.processors` (`verified_at`, `contract_status`). |
| **Art. 32** Security of Processing | Encryption, pseudonymisation, resilience, testing. | `[IMPLEMENTED]` TLS in transit, 18 `*_cipher` columns, 748+ / 1,635 pgTAP assertions.<br>`[PENDING ENGINEERING]` KMS per-tenant DEKs (`E-06/E-09`), key rotation `phi_dek_v2` (`E-08`), bind remaining 17 `*_cipher` columns (`G-79`), mobile `ColumnCipher` + Keystore (`G-26`), hosted PITR rehearsal (`G-05`), `patients` demographics encryption (`G-66` priority 1). |
| **Art. 33 & 34** Breach Notification (72h) | Notify supervisory authority within **72 hours**; notify data subjects without undue delay if high risk. | `[PARTIAL]` Incident lifecycle RPCs (`G-54`) and immutable `authz.audit_log` exist.<br>`[PENDING ENGINEERING]` Automated alerting (`G-53`), `x-request-id` edge-to-DB tracing (`G-20/G-51`), per-facility write freeze (`G-52`).<br>`[PENDING LEGAL]` 72h notification runbook, DPO contact, and statutory template. |
| **Art. 35** Data Protection Impact Assessment (DPIA) | Mandatory before high-risk processing (large-scale health data, biometrics, AI). | `[PENDING LEGAL]` No formal DPIA is signed. Must be completed before: (1) any EU/UK production launch, (2) enabling `nadra_nishan` biometrics (`G-07`), or (3) enabling AI Scribe / Research Engine (`G-47`, `G-69..G-74`). |

### 2.5 International Data Transfers (GDPR Art. 44–49)

- **Current State:** `public.processors` (`compliance/PROCESSORS.md`) lists `Supabase` with `data_location = 'Vendor region per project settings'` and `contract_status = 'unknown'`.
- **Engineering Requirement:**
  1. Pin `CountryAdapter.dataResidencyPolicy.storageRegion` (e.g., `eu-central-1` for EU tenants, `me-central-1` for KSA, approved region for PK) and `crossBorderTransferAllowed = false` unless explicitly authorized.
  2. Execute **Standard Contractual Clauses (SCCs)** + Transfer Impact Assessment (TIA) for any non-EEA sub-processor, recorded in `public.processors` with `contract_status = 'signed_dpa'` and `verified_at = now()` **before** production PHI enters that path.
  3. Block AI Gateway (`AI-GATEWAY.md` `AG-01/AG-02`) from routing clinical tasks to any LLM provider lacking a signed DPA/SCC and matching `storageRegion`.

---

## 3. Pakistan Personal Data Protection Bill (PDPB) Alignment

> [!NOTE]
> Pakistan's **Personal Data Protection Bill (PDPB)** (drafts 2023–2024; National Commission for Personal Data Protection — NCPDP) is not yet fully operationalized in all secondary rules. All statutory deadlines, localisation thresholds, and regulatory registration mechanics below are marked `[PENDING LEGAL]` for final Pakistani counsel verification.

| PDPB Concept | Expected Requirement | Wumi Control & Schema Mapping | Status |
|---|---|---|---|
| **Sensitive Personal Data (Health & Biometrics)** | Explicit consent required for processing health, genetic, or biometric data; heightened security safeguards. | `public.pdpb_consents` (`…0005`), `public.consents` (`api_grant_consent` / `api_revoke_consent`), `NADRA-02` (no raw biometric storage). | `[IMPLEMENTED]` Consent tables.<br>`[PENDING ENGINEERING]` Re-key `pdpb_consents` away from `auth.users(id) ON DELETE CASCADE` so consent logs survive account deletion. |
| **Notice & Purpose Limitation** | Inform data principal of purpose, retention, and third-party sharing prior to collection. | Patient registration & consent flows; `public.processors` register. | `[PENDING LEGAL]` Urdu/English privacy notice text + retention disclosure (`G-42`). |
| **Right to Access, Correction & Erasure** | Right to obtain copy of data, correct inaccuracies, and request erasure when purpose is fulfilled. | `api_export_fhir_bundle`, `api_get_my_access_history`, `encounter_addenda`. | `[PENDING ENGINEERING]` `G-44` `deletion_requests` + `api_anonymise_patient` + `G-50` `legal_holds`. |
| **Critical Personal Data Localisation** | Draft PDPB classifies health/government-linked data (or data held by designated critical sectors) as requiring **in-country storage** or mirrored copy in Pakistan, with cross-border transfer restricted to NCPDP-approved jurisdictions or explicit consent. | `CountryAdapter.dataResidencyPolicy` (`storageRegion`, `kmsKeyRing`, `crossBorderTransferAllowed`). | `[PENDING LEGAL]` Confirm whether Supabase cloud hosting outside PK is permitted or if in-country PK hosting / dedicated local Postgres is mandatory (`PROCESSORS.md` item 2). |
| **Breach Notification** | Prompt notification to NCPDP and affected data principals (typically 72h benchmark in drafts). | `authz.audit_log`, incident RPCs (`G-54`). | `[PENDING ENGINEERING]` `G-53` alerting + `[PENDING LEGAL]` breach SLA. |

---

## 4. Prioritized Engineering Action Checklist

1. **`[G-42 / G-44 / G-50]` Ship Retention, Erasure Dry-Run & Legal Hold Together:**
   - Implement `retention_policies` (`action = 'none'`, `retention_period = NULL`) + `api_retention_dry_run()`.
   - Implement `deletion_requests` + `api_deletion_dry_run()` (do not enable `api_anonymise_patient` until legal signs clinical/invoice scope).
   - Implement `legal_holds` + `authz.patient_on_legal_hold(patient_root(uuid))` + `BEFORE DELETE` trigger on `patients` and `observations`.
   - Revoke direct `DELETE` on `public.observations` (`…0033`) and route retractions through `api_retract_observation`.
2. **`[G-46]` Close Processor Register Gaps:** Execute DPAs/SCCs for Supabase and any SMS/WhatsApp/AI vendors; update `public.processors.contract_status` and `verified_at`.
3. **`[pdpb_consents]` Fix Accountability Cascade:** Migrate `pdpb_consents` FK from `auth.users(id) ON DELETE CASCADE` to `patient_root(id)` (or `ON DELETE RESTRICT` / tombstone).
4. **`[E-06..E-09 / G-79 / G-26]` Harden Cryptography:** Bind the remaining 17 `*_cipher` columns with `authz.bind_row_cipher`, add KMS-wrapped per-tenant DEKs + `phi_dek_v2` rotation, encrypt `patients` demographics, and complete mobile `ColumnCipher` wiring.
5. **`[G-47]` Gate Secondary Use:** Keep all research/AI exports disabled until `G-47` Option B (salted per-dataset snapshots, `patient_root()`, `consents` research opt-in/opt-out, zero `*_cipher` columns) is signed and tested.
