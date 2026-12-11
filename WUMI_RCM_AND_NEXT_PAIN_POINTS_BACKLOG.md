# Wumi Health — Automated RCM, Medical Coding & Next Pain-Points Backlog

> Captured 2026-12-11 for next-day engineering & product planning.
> Status: **BACKLOG / SPEC TO DESIGN & BUILD** (do not claim as live until implemented).

---

## Track 1 (Top Priority): Automated Medical Coding, Billing, Claims & Doctor Payouts

Current state (as of `wumi-health@8ebd230`, `wumi-platform@772254c`):
- **Live:** Diagnosis coding (`ICD-10`, `ICD-10-CM 2026`, `ICD-11 MMS 2025-01`, WHO crosswalk), `LOINC`, `RxNorm`, facility service price lists (`/billing/prices`), itemized cash invoices & receipts (`/billing`, `/patient/billing`), rail fees, dental daily billing.
- **Missing (to build & automate):**

1. **Standardized Procedure Coding Layer**
   - Support billable procedure code systems alongside `ICD-10-CM` / `ICD-11`: **CPT / HCPCS** (global/US), **CDT** (dental), **SBS / ACHI** (KSA/MENA), mapped to facility service price list items.
   - *(Check licensing requirements before shipping proprietary CPT/CDT datasets.)*

2. **Automated Clinical-to-Billing Coding Engine**
   - Map documented SOAP notes, encounter diagnoses, procedures, dental plans, lab orders, and consumables directly to suggested `(Diagnosis Code + Procedure Code + Modifiers + Units)` billing lines.
   - Enforce bundling/unbundling rules, laterality/modifier checks, and **medical-necessity validation** before an invoice or claim is finalized.

3. **Insurance, Corporate Panel & Claim Management (RCM)**
   - Payer & plan directory (Pakistan corporate TPAs, Sehat Card / government schemes; MENA NPHIES / DHPO-Shafafiya; international payers).
   - Eligibility & coverage verification at reception/booking.
   - Pre-authorization workflow (request, clinical attachment bundle, approval/expiry tracking).
   - Automated **Claim Builder & Submission** (FHIR `Claim` / `ClaimResponse`, EDI `837`/`835`, regional payer formats) + patient co-pay/deductible split at checkout.

4. **Pre-Submission Scrubbing & Automated Denial Management**
   - Pre-submit claim scrubber catching missing auths, mismatched ICD↔procedure pairs, invalid member IDs, or expired policies before submission.
   - Automated remittance ingestion (ERA / EOB matching) + **Denial Workqueue**: categorize rejections by root cause (coding, eligibility, auth, duplicate, clinical documentation), surface corrective action, and generate one-click appeal / corrected claim resubmission.

5. **Doctor Revenue-Share & Payout Ledger**
   - Per-practitioner compensation rules: % split on OPD consults, procedures, dental cases, lab/imaging referrals, or salaried + incentive tiers.
   - Real-time accrued vs. collected payout ledger tied to settled invoices/claims, with itemized monthly settlement statements and clawback handling on refunds/denials.

---

## Track 2: Unsolved Stakeholder Pain Points (Next Product Waves)

### Hospitals, Clinic Owners & Operations
- **Full OT / Surgery & Live Bed/Ward Board:** Real-time bed occupancy map, ward transfers, Operation Theatre scheduling, anesthesia/surgical checklists, and multi-department discharge clearance.
- **Procurement, Vendors & Accounting Export:** Purchase orders, supplier GRNs, multi-store stock transfers, and exports to Tally / QuickBooks / Xero.
- **Offline / Spotty-Internet Resilience:** Local-first queue/sync fallback so reception and OPD don't stall when clinic fiber/4G drops.

### Doctors & Dentists
- **Multilingual Ambient Voice-to-SOAP Scribe (Urdu / English / Roman-Urdu / Arabic):** Live consult transcription → structured SOAP note + auto-suggested orders, prescriptions, and medical codes for one-click sign-off.
- **Embedded DICOM / PACS Viewer:** Zero-footprint radiology/OPG/CT/MRI viewer linked directly to orders and dental imaging.
- **Active Clinical Decision Support (CDSS):** Weight-based pediatric dosing, renal/hepatic eGFR dose adjustments, pregnancy/lactation alerts, early-warning scores, and specialty order sets.
- **QR-Verifiable Medical Certificates:** Tamper-proof sick leave, fitness, travel, and birth/death certificates.

### Diagnostic Labs
- **Direct Analyzer Interfacing (HL7 / ASTM Middleware) + Thermal Barcode Labels:** Auto-ingest results from hematology/biochemistry machines with zero manual re-typing.
- **Home Phlebotomy Rider Dispatch & Cold-Chain / TAT Tracking:** Rider assignment, pickup OTPs, and turnaround-time SLA alerts.
- **Auto-Validation & Delta Checks:** Flagging implausible swings vs. prior patient results before release.

### Pharmacies
- **GS1 / DRAP Barcode Scanning & FEFO Expiry Control:** Counter barcode scan, earliest-expiry batch selection (FEFO), 30/60/90-day expiry alerts, and narcotic/controlled-drug registers.
- **Automated Chronic Refill Adherence:** WhatsApp one-tap refill reminders before chronic meds run out.
- **Automated Reorder POs:** Auto-draft supplier orders when fast-moving stock hits par levels.

### Patients & Families
- **Direct Online Checkout:** Pay consults, lab bookings, and invoices in-app via **Raast, JazzCash, Easypaisa, and cards**.
- **Built-in Telemedicine:** WebRTC video/audio consults tied to pre-paid slots and the shared chart.
- **Immunization, Antenatal & Home-Vitals Trackers:** Childhood EPI schedules, pregnancy milestones, and home BP/glucometer logs.
- **One-Click Cross-Border FHIR Summary Export:** Portable, code-translated health summary (`ICD-10-CM` / `ICD-11`) for overseas care.
