# Clinical Workflows & Safety Architecture

> **Document Class:** Unified Clinical Workflows & Safety Spec (`01-architecture/CLINICAL-WORKFLOWS-AND-SAFETY.md`)  
> **Status Vocabulary:** `[SHIPPED]` · `[IN FLIGHT]` · `[TARGET DESIGN]` · `[BLOCKED]` · `[UNVERIFIED]`  
> **Authority:** Reconciles `DASHBOARD-WORKFLOWS.md`, `OFFLINE-CONFLICT-CLINICAL.md`, `CONTRAINDICATION-POLICY.md` (`G-82`), `CLINICAL-SAFETY.md`, `HEALTHCARE-DOMAIN-MODEL.md`, and `principal_upgrades.json`.  
> **Disclaimer:** Wumi is **not** a certified medical device; `[SHIPPED]` means verified on synthetic/seeded data in one facility, one market, one currency, one language—never clinical or regulatory clearance.

---

## 1. Role Anchors & Surface Boundaries

Navigation authority is always the database (`api_get_my_dashboard_capabilities`, `AC-01`/`AC-02`); the table below is a **clinical workflow index**, not a hardcoded nav.

| # | Role Anchor | DB Role (`facility_memberships.role`) | Serving Routes (`apps/hospital-web`) | Core Permission Domain |
|---|---|---|---|---|
| 1 | **Facility Overview / Ops** | `clinic_admin`, `hospital_admin` | `/`, `/queue`, `/operations`, `/merge`, `/sessions`, `/billing`, `/rails`, `/reception/register` `[IN FLIGHT]` | `billing.manage`, `staff.view`, `audit.view`, `patient.register` *(local-only)* |
| 2 | **Front Desk / Reception** | `nurse` *(no `receptionist` role exists)* | `/reception`, `/reception/register`, `/schedule`, `/queue` | `encounter.write`, `appointment.write`, `patient.register` *(local-only)* |
| 3 | **Clinician** | `doctor` | `/worklist`, `/patients/[id]`, `/visits/[id]`, `/api/patients/[id]/export` | `encounter.write`, `service_request.write`, `medication_request.write`, `observation.write` |
| 4 | **Laboratory** | `lab_technician` (`lab_admin` oversees) | `/lab`, `/lab/[orderId]` | `observation.write`, `diagnostic_report.write` |
| 5 | **Pharmacy** | `pharmacist` | `/pharmacy` | `medication_dispense.write` (+ `aal2` step-up, `AC-08`) |
| 6 | **Patient** | `patient` *(no `facility_memberships`, `AC-09`)* | Separate Patient Portal / Mobile (`ADR-0001`, **not** workstation) | Own record (`api_get_my_*`), consents, `vault_items`, `api_claim_with_code` |

---

## 2. End-to-End Clinical Workflows by Role

### 2.1 Facility Overview / Operations (`clinic_admin` / `hospital_admin`)
- **Desk Appointment Booking & Slot Recovery (`AO-01`, `AO-02`, `AO-04`, `G-56`):** `[SHIPPED]` `/schedule` -> `api_get_available_slots`, `api_book_appointment` (double-booking prevented in slot transaction; `slot_alternatives_test.sql` 11 assertions; `schedule-recovery.spec.ts`).
- **Queue Arrive / No-Show / Cancel (`AO-01`, `AO-02`):** `[SHIPPED]` `/queue` -> `api_get_provider_schedule`, `api_arrive_appointment` (atomic, resumable).
- **Duplicate Detection & Patient Merge (`ID-07`, `ADR-0012`, `G-06`):** `[SHIPPED]` `/merge` -> `api_find_patient_for_merge`, `api_merge_patient` (24 pgTAP). Implemented as a **pointer relationship (`patients.merged_into` + `patient_root(uuid)`) with zero row movement**. **Residual (`G-06` tail):** family-wide clinician summary remains deliberately absent pending a consent decision.
- **Engine 1 Billing & Engine 2 Rails Accrual (`PAY-02`, `P-04a`, `P-05`):** `[SHIPPED]` `/billing` (`api_list_invoices`, `api_record_payment` accruing 2.5% into `rails_entries`), `/billing/[id]/receipt`, `/rails`. **Gaps:** `G-32` mandatory `p_idempotency_key` (`[TARGET DESIGN]`), `G-11` payout/settlement state machine (`[TARGET DESIGN]`), `G-04` thermal/A4 print verification (`[TARGET DESIGN]`).
- **Facility Freeze & Incidents (`G-52`, `G-54`):** `[SHIPPED]` `/operations` -> `api_get_facility_state`, `api_list_incidents`.
- **WhatsApp / SMS Reminders & Waitlist (`AO-03`, `G-15`):** `[TARGET DESIGN]` (no Meta app, templates, or webhook endpoint).

### 2.2 Front Desk / Reception (`nurse` / `clinic_admin`)
- **CNIC Lookup (`ID-01`..`ID-04`, `G-83`):** `[SHIPPED]` `/reception` tries `api_lookup_patient_demographics` (masked last-4 CNIC, birth year only; `front_desk_identity_lookup_test.sql`) before clinician-gated `api_lookup_patient`. *Policy note:* `G-83` / `DEMO.md` still need formal policy alignment for `clinic_admin` at Reception without widening `api_lookup_patient` (`ID-02`).
- **Patient Registration Parity (`P-08`, `P-09`):** `[IN FLIGHT]` (local-only) `/reception/register` -> `api_find_possible_patient_duplicates` (`11/11` pgTAP) + `api_register_patient(..., p_request_id)` (`patient.register` `...0199`). Creates unclaimed record (`user_id IS NULL`) + hash-only `claim_code`.
- **Identity Verification Event (`ID-08`..`ID-13`, `G-07`):** `[SHIPPED]` seam (`api_start_identity_verification` in `reception/actions.ts`), `[BLOCKED]` live `nadra_nishan` (returns `verification_unavailable` pending 7 NADRA prerequisites).

### 2.3 Clinician (`doctor`)
- **Encounter Save, Sign & Addenda (`HC-01`, `DI-05`, `G-65`, `G-84`):** `[SHIPPED]` `/patients/[id]` -> `api_save_encounter`, `api_finalize_encounter`; `/visits/[id]` -> `api_add_encounter_addendum`. Signed facts are immutable; corrections append. Web enforces `p_expected_updated_at` CAS (`encounter_conflict_test.sql` 4/4); **Mobile `G-65` CAS is missing (`[IN FLIGHT]`)**. Workstation encounter draft auto-save (`G-12`) is `[TARGET DESIGN]`.
- **Lab / Imaging Ordering (`HC-02`, `G-80`):** `[SHIPPED]` `api_create_service_request` (`ordering_provider_result_test.sql`, `lab_claim_test.sql`).
- **Prescribing with Allergy & DDI Safety (`HC-03`, `HC-04`, `H-02`, `CS-01/02`):** `[SHIPPED]` `api_create_medication_request` (`medication_safety_test.sql`). *Residual:* unrecorded allergies rely on clinical intake workflow.
- **Provisional vs. Final Result Reading (`HC-02`, `H-05`, `P-02a`):** `[SHIPPED]` on web (`write-path.spec.ts` asserts explicit `PROVISIONAL` badge until `publish_report` releases final).
- **Terminology Coding (`TM-01`..`TM-06`, `G-63`):** `[SHIPPED]` FK validation, `pin_terminology_version()`, `unit_map` (`terminology_test.sql` 32/32). **Human blocker:** `G-63` named terminology reviewer unassigned.
- **Record Export & FHIR R4 (`DI-08`, `G-43`, `G-14`, `P-07`):** `[SHIPPED]` `/api/patients/[id]/export` (`EXPORT` audited, zero `*_cipher`, 8/8 pgTAP); `api_export_fhir_bundle` + `api_validate_fhir_export` (`fhirVersion: "4.0.1"`). **Gap:** `FHIR-03` external HL7 validator CI & `Bundle.exported_by` -> `Provenance` fix (`[TARGET DESIGN]`).
- **Clinical AI Scribe (`HC-08`, `CS-05`, `C1`..`C5`):** `[TARGET DESIGN]` / `[BLOCKED]` — no dashboard surface accepts AI drafts until DPA (`C1`), eval dataset (`C2`), named reviewer (`C3`), prompt registry (`C4`), and draft-until-signed UI (`C5`/`G-72`) are complete.

### 2.4 Laboratory (`lab_technician` / `lab_admin`)
- **Claim -> Result Entry -> Sign & Release (`HC-02`, `P-01`, `P-02`, `G-10`):** `[SHIPPED]` `/lab` (`api_get_lab_inbox`, `api_accept_service_request`) -> `/lab/[orderId]` (`api_upsert_result_observation` with server-authoritative reference ranges, `P-01`; numeric-only + mandatory unit when numeric range exists, `P-02` `lab_unit_safety_test.sql` 7/7) -> `publish_report` (`aal2` step-up + `PROVENANCE` RELEASE audit).
- **Reference-Range Copy (`DF-48`):** `[SHIPPED]` Prefill from `analyte_reference_catalog` is explicitly labeled `"LAB-CONFIRMABLE PREFILL, NON-AUTHORITATIVE"`.
- **Inbound Reference-Lab Quarantine (`LAB-01`..`LAB-04`):** `[TARGET DESIGN]` (no external lab adapter built).

### 2.5 Pharmacy (`pharmacist`)
- **Claim -> `aal2` Step-Up -> Interaction Check -> Per-Finding Ack -> Dispense (`HC-03/04`, `H-03`, `G-03`, `P-03`):** `[SHIPPED]` (except `G-82`) `/pharmacy` -> `api_accept_medication_request`, `api_get_dispense_draft`, `api_dispense_medication` with fresh `p_stepup_password` (`aal2`), server-validated per-finding `[{finding_id, coded_reason}]` (`P-03`), and exact `dose_unit` match (`HC-06`, `unit_mismatch` rejected).

### 2.6 Patient (`patient` — Separate Surface, `AC-09`)
- **Self-Service Portal / Mobile (`[SHIPPED]` core):** View longitudinal record (`api_get_my_*`), grant/revoke facility `consents` (`Denial always wins`), manage `vault_items` / `vault_pin`, claim unclaimed records (`api_claim_with_code`), and inspect `break_glass_grants` via `api_get_my_access_history`.

---

## 3. Offline Clinical Write Ban (`OFF-01`/`OFF-02`) & Human Conflict Resolution

**Clinical writes are NEVER queued offline.** An encounter, order, lab release, dispense, or payment depends on live server state (allergies, DDIs, stock, invoice balance). Any clinical write attempted offline is refused (`OFF-02`), with input preserved locally for manual retry (`LocalDraftStore` `[TARGET DESIGN]` on web).

### Scenarios Requiring Human Resolution (Never an Automatic Winner)
| Scenario | Required Behaviour | Source & Status |
|---|---|---|
| **1. `encounter_conflict` on save (`G-65`)** | Refuse second save (`P0001 encounter_conflict`); preserve B's text locally; B reloads, reads A's note, and re-enters or appends. Never auto-merge. | `HC-01`, `DI-05`, `errors.ts:23` — `[SHIPPED]` web; `[IN FLIGHT]` mobile |
| **2. Conflicting addenda on signed note** | Both addenda append as attributed rows; clinical reviewer decides meaning. | `HC-01`, `DI-05`, `CS-04` — append `[SHIPPED]`; reviewer `[BLOCKED G-68]` |
| **3. Stale `outbox_conflict` on eligible op** | Keep refused write encrypted as terminal `conflict`; no auto-retry; device holder Retry/Discard. (`/outbox` desk is status-only, never adjudication.) | `ADR-P05-02`, `OFF-06/09` — guard `[SHIPPED]`; `G-27` `[TARGET DESIGN]` |
| **4. Offline consent grant vs. revoke** | Guard refuses stale baseline; software never guesses "who sees what". | `ID-08`, `CS-01` — guard `[SHIPPED]`; 2-device `[UNVERIFIED]` |
| **5. Self-asserted allergy/condition conflict** | Stale edit refused & preserved; clinician must confirm before relying on it. | `HC-04` — guard `[SHIPPED]`; confirmation `[UNVERIFIED]` |
| **6. Suspected duplicate with differing IDs** | Block merge; human resolves explicitly in `/merge` (no row movement). | `ID-07`, `ADR-0012` — `[SHIPPED]`; `G-06` family consent open |
| **7. Cached clinical read vs. live result** | Cached read visibly badged with timestamp (`OFF-10`); live result authoritative. | `OFF-10`, `HC-02` — `[UNVERIFIED]` on device |
| **8. Safety check failure during any replay** | Refusal stands; no conflict feature may supply an override. | `CS-01`, `CS-03` — `[SHIPPED]` |

---

## 4. `G-82` Contraindication Override Policy Resolution (`[BLOCKED — Needs G-68 CSO]`)

### 4.1 The Live Contradiction
- **Database (`...0105_api_dispense_medication.sql:569-575`):** Hard-stops `contraindicated` drug-drug pairs with `P0001 contraindicated_blocked` (proven by `dispense_test.sql` assertion 15). `major` findings require a per-finding coded reason keyed to `finding_id`; `moderate` renders without gating; `minor` is data-only.
- **Workstation & Docs (`pharmacy/page.tsx:30-46`, `errors.ts:17-18`, `API-STANDARDS.md:34`):** Offer all 6 override reasons (including `benefit_outweighs_risk` and `patient_counselled`) for **both** `contraindicated` and `major`, promising an override path the RPC refuses.

### 4.2 Governance Prerequisite (`G-68`) & Mutually Exclusive Options
No agent may choose Option A or B. A **named Clinical Safety Officer (`G-68`)** must sign one of two contracts (`CONTRAINDICATION-POLICY.md` §4–7):

| Dimension | Option B — Hard Stop (`[TARGET DESIGN]` smallest delta) | Option A — Prescriber Re-Authorisation (`[TARGET DESIGN]`) |
|---|---|---|
| **SQL Refusal Code** | Rename `contraindicated_blocked` -> `interaction_override_forbidden`. | Keep `contraindicated_blocked` until a prescriber-signed `medication_reauthorizations` record exists. |
| **Who May Override** | Nobody in v1 (no override, no break-glass). | Original/authorized prescriber only (not pharmacist, nurse, or `super_admin`) with `aal2` step-up + CSO-defined closed reason set (excluding `benefit_outweighs_risk` unless CSO-approved) + `finding_id` binding. |
| **UI & Copy Alignment** | Strip all 6 override reasons from `contraindicated` branch in `pharmacy/page.tsx`; update `errors.ts` & `API-STANDARDS.md` + add patient counselling notice. | Render prescriber re-authorisation status/wait state in `pharmacy/page.tsx`; update `errors.ts` & `API-STANDARDS.md` + add patient counselling notice. |
| **Verification Gate** | `contraindication_policy_test.sql` (`plan(9)`) + Playwright picker test proving 0 override options for `contraindicated` while `major`/`moderate` still pass. | `contraindication_policy_test.sql` (`plan(10)`) + Playwright picker test proving closed reason set & stale `finding_id` rejection. |
