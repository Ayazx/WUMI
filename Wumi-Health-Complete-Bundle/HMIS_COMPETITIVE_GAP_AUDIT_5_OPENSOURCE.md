# Wumi Health OS vs. Top 5 Open-Source HMIS/EHR Platforms — Complete Module, Workflow & Architecture Gap Audit

**Date:** 2026-12-07  
**Wumi Baseline:** `269` SQL migrations (`0001`–`0269`), `120+` Next.js 16 routes, `35+` Flutter modules, `90+` RLS tables, `56+` audit tables.  
**Comparators Audited:** **Bahmni** (OpenMRS + Odoo + OpenELIS + DCM4CHEE), **OpenEMR** (ONC-certified), **OpenMRS O3**, **CARE HMIS** (OHC/Coronasafe), **Open Hospital** (ISF).

---

## 1. Where Wumi ALREADY Beats All 5 Open-Source HMISs
1. **Zero-Trust Multi-Tenant Security:** 90+ PostgreSQL RLS tables, bound-encrypted PHI (`authz.encrypt_phi_bound`), immutable audit logs, break-glass step-up MFA, and *"denial always wins"* consent fences — none of the 5 enforce patient-permissioned cross-facility access at the database RLS layer.
2. **Unified Cross-Facility Patient Record + CNIC QR Card:** All 5 are single-hospital/single-clinic silos; Wumi connects clinics, dentists, hospitals, labs, and pharmacies onto one patient-permissioned network.
3. **Dedicated Dental OS Built In:** FDI odontogram, 6-site periodontal charting, staged crown/implant plans, external dental lab fitting-risk alerts, and patient estimate acknowledgement (none of the 5 ship native dental).
4. **Modern Consumer-Grade UX + Native Flutter Parity:** Next.js 16 + Flutter mobile app (Android prod APK verified) + public `/find-care` directory + solo-practice `/join` onboarding.
5. **Embedded Rails & Real-Time Rx Safety:** Wumi Rails daily settlement batches + real-time allergy cross-reactivity / duplicate-therapy hard stops + country-aware prescribing catalog.

---

## 2. Complete Side-by-Side Matrix (Modules, Screens & Workflows)

| Domain / Module | Bahmni | OpenEMR | OpenMRS O3 | CARE HMIS | Open Hospital | **Wumi Health OS (Live Today)** |
|---|---|---|---|---|---|---|
| **Patient Registration & QR/ID** | Yes | Yes | Yes | Yes | Yes | **LIVE** (CNIC + QR Card + Claim + Health History Wizard) |
| **OPD Queue, Scheduling & Rooming** | Yes | Yes (Flow Board) | Yes | Yes | Yes | **LIVE** (`/queue`, `/schedule`, `/queue/rooming`, `/reception`) |
| **Structured Consultation & Autocomplete** | Yes | Yes | Yes | Yes | Yes | **LIVE** (5 templates + specialty autocomplete `0260`) |
| **Dental OS (Odontogram, Perio, Lab)** | No | No | No | No | No | **LIVE** (`/visits/[id]/dental/*`, `/schedule/dental/*`, `/billing/dental/*`) |
| **Laboratory (LIS, Critical, Amendments)** | OpenELIS | Hub | Module | Basic | Yes | **LIVE** (`/lab`, `/lab/catalog`, `/lab/amendments`, `/lab/bookings`, critical ack+follow-up) |
| **Pharmacy (e-Rx, Safety, Lots, Recalls)** | Odoo | e-Rx Hubs | Module | Basic | Yes | **LIVE** (`/pharmacy`, `/pharmacy/inventory`, `/pharmacy/reconciliation`) |
| **IPD Beds, Admission, Transfer, Discharge** | Yes | No | Basic | Yes | Yes | **LIVE** (`/operations/inpatient`) |
| **ED Triage (ESI 1–5) & Escalation** | Basic | No | Basic | Yes | Basic | **LIVE** (`/operations/inpatient/ed`) |
| **Inpatient MAR & Nursing SBAR Handover** | Yes | No | Basic | Yes | Therapy | **LIVE** (`/operations/inpatient/mar`, `/operations/inpatient/handover`) |
| **Rehabilitation / Allied Care** | Forms | LBF | Forms | Basic | Basic | **LIVE** (`/visits/[id]/rehabilitation`) |
| **Patient Portal & Family Proxy** | Basic | Yes | No | Basic | No | **LIVE** (20+ `/patient/*` routes + Flutter) |
| **Public Care Directory & Symptom Nav** | No | No | No | No | No | **LIVE** (`/find-care`, `/doctors/[slug]`, `/labs/[slug]`) |
| **Radiology / RIS / PACS / DICOM Viewer** | **DCM4CHEE** | **DICOM** | Module | Basic | No | **MISSING** *(only dental imaging refs exist)* |
| **Operation Theatre (OT) & Surgical Suite** | **Yes** | No | No | Basic | No | **MISSING** |
| **ICU Rounds, Ventilator & Fluid I/O Charts** | Basic | No | No | **Yes** | No | **MISSING** |
| **No-Code Dynamic Form Builder (JSON/LBF)** | **Forms 2.0** | **LBF Engine** | **O3 Form Engine** | Partial | No | **MISSING** *(currently 5 hardcoded templates)* |
| **OB-GYN (ANC/PNC/Partograph) & Peds Growth** | **Yes** | Forms | **Yes** | Basic | **Yes** | **MISSING** |
| **Insurance / Payer RCM (Claims/ERA/NPHIES/Sehat)** | Panels | **X12 837/835** | No | **RCM** | Basic | **PARTIAL** *(cash/rails billing live; no payer claims/pre-auth/ERA)* |
| **Full Hospital ERP (PO/GRN/Multi-Store/GL)** | **Odoo** | Billing only | No | Partial | **Yes** | **MISSING** *(dental/pharmacy stock only; no central store/GL/room-rent accrual)* |
| **CDS Preventive Reminders & Disease Programs** | **Programs** | **CDS Rules** | **Cohorts/Programs** | No | Vaccines | **PARTIAL** *(vaccines + allergy/DDI live; no preventive CDS or TB/HIV/DM cohorts)* |
| **Embedded Telehealth Video Call Room** | Plugin | **Comlink** | No | **Yes** | No | **MISSING** *(attestation metadata only; no WebRTC room)* |
| **Multi-Language RTL (Urdu / Arabic / 30+)** | **Yes** | **30+ langs** | **Yes** | **Yes** | **Yes** | **PARTIAL** *(English live; Urdu held back; no Arabic RTL yet)* |
| **Hospital Offline LAN Node (Web)** | **Yes** | Local install | RefApp | No | **Portable/LAN** | **PARTIAL** *(Flutter offline drafts only; web requires internet)* |
| **BI Data Warehouse / DHIS2 / Bulk Excel/PDF** | **Bahmni Mart** | **CQM/AMC** | **Reporting** | Yes | **PDF/Excel** | **PARTIAL** *(role analytics + FHIR export live; no DHIS2/A/R Excel/custom report builder)* |
| **Specialty Modules (Ophthalmology, etc.)** | Forms | **Eye Module** | Forms | No | No | **MISSING** *(only Dental & Rehab specialized)* |
| **Blood Bank / CSSD / Dietary / Ambulance** | Custom | No | No | Ambulance | No | **MISSING** *(tertiary hospital only)* |

---

## 3. Top 10 Highest-ROI Missing Capabilities to Build Next (Prioritized for Pakistan → MENA → Global)

### Tier 1 — Needed for Hospitals (FFH, Alaya) & Enterprise Pilots
1. **Radiology (RIS) & Browser DICOM Viewer:** Imaging orders (X-ray/CT/MRI/Ultrasound), radiology worklist, structured radiologist reporting, and OHIF/cornerstone DICOM viewer.
2. **ICU / Ward Nursing Flowsheets & Clinical Charts:** Hourly vitals/NEWS2/GCS trends, I/O fluid balance, ventilator log, and daily inpatient room-rent auto-billing.
3. **Operation Theatre (OT) Module:** OT room calendar, surgical team assignment, WHO Surgical Safety Checklist, pre-op/intra-op/anesthesia/post-op notes, and OT consumables.
4. **Payer / Corporate / Insurance Billing & Pre-Auth (RCM):** Tariff price lists (Cash vs. Corporate Panel vs. Sehat Card / NPHIES / Malaffi), pre-authorization tracking, claim batches, and A/R aging reports.

### Tier 2 — Multiplier Across Clinics, Specialists & Regional Expansion
5. **No-Code Dynamic Clinical Form Builder (JSON Schema Engine):** Let any specialty (Cardiology, OB-GYN, Ophthalmology, Ortho, Derm) define custom intake & encounter forms without code deploys.
6. **OB-GYN (ANC/PNC/Partograph) & Pediatric WHO Growth Curves:** Massive daily volume in Pakistan/MENA clinics and hospitals.
7. **Embedded WebRTC Telehealth Video Room (LiveKit):** Turns `/patient/appointments` + `VR` encounters into a real end-to-end virtual clinic.
8. **Full Urdu RTL & Arabic RTL Localization:** Unlocks non-English patients in Pakistan and mandatory KSA/UAE enterprise readiness.

### Tier 3 — Public Health, Enterprise ERP & Scale
9. **CDS Preventive Care Engine & Disease Program Cohorts:** Automated overdue screening/vaccine prompts + TB/Diabetes/Hepatitis C cohort tracking + DHIS2 / Ministry of Health exports.
10. **Central Hospital Supply Chain (PO, GRN, Multi-Warehouse Transfers) & General Ledger Export:** Bridges pharmacy/dental stock into full hospital inventory & accounting export (QuickBooks/Xero/Odoo).
