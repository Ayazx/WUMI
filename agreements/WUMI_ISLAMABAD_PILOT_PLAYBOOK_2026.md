# Wumi Health — Islamabad / Rawalpindi Pilot Closing Playbook (4 Anchor Targets)

**Prepared:** 2026-12-07 · **Live Demo URL:** `https://app.wumihealth.com/login`  
**Targets:** Fauji Foundation Hospital (FFH) · MASHdentalHUB · Alaya Medical Center (G-13) · Islamabad Diagnostic Centre (IDC)

---

## 0. LIVE DEMO AUDIT (VERIFIED AGAINST PRODUCTION DB `gqztkqgqqcboykoimwqv`)

| Surface | Live DB Status | Ready for Demo? |
|---|---|---|
| Demo accounts (`@wumihealth.dev`) | **12 accounts** (Medical, Lab, Pharmacy, Dental) | YES |
| General Clinic / OPD (`patients`, `appointments`, `encounters`) | **14 patients, 51 appointments, 42 encounters** | YES |
| Lab Orders & Critical Alerts (`service_requests`, `lab_critical_alerts`) | **33 lab orders, 1 critical alert** | YES |
| **Dental Stages & Lab Cases (`dental_stages`, `dental_lab_cases`)** | **0 rows** | **NO — MUST SEED BEFORE MASHdentalHUB** |
| **Inpatient Beds & ED Triage (`inpatient_beds`, `ed_triage_episodes`)** | **0 rows** | **NO — MUST SEED BEFORE FFH / ALAYA** |
| **Pharmacy Inventory Lots (`pharmacy_inventory_lots`)** | **0 rows** | **NO — MUST SEED BEFORE ALAYA / FFH** |

### Run These 2 Commands Before Your First Meeting (Takes 30 Seconds)
```sh
# 1. Seed Dental Demo (for MASHdentalHUB: 6 patients, 7 visits, 2-stage crown plan, late lab case, billing/stock)
psql "<YOUR_SUPABASE_DB_URL>" -f /Users/mac/Founder-OS/WUMI/wumi-health/supabase/dental-demo.seed.sql

# 2. Seed Wave 10/11 Rich Hospital, ED, MAR, Handover, Pharmacy & Quality Demo (for FFH & Alaya)
psql "<YOUR_SUPABASE_DB_URL>" -f /Users/mac/Founder-OS/WUMI/wumi-health/scripts/demo-seed-rich.sql
```
*(Both scripts are strictly idempotent — safe to run on the dedicated demo DB without wiping existing medical data.)*

---

## 1. Complete Pre-Meeting Resource Kit

1. **Live Demo Hardware & Backup:**
   - Laptop or iPad pre-logged into `https://app.wumihealth.com/login` (test on mobile hotspot — never rely on hospital Wi-Fi).
   - Android phone with the newly built `app-prod-release.apk` (or Patient Portal open in mobile browser) so they can physically scan/see the **Patient QR Health Card**.
2. **Printed Documents (Bring 3 Copies to Every Meeting):**
   - `agreements/WUMI_Clinic_Pilot_LOI_Template.pdf` — 1-page non-binding Pilot LOI (for MASHdentalHUB, Alaya Medical Center, and FFH Departmental Pilot).
   - 1-page **IDC Diagnostic Rail Pilot MOU/LOI** (non-binding B2B ordering corridor intent — separate from clinic LOI).
   - `source-of-truth/WUMI_Company_Brief.pdf` (keep 1 printed copy + WhatsApp PDF ready for senior hospital/IDC leadership who want a deeper read).
3. **Operational Readiness:**
   - Pre-created WhatsApp message template to send within 2 hours of every meeting.
   - Calendar open on your phone to book the **45-minute staff onboarding session** before you stand up from the table.

---

## 2. Target-by-Target Battle Plans, Conversations & Objection Killers

### Target 1: **Fauji Foundation Hospital (FFH, Rawalpindi)** — *Your Own Teaching Hospital*
- **Strategic Value:** Institutional prestige + massive clinical volume + teaching/research credibility for VCs, grants, and private hospitals.
- **Best Entry Strategy:** **NEVER pitch "replace FFH's hospital-wide HMIS."** Military-affiliated teaching hospitals have multi-layer Commandant/IT/procurement committees that take 12+ months. Instead, pitch a **30-Day Single-Department Academic & Clinical Workflow Pilot** (e.g., 1 OPD clinic + 1 ward in a department where you already know the HOD/consultants).
- **The Conversation Opener:**
  > *"As an alumnus/colleague here, I know firsthand how much resident and consultant time gets lost to fragmented notes, handover gaps, and chasing lab reports. We built Wumi to eliminate that friction. We're not asking FFH to buy anything or touch its existing HMIS — I want to run a zero-cost, 30-day single-unit clinical efficiency pilot with [Department X], measure time saved per patient and critical-lab closure speed, and co-author a clinical workflow/quality paper on the outcomes."*
- **Demo Flow (8 min):**
  1. `Doctor`: Structured consultation + Specialty Autocomplete + Prescribing Allergy/Interaction Hard-Stop.
  2. `Nurse / Ward`: Inpatient Bed Board (`/operations/inpatient`), MAR 5-Rights check (`/operations/inpatient/mar`), SBAR Shift Handover with double-acknowledgement (`/operations/inpatient/handover`).
  3. `Admin / HOD`: Critical Lab Escalation + Private Quality Dashboard (`/operations/quality` with `< 5` cohort privacy suppression).
- **Why FFH Could Say NO & Exact Counters:**
  - *"We need Commandant / IT Directorate / Ethical Committee approval."* → **"Completely respect that. Let's draft a 1-page Departmental Pilot Proposal / non-binding LOI for the HOD to endorse first, strictly using de-identified/parallel workflow tracking or zero-PHI synthetic testing until formal IT sign-off is cleared."**
  - *"Patient data cannot leave hospital servers / military security concern."* → **"Every record is encrypted at rest, strictly tenant-isolated with 90+ row-level security tables and immutable audit logs, and zero clinical data ever leaves the hospital tenant. We can also run a dedicated isolated deployment for FFH."**
  - *"Residents are already overloaded and won't double-enter data."* → **"Start with just 1 consultant clinic or 1 handover shift where Wumi replaces paper handover sheets — not double-entry. Our team sits beside the residents on Day 1 for 45 minutes."**

---

### Target 2: **MASHdentalHUB** — *Fastest Pilot Close*
- **Strategic Value:** High-margin modern dental clinic; fast owner decision; proves Wumi's specialized **Dental Edition** in the wild.
- **The Conversation Opener:**
  > *"Most dental clinics lose money in three quiet places: multi-stage crown/implant patients who don't return for stage 2, external lab crowns arriving late for fitting appointments, and partial balances or chair gaps. We built a dedicated Dental OS inside Wumi specifically to close those three leaks."*
- **Demo Flow (8 min — after seeding `dental-demo.seed.sql`):**
  1. `Dental Reception`: `/schedule/dental` + `/schedule/dental/lab` (show the live **"fitting at risk"** flag when an external lab crown is due *after* the patient's fitting slot!).
  2. `Dentist`: Look up Amina (`00000-0250010-1`) → FDI Tooth Chart + 6-site Periodontal Chart + 2-Stage Crown Plan + Patient Financial Estimate Acknowledgement.
  3. `Dental Admin` + `Dental Patient`: `/billing/dental`, `/billing/dental/daily`, `/billing/dental/stock` + show Amina's mobile Dental Portal.
- **Why MASHdentalHUB Could Say NO & Exact Counters:**
  - *"We already have dental software."* → **"Keep it as your archive. Run Wumi on just 1 chair for 2 weeks in parallel. If it doesn't catch lab delays, speed up charting, and make your patients love the digital estimate/portal, walk away — zero cost."**
  - *"My front desk won't learn a new tool."* → **"Reception takes 3 clicks, and my team will come on-site for 45 minutes to set up your chairs, services, and staff logins personally."**
  - *"What does it cost after 30 days?"* → **"Zero for 30 days. As a founding Islamabad dental partner, you lock in preferred founding pricing only if you choose to continue."**

---

### Target 3: **Alaya Medical Center (G-13, Islamabad)** — *Private Multi-Specialty Hospital*
- **Strategic Value:** Private owner/MD decision-making (much faster than FFH); full OPD + IPD + diagnostics/pharmacy loop in a fast-growing Islamabad sector (G-13).
- **The Conversation Opener:**
  > *"Private medical centers on legacy desktop software usually hit two ceilings: owners can't see real-time daily collections, bed occupancy, or doctor load from their phone, and patients walk out with paper slips instead of a modern digital record. Wumi gives Alaya a hospital-grade digital experience overnight — without ripping out your current system on Day 1."*
- **Demo Flow (8 min — after seeding `demo-seed-rich.sql`):**
  1. `Reception` → `Doctor`: Fast check-in → Consultation with specialty autocomplete + Rx allergy guard → Patient QR Health Card (*"Every G-13 family that visits Alaya gets a modern digital health card."*).
  2. `Hospital Ops`: `/operations/inpatient` (Bed Board) + `/operations/inpatient/ed` (ED Triage ESI 1–5) + `/pharmacy/inventory` (Lot/Expiry & Recall guard).
  3. `Owner / Admin`: `/dashboard` (live daily revenue, OPD volume, lab TAT) + `/rails` (daily settlement reconciliation).
- **Why Alaya Medical Center Could Say NO & Exact Counters:**
  - *"We already paid for our old hospital software and don't want data migration headaches."* → **"Don't migrate on Day 1. Keep your old software as your archive and run Wumi on just 1 OPD wing or 2 consultants for 30 days at zero cost."**
  - *"Will Wumi share our patients with rival clinics in G-13?"* → **"Never. Your clinic's operations, billing, and records are strictly row-level isolated. A patient's medical record is only ever visible to another provider if the patient explicitly grants consent."**
  - *"Internet drops sometimes."* → **"Wumi's mobile app works offline-first with encrypted local drafts, and the web workstation has a built-in downtime reconciliation workflow."**

---

### Target 4: **Islamabad Diagnostic Centre (IDC)** — *Anchor B2B Diagnostic Rail Partner*
- **Strategic Value:** Pakistan's premier diagnostic brand. A signed **Diagnostic Rail Pilot LOI** with IDC transforms Wumi's credibility with clinics, hospitals, VCs, and Ignite grant reviewers.
- **CRITICAL RULE:** **NEVER pitch IDC an LIS replacement or a consumer booking app.** They already have both.
- **The Conversation Opener:**
  > *"We're not here to replace your LIS or your booking app — IDC already has the best diagnostic setup in the market. We're putting Wumi on the doctor's desk across Islamabad clinics, dental practices, and hospitals like Alaya and MASHdentalHUB. Right now, when a doctor orders a test, they scribble it on paper and hope the patient goes to IDC and brings the PDF back. We want **IDC** to be the 1-click preferred digital lab rail inside Wumi — structured orders straight to IDC, and structured results + medicolegal critical-value acknowledgement straight back into the doctor's chart."*
- **Demo Flow (8 min):**
  1. `Doctor`: Mid-consultation 1-click Lab Order (CBC / HbA1c) → show how the order routes digitally to a partner lab.
  2. `Lab Admin / Tech`: `/lab` + `/lab/amendments` + **Critical Result Acknowledgement & Follow-Up Audit Trail** (*"Medicolegal proof of exactly when the ordering doctor acknowledged a critical value."*).
  3. `Patient Portal`: Instant structured HbA1c/CBC result in the patient's longitudinal timeline (with trend tracking over time, not just a dead PDF).
- **Why IDC Could Say NO & Exact Counters:**
  - *"Our IT team is busy and can't build a custom integration right now."* → **"Zero IT work for IDC during the 30-day pilot. We start with a lightweight browser-based Lab Desk portal for 1 IDC branch receiving orders from our first 3–5 Islamabad pilot clinics. Once we prove order volume, we plug into IDC's LIS via standard HL7 FHIR R4 API."**
  - *"Why partner with an early-stage startup?"* → **"Zero cost, zero risk, non-exclusive, and zero disruption to your current app. Worst case, you learn how independent doctors order digitally; best case, you lock in preferred-rail distribution across every clinic and hospital Wumi onboards in Pakistan."**
  - *"What about patient data / competition with our own app?"* → **"IDC's app serves B2C walk-in/home-sampling patients; Wumi captures B2B doctor-desk orders that currently go to paper slips or random neighborhood labs. It's 100% net-new referral volume for IDC."**

---

## 3. Universal Lock-In Close (Use in All 4 Meetings)
1. **Never end with "I'll email you."** End with:
   - *"Since the 30-day pilot is zero-cost and non-binding, let's sign this 1-page Pilot Intent today and lock Tuesday/Wednesday at 11 AM for a 45-minute setup with 1 person from your team."*
2. **Create the 3-person WhatsApp group in the room** (You + Facility Champion + Your Ops/Outreach Lead Hamza Cheema) before walking out.
3. **Send the 4-line WhatsApp recap within 2 hours.**
