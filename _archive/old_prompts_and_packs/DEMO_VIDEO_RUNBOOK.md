# Wumi Health OS — 5-Minute Live Demo & Video Runbook

**Live Production URL:** `https://wumi-workstation.vercel.app`  
**Local Demo URL:** `http://localhost:3100/login`  
**Dev Password (all accounts):** `Wumi@DevTest2026`  
**Google Authenticator QR Sheet:** `dev-totp-qr.html` (or `node scripts/dev-totp.mjs <email>`)

---

## Pre-Demo Reset (1 Command, Fresh Deterministic Data)
```bash
cd /Users/mac/Founder-OS/WUMI/wumi-health && scripts/demo-reset.sh
cd /Users/mac/Founder-OS/WUMI/wumi-platform/apps/hospital-web && npm run start -- -p 3100
```

---

## 5-Minute Click-by-Click Choreography (7 Roles + Organization Onboarding)

### Scene 1 — Brand, Design System & Security Posture (0:00 – 0:45)
1. Open **`/login`** (Lagoon Ink split screen): highlight *"Consent-governed clinical records, lab & pharmacy rails — one unified workstation."*
2. Sign in as **Clinic Admin** (`clinic.admin@wumihealth.dev`) + 6-digit TOTP on `/login/mfa` (AAL2 step-up).
3. Land on **Facility Command Center** (`/`):
   - Toggle **Lagoon Ink ↔ Clinic Paper** in the left sidebar to showcase both themes.
   - Press **`Cmd+K`** to open the global Command Palette and jump to **`Executive Dashboard` (`/dashboard`)**.
   - Show live 14-day Patient Flow chart, Revenue & 2.5% Rails accrual, Lab/Pharmacy throughput, and Consent & Audit governance.

### Scene 2 — Organization Onboarding: "Smile Center Dental Clinic" (0:45 – 1:30)
1. Click **Register Organization** (`/onboarding/register-organization`).
2. Submit **"Smile Center Dental Clinic"** (`dental`, license ref `PHC-DENTAL-2026`, doc ref `PMDC-CERT.pdf`) → status appears as `pending`.
3. Switch to **Super Admin** (`superadmin@wumihealth.dev`) → **Platform Governance Console** (`/`) → click **Organization Verification Queue** (`/platform`) → click **Approve organization** → status flips to `verified` and facility activates!
4. Back on **Clinic Admin** → open **Staff & Invites** (`/staff`) → generate a single-use **`WUMI-...`** invite code for a Doctor/Dentist → click **Manage →** on a staff member (`/staff/[userId]`) to show step-up password-gated permission overrides & the Role Permission Catalog.

### Scene 3 — Front Desk / Nurse Arrival (1:30 – 2:15)
1. Sign in as **Nurse** (`nurse@wumihealth.dev`) → lands on **Front Desk & Triage Hub** (`/`).
2. Open **Register walk-in** (`/reception/register`): register a new patient (CNIC, demographics, phone) → show generated **WMH App ID** + **one-time claim code** (patient claims record on mobile app and grants consent).
3. Open **Book Appointment** (`/schedule`) → book an open slot → lands on **Front Desk Queue** (`/queue`) → click **Arrive** (`IN WAITING ROOM`).

### Scene 4 — Doctor Longitudinal EHR, Vitals, ICD-10, Lab & Rx (2:15 – 3:30)
1. Sign in as **Doctor** (`doctor@wumihealth.dev`) → lands on **Clinician Desk** (`/`).
2. Click the patient in **Active Worklist** → opens **2-column EHR Chart** (`/patients/[id]`):
   - Point out the initials avatar, **red Allergy Alert pills** (`House dust mite`, `Penicillin`), and **Consent posture bar** (*"The patient decides who sees what"*).
   - Record **Vitals** (BP, Pulse, Temp, Weight) → `"Vitals recorded."`.
   - Record **ICD-10 Diagnosis** (`E11.9` / `I10`) → `"Diagnosis recorded."`.
   - Fill **Reason for visit**, **Clinical note / Advice**, **Assessment** → **Save encounter**.
   - **Order a test:** Select `CBC panel (58410-2)`, choose target lab (`All labs` or specific lab) → **Send to lab**.
   - **Prescribe:** Choose medication, dosage, instructions → **Prescribe**.

### Scene 5 — Lab Workbench: Privacy-Masked Inbox → Step-Up Release (3:30 – 4:10)
1. Sign in as **Lab Tech** (`lab.tech@wumihealth.dev`) → lands on **Lab Workbench** (`/`).
2. Open **Lab Inbox** (`/lab`): show `Live · 30s` polling, LOINC badges, `URGENT`/`ROUTINE` pills → click **Accept** → **Enter results** (`/lab/[orderId]`).
3. Enter 4 CBC values → **Save results** → highlight the amber **`Provisional — saved, not yet released`** safety banner.
4. Enter password in **Sign and release** (step-up auth) → **`Report released.`** — results appear immediately on the Doctor's chart and the Patient's timeline! Show **Recent & Released Lab Reports** below the inbox.

### Scene 6 — Pharmacy Dispensary: Fail-Closed Clinical Safety (4:10 – 4:40)
1. Sign in as **Pharmacist** (`pharmacist@wumihealth.dev`) → lands on **Dispensary Workbench** (`/`).
2. Open **Pharmacy Inbox** (`/pharmacy`):
   - Highlight **privacy masking** (lock icon hides drug name until claimed).
   - Highlight the unmistakable red **`CLINICAL HAZARD — CONTRAINDICATED`** banner (`Simvastatin + Clarithromycin · Blocked — contact prescriber` — hard-stopped in Postgres, non-overridable!).
   - Click **Accept** on an unclaimed prescription → complete any required safety ack → step-up password → **Dispense**.

### Scene 7 — Billing, Printable Receipt & 2.5% Rails Ledger (4:40 – 5:00)
1. On **Clinic Admin** → `/queue` → click **Bill** → `/billing/[id]` → add service line → **Issue invoice** → record cash payment → click **Receipt →** (`/billing/[id]/receipt`, A4 / 80mm thermal monochrome print-ready).
2. Open **Rails Ledger** (`/rails`) to show automatic 2.5% platform take accrual on the settled payment.
