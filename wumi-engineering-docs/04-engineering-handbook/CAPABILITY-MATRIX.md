# Capability Matrix — Mobile vs Workstation

**Status:** Reconciled 2026-11-29 against `constitution/01-CURRENT-STATE/CAPABILITY-MATRIX.md`, `PRODUCT-READINESS-MASTER.md`, and `SESSION_STATE.md`.  
**Legend:** ✅ verified end-to-end on seeded data · 🟡 implemented, not exercised in E2E · 🟠 partial · ⬜ absent · `[LOCAL-ONLY / UNCOMMITTED]` = implemented in local Nov 25–26 sprint, not yet committed/merged to `main`.

---

## 1. Cross-Surface Parity Matrix

| Capability | Mobile (`wumi-health`) | Workstation (`wumi-platform`) | Notes & Evidence |
|---|---|---|---|
| **Password + TOTP Staff Auth** | ✅ | ✅ | `aal2` enforced by middleware & step-up gates (`ADR-0004`). |
| **Patient Lookup (CNIC / Card)** | ✅ | ✅ | Two doors: clinical `api_lookup_patient` (`encounter.write`) and desk `api_lookup_patient_demographics` (`identity.lookup`, masked CNIC, birth year only, audited). |
| **Patient Registration** | ✅ | ✅ `[LOCAL-ONLY / UNCOMMITTED]` | Mobile: `RegisterPatientScreen`. Web: `/reception/register` added in Nov 25–26 **P-08** (`patient.register` permission `...0199`, unit 31/31, Playwright 4/4). |
| **Possible-Duplicate Warning (P-09)** | ⬜ | ✅ `[LOCAL-ONLY / UNCOMMITTED]` | `api_find_possible_patient_duplicates` (`...0196`, pgTAP 11/11) surfaced on `/reception/register`; warning-only, no auto-merge. |
| **Offline Patient Intake (P-12)** | 🟠 `[LOCAL-ONLY / UNCOMMITTED]` | ⬜ | `OutboxEligibleOp.patientRegister` + `registerPatientOffline` + `p_request_id` (`...0200`, `...0201`, pgTAP 13/13). **INCOMPLETE:** `patient_register_replay_test.dart` is `BLOCKED — TEST HARNESS`; physical-device restart unproven. |
| **Consent Grant / Revoke** | ✅ | ⬜ | Mobile: vault + record shares (`api_grant_consent` / `api_revoke_consent`). |
| **Break-Glass Access** | 🟡 | ⬜ | Reason ≥10 chars, audited (`break_glass_grants`). |
| **Encounter Drafting & Signing** | ✅ | ✅ | Ciphertext narratives; **parity gap (G-65):** workstation sends `p_expected_updated_at` CAS lock, Flutter still omits it. |
| **Diagnoses on Encounter** | 🟡 | ⬜ | `api_add_encounter_diagnosis`. |
| **Lab Order** | ✅ | ✅ | `api_create_service_request`. |
| **e-Rx (Medication Request)** | ✅ | ✅ | `api_create_medication_request`. |
| **Drug / Allergy Safety Check** | ✅ | ✅ `[LOCAL-ONLY / UNCOMMITTED]` | **P-03** (Nov 25) ported per-kind coded ack validation (`pharmacy-ack.mjs`) to workstation (unit 24/24, Playwright 58/58). |
| **Lab Inbox Claim & Result Entry** | 🟡 / ✅ | ✅ `[LOCAL-ONLY / UNCOMMITTED]` | **P-01** (Nov 25) made range/display lookup server-authoritative; **P-02/P-02a** added `PROVISIONAL` badge + `...0195` DB unit safety (`lab_unit_safety_test.sql` 7/7, Playwright 2/2). |
| **Pharmacy Dispense** | ✅ | 🟠 | Step-up `aal2` + safety gate work; **G-82** contraindication override copy/picker vs RPC hard-stop remains blocked on Clinical Safety Officer (`G-68`). |
| **Appointment Booking & Queue** | ✅ | ✅ | Slot engine + alternative slot recovery (`G-56`) + live inbox claim polling (`G-58`). |
| **Invoicing, Payments & Rails (2.5%)** | ⬜ | ✅ `[LOCAL-ONLY / UNCOMMITTED]` | Workstation-only (Engine 1 + Engine 2 `rails_entries`). **P-04a/P-05/P-08** unified `formatMoney` (2 decimals) & `StatusBadge` on `/billing`, `/receipt`, `/rails`. **G-11** settlement/payout absent; **G-32** payment idempotency enforcement on client/RPC needs audit alignment. |
| **Receipts / Print** | ⬜ | ✅ | `/billing/[id]/receipt` (a11y tested, nav-free `@media print`); physical paper/PDF render unverified (`G-04`). |
| **Offline Write Queue** | 🟠 (4+1 ops) | ⬜ | Clinical writes never queued (`OFF-01`). **G-26** `ColumnCipher` PHI wiring incomplete & keystore `[UNPROVEN]`; **G-27** `baseVersion=0` bypass + R1/R2 `[UNPROVEN]`. |
| **Identity Verification** | ✅ | 🟠 | `api_list_identity_services`; only `mock.cnic` reachable (`nadra_nishan` disabled, `G-07`). |
| **Record Export & FHIR R4** | ✅ | ✅ `[LOCAL-ONLY / UNCOMMITTED]` | `/api/patients/[id]/export` + `api_export_fhir_bundle`. **P-07** (Nov 25) added `fhirVersion: "4.0.1"` + `api_validate_fhir_export` (pgTAP 6/6); structural validation only, no external HL7 validator (`FHIR-03`). |
| **Session List / Revoke** | ✅ | ✅ | `/sessions` (`G-19`). |
| **Merge / Unmerge** | ⬜ | ✅ | `/merge` (`ADR-0012` pointer relationship; `G-06` family consent resolver absent). |
| **Facility Freeze + Incidents** | ⬜ | ✅ | `/operations` (`G-52`, `G-54`). |
| **Staff Outbox Desk** | ⬜ | 🟠 | `/outbox` prototype (`G-12`, `api_get_outbox_status()`), no payload/patient adjudication UI. |
| **Processor Register / Lineage** | ⬜ | ⬜ | RPC-only (`api_list_processors`, `api_get_lineage`) — no UI by design. |
| **AI Prompt Registry** | ⬜ | 🟠 `[LOCAL-ONLY / UNCOMMITTED]` | **P-10** (Nov 25): local DB `ai_prompt_definitions` + `ai-prompt-registry.mjs` (pgTAP 12/12, unit 29/29). **Zero external AI calls; P-06 AI Gateway prohibited.** |
| **AI Scribe / WhatsApp / NADRA / Claims / Inventory** | ⬜ | ⬜ | Unbuilt (`G-69..G-74`, `G-15`, `G-07`, `G-16`, `G-17`). |

---

## 2. What This Matrix Does Not Claim

Any ✅ in this matrix means **"works end-to-end on seeded synthetic data in one market (Pakistan), one currency (PKR), one language (English on web), and one facility archetype."** Zero real clinics, zero paying customers, zero human usability sessions, and zero screen-reader sessions have exercised the system.
