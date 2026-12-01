# SOC 2 Type II Readiness & Evidence Engineering Guide

**Status:** Active Reference · Honest Baseline (Current Code vs `[PENDING ENGINEERING]` vs `[PENDING GOVERNANCE]`)  
**Applies to:** `wumi-health` (PostgreSQL / Supabase / Flutter), `wumi-platform` (`apps/hospital-web`), & CI/CD  
**Primary Sources:** `decisions/G-42-retention.md`, `decisions/G-44-deletion-anonymisation.md`, `decisions/G-47-de-identification.md`, `decisions/G-50-legal-hold.md`, `decisions/G-85-deny-override.md`, `compliance/PROCESSORS.md`, `compliance/ARCHIVE.md`, `compliance/LINEAGE.md`

---

## 1. Executive Summary & Readiness Posture

SOC 2 Type II evaluates the **design** and **operating effectiveness** of controls over a 3–12 month audit observation window against the **AICPA Trust Services Criteria (TSC)**: Security (Common Criteria `CC1–CC9`), Availability (`A1`), Confidentiality (`C1`), Processing Integrity (`PI1`), and Privacy (`P1–P8`).

**Honest Assessment:**
- **Where Wumi is strong:** Database-level authorization (`RLS` + `SECURITY DEFINER` RPCs), immutable append-only auditing (`authz.audit_log`), automated pgTAP structural gates (`audit_trigger_gate_test.sql`, `tenant_rpc_gate_test.sql`, `read_limits_coverage_test.sql`), and PHI log hygiene (`check-phi-logs.mjs`).
- **Where Wumi is NOT audit-ready:** Zero blocking cross-repo CI enforcement today (`WUMI_SCHEMA_TOKEN` / `WUMI_SCHEMA_REPO_TOKEN` missing, `G-76`), absent branch protection on `main`, zero production alerting/observability (`G-20/G-51/G-53`), unrehearsed hosted PITR (`G-05`), unbounded `super_admin` reach (`G-41`), unguarded deny-override (`G-85`), single shared `phi_dek_v1` (`E-06/E-08/E-09`), 17 unbound `*_cipher` columns (`G-79`), and unsigned legal/vendor controls (`G-42/G-44/G-46/G-47/G-50`).

---

## 2. Common Criteria (Security: CC1–CC9) Control Mapping

### CC1–CC5: Control Environment, Communication, Risk, Monitoring, Control Activities

| Criterion | Requirement | Wumi Control & Evidence | Status & Gaps |
|---|---|---|---|
| **CC1** Control Environment | Organizational structure, ethics, accountability, competent personnel. | `ENGINEERING-CONSTITUTION.md` (`WUMI-ENG-001` `R-01..R-20`), `AGENTS.md`, formal ADR process. | `[PARTIAL]` `[PENDING GOVERNANCE]` Named Clinical Safety Officer (`G-68`), Terminology Reviewer (`G-63`), DPO/Security Officer. |
| **CC2** Communication & Information | Internal/external communication of security commitments & system boundaries. | Consolidated `wumi-engineering-docs/`, `public.processors` (`G-46`), `API-STANDARDS.md`. | `[PARTIAL]` `[PENDING ENGINEERING]` Reconcile doc-vs-code drift (e.g. `G-82` contraindication copy in `errors.ts`). |
| **CC3** Risk Assessment | Identify, analyze, and mitigate security/fraud/clinical risks. | `THREAT-MODEL.md`, `ARCHITECTURAL-GAPS.md` (`G-01..G-85`), `SUPER-ADMIN-REACH.md` blast-radius queries. | `[IMPLEMENTED]` Living threat & gap register.<br>`[PENDING GOVERNANCE]` Periodic formal risk review cadence. |
| **CC4** Monitoring Activities | Ongoing evaluations and deficiency remediation. | `audit_trigger_gate_test.sql`, `tenant_rpc_gate_test.sql`, `read_limits_coverage_test.sql`, `ACCESS-REVIEW.md` (`G-34`). | `[PARTIAL]` `[PENDING ENGINEERING]` Promote gates to blocking CI (`G-76`); schedule monthly `ACCESS-REVIEW.md` execution. |
| **CC5** Control Activities | Policies/procedures enforced through technology. | DB-enforced RLS (60+ tables, 102 policies), fail-first `DB-11` RPC guards, `authz.rate_limit_write()` across 63 tables. | `[IMPLEMENTED]` Core DB controls.<br>`[PENDING ENGINEERING]` Enforce `DB-11` AST/pgTAP check; complete `G-18` read-RPC rate-limit coverage. |

### CC6: Logical & Physical Access Controls

| Control ID | Wumi Implementation | Automated Evidence | Status & Gaps |
|---|---|---|---|
| **CC6.1** Logical access security | • 18 permissions in `authz.permissions`; 144 `api_*` RPCs<br>• Never trusts JWT claims (`AC-01/AC-02`); resolves `authz.is_active` + `authz.has_permission` at call time<br>• `aal2` MFA step-up on high-risk actions | `tenant_rpc_gate_test.sql`, `authz` pgTAP suite | `[IMPLEMENTED]`<br>`[PENDING ENGINEERING]` `G-41` (`super_admin_access` break-glass + `aal2` + two-person `pending_approvals`), `G-85` (`override_deny_test.sql` 6 assertions), `G-38` (move `facility_memberships` writes behind RPCs). |
| **CC6.2** User registration & revocation | • `api_add_membership`, `api_change_membership_role`, `api_end_membership`<br>• `api_revoke_user_sessions` | `authz.audit_log` membership events | `[PARTIAL]` `[PENDING ENGINEERING]` Fix dead `actor.facility_id = target.facility_id` join in `api_revoke_user_sessions` (`SUPER-ADMIN-REACH.md` §4); build staff session revocation UI (`G-19`). |
| **CC6.3** Role-based & least-privilege access | • Facility-scoped roles; `vault_items` patient-held deny (`authz.is_vault_blocked`)<br>• `break_glass_grants` (reason >= 10 chars, <= 3/hr, patient-visible) | `vault_boundary` & `consent` pgTAP tests | `[IMPLEMENTED]`<br>`[PENDING ENGINEERING]` Close `G-41` (`super_admin` ambient reach across 30 RPCs). |
| **CC6.6 / CC6.7** Boundary & transmission protection | • Hosted TLS 1.2/1.3 (`E-11`), Kong API gateway<br>• Zero `service_role` key in `apps/hospital-web` | Static check / `WUMI-ENG-001` | `[IMPLEMENTED]` (Verify HSTS & TLS configs on hosted project). |
| **CC6.8** Malicious software & secrets hygiene | • `check-phi-logs.mjs` (`G-31`) blocks PHI in logs | `npm run lint` | `[PENDING ENGINEERING]` Enable CI secret scanning, dependency audit (`Dependabot` / `npm audit` / `pub outdated`), and rotate exposed Supabase token (`G-76` / `DEPLOY.md`). |

### CC7: System Operations & Incident Management

| Control ID | Wumi Implementation | Status & Gaps |
|---|---|---|
| **CC7.1** Vulnerability & configuration monitoring | `pgTAP` negative-assertion tests; `check-tokens.mjs` (`G-75`). | `[PENDING ENGINEERING]` Automated SAST/SCA dependency scanning in GitHub Actions; `FHIR-03` HL7 validator in CI. |
| **CC7.2** Anomaly & operational monitoring | `authz.audit_log` (26+ tables, `audit_log_no_mutate`, `audit_log_no_truncate`); `VOLATILE` audited read RPCs (`G-87`). | `[PENDING ENGINEERING]` **`G-20 / G-51 / G-53`:** Instrument `x-request-id` edge-to-DB correlation, `Server-Timing` headers, structured JSON logs, and automated alerting for auth failures / `break_glass_grants` / latency spikes. |
| **CC7.3 / CC7.4** Incident evaluation & response | Incident lifecycle RPCs (`G-54`); per-facility write-freeze kill switch (`G-52`). | `[PARTIAL]` `[PENDING ENGINEERING]` Restrict unfreeze on `G-52` to `super_admin` or dual-control; wire alerting (`G-53`) to on-call runbook. |

### CC8: Change Management

| Control ID | Wumi Implementation | Status & Gaps |
|---|---|---|
| **CC8.1** Authorized, tested, approved changes | • Immutable numbered SQL migrations (`wumi-health/supabase/migrations/`)<br>• `supabase db reset` + `supabase test db` (94 pgTAP files / 1,635 assertions local)<br>• Flutter (1,017 tests) & Playwright (58 tests) | `[PARTIAL]` `[PENDING ENGINEERING]` **`G-76`:** Provision `WUMI_SCHEMA_TOKEN` / `WUMI_SCHEMA_REPO_TOKEN`, enable branch protection on `main` in both `wumi-health` and `wumi-platform`, and make CI checks (`supabase test db`, `tenant_rpc_gate_test.sql`, `audit_trigger_gate_test.sql`, `e2e.yml`, `check-phi-logs.mjs`) **mandatory blocking gates** before merge. |

### CC9: Risk Mitigation (Vendor & Business Continuity)

- **Vendor Management (`CC9.2`):** `public.processors` (`api_list_processors()`, `G-46`) tracks vendors, data categories, locations, `contract_status`, and `verified_at`. **Gap:** `Supabase` and `Kong` are `contract_status = 'unknown'`, `verified_at = NULL`. Must sign DPAs/BAAs and review vendor SOC 2 Type II reports annually.

---

## 3. Additional Trust Services Criteria (`A1`, `C1`, `PI1`, `P1–P8`)

### Availability (`A1`)
- **A1.1 / A1.2 / A1.3 (Capacity, Backups, Recovery):**
  - **Current State:** Local restore rehearsal (`scripts/rehearse_restore.sh`, `G-05`) uncovered two critical operational facts: (1) `vault.secrets` is omitted from plain `pg_dump`, and (2) `pg_cron` is pinned to database `postgres`.
  - **Required for Type II Evidence:** Enable hosted Supabase PITR (`RPO <= 5m`, `RTO <= 4h`), maintain separate dual-control encrypted backup of `vault.secrets` / KMS keys, execute **quarterly automated restore drills** to a scratch DB running `supabase test db` + 6-table count check + known PHI row decryption, and record `Server-Timing` p95 SLOs (`<150ms` read, `<300ms` write) against a 100k-patient synthetic staging DB (`G-20`).

### Confidentiality (`C1`)
- **C1.1 (Identify & Protect Confidential Information):** 18 `*_cipher` columns (`phi_dek_v1`), `cnic_blind_index` (keyed HMAC), `claim_code_hash`.
  - **Gaps:** Single shared DEK without KMS/HSM (`E-06/E-09`), no rotation (`E-08`), 17 unbound `*_cipher` columns (`G-79`), plaintext `patients` demographics (`G-66`), incomplete mobile `ColumnCipher` (`G-26`).
- **C1.2 (Disposal):** Blocked on `G-42` (retention periods) and `G-44` (erasure/anonymisation) + `G-50` (legal hold).

### Processing Integrity (`PI1`)
- **PI1.1–PI1.5 (Complete, Valid, Accurate, Timely Processing):**
  - `[IMPLEMENTED]` Integer paisa money (`DB-05`), `FOR UPDATE` locking (`DB-15`), lab unit-mismatch hard stop (`D5-11`, `P-02`), fail-closed contraindication check (`dispense_test.sql` assertion 15), `api_get_lineage()` (`G-49`), CAS on `encounters` (`G-65` web).
  - `[PENDING ENGINEERING]` Mandatory `p_idempotency_key` on `api_record_payment` (`G-32`), Engine 2 `settlement_batches` + `UNIQUE(rails_entry_id)` double-payout prevention (`G-11`), `G-27` outbox `baseVersion <= 0` elimination (`R1/R2/R6`), mobile CAS parity (`G-65`), and `G-82` contraindication UI/RPC alignment.

### Privacy (`P1–P8`)
- Mapped directly to Wumi's GDPR / PDPB controls (`GDPR-AND-PAKISTAN-PDPB.md`): `consents`, `pdpb_consents`, `vault_items`, `api_get_my_access_history`, `api_export_fhir_bundle`, and blocked on `G-42`, `G-44`, `G-47`, `G-50`, `G-46`.

---

## 4. Automated Evidence Collection Matrix

| Evidence Artifact | Source / Command | Cadence | TSC Mapping |
|---|---|---|---|
| **DB Security & Isolation Proof** | `npx supabase test db` (`audit_trigger_gate_test.sql`, `tenant_rpc_gate_test.sql`, `read_limits_coverage_test.sql`, `override_deny_test.sql`) | Every PR (CI) | CC6.1, CC6.3, CC8.1 |
| **PHI Log-Hygiene Proof** | `node apps/hospital-web/scripts/check-phi-logs.mjs` (includes planted-violation self-test) | Every PR (CI) | CC6.6, C1.1, P4 |
| **Access & Break-Glass Review** | `operations/ACCESS-REVIEW.md` SQL queries over `facility_memberships`, `break_glass_grants`, `super_admin_access` | Monthly | CC4.1, CC6.2, CC6.3 |
| **Immutable Audit Trail** | `authz.audit_log` export + `audit_log_no_mutate` trigger check | Continuous / Quarterly sample | CC7.2, PI1.4 |
| **DR / PITR Restore Log** | `scripts/rehearse_restore.sh` + hosted PITR drill output (RPO/RTO + decryption check) | Quarterly | A1.2, A1.3 |
| **Vendor / Sub-Processor Review** | `SELECT * FROM public.api_list_processors()` (`contract_status`, `verified_at`) | Quarterly / Pre-integration | CC9.2, P6 |
| **Performance & SLO Telemetry** | `Server-Timing` + structured JSON logs (`G-20/G-51`) | Continuous | A1.1, CC7.2 |
