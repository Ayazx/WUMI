# HIPAA & HITECH Compliance Engineering Guide

**Status:** Active Reference · Honest Baseline (Current Code vs `[PENDING ENGINEERING]` vs `[PENDING LEGAL]`)  
**Applies to:** `wumi-health` (PostgreSQL / Supabase / Flutter) & `wumi-platform` (`apps/hospital-web` Next.js)  
**Primary Sources:** `compliance/PROCESSORS.md`, `decisions/G-42-retention.md`, `decisions/G-44-deletion-anonymisation.md`, `decisions/G-50-legal-hold.md`, `decisions/G-66-numeric-observation-values.md`, `decisions/G-85-deny-override.md`, `security/SUPER-ADMIN-REACH.md`

---

## 1. Applicability & Honest Readiness Posture

Wumi Health is Pakistan-first with MENA next, and is **not yet deployed** for US Covered Entities or Business Associates. Before any Protected Health Information (**PHI**) subject to the **Health Insurance Portability and Accountability Act (HIPAA)** and the **HITECH Act** touches Wumi infrastructure:
1. Wumi must execute **Business Associate Agreements (BAAs)** with every upstream sub-processor (`Supabase`, hosting, KMS, telemetry, SMS, LLM vendors) in `public.processors` (`G-46`).
2. All `[PENDING ENGINEERING]` cryptographic, access-control, and operational gaps below must be closed and verified.

> [!CAUTION]
> **Honest Baseline:** Today, `public.processors` has `contract_status = 'unknown'` for `Supabase` and `Kong`, `phi_dek_v1` is a single shared key without KMS/HSM sealing (`E-06/E-09`), 17 of 18 `*_cipher` columns lack row-context binding (`G-79`), mobile `ColumnCipher` wiring is incomplete (`G-26`), and hosted PITR is unrehearsed (`G-05`). Wumi is **NOT** HIPAA-ready for US production PHI today.

---

## 2. HIPAA Privacy Rule (45 CFR Part 160 & Part 164, Subpart E)

| Privacy Rule Requirement | Regulatory Standard | Wumi Control & Schema Mapping | Status & Gaps |
|---|---|---|---|
| **Treatment, Payment, Healthcare Operations (TPO)** (`§164.506`) | Use/disclosure of PHI for TPO without separate authorization; patient-controlled sharing outside care team. | `authz.has_patient_access(patient_id, category)` permits active encounter (`in-progress`) clinicians; `public.consents` governs external/cross-facility sharing; `billing` / `rails_entries` scoped by `billing.view`/`billing.write`. | `[IMPLEMENTED]` Core TPO & consent.<br>`[PENDING ENGINEERING]` Resolve `G-41` (`super_admin` currently reaches `has_patient_access` branch 2 across all tenants with an open encounter). |
| **Minimum Necessary Standard** (`§164.502(b)`, `§164.514(d)`) | Limit PHI access and disclosure to the minimum necessary for the user's role. | 18 granular permissions in `authz.permissions`; 144 `api_*` RPCs enforce role + facility + patient checks; `api_lookup_patient_demographics` avoids full chart load at reception; `vault_items` blocks vaulted data. | `[IMPLEMENTED]` Role/permission scoping.<br>`[PENDING ENGINEERING]` Pre-claim pharmacy masking (row-level RLS does not yet mask drug names pre-claim); `G-85` deny-override subset restriction. |
| **Patient Right of Access** (`§164.524`) | Patients must be able to inspect and obtain an electronic copy of their designated record set (within 30 days). | `/api/patients/[id]/export`, `api_export_fhir_bundle` (`…0169`), `api_get_patient_record`, `api_get_my_access_history` (accounting of disclosures including `break_glass_grants`). | `[IMPLEMENTED]` Export & access-history RPCs.<br>`[PENDING ENGINEERING]` Complete 17-resource FHIR R4 mapping, consent-scoped filtering, and `FHIR-03` HL7 validation. |
| **De-Identification** (`§164.514(a)-(b)`) | Safe Harbor (18 identifiers removed) or Expert Determination before secondary/research release. | `[NOT BUILT]` Zero research/de-identification pipeline exists (`G-47`, `G-74`). | `[PENDING LEGAL]` + `[PENDING ENGINEERING]` `G-47` Option B (salted per-dataset snapshots, `patient_root()`, `age_band`, month-truncated dates, zero `*_cipher` columns). |

---

## 3. HIPAA Security Rule (45 CFR Part 164, Subpart C)

### 3.1 Administrative Safeguards (`§164.308`)

| Standard | Implementation Specification | Wumi Control & Status |
|---|---|---|
| **Security Management Process** (`§164.308(a)(1)`) | Risk analysis, risk management, sanction policy, information system activity review. | `[IMPLEMENTED]` Threat model (`THREAT-MODEL.md`), architectural gap register (`G-01..G-85`), immutable `authz.audit_log`.<br>`[PENDING GOVERNANCE]` Formal annual risk assessment sign-off; named Clinical Safety Officer (`G-68`). |
| **Assigned Security Responsibility** (`§164.308(a)(2)`) | Designated Security Official. | `[PENDING GOVERNANCE]` Formalize Security Officer & Data Protection Lead assignments. |
| **Workforce Security & Access Management** (`§164.308(a)(3)-(4)`) | Authorization, clearance, termination procedures. | `[IMPLEMENTED]` `facility_memberships`, `authz.is_active`, `api_end_membership`, `ACCESS-REVIEW.md` (`G-34`).<br>`[PENDING ENGINEERING]` `G-41` (`super_admin_access` break-glass + two-person `pending_approvals`), `G-38` (move `facility_memberships` writes behind audited RPCs), `G-19` (staff session revocation UI + fix dead join in `api_revoke_user_sessions`). |
| **Security Incident Procedures** (`§164.308(a)(6)`) | Response and reporting. | `[PARTIAL]` Incident lifecycle RPCs (`G-54`).<br>`[PENDING ENGINEERING]` Automated alerting (`G-53`), per-facility write freeze (`G-52` dual-control unfreeze). |
| **Contingency Plan** (`§164.308(a)(7)`) | Data backup, disaster recovery, emergency mode operation. | `[PARTIAL]` Local restore script (`scripts/rehearse_restore.sh`, `G-05`).<br>`[PENDING ENGINEERING]` Hosted Supabase PITR (`RPO <= 5m`, `RTO <= 4h`) + separate encrypted `vault.secrets` backup + quarterly restore drill. |
| **Business Associate Contracts** (`§164.308(b)(1)`) | Written BAAs with all PHI-handling vendors. | `[IMPLEMENTED]` `public.processors` (`G-46`).<br>`[PENDING LEGAL]` Zero BAAs signed (`contract_status = 'unknown'`). |

### 3.2 Physical Safeguards (`§164.310`)

- **Facility Access & Cloud Hosting (`§164.310(a)`):** Delegated to cloud infrastructure provider (Supabase / AWS / GCP), contingent on executed BAA (`G-46`) and SOC 2 Type II / ISO 27001 attestation review.
- **Workstation Use & Security (`§164.310(b)-(c)`):**
  - `apps/hospital-web` runs in clinic browsers with zero `service_role` key (`WUMI-ENG-001`) and zero persistent unencrypted clinical cache (pending `LocalDraftStore` uses ephemeral WebCrypto AES-GCM session key, purged on logout).
  - `[PENDING ENGINEERING]` Automatic idle session timeout / screen lock policy for shared clinic desks.
- **Device & Media Controls (`§164.310(d)`):**
  - Mobile (`wumi-health` Flutter) offline Drift queue (`G-26`) currently has incomplete `ColumnCipher` wiring (`column_cipher.dart:11-13`) and unproven hardware Keystore/Keychain backing. **Must** complete `ColumnCipher` (AES-256-GCM + AAD) or SQLCipher + hardware Keystore/Secure Enclave verification on physical Android/iOS devices before HIPAA use.

### 3.3 Technical Safeguards (`§164.312`)

| Standard | Wumi Control & Evidence | Status & Required Hardening |
|---|---|---|
| **Access Control** (`§164.312(a)(1)`) | • Unique user IDs (`auth.users.id`)<br>• Emergency access (`break_glass_grants`, reason >= 10 chars, <= 3/hr, audited)<br>• DB-enforced RLS across 60+ tables (102 policies) + 144 `api_*` RPCs | `[IMPLEMENTED]` Core RLS & `break_glass_grants`.<br>`[PENDING ENGINEERING]` `G-41` (`super_admin_access` time-boxed grant + `aal2`), `G-59` (inline `aal2` step-up modal without form state loss), automatic idle logoff, `G-85` deny-override subset check. |
| **Encryption & Decryption** (`§164.312(a)(2)(iv)`) | • `authz.encrypt_phi` / `encrypt_phi_bound` over `phi_dek_v1` in `vault.secrets`<br>• 18 `*_cipher` `bytea` columns | `[PARTIAL]`<br>`[PENDING ENGINEERING]`<br>1. Per-tenant versioned DEKs wrapped by KMS (`E-06/E-09/G-40`) + `phi_dek_v2` rotation (`E-08`).<br>2. Bind remaining 17 `*_cipher` columns with `authz.bind_row_cipher` (`E-07/G-79`).<br>3. Encrypt `patients` demographics (`given_name`, `family_name`, `birth_date`, `card_token`) per `G-66` priority order.<br>4. Complete mobile `ColumnCipher` (`G-26`). |
| **Audit Controls** (`§164.312(b)`) | • Immutable, append-only `authz.audit_log` (`audit_log_no_mutate`, `audit_log_no_truncate`)<br>• `VOLATILE` audited read RPCs (`G-87`)<br>• `check-phi-logs.mjs` (`G-31`) prevents PHI in app logs | `[IMPLEMENTED]` DB audit triggers & log hygiene.<br>`[PENDING ENGINEERING]` Propagate `x-request-id` edge-to-DB into `authz.audit_log.request_id` (`G-20/G-51`); enforce `audit_trigger_gate_test.sql` + `tenant_rpc_gate_test.sql` in blocking CI (`G-76`). |
| **Integrity** (`§164.312(c)(1)`) | • `authz.bind_row_cipher` (`patient_identifiers`) detects ciphertext swapping<br>• Immutable signed `encounter_addenda`<br>• `api_get_lineage()` (`G-49`) | `[PARTIAL]`<br>`[PENDING ENGINEERING]` Bind remaining 17 `*_cipher` columns (`G-79`); revoke direct `DELETE` on `observations` (`…0033`) and route retractions through `api_retract_observation` (`entered-in-error` + `G-50` legal hold). |
| **Person or Entity Authentication** (`§164.312(d)`) | • Supabase Auth + `aal2` MFA step-up for high-risk RPCs (`api_dispense_medication`, `api_sign_encounter`, `api_record_payment`, `api_admin_set_override`). | `[IMPLEMENTED]` Server-side `aal2` checks.<br>`[PENDING ENGINEERING]` Enforce `aal2` on `api_grant_super_admin_access` (`G-41`) and `api_approve_settlement_batch` (`G-11`). |
| **Transmission Security** (`§164.312(e)(1)`) | • Hosted TLS 1.2/1.3 enforced on HTTPS / PostgREST (`E-11`). | `[IMPLEMENTED]` (Hosted TLS config; verify HSTS & TLS 1.2+ cipher suites in production). |

---

## 4. HITECH Breach Notification Rule (45 CFR §§164.400–414)

Under HITECH, any impermissible acquisition, access, use, or disclosure of **unsecured PHI** is presumed a breach unless a documented 4-factor risk assessment demonstrates a low probability of compromise:
1. **Individual Notice (`§164.404`):** Without unreasonable delay and **no later than 60 calendar days** after discovery.
2. **HHS Secretary Notice (`§164.408`):** Contemporaneously (within 60 days) for breaches affecting **>= 500 individuals**; annual log within 60 days of calendar year-end for **< 500 individuals**.
3. **Media Notice (`§164.406`):** Within 60 days for breaches affecting >= 500 residents of a state/jurisdiction.
4. **Encryption Safe Harbor (`§164.402`):** PHI encrypted to NIST SP 800-111 / 800-53 standards (with keys not compromised) is **secured PHI** and exempt from breach notification.
   - **Wumi Gap:** Because `patients.given_name`, `family_name`, `birth_date`, `app_id`, `card_token`, and `observations.value_quantity` (`G-66`) are currently plaintext behind RLS, a raw DB dump *with* Vault or an unencrypted mobile SQLite file (`G-26`) would constitute **unsecured PHI**. Encrypting `patients` demographics + KMS key separation (`E-06/E-09`) + mobile `ColumnCipher` (`G-26`) are prerequisites for Safe Harbor eligibility.

---

## 5. BAA & Processor Register (`public.processors`, G-46)

Every vendor that creates, receives, maintains, or transmits PHI on Wumi's behalf is a **Business Associate (Subcontractor)** under `45 CFR §164.308(b)(2)`.

**Mandatory Rules (`compliance/PROCESSORS.md`):**
1. **Register Before Code:** Every vendor (Supabase, AWS/GCP KMS, Vercel, WhatsApp/Meta, SMS, LLM provider) must have a row in `public.processors` **before** integration ships.
2. **Evidence-Backed Status:** `contract_status` (`signed_dpa` / `in_negotiation` / `none` / `unknown`) and `verified_at` may only be updated by a human who has inspected the executed BAA/DPA.
3. **AI Gateway Enforcement (`AG-01/AG-02`):** `POST /ai/v1/tasks/{task}` must refuse clinical PHI tasks if the target LLM provider does not have `phi_permitted = true` and `contract_status = 'signed_dpa'` in `public.processors`.
4. **Auditability:** All changes to `public.processors` are recorded in `authz.audit_log`, and `api_list_processors()` is gated on `staff.view` or `super_admin` (`processors_notice_test.sql`).
