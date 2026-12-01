# Regional Health Regulations & Country-Adapter Engineering Matrix

**Status:** Active Reference · Honest Baseline (`[IMPLEMENTED]` vs `[PENDING ENGINEERING]` vs `[PENDING LEGAL]` vs `[PENDING GOVERNANCE]`)  
**Applies to:** `wumi-health` (PostgreSQL / Supabase / Flutter) & `wumi-platform` (`apps/hospital-web`)  
**Primary Sources:** `compliance/PROCESSORS.md`, `decisions/G-42-retention.md`, `decisions/G-44-deletion-anonymisation.md`, `decisions/G-47-de-identification.md`, `decisions/G-50-legal-hold.md`, `principal_upgrades.json` (Country-Adapter SPI)

---

## 1. Architectural Strategy: "Pitch the Grid, Sell One Cell"

Wumi's expansion thesis (Pakistan first -> KSA/MENA next -> EU/UK) requires decoupling the core clinical, consent, and audit PostgreSQL kernel from jurisdictional identity, data residency, terminology, and regulatory rules.

**Current Code Reality (`[PENDING ENGINEERING]`):**
- `PATIENT-IDENTITY.md` (`ID-01`) hardcodes Pakistan's 13-digit CNIC (`api_lookup_patient`, `cnic_blind_index`), and external identifiers beyond CNIC are absent.
- `nadra_nishan` is `disabled` (`verification_unavailable`) behind 7 prerequisites (`G-07`).
- `public.processors` (`G-46`) has no production region pinned (`contract_status = 'unknown'`).
- `apps/hospital-web` is English-only with physical CSS utilities (`G-24` Urdu/Arabic RTL gap).
- Insurance/claims (`G-16`) and de-identification (`G-47`) are unbuilt.

**Target Substrate (`CountryAdapter` SPI):**
Before deploying outside Pakistan, generalize `patient_identifiers` to `(country_code char(2), id_type text, value_cipher bytea, value_bidx bytea, issuer_system text, verification_status text)` and implement `public.country_profiles` + the TypeScript/Edge `CountryAdapter` SPI (`identityValidator`, `nationalRegistryAdapter`, `dataResidencyPolicy`, `terminologyProfile`, `localeRtl`).

---

## 2. Pakistan (PK) — Primary Launch Jurisdiction

| Regulator / Statute | Regulatory Mandate | Wumi Technical Control & Schema Mapping | Status & Action Required |
|---|---|---|---|
| **PHC / SHC / KP HCC / IHRA**<br>*(Provincial & Islamabad Healthcare Commissions — MSDS)* | • Minimum Service Delivery Standards (MSDS): complete, legible, attributed clinical records<br>• Practitioner licensing & specialty verification<br>• Adverse event & clinical safety reporting<br>• Statutory medical record retention | • Structured SOAP `encounters`, immutable `encounter_addenda`, `api_get_lineage()` (`G-49`)<br>• `api_set_practitioner_specialties`<br>• `CLINICAL-SAFETY.md` (`CS-01..CS-06`)<br>• `encounters_archive` (`G-48`) + `retention_policies` (`G-42`) | `[IMPLEMENTED]` Core chart, lineage, practitioner specialties.<br>`[PENDING GOVERNANCE]` Appoint named Clinical Safety Officer (`G-68`) & incident review board.<br>`[PENDING LEGAL]` Sign provincial MSDS retention periods (`G-42`). |
| **DRAP**<br>*(Drug Regulatory Authority of Pakistan)* | • Safe prescribing & dispensing controls (DDI / contraindication checks)<br>• Batch/lot traceability on dispensed medicines<br>• Pharmacovigilance / ADR reporting | • `api_dispense_medication` (`…0105`, `dispense_test.sql` assertion 15 hard-stops `contraindicated`)<br>• `medication_dispenses` batch/lot fields<br>• `api_create_medication_request` | `[IMPLEMENTED]` Hard-stop DDI engine.<br>`[PENDING GOVERNANCE]` Resolve `G-82` contradiction (`errors.ts` & `pharmacy/page.tsx` offer override UI that RPC refuses) via CSO (`G-68`) sign-off on Option B or Option A.<br>`[PENDING ENGINEERING]` Confirm RxNorm PK licensing (`TERMINOLOGY-STANDARDS.md`). |
| **NADRA Ordinance 2000**<br>*(National Database & Registration Authority / Nishan)* | • Authorized identity verification only under valid commercial licence & terms<br>• Strict prohibition on unauthorized storage of raw biometric templates<br>• Explicit patient consent & verification retention rules | • `identity_verifications` (auditable, org-attributed, cost-tracked event)<br>• `NADRA-02`: raw biometrics never stored<br>• `nadra_nishan` ships `disabled` (`ID-09` `verification_unavailable`)<br>• `cnic_blind_index` (keyed HMAC) | `[IMPLEMENTED]` Fail-closed disabled adapter & zero-biometric rule.<br>`[PENDING LEGAL]` + `[PENDING COMMERCIAL]` Complete 7 blocking `G-07` prerequisites: commercial licence, sandbox access, terms, N-3 sub-tenancy, explicit patient consent wording, verification retention, and NADRA Ordinance 2000 legal review. |
| **PECA 2016**<br>*(Prevention of Electronic Crimes Act — §§3, 4, 6, 7, 16)* | • Criminalizes unauthorized access, unauthorized copying/transmission, and data interference/tampering<br>• Requires forensic auditability & breach containment | • DB-enforced RLS (60+ tables, 102 policies) + `authz.audit_log` (`audit_log_no_mutate`, `audit_log_no_truncate`)<br>• `authz.bind_row_cipher` tamper detection<br>• `check-phi-logs.mjs` (`G-31`) | `[IMPLEMENTED]` RLS, immutable audit log, log hygiene.<br>`[PENDING ENGINEERING]` Close `G-41` (`super_admin_access` break-glass + `pending_approvals`), `G-85` deny-override restriction, bind remaining 17 `*_cipher` columns (`G-79`), wire alerting (`G-53`) & incident store (`G-54`). |
| **Pakistan PDPB**<br>*(Personal Data Protection Bill — Draft)* | • Explicit consent for Sensitive Personal Data (health/biometrics)<br>• Potential Critical Personal Data localisation | • `public.pdpb_consents`, `public.consents`, `CountryAdapter.dataResidencyPolicy` | See [GDPR-AND-PAKISTAN-PDPB.md](file:///Users/mac/Founder-OS/WUMI/wumi-engineering-docs/03-compliance-and-regulations/GDPR-AND-PAKISTAN-PDPB.md) §3. `[PENDING LEGAL]` |

---

## 3. Kingdom of Saudi Arabia (KSA) & MENA — Expansion Market

| Regulator / Statute | Regulatory Mandate | Wumi Technical Control & Required Engineering | Status & Action Required |
|---|---|---|---|
| **KSA PDPL**<br>*(Personal Data Protection Law — SDAIA / NDMO)* | • Explicit consent for health data<br>• **Strict Data Residency:** Health data must remain within KSA (`me-central-1` / local cloud) unless an explicit SDAIA statutory exception applies<br>• **72-hour** breach notification to SDAIA<br>• Right of access, correction, and destruction/anonymisation | • `CountryAdapter.dataResidencyPolicy` (`storageRegion = 'me-central-1'`, `crossBorderTransferAllowed = false`, regional KMS key ring)<br>• `public.processors` DPA/SCC tracking (`G-46`)<br>• `G-44` `api_anonymise_patient` + `G-42` retention | `[PENDING LEGAL]` KSA legal review, SDAIA registration, and in-country hosting contract.<br>`[PENDING ENGINEERING]` Regional KMS/Vault separation (`E-06`), `G-42/G-44/G-50`, `G-53` 72h breach alerting, and Arabic RTL (`G-24` logical CSS + `IBM Plex Sans Arabic`). |
| **NPHIES / CCHI (CHI)**<br>*(National Platform for Health and Insurance Exchange Services)* | • National ID / **Iqama** patient identification<br>• Mandatory **HL7 FHIR R4** conformance for clinical & insurance exchange (`Bundle`, `Coverage`, `Claim`, `PreAuthorization`, `Provenance`)<br>• Licensed terminologies (**ICD-10-AM**, **SNOMED CT**, NPHIES ValueSets) | • `CountryAdapter.identityValidator` supporting `national_id` and `iqama`<br>• `api_export_fhir_bundle` + `FHIR-03` HL7 `validator_cli.jar` CI gate<br>• `terminology_reviews` (`G-63`) | `[PENDING ENGINEERING]`<br>1. Generalize `patient_identifiers` beyond 13-digit CNIC (`ID-01`).<br>2. Build insurance/claims domain (`G-16`: `Coverage`, `Claim`, `PreAuthorization`).<br>3. Fix FHIR `Bundle` (remove root `exported_by` -> `Provenance`; map remaining 5 resources; add consent filtering).<br>4. License ICD-10-AM / SNOMED CT (`TERMINOLOGY-STANDARDS.md`). |
| **SFDA**<br>*(Saudi Food and Drug Authority)* | • Drug serialization & GTIN/barcode verification (RSD / Track & Trace)<br>• Pharmacovigilance & controlled substance dispensing controls | • `medication_dispenses` + USB/HID GS1-128 barcode wedge scanner (`useHidScanner`)<br>• Fail-closed DDI engine (`api_dispense_medication`) | `[PENDING ENGINEERING]` Add `sfda-gtin` to `CountryAdapter.terminologyProfile.medicationSystems`; build `useHidScanner` GS1-128 parser on `apps/hospital-web`; resolve `G-82`. |

---

## 4. European Union (EU) & United Kingdom (UK) — Future Markets

| Regulator / Statute | Regulatory Mandate | Wumi Technical Control & Required Engineering | Status & Action Required |
|---|---|---|---|
| **EU GDPR**<br>*(Regulation (EU) 2016/679)* | • Lawful basis (Art. 6 & Art. 9), consent, portability (Art. 20), erasure (Art. 17), DPIA (Art. 35), 72h breach notice (Art. 33), SCCs/TIAs (Art. 44–49) | • `consents`, `api_export_fhir_bundle`, `G-42`, `G-44`, `G-50`, `public.processors` (`G-46`) | See [GDPR-AND-PAKISTAN-PDPB.md](file:///Users/mac/Founder-OS/WUMI/wumi-engineering-docs/03-compliance-and-regulations/GDPR-AND-PAKISTAN-PDPB.md). `[PENDING LEGAL]` + `[PENDING ENGINEERING]` |
| **EU EHDS**<br>*(European Health Data Space Regulation)* | • **Primary Use:** Patient-controlled cross-border access & portability via EU Patient Summary & ePrescription FHIR R4 profiles (`MyHealth@EU`), explicit opt-out/access restrictions, and access logs<br>• **Secondary Use:** Strict prohibition on raw PHI export; anonymized/pseudonymized datasets via **Health Data Access Body (HDAB)** permits only | • **Primary:** `api_export_fhir_bundle` (with `FHIR-03` validation + consent filtering), `vault_items` (`authz.is_vault_blocked`), `api_get_my_access_history`<br>• **Secondary:** `G-47` Option B (`research_datasets` + `research_observations`, salted per-dataset HMAC, `patient_root()`, `age_band`, month-truncated dates, `consents` opt-out) | `[PENDING ENGINEERING]`<br>1. `FHIR-03` HL7 validator + EU Patient Summary / ePrescription `StructureDefinition` profiles.<br>2. `G-47` Option B de-identification pipeline + HDAB permit workflow.<br>`[PENDING LEGAL]` EHDS dual-date applicability & national HDAB onboarding rules. |
| **UK GDPR & Data Protection Act 2018** | • Post-Brexit UK GDPR (ICO), UK International Data Transfer Agreement (IDTA) / Addendum | • Same technical controls as EU GDPR + `uk-central` / EEA adequacy residency | `[PENDING LEGAL]` UK IDTA/SCCs in `public.processors` (`G-46`) & ICO registration. |
| **UK Cyber Essentials / NHS DSPT**<br>*(Data Security and Protection Toolkit)* | • Technical cyber hygiene (MFA, patching, boundary firewalls, access control, malware protection)<br>• Annual NHS DSPT assertion evidence (IG training, incident drills, Caldicott Guardian, Clinical Safety Officer — **DCB0129 / DCB0160**) | • `aal2` MFA, RLS, `check-phi-logs.mjs`, `G-41` break-glass, `G-05` PITR drills, `ACCESS-REVIEW.md` (`G-34`) | `[PENDING GOVERNANCE]` Appoint Clinical Safety Officer (`G-68` — required for DCB0129/DCB0160 clinical risk management) & Caldicott Guardian.<br>`[PENDING ENGINEERING]` Blocking CI (`G-76`), dependency/SAST scanning, automated alerting (`G-53`), `G-41`/`G-85`/`G-79`. |

---

## 5. Summary Cross-Jurisdiction Readiness Gate

| Jurisdiction | Hard Blockers Before First Live Patient |
|---|---|
| **Pakistan (PK)** | `G-68` Clinical Safety Officer + `G-82` contraindication alignment; `G-46` signed Supabase DPA; `G-42` retention sign-off; `G-41`/`G-85` super-admin hardening; `G-05` hosted PITR rehearsal; `G-53` alerting; `G-07` (only if enabling NADRA Nishan). |
| **KSA / MENA** | All PK blockers **plus**: `CountryAdapter` SPI (`Iqama`/`National ID`, `me-central-1` residency); `G-16` NPHIES insurance/claims; `FHIR-03` HL7 validator; ICD-10-AM / SNOMED CT licensing; Arabic RTL (`G-24`); KSA PDPL legal sign-off. |
| **EU / UK** | All PK blockers **plus**: `eu-central-1` / UK residency + DPAs/SCCs/IDTA (`G-46`); `G-44` erasure + `G-42` retention + `G-50` legal hold; `G-47` Option B for any secondary use; DPIA (Art. 35); `FHIR-03` EU profiles; NHS DSPT / DCB0129 (if UK NHS). |
