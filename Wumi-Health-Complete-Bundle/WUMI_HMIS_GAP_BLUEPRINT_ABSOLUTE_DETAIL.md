# Wumi Health OS — Absolute-Detail HMIS Competitive Gap & Future Dev Blueprint

**Generated:** 2026-12-07  
**Purpose:** Single-source-of-truth engineering & product specification for closing every gap between **Wumi Health OS** and the 5 leading open-source HMIS/EHR platforms (**CARE HMIS**, **OpenEMR**, **OpenMRS O3**, **Bahmni**, **Open Hospital**).  
**Evidence Basis:** Programmatically extracted directly from 8 shallow-cloned open-source repositories (`ohcnetwork/care_fe`, `ohcnetwork/care`, `openemr/openemr`, `openmrs/openmrs-esm-patient-chart`, `openmrs/openmrs-esm-patient-management`, `Bahmni/openmrs-module-bahmniapps`, `informatici/openhospital-ui`, `informatici/openhospital-core`) compared against Wumi's live codebase (`wumi-platform/apps/hospital-web`, `wumi-health/lib/features`, `wumi-health/supabase/migrations`).

> **For Future Developers & Coding Agents:**  
> - Part I defines the **12 Missing Engineering Domains** in build-ready detail: exact Next.js routes, Flutter modules, PostgreSQL tables & columns (RLS-compliant), `api_*` RPCs, UI tabs, buttons, state transitions, and every input field.  
> - Part II contains the **Complete Source-Extracted Appendices (A–F)** listing every verified route, menu item, clinical form, workspace, FHIR resource, Java domain manager, and React form field schema from all 5 open-source systems and Wumi, so you never have to re-clone or guess what exists in those codebases.
> - **Mandatory Constitution:** Every UI/table/RPC built from this blueprint MUST obey `wumi-engineering-docs/02-engineering-constitution/07-UI-UX-BRAND-MOTION-AND-PARITY-RULES.md`, zero-trust multi-tenant PostgreSQL RLS (`facility_id` / `org_id`), and bound-encrypted PHI rules (`decrypt_phi_strips_binding`).

---

## PART I — BUILD-READY ENGINEERING SPECIFICATIONS (12 MISSING DOMAINS)

### Execution Priority Roadmap

| Wave | Domains Included | Target Buyers Unlocked |
|---|---|---|
| **Wave A (P0)** | Domain 1 (Multi-Tariff / Corporate / Insurance RCM & IPD Running Accounts) + Domain 2 (Visual Ward/Bed Grid, Bed Swap, Admission Queue & Discharge Types) | Mid-size & tertiary hospitals in Pakistan (FFH, Alaya, etc.) & MENA |
| **Wave B (P0)** | Domain 3 (Operation Theatre / Surgical Suite) + Domain 4 (Hospital-Wide Radiology RIS & Embedded DICOM Viewer) | Multi-specialty hospitals & diagnostic imaging centers |
| **Wave C (P1)** | Domain 5 (ICU Flowsheets & Connected Devices) + Domain 6 (OB-GYN ANC/PNC/Partograph & Pediatric WHO Growth/Malnutrition) + Domain 7 (Slide-Out Order Basket, 1-Click Order Sets, Risk Flags, Clinical Tasks, Disease Programs & Death Recording) | High-throughput clinical teams & inpatient wards |
| **Wave D (P1)** | Domain 8 (Central Store → Ward Sub-Stores, PO/GRN, Medication Returns & Stock Audit) + Domain 9 (No-Code Dynamic Clinical Form Builder, Specialty Forms & Print Template Editor) | Hospital operations, pharmacy/supply chain & specialty customization |
| **Wave E (P2)** | Domain 10 (Embedded WebRTC Telehealth & Group Encounters) + Domain 11 (Wristband/Barcode Labels, Scan Kiosk, PK Registration Enhancements & DHIS2/HMIS Reports) + Domain 12 (External FHIR R4/R5 REST + Bulk `$export`, OAuth2 API Clients, Urdu/Arabic RTL & Offline-LAN Web) | KSA (NPHIES/FHIR), EU/UK, NGOs, public-sector & enterprise scale |

---

### DOMAIN 1 (P0): Hospital RCM, Multi-Tariff Panels, Insurance Claims & IPD Running Accounts
*Benchmark sources: OpenEMR `Fees` (11 pages), CARE `account`/`charge_item`/`charge_item_definition`/`invoice`/`payment_reconciliation`, Open Hospital `priceslist`/`disctype`/`accounting`.*

#### 1.1 Routes & Screens to Build
- **Web (`wumi-platform/apps/hospital-web/src/app/(shell)/billing/`):**
  - `/billing/tariffs` — Price List / Tariff Manager (Cash, Corporate Panel, Sehat Card / Insurance, VIP, Charity/Zakat)
  - `/billing/accounts` & `/billing/accounts/[accountId]` — Running Patient/IPD Account Ledger (deposits, daily auto-accrued bed charges, procedures, pharmacy, labs, interim bills, final settlement)
  - `/billing/claims` & `/billing/claims/[claimId]` — Insurance & Corporate Panel Claim Batching, Pre-Authorization, Submission, Denials & Resubmission
  - `/billing/era` — Remittance / EOB / ERA Payment Posting Worklist
  - `/billing/aging` — 30 / 60 / 90 / 120+ Day A/R Aging & Collections Queue
  - `/billing/statements` — Consolidated Patient & Corporate Statements
  - `/billing/closure` — Daily Cash Drawer & Shift Closure Report
- **Flutter (`wumi-health/lib/features/billing/`):** Patient billing account view, advance deposit receipt, corporate/insurance coverage card upload.

#### 1.2 Database Schema (PostgreSQL + RLS)
- `public.billing_price_lists` (`id`, `facility_id`, `name`, `code`, `payer_type` ENUM `['cash','corporate','insurance','sehat_card','charity','vip']`, `currency`, `multiplier`, `is_default`, `effective_from`, `effective_to`, `active`)
- `public.billing_price_list_items` (`id`, `price_list_id`, `service_code`, `service_category` ENUM `['consultation','bed_day','lab','radiology','procedure','surgery','pharmacy','consumable','other']`, `description`, `unit_price`, `tax_rate`, `co_pay_percent`)
- `public.billing_discount_types` (`id`, `facility_id`, `code`, `label`, `max_percent`, `requires_approval_role`, `active`)
- `public.billing_accounts` (`id`, `facility_id`, `patient_id`, `encounter_id`, `stay_id`, `price_list_id`, `payer_org_id`, `policy_number`, `pre_auth_number`, `status` ENUM `['open','interim_billed','settled','written_off','disputed']`, `advance_deposit_total`, `charges_total`, `discount_total`, `insurance_covered_total`, `patient_payable_total`, `paid_total`, `balance_due`)
- `public.billing_account_deposits` (`id`, `account_id`, `amount`, `payment_method`, `receipt_no`, `type` ENUM `['deposit','refund']`, `collected_by`, `created_at`)
- `public.billing_claims` (`id`, `facility_id`, `account_id`, `payer_org_id`, `claim_number`, `claim_format` ENUM `['panel_pdf','x12_837p','x12_837i','fhir_claim','sehat_card']`, `status` ENUM `['draft','pre_auth_pending','pre_auth_approved','submitted','partially_paid','paid','denied','appealed']`, `billed_amount`, `approved_amount`, `paid_amount`, `denial_reason_code`, `submitted_at`)
- `public.billing_remittances` (`id`, `facility_id`, `payer_org_id`, `reference_no`, `received_date`, `total_amount`, `unallocated_amount`, `era_payload_json`)

#### 1.3 RPCs / APIs
- `api_upsert_price_list`, `api_copy_and_convert_price_list` (bulk clone + % multiplier), `api_resolve_service_price(facility_id, service_code, price_list_id)`
- `api_open_billing_account`, `api_post_account_charge`, `api_accrue_daily_bed_charges` (cron/scheduled RPC for active IPD stays), `api_record_account_deposit_or_refund`, `api_apply_account_discount`, `api_finalize_billing_account`
- `api_create_prior_auth`, `api_batch_generate_claims`, `api_post_remittance_eob`, `api_get_ar_aging_report`, `api_get_daily_cash_closure`

#### 1.4 Buttons, Actions & Input Fields
- **Buttons:** `New Price List`, `Copy & Scale Price List`, `Add Charge Item`, `Run Daily Bed Accrual`, `Collect Advance Deposit`, `Refund Deposit`, `Apply Waiver/Discount`, `Request Pre-Auth`, `Print Interim Bill`, `Settle & Discharge Bill`, `Batch Export Claims`, `Post EOB/ERA`, `Mark Denial / Resubmit`, `Export Aging CSV`, `Close Cash Shift`.
- **Input Fields:** `price_list_id`, `payer_org_id`, `policy_number`, `group_number`, `pre_auth_number`, `co_pay_percent`, `deductible_amount`, `deposit_amount`, `payment_method` (`cash/card/raast/bank_transfer/cheque`), `discount_type_id`, `discount_reason`, `adjustment_code` (CARC/RARC), `write_off_reason`, `statement_from_date`, `statement_to_date`.

---

### DOMAIN 2 (P0): Visual Ward/Bed Grid, Bed Swap, Admission Request Queue & Discharge Types
*Benchmark sources: Bahmni `bedmanagement/` (19 views, `roomGrid.html`, `editTags.html`), OpenMRS O3 `esm-ward-app` (20 workspaces including `ward-patient-transfer-swap-workspace`, `admission-requests-workspace`), Open Hospital `admission`/`discharge`.*

#### 2.1 Routes & Screens to Build
- **Web:**
  - `/operations/inpatient/beds` — Visual Ward → Room → Bed Map Grid (color-coded cards with live occupancy, tags, click-to-action drawer)
  - `/operations/inpatient/admission-requests` — Pending Admission Request Queue (from OPD & ED)
- **Flutter:** Ward bed map view in `lib/features/inpatient/`.

#### 2.2 Database Schema Enhancements
- Extend `public.inpatient_beds` (or add `public.bed_tags` + `public.bed_tag_assignments`): `bed_status` ENUM `['available','occupied','housekeeping','maintenance','reserved','isolated']`, `tags` (`['O2','ventilator','isolation','pediatric','private','icu','negative_pressure']`), `daily_rate_override`, `grid_row`, `grid_col`.
- `public.admission_requests` (`id`, `facility_id`, `patient_id`, `source_encounter_id`, `requested_ward_id`, `requested_bed_type`, `priority` ENUM `['routine','urgent','emergent']`, `provisional_diagnosis`, `referring_facility` (`fhu`), `status` ENUM `['pending','admitted','cancelled','transferred_elsewhere']`, `cancel_reason`, `requested_by`, `created_at`).
- Extend `public.inpatient_stays`: `adm_type` ENUM `['emergency','elective','transfer','newborn']`, `dis_type` ENUM `['normal','lama','dama','referred','death','absconded']`, `bed_days` (generated/computed), `disease_out_1`, `disease_out_2`, `disease_out_3`, `transfusion_units_total`.

#### 2.3 RPCs / APIs
- `api_create_admission_request`, `api_cancel_admission_request`, `api_admit_from_request`
- `api_get_ward_bed_grid(facility_id, ward_id)`
- `api_swap_patient_beds(stay_id_a, stay_id_b, reason)` (atomic transaction)
- `api_update_bed_status_and_tags(bed_id, status, tags[])`
- `api_complete_structured_discharge(stay_id, dis_type, disease_out_1..3, discharge_summary, follow_up_date)`

#### 2.4 Buttons, Actions & Input Fields
- **Buttons:** `Request Admission` (from OPD/ED), `Admit to Bed`, `Cancel Request`, `Transfer Ward/Bed`, `Swap Beds` (2-patient atomic swap), `Mark Cleaning / Ready`, `Edit Bed Tags`, `Discharge Patient`, `Print Bed Census`.
- **Input Fields:** `ward_id`, `room_id`, `bed_id`, `adm_type`, `fhu` (originating/referring facility), `disease_in`, `dis_date`, `dis_type` (`Normal/LAMA/DAMA/Referred/Death/Absconded`), `bed_days`, `disease_out_1`, `disease_out_2`, `disease_out_3`, `bed_tags[]`, `swap_reason`.

---

### DOMAIN 3 (P0): Operation Theatre (OT) & Perioperative Surgical Suite
*Benchmark sources: Bahmni `ot/` (20 views: `otCalendar`, `otWeeklyCalendar`, `calendarSurgicalBlock`, `calendarSurgicalAppointment`, `moveAppointment`, `addActualTimeDialog`), Open Hospital `operation`/`opetype`/`patientOperation`.*

#### 3.1 Routes & Screens to Build
- **Web:**
  - `/operations/ot` — Daily & Weekly OT Room Calendar + List View (by OT room & surgeon)
  - `/operations/ot/blocks` — Surgical Block Allocation (surgeon/specialty recurring OT blocks)
  - `/operations/ot/[surgeryId]` — Perioperative Workspace with 4 tabs: `Pre-Op & WHO Checklist`, `Intra-Op & Anesthesia`, `Consumables & Blood`, `Post-Op / PACU Recovery`
- **Flutter:** Surgeon's OT schedule & operative note quick-view (`lib/features/ot/`).

#### 3.2 Database Schema
- `public.ot_rooms` (`id`, `facility_id`, `name`, `room_code`, `specialty`, `status` ENUM `['available','in_surgery','cleaning','maintenance']`)
- `public.ot_surgical_blocks` (`id`, `facility_id`, `ot_room_id`, `surgeon_user_id`, `start_at`, `end_at`, `status` ENUM `['active','cancelled']`, `cancel_reason`)
- `public.ot_surgeries` (`id`, `facility_id`, `ot_room_id`, `surgical_block_id`, `patient_id`, `stay_id`, `encounter_id`, `procedure_name`, `procedure_code`, `primary_surgeon_id`, `assistant_surgeon_ids[]`, `anesthetist_id`, `scrub_nurse_id`, `anesthesia_type` ENUM `['general','spinal','epidural','local','regional','sedation']`, `asa_score` ENUM `['I','II','III','IV','V','VI']`, `scheduled_start`, `scheduled_end`, `actual_start`, `actual_end`, `status` ENUM `['scheduled','pre_op','in_progress','pacu','completed','postponed','cancelled']`, `op_result` ENUM `['positive','negative','complication','unknown']`, `blood_transfusion_units`, `estimated_blood_loss_ml`, `sponge_count_verified`, `instrument_count_verified`, `who_sign_in_json`, `who_time_out_json`, `who_sign_out_json`, `pre_op_diagnosis`, `post_op_diagnosis`, `operative_notes`, `anesthesia_notes`, `complications`, `pacu_discharge_score`, `cancel_reason`)

#### 3.3 RPCs / APIs
- `api_upsert_ot_block`, `api_cancel_ot_block`
- `api_schedule_surgery`, `api_move_surgery`, `api_cancel_surgery`
- `api_log_surgery_actual_times`, `api_save_who_surgical_checklist`, `api_complete_surgery_record`

#### 3.4 Buttons, Actions & Input Fields
- **Buttons:** `Create Surgical Block`, `Schedule Surgery`, `Move / Reschedule`, `Cancel Surgery`, `Start Pre-Op`, `Sign WHO Sign-In / Time-Out / Sign-Out`, `Log Actual Start/End Time`, `Add Blood Units`, `Verify Sponge & Instrument Count`, `Transfer to PACU / Ward / ICU`, `Print Operative Note`.
- **Input Fields:** `ot_room_id`, `primary_surgeon_id`, `assistant_surgeon_ids`, `anesthetist_id`, `anesthesia_type`, `asa_score`, `procedure_code`, `procedure_name`, `scheduled_start`, `scheduled_end`, `actual_start`, `actual_end`, `pre_op_diagnosis`, `post_op_diagnosis`, `op_result`, `blood_transfusion_units` (`transUnit`), `estimated_blood_loss_ml`, `sponge_count_verified`, `instrument_count_verified`, `operative_notes`, `complications`.

---

### DOMAIN 4 (P0): Hospital-Wide Radiology (RIS) & Embedded DICOM Viewer (PACS)
*Benchmark sources: OpenEMR `library/dicom_frame.php`, Open Hospital `dicom`/`dicomtype`, Bahmni `orders/orderFulfillment.html` + DCM4CHEE/OHIF, CARE `service_request`/`diagnostic_report`.*

#### 4.1 Routes & Screens to Build
- **Web:**
  - `/radiology` — RIS Modality Worklist (tabs: `Ordered`, `Scheduled`, `Image Acquired`, `Preliminary`, `Verified`, `Critical Findings`)
  - `/radiology/[studyId]` — Split-screen **Cornerstone3D / OHIF DICOM Viewer** (left) + **Structured Radiology Report Editor** (right)
  - `/radiology/catalog` — Imaging Modality & Procedure Catalog (X-ray, CT, MRI, US, Echo, Mammography)
- **Flutter:** Patient & doctor radiology report + key-image viewer.

#### 4.2 Database Schema
- `public.radiology_orders` (`id`, `facility_id`, `patient_id`, `encounter_id`, `ordering_practitioner_id`, `accession_number`, `modality` ENUM `['CR','DX','CT','MR','US','MG','NM','PT','ECHO','FLUORO']`, `body_site`, `procedure_code`, `procedure_name`, `clinical_indication`, `contrast_required`, `priority` ENUM `['routine','urgent','stat']`, `status` ENUM `['ordered','scheduled','in_progress','acquired','preliminary','verified','amended','cancelled']`)
- `public.radiology_dicom_studies` (`id`, `facility_id`, `radiology_order_id`, `patient_id`, `study_instance_uid`, `series_count`, `instance_count`, `storage_bucket_path`, `pacs_wado_url`, `radiation_dose_msv`, `acquired_at`, `technologist_id`)
- `public.radiology_reports` (`id`, `radiology_order_id`, `radiologist_id`, `technique`, `comparison`, `findings`, `impression`, `structured_score` (e.g., BI-RADS/TI-RADS/LI-RADS), `is_critical_finding`, `critical_communicated_to`, `critical_communicated_at`, `status` ENUM `['draft','preliminary','final','amended']`, `signed_at`)

#### 4.3 RPCs / APIs
- `api_create_radiology_order`, `api_claim_radiology_study`, `api_attach_dicom_study`, `api_save_radiology_report`, `api_sign_radiology_report`, `api_amend_radiology_report`
- Next.js API `/api/radiology/dicom-token` (short-lived signed URL for Cornerstone3D/OHIF WADO-RS / Supabase Storage DICOM retrieval)

#### 4.4 Buttons, Actions & Input Fields
- **Buttons:** `Order Imaging`, `Upload DICOM (.dcm / ZIP)`, `Open DICOM Viewer`, `Window/Level / Zoom / Measure / Annotate`, `Claim Study`, `Insert Report Template`, `Flag Critical Finding`, `Sign & Release Report`, `Add Addendum`, `Print Report + Key Images`.
- **Input Fields:** `modality`, `body_site`, `laterality` (`left/right/bilateral`), `contrast_required`, `contrast_agent`, `clinical_indication`, `radiation_dose_msv`, `technique`, `comparison`, `findings`, `impression`, `structured_score`, `is_critical_finding`, `critical_communicated_to`.

---

### DOMAIN 5 (P1): ICU / Critical Care Hourly Flowsheets & Connected Devices
*Benchmark sources: CARE `Encounters/tabs/devices.tsx`, `plots.tsx`, `observations.tsx`; Open Hospital `patientTriage/consts.ts` (`pex_diuresis`, `pex_bowel_desc`, `pex_auscultation`, `pex_hgt`).*

#### 5.1 Routes & Screens to Build
- **Web:**
  - `/operations/inpatient/icu/[stayId]` — 24-Hour Time-Series Flowsheet Grid (tabs: `Vitals & Neuro`, `Ventilator & Respiratory`, `Intake / Output (I/O)`, `Infusions & Drips`, `Scores & Plots`, `Devices`)
  - `/operations/devices` — Facility Biomedical Device Registry (ventilators, patient monitors, infusion pumps, dialysis machines)

#### 5.2 Database Schema
- `public.facility_devices` (`id`, `facility_id`, `device_type` ENUM `['ventilator','monitor','infusion_pump','dialysis','ecg','defibrillator']`, `serial_number`, `asset_tag`, `model`, `location_id`, `status` ENUM `['available','in_use','maintenance','retired']`)
- `public.stay_device_assignments` (`id`, `stay_id`, `device_id`, `assigned_at`, `detached_at`, `assigned_by`)
- `public.icu_flowsheet_entries` (`id`, `facility_id`, `stay_id`, `recorded_at`, `recorded_by`, `hr`, `bp_sys`, `bp_dia`, `map`, `rr`, `spo2`, `temp_c`, `hgt_mg_dl`, `gcs_eye`, `gcs_verbal`, `gcs_motor`, `gcs_total`, `rass_score`, `pupil_left`, `pupil_right`, `vent_mode`, `fio2_pct`, `peep_cmh2o`, `tidal_vol_ml`, `pip_cmh2o`, `iv_intake_ml`, `oral_intake_ml`, `blood_intake_ml`, `urine_output_ml`, `drain_output_ml`, `stool_output_desc`, `auscultation_notes`, `news2_score`, `braden_score`, `notes`)

#### 5.3 Buttons, Actions & Input Fields
- **Buttons:** `Add Hourly Column`, `Log I/O Entry`, `Calculate 24h Net Fluid Balance`, `Attach Device`, `Detach Device`, `Compute NEWS2 / GCS / SOFA`, `View Multi-Parameter Trend Plots`.
- **Input Fields:** All columns in `icu_flowsheet_entries` above, plus auto-calculated `net_balance_24h_ml = (iv + oral + blood) - (urine + drain)` and `map = (sys + 2*dia)/3`.

---

### DOMAIN 6 (P1): OB-GYN (ANC/PNC/Delivery/Partograph) & Pediatric WHO Growth Charts / Malnutrition
*Benchmark sources: OpenMRS O3 `esm-patient-growth-chart-app`, Open Hospital `dlvrtype`, `dlvrrestype`, `pregtreattype`, `malnutrition`.*

#### 6.1 Routes & Screens to Build
- **Web:**
  - `/visits/[id]/maternity` — Obstetric Episode Tracker (`ANC Visits`, `Partograph`, `Labor & Delivery`, `Newborn & Apgar`, `PNC`)
  - `/patients/[id]/growth-chart` — Pediatric WHO Growth Curves (0–5 yrs & 5–19 yrs) + MUAC Malnutrition Screening
- **Flutter:** Maternal health card & pediatric growth chart in `lib/features/patient/` & `lib/features/clinician/`.

#### 6.2 Database Schema
- `public.maternity_episodes` (`id`, `facility_id`, `patient_id`, `lmp_date`, `edd_date`, `gravida`, `para`, `abortus`, `living_children`, `blood_group_rh`, `high_risk_flags[]`, `status` ENUM `['active_anc','in_labor','delivered','pnc','closed']`)
- `public.maternity_anc_visits` (`id`, `episode_id`, `encounter_id`, `gestational_age_weeks`, `weight_kg`, `bp_sys`, `bp_dia`, `fundal_height_cm`, `fetal_heart_rate`, `fetal_presentation`, `urine_protein`, `urine_glucose`, `hemoglobin_g_dl`, `tt_dose`, `iron_folate_given`, `notes`)
- `public.maternity_deliveries` (`id`, `episode_id`, `stay_id`, `delivery_datetime`, `delivery_type` ENUM `['svd','c_section_elective','c_section_emergency','vacuum','forceps','breech']`, `delivery_outcome` ENUM `['live_birth','stillbirth_fresh','stillbirth_macerated']`, `placenta_complete`, `blood_loss_ml`, `perineal_tear_grade`, `newborn_sex`, `birth_weight_g`, `apgar_1min`, `apgar_5min`, `apgar_10min`, `resuscitation_required`, `newborn_patient_id`)
- `public.pediatric_growth_measurements` (`id`, `facility_id`, `patient_id`, `encounter_id`, `measured_at`, `age_months`, `weight_kg`, `height_cm`, `head_circumference_cm`, `muac_cm`, `weight_for_age_z`, `height_for_age_z`, `weight_for_height_z`, `malnutrition_class` ENUM `['normal','mam','sam','overweight','obese']`)

#### 6.3 Buttons & Input Fields
- **Buttons:** `Start Pregnancy Episode`, `Log ANC Visit`, `Open Partograph`, `Record Delivery & Register Newborn` (auto-creates linked newborn patient!), `Log Growth Measurement`, `Print Growth Chart`.
- **Input Fields:** `lmp_date` (auto-calculates `edd_date`), `gravida`, `para`, `abortus`, `fundal_height_cm`, `fetal_heart_rate`, `cervical_dilation_cm` (partograph plot), `delivery_type`, `delivery_outcome`, `birth_weight_g`, `apgar_1min/5min/10min`, `head_circumference_cm`, `muac_cm`.

---

### DOMAIN 7 (P1): Slide-Out Order Basket, 1-Click Order Sets, Risk Flags, Clinical Tasks, Disease Programs & Death Recording
*Benchmark sources: OpenMRS O3 (`order-basket`, `esm-patient-flags-app`, `esm-patient-task-list-app`, `esm-patient-programs-app`, `mark-patient-deceased-workspace-form`), Bahmni (`orderSet.html`, `discardDraftsWarning.html`), CARE (`detected-issues.tsx`), OpenEMR (`Recalls`, `Authorizations`).*

#### 7.1 UX & Workspace Upgrades
- **Persistent Slide-Out Order Basket Drawer** on `/patients/[id]` and `/visits/[id]`: add medications, lab tests, radiology studies, and procedures into a staging drawer without leaving the chart → single `Sign & Submit All Orders` button with real-time `Detected Issues` CDS check (drug-allergy, duplicate therapy, renal/pediatric dose check).
- **1-Click Clinical Order Sets (`/operations/order-sets`):** Admin-defined bundles (e.g., *Dengue Fever Workup*, *ACS/Chest Pain Bundle*, *Pre-Op Standard Panel*) insertable into the Order Basket in 1 click.
- **Sticky Patient Banner Risk Flags:** Colored badges (`Fall Risk`, `MRSA`, `Allergy Alert`, `High Bleeding Risk`, `VIP`, `Billing Hold`).
- **Patient-Scoped Clinical Task List:** Assign nursing/doctor follow-up tasks (`Check K+ at 14:00`, `Remove Foley Catheter`) with due time & completion sign-off.
- **Supervisor Co-Sign / Authorization Queue (`/worklist/authorizations`):** Junior doctors/residents submit notes/orders requiring attending co-sign.
- **Patient Recall Queue (`/schedule/recalls`):** Automated follow-up recall list for chronic care, vaccines, and screening.
- **Vertical Disease Programs (`/patients/[id]/programs`):** Enroll patients into TB, Hepatitis C, Diabetes, Hypertension, or Oncology cohorts with program states (`Enrolled → On Treatment → Defaulted → Cured/Completed`).
- **Structured Death Recording (`Mark Patient Deceased` modal):** Locks future scheduling, captures `death_datetime`, `underlying_cause_icd10`, `immediate_cause`, `place_of_death`, `certifying_practitioner_id`, and generates a printable Death Summary/Certificate.
- **Unsaved Draft Guard:** Modal warning before navigation/logout when clinical form drafts exist (Bahmni `logoutDraftsWarning.html`).

#### 7.2 Database Schema
- `public.clinical_order_sets` (`id`, `facility_id`, `name`, `specialty`, `items_json`, `active`)
- `public.patient_risk_flags` (`id`, `facility_id`, `patient_id`, `flag_type`, `severity` ENUM `['info','warning','critical']`, `label`, `expires_at`, `created_by`, `active`)
- `public.patient_clinical_tasks` (`id`, `facility_id`, `patient_id`, `encounter_id`, `title`, `assigned_to_user_id`, `due_at`, `priority`, `status` ENUM `['open','in_progress','completed','cancelled']`, `completed_by`, `completed_at`)
- `public.patient_program_enrollments` (`id`, `facility_id`, `patient_id`, `program_code` ENUM `['tb','hep_c','diabetes','hypertension','hiv','oncology','maternal']`, `enrolled_at`, `current_state`, `outcome`, `completed_at`)
- `public.patient_recalls` (`id`, `facility_id`, `patient_id`, `reason`, `due_date`, `channel` ENUM `['whatsapp','sms','phone','email']`, `status` ENUM `['pending','sent','booked','dismissed']`)
- `public.patient_death_records` (`id`, `facility_id`, `patient_id`, `death_datetime`, `immediate_cause_icd10`, `underlying_cause_icd10`, `contributing_conditions`, `manner_of_death`, `certifying_practitioner_id`, `certificate_number`)

---

### DOMAIN 8 (P1): Hospital Supply Chain — Central Store → Ward Sub-Stores, PO/GRN, Medication Returns & Stock Audit
*Benchmark sources: CARE (`inventory/external/orders`, `external/deliveries`, `internal/dispatch`, `internal/receive`, `medication_return`), Open Hospital (`medicalstock`, `medicalstockward`, `medicalinventory`, `supplier`), OpenEMR (`destroyed_drugs_report`).*

#### 8.1 Routes & Screens to Build
- **Web:**
  - `/inventory/suppliers` — Vendor / Supplier Directory
  - `/inventory/purchase-orders` — Outgoing Purchase Orders (PO) & Approval
  - `/inventory/grn` — Incoming Goods Received Notes (GRN) with Batch, Lot, Expiry, Unit Cost
  - `/inventory/transfers` — Internal Requisition, Dispatch & Receive (Central Store → Ward / OT / Lab / Pharmacy sub-stores)
  - `/inventory/stock-audit` — Physical Stock Count & Variance Reconciliation
  - `/pharmacy/returns` — Patient / Ward Medication Return & Restock/Credit Note
  - `/pharmacy/destroyed` — Expired / Damaged / Controlled Drug Destruction Log (dual-witness sign-off)

#### 8.2 Database Schema
- `public.inventory_suppliers` (`id`, `facility_id`, `name`, `ntn_tax_id`, `contact_name`, `phone`, `email`, `address`, `payment_terms_days`, `active`)
- `public.inventory_locations` (`id`, `facility_id`, `name`, `location_type` ENUM `['central_store','pharmacy','ward_substore','ot_store','lab_store','dental_store']`, `parent_location_id`)
- `public.inventory_purchase_orders` + `public.inventory_purchase_order_items` (`po_number`, `supplier_id`, `status` ENUM `['draft','approved','sent','partially_received','received','cancelled']`, `total_amount`)
- `public.inventory_grns` + `public.inventory_grn_items` (`grn_number`, `po_id`, `supplier_invoice_no`, `batch_no`, `expiry_date`, `qty_received`, `unit_cost`, `destination_location_id`)
- `public.inventory_transfers` + `public.inventory_transfer_items` (`from_location_id`, `to_location_id`, `status` ENUM `['requested','dispatched','received','disputed','cancelled']`, `requested_by`, `dispatched_by`, `received_by`)
- `public.inventory_stock_audits` + `public.inventory_stock_audit_items` (`location_id`, `expected_qty`, `counted_qty`, `variance_qty`, `variance_reason`, `approved_by`)
- `public.pharmacy_medication_returns` (`id`, `facility_id`, `patient_id`, `dispense_id`, `batch_no`, `qty_returned`, `restockable`, `credit_amount`, `returned_by`)
- `public.pharmacy_destruction_logs` (`id`, `facility_id`, `item_id`, `batch_no`, `qty`, `reason` ENUM `['expired','damaged','recalled','controlled_waste']`, `method`, `witness_1_id`, `witness_2_id`, `destroyed_at`)

---

### DOMAIN 9 (P1): No-Code Dynamic Clinical Form Builder, Specialty Assessments & Print Template Editor
*Benchmark sources: CARE (`admin/questionnaires`, 37 Questionnaire components, `template/builder`), OpenEMR (`LBF`, `edit_layout.php`, `manage_document_templates.php`, 35 built-in forms), OpenMRS O3 (`esm-form-engine-app`).*

#### 9.1 Routes & Screens to Build
- **Web:**
  - `/operations/forms` & `/operations/forms/[slug]/edit` — No-Code JSON/Drag-Drop Clinical Form Builder (sections, field types, skip logic, calculated fields, version history, FHIR Observation mapping)
  - `/operations/print-templates` & `/operations/print-templates/[slug]` — Custom Print Layout Editor (hospital letterhead, margins, QR verification footer, handlebars/tokens for Prescriptions, Discharge Summaries, Lab Reports, Invoices)
  - **Built-In Specialty Assessment Forms to Ship Out-of-the-Box:**
    - `PHQ-9` (Depression 0–27 auto-score) & `GAD-7` (Anxiety 0–21 auto-score)
    - `Interactive Pain Map` (front/back body SVG click-to-mark pain intensity & quality)
    - `Structured ROS` (Review of Systems — 14 organ systems) & `Structured Physical Exam`
    - `Ophthalmology Exam` (Visual Acuity OD/OS, IOP, Slit Lamp, Fundus, Refraction sphere/cylinder/axis)
    - `SDOH` (Social Determinants of Health) & `Functional/Cognitive Status`

#### 9.2 Database Schema
- `public.clinical_form_definitions` (`id`, `facility_id`, `slug`, `title`, `specialty`, `version`, `schema_json`, `fhir_mapping_json`, `status` ENUM `['draft','published','archived']`)
- `public.clinical_form_responses` (`id`, `facility_id`, `form_definition_id`, `patient_id`, `encounter_id`, `answers_json`, `computed_score`, `status` ENUM `['draft','submitted','amended']`, `submitted_by`, `submitted_at`)
- `public.print_templates` (`id`, `facility_id`, `slug`, `target_entity` ENUM `['prescription','discharge_summary','lab_report','radiology_report','invoice','certificate','referral']`, `html_template`, `css_styles`, `page_size` ENUM `['A4','A5','Letter','Thermal80mm']`, `is_default`)

---

### DOMAIN 10 (P2): Embedded WebRTC Telehealth Video Room & Therapy/Education Groups
*Benchmark sources: OpenEMR `oe-module-comlink-telehealth`, `interface/therapy_groups/`.*

#### 10.1 Routes & Screens to Build
- **Web:**
  - `/visits/[id]/telehealth` — Clinician split-screen WebRTC Video Room (LiveKit / Daily / Twilio) + live SOAP/Order Basket side panel + waiting room admit button
  - `/patient/appointments/[id]/join-video` — Patient 1-click browser video join room (no extra app download required)
  - `/groups` & `/groups/[groupId]` — Group Therapy / Antenatal Class / Diabetes Education sessions with group roster, attendance sheet, and group encounter notes

---

### DOMAIN 11 (P1/P2): Wristband/Barcode Labels, Scan Kiosk, Pakistan Registration Fields & DHIS2/HMIS Regulatory Reports
*Benchmark sources: OpenMRS O3 `esm-patient-label-printing-app`, OpenEMR `barcode_label.php`/`Reports` (45+ reports), Bahmni `document-upload`/`csvupload`/`registration` (estimated DOB, relationships), Open Hospital `stat` (32 PDFs) + `patientOPD` (`newPatient` flag).*

#### 11.1 Concrete Additions
- **Label Printing Actions (ZPL / Thermal PDF):**
  - `Print Patient Wristband` (Patient Name, MRN, CNIC last-4, Age/Sex, QR/Barcode, Allergy Alert strip)
  - `Print Specimen Barcode Label` (Lab Order ID, Specimen Type, Patient Name, MRN, Collection Time)
  - `Print Chart / Address Label`
- **Paper Document Scan & Upload Kiosk (`/reception/scan-upload`):** Rapid webcam/scanner capture of external lab reports, old prescriptions, referral slips, and CNIC copies directly into a patient's timeline.
- **High-Impact Pakistan / Emerging-Market Registration & OPD Input Fields:**
  - **Estimated Age → Auto-DOB toggle** (enter `~45 years` → sets `dob_estimated = true` & computed DOB)
  - **New vs. Re-Attendance Visit Flag** (`is_new_visit_for_diagnosis` — mandatory for Pakistan DHIS2 / government HMIS morbidity reporting)
  - **Father/Mother/Husband Name (`S/O`, `D/O`, `W/O`)** + Parent/Guardian alive status & linked `patient_relationships`
  - **Hierarchical Address Picker** (`Province → District → Tehsil → UC / Sector`)
  - **Inter-Facility Ambulance / Resource Transfer Request** (`/operations/transfers-external` — CARE's `resource_request`)
- **Regulatory & Hospital BI Reports (`/operations/reports`):**
  - Built-in background report runner (CSV / Excel / PDF) for: **DHIS2/HMIS Morbidity & Mortality**, **Bed Occupancy Rate (BOR) & Average Length of Stay (ALOS)**, **Pharmacy AMC (Average Monthly Consumption) & Expiry Forecast**, **Unbilled Encounters (`Appt-Enc`)**, **Immunization Registry Export**, **Syndromic Surveillance (Dengue/Polio/Measles alert export)**, **Bulk CSV Importer** (drugs, lab catalog, legacy patients).

---

### DOMAIN 12 (P1/P2): External FHIR R4/R5 REST API + Bulk `$export`, OAuth2 API Clients, Urdu/Arabic RTL & Offline-LAN Web
*Benchmark sources: CARE (51 FHIR R5 resources), OpenEMR (136 FHIR R4 routes, 39 resources, `$export`, OAuth2 API Clients, 30+ langs RTL), Bahmni (Offline LAN + AtomFeed).*

#### 12.1 Concrete Additions
- **FHIR R4/R5 Gateway (`/api/fhir/r4/*`):** `metadata` (CapabilityStatement), `Patient`, `Encounter`, `Observation`, `Condition`, `AllergyIntolerance`, `MedicationRequest`, `MedicationDispense`, `ServiceRequest`, `DiagnosticReport`, `DocumentReference`, `Immunization`, `Appointment`, `Coverage`, `Claim`, `Location`, `Practitioner`, `Organization`, plus `$export` & `$bulkdata-status` (SMART Bulk Data).
- **OAuth2 / SMART on FHIR Client Registry (`/operations/api-clients`):** Issue scoped client credentials (`patient/*.read`, `system/*.read`), rotate secrets, view API audit logs.
- **HL7 v2 Lab Analyzer Bridge:** Inbound `ORU^R01` (results) & outbound `ORM^O01` (orders) edge bridge writing directly into Wumi lab orders.
- **Full Urdu (`ur`) & Arabic (`ar`) RTL Localization:** Logical CSS properties (`ps-*`, `pe-*`, `ms-*`, `me-*`), `dir="rtl"` toggle on `<html>`, Nastaliq/Naskh-safe typography tokens, bilingual prescription printing (English + Urdu dosage instructions!).
- **Offline-LAN / PWA Web Resilience:** IndexedDB queue + service worker sync for Reception, Queue, and OPD consultation notes during clinic internet outages.

---

## PART II — COMPLETE SOURCE-EXTRACTED REFERENCE APPENDICES (ALL 5 HMIS + WUMI)

Every identifier below was programmatically extracted directly from the live source code on 2026-12-07.

### Appendix A: Wumi Health OS — Complete Live Surface Inventory

- **Web Pages:** 115 · **Web APIs:** 15 · **Flutter Features:** 43 · **Flutter Screens:** 83 · **SQL Migrations:** 266 · **SQL Tables:** 232 · **SQL RPCs:** 800

#### A.1 All 115 Wumi Next.js Web Pages (`wumi-platform/apps/hospital-web/src/app/`)
```text
/(onboarding)/onboarding/register-organization
/(onboarding)/practice/setup/[step]
/(onboarding)/practice/setup
/(onboarding)/practice/setup/status
/(patient)/patient/access-history
/(patient)/patient/appointments/move/[appointmentId]
/(patient)/patient/appointments
/(patient)/patient/appointments/self-service/[facility]/[task]
/(patient)/patient/appointments/whatsapp
/(patient)/patient/billing
/(patient)/patient/book/[practitionerSlug]
/(patient)/patient/card
/(patient)/patient/consents
/(patient)/patient/dental
/(patient)/patient/family
/(patient)/patient/feedback
/(patient)/patient/find-care
/(patient)/patient/health-history/[section]
/(patient)/patient/health-history
/(patient)/patient/health-history/review
/(patient)/patient/lab-tests/[bookingId]
/(patient)/patient/lab-tests/book
/(patient)/patient/lab-tests
/(patient)/patient/medications
/(patient)/patient/messages
/(patient)/patient
/(patient)/patient/profile
/(patient)/patient/records
/(patient)/patient/reports
/(patient)/patient/security
/(patient)/patient/symptom-check
/(patient)/patient/welcome/[step]
/(patient)/patient/welcome
/(public)/clinics/[slug]
/(public)/dentists/[slug]
/(public)/doctors/[slug]
/(public)/find-care/[specialty]
/(public)/find-care/labs
/(public)/find-care
/(public)/hospitals/[slug]
/(public)/labs/[slug]
/(shell)/billing/[id]
/(shell)/billing/dental/daily
/(shell)/billing/dental
/(shell)/billing/dental/stock
/(shell)/billing
/(shell)/dashboard
/(shell)/lab/[orderId]
/(shell)/lab/amendments
/(shell)/lab/bookings
/(shell)/lab/catalog
/(shell)/lab/menu
/(shell)/lab
/(shell)/merge
/(shell)/operations/automations
/(shell)/operations/branding
/(shell)/operations/communications
/(shell)/operations/communications/voice
/(shell)/operations/inpatient/ed
/(shell)/operations/inpatient/handover
/(shell)/operations/inpatient/mar
/(shell)/operations/inpatient
/(shell)/operations
/(shell)/operations/quality
/(shell)/operations/security-report
/(shell)/outbox
/(shell)
/(shell)/patients/[id]
/(shell)/pharmacy/inventory
/(shell)/pharmacy
/(shell)/pharmacy/reconciliation
/(shell)/platform/catalog-import
/(shell)/platform/directory-moderation
/(shell)/platform/feature-flags
/(shell)/platform
/(shell)/platform/practitioner-verifications/[id]
/(shell)/platform/practitioner-verifications
/(shell)/queue
/(shell)/queue/rooming/[appointmentId]
/(shell)/rails
/(shell)/reception/claims
/(shell)/reception/intake/[patientId]
/(shell)/reception/intake
/(shell)/reception
/(shell)/reception/register
/(shell)/schedule/availability
/(shell)/schedule/dental/followups
/(shell)/schedule/dental/lab
/(shell)/schedule/dental
/(shell)/schedule
/(shell)/sessions
/(shell)/settings/public-profile
/(shell)/staff/[userId]
/(shell)/staff
/(shell)/staff/profile
/(shell)/verify
/(shell)/visits/[id]/dental/imaging
/(shell)/visits/[id]/dental
/(shell)/visits/[id]/dental/plan
/(shell)/visits/[id]/dental/scribe
/(shell)/visits/[id]
/(shell)/visits/[id]/rehabilitation
/(shell)/worklist
/(shell)/worklist/results
/billing/[id]/receipt
/join/dentist
/join/doctor
/join/organization
/join
/login/forgot-password
/login/mfa
/login
/login/reset-password
/register
/unavailable
```

#### A.2 All 15 Wumi Next.js API Routes
```text
/(onboarding)/practice/setup/upload
/(shell)/visits/[id]/dental/scribe/generate
/api/ai/v1/tasks/[task]
/api/demo/totp
/api/facility-logo
/api/integrations/voice/handoff
/api/integrations/voice/webhook
/api/integrations/whatsapp/dispatch
/api/integrations/whatsapp/health
/api/integrations/whatsapp
/api/patients/[id]/export
/api/patients/me/export
/api/v1/patients/lookup
/api/v1/worklist
/auth/signout
```

#### A.3 All 43 Wumi Flutter Feature Modules (`wumi-health/lib/features/`)
```text
access_history, admin, analytics, appointments, auth, care_plans, certificates, clinician, consent, debug, dental, doctor, ed_mar, family, find_care, health_card, health_history, home, immunizations, inpatient, lab, medical_info, messaging, nurse, offline, onboarding, patient, patient_access, pharmacist, practice_onboarding, profile, reference_data, referrals, refills, rehabilitation, reports, rooming, settings, shell, super_admin, timeline, trends, vault
```

### Appendix B: CARE HMIS (`ohcnetwork/care_fe` & `ohcnetwork/care`) — Complete Extracted Catalog

#### B.1 All 51 FHIR R5 EMR Resources (`care/emr/resources/`)
```text
account, action, activity_definition, allergy_intolerance, charge_item, charge_item_definition, common, condition, consent, detected_issue, device, diagnostic_report, encounter, facility, facility_organization, favorites, file_upload, form_submission, healthcare_service, immunisation, inventory, invoice, location, medication, meta_artifact, mfa, notes, observation, observation_definition, organization, patient, patient_identifier, payment_reconciliation, procedure, questionnaire, questionnaire_response, questionnaire_response_template, referral, report, resource_category, resource_request, role, scheduling, service_request, specimen, specimen_definition, tag, user, utils, valueset, workspace
```

#### B.2 All 78 DRF API Viewsets (`care/emr/api/viewsets/`)
```text
account, action, action_base, activity_definition, allergy_intolerance, availability, availability_exceptions, base, batch_request, booking, charge_item, charge_item_definition, condition, consent, delivery_order, detected_issue, device, diagnostic_report, dispense_order, encounter, encounter_authz_base, extensions, facility, facility_organization, favorites, file_upload, form_submission, healthcare_service, immunization, inventory_item, invoice, location, medication_administration, medication_dispense, medication_request, medication_request_prescription, medication_statement, meta_artifact, mfa_login, notes, observation, observation_definition, organization, patient, patient_identifier, payment_reconciliation, policy, procedure, product, product_knowledge, questionnaire, questionnaire_response, questionnaire_response_template, recommendation, referral, report_upload, request_order, resource_authz, resource_category, resource_observation, resource_questionnaire_response, resource_request, schedule, service_request, specimen, specimen_definition, supply_delivery, supply_request, tag_config, template, token, token_category, token_queue, token_sub_queue, totp, user, valueset, workspace
```

#### B.3 All 37 Structured Questionnaire Components (`src/components/Questionnaire/`)
```text
ActivityDefinitionTreeSelect.tsx
AddToTemplateDialog.tsx
BodySiteSelect.tsx
EntitySelectionDrawer.tsx
ManageResponseTemplatesSheet.tsx
MedicationValueSetSelect.tsx
OrgSelector.tsx
QuestionTypes/AllergyQuestion.tsx
QuestionTypes/AppointmentQuestion.tsx
QuestionTypes/ChargeItemQuestion.tsx
QuestionTypes/DeathQuestion.tsx
QuestionTypes/DiagnosisQuestion.tsx
QuestionTypes/EncounterQuestion.tsx
QuestionTypes/FieldError.tsx
QuestionTypes/FileQuestion.tsx
QuestionTypes/MedicationRequestQuestion.tsx
QuestionTypes/MedicationStatementQuestion.tsx
QuestionTypes/PendingServiceRequests.tsx
QuestionTypes/ProcedureQuestion.tsx
QuestionTypes/ServiceRequestQuestion.tsx
QuestionTypes/SymptomQuestion.tsx
QuestionnaireSearch.tsx
ResourceFormPicker.tsx
ResourceResponses/ResourceResponseActions.tsx
ResourceResponses/ResourceResponseDetails.tsx
ResourceResponses/ResourceResponseFilters.tsx
ResourceResponses/ResourceResponseRow.tsx
ResourceResponses/ResourceResponseTable.tsx
ResourceResponses/ResourceResponseViewer.tsx
ResourceResponses/ResourceResponses.tsx
ResourceResponses/ResourceResponsesEmptyState.tsx
SelectOrCreateValueset.tsx
ValueSetPickerSearch.tsx
ValueSetSearchContent.tsx
ValueSetSelect.tsx
ValueSetVariantChooser.tsx
data/StructuredFormData.tsx
```

#### B.4 All Sidebar Navigation Links (`src/components/ui/sidebar/`)
```text
[src/components/ui/sidebar/admin-nav.tsx]
  ${baseUrl}/actions
  ${baseUrl}/apps
  ${baseUrl}/immunization-policies
  ${baseUrl}/organizations
  ${baseUrl}/organizations/govt
  ${baseUrl}/organizations/product_supplier
  ${baseUrl}/organizations/role
  ${baseUrl}/patient_identifier_config
  ${baseUrl}/questionnaires
  ${baseUrl}/rbac
  ${baseUrl}/rbac/permissions
  ${baseUrl}/rbac/roles
  ${baseUrl}/tag_config
  ${baseUrl}/valuesets
  ${baseUrl}/workspaces
[src/components/ui/sidebar/facility/facility-nav.tsx]
  ${baseUrl}${l.url}
  ${baseUrl}/${l.url}
  ${baseUrl}/appointments
  ${baseUrl}/billing
  ${baseUrl}/billing/account
  ${baseUrl}/billing/invoices
  ${baseUrl}/billing/payments
  ${baseUrl}/encounters/locations
  ${baseUrl}/encounters/patients
  ${baseUrl}/overview
  ${baseUrl}/patients
  ${baseUrl}/queues
  ${baseUrl}/referrals
  ${baseUrl}/resource
  ${baseUrl}/services
  ${baseUrl}/settings/general
  ${baseUrl}/users
[src/components/ui/sidebar/facility/location/location-nav.tsx]
  ${baseUrl}/appointments
  ${baseUrl}/beds
  ${baseUrl}/inventory/external/deliveries/incoming
  ${baseUrl}/inventory/external/orders/outgoing
  ${baseUrl}/inventory/internal/dispatch/
  ${baseUrl}/inventory/internal/receive/
  ${baseUrl}/inventory/summary
  ${baseUrl}/medication_dispense
  ${baseUrl}/medication_requests
  ${baseUrl}/medication_return
  ${baseUrl}/overview
  ${baseUrl}/pharmacy
  ${baseUrl}/queues
  ${baseUrl}/responses
  ${baseUrl}/schedule
  ${baseUrl}/service_requests
[src/components/ui/sidebar/facility/service/service-nav.tsx]
  ${baseUrl}/appointments
  ${baseUrl}/locations
  ${baseUrl}/queues
  ${baseUrl}/schedule
[src/components/ui/sidebar/facility/settings/facility-settings-nav.tsx]
  ${baseUrl}/${page.path}
  ${baseUrl}/settings/billing/${billingPage.path}
[src/components/ui/sidebar/org-nav.tsx]
  /organization/${org.id}
[src/components/ui/sidebar/patient-nav.tsx]
  /nearby_facilities/?${queryParams.toString()}
  /patient/home
```

#### B.5 All 646 Unique Normalized Frontend Routes (`care_fe/src/routeTree.gen.ts`)
```text
/
/$
/2fa
/_app
/_app/$
/_app/admin
/_app/admin/$
/_app/admin/actions/
/_app/admin/actions/$id
/_app/admin/actions/new
/_app/admin/apps/
/_app/admin/apps/$slug
/_app/admin/immunization-policies/
/_app/admin/immunization-policies/$id
/_app/admin/immunization-policies/new
/_app/admin/organizations/govt/
/_app/admin/organizations/govt/$id
/_app/admin/organizations/product_supplier/
/_app/admin/organizations/product_supplier/$id
/_app/admin/organizations/role/
/_app/admin/organizations/role/$id
/_app/admin/patient_identifier_config/
/_app/admin/patient_identifier_config/$id/
/_app/admin/patient_identifier_config/$id/edit
/_app/admin/patient_identifier_config/new
/_app/admin/questionnaires/
/_app/admin/questionnaires/$id/
/_app/admin/questionnaires/$id/edit
/_app/admin/questionnaires/$id/versions/$revisionId
/_app/admin/questionnaires/new
/_app/admin/rbac/permissions
/_app/admin/rbac/roles
/_app/admin/tag_config/
/_app/admin/tag_config/$id
/_app/admin/valuesets/
/_app/admin/valuesets/$id/edit
/_app/admin/valuesets/create
/_app/admin/workspaces/
/_app/admin/workspaces/$id/edit
/_app/admin/workspaces/create
/_app/facility/
/_app/facility/$facilityId/appointments/
/_app/facility/$facilityId/appointments/print
/_app/facility/$facilityId/bed-availability
/_app/facility/$facilityId/billing/account/
/_app/facility/$facilityId/billing/account/$accountId/
/_app/facility/$facilityId/billing/account/$accountId/$tab/
/_app/facility/$facilityId/billing/account/$accountId/$tab/payment/$paymentType
/_app/facility/$facilityId/billing/account/$accountId/charge_items/print
/_app/facility/$facilityId/billing/account/$accountId/invoices/create
/_app/facility/$facilityId/billing/account/$accountId/report/$reportId
/_app/facility/$facilityId/billing/account/$accountId/report/template/$templateSlug
/_app/facility/$facilityId/billing/invoice/$invoiceId/print
/_app/facility/$facilityId/billing/invoices/
/_app/facility/$facilityId/billing/invoices/$invoiceId/
/_app/facility/$facilityId/billing/invoices/$invoiceId/pay
/_app/facility/$facilityId/billing/invoices/$invoiceIds/print
/_app/facility/$facilityId/billing/payments/
/_app/facility/$facilityId/billing/payments/$paymentReconciliationId/
/_app/facility/$facilityId/billing/payments/$paymentReconciliationId/print
/_app/facility/$facilityId/encounters
/_app/facility/$facilityId/encounters/$tab
/_app/facility/$facilityId/encounters/locations/$locationId
/_app/facility/$facilityId/encounters/patients/
/_app/facility/$facilityId/encounters/patients/$encounterClass
/_app/facility/$facilityId/encounters/patients/all
/_app/facility/$facilityId/locations/$locationId
/_app/facility/$facilityId/locations/$locationId/$
/_app/facility/$facilityId/locations/$locationId/appointments/
/_app/facility/$facilityId/locations/$locationId/appointments/$appointmentId
/_app/facility/$facilityId/locations/$locationId/appointments/print
/_app/facility/$facilityId/locations/$locationId/beds
/_app/facility/$facilityId/locations/$locationId/forms
/_app/facility/$facilityId/locations/$locationId/inventory/external/deliveries/$tab/
/_app/facility/$facilityId/locations/$locationId/inventory/external/deliveries/$tab/$id/
/_app/facility/$facilityId/locations/$locationId/inventory/external/deliveries/$tab/$id/edit
/_app/facility/$facilityId/locations/$locationId/inventory/external/deliveries/$tab/$id/print
/_app/facility/$facilityId/locations/$locationId/inventory/external/deliveries/$tab/new
/_app/facility/$facilityId/locations/$locationId/inventory/external/orders/$tab/
/_app/facility/$facilityId/locations/$locationId/inventory/external/orders/$tab/$id/
/_app/facility/$facilityId/locations/$locationId/inventory/external/orders/$tab/$id/edit
/_app/facility/$facilityId/locations/$locationId/inventory/external/orders/$tab/$id/print
/_app/facility/$facilityId/locations/$locationId/inventory/external/orders/$tab/new
/_app/facility/$facilityId/locations/$locationId/inventory/internal/$type/deliveries/$id/
/_app/facility/$facilityId/locations/$locationId/inventory/internal/$type/deliveries/$id/edit
/_app/facility/$facilityId/locations/$locationId/inventory/internal/$type/deliveries/$id/print
/_app/facility/$facilityId/locations/$locationId/inventory/internal/$type/deliveries/new
/_app/facility/$facilityId/locations/$locationId/inventory/internal/$type/orders/$id/
/_app/facility/$facilityId/locations/$locationId/inventory/internal/$type/orders/$id/edit
/_app/facility/$facilityId/locations/$locationId/inventory/internal/$type/orders/$id/print
/_app/facility/$facilityId/locations/$locationId/inventory/internal/$type/orders/new
/_app/facility/$facilityId/locations/$locationId/inventory/internal/dispatch/
/_app/facility/$facilityId/locations/$locationId/inventory/internal/dispatch/$tab
/_app/facility/$facilityId/locations/$locationId/inventory/internal/receive/
/_app/facility/$facilityId/locations/$locationId/inventory/internal/receive/$tab
/_app/facility/$facilityId/locations/$locationId/inventory/summary
/_app/facility/$facilityId/locations/$locationId/medication_dispense/
/_app/facility/$facilityId/locations/$locationId/medication_dispense/order/$dispenseOrderId/
/_app/facility/$facilityId/locations/$locationId/medication_dispense/order/$dispenseOrderId/completed
/_app/facility/$facilityId/locations/$locationId/medication_dispense/order/$dispenseOrderId/print
/_app/facility/$facilityId/locations/$locationId/medication_requests/
/_app/facility/$facilityId/locations/$locationId/medication_requests/patient/$patientId/bill/dispense/$encounterId
/_app/facility/$facilityId/locations/$locationId/medication_requests/patient/$patientId/bill/prescriptions/$prescriptionIds
/_app/facility/$facilityId/locations/$locationId/medication_requests/patient/$patientId/prescriptions/$prescriptionIds/
/_app/facility/$facilityId/locations/$locationId/medication_requests/patient/$patientId/prescriptions/$prescriptionIds/print
/_app/facility/$facilityId/locations/$locationId/medication_return/
/_app/facility/$facilityId/locations/$locationId/medication_return/order/$deliveryOrderId/
/_app/facility/$facilityId/locations/$locationId/medication_return/order/$deliveryOrderId/print
/_app/facility/$facilityId/locations/$locationId/overview
/_app/facility/$facilityId/locations/$locationId/questionnaire/
/_app/facility/$facilityId/locations/$locationId/questionnaire/$questionnaireId
/_app/facility/$facilityId/locations/$locationId/queues/
/_app/facility/$facilityId/locations/$locationId/queues/$queueId/
/_app/facility/$facilityId/locations/$locationId/queues/$queueId/completed
/_app/facility/$facilityId/locations/$locationId/queues/$queueId/ongoing
/_app/facility/$facilityId/locations/$locationId/responses
/_app/facility/$facilityId/locations/$locationId/schedule
/_app/facility/$facilityId/locations/$locationId/service_requests/
/_app/facility/$facilityId/locations/$locationId/service_requests/$serviceRequestId
/_app/facility/$facilityId/medication_dispense/redirect/$medicationDispenseId
/_app/facility/$facilityId/overview
/_app/facility/$facilityId/patient/$patientId/appointments/$appointmentId/
/_app/facility/$facilityId/patient/$patientId/appointments/$appointmentId/print
/_app/facility/$facilityId/patient/$patientId/consultation
/_app/facility/$facilityId/patient/$patientId/diagnostic_reports/$diagnosticReportId/
/_app/facility/$facilityId/patient/$patientId/diagnostic_reports/$diagnosticReportIds/print
/_app/facility/$facilityId/patient/$patientId/encounter/$encounterId/$tab
/_app/facility/$facilityId/patient/$patientId/encounter/$encounterId/consents/$consentId
/_app/facility/$facilityId/patient/$patientId/encounter/$encounterId/prescriptions/print
/_app/facility/$facilityId/patient/$patientId/encounter/$encounterId/questionnaire/
/_app/facility/$facilityId/patient/$patientId/encounter/$encounterId/questionnaire/$questionnaireId/
/_app/facility/$facilityId/patient/$patientId/encounter/$encounterId/questionnaire/$questionnaireId/responses/print
/_app/facility/$facilityId/patient/$patientId/encounter/$encounterId/questionnaire_response/$questionnaireResponseId/
/_app/facility/$facilityId/patient/$patientId/encounter/$encounterId/questionnaire_response/$questionnaireResponseId/print
/_app/facility/$facilityId/patient/$patientId/encounter/$encounterId/report/$reportId
/_app/facility/$facilityId/patient/$patientId/encounter/$encounterId/report/template/$templateSlug
/_app/facility/$facilityId/patient/$patientId/encounter/$encounterId/type/$productType/administrations/print
/_app/facility/$facilityId/patient/$patientId/history/$tab
/_app/facility/$facilityId/patient/$patientId/history/questionnaire/$questionnaireId/responses/print
/_app/facility/$facilityId/patient/$patientId/history/questionnaire_response/$questionnaireResponseId/print
/_app/facility/$facilityId/patient/$patientId/prescription/$prescriptionId/print
/_app/facility/$facilityId/patient/$patientId/questionnaire/
/_app/facility/$facilityId/patient/$patientId/questionnaire/$questionnaireId/
/_app/facility/$facilityId/patient/$patientId/questionnaire/$questionnaireId/responses/print
/_app/facility/$facilityId/patient/$patientId/questionnaire_response/$questionnaireResponseId/print
/_app/facility/$facilityId/patient/$patientId/report/$reportId
/_app/facility/$facilityId/patient/$patientId/report/template/$templateSlug
/_app/facility/$facilityId/patient/$patientId/service_request/$serviceRequestId/diagnostic_reports/print
/_app/facility/$facilityId/patient/$patientId/update
/_app/facility/$facilityId/patient/$patientId/{-$tab}
/_app/facility/$facilityId/patient/create
/_app/facility/$facilityId/patients/
/_app/facility/$facilityId/patients/admission
/_app/facility/$facilityId/patients/home
/_app/facility/$facilityId/practitioner/$practitionerId/queues/$queueId/
/_app/facility/$facilityId/practitioner/$practitionerId/queues/$queueId/completed
/_app/facility/$facilityId/practitioner/$practitionerId/queues/$queueId/ongoing
/_app/facility/$facilityId/queue/$queueId/token/$tokenId
/_app/facility/$facilityId/queues
/_app/facility/$facilityId/referrals
/_app/facility/$facilityId/resource/
/_app/facility/$facilityId/resource/$id/
/_app/facility/$facilityId/resource/$id/print
/_app/facility/$facilityId/resource/$id/update
/_app/facility/$facilityId/resource/new
/_app/facility/$facilityId/service_requests/$serviceRequestId
/_app/facility/$facilityId/services/
/_app/facility/$facilityId/services/$serviceId
/_app/facility/$facilityId/services/$serviceId/$
/_app/facility/$facilityId/services/$serviceId/appointments/
/_app/facility/$facilityId/services/$serviceId/appointments/$appointmentId
/_app/facility/$facilityId/services/$serviceId/appointments/print
/_app/facility/$facilityId/services/$serviceId/locations
/_app/facility/$facilityId/services/$serviceId/queues/
/_app/facility/$facilityId/services/$serviceId/queues/$queueId/
/_app/facility/$facilityId/services/$serviceId/queues/$queueId/completed
/_app/facility/$facilityId/services/$serviceId/queues/$queueId/ongoing
/_app/facility/$facilityId/services/$serviceId/schedule
/_app/facility/$facilityId/settings
/_app/facility/$facilityId/settings/$
/_app/facility/$facilityId/settings/activity_definitions
/_app/facility/$facilityId/settings/activity_definitions/$activityDefinitionSlug/
/_app/facility/$facilityId/settings/activity_definitions/$activityDefinitionSlug/edit
/_app/facility/$facilityId/settings/activity_definitions/categories/$categorySlug/
/_app/facility/$facilityId/settings/activity_definitions/categories/$categorySlug/new
/_app/facility/$facilityId/settings/activity_definitions/new
/_app/facility/$facilityId/settings/billing
/_app/facility/$facilityId/settings/billing/$
/_app/facility/$facilityId/settings/billing/discount_codes
/_app/facility/$facilityId/settings/billing/discount_components
/_app/facility/$facilityId/settings/billing/discount_configuration
/_app/facility/$facilityId/settings/billing/informational_codes
/_app/facility/$facilityId/settings/billing/settings
/_app/facility/$facilityId/settings/billing/tax_codes
/_app/facility/$facilityId/settings/billing/tax_components
/_app/facility/$facilityId/settings/charge_item_definitions
/_app/facility/$facilityId/settings/charge_item_definitions/$slug/
/_app/facility/$facilityId/settings/charge_item_definitions/$slug/edit
/_app/facility/$facilityId/settings/charge_item_definitions/categories/$slug/
/_app/facility/$facilityId/settings/charge_item_definitions/categories/$slug/new
/_app/facility/$facilityId/settings/departments
/_app/facility/$facilityId/settings/departments/$id/$tab
/_app/facility/$facilityId/settings/devices
/_app/facility/$facilityId/settings/devices/$id
/_app/facility/$facilityId/settings/devices/$id/edit
/_app/facility/$facilityId/settings/devices/$id/questionnaire/
/_app/facility/$facilityId/settings/devices/$id/questionnaire/$questionnaireId
/_app/facility/$facilityId/settings/devices/$id/responses
/_app/facility/$facilityId/settings/devices/create
/_app/facility/$facilityId/settings/general
/_app/facility/$facilityId/settings/healthcare_services
/_app/facility/$facilityId/settings/healthcare_services/$id/
/_app/facility/$facilityId/settings/healthcare_services/$id/edit
/_app/facility/$facilityId/settings/healthcare_services/new
/_app/facility/$facilityId/settings/immunization-policies
/_app/facility/$facilityId/settings/immunization-policies/$id
/_app/facility/$facilityId/settings/immunization-policies/new
/_app/facility/$facilityId/settings/locations
/_app/facility/$facilityId/settings/locations/$id
/_app/facility/$facilityId/settings/observation_definitions
/_app/facility/$facilityId/settings/observation_definitions/$observationSlug/
/_app/facility/$facilityId/settings/observation_definitions/$observationSlug/edit
/_app/facility/$facilityId/settings/observation_definitions/new
/_app/facility/$facilityId/settings/patient_identifier_config
/_app/facility/$facilityId/settings/patient_identifier_config/$id/
/_app/facility/$facilityId/settings/patient_identifier_config/$id/edit
/_app/facility/$facilityId/settings/patient_identifier_config/new
/_app/facility/$facilityId/settings/print-templates
/_app/facility/$facilityId/settings/product
/_app/facility/$facilityId/settings/product/$id/
/_app/facility/$facilityId/settings/product/$id/edit
/_app/facility/$facilityId/settings/product_knowledge
/_app/facility/$facilityId/settings/product_knowledge/$slug/
/_app/facility/$facilityId/settings/product_knowledge/$slug/edit
/_app/facility/$facilityId/settings/product_knowledge/categories/$categorySlug/
/_app/facility/$facilityId/settings/product_knowledge/categories/$categorySlug/new
/_app/facility/$facilityId/settings/questionnaire/
/_app/facility/$facilityId/settings/questionnaire/$questionnaireId
/_app/facility/$facilityId/settings/questionnaires
/_app/facility/$facilityId/settings/questionnaires/$id/
/_app/facility/$facilityId/settings/questionnaires/$id/edit
/_app/facility/$facilityId/settings/questionnaires/$id/versions/$revisionId
/_app/facility/$facilityId/settings/questionnaires/new
/_app/facility/$facilityId/settings/referrals
/_app/facility/$facilityId/settings/responses
/_app/facility/$facilityId/settings/specimen_definitions
/_app/facility/$facilityId/settings/specimen_definitions/$specimenSlug/
/_app/facility/$facilityId/settings/specimen_definitions/$specimenSlug/edit
/_app/facility/$facilityId/settings/specimen_definitions/create
/_app/facility/$facilityId/settings/specimen_definitions/new
/_app/facility/$facilityId/settings/tag_config
/_app/facility/$facilityId/settings/tag_config/$tagId
/_app/facility/$facilityId/settings/token_category
/_app/facility/$facilityId/settings/valuesets
/_app/facility/$facilityId/settings/valuesets/$id/edit
/_app/facility/$facilityId/settings/valuesets/create
/_app/facility/$facilityId/settings/workspaces
/_app/facility/$facilityId/settings/workspaces/$id/edit
/_app/facility/$facilityId/settings/workspaces/create
/_app/facility/$facilityId/template
/_app/facility/$facilityId/template/$
/_app/facility/$facilityId/template/builder/
/_app/facility/$facilityId/template/builder/$slug
/_app/facility/$facilityId/users/
/_app/facility/$facilityId/users/$username/
/_app/facility/$facilityId/users/$username/$tab
/_app/icons
/_app/not-found
/_app/organization/
/_app/organization/$id/
/_app/organization/$id/facilities
/_app/organization/$id/patients
/_app/organization/$id/referrals
/_app/organization/$id/service_accounts
/_app/organization/$id/settings/referrals
/_app/organization/$id/users
/_app/organization/$navOrganizationId/children/$id/
/_app/organization/$navOrganizationId/children/$id/facilities
/_app/organization/$navOrganizationId/children/$id/patients
/_app/organization/$navOrganizationId/children/$id/referrals
/_app/organization/$navOrganizationId/children/$id/service_accounts
/_app/organization/$navOrganizationId/children/$id/settings/referrals
/_app/organization/$navOrganizationId/children/$id/users
/_app/organization/$organizationId/patient/$patientId/diagnostic_reports/$diagnosticReportId/
/_app/organization/$organizationId/patient/$patientId/diagnostic_reports/$diagnosticReportIds/print
/_app/organization/$organizationId/patient/$patientId/encounter/$encounterId/$tab
/_app/organization/$organizationId/patient/$patientId/encounter/$encounterId/questionnaire/$questionnaireId/responses/print
/_app/organization/$organizationId/patient/$patientId/encounter/$encounterId/questionnaire_response/$questionnaireResponseId/print
/_app/organization/$organizationId/patient/$patientId/questionnaire/$questionnaireId/responses/print
/_app/organization/$organizationId/patient/$patientId/questionnaire_response/$questionnaireResponseId/print
/_app/organization/$organizationId/patient/$patientId/service_request/$serviceRequestId/diagnostic_reports/print
/_app/organization/organizationId/patient/$patientId/encounter/$encounterId/consents/$consentId
/_app/patient/$patientId/history/$tab
/_app/patient/$patientId/history/questionnaire/$questionnaireId/responses/print
/_app/patient/$patientId/history/questionnaire_response/$questionnaireResponseId/print
/_app/patient/$patientId/questionnaire/
/_app/patient/$patientId/questionnaire/$questionnaireId/
/_app/patient/$patientId/questionnaire/$questionnaireId/responses/print
/_app/patient/$patientId/questionnaire_response/$questionnaireResponseId/print
/_app/responsibilities/$id/
/_app/responsibilities/$id/patients
/_app/responsibilities/$id/referrals
/_app/responsibilities/$id/settings/referrals
/_app/responsibilities/$id/users
/_app/user/
/_app/user/$tab
/_app/users/$username/
/_app/users/$username/$tab
/_patient
/_patient/facility/$facilityId/appointments/$appointmentId/success
/_patient/facility/$facilityId/appointments/$staffId/book-appointment
/_patient/facility/$facilityId/appointments/$staffId/patient-registration
/_patient/facility/$facilityId/appointments/$staffId/patient-select
/_patient/facility/$facilityId/appointments/$staffId/reschedule/$appointmentId
/_patient/nearby_facilities
/_public
/_public/2fa
/_public/facilities
/_public/facility/$facilityId/appointments/$staffId/otp/$page
/_public/facility/$id
/_public/forgot-password
/_public/invalid-reset
/_public/login
/_public/password_reset/$token
/admin
/admin/$
/admin/actions
/admin/actions/$id
/admin/actions/new
/admin/apps
/admin/apps/$slug
/admin/immunization-policies
/admin/immunization-policies/$id
/admin/immunization-policies/new
/admin/organizations/govt
/admin/organizations/govt/$id
/admin/organizations/product_supplier
/admin/organizations/product_supplier/$id
/admin/organizations/role
/admin/organizations/role/$id
/admin/patient_identifier_config
/admin/patient_identifier_config/$id
/admin/patient_identifier_config/$id/edit
/admin/patient_identifier_config/new
/admin/questionnaires
/admin/questionnaires/$id
/admin/questionnaires/$id/edit
/admin/questionnaires/$id/versions/$revisionId
/admin/questionnaires/new
/admin/rbac/permissions
/admin/rbac/roles
/admin/tag_config
/admin/tag_config/$id
/admin/valuesets
/admin/valuesets/$id/edit
/admin/valuesets/create
/admin/workspaces
/admin/workspaces/$id/edit
/admin/workspaces/create
/facilities
/facility
/facility/$facilityId/appointments
/facility/$facilityId/appointments/$appointmentId/success
/facility/$facilityId/appointments/$staffId/book-appointment
/facility/$facilityId/appointments/$staffId/otp/$page
/facility/$facilityId/appointments/$staffId/patient-registration
/facility/$facilityId/appointments/$staffId/patient-select
/facility/$facilityId/appointments/$staffId/reschedule/$appointmentId
/facility/$facilityId/appointments/print
/facility/$facilityId/bed-availability
/facility/$facilityId/billing/account
/facility/$facilityId/billing/account/$accountId
/facility/$facilityId/billing/account/$accountId/$tab
/facility/$facilityId/billing/account/$accountId/$tab/payment/$paymentType
/facility/$facilityId/billing/account/$accountId/charge_items/print
/facility/$facilityId/billing/account/$accountId/invoices/create
/facility/$facilityId/billing/account/$accountId/report/$reportId
/facility/$facilityId/billing/account/$accountId/report/template/$templateSlug
/facility/$facilityId/billing/invoice/$invoiceId/print
/facility/$facilityId/billing/invoices
/facility/$facilityId/billing/invoices/$invoiceId
/facility/$facilityId/billing/invoices/$invoiceId/pay
/facility/$facilityId/billing/invoices/$invoiceIds/print
/facility/$facilityId/billing/payments
/facility/$facilityId/billing/payments/$paymentReconciliationId
/facility/$facilityId/billing/payments/$paymentReconciliationId/print
/facility/$facilityId/encounters
/facility/$facilityId/encounters/$tab
/facility/$facilityId/encounters/locations/$locationId
/facility/$facilityId/encounters/patients
/facility/$facilityId/encounters/patients/$encounterClass
/facility/$facilityId/encounters/patients/all
/facility/$facilityId/locations/$locationId
/facility/$facilityId/locations/$locationId/$
/facility/$facilityId/locations/$locationId/appointments
/facility/$facilityId/locations/$locationId/appointments/$appointmentId
/facility/$facilityId/locations/$locationId/appointments/print
/facility/$facilityId/locations/$locationId/beds
/facility/$facilityId/locations/$locationId/forms
/facility/$facilityId/locations/$locationId/inventory/external/deliveries/$tab
/facility/$facilityId/locations/$locationId/inventory/external/deliveries/$tab/$id
/facility/$facilityId/locations/$locationId/inventory/external/deliveries/$tab/$id/edit
/facility/$facilityId/locations/$locationId/inventory/external/deliveries/$tab/$id/print
/facility/$facilityId/locations/$locationId/inventory/external/deliveries/$tab/new
/facility/$facilityId/locations/$locationId/inventory/external/orders/$tab
/facility/$facilityId/locations/$locationId/inventory/external/orders/$tab/$id
/facility/$facilityId/locations/$locationId/inventory/external/orders/$tab/$id/edit
/facility/$facilityId/locations/$locationId/inventory/external/orders/$tab/$id/print
/facility/$facilityId/locations/$locationId/inventory/external/orders/$tab/new
/facility/$facilityId/locations/$locationId/inventory/internal/$type/deliveries/$id
/facility/$facilityId/locations/$locationId/inventory/internal/$type/deliveries/$id/edit
/facility/$facilityId/locations/$locationId/inventory/internal/$type/deliveries/$id/print
/facility/$facilityId/locations/$locationId/inventory/internal/$type/deliveries/new
/facility/$facilityId/locations/$locationId/inventory/internal/$type/orders/$id
/facility/$facilityId/locations/$locationId/inventory/internal/$type/orders/$id/edit
/facility/$facilityId/locations/$locationId/inventory/internal/$type/orders/$id/print
/facility/$facilityId/locations/$locationId/inventory/internal/$type/orders/new
/facility/$facilityId/locations/$locationId/inventory/internal/dispatch
/facility/$facilityId/locations/$locationId/inventory/internal/dispatch/$tab
/facility/$facilityId/locations/$locationId/inventory/internal/receive
/facility/$facilityId/locations/$locationId/inventory/internal/receive/$tab
/facility/$facilityId/locations/$locationId/inventory/summary
/facility/$facilityId/locations/$locationId/medication_dispense
/facility/$facilityId/locations/$locationId/medication_dispense/order/$dispenseOrderId
/facility/$facilityId/locations/$locationId/medication_dispense/order/$dispenseOrderId/completed
/facility/$facilityId/locations/$locationId/medication_dispense/order/$dispenseOrderId/print
/facility/$facilityId/locations/$locationId/medication_requests
/facility/$facilityId/locations/$locationId/medication_requests/patient/$patientId/bill/dispense/$encounterId
/facility/$facilityId/locations/$locationId/medication_requests/patient/$patientId/bill/prescriptions/$prescriptionIds
/facility/$facilityId/locations/$locationId/medication_requests/patient/$patientId/prescriptions/$prescriptionIds
/facility/$facilityId/locations/$locationId/medication_requests/patient/$patientId/prescriptions/$prescriptionIds/print
/facility/$facilityId/locations/$locationId/medication_return
/facility/$facilityId/locations/$locationId/medication_return/order/$deliveryOrderId
/facility/$facilityId/locations/$locationId/medication_return/order/$deliveryOrderId/print
/facility/$facilityId/locations/$locationId/overview
/facility/$facilityId/locations/$locationId/questionnaire
/facility/$facilityId/locations/$locationId/questionnaire/$questionnaireId
/facility/$facilityId/locations/$locationId/queues
/facility/$facilityId/locations/$locationId/queues/$queueId
/facility/$facilityId/locations/$locationId/queues/$queueId/completed
/facility/$facilityId/locations/$locationId/queues/$queueId/ongoing
/facility/$facilityId/locations/$locationId/responses
/facility/$facilityId/locations/$locationId/schedule
/facility/$facilityId/locations/$locationId/service_requests
/facility/$facilityId/locations/$locationId/service_requests/$serviceRequestId
/facility/$facilityId/medication_dispense/redirect/$medicationDispenseId
/facility/$facilityId/overview
/facility/$facilityId/patient/$patientId/appointments/$appointmentId
/facility/$facilityId/patient/$patientId/appointments/$appointmentId/print
/facility/$facilityId/patient/$patientId/consultation
/facility/$facilityId/patient/$patientId/diagnostic_reports/$diagnosticReportId
/facility/$facilityId/patient/$patientId/diagnostic_reports/$diagnosticReportIds/print
/facility/$facilityId/patient/$patientId/encounter/$encounterId/$tab
/facility/$facilityId/patient/$patientId/encounter/$encounterId/consents/$consentId
/facility/$facilityId/patient/$patientId/encounter/$encounterId/prescriptions/print
/facility/$facilityId/patient/$patientId/encounter/$encounterId/questionnaire
/facility/$facilityId/patient/$patientId/encounter/$encounterId/questionnaire/$questionnaireId
/facility/$facilityId/patient/$patientId/encounter/$encounterId/questionnaire/$questionnaireId/responses/print
/facility/$facilityId/patient/$patientId/encounter/$encounterId/questionnaire_response/$questionnaireResponseId
/facility/$facilityId/patient/$patientId/encounter/$encounterId/questionnaire_response/$questionnaireResponseId/print
/facility/$facilityId/patient/$patientId/encounter/$encounterId/report/$reportId
/facility/$facilityId/patient/$patientId/encounter/$encounterId/report/template/$templateSlug
/facility/$facilityId/patient/$patientId/encounter/$encounterId/type/$productType/administrations/print
/facility/$facilityId/patient/$patientId/history/$tab
/facility/$facilityId/patient/$patientId/history/questionnaire/$questionnaireId/responses/print
/facility/$facilityId/patient/$patientId/history/questionnaire_response/$questionnaireResponseId/print
/facility/$facilityId/patient/$patientId/prescription/$prescriptionId/print
/facility/$facilityId/patient/$patientId/questionnaire
/facility/$facilityId/patient/$patientId/questionnaire/$questionnaireId
/facility/$facilityId/patient/$patientId/questionnaire/$questionnaireId/responses/print
/facility/$facilityId/patient/$patientId/questionnaire_response/$questionnaireResponseId/print
/facility/$facilityId/patient/$patientId/report/$reportId
/facility/$facilityId/patient/$patientId/report/template/$templateSlug
/facility/$facilityId/patient/$patientId/service_request/$serviceRequestId/diagnostic_reports/print
/facility/$facilityId/patient/$patientId/update
/facility/$facilityId/patient/$patientId/{-$tab}
/facility/$facilityId/patient/create
/facility/$facilityId/patients
/facility/$facilityId/patients/admission
/facility/$facilityId/patients/home
/facility/$facilityId/practitioner/$practitionerId/queues/$queueId
/facility/$facilityId/practitioner/$practitionerId/queues/$queueId/completed
/facility/$facilityId/practitioner/$practitionerId/queues/$queueId/ongoing
/facility/$facilityId/queue/$queueId/token/$tokenId
/facility/$facilityId/queues
/facility/$facilityId/referrals
/facility/$facilityId/resource
/facility/$facilityId/resource/$id
/facility/$facilityId/resource/$id/print
/facility/$facilityId/resource/$id/update
/facility/$facilityId/resource/new
/facility/$facilityId/service_requests/$serviceRequestId
/facility/$facilityId/services
/facility/$facilityId/services/$serviceId
/facility/$facilityId/services/$serviceId/$
/facility/$facilityId/services/$serviceId/appointments
/facility/$facilityId/services/$serviceId/appointments/$appointmentId
/facility/$facilityId/services/$serviceId/appointments/print
/facility/$facilityId/services/$serviceId/locations
/facility/$facilityId/services/$serviceId/queues
/facility/$facilityId/services/$serviceId/queues/$queueId
/facility/$facilityId/services/$serviceId/queues/$queueId/completed
/facility/$facilityId/services/$serviceId/queues/$queueId/ongoing
/facility/$facilityId/services/$serviceId/schedule
/facility/$facilityId/settings
/facility/$facilityId/settings/$
/facility/$facilityId/settings/activity_definitions
/facility/$facilityId/settings/activity_definitions/$activityDefinitionSlug
/facility/$facilityId/settings/activity_definitions/$activityDefinitionSlug/edit
/facility/$facilityId/settings/activity_definitions/categories/$categorySlug
/facility/$facilityId/settings/activity_definitions/categories/$categorySlug/new
/facility/$facilityId/settings/activity_definitions/new
/facility/$facilityId/settings/billing
/facility/$facilityId/settings/billing/$
/facility/$facilityId/settings/billing/discount_codes
/facility/$facilityId/settings/billing/discount_components
/facility/$facilityId/settings/billing/discount_configuration
/facility/$facilityId/settings/billing/informational_codes
/facility/$facilityId/settings/billing/settings
/facility/$facilityId/settings/billing/tax_codes
/facility/$facilityId/settings/billing/tax_components
/facility/$facilityId/settings/charge_item_definitions
/facility/$facilityId/settings/charge_item_definitions/$slug
/facility/$facilityId/settings/charge_item_definitions/$slug/edit
/facility/$facilityId/settings/charge_item_definitions/categories/$slug
/facility/$facilityId/settings/charge_item_definitions/categories/$slug/new
/facility/$facilityId/settings/departments
/facility/$facilityId/settings/departments/$id/$tab
/facility/$facilityId/settings/devices
/facility/$facilityId/settings/devices/$id
/facility/$facilityId/settings/devices/$id/edit
/facility/$facilityId/settings/devices/$id/questionnaire
/facility/$facilityId/settings/devices/$id/questionnaire/$questionnaireId
/facility/$facilityId/settings/devices/$id/responses
/facility/$facilityId/settings/devices/create
/facility/$facilityId/settings/general
/facility/$facilityId/settings/healthcare_services
/facility/$facilityId/settings/healthcare_services/$id
/facility/$facilityId/settings/healthcare_services/$id/edit
/facility/$facilityId/settings/healthcare_services/new
/facility/$facilityId/settings/immunization-policies
/facility/$facilityId/settings/immunization-policies/$id
/facility/$facilityId/settings/immunization-policies/new
/facility/$facilityId/settings/locations
/facility/$facilityId/settings/locations/$id
/facility/$facilityId/settings/observation_definitions
/facility/$facilityId/settings/observation_definitions/$observationSlug
/facility/$facilityId/settings/observation_definitions/$observationSlug/edit
/facility/$facilityId/settings/observation_definitions/new
/facility/$facilityId/settings/patient_identifier_config
/facility/$facilityId/settings/patient_identifier_config/$id
/facility/$facilityId/settings/patient_identifier_config/$id/edit
/facility/$facilityId/settings/patient_identifier_config/new
/facility/$facilityId/settings/print-templates
/facility/$facilityId/settings/product
/facility/$facilityId/settings/product/$id
/facility/$facilityId/settings/product/$id/edit
/facility/$facilityId/settings/product_knowledge
/facility/$facilityId/settings/product_knowledge/$slug
/facility/$facilityId/settings/product_knowledge/$slug/edit
/facility/$facilityId/settings/product_knowledge/categories/$categorySlug
/facility/$facilityId/settings/product_knowledge/categories/$categorySlug/new
/facility/$facilityId/settings/questionnaire
/facility/$facilityId/settings/questionnaire/$questionnaireId
/facility/$facilityId/settings/questionnaires
/facility/$facilityId/settings/questionnaires/$id
/facility/$facilityId/settings/questionnaires/$id/edit
/facility/$facilityId/settings/questionnaires/$id/versions/$revisionId
/facility/$facilityId/settings/questionnaires/new
/facility/$facilityId/settings/referrals
/facility/$facilityId/settings/responses
/facility/$facilityId/settings/specimen_definitions
/facility/$facilityId/settings/specimen_definitions/$specimenSlug
/facility/$facilityId/settings/specimen_definitions/$specimenSlug/edit
/facility/$facilityId/settings/specimen_definitions/create
/facility/$facilityId/settings/specimen_definitions/new
/facility/$facilityId/settings/tag_config
/facility/$facilityId/settings/tag_config/$tagId
/facility/$facilityId/settings/token_category
/facility/$facilityId/settings/valuesets
/facility/$facilityId/settings/valuesets/$id/edit
/facility/$facilityId/settings/valuesets/create
/facility/$facilityId/settings/workspaces
/facility/$facilityId/settings/workspaces/$id/edit
/facility/$facilityId/settings/workspaces/create
/facility/$facilityId/template
/facility/$facilityId/template/$
/facility/$facilityId/template/builder
/facility/$facilityId/template/builder/$slug
/facility/$facilityId/users
/facility/$facilityId/users/$username
/facility/$facilityId/users/$username/$tab
/facility/$id
/forgot-password
/icons
/invalid-reset
/licenses
/login
/nearby_facilities
/not-found
/organization
/organization/$id
/organization/$id/facilities
/organization/$id/patients
/organization/$id/referrals
/organization/$id/service_accounts
/organization/$id/settings/referrals
/organization/$id/users
/organization/$navOrganizationId/children/$id
/organization/$navOrganizationId/children/$id/facilities
/organization/$navOrganizationId/children/$id/patients
/organization/$navOrganizationId/children/$id/referrals
/organization/$navOrganizationId/children/$id/service_accounts
/organization/$navOrganizationId/children/$id/settings/referrals
/organization/$navOrganizationId/children/$id/users
/organization/$organizationId/patient/$patientId/diagnostic_reports/$diagnosticReportId
/organization/$organizationId/patient/$patientId/diagnostic_reports/$diagnosticReportIds/print
/organization/$organizationId/patient/$patientId/encounter/$encounterId/$tab
/organization/$organizationId/patient/$patientId/encounter/$encounterId/questionnaire/$questionnaireId/responses/print
/organization/$organizationId/patient/$patientId/encounter/$encounterId/questionnaire_response/$questionnaireResponseId/print
/organization/$organizationId/patient/$patientId/questionnaire/$questionnaireId/responses/print
/organization/$organizationId/patient/$patientId/questionnaire_response/$questionnaireResponseId/print
/organization/$organizationId/patient/$patientId/service_request/$serviceRequestId/diagnostic_reports/print
/organization/organizationId/patient/$patientId/encounter/$encounterId/consents/$consentId
/password_reset/$token
/patient/$id/{-$tab}
/patient/$patientId/history/$tab
/patient/$patientId/history/questionnaire/$questionnaireId/responses/print
/patient/$patientId/history/questionnaire_response/$questionnaireResponseId/print
/patient/$patientId/questionnaire
/patient/$patientId/questionnaire/$questionnaireId
/patient/$patientId/questionnaire/$questionnaireId/responses/print
/patient/$patientId/questionnaire_response/$questionnaireResponseId/print
/patient/home
/referrals/$referralId
/referrals/$referralId/respond
/responsibilities/$id
/responsibilities/$id/patients
/responsibilities/$id/referrals
/responsibilities/$id/settings/referrals
/responsibilities/$id/users
/session-expired
/user
/user/$tab
/users/$username
/users/$username/$tab
```

### Appendix C: OpenEMR (`openemr/openemr`) — Complete Extracted Catalog

#### C.1 All 152 Main Menu Routes (`interface/main/tabs/menu/menus/standard.json`)
```text
Calendar  ->  /interface/main/main_info.php
Finder  ->  /interface/main/finder/dynamic_finder.php
Flow  ->  /interface/patient_tracker/patient_tracker.php?skip_timeout_reset=1
Recalls  ->  /interface/main/messages/messages.php?go=Recalls
Messages  ->  /interface/main/messages/messages.php?form_active=1
Patient > New/Search  ->  /interface/new/new.php
Patient > New  ->  /interface/new/new.php
Patient > Dashboard{{patient file}}  ->  /interface/patient_file/summary/demographics.php
Patient > Visits > Calendar  ->  /interface/main/main_info.php
Patient > Visits > Create Visit  ->  /interface/forms/newpatient/new.php?autoloaded=1&calenc=
Patient > Visits > Current  ->  /interface/patient_file/encounter/encounter_top.php
Patient > Visits > Visit History  ->  /interface/patient_file/history/encounters.php
Patient > Records > Patient Record Request  ->  /interface/patient_file/transaction/record_request.php
Groups > Groups  ->  /interface/therapy_groups/index.php?method=listGroups
Groups > New  ->  /interface/therapy_groups/index.php?method=addGroup
Groups > Group Details  ->  /interface/therapy_groups/index.php?method=groupDetails&group_id=from_session
Groups > Visits > Create Visit  ->  /interface/forms/newGroupEncounter/new.php?autoloaded=1&calenc==
Groups > Visits > Current  ->  /interface/patient_file/encounter/encounter_top.php
Groups > Visits > Visit History  ->  /interface/patient_file/history/encounters.php
Fees > Fee Sheet  ->  /interface/patient_file/encounter/load_form.php?formname=fee_sheet
Fees > Charges  ->  /interface/patient_file/encounter/encounter_bottom.php
Fees > Payment  ->  /interface/patient_file/front_payment.php
Fees > Checkout  ->  /interface/patient_file/pos_checkout.php?framed=1
Fees > Billing Manager  ->  /interface/billing/billing_report.php
Fees > Batch Payments  ->  /interface/billing/new_payment.php
Fees > Posting Payments  ->  /interface/billing/sl_eob_search.php
Fees > ERA Worklist  ->  /interface/billing/era_worklist.php
Fees > Patient Statements  ->  /interface/billing/patient_statements.php
Fees > EDI History  ->  /interface/billing/edih_view.php
Fees > Claim File Tracker  ->  /interface/billing/billing_tracker.php
Modules > Manage Modules  ->  /interface/modules/zend_modules/public/Installer
Inventory > Management  ->  /interface/drugs/drug_inventory.php
Inventory > Destroyed  ->  /interface/reports/destroyed_drugs_report.php
Procedures > Providers  ->  /interface/orders/procedure_provider_list.php
Procedures > Configuration  ->  /interface/orders/types.php
Procedures > Load Compendium  ->  /interface/orders/load_compendium.php
Procedures > Pending Review  ->  /interface/orders/orders_results.php?review=1
Procedures > Patient Results  ->  /interface/orders/orders_results.php
Procedures > Lab Overview  ->  /interface/patient_file/summary/labdata.php
Procedures > Batch Results  ->  /interface/orders/orders_results.php?batch=1
Procedures > Electronic Reports  ->  /interface/orders/list_reports.php
Procedures > Lab Documents  ->  /interface/main/display_documents.php
Ensora eRx > e-Rx  ->  /interface/eRx.php
Ensora eRx > e-Rx Renewal  ->  /interface/eRx.php?page=status
Ensora eRx > e-Rx EPCS  ->  /interface/eRx.php?page=epcs-admin
Admin > Config  ->  /interface/super/edit_globals.php
Admin > Clinic > Facilities  ->  /interface/usergroup/facilities.php
Admin > Clinic > Calendar  ->  /interface/main/calendar/index.php?module=PostCalendar&type=admin&func=modifyconfig
Admin > Clinic > Import Holidays  ->  /interface/main/holidays/import_holidays.php
Admin > Patients > Patient Reminders  ->  /interface/patient_file/reminder/patient_reminders.php?mode=admin&patient_id=
Admin > Patients > Merge Patients  ->  /interface/patient_file/merge_patients.php
Admin > Patients > Manage Duplicates  ->  /interface/patient_file/manage_dup_patients.php
Admin > Practice > Practice Settings  ->  /controller.php?practice_settings&pharmacy&action=list
Admin > Practice > Rules  ->  /interface/super/rules/index.php?action=browse!list
Admin > Practice > Alerts  ->  /interface/super/rules/index.php?action=alerts!listactmgr
Admin > Coding > Codes  ->  /interface/patient_file/encounter/superbill_custom_full.php
Admin > Coding > Native Data Loads  ->  /interface/super/load_codes.php
Admin > Coding > External Data Loads  ->  /interface/code_systems/dataloads_ajax.php
Admin > Forms > Forms Administration  ->  /interface/forms_admin/forms_admin.php
Admin > Forms > Layouts  ->  /interface/super/edit_layout.php
Admin > Forms > Lists  ->  /interface/super/edit_list.php
Admin > Documents > Document Templates  ->  /interface/super/manage_document_templates.php
Admin > System > Files  ->  /interface/super/manage_site_files.php
Admin > System > Language  ->  /interface/language/language.php
Admin > System > Logs  ->  /interface/logview/logview.php
Admin > System > Audit Log Tamper  ->  /interface/reports/audit_log_tamper_report.php
Admin > System > Diagnostics  ->  /interface/main/calendar/index.php?module=PostCalendar&type=admin&func=testSystem
Admin > System > Email Send Test  ->  /interface/usergroup/email_send_test.php
Admin > System > API Clients  ->  /interface/smart/admin-client.php
Admin > Users  ->  /interface/usergroup/usergroup_admin.php
Admin > Address Book  ->  /interface/usergroup/addrbook_list.php
Admin > ACL  ->  /interface/usergroup/adminacl.php
Admin > Export  ->  /interface/main/ippf_export.php
Admin > Other > eRx Logs  ->  /interface/logview/erx_logview.php
Reports > Clients > List  ->  /interface/reports/patient_list.php
Reports > Clients > Rx  ->  /interface/reports/prescriptions_report.php
Reports > Clients > Patient List Creation  ->  /interface/reports/patient_list_creation.php
Reports > Clients > Message List  ->  /interface/reports/message_list.php
Reports > Clients > Clinical  ->  /interface/reports/clinical_reports.php
Reports > Clients > Referrals  ->  /interface/reports/referrals_report.php
Reports > Clients > Immunization Registry  ->  /interface/reports/immunization_report.php
Reports > Clinic > Report Results  ->  /interface/reports/report_results.php
Reports > Clinic > Standard Measures  ->  /interface/reports/cqm.php?type=standard
Reports > Clinic > Automated Measures (AMC)  ->  /interface/reports/cqm.php?type=amc
Reports > Clinic > 2026 Real World Testing Report  ->  /interface/reports/rwt_2026_report.php
Reports > Clinic > Alerts Log  ->  /interface/reports/cdr_log.php
Reports > Visits > Daily Report  ->  /interface/reports/daily_summary_report.php
Reports > Visits > Appointments  ->  /interface/reports/appointments_report.php
Reports > Visits > Patient Flow Board  ->  /interface/reports/patient_flow_board_report.php
Reports > Visits > Encounters  ->  /interface/reports/encounters_report.php
Reports > Visits > Appt-Enc  ->  /interface/reports/appt_encounter_report.php
Reports > Visits > Superbill  ->  /interface/reports/custom_report_range.php
Reports > Visits > Eligibility  ->  /interface/billing/edi_270.php
Reports > Visits > Eligibility Response  ->  /interface/billing/edi_271.php
Reports > Visits > Chart Activity  ->  /interface/reports/chart_location_activity.php
Reports > Visits > Charts Out  ->  /interface/reports/charts_checked_out.php
Reports > Visits > Services  ->  /interface/reports/services_by_category.php
Reports > Visits > Syndromic Surveillance  ->  /interface/reports/non_reported.php
Reports > Financial > Sales  ->  /interface/reports/sales_by_item.php
Reports > Financial > Cash Rec  ->  /interface/billing/sl_receipts_report.php
Reports > Financial > Front Rec  ->  /interface/reports/front_receipts_report.php
Reports > Financial > Pmt Method  ->  /interface/reports/receipts_by_method_report.php
Reports > Financial > Collections and Aging  ->  /interface/reports/collections_report.php
Reports > Financial > Pat Ledger  ->  /interface/reports/pat_ledger.php?form=0
Reports > Financial > Financial Summary by Service Code  ->  /interface/reports/svc_code_financial_report.php
Reports > Financial > Payment Processing  ->  /interface/reports/payment_processing_report.php
Reports > Financial > Prepay Balances  ->  /interface/reports/prepayment_balance_report.php
Reports > Inventory > List  ->  /interface/reports/inventory_list.php
Reports > Inventory > Activity  ->  /interface/reports/inventory_activity.php
Reports > Inventory > Transactions  ->  /interface/reports/inventory_transactions.php
Reports > Procedures > Pending Res  ->  /interface/orders/pending_orders.php
Reports > Procedures > Pending F/U  ->  /interface/orders/pending_followup.php
Reports > Procedures > Statistics  ->  /interface/orders/procedure_stats.php
Reports > Insurance > Distribution  ->  /interface/reports/insurance_allocation_report.php
Reports > Insurance > Indigents  ->  /interface/billing/indigent_patients_report.php
Reports > Insurance > Unique SP  ->  /interface/reports/unique_seen_patients_report.php
Reports > Statistics > IPPF Stats  ->  /interface/reports/ippf_statistics.php?t=i
Reports > Statistics > GCAC Stats  ->  /interface/reports/ippf_statistics.php?t=g
Reports > Statistics > MA Stats  ->  /interface/reports/ippf_statistics.php?t=m
Reports > Statistics > CYP  ->  /interface/reports/ippf_cyp_report.php
Reports > Statistics > Daily Record  ->  /interface/reports/ippf_daily.php
Reports > Blank Forms > Core > Demographics  ->  /interface/patient_file/summary/demographics_print.php
Reports > Blank Forms > Core > Superbill/Fee Sheet  ->  /interface/patient_file/printed_fee_sheet.php
Reports > Services > Background Services  ->  /interface/reports/background_services.php
Reports > Services > Direct Message Log  ->  /interface/reports/direct_message_log.php
Reports > Services > IP Tracker  ->  /interface/reports/ip_tracker.php
Reports > Services > Portal Lockout Tracker  ->  /interface/reports/portal_lockout_tracker.php
Miscellaneous > Portal Dashboard  ->  /portal/patient/provider
Miscellaneous > Patient App Submissions  ->  /interface/main/patient_app_submissions.php
Miscellaneous > Dicom Viewer  ->  /library/dicom_frame.php
Miscellaneous > Patient Education  ->  /interface/reports/patient_edu_web_lookup.php
Miscellaneous > Authorizations  ->  /interface/main/authorizations/authorizations.php
Miscellaneous > Fax/Scan  ->  /interface/fax/faxq.php
Miscellaneous > Chart Tracker  ->  /custom/chart_tracker.php
Miscellaneous > Office Notes  ->  /interface/main/onotes/office_comments.php
Miscellaneous > Batch Communication Tool  ->  /interface/batchcom/batchcom.php
Miscellaneous > Configure Tracks  ->  /interface/forms/track_anything/create.php
Miscellaneous > New Documents  ->  /controller.php?document&list&patient_id=00
Miscellaneous > Blank Forms > Demographics  ->  /interface/patient_file/summary/demographics_print.php
Miscellaneous > Blank Forms > Superbill/Fee Sheet  ->  /interface/patient_file/printed_fee_sheet.php
Miscellaneous > Blank Forms > Referral  ->  /interface/patient_file/transaction/print_referral.php
Popups > Issues  ->  /interface/patient_file/problem_encounter.php
Popups > Export  ->  /custom/export_xml.php
Popups > Import  ->  /custom/import_xml.php
Popups > Appointments  ->  /interface/reports/appointments_report.php?patient=
Popups > Superbill  ->  /interface/patient_file/printed_fee_sheet.php?fill=1
Popups > Payment  ->  /interface/patient_file/front_payment.php
Popups > Checkout  ->  /interface/patient_file/pos_checkout.php
Popups > Letter  ->  /interface/patient_file/letter.php
Popups > Chart Label  ->  /interface/patient_file/label.php
Popups > Barcode Label  ->  /interface/patient_file/barcode_label.php
Popups > Address Label  ->  /interface/patient_file/addr_label.php
```

#### C.2 All 35 Built-In Clinical Forms (`interface/forms/`)
```text
CAMOS, LBF, aftercare_plan, ankleinjury, bronchitis, care_plan, clinic_note, clinical_instructions, clinical_notes, dictation, eye_mag, fee_sheet, functional_cognitive_status, gad7, group_attendance, misc_billing_options, newGroupEncounter, newpatient, note, observation, painmap, phq9, physical_exam, prior_auth, procedure_order, questionnaire_assessments, requisition, reviewofs, ros, sdoh, soap, track_anything, transfer_summary, treatment_plan, vitals
```

#### C.3 All Zend & Custom Modules
```text
Zend Modules: Acl, Application, Carecoordination, Ccr, Documents, Immunization, Installer, PatientFilter, Patientvalidation, PrescriptionTemplates, Syndromicsurveillance
Custom Modules: oe-module-comlink-telehealth, oe-module-dashboard-context, oe-module-dorn, oe-module-ehi-exporter, oe-module-faxsms, oe-module-prior-authorizations, oe-module-weno
```

#### C.4 All 136 FHIR R4 Routes & 100 REST Routes (`apis/routes/`)
```text
--- FHIR R4 ROUTES ---
DELETE /fhir/$bulkdata-status
GET /fhir/$bulkdata-status
GET /fhir/$export
GET /fhir/.well-known/smart-configuration
GET /fhir/AllergyIntolerance
GET /fhir/AllergyIntolerance/:uuid
GET /fhir/Appointment
GET /fhir/Appointment/:uuid
GET /fhir/Binary/:id
GET /fhir/CarePlan
GET /fhir/CarePlan/:uuid
GET /fhir/CareTeam
GET /fhir/CareTeam/:uuid
GET /fhir/Condition
GET /fhir/Condition/:uuid
GET /fhir/Coverage
GET /fhir/Coverage/:uuid
GET /fhir/Device
GET /fhir/Device/:uuid
GET /fhir/DiagnosticReport
GET /fhir/DiagnosticReport/:uuid
GET /fhir/DocumentReference
GET /fhir/DocumentReference/:uuid
GET /fhir/Encounter
GET /fhir/Encounter/:uuid
GET /fhir/Goal
GET /fhir/Goal/:uuid
GET /fhir/Group
GET /fhir/Group/:id/$export
GET /fhir/Group/:uuid
GET /fhir/Immunization
GET /fhir/Immunization/:uuid
GET /fhir/Location
GET /fhir/Location/:uuid
GET /fhir/Media
GET /fhir/Media/:uuid
GET /fhir/Medication
GET /fhir/Medication/:uuid
GET /fhir/MedicationDispense
GET /fhir/MedicationDispense/:uuid
GET /fhir/MedicationRequest
GET /fhir/MedicationRequest/:uuid
GET /fhir/Observation
GET /fhir/Observation/:uuid
GET /fhir/OperationDefinition
GET /fhir/OperationDefinition/:operation
GET /fhir/Organization
GET /fhir/Organization/:uuid
GET /fhir/Patient
GET /fhir/Patient/$export
GET /fhir/Patient/:uuid
GET /fhir/Person
GET /fhir/Person/:uuid
GET /fhir/Practitioner
GET /fhir/Practitioner/:uuid
GET /fhir/PractitionerRole
GET /fhir/PractitionerRole/:uuid
GET /fhir/Procedure
GET /fhir/Procedure/:uuid
GET /fhir/Provenance
GET /fhir/Provenance/:uuid
GET /fhir/Questionnaire
GET /fhir/Questionnaire/:uuid
GET /fhir/QuestionnaireResponse
GET /fhir/QuestionnaireResponse/:uuid
GET /fhir/RelatedPerson
GET /fhir/RelatedPerson/:uuid
GET /fhir/ServiceRequest
GET /fhir/ServiceRequest/:uuid
GET /fhir/Specimen
GET /fhir/Specimen/:uuid
GET /fhir/Task
GET /fhir/Task/:uuid
GET /fhir/ValueSet
GET /fhir/ValueSet/:uuid
GET /fhir/metadata
POST /fhir/AllergyIntolerance
POST /fhir/Appointment
POST /fhir/CarePlan
POST /fhir/CareTeam
POST /fhir/Condition
POST /fhir/Coverage
POST /fhir/Device
POST /fhir/DiagnosticReport
POST /fhir/DocumentReference
POST /fhir/DocumentReference/$docref
POST /fhir/Encounter
POST /fhir/Goal
POST /fhir/Group
POST /fhir/Immunization
POST /fhir/Location
POST /fhir/Medication
POST /fhir/MedicationDispense
POST /fhir/MedicationRequest
POST /fhir/Observation
POST /fhir/Organization
POST /fhir/Patient
POST /fhir/Person
POST /fhir/Practitioner
POST /fhir/PractitionerRole
POST /fhir/Procedure
POST /fhir/Provenance
POST /fhir/Questionnaire
POST /fhir/QuestionnaireResponse
POST /fhir/RelatedPerson
POST /fhir/ServiceRequest
POST /fhir/Task
PUT /fhir/AllergyIntolerance/:uuid
PUT /fhir/CarePlan/:uuid
PUT /fhir/CareTeam/:uuid
PUT /fhir/Condition/:uuid
PUT /fhir/Coverage/:uuid
PUT /fhir/Device/:uuid
PUT /fhir/DiagnosticReport/:uuid
PUT /fhir/DocumentReference/:uuid
PUT /fhir/Encounter/:uuid
PUT /fhir/Goal/:uuid
PUT /fhir/Group/:uuid
PUT /fhir/Immunization/:uuid
PUT /fhir/Location/:uuid
PUT /fhir/Medication/:uuid
PUT /fhir/MedicationDispense/:uuid
PUT /fhir/MedicationRequest/:uuid
PUT /fhir/Observation/:uuid
PUT /fhir/Organization/:uuid
PUT /fhir/Patient/:uuid
PUT /fhir/Person/:uuid
PUT /fhir/Practitioner/:uuid
PUT /fhir/PractitionerRole/:uuid
PUT /fhir/Procedure/:uuid
PUT /fhir/Provenance/:uuid
PUT /fhir/Questionnaire/:uuid
PUT /fhir/QuestionnaireResponse/:uuid
PUT /fhir/RelatedPerson/:uuid
PUT /fhir/ServiceRequest/:uuid
PUT /fhir/Task/:uuid

--- REST API ROUTES ---
DELETE /api/patient/:pid/appointment/:eid
DELETE /api/patient/:pid/dental_issue/:did
DELETE /api/patient/:pid/medication/:mid
DELETE /api/patient/:pid/message/:mid
DELETE /api/patient/:pid/surgery/:sid
DELETE /api/patient/:puuid/allergy/:auuid
DELETE /api/patient/:puuid/medical_problem/:muuid
DELETE /api/prescription/:uuid
GET /api/allergy
GET /api/allergy/:auuid
GET /api/appointment
GET /api/appointment/:eid
GET /api/background_service
GET /api/background_service/:name
GET /api/drug
GET /api/drug/:uuid
GET /api/facility
GET /api/facility/:fuuid
GET /api/immunization
GET /api/immunization/:uuid
GET /api/insurance_company
GET /api/insurance_company/:iid
GET /api/insurance_type
GET /api/list/:list_name
GET /api/medical_problem
GET /api/medical_problem/:muuid
GET /api/patient
GET /api/patient/:pid/appointment
GET /api/patient/:pid/appointment/:eid
GET /api/patient/:pid/dental_issue
GET /api/patient/:pid/dental_issue/:did
GET /api/patient/:pid/document
GET /api/patient/:pid/document/:did
GET /api/patient/:pid/encounter/:eid/soap_note
GET /api/patient/:pid/encounter/:eid/soap_note/:sid
GET /api/patient/:pid/encounter/:eid/vital
GET /api/patient/:pid/encounter/:eid/vital/:vid
GET /api/patient/:pid/medication
GET /api/patient/:pid/medication/:mid
GET /api/patient/:pid/surgery
GET /api/patient/:pid/surgery/:sid
GET /api/patient/:pid/transaction
GET /api/patient/:puuid
GET /api/patient/:puuid/allergy
GET /api/patient/:puuid/allergy/:auuid
GET /api/patient/:puuid/employer
GET /api/patient/:puuid/encounter
GET /api/patient/:puuid/encounter/:euuid
GET /api/patient/:puuid/insurance
GET /api/patient/:puuid/insurance/$swap-insurance
GET /api/patient/:puuid/insurance/:insuranceUuid/$reopen-charges
GET /api/patient/:puuid/insurance/:uuid
GET /api/patient/:puuid/medical_problem
GET /api/patient/:puuid/medical_problem/:muuid
GET /api/practitioner
GET /api/practitioner/:pruuid
GET /api/prescription
GET /api/prescription/:uuid
GET /api/procedure
GET /api/procedure/:uuid
GET /api/product
GET /api/user
GET /api/user/:uuid
GET /api/version
POST /api/background_service/$run
POST /api/background_service/:name/$run
POST /api/facility
POST /api/insurance_company
POST /api/patient
POST /api/patient/:pid/appointment
POST /api/patient/:pid/dental_issue
POST /api/patient/:pid/document
POST /api/patient/:pid/encounter/:eid/soap_note
POST /api/patient/:pid/encounter/:eid/vital
POST /api/patient/:pid/medication
POST /api/patient/:pid/message
POST /api/patient/:pid/surgery
POST /api/patient/:pid/transaction
POST /api/patient/:puuid/allergy
POST /api/patient/:puuid/encounter
POST /api/patient/:puuid/insurance
POST /api/patient/:puuid/insurance/:insuranceUuid/$reopen-charges
POST /api/patient/:puuid/medical_problem
POST /api/practitioner
POST /api/prescription
PUT /api/facility/:fuuid
PUT /api/insurance_company/:iid
PUT /api/patient/:pid/dental_issue/:did
PUT /api/patient/:pid/encounter/:eid/soap_note/:sid
PUT /api/patient/:pid/encounter/:eid/vital/:vid
PUT /api/patient/:pid/medication/:mid
PUT /api/patient/:pid/message/:mid
PUT /api/patient/:pid/surgery/:sid
PUT /api/patient/:puuid
PUT /api/patient/:puuid/allergy/:auuid
PUT /api/patient/:puuid/encounter/:euuid
PUT /api/patient/:puuid/insurance/:insuranceUuid
PUT /api/patient/:puuid/medical_problem/:muuid
PUT /api/practitioner/:pruuid
PUT /api/transaction/:tid

--- PORTAL API ROUTES ---
GET /portal/patient
GET /portal/patient/appointment
GET /portal/patient/appointment/:auuid
GET /portal/patient/encounter
GET /portal/patient/encounter/:euuid
```

### Appendix D: OpenMRS O3 (`openmrs-esm-patient-chart` & `openmrs-esm-patient-management`) — Complete Extracted Catalog
```text
=== openmrs-esm-patient-chart (23 packages) ===

[esm-form-engine-app] (2 extensions)
    ext: react-form-engine-widget -> form-widget-slot
    ext: rfe-form-collapse-toggle -> workspace-header-patient-chart-slot

[esm-form-entry-app] (1 extensions)
    ext: form-widget -> form-widget-slot

[esm-generic-patient-widgets-app] (3 extensions)
    ext: obs-by-encounter-widget -> None
    ext: obs-table-horizontal-widget-small -> None
    ext: obs-table-horizontal-widget -> None

[esm-patient-allergies-app] (4 extensions)
  Workspaces: ['patient-allergy-form-workspace ()']
    ext: allergy-tile -> patient-details-header-slot
    ext: allergies-list -> allergy-list-pills-slot
    ext: allergies-details-widget -> patient-chart-allergies-dashboard-slot
    ext: allergies-summary-dashboard -> patient-chart-dashboard-slot

[esm-patient-attachments-app] (3 extensions)
    ext: attachments-overview-widget -> patient-chart-attachments-dashboard-slot
    ext: attachments-results-summary-dashboard -> patient-chart-dashboard-slot
    ext: capture-photo-widget -> capture-patient-photo-slot

[esm-patient-banner-app] (5 extensions)
    ext: person-attribute-tag -> None
    ext: visit-tag -> patient-banner-tags-slot
    ext: past-visit-tag -> patient-banner-tags-slot
    ext: deceased-patient-tag -> patient-banner-tags-slot
    ext: patient-banner -> patient-header-slot

[esm-patient-chart-app] (22 extensions)
  Pages: ['^patient/.+/chart']
  Workspaces: ['mark-patient-deceased-workspace-form ()', 'start-visit-workspace-form ()', 'patient-chart-appointments-form-workspace ()']
    ext: charts-summary-dashboard -> patient-chart-dashboard-slot
    ext: encounter-list -> None
    ext: start-visit-button -> patient-actions-slot
    ext: clinical-views-summary -> None
    ext: stop-visit-button -> patient-actions-slot
    ext: mark-alive-button -> patient-actions-slot
    ext: stop-visit-button-patient-search -> patient-search-actions-slot
    ext: delete-visit-button -> patient-actions-slot
    ext: delete-visit-button -> patient-search-actions-slot
    ext: mark-patient-deceased-button -> patient-actions-slot
    ext: encounters-summary-dashboard -> patient-chart-dashboard-slot
    ext: past-visits-detail-overview -> patient-chart-encounters-dashboard-slot
    ext: patient-details-tile -> visit-form-header-slot
    ext: start-visit-button-patient-search -> start-visit-button-slot
    ext: visit-attribute-tags -> patient-banner-tags-slot
    ext: current-visit-summary -> None
    ext: visit-summary -> None
    ext: edit-visit-action-button -> visit-detail-overview-actions
    ext: delete-visit-action-button -> visit-detail-overview-actions
    ext: active-visit-action-button -> active-visit-actions
    ext: visit-context-header -> visit-context-header-slot
    ext: retrospective-date-time-picker -> restrospective-date-time-picker-slot

[esm-patient-conditions-app] (5 extensions)
  Workspaces: ['conditions-form-workspace ()']
    ext: conditions-overview-widget -> patient-chart-summary-dashboard-slot
    ext: conditions-details-widget -> patient-chart-conditions-dashboard-slot
    ext: conditions-summary-dashboard -> patient-chart-dashboard-slot
    ext: conditions-widget -> None
    ext: condition-delete-confirmation-dialog -> None

[esm-patient-flags-app] (2 extensions)
  Workspaces: ['patient-flags-workspace ()']
    ext: patient-flags-risk-count -> patient-info-slot
    ext: patient-flags-list -> patient-chart-summary-dashboard-slot

[esm-patient-forms-app] (0 extensions)
  Workspaces: ['patient-form-entry-workspace ()', 'clinical-forms-workspace ()']

[esm-patient-growth-chart-app] (2 extensions)
    ext: growth-chart-dashboard-link -> patient-chart-dashboard-slot
    ext: growth-chart-main -> patient-chart-growth-dashboard-slot

[esm-patient-immunizations-app] (4 extensions)
  Workspaces: ['immunization-form-workspace ()']
    ext: immunization-overview-widget -> None
    ext: immunization-detailed-history-card -> patient-chart-immunizations-dashboard-slot
    ext: immunization-details-widget -> patient-chart-immunizations-dashboard-slot
    ext: immunization-summary-dashboard -> patient-chart-dashboard-slot

[esm-patient-label-printing-app] (2 extensions)
    ext: print-identifier-sticker-button -> patient-actions-slot
    ext: print-visit-summary-button -> visit-detail-overview-actions

[esm-patient-lists-app] (0 extensions)
  Workspaces: ['patient-lists ()', 'patient-list-details ()']

[esm-patient-medications-app] (8 extensions)
  Workspaces: ['add-drug-order ()']
    ext: medications-details-widget -> patient-chart-medications-dashboard-slot
    ext: active-medications-widget -> patient-chart-summary-dashboard-slot
    ext: future-medications-widget -> patient-chart-summary-dashboard-slot
    ext: past-medications-widget -> patient-chart-summary-dashboard-slot
    ext: medications-summary-dashboard -> patient-chart-dashboard-slot
    ext: drug-order-panel -> order-basket-slot
    ext: drug-order-form -> None
    ext: drug-search-combobox -> None

[esm-patient-notes-app] (2 extensions)
  Workspaces: ['visit-notes-form-workspace ()']
    ext: notes-overview-widget -> None
    ext: sticky-notes-button -> patient-info-slot

[esm-patient-orders-app] (9 extensions)
  Workspaces: ['order-basket ()', 'test-results-form-workspace ()', 'orderable-concept-workspace ()']
    ext: order-price-details -> order-item-additional-info-slot
    ext: order-stock-details -> order-item-additional-info-slot
    ext: lab-result -> completed-lab-order-results-slot
    ext: print-lab-results-action-button -> print-lab-results-action-button-slot
    ext: patient-orders-summary-dashboard -> patient-chart-dashboard-slot
    ext: patient-orders-dashboard -> patient-chart-orders-dashboard-slot
    ext: drug-favorites-list -> drug-search-slot
    ext: drug-pin-button -> drug-search-result-actions-slot
    ext: drug-order-pin-action -> drug-order-form-actions-slot

[esm-patient-procedures-app] (2 extensions)
  Workspaces: ['procedures-form-workspace ()']
    ext: procedures-details-widget -> patient-chart-procedures-dashboard-slot
    ext: procedures-summary-dashboard -> patient-chart-dashboard-slot

[esm-patient-programs-app] (3 extensions)
  Workspaces: ['programs-form-workspace ()']
    ext: programs-overview-widget -> None
    ext: programs-details-widget -> patient-chart-programs-dashboard-slot
    ext: programs-summary-dashboard -> patient-chart-dashboard-slot

[esm-patient-task-list-app] (0 extensions)
  Workspaces: ['task-list ()']

[esm-patient-tests-app] (4 extensions)
  Workspaces: ['add-lab-order ()']
    ext: test-results-summary-dashboard -> patient-chart-dashboard-slot
    ext: test-results-filtered-overview -> test-results-filtered-overview-slot
    ext: results-viewer -> ['patient-chart-results-viewer-slot', 'patient-chart-test-results-dashboard-slot']
    ext: lab-order-panel -> ['order-basket-slot', 'result-order-basket-slot']

[esm-patient-vitals-app] (7 extensions)
  Workspaces: ['patient-vitals-biometrics-form-workspace ()']
    ext: vitals-overview-widget -> patient-chart-summary-dashboard-slot
    ext: vitals-details-widget -> patient-chart-vitals-biometrics-dashboard-slot
    ext: patient-vitals-info -> patient-info-slot
    ext: biometrics-overview-widget -> patient-chart-summary-dashboard-slot
    ext: biometrics-details-widget -> patient-chart-vitals-biometrics-dashboard-slot
    ext: results-summary-dashboard -> patient-chart-dashboard-slot
    ext: weight-tile -> visit-form-header-slot
=== openmrs-esm-patient-management (9 packages) ===

[esm-active-visits-app] (4 extensions)
    ext: active-visits-widget -> homepage-widgets-slot
    ext: visit-summary-widget -> visit-summary-slot
    ext: active-visits-tile -> home-metrics-tiles-slot
    ext: total-visits-tile -> home-metrics-tiles-slot

[esm-appointments-app] (14 extensions)
  Workspaces: ['appointments-form-workspace ()', 'appointments-patient-search-workspace ()', 'appointments-start-visit-workspace ()']
    ext: home-appointments -> homepage-widgets-slot
    ext: clinical-appointments-dashboard-link -> homepage-dashboard-slot
    ext: clinical-appointments-dashboard -> clinical-appointments-dashboard-slot
    ext: appointments-dashboard -> appointments-dashboard-slot
    ext: appointments-calendar-dashboard-link -> calendar-dashboard-slot
    ext: todays-appointments-dashboard -> todays-appointment-slot
    ext: early-appointments-panel -> None
    ext: patient-appointments-summary-dashboard -> patient-chart-dashboard-slot
    ext: appointments-details-widget -> patient-chart-appointments-dashboard-slot
    ext: patient-upcoming-appointment-widget -> visit-form-top-slot
    ext: home-appointments-tile -> home-metrics-tiles-slot
    ext: metrics-card-scheduled-appointments -> appointments-metrics-slot
    ext: metrics-card-highest-volume-service -> appointments-metrics-slot
    ext: metrics-card-providers-booked -> appointments-metrics-slot

[esm-bed-management-app] (5 extensions)
  Pages: ['bed-management']
  Workspaces: ['bed-form-workspace ()']
    ext: bed-management-admin-card-link -> system-admin-page-card-link-slot
    ext: bed-administration-left-panel-link -> bed-management-left-panel-slot
    ext: bed-type-left-panel-link -> bed-management-left-panel-slot
    ext: bed-tag-left-panel-link -> bed-management-left-panel-slot
    ext: bed-management-home-dashboard-link -> bed-management-left-panel-slot

[esm-home-app] (1 extensions)
  Pages: ['home']
    ext: home-nav-menu -> home-sidebar-slot

[esm-patient-list-management-app] (4 extensions)
  Workspaces: ['patient-list-form-workspace ()', 'patient-list-form-chart-workspace ()', 'patient-list-search-workspace ()', 'patient-list-start-visit-workspace ()']
    ext: patient-lists-dashboard-link -> homepage-dashboard-slot
    ext: patient-lists-dashboard -> patient-lists-dashboard-slot
    ext: list-details-table -> None
    ext: add-patient-to-patient-list-button -> patient-actions-slot

[esm-patient-registration-app] (4 extensions)
  Pages: ['patient-registration', 'patient\\/([a-zA-Z0-9\\-]+)\\/edit']
    ext: add-patient-action -> top-nav-actions-slot
    ext: patient-photo-widget -> patient-photo-slot
    ext: edit-patient-details-button -> patient-actions-slot
    ext: edit-patient-details-button -> patient-search-actions-slot

[esm-patient-search-app] (3 extensions)
  Pages: ['search']
    ext: patient-search-icon -> top-nav-actions-slot
    ext: patient-search-bar -> patient-search-bar-slot
    ext: patient-search-start-visit-button -> start-visit-button-slot2

[esm-service-queues-app] (13 extensions)
  Workspaces: ['create-queue-entry-workspace ()', 'queue-patient-search-workspace ()', 'queue-patient-search-start-visit-workspace ()', 'service-queues-service-form ()', 'service-queues-room-workspace ()', 'service-queues-patient-vitals-workspace ()', 'service-queues-visit-notes-workspace ()', 'service-queues-patient-form-entry-workspace ()']
    ext: outpatient-side-nav-ext -> outpatient-sidebar-slot
    ext: service-queues-dashboard-link -> homepage-dashboard-slot
    ext: queue-table-by-status-menu-dashboard-link -> None
    ext: service-queues-dashboard -> service-queues-dashboard-slot
    ext: queue-table-by-status-view -> queue-table-by-status-view-slot
    ext: previous-visit-summary-widget -> previous-visit-summary-slot
    ext: visit-form-queue-fields -> visit-form-bottom-slot
    ext: queue-patient-info-queue-entry-status -> patient-banner-tags-slot
    ext: transition-overflow-menu-item -> transition-overflow-menu-item-slot
    ext: metrics-card-average-wait-time -> service-queues-metrics-slot
    ext: metrics-card-waiting-patients -> service-queues-metrics-slot
    ext: queue-screen-link -> app-menu-slot
    ext: queue-screen -> queue-screen-slot

[esm-ward-app] (8 extensions)
  Workspaces: ['admission-requests-workspace ()', 'transfer-elsewhere-workspace ()', 'cancel-admission-request-workspace ()', 'admit-patient-form-workspace ()', 'ward-app-patient-search-workspace ()', 'ward-app-start-visit-workspace ()', 'create-admission-encounter-workspace ()', 'ward-patient-workspace ()', 'ward-patient-vitals-workspace ()', 'ward-patient-notes-workspace ()', 'ward-patient-transfer-swap-workspace ()', 'patient-discharge-workspace ()', 'ward-patient-clinical-forms-workspace ()', 'ward-patient-form-entry-workspace ()', 'ward-patient-cancel-admission-request-workspace ()', 'ward-patient-order-basket-workspace ()', 'ward-patient-order-basket-add-drug-order-workspace ()', 'ward-patient-order-basket-add-lab-order-workspace ()', 'ward-patient-order-basket-add-general-order-workspace ()', 'ward-patient-order-basket-add-allergy-workspace ()']
    ext: ward-dashboard-link -> homepage-dashboard-slot
    ext: ward-dashboard -> ward-dashboard-slot
    ext: ward-view -> ward-view-slot
    ext: ward-patient-action-button -> action-menu-ward-patient-items-slot
    ext: colored-obs-tags-card-row -> ward-patient-card-slot
    ext: default-ward -> default-ward
    ext: maternal-ward -> maternal-ward
    ext: ward-patient-workspace-banner -> ward-workspace-patient-banner-slot
```

### Appendix E: Bahmni (`Bahmni/openmrs-module-bahmniapps`) — Complete Extracted Catalog
```text
=== admin (10 HTML views) ===
  admin/index.html
  admin/views/adminDashboard.html
  admin/views/auditLog.html
  admin/views/csvexport.html
  admin/views/csvupload.html
  admin/views/fhirExport.html
  admin/views/header.html
  admin/views/orderSet.html
  admin/views/orderSetDashboard.html
  admin/views/orderTemplate.html
=== adt (10 HTML views) ===
  adt/index.html
  adt/views/bedManagement.html
  adt/views/dashboard.html
  adt/views/headerAdt.html
  adt/views/home.html
  adt/views/visitChangeConfirmation.html
  adt/views/ward.html
  adt/views/wardLayout.html
  adt/views/wardList.html
  adt/views/wards.html
=== bedmanagement (19 HTML views) ===
  bedmanagement/index.html
  bedmanagement/views/admitConfirmation.html
  bedmanagement/views/adt.html
  bedmanagement/views/backLinks.html
  bedmanagement/views/bedManagement.html
  bedmanagement/views/dashboard.html
  bedmanagement/views/dischargeConfirmation.html
  bedmanagement/views/editAdtObservations.html
  bedmanagement/views/editTags.html
  bedmanagement/views/header.html
  bedmanagement/views/home.html
  bedmanagement/views/patientDetails.html
  bedmanagement/views/room.html
  bedmanagement/views/roomGrid.html
  bedmanagement/views/roomList.html
  bedmanagement/views/transferConfirmation.html
  bedmanagement/views/visitChangeConfirmation.html
  bedmanagement/views/ward.html
  bedmanagement/views/wardListPrint.html
=== clinical (85 HTML views) ===
  clinical/common/views/consultationContext.html
  clinical/common/views/formPrint.html
  clinical/common/views/mobileHeader.html
  clinical/common/views/patientInfoPrint.html
  clinical/common/views/prescriptionPrint.html
  clinical/common/views/providerInfo.html
  clinical/common/views/treatmentPrintForPatient.html
  clinical/common/views/treatmentSectionPrint.html
  clinical/common/views/treatmentTablePrint.html
  clinical/common/views/visit.html
  clinical/common/views/visitHeader.html
  clinical/common/views/visitIpd.html
  clinical/common/views/visitPagination.html
  clinical/common/views/visitSummary.html
  clinical/common/views/visitTabPrint.html
  clinical/consultation/views/bacteriology.html
  clinical/consultation/views/cdssAlertRow.html
  clinical/consultation/views/cdssPopover.html
  clinical/consultation/views/conceptSet.html
  clinical/consultation/views/conditionRow.html
  clinical/consultation/views/conditions.html
  clinical/consultation/views/consultation.html
  clinical/consultation/views/defaultDataPopUp.html
  clinical/consultation/views/diagnosis.html
  clinical/consultation/views/diagnosisAlertRow.html
  clinical/consultation/views/diagnosisRow.html
  clinical/consultation/views/disposition.html
  clinical/consultation/views/investigations.html
  clinical/consultation/views/investigationsSelector.html
  clinical/consultation/views/labResults.html
  clinical/consultation/views/newDrugOrders.html
  clinical/consultation/views/newOrderGroup.html
  clinical/consultation/views/orderNotes.html
  clinical/consultation/views/orderSelector.html
  clinical/consultation/views/orderTemplateViews/ordersTemplate.html
  clinical/consultation/views/orderTemplateViews/ordersUncategorizedTemplate.html
  clinical/consultation/views/orders.html
  clinical/consultation/views/treatment.html
  clinical/consultation/views/treatmentDrugs.html
  clinical/consultation/views/treatmentSections/addTreatment.html
  clinical/consultation/views/treatmentSections/conflictingDrugOrderModal.html
  clinical/consultation/views/treatmentSections/conflictingOrderSet.html
  clinical/consultation/views/treatmentSections/customDrugOrderHistory.html
  clinical/consultation/views/treatmentSections/drugOrderHistory.html
  clinical/consultation/views/treatmentSections/orderSetDrugs.html
  clinical/consultation/views/treatmentSections/orderSetMembers.html
  clinical/consultation/views/treatmentSections/refillDrugOrderSetModal.html
  clinical/dashboard/views/clinicalDashboardContent.html
  clinical/dashboard/views/clinicalDashboardHeader.html
  clinical/dashboard/views/dashboard.html
  clinical/dashboard/views/dashboardPrint.html
  clinical/dashboard/views/dashboardSections/allDiseaseTemplate.html
  clinical/dashboard/views/dashboardSections/allVisits.html
  clinical/dashboard/views/dashboardSections/diseaseTemplate.html
  clinical/dashboard/views/dashboardSections/editObservationForm.html
  clinical/dashboard/views/dashboardSections/flowSheet.html
  clinical/dashboard/views/dashboardSections/flowSheetDetails.html
  clinical/dashboard/views/dashboardSections/imageDisplay.html
  clinical/dashboard/views/dashboardSections/labOrders.html
  clinical/dashboard/views/dashboardSections/labSummary.html
  clinical/dashboard/views/dashboardSections/navigationLinksControl.html
  clinical/dashboard/views/dashboardSections/ordersControl.html
  clinical/dashboard/views/dashboardSections/programs.html
  clinical/dashboard/views/dashboardSections/radiology.html
  clinical/dashboard/views/dashboardSections/treatment.html
  clinical/dashboard/views/dashboardSections/treatmentSummary.html
  clinical/dashboard/views/dashboardSections/visits.html
  clinical/dashboard/views/discardDraftConfirmation.html
  clinical/dashboard/views/diseaseTemplate.html
  clinical/dashboard/views/recentPatients.html
  clinical/displaycontrols/allvisits/views/visitsTable.html
  clinical/displaycontrols/graph/views/observationGraph.html
  clinical/displaycontrols/investigationresults/views/investigationChart.html
  clinical/displaycontrols/investigationresults/views/investigationResults.html
  clinical/displaycontrols/investigationresults/views/investigationTable.html
  clinical/displaycontrols/investigationresults/views/investigationTableRow.html
  clinical/displaycontrols/observationData/views/observationData.html
  clinical/displaycontrols/patientContext/views/patientContext.html
  clinical/displaycontrols/treatmentData/views/treatmentChart.html
  clinical/displaycontrols/treatmentData/views/treatmentData.html
  clinical/displaycontrols/treatmentData/views/treatmentTable.html
  clinical/displaycontrols/treatmentData/views/treatmentTableRow.html
  clinical/index.html
  clinical/patientcontrolpanel/views/controlPanel.html
  clinical/printTest.html
=== common (88 HTML views) ===
  common/attributeTypes/views/attributeInformation.html
  common/auth/views/discardDraftsWarning.html
  common/auth/views/logoutDraftsWarning.html
  common/concept-set/views/buttonSelect.html
  common/concept-set/views/conceptSet.html
  common/concept-set/views/conceptSetGroup.html
  common/concept-set/views/conceptSetGroupSection.html
  common/concept-set/views/latestObs.html
  common/concept-set/views/observation.html
  common/concept-set/views/observationDataTypes/addMore.html
  common/concept-set/views/observationDataTypes/autocompleteFreeTextType.html
  common/concept-set/views/observationDataTypes/buttonSelectType.html
  common/concept-set/views/observationDataTypes/conciseTextType.html
  common/concept-set/views/observationDataTypes/html5DataType.html
  common/concept-set/views/observationDataTypes/removeClone.html
  common/concept-set/views/observationDataTypes/showComment.html
  common/concept-set/views/observationDataTypes/textType.html
  common/concept-set/views/templates/dataField.html
  common/displaycontrols/admissiondetails/views/admissionDetails.html
  common/displaycontrols/bacteriologyresults/views/bacteriologyResultsControl.html
  common/displaycontrols/bacteriologyresults/views/editBacteriologySample.html
  common/displaycontrols/chronicTreatmentChart/views/allChronicTreatmentChart.html
  common/displaycontrols/chronicTreatmentChart/views/chronicTreatmentChart.html
  common/displaycontrols/conditionsList/views/conditionsList.html
  common/displaycontrols/dashboard/views/dashboard.html
  common/displaycontrols/dashboard/views/dashboardSection.html
  common/displaycontrols/dashboard/views/sections/admissionDetails.html
  common/displaycontrols/dashboard/views/sections/bacteriologyResultsControl.html
  common/displaycontrols/dashboard/views/sections/chronicTreatmentChart.html
  common/displaycontrols/dashboard/views/sections/conditionsList.html
  common/displaycontrols/dashboard/views/sections/custom.html
  common/displaycontrols/dashboard/views/sections/diagnosis.html
  common/displaycontrols/dashboard/views/sections/diagnosisSummary.html
  common/displaycontrols/dashboard/views/sections/disposition.html
  common/displaycontrols/dashboard/views/sections/drugOrderDetails.html
  common/displaycontrols/dashboard/views/sections/forms.html
  common/displaycontrols/dashboard/views/sections/formsV2.html
  common/displaycontrols/dashboard/views/sections/nextUISection.html
  common/displaycontrols/dashboard/views/sections/obsToObsFlowSheet.html
  common/displaycontrols/dashboard/views/sections/observationGraph.html
  common/displaycontrols/dashboard/views/sections/observationSection.html
  common/displaycontrols/dashboard/views/sections/pacsOrders.html
  common/displaycontrols/dashboard/views/sections/patientInformation.html
  common/displaycontrols/dashboard/views/sections/patientObservationsChart.html
  common/displaycontrols/diagnosis/views/diagnosisDisplayControl.html
  common/displaycontrols/disposition/views/disposition.html
  common/displaycontrols/documents/views/bmDocuments.html
  common/displaycontrols/drugOrderDetails/views/drugOrderDetails.html
  common/displaycontrols/drugOrdersSection/views/drugOrdersSection.html
  common/displaycontrols/forms/views/allForms.html
  common/displaycontrols/forms/views/formsTable.html
  common/displaycontrols/forms/views/showObservationFormData.html
  common/displaycontrols/navigationlinks/views/navigationLinks.html
  common/displaycontrols/observation/views/allObservationDetails.html
  common/displaycontrols/observation/views/observationDisplayControl.html
  common/displaycontrols/orders/views/allOrdersDetails.html
  common/displaycontrols/orders/views/ordersControl.html
  common/displaycontrols/pacsOrders/views/pacsOrders.html
  common/displaycontrols/patientprofile/views/patientProfile.html
  common/displaycontrols/pivottable/views/pivotTable.html
  common/displaycontrols/prescription/views/prescription.html
  common/displaycontrols/programs/views/programs.html
  common/displaycontrols/tabularview/views/allObsToObsFlowSheet.html
  common/displaycontrols/tabularview/views/obsToObsFlowSheet.html
  common/gallery/views/gallery.html
  common/obs/views/editObservation.html
  common/obs/views/showObservation.html
  common/obs/views/showVideo.html
  common/patient-search/views/patientsList.html
  common/patient/header/views/header.html
  common/patient/header/views/patientSummary.html
  common/photo-capture/views/photo.html
  common/route-errorhandler/views/error.html
  common/ui-helper/error.html
  common/ui-helper/header.html
  common/ui-helper/messages.html
  common/ui-helper/views/appUpdatePopup.html
  common/ui-helper/views/bmBackLinks.html
  common/ui-helper/views/confirmBox.html
  common/ui-helper/views/saveConfirmation.html
  common/uicontrols/concept-dropdown/views/conceptDropdown.html
  common/uicontrols/programmanagement/views/allProgramDetails.html
  common/uicontrols/programmanagement/views/deleteProgram.html
  common/uicontrols/programmanagement/views/pastProgramRow.html
  common/uicontrols/programmanagement/views/programAttributes.html
  common/uicontrols/programmanagement/views/programEnrollment.html
  common/uicontrols/programmanagement/views/programRow.html
  common/uicontrols/programmanagement/views/timeline.html
=== document-upload (3 HTML views) ===
  document-upload/index.html
  document-upload/views/documentUpload.html
  document-upload/views/patientHeader.html
=== home (7 HTML views) ===
  home/credits.html
  home/index.html
  home/views/changePassword.html
  home/views/dashboard.html
  home/views/errorLog.html
  home/views/login.html
  home/views/loginLocation.html
=== orders (4 HTML views) ===
  orders/index.html
  orders/views/additionalHeader.html
  orders/views/header.html
  orders/views/orderFulfillment.html
=== ot (20 HTML views) ===
  ot/index.html
  ot/views/addActualTimeDialog.html
  ot/views/backLinks.html
  ot/views/calendarSurgicalAppointment.html
  ot/views/calendarSurgicalBlock.html
  ot/views/cancelAppointment.html
  ot/views/cancelSurgicalBlock.html
  ot/views/header.html
  ot/views/home.html
  ot/views/listView.html
  ot/views/moveAppointment.html
  ot/views/multiSelectAutocomplete.html
  ot/views/notesModal.html
  ot/views/otCalendar.html
  ot/views/otWeeklyCalendar.html
  ot/views/surgicalAppointment.html
  ot/views/surgicalAppointmentDialog.html
  ot/views/surgicalBlock.html
  ot/views/surgicalBlockDialog.html
  ot/views/surgicalBlockMultipleDaysDialog.html
=== registration (20 HTML views) ===
  registration/index.html
  registration/views/addressFields.html
  registration/views/age.html
  registration/views/customIdentifierConfirmation.html
  registration/views/dob.html
  registration/views/editpatient.html
  registration/views/header.html
  registration/views/layout.html
  registration/views/newpatient.html
  registration/views/nolayoutfound.html
  registration/views/notimplemented.html
  registration/views/patientAction.html
  registration/views/patientDeathInformation.html
  registration/views/patientIdentifier.html
  registration/views/patientRelationships.html
  registration/views/patientcommon.html
  registration/views/printOptions.html
  registration/views/search.html
  registration/views/topDownAddressFields.html
  registration/views/visit.html
=== reports (5 HTML views) ===
  reports/index.html
  reports/views/dashboardHeader.html
  reports/views/errorMessagePopup.html
  reports/views/myReports.html
  reports/views/reports.html
```

### Appendix F: Open Hospital (`informatici/openhospital-ui` & `informatici/openhospital-core`) — Complete Extracted Catalog

#### F.1 All 16 Typed React Form Schemas & Exact Input Fields (`openhospital-ui/src/components/`)
```text
accessories/admission/consts.ts:
  fields: ward, transUnit, fhu, admDate, admType, diseaseIn, note, disDate, disType, bedDays, diseaseOut1, diseaseOut2, diseaseOut3, cliDiaryCharge, imageryCharge
accessories/currentAdmission/currentAdmissionForm/consts.ts:
  fields: ward, transUnit, fhu, admDate, admType, diseaseIn, note
accessories/discharge/consts.ts:
  fields: disDate, disType, bedDays, diseaseOut1, diseaseOut2, diseaseOut3, note
accessories/laboratory/consts.ts:
  fields: exam, patientCode, labDate, note, result, material, exam, patientId, material
accessories/patientBooking/consts.ts:
  fields: category, service, bookingDate
accessories/patientExams/consts.ts:
  fields: exam, labDate, note, result, status, material
accessories/patientExtraData/consts.ts:
  fields: allergies, anamnesis
accessories/patientOPD/consts.ts:
  fields: date, disease, ward, disease2, disease3, note, newPatient, referralFrom, referralTo, prescription
accessories/patientOperation/consts.ts:
  fields: transUnit, opDate, opResult, operation, remarks
accessories/patientPicker/consts.ts:
  fields: id, address, firstName, secondName, birthDate
accessories/patientTherapy/consts.ts:
  fields: medicalId, qty, nbDays, nbWeeks, nbMonths, freqInDay, freqInPeriod, startDate, endDate, note
accessories/patientTriage/consts.ts:
  fields: pex_date, pex_height, pex_weight, pex_temp, pex_sat, pex_ap_min, pex_ap_max, pex_rr, pex_diuresis, pex_hr, pex_hgt, pex_diuresis_desc, pex_bowel_desc, pex_auscultation, pex_note
accessories/patientVisit/consts.ts:
  fields: date, ward, service, duration
activities/billingActivity/consts.ts:
  fields: patientCode, fromDate, toDate, status, month, year, patientCode, fromDate, toDate
activities/newPatientActivity/consts.ts:
  fields: firstName, secondName, birthDate, age, agetype, sex, address, city, telephone, note, motherName, mother, fatherName, father, bloodType, hasInsurance, parentTogether, taxCode, blobPhoto
activities/searchPatientActivity/consts.ts:
  fields: id, firstName, secondName, birthDate, address
```

#### F.2 All 47 Core Java Domain Managers & Operations (`openhospital-core/src/main/java/org/isf/`)
```text
accounting (11): deleteBill, getBill, getBills, getDistinctItems, getItems, getPayments, getPendingBills, getPendingBillsAffiliate, getUsers, newBill, updateBill
admission (17): deletePatientPhoto, getAdmission, getAdmissionType, getAdmissions, getAdmissionsByAdmissionDate, getAdmissionsPageable, getAdmittedPatients, getCurrentAdmission, getDischargeType, getDischargesPageable, getNextYProg, getUsedWardBed, loadAdmittedPatients, newAdmission, newAdmissionReturnKey, setDeleted, updateAdmission
admtype (5): deleteAdmissionType, getAdmissionType, isCodePresent, newAdmissionType, updateAdmissionType
agetype (4): getAgeType, getTypeByAge, getTypeByCode, updateAgeType
anamnesis (2): getByPatientId, saveOrUpdate
dicom (9): accept, compare, deleteSeries, exist, getSeriesDetail, loadDetails, loadPatientFiles, saveFile, setDir
dicomtype (5): deleteDicomType, getDicomType, isCodePresent, newDicomType, updateDicomType
disctype (5): deleteDischargeType, getDischargeType, isCodePresent, newDischargeType, updateDischargeType
disease (14): deleteDisease, descriptionControl, getDisease, getDiseaseAll, getDiseaseByCode, getDiseaseIpdIn, getDiseaseIpdOut, getDiseaseOpd, getIpdInDiseaseByCode, getIpdOutDiseaseByCode, getOPDDiseaseByCode, isCodePresent, newDisease, updateDisease
distype (5): deleteDiseaseType, getDiseaseType, isCodePresent, newDiseaseType, updateDiseaseType
dlvrrestype (5): deleteDeliveryResultType, getDeliveryResultType, isCodePresent, newDeliveryResultType, updateDeliveryResultType
dlvrtype (5): deleteDeliveryType, getDeliveryType, isCodePresent, newDeliveryType, updateDeliveryType
exa (14): create, deleteExam, deleteExamRow, findByCode, getExamRow, getExamRowByExamCode, getExamType, getExams, getExamsByTypeDescription, isKeyPresent, newExam, newExamRow, update, updateExam
examination (19): getAuscultationKey, getAuscultationList, getAuscultationTranslated, getBMIdescription, getBowelDescriptionKey, getBowelDescriptionList, getBowelDescriptionTranslated, getByID, getByPatID, getDefaultPatientExamination, getDiuresisDescriptionKey, getDiuresisDescriptionList, getDiuresisDescriptionTranslated, getFromLastPatientExamination, getLastByPatID, getLastNByPatID, getLastNByPatIDPageable, remove, saveOrUpdate
exatype (6): deleteExamType, findByCode, getExamType, isCodePresent, newExamType, updateExamType
hospital (3): getHospital, getHospitalCurrencyCod, updateHospital
lab (14): deleteLaboratory, getLabRowByLabId, getLaboratory, getLaboratoryForPrint, getLaboratoryPageable, getLaboratoryRowList, getMaterialKey, getMaterialList, getMaterialTranslated, newExamRequest, newLaboratory, newLaboratory2, updateExamRequest, updateLaboratory
malnutrition (5): deleteMalnutrition, getLastMalnutrition, getMalnutrition, newMalnutrition, updateMalnutrition
medicalinventory (28): actualizeMedicalInventoryRow, actualizeMedicalWardInventoryRow, confirmMedicalInventoryRow, confirmMedicalWardInventoryRow, deleteInventory, deleteMedicalInventoryRow, deleteMedicalInventoryRows, getInventoryById, getInventoryByReference, getInventoryCount, getKeyByStatus, getMedicalInventory, getMedicalInventoryByParams, getMedicalInventoryByParamsPageable, getMedicalInventoryByStatusAndInventoryType, getMedicalInventoryByStatusAndWard, getMedicalInventoryRowById, getMedicalInventoryRowByInventoryId, getMedicalInventoryRowByMedicalCodeAndLotCode, getStatusByKey, getStatusList, newMedicalInventory, newMedicalInventoryRow, referenceExists, updateMedicalInventory, updateMedicalInventoryRow, validateMedicalInventoryRow, validateMedicalWardInventoryRow
medicals (11): deleteMedical, getMedical, getMedicalByMedicalCode, getMedicals, getMedicalsPageable, getMedicalsSortedByCode, getMedicalsSortedByName, newMedical, updateMedical, validateMedical, validateMedicalForUpdate
medicalstock (16): alertCriticalQuantity, deleteLastMovement, deleteLot, getLastMovement, getLastMovementDate, getLot, getLotByMedical, getMedicalsFromLot, getMovements, getMovementsByReference, lotExists, newMultipleChargingMovements, newMultipleDischargingMovements, refNoExists, storeLot, updateLot
medicalstockward (18): compare, convertMovementForPrint, convertMovementWardForPrint, convertWardDrugs, deleteLastMovementWard, deleteMedicalWard, getCurrentQuantityInWard, getLastMovementWard, getMedicalWardByWardMedicalAndLot, getMedicalsWard, getMedicalsWardTotalQuantity, getMovementToPatient, getMovementWard, getMovementWardByWardMedicalAndLotAfterOrSameDate, getWardMovementsToWard, newMovementWard, updateMedicalWard, updateMovementWard
medstockmovtype (9): deleteMedicalDsrStockMovementType, getCategoryKey, getCategoryList, getCategoryTranslated, getMedicalDsrStockMovementType, getMovementType, isCodePresent, newMedicalDsrStockMovementType, updateMedicalDsrStockMovementType
medtype (6): deleteMedicalType, getAllActiveMedicalType, getMedicalType, isCodePresent, newMedicalType, updateMedicalType
menu (39): deleteGroup, deleteUser, deleteUserSetting, findByIdIn, findUserGroupByCode, getCurrentUser, getGroupMenu, getMenu, getPasswordLeaseDays, getPasswordMinLength, getPasswordStrengthRegex, getUser, getUserByName, getUserGroup, getUserSettingById, getUserSettingByUserName, getUserSettingByUserNameConfigName, getUsrInfo, increaseFailedAttempts, isGroupNamePresent, isPasswordExpired, isPasswordStrong, isPasswordValid, isSameAsCurrentPassword, isStrongPasswordEnabled, isUserNamePresent, lockUser, newUser, newUserGroup, newUserSetting, resetFailedAttempts, setGroupMenu, setLastLogin, unlockUser, unlockWhenTimeExpired, updatePassword, updateUser, updateUserGroup, updateUserSetting
opd (12): deleteOpd, getLastOpd, getOpd, getOpdById, getOpdByProgYear, getOpdList, getOpdPageable, getProgYear, isExistOpdNum, newOpd, updateOpd, validateOpd
operation (21): deleteOperation, deleteOperationRow, descriptionControl, getOperation, getOperationAdm, getOperationByCode, getOperationByTypeDescription, getOperationOpd, getOperationPageable, getOperationRowByAdmission, getOperationRowByOpd, getOperationRowByPatientCode, getResultDescriptionKey, getResultDescriptionList, getResultDescriptionTranslated, getResultsList, isCodePresent, newOperation, newOperationRow, updateOperation, updateOperationRow
opetype (5): deleteOperationType, getOperationType, isCodePresent, newOperationType, updateOperationType
patadminissue (6): getCodesOfPatientsWithOpenIssues, getIssues, getOpenIssues, openIssue, resolveIssue, saveIssues
patconsensus (3): existsByPatientCode, getPatientConsensusByUserId, updatePatientConsensus
patient (20): deletePatient, getCities, getMaritalKey, getMaritalList, getMaritalTranslated, getNextPatientCode, getPatient, getPatientAll, getPatientByCodes, getPatientById, getPatients, getPatientsByOneOfFieldsLike, getPatientsPageable, getProfessionKey, getProfessionList, getProfessionTranslated, isNamePresent, mergePatient, retrievePatientProfilePhoto, savePatient
patvac (5): deletePatientVaccine, getPatientVaccine, getProgYear, newPatientVaccine, updatePatientVaccine
permissions (14): create, delete, deleteUserGroupPermissions, exists, findById, findByIdIn, findUserGroupPermissions, retrieveAllPermissions, retrievePermissionById, retrievePermissionByName, retrievePermissionsByGroupCode, retrievePermissionsByUsername, save, update
pregtreattype (5): deletePregnantTreatmentType, getPregnantTreatmentType, isCodePresent, newPregnantTreatmentType, updatePregnantTreatmentType
priceslist (8): convertPrice, copyList, deleteList, getLists, getPrices, newList, updateList, updatePrices
pricesothers (4): deleteOther, getOthers, newOther, updateOther
serviceprinting (1): print
sessionaudit (3): getSessionAudit, newSessionAudit, updateSessionAudit
sms (3): delete, getAll, saveOrUpdate
stat (32): GenericReportPharmaceuticalAMCPdf, compileDefaultFilename, getDiseasesListPdf, getExamsListPdf, getGenericReportAdmissionPdf, getGenericReportBillGroupedPdf, getGenericReportBillGroupedTxt, getGenericReportBillPdf, getGenericReportBillTxt, getGenericReportBillZPL, getGenericReportDischargePdf, getGenericReportFromDateToDateExcel, getGenericReportFromDateToDatePdf, getGenericReportMYExcel, getGenericReportMYPdf, getGenericReportOpdPdf, getGenericReportPatientExaminationPdf, getGenericReportPatientPdf, getGenericReportPatientVersion2Pdf, getGenericReportPharmaceuticalAMCExcel, getGenericReportPharmaceuticalOrderPdf, getGenericReportPharmaceuticalStockCardExcel, getGenericReportPharmaceuticalStockCardPdf, getGenericReportPharmaceuticalStockExcel, getGenericReportPharmaceuticalStockPdf, getGenericReportPharmaceuticalStockWardPdf, getGenericReportUserInDatePdf, getGenericReportUserInDateTxt, getGenericReportWardVisitPdf, getInventoryReportPdf, getOperationsListPdf, getReportsList
supplier (6): delete, getAll, getByID, getHashMap, getList, saveOrUpdate
telemetry (7): disable, enable, retrieveOrBuildNewTelemetry, retrieveSettings, save, updateStatusFail, updateStatusSuccess
therapy (8): createTherapy, deleteAllTherapies, getMedicalsOutOfStock, getTherapies, getTherapyRow, getTherapyRows, newTherapies, newTherapy
vaccine (6): deleteVaccine, findVaccine, getVaccine, isCodePresent, newVaccine, updateVaccine
vactype (6): deleteVaccineType, findVaccineType, getVaccineType, isCodePresent, newVaccineType, updateVaccineType
visits (10): deleteAllVisits, deleteVisit, findVisit, getVisits, getVisitsOPD, getVisitsWard, newVisit, newVisits, updateVisit, validateVisit
ward (13): deleteWard, findWard, getCurrentOccupation, getIpdWards, getOpdWards, getWardMap, getWards, getWardsNoMaternity, isCodePresent, maternityControl, newWard, opdControl, updateWard
```
