# Code-Level Forensic Audit: 5 Open-Source HMIS Codebases vs. Wumi Health OS

**Date:** 2026-12-07  
**Method:** Shallow-cloned (`git clone --depth 1`) and programmatically inspected the live source code of all 5 open-source HMIS/EHR platforms (8 repositories total) and compared every module, route, page, encounter tab, workspace, form, button/action, input field, database entity, and API endpoint directly against **Wumi Health OS** (`wumi-platform` + `wumi-health`).

---

## 1. Ground-Truth Codebase Footprint (Extracted Directly from Source)

| System | Cloned Repos | Frontend Architecture | Backend / DB Architecture | Verified Code Surface |
|---|---|---|---|---|
| **Wumi Health OS** (Baseline) | `wumi-platform` + `wumi-health` | Next.js 16 (App Router) + Flutter (iOS/Android) | Supabase PostgreSQL (RLS) + Next.js API | **115** web pages, **15** web APIs, **43** Flutter feature modules (**83** screens), **232** SQL tables, **800** SQL RPCs, **269** migrations |
| **1. CARE HMIS (OHC)** | `ohcnetwork/care_fe` + `ohcnetwork/care` | React + Vite + TanStack Router + Tailwind + shadcn | Django + DRF + PostgreSQL (FHIR R5 native) | **776** FE routes, **454** page files, **68** form files, **37** Questionnaire components, **57** nav links, **51** FHIR R5 resources, **48** EMR models, **78** DRF viewsets |
| **2. OpenEMR** | `openemr/openemr` | PHP + Twig + Bootstrap + jQuery/Knockout + Tabs | PHP + MariaDB/MySQL + Laminas + Slim API | **152** main menu routes, **35** built-in clinical forms, **11** Zend + **7** Custom modules, **100** REST routes, **136** FHIR R4 routes (**39** resources), **297** SQL tables |
| **3. OpenMRS O3** | `openmrs-esm-patient-chart` + `openmrs-esm-patient-management` | Single-SPA Microfrontends (React + Carbon Design System) | OpenMRS Java Core + REST + FHIR2 | **32** ESM microfrontend packages (**23** patient-chart + **9** patient-management), **140+** extension slots, **40+** slide-out clinical workspaces |
| **4. Bahmni** | `Bahmni/openmrs-module-bahmniapps` | AngularJS 1.x Multi-App SPA (+ Odoo ERP, OpenELIS, DCM4CHEE) | OpenMRS + AtomFeed sync to Odoo/OpenELIS/PACS | **15** clinical app modules, **271** HTML views, **135** UI-Router states (including dedicated **20-view OT** & **19-view Bed Management** apps) |
| **5. Open Hospital (ISF)** | `informatici/openhospital-ui` + `informatici/openhospital-core` | React + TypeScript + Material UI + Formik | Java Spring Boot + Hibernate/JPA + MySQL | **47** Java core domain managers, **88** JPA entity models, **16** typed React form schemas, **32** built-in PDF statistical reports |

---

## 2. Deep Code-Level Breakdown of Each Open-Source HMIS

### 2.1 CARE HMIS (`ohcnetwork/care_fe` & `ohcnetwork/care`)
CARE is the closest architectural peer to Wumi (modern React + Tailwind + shadcn + FHIR R5) and has the cleanest hospital operations & encounter UX of all 5.

* **Navigation & Multi-Level Hierarchy (`src/components/ui/sidebar/`):**
  * **Admin Nav:** `actions`, `apps`, `immunization-policies`, `organizations` (`govt`, `product_supplier`, `role`), `patient_identifier_config`, `questionnaires`, `rbac` (`permissions`, `roles`), `tag_config`, `valuesets`, `workspaces`.
  * **Facility Nav:** `overview`, `patients`, `appointments`, `queues`, `encounters/patients`, `encounters/locations`, `billing` (`account`, `invoices`, `payments`), `referrals`, `resource` (inter-facility transfer/ambulance requests), `services`, `users`, `settings/general`.
  * **Location-Scoped Nav (`location-nav.tsx` — Ward / Pharmacy / Lab / Store):** `overview`, `beds`, `appointments`, `queues`, `schedule`, `service_requests`, `medication_requests`, `medication_dispense`, `medication_return`, `inventory/summary`, `inventory/external/orders/outgoing`, `inventory/external/deliveries/incoming`, `inventory/internal/dispatch`, `inventory/internal/receive`, `responses`.
* **Encounter Workspace Tabs (`src/pages/Encounters/tabs/`):**
  * `overview`, `observations`, `plots` (vitals/lab trend charts), `medicines` (requests + MAR + dispense), `service-requests` (lab/imaging/procedure orders), `diagnostic-reports`, `immunizations`, `detected-issues` (CDS/drug-allergy/duplicate-therapy alerts), `devices` (ventilators, monitors, pumps linked to patient), `hospitalisation` (admission source, diet, re-admission, discharge disposition), `locations` (bed transfer history), `manage-care-team`, `department-and-team`, `consents`, `files`, `notes`, `referrals`, `account` (live encounter charge items & running bill), `responses` (filled questionnaires), `discharge-summary`, `auditlogs`, `encounter-tags`, `FavoriteFormsQuickActions`, `FormSubmissionDrafts`.
* **No-Code FHIR Questionnaire Engine (`src/components/Questionnaire/`):**
  * 37 components including structured question types that auto-write to real FHIR resources: `AllergyQuestion`, `AppointmentQuestion`, `ChargeItemQuestion`, `DeathQuestion`, `DiagnosisQuestion`, `EncounterQuestion`, `FileQuestion`, `MedicationRequestQuestion`, `MedicationStatementQuestion`, `ProcedureQuestion`, `ServiceRequestQuestion`, `SymptomQuestion`, `BodySiteSelect`, `ActivityDefinitionTreeSelect`, `SelectOrCreateValueset`, `AddToTemplateDialog`, `ManageResponseTemplatesSheet`.
* **Report / Print Template Builder (`/_app/facility/$facilityId/template/builder/$slug`):**
  * Custom HTML/print templates for **billing accounts**, **encounters (discharge summaries)**, **patients**, and **diagnostic reports** (`settings/print-templates`).
* **FHIR R5 Backend (`care/emr/resources/` — 51 resources, 78 viewsets):**
  * `account`, `activity_definition`, `allergy_intolerance`, `charge_item`, `charge_item_definition`, `condition`, `consent`, `detected_issue`, `device`, `diagnostic_report`, `dispense_order`, `delivery_order`, `encounter`, `healthcare_service`, `immunisation`, `inventory_item`, `invoice`, `location`, `medication_administration`, `medication_dispense`, `medication_request`, `medication_statement`, `observation`, `observation_definition`, `patient_identifier`, `payment_reconciliation`, `procedure`, `product`, `product_knowledge`, `questionnaire`, `questionnaire_response`, `questionnaire_response_template`, `referral`, `resource_request`, `schedule`, `service_request`, `specimen`, `specimen_definition`, `supply_delivery`, `supply_request`, `tag_config`, `token`, `token_category`, `token_queue`, `token_sub_queue`, `valueset`.

---

### 2.2 OpenEMR (`openemr/openemr`)
OpenEMR is the deepest **outpatient clinic, RCM billing, compliance, and specialty form** codebase of all 5 (297 SQL tables, 152 menu routes, 35 built-in clinical forms).

* **Core Menu Pathways (`interface/main/tabs/menu/menus/standard.json` — 152 items):**
  * **Clinical & Scheduling:** `Calendar`, `Finder` (dynamic patient search), `Flow` (Patient Flow Board with room/status timers), `Recalls` (automated follow-up recall queue), `Messages`, `Groups` (**Therapy Groups** — group sessions, group attendance, group encounters), `Patient Record Request` (HIPAA release of information).
  * **Revenue Cycle & Billing (`Fees` — 11 dedicated pages):** `Fee Sheet` (CPT/ICD-10/HCPCS coding), `Charges`, `Front Payment`, `POS Checkout`, `Billing Manager` (X12 837P/837I claim batching), `Batch Payments`, `Posting Payments` (EOB), `ERA Worklist` (X12 835 auto-posting), `Patient Statements`, `EDI History`, `Claim File Tracker`.
  * **Orders & Labs (`Procedures` — 9 pages):** `Providers` (external lab connections), `Configuration`, `Load Compendium` (HL7/LOINC catalog import), `Pending Review` (doctor sign-off queue), `Patient Results`, `Lab Overview`, `Batch Results`, `Electronic Reports`, `Lab Documents`.
  * **eRx & Pharmacy:** `Ensora eRx` / `Weno` (`e-Rx`, `e-Rx Renewal`, `e-Rx EPCS` controlled substances), `Inventory > Management`, `Inventory > Destroyed` (controlled/expired drug destruction log).
  * **Admin & Configuration (27 pages):** `Config` (globals), `Import Holidays`, `Patient Reminders`, `Merge Patients`, `Manage Duplicates`, `CDS Rules`, `CDS Alerts`, `Codes` (superbill), `Native/External Data Loads` (ICD-10, SNOMED, RxNorm, LOINC), `Forms Administration`, **Layout-Based Forms (`edit_layout.php`)**, **Lists Editor (`edit_list.php`)**, `Document Templates`, `Language` (30+ langs + RTL), `Audit Log Tamper` (cryptographic tamper check), `Diagnostics`, `Email Send Test`, `API Clients` (OAuth2/SMART on FHIR), `Address Book` (external specialists/pharmacies/labs), `ACL`.
  * **Reports (45+ built-in reports):** `Patient List Creation` (cohort builder), `Immunization Registry`, `Standard Measures` / `Automated Measures (AMC)` / `2026 Real World Testing`, `Alerts Log`, `Patient Flow Board Report`, `Appt-Enc` (unbilled visits), `Eligibility` & `Eligibility Response` (X12 270/271), `Chart Activity` / `Charts Out` (physical chart tracking), `Syndromic Surveillance`, `Sales`, `Cash Rec`, `Front Rec`, `Payment Method`, `Collections and Aging` (30/60/90/120+ A/R), `Patient Ledger`, `Financial Summary by Service Code`, `Prepay Balances`, `Insurance Distribution`, `Indigents`, `Pending Orders` / `Pending Follow-up`, `IP Tracker`, `Portal Lockout Tracker`.
  * **Miscellaneous & Print Popups:** **Built-in DICOM Viewer (`library/dicom_frame.php`)**, `Patient Education Lookup`, `Authorizations` (supervisor co-sign queue), `Fax/Scan Queue`, `Chart Tracker`, `Office Notes`, `Batch Communication Tool` (bulk SMS/email campaigns), `Configure Tracks` (`track_anything` custom numeric tracker), `Letter Generator`, `Chart Label`, `Barcode Label`, `Address Label`, `Blank Printable Forms` (Demographics, Superbill, Referral).
* **35 Built-In Clinical Forms (`interface/forms/`):**
  * `soap`, `vitals`, `ros` + `reviewofs` (Review of Systems), `physical_exam`, `eye_mag` (**full Ophthalmology exam** — visual acuity, IOP, slit lamp, fundus, refraction), `painmap` (interactive body pain diagram), `phq9` (depression), `gad7` (anxiety), `sdoh` (Social Determinants of Health), `functional_cognitive_status`, `aftercare_plan`, `care_plan`, `treatment_plan`, `transfer_summary`, `prior_auth` (insurance prior authorization form), `clinical_instructions`, `dictation`, `CAMOS` (Computer Aided Medical Ordering System), `LBF` (Layout-Based Form engine), `questionnaire_assessments`, `track_anything`, `group_attendance`, `newGroupEncounter`, `ankleinjury`, `bronchitis`, `misc_billing_options`, `requisition`.
* **Custom Modules (`interface/modules/custom_modules/`):**
  * `oe-module-comlink-telehealth` (embedded WebRTC video visits), `oe-module-prior-authorizations`, `oe-module-faxsms`, `oe-module-ehi-exporter` (bulk EHI export), `oe-module-dorn` (lab order routing), `oe-module-weno` (eRx), `oe-module-dashboard-context`.
* **FHIR R4 API (`apis/routes/` — 136 routes, 39 resource types):**
  * Includes `$export` & `$bulkdata-status` (SMART Bulk FHIR), `Coverage`, `CarePlan`, `CareTeam`, `Goal`, `Group`, `Provenance`, `Task`, `Device`, `Media`, `DocumentReference`, `Specimen`, `ServiceRequest`, `DiagnosticReport`, `Questionnaire`/`QuestionnaireResponse`.

---

### 2.3 OpenMRS O3 (`openmrs-esm-patient-chart` & `openmrs-esm-patient-management`)
OpenMRS O3 is the gold standard for **clinician chart UX** (non-blocking slide-out **Workspaces** so a doctor never loses context while entering orders, notes, or vitals).

* **23 Patient Chart Microfrontends:**
  * `esm-patient-banner-app` (sticky patient header with photo, IDs, allergies, flags, active visit badge)
  * `esm-patient-vitals-app` (vitals + biometrics + BMI + trends)
  * `esm-patient-growth-chart-app` (**Pediatric WHO growth charts** — weight-for-age, height-for-age, head circumference)
  * `esm-patient-orders-app` (**Unified Order Basket** slide-out drawer — add drug orders, lab orders, and general orders into one basket and **Sign & Close** in a single atomic click)
  * `esm-patient-medications-app`, `esm-patient-tests-app`, `esm-patient-procedures-app`
  * `esm-patient-conditions-app`, `esm-patient-allergies-app`, `esm-patient-immunizations-app`, `esm-patient-notes-app`, `esm-patient-attachments-app`
  * `esm-patient-programs-app` (**Vertical Disease Programs** — TB, HIV, Diabetes, Hypertension, Maternal enrollment, state transitions, completion/outcome)
  * `esm-patient-flags-app` (**Clinical Risk Flags** — high-risk badges pinned to banner, e.g., Fall Risk, MRSA, VIP, Allergy Alert)
  * `esm-patient-task-list-app` (**Patient-level Clinical Task List** — nursing/doctor to-dos attached to a patient chart)
  * `esm-patient-label-printing-app` (**Wristband & specimen barcode label printing**)
  * `esm-patient-lists-app` (custom patient cohorts/registries)
  * `esm-form-engine-app` + `esm-form-entry-app` + `esm-patient-forms-app` (JSON schema-driven React Form Engine with skip logic & calculated fields)
  * `esm-patient-chart-app` (includes `mark-patient-deceased-workspace-form` — structured death recording with cause of death & date)
* **9 Patient Management Microfrontends:**
  * `esm-ward-app` (**20 dedicated ward workspaces!** Including `admission-requests-workspace`, `transfer-elsewhere-workspace`, `cancel-admission-request-workspace`, `admit-patient-form-workspace`, `ward-patient-transfer-swap-workspace` (**bed swap**!), `patient-discharge-workspace`, `ward-patient-order-basket-*`)
  * `esm-bed-management-app` (bed types, bed statuses, tags)
  * `esm-service-queues-app` (13 extensions, 8 workspaces — multi-room service queues with priority, status, room assignment, inline vitals/notes from queue)
  * `esm-appointments-app` (14 extensions — checked-in, missed, completed, recurring, bulk actions)
  * `esm-active-visits-app`, `esm-patient-list-management-app`, `esm-patient-registration-app`, `esm-patient-search-app`, `esm-home-app`.

---

### 2.4 Bahmni (`Bahmni/openmrs-module-bahmniapps`)
Bahmni is the gold standard for **developing-market hospitals** (offline-LAN ready, built for India/South Asia/Africa, integrates OpenMRS + Odoo ERP + OpenELIS + DCM4CHEE PACS).

* **15 Dedicated Clinical Apps (271 HTML views):**
  1. **`ot/` — Operation Theatre Module (20 views):** `otCalendar.html`, `otWeeklyCalendar.html`, `listView.html`, `calendarSurgicalBlock.html`, `calendarSurgicalAppointment.html`, `moveAppointment.html`, `cancelAppointment.html`, `cancelSurgicalBlock.html`, `addActualTimeDialog.html` (scheduled vs. actual OT start/end time, surgeon, anesthetist, OT room, surgical procedure, bed location, notes).
  2. **`bedmanagement/` (19 views) + `adt/` (10 views):** Visual `roomGrid.html` (graphical bed map by ward/room), `admitConfirmation.html`, `dischargeConfirmation.html`, `editTags.html` (bed tags: Isolation, O2, Ventilator, Cleaning), `editAdtObservations.html`, `visitChangeConfirmation.html`.
  3. **`clinical/` (85 views):** Consultation context, IPD visit view (`visitIpd.html`), diagnosis with certainty (Confirmed/Presumed) + order (Primary/Secondary), **Order Sets & Order Templates (`admin/views/orderSet.html`)** (1-click clinical bundles like "Sepsis Bundle" or "Pre-Op Workup"), **Print-ready clinical sheets** (`prescriptionPrint.html`, `treatmentPrintForPatient.html`, `formPrint.html`, `visitTabPrint.html`), **Draft-loss warning modal** (`discardDraftsWarning.html`, `logoutDraftsWarning.html`).
  4. **`registration/` (20 views):** `patientDeathInformation.html`, `patientRelationships.html` (linked family/guardian/next-of-kin graph), `customIdentifierConfirmation.html`, `addressFields.html` (hierarchical district/tehsil/village lookup), `age.html`/`dob.html` (auto-estimated DOB from age for patients who don't know their birth date — huge in Pakistan!).
  5. **`orders/` (4 views):** Order fulfillment queue (`orderFulfillment.html` — Radiology/Procedure fulfillment with image/document attachment & notes).
  6. **`document-upload/` (3 views):** Dedicated scan/upload kiosk for paper records, X-rays, and external lab reports linked to patient/visit.
  7. **`admin/` (10 views):** `auditLog.html`, `csvexport.html`, `csvupload.html` (bulk CSV import of drugs/concepts/patients), `fhirExport.html`, `orderSetDashboard.html`.
  8. **`reports/` (5 views):** `reports.html`, `myReports.html` (scheduled/queued background SQL/cohort reports exported to CSV/Excel/PDF).
  9. **Ecosystem Integrations (via Bahmni AtomFeed):** Odoo ERP (full double-entry accounting, vendor PO/GRN, central store → sub-store stock transfers, fixed assets, HR/payroll), OpenELIS (HL7 lab analyzer auto-ingest), DCM4CHEE/OHIF (PACS DICOM viewer).

---

### 2.5 Open Hospital (`informatici/openhospital-ui` & `informatici/openhospital-core`)
Open Hospital is lightweight, battle-tested in resource-constrained hospitals across 50+ countries, and reveals **specific granular clinical & hospital input fields** that modern SaaS apps often forget.

* **47 Core Java Manager Domains (`org.isf.*`) Highlights:**
  * **Clinical Specialties:** `malnutrition` (pediatric malnutrition screening: height/weight/MUAC/Z-score), `dlvrtype` + `dlvrrestype` + `pregtreattype` (**Maternity / Delivery & ANC/PNC**), `operation` + `opetype` (**Surgical Operations log**), `patvac` + `vaccine` + `vactype` (**Vaccination Registry**), `dicom` + `dicomtype` (**DICOM image store & viewer**).
  * **Hospital Inventory & Ward Stock:** `medicals`, `medtype`, `medicalinventory` (28 methods — physical stock count/audit & variance adjustment), `medicalstock` (central store), `medicalstockward` (**ward-level sub-store stock & consumption per patient**!), `medstockmovtype` (charge/discharge/transfer/expired/damaged), `supplier`.
  * **Hospital Pricing & Tariffs:** `priceslist` (multiple price lists — e.g., Cash, Corporate, Sehat Card, Charity, VIP, with `copyList` & `convertPrice`), `pricesothers`, `disctype` (discount/waiver types), `accounting` (bills, bill items, bill payments, daily cash closure).
  * **Admin & Reporting:** `patadminissue` (patient administrative holds/flags), `patconsensus` (GDPR/consent tracking), `stat` (**32 built-in hospital statistical PDF reports** — HM01/HMIS morbidity, mortality, bed occupancy, ALOS, pharmacy AMC consumption, disease list, exam list).
* **Exact High-Value Input Fields Found in `openhospital-ui` Form Schemas (`src/components/**/consts.ts`):**
  * **Triage / Examination (`patientTriage/consts.ts`):** `pex_height`, `pex_weight`, `pex_temp`, `pex_sat` (SpO2), `pex_ap_min` / `pex_ap_max` (BP), `pex_rr`, `pex_hr`, **`pex_hgt` (blood glucose/fingerstick)**, **`pex_diuresis` (24h urine output mL)**, **`pex_diuresis_desc`**, **`pex_bowel_desc`**, **`pex_auscultation`**.
  * **Admission & Discharge (`admission/consts.ts` & `discharge/consts.ts`):** `ward`, **`transUnit` (blood transfusion units!)**, **`fhu` (originating health unit / referral facility)**, `admDate`, `admType`, `diseaseIn`, `disDate`, `disType` (Normal, LAMA/DAMA, Referred, Death, Absconded), **`bedDays`**, **`diseaseOut1`, `diseaseOut2`, `diseaseOut3`** (up to 3 discharge diagnoses), **`cliDiaryCharge`**, **`imageryCharge`**.
  * **Surgical Operation (`patientOperation/consts.ts`):** `operation`, `opDate`, `opResult` (Positive/Negative/Unknown/Complication), `transUnit`, `remarks`.
  * **Patient Registration (`newPatientActivity/consts.ts`):** `motherName`, `mother` (alive/dead), `fatherName`, `father` (alive/dead), `parentTogether`, `bloodType`, `hasInsurance`, `taxCode`, `blobPhoto`, `agetype` (age band when DOB unknown).
  * **OPD Visit (`patientOPD/consts.ts`):** `disease`, `disease2`, `disease3`, `newPatient` (New vs. Re-attendance flag — required for government HMIS reporting!), `referralFrom`, `referralTo`, `prescription`.

---

## 3. Exhaustive "What Wumi Is Missing" Master Gap Matrix

Comparing Wumi's live **115 web pages, 43 Flutter features, 232 tables, and 800 RPCs** against the exact code extracted above reveals **12 concrete gap domains**.

### Domain 1: Operation Theatre (OT) & Surgical Suite — **MISSING (P0 for Hospitals)**
* **Seen in:** Bahmni (`ot/` — 20 views), Open Hospital (`operation`, `opetype`, `patientOperation`), CARE (`procedure` + `locations`).
* **What Wumi is missing:**
  * **Pages/Routes:** `/operations/ot` (OT Schedule Calendar — daily/weekly by OT Room), `/operations/ot/blocks` (Surgeon OT block scheduling), `/operations/ot/[surgeryId]` (Pre-Op Checklist, Intra-Op Record, Post-Op/PACU Recovery).
  * **Buttons/Actions:** `Schedule Surgery`, `Create Surgical Block`, `Move / Reschedule Surgery`, `Cancel Surgery`, `Log Actual Start/End Time`, `Sign WHO Surgical Safety Checklist`, `Record Blood Transfusion Units`, `Transfer to PACU / ICU`.
  * **Input Fields:** OT room, primary surgeon, assistant surgeon, anesthetist, anesthesia type (GA/Spinal/Local), scheduled vs. actual start/end time, ASA score, procedure code, pre-op/post-op diagnosis, `opResult`, `transUnit`, sponge/instrument count, operative notes, complication flag.

### Domain 2: Radiology (RIS) & PACS / DICOM Imaging — **MISSING (P0 for Hospitals & Diagnostic Centers)**
* **Seen in:** OpenEMR (`library/dicom_frame.php`), Open Hospital (`dicom`, `dicomtype`), Bahmni (DCM4CHEE/OHIF + `orders/orderFulfillment.html`), CARE (`service_request` + `diagnostic_report`).
* **What Wumi is missing:**
  * **Pages/Routes:** `/radiology` (RIS worklist — X-ray, CT, MRI, Ultrasound, Echo), `/radiology/[studyId]` (embedded OHIF/Cornerstone.js DICOM viewer + structured radiology reporting).
  * **Buttons/Actions:** `Upload DICOM Study`, `Open DICOM Viewer`, `Claim Study`, `Dictate / Sign Radiology Report`, `Add Addendum`, `Attach Key Images`, `Print Radiology Film/Report`.
  * **Input Fields:** Modality (`CR/CT/MR/US/DX/MG`), body site, contrast used (`Y/N`), radiation dose, accession number, Study Instance UID, findings, impression, BIRADS/TIRADS/LI-RADS score, critical-finding alert toggle. *(Note: Wumi has `/visits/[id]/dental/imaging` for dental X-rays, but no hospital-wide RIS/DICOM module.)*

### Domain 3: ICU / Critical Care Flowsheets & Connected Devices — **PARTIAL → DEEP GAP (P1 for Hospitals)**
* **Seen in:** CARE (`Encounters/tabs/devices.tsx`, `plots.tsx`, `observations.tsx`), Open Hospital (`patientTriage` diuresis/bowel/auscultation/HGT).
* **What Wumi is missing:**
  * **Pages/Routes:** `/operations/inpatient/icu/[stayId]` (24-hour hourly ICU flowsheet grid), `/operations/devices` (ventilators, infusion pumps, monitors registry).
  * **Buttons/Actions:** `Log Hourly Vitals`, `Log Intake/Output (I/O)`, `Attach Device (Ventilator/Monitor)`, `Calculate NEWS2 / SOFA / GCS / APACHE`, `View Trend Plots`.
  * **Input Fields:** Ventilator mode, FiO2, PEEP, Tidal Volume, Respiratory Rate (set vs. actual), GCS (E/V/M), RASS sedation score, IV fluid intake (mL), oral intake (mL), urine output/`pex_diuresis` (mL), drain output (mL), net 24h fluid balance, fingerstick glucose (`pex_hgt`), bowel movement, auscultation, pressure ulcer (Braden) score.

### Domain 4: Visual Ward/Bed Map, Bed Transfers & Swap — **PARTIAL (P1)**
* **Seen in:** Bahmni (`bedmanagement/views/roomGrid.html`, `editTags.html`), OpenMRS O3 (`esm-ward-app` — 20 workspaces including `ward-patient-transfer-swap-workspace`, `admission-requests-workspace`), CARE (`locations/$locationId/beds`).
* **What Wumi is missing:**
  * **UI/Pages:** Graphical drag/click **Ward → Room → Bed Grid Map** showing Occupied / Available / Housekeeping / Maintenance / Isolation / O2 / Ventilator tags at a glance.
  * **Buttons/Actions:** `Request Admission` (from OPD/ED into Ward queue), `Cancel Admission Request`, `Swap Beds` (atomic 2-patient bed swap), `Mark Bed Cleaning / Ready`, `Record Discharge Type` (`Normal / LAMA / DAMA / Referred / Death / Absconded`), `Auto-calculate Bed Days`.
  * **Input Fields:** Bed tags (`O2`, `Ventilator`, `Isolation`, `Pediatric`), `bedDays`, `diseaseOut1/2/3`, `fhu` (referring facility), `admType` (Emergency/Elective/Transfer).

### Domain 5: No-Code Dynamic Clinical Form Builder & Print Template Builder — **MISSING (P1)**
* **Seen in:** CARE (`admin/questionnaires`, `template/builder`, 37 structured FHIR question components), OpenEMR (`LBF` Layout-Based Forms + `edit_layout.php` + `manage_document_templates.php`), OpenMRS O3 (`esm-form-engine-app`).
* **What Wumi is missing:**
  * **Pages/Routes:** `/operations/forms` (JSON/drag-drop specialty clinical form builder), `/operations/print-templates` (custom hospital letterhead/discharge/prescription/invoice print layout editor).
  * **Buttons/Actions:** `Create Form`, `Add Section / Question`, `Set Skip Logic / Validation`, `Map Field to FHIR/Observation`, `Publish New Version`, `Save as Favorite Form`, `Save Draft` (with unsaved-draft logout warning like Bahmni's `logoutDraftsWarning.html`), `Preview Print Template`.
  * **Built-In Clinical Assessment Forms Missing:** `PHQ-9`, `GAD-7`, `Pain Map` (interactive body diagram), `ROS` (Review of Systems), `Physical Exam` structured template, `SDOH`, `Functional/Cognitive Status`, `Eye Exam` (Ophthalmology `eye_mag`).

### Domain 6: OB-GYN (Maternity/ANC/PNC) & Pediatrics (WHO Growth Charts + Malnutrition) — **MISSING (P1 for PK/MENA)**
* **Seen in:** OpenMRS O3 (`esm-patient-growth-chart-app`), Open Hospital (`dlvrtype`, `dlvrrestype`, `pregtreattype`, `malnutrition`).
* **What Wumi is missing:**
  * **Pages/Routes:** `/visits/[id]/maternity` (ANC/PNC tracker, Partograph, Delivery record, Apgar score), `/patients/[id]/growth-chart` (WHO Weight-for-Age, Height-for-Age, Head Circumference, BMI-for-Age curves + MUAC malnutrition Z-score).
  * **Input Fields:** LMP, EDD, Gravida/Para/Abortus (GPA), fundal height, fetal heart rate (FHR), presentation, cervical dilation (partograph), delivery type (SVD/C-Section/Vacuum/Forceps), delivery outcome (Live/Stillbirth), birth weight, Apgar 1m/5m, MUAC (cm), Z-score.

### Domain 7: Hospital Insurance / Corporate RCM & Multi-Tariff Billing — **PARTIAL → DEEP GAP (P0 for Revenue)**
* **Seen in:** OpenEMR (`Fees` — 11 pages: Billing Manager, Batch Payments, EOB Posting, ERA Worklist, Patient Statements, EDI History, Claim Tracker, Collections & Aging, Indigents, Prepay Balances), CARE (`account`, `charge_item`, `charge_item_definition`, `invoice`, `payment_reconciliation`), Open Hospital (`priceslist`, `disctype`).
* **What Wumi is missing:**
  * **Pages/Routes:** `/billing/tariffs` (Multi-Price-Lists: Cash, Corporate Panel, Sehat Card / Insurance, VIP, Charity/Zakat waiver), `/billing/claims` (Corporate/Insurance claim batching, Pre-Authorization requests, Denials & Resubmission), `/billing/aging` (30/60/90/120+ A/R Aging & Collections), `/billing/statements` (Consolidated patient/corporate statements), `/billing/accounts/[accountId]` (Running IPD Patient Account with automatic daily room-rent accrual + deposit/advance tracking + refund).
  * **Buttons/Actions:** `Create Price List / Copy & Convert Price List`, `Submit Prior Authorization`, `Batch Generate Claims (X12 837 / Panel PDF)`, `Post ERA / Corporate Remittance`, `Apply Charity/Discount Waiver`, `Collect Advance Deposit`, `Refund Deposit`, `Print Itemized IPD Bill`, `Print Day-End Cash Closure`.
  * **Input Fields:** Payer/Panel ID, policy number, pre-auth number, co-pay %, deductible, daily bed rate, discount reason (`disctype`), advance deposit balance, write-off amount, EOB adjustment code.

### Domain 8: Hospital Supply Chain, Central Store → Ward Sub-Stores & Procurement — **PARTIAL (P1)**
* **Seen in:** CARE (`inventory/external/orders/outgoing`, `external/deliveries/incoming`, `internal/dispatch`, `internal/receive`, `product_knowledge`, `supply_request`, `supply_delivery`), Open Hospital (`medicalinventory`, `medicalstock`, `medicalstockward`, `supplier`), Bahmni (Odoo ERP).
* **What Wumi is missing:**
  * **Pages/Routes:** `/inventory/suppliers` (Vendor directory), `/inventory/purchase-orders` (PO creation & approval), `/inventory/grn` (Goods Received Notes with batch/lot/expiry), `/inventory/transfers` (Central Store → Ward/OT/Lab/Pharmacy internal requisition, dispatch & receive), `/inventory/stock-audit` (Physical inventory count & variance reconciliation), `/pharmacy/returns` (Patient/ward medication returns — CARE's `medication_return`), `/pharmacy/destroyed` (Expired/controlled drug destruction log — OpenEMR's `destroyed_drugs_report`).
  * **Buttons/Actions:** `Create PO`, `Receive Delivery (GRN)`, `Request Ward Stock`, `Dispatch Stock`, `Confirm Receipt`, `Log Medication Return`, `Log Destroyed/Expired Stock`, `Start Physical Stock Count`.

### Domain 9: Unified Clinician Order Basket, Order Sets, CDS Alerts & Clinical Tasks — **PARTIAL (P1)**
* **Seen in:** OpenMRS O3 (`order-basket`, `esm-patient-flags-app`, `esm-patient-task-list-app`, `esm-patient-programs-app`), Bahmni (`orderSet.html`, `orderTemplate.html`), CARE (`detected-issues.tsx`, `resource_request`), OpenEMR (`Rules`, `Alerts`, `Recalls`, `Authorizations`).
* **What Wumi is missing:**
  * **UX Patterns:**
    * **Slide-out Unified Order Basket** (add meds + labs + imaging + procedures in one drawer while reading the chart, then `Sign All`).
    * **1-Click Clinical Order Sets / Care Bundles** (e.g., "Dengue Workup", "Chest Pain Protocol", "Pre-Op Panel").
    * **Clinical Risk Flags on Patient Banner** (`Fall Risk`, `MRSA`, `High Bleeding Risk`, `VIP`, `Unpaid Balance Hold`).
    * **Patient-Scoped Clinical Task List** (assign follow-up tasks to nurses/doctors with due times).
    * **Co-Sign / Supervisor Authorization Queue** (for residents/junior doctors — OpenEMR `authorizations.php`).
    * **Patient Recall Queue** (automated follow-up reminders for chronic care/pap smear/vaccines — OpenEMR `Recalls`).
    * **Vertical Disease Program Enrollment** (TB, Hepatitis C, Diabetes, Hypertension, Maternal cohorts with program states & outcomes — OpenMRS `esm-patient-programs-app`).
    * **Structured Death Recording & Certificate** (`mark-patient-deceased` with cause of death, ICD-10 underlying cause, time of death, certifying doctor — OpenMRS/CARE/Bahmni).

### Domain 10: Embedded Telehealth Video Room & Therapy Groups — **MISSING (P2)**
* **Seen in:** OpenEMR (`oe-module-comlink-telehealth`, `interface/therapy_groups/`).
* **What Wumi is missing:**
  * **Pages/Routes:** `/visits/[id]/telehealth` (in-app WebRTC video consultation room with waiting room, screen share, and side-by-side SOAP note), `/groups` (Group Therapy / Antenatal Class / Diabetes Education group encounters with group attendance).

### Domain 11: Barcode/Wristband Labels, Document Scanning Kiosk & Hospital BI/Regulatory Exports — **PARTIAL (P1/P2)**
* **Seen in:** OpenMRS O3 (`esm-patient-label-printing-app`), OpenEMR (`barcode_label.php`, `label.php`, `addr_label.php`, `faxq.php`, `Reports` — 45+ reports, `oe-module-ehi-exporter`), Bahmni (`document-upload`, `csvexport`, `csvupload`, `myReports`), Open Hospital (`stat` — 32 PDF reports).
* **What Wumi is missing:**
  * **Buttons/Actions:** `Print Patient Wristband`, `Print Specimen Barcode Label`, `Print Chart/Address Label`, `Scan & Upload Paper Record` (dedicated reception/records kiosk), `Bulk CSV Import` (drugs, lab catalog, patients), `Export DHIS2 / Government HMIS Morbidity & Mortality Report`, `Schedule Background Report (CSV/Excel/PDF)`.
  * **Registration Input Fields (huge for Pakistan):**
    * **Estimated Age → Auto-DOB** (when rural patients only know "~45 years"), **New vs. Re-Attendance visit flag** (HMIS reporting), **Father/Mother name & status**, **Hierarchical Address lookup** (Province → District → Tehsil → UC/Sector), **Inter-facility Ambulance/Resource Transfer Request** (CARE's `/resource/new`).

### Domain 12: Interoperability (FHIR R4/R5 REST + Bulk `$export`, HL7 v2, SMART on FHIR) & Localization (Urdu/Arabic RTL) — **PARTIAL (P1/P2)**
* **Seen in:** CARE (51 native FHIR R5 resources), OpenEMR (136 FHIR R4 routes, 39 resource types, `$export` Bulk FHIR, OAuth2/SMART API Clients, 30+ languages + RTL, Compendium Loader), Bahmni (FHIR export + AtomFeed + Offline LAN).
* **What Wumi is missing:**
  * **Public Developer / Interop API:** Standard FHIR R4/R5 REST endpoints (`/fhir/Patient`, `/fhir/Encounter`, `/fhir/Observation`, `/fhir/DiagnosticReport`, `/fhir/MedicationRequest`, `/fhir/$export`), OAuth2 API Client management (`/operations/api-clients`), HL7 v2 ORU/ORM listener for lab analyzers (beyond Wumi's current analyzer policy UI).
  * **Localization & Offline:** Full **Urdu & Arabic RTL** UI switcher (`dir="rtl"`), plus **Offline-LAN / PWA sync** for web clinic workstations during internet outages (Wumi has `offline` in Flutter, not yet full offline-first hospital web).

---

## 4. Where Wumi ALREADY Beats All 5 Open-Source HMISs (Do Not Lose This Moat)

Inspecting all 8 repos confirms Wumi is **years ahead** of all 5 systems in 7 strategic areas:
1. **Zero-Trust Multi-Tenant Security & Bound-Encrypted PHI:** None of the 5 have PostgreSQL Row-Level Security across 90+ tables with cryptographic binding of encrypted PHI (`decrypt_phi_strips_binding`), automated security posture reporting (`/operations/security-report`), or break-glass review workflows.
2. **Patient-Owned Cross-Facility CNIC Health Card & Portal:** OpenEMR has a basic portal; CARE/Bahmni/OpenMRS/OpenHospital are facility-siloed. None have Wumi's 28-page consumer Patient Portal (`/patient/*`) with QR health card, family linking, consent ledger, access history, WhatsApp self-service, and cross-facility record portability.
3. **Public Care Marketplace & Solo Practice Onboarding:** None of the 5 have `/find-care`, public SEO profiles (`/doctors/[slug]`, `/dentists/[slug]`, `/clinics/[slug]`, `/hospitals/[slug]`, `/labs/[slug]`), or self-serve `/practice/setup` onboarding.
4. **Native Dental OS Built-In:** None of the 5 have an integrated interactive odontogram, dental treatment planner, dental lab tracker, dental scribe, dental daily billing, or dental stock (`/visits/[id]/dental/*`, `/billing/dental/*`, `/schedule/dental/*`).
5. **Native Mobile Parity (Flutter iOS/Android):** 43 Flutter modules / 83 screens across patient, doctor, nurse, pharmacist, lab, and admin roles. None of the 5 ship a production-grade unified native mobile app.
6. **AI Scribe & Clinical Automation:** Built-in AI gateway, voice communications, and workflow automations (`/operations/automations`, `/operations/communications/voice`, `/visits/[id]/dental/scribe`).
7. **Wumi Rails Settlement & Verification:** Built-in `/rails` settlement and practitioner credential verification (`/platform/practitioner-verifications`).

---

## 5. Recommended Execution Order (Closing the Highest-ROI Gaps First)

| Wave | Scope | Why Now |
|---|---|---|
| **Wave A (P0 — Hospital Sales Unblocker)** | **Multi-Tariff / Corporate Panel & IPD Running Account Billing** (Price lists, Corporate/Sehat Card claims, Pre-Auth, Advance Deposits, Daily Bed Accrual, A/R Aging) + **Visual Ward/Bed Grid + Bed Swap + Discharge Types (LAMA/Death)** | Unlocks mid-size & tertiary hospital deals in Pakistan (FFH, Alaya, etc.) and MENA immediately. |
| **Wave B (P0 — Diagnostic & Surgical Unblocker)** | **RIS / Embedded DICOM Viewer (OHIF/Cornerstone)** + **Operation Theatre (OT) Scheduler & WHO Surgical Checklist** | Removes the #1 and #2 technical objections from multi-specialty hospitals. |
| **Wave C (P1 — Clinician Speed & Specialty Depth)** | **Unified Slide-Out Order Basket + 1-Click Order Sets** + **OB-GYN (ANC/Delivery/Partograph) & Pediatric WHO Growth Charts** + **ICU Hourly Flowsheet & I/O Fluid Balance** + **Wristband/Specimen Barcode Labels** | Matches OpenMRS O3 / CARE / Open Hospital clinical depth without bloating UX. |
| **Wave D (P1 — Supply Chain & Customization)** | **Central Store → Ward Sub-Store Transfers + PO/GRN + Medication Returns** + **No-Code JSON Clinical Form Builder & Print Template Editor** | Lets any hospital adapt Wumi without custom engineering. |
| **Wave E (P2 — Global / MENA Scale)** | **FHIR R4/R5 External API + Bulk `$export`** + **Urdu/Arabic RTL** + **Embedded WebRTC Telehealth Room** + **DHIS2/HMIS Regulatory Reports** | Unlocks KSA (NPHIES/FHIR), EU/UK, and NGO/public-sector deployments. |
