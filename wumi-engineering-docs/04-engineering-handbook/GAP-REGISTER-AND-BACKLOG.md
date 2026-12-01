# Gap Register & Deduplicated Engineering Backlog

**Status:** Reconciled 2026-11-29 from `ARCHITECTURAL-GAPS.md` §14, `PRODUCT-READINESS-MASTER.md` §4, `REMAINING.md`, `02-ENGINEERING-BACKLOG.md`, and `SESSION_STATE.md`.

---

## 1. ID Collision Resolutions (`P-*` Sprint IDs)

`02-ENGINEERING-BACKLOG.md` reused `P-03`, `P-07`, `P-08`, and `P-10` across separate tasks. They are canonically disambiguated below:

| Raw ID | Canonical ID | Scope | Status |
|---|---|---|---|
| `P-03` (ack parity) vs `P-03` (G-03) | **`P-03`** | Workstation pharmacy ack parity (`pharmacy-ack.mjs`) | **DONE `[LOCAL-ONLY]`** (2026-11-25; unit 24/24, e2e 58/58). |
| `P-07` (FHIR validation) vs `P-07` (G-14) | **`P-07`** | `api_validate_fhir_export` + `fhirVersion: "4.0.1"` | **DONE `[LOCAL-ONLY]`** (2026-11-25; pgTAP 6/6). External HL7 validator (`FHIR-03` / `G-14`) remains **OPEN**. |
| `P-08` (`/rails`) vs `P-08` (reception) | **`P-08a`** (`/rails` restyle) · **`P-08b`** (reception registration) | **`P-08a`:** `/rails` shared `StatusBadge` + `formatMoney`. **`P-08b`:** `/reception/register` + `patient.register` + `p_request_id`. | **Both DONE `[LOCAL-ONLY]`** (2026-11-25/26; `P-08b` unit 31/31, e2e 4/4). |
| `P-10` (AI prompt registry) vs `P-10` (de-id / scheduling) | **`P-10`** (AI Prompt Registry) · **`PRIV-P10`** (de-id) · **`HOW-P10`** (scheduling) | `P-10` = `20261125000197_ai_prompt_registry.sql` + `ai-prompt-registry.mjs` (pgTAP 12/12, unit 29/29). Distinct from `PRIVACY.md` P-10 de-identification (`G-47`) and `HOW-TO-SEE.md` P-10 scheduling. | **`P-10` DONE `[LOCAL-ONLY]`** (no external AI calls). |

---

## 2. Priority S1 — Release, Clinical Safety & Security Blockers

| ID | Domain | Summary | Owner | Current Status & Next Concrete Step |
|---|---|---|---|---|
| **G-82 / G-68** | Clinical Safety | Contraindication hard-stop in `...0105` contradicts `errors.ts`/`API-STANDARDS.md`/`pharmacy/page.tsx` override picker. | Founder + 07-clinical | **BLOCKED (Human):** Appoint named Clinical Safety Officer (`G-68`), sign Option B (hard-stop `interaction_override_forbidden`) or Option A (prescriber re-auth), align UI/copy + pgTAP/Playwright. |
| **G-27** | Data Integrity | Offline conflict detection `[UNPROVEN]`: `baseVersion=0` bypasses check; R1 guard/target split; R2 same-device batch; blocker B cold-start open. | 03-backend + 04-database | **OPEN (Security REJECT):** Persist baseline across restarts, collapse guard+target into single atomic txn, remove `baseVersion<=0` bypass, pass unmocked 2-device + Supabase E2E. |
| **G-41** | Security | Global `super_admin` (`facility_id IS NULL`) reaches 30 RPCs & 7/18 permissions across tenants; `api_revoke_user_sessions` join broken. | 08-security | **OPEN:** Implement `authz.super_admin_access` time-boxed break-glass + `aal2` + `authz.pending_approvals` two-person sign-off (`SUPER-ADMIN-REACH.md`). |
| **G-85** | Security | `api_admin_set_override` `deny` branch lacks subset check & role restriction; global admin can lock out facility admin. | 08-security + Founder | **BLOCKED (Decision):** Sign `G-85-deny-override.md` Option B+A (`super_admin` + subset check + reason) and add `override_deny_test.sql` (6 assertions). |
| **P-12** | Offline Intake | Offline patient registration (`OutboxEligibleOp.patientRegister`, `...0199..0201`). | 03-backend + 05-frontend | **INCOMPLETE `[LOCAL-ONLY]`:** Backend 3.1 pgTAP 13/13 passes, but `patient_register_replay_test.dart` is `BLOCKED — TEST HARNESS` (GoTrue 400) and physical-device restart is unproven. Ratify `ADR-0018`. |
| **G-32** | Reliability | Payment idempotency contract drift (`API-STANDARDS.md` vs `RELIABILITY-STANDARDS.md`). | 03-backend | **VERIFY / ENFORCE:** Audit `api_record_payment` to guarantee mandatory non-null `p_idempotency_key` + `UNIQUE(organization_id, idempotency_key)` + client enforcement. |
| **G-42** | Compliance | Retention periods unsigned (`is_legal_retention_period = false`). | Legal + 04-database | **BLOCKED (Legal):** Sign `G-42-retention.md` Option B (`retention_policies` + `api_retention_dry_run()`). |
| **E-06..E-10** | Security | Single shared `phi_dek_v1`, no rotation (`E-08`), no KMS (`E-09`), demographics plaintext (`E-10`), 17 unbound cipher columns (`G-79` host backfill pending). | 04-database + 10-infra | **OPEN:** Run `backfill_phi_binding.sql` on hosted DB; implement per-tenant versioned DEK + KMS unwrap + `phi_dek_v2` rotation drill; revoke direct `DELETE` on `observations`. |

---

## 3. Priority S2 — Scale, Interoperability & Operational Readiness

| ID | Domain | Summary | Status & Next Step |
|---|---|---|---|
| **G-26** | Mobile Security | `ColumnCipher` primitive exists (`column_cipher.dart:11-13`), but PHI column wiring is absent & hardware Keystore/Keychain backing `[UNPROVEN]`. | **OPEN:** Complete Drift PHI column wiring with AAD; verify on physical Android/iOS devices. |
| **G-18 / G-30 / G-35** | Security / Perf | Writes covered (63 tables); reads have 46+9 wrappers + 3 pins, but `perm_catalog` 300/hr ceiling exhausts on multi-tab/E2E runs. | **PARTIAL:** Ensure 100% read-RPC coverage (`read_limits_coverage_test.sql`) + request-scoped/60s capability cache. |
| **G-11** | Financial | `rails_entries` accrues 2.5% only; no payout periods, `settlement_batches`, dual-control approval, or reconciliation. | **OPEN:** Implement `settlement_batches` + `settlement_batch_items` (`UNIQUE(rails_entry_id)`) + `aal2` approval. |
| **G-05** | Reliability | Local restore rehearsed (`rehearse_restore.sh` PASS); hosted PITR unmeasured (`RPO`/`RTO` unknown). | **OPEN:** Execute hosted PITR restore drill + Vault secret recovery + pgTAP verification. |
| **G-76 / G-31** | CI/CD | `e2e.yml` non-blocking and `check-phi-logs.mjs` SQL scan fails closed without `WUMI_SCHEMA_TOKEN` secret. | **BLOCKED (Founder):** Create `WUMI_SCHEMA_TOKEN` + `WUMI_SCHEMA_REPO`; enable GitHub branch protection. |
| **G-14** | Interop | `api_export_fhir_bundle` + `api_validate_fhir_export` (`P-07`) structural only; non-standard `exported_by` root field; no HL7 validator (`FHIR-03`). | **PARTIAL:** Move `exported_by` to `Provenance`, add consent-scoped filtering, run `validator_cli.jar` in CI. |
| **G-07 / G-15** | Integrations | NADRA (`nadra_nishan` disabled) & WhatsApp (`WA-01..08`) blocked on external contracts/Meta verification. | **BLOCKED (External):** Complete legal/licence/sandbox prerequisites. |
| **G-13 / G-69..74** | Clinical AI | Prompt registry foundation (`P-10`) landed locally; AI Gateway (`P-06`), Scribe, and Research Cohort remain unbuilt. | **BLOCKED:** Requires signed PHI DPAs (`G-46`/`G-70`), `G-47` de-identification, Urdu/English eval dataset (`G-71`), draft-until-signed UI (`G-72`). |
| **G-44 / G-46 / G-47 / G-50** | Privacy | Erasure/anonymisation (`G-44`), processor DPAs (`G-46`), de-identification (`G-47`), and legal hold (`G-50`) `[PENDING LEGAL]`. | **BLOCKED (Legal):** Legal sign-off; revoke direct `DELETE` on `observations`. |
| **G-06 (tail) / G-63 / G-84** | Clinical | Family-level consent resolver absent (`G-06`); no named `terminology.review` clinician (`G-63`); author locked out after signing (`G-84`). | **OPEN / BLOCKED:** Policy decision (`G-06`), named reviewer (`G-63`), scoped author-read ADR (`G-84`). |
| **G-51..G-54 / G-16 / G-17** | Ops / Features | No alerting (`G-53`), `Server-Timing`/structured logs (`G-51`), insurance/claims (`G-16`), or inventory (`G-17`). | **OPEN:** Implement `x-request-id` + `Server-Timing` + alerting; ADRs required for `G-16`/`G-17`. |

---

## 4. Priority S3 — Quality, UX & Maintainability

| ID | Summary | Status & Next Step |
|---|---|---|
| **G-01 / G-23** | Only 3 shared web primitives (`Button`, `Banner`, `StatusBadge`); no shared Dart/CSS token pipeline (`globals.css` `#020617` vs Sky Clinical). | **OPEN:** Implement `ADR-0019` Style Dictionary pipeline + shared `DataTable` (`WF-05`), `Cmd+K` palette, HID scanner hook. |
| **G-04** | Receipt `/billing/[id]/receipt` renders & passes axe, but physical thermal/A4 print output is unverified. | **OPEN:** Verify 80mm thermal & A4 print output. |
| **G-12** | `/outbox` prototype exists (`api_get_outbox_status()`), no conflict adjudication UI; workstation encounter draft auto-save absent. | **PARTIAL:** Add encrypted IndexedDB encounter draft auto-save (preserving `OFF-01`). |
| **G-20** | No `Server-Timing` headers or clinical p95s (only `api_list_specialties` loopback floor measured). | **OPEN:** Instrument RPCs & run 100k-patient synthetic benchmark. |
| **G-24 / D-22** | Workstation is English-only with physical CSS utilities; mobile Nastaliq Urdu deferred. | **BLOCKED (Market Decision):** Implement logical CSS (`ms-/me-`) + `dir="rtl"` + Nastaliq line-height if Urdu web is in scope. |
| **G-65 (mobile)** | Workstation sends `p_expected_updated_at` CAS on `api_save_encounter`; Flutter mobile still omits it. | **OPEN:** Teach Flutter `api_save_encounter` caller to send `p_expected_updated_at`. |
| **G-22 / G-77** | Two deck slides stale on billing/rails (`G-22`); verification UI uses mock only (`G-77`). | **OPEN:** Regenerate slides; wire real adapter when NADRA contracted. |

---

## 5. Closed / Completed Baseline & Local Sprint Items

- **Closed in `main` (Baseline):** `G-02` (`/lab`/`/pharmacy` E2E), `G-08`/`G-09` (CI + gitleaks), `G-19` (`/sessions`), `G-21` (axe 20 routes), `G-25` (`provenance` triggers), `G-28`/`G-83` (desk lookup), `G-29` (`refusal()` copy), `G-31` (`check-phi-logs.mjs`), `G-33` (membership validity), `G-34` (`access_review.sql`), `G-36` (access matrix RPCs), `G-37` (`tenant_rpc_gate_test.sql`), `G-38` (membership RPCs), `G-43` (patient record export), `G-48` (archive tier), `G-55` (`/unavailable`), `G-56` (slot alternatives), `G-58` (inbox polling), `G-59` (error copy), `G-60..G-62/G-64` (terminology), `G-67` (panel analyte trigger), `G-75` (`check-tokens.mjs`), `G-78` (web payment idempotency), `G-80` (ordered result read), `G-81` (`SubmitButton` hydration), `G-86` (`current_role_at` non-NULL), `G-87` (`VOLATILE` chart read), `G-88` (wrapper arg names), `G-89` (auth boundary fixes).
- **Done `[LOCAL-ONLY / UNCOMMITTED]` (Nov 25–26):** `P-01` (lab range trust), `P-02`/`P-02a` (provisional lab + DB unit safety `...0195`), `P-03` (pharmacy ack parity), `P-04a`/`P-05`/`P-08a` (money parity + `/billing` + `/rails`), `P-07` (`api_validate_fhir_export`), `P-08b` (`/reception/register` + `patient.register` `...0199`), `P-09` (possible-duplicate check `...0196`), `P-10` (AI prompt registry `...0197`).
- **HIVE Activation (`H-01..H-05`):** Separate from product (`:64330`, `af_ready: false`); `H-01..H-04` **BLOCKED** pending `AF3-A/B/C/D` human approvals; `H-05` partial in isolated clones only.
