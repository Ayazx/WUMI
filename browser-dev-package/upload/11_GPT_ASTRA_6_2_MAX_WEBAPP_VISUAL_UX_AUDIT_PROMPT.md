# GPT ASTRA 6.2 max — Wumi Health Webapp Visual Design & Layman-Usability Audit Prompt

> **How to use this pack:**
> Upload the following files from `browser-dev-package/upload/` into GPT ASTRA 6.2 max, then paste the **Prompt** section below:
> 1. `00_MASTER_ENGINEERING_RULES.md` (Brand, UI, Motion, Security & Parity Constitution)
> 2. `02_WEB_CLINIC_OS_AND_PATIENT_PORTAL_KIT.md` (Webapp architecture, routes & RPC contracts)
> 3. `12_WEBAPP_UI_SOURCE_BUNDLE_FOR_ASTRA.md` (Actual live source code of `globals.css`, shells, nav, workspaces, `/patients/[id]`, `/dashboard`, `/lab`, `/pharmacy`, `/patient/*`)
> 4. *(Optional)* Any live screenshots from `product-screenshots/` (`01`–`25`, e.g., `01-login-dark-aurora.png`, `04-dashboard-dark-lagoon.png`, `09-patient-health-card.png`, `10-patient-chart-timeline.png`, `13-lab-critical-inbox.png`, `14-pharmacy-safety-inbox.png`, `17-rx-allergy-cross-reactivity.png`, `19-chronic-care-plans.png`, `24-patient-family-care.png`, `25-patient-adherence-refills.png`) if your GPT session supports image attachments.

---

## COPY-PASTE PROMPT FOR GPT ASTRA 6.2 max

```text
You are a Principal Product Designer and Clinical UX Architect (Apple / Linear / Stripe / Epic-class standards).

I am giving you the complete architecture, route workflows, styling tokens (`globals.css`), and live React/Next.js UI source code for the Wumi Health Webapp (`app.wumihealth.com`, `wumi-platform/apps/hospital-web/`).

### YOUR MISSION
Audit the current visual design, layout, information architecture, and user flows of EVERY screen in the Wumi Health Webapp so that:
1. **Zero-Training Layman Usability:** A first-time doctor, receptionist, lab tech, pharmacist, or patient—with zero prior training or manual—can open any screen and immediately understand what to do, where to click, and what will happen next.
2. **Visual Calm & Purposeful Placement:** Every section, card group, tab, badge, button, and modal must earn its place. Flag anything that feels cluttered, repetitive, overly technical, hidden, poorly grouped, or visually noisy.
3. **World-Class Polish:** Preserve Wumi's 4-theme design system (Lagoon Ink dark, Clinic Paper light, Sky Clinical, Teal·Navy·Gold), WCAG 2.2 AA contrast, and `outExpo` motion rules in `00_MASTER_ENGINEERING_RULES.md`, while elevating hierarchy, spacing, grouping, plain-English copy, and progressive disclosure.

---

### COMPLETE WEBAPP SCREEN & WORKFLOW MAP (46 ROUTES)

#### A. Entry & Authentication Portal (5 routes)
- `/login`: Split-screen auth with `FRAG_AURORA` WebGL2 hero, email/password (`PasswordInput` with show/hide + Caps Lock indicator), collapsible Demo Accounts quick-fill drawer (strictly `WUMI_DEMO_MODE=true`), Forgot Password, and `← wumihealth.com` link.
- `/login/mfa`: 6-digit TOTP entry (`MfaCodeInput`), Account Switch, and Demo Authenticator live rotating TOTP card (demo mode only).
- `/login/forgot-password` & `/login/reset-password`: Password recovery flow.
- `/register`: Self-registration entry.

#### B. Clinic OS Shell & Persistent Chrome
- `shell.tsx` + `nav-links.tsx`: 248px left sidebar (role-filtered links), active organization/facility switcher, live facility clock pill (`live-clock.tsx`), Notification Bell (`notification-bell.tsx` with Critical Lab Alert Acknowledge), global `Cmd+K` Command Palette (`command-palette.tsx`), `?` Keyboard Shortcuts modal (`shortcuts-help.tsx`), and 4-theme picker (`theme-toggle.tsx`).

#### C. Role Workspaces & Analytics
- `/` (`page.tsx` -> `workspaces/*`): Role-adaptive home screen (`admin-workspace`, `doctor-workspace`, `nurse-workspace`, `lab-workspace`, `pharmacist-workspace`, `super-admin-workspace`).
- `/dashboard`: Top-level `Analytics` hub with `7D / 14D / 30D / 90D` timeframe switcher (`timeframe-switcher.tsx`), 14-day grouped bar chart (appointments vs. encounters), Lab & Pharmacy SLA radial gauges, revenue & Wumi Rails 2.5% take breakdown, and consent/audit governance metrics.

#### D. Front Desk, Intake & Scheduling
- `/reception`: Patient lookup by CNIC / App ID / Name + **Live Camera & USB Zero-PHI QR Health Card Scanner** (`qr-card-scanner.tsx`).
- `/reception/register`: New patient registration + QR health card / claim-code issuance.
- `/queue`: Live outpatient queue with Today / Tomorrow / `?date=` switcher.
- `/schedule`: Appointment booking & slot calendar passing `?date=` to `/queue`.

#### E. Clinical Care & Electronic Health Record (EHR)
- `/worklist`: Clinician active patient queue, Cancel Order, QR scanner, and **Provider Badge QR Modal** (`provider-badge-modal.tsx`).
- `/patients/[id]`: **Core 2-column EHR Chart** (most complex screen in the app):
  - Top Patient Banner: Identity, App ID `CopyButton`, consent status pill, **Consent & Emergency Break-Glass Modal** (`consent-breakglass-modal.tsx`), and Print A4 Summary (`print-button.tsx`).
  - Left/Main Column: `VitalsTrendStrip` (BP, HR, SpO2, Temp), SOAP Encounter form with `SoapQuickFill` templates, ICD-10 coded diagnosis, Lab & Pharmacy facility routing, e-Prescribing with real-time `PrescriptionSafetyPreview` (allergy cross-reactivity & duplicate therapy), plus **Longitudinal Patient Timeline** (`patient-timeline.tsx` with `All / Encounters / Vitals / Labs / Rx / Consent` filter pills).
  - Right/Sub-panels: Clinical Referrals (`clinical-referral-modal.tsx`), Chronic Care Plans (`care-plans-panel.tsx` + `care-plan-modal.tsx`), WHO/EPI Immunizations (`immunizations-panel.tsx` + `immunization-modal.tsx`), Digital Medical Certificates (`certificates-panel.tsx` + `certificate-modal.tsx`), and Patient Care Messages (`care-messages-thread.tsx`).
- `/visits/[id]`: Individual encounter detail view.

#### F. Diagnostics, Pharmacy & Financial Rails
- `/lab` & `/lab/[orderId]`: Lab worklist with SLA turnaround (`TAT`) & priority highlights, `CriticalAckBanner` (Critical/Abnormal analytes + 1-click Acknowledge), Hold/Reject actions, step-up `<PasswordInput />` result release, Released Results History, and A4 print report.
- `/pharmacy`: Clinical Safety Posture banner, **CLINICAL HARD-STOP · DISPENSE BLOCKED** cards for contraindicated pairs, 2-step Major Interaction override checklist + step-up `<PasswordInput />`, Hold/Decline, and Prescription Refill Requests (`refill-requests-panel.tsx`).
- `/billing`, `/billing/[id]`, `/billing/[id]/receipt`: Facility invoicing, non-PHI CSV export + A4/80mm thermal receipt printing (`billing-export-controls.tsx`).
- `/rails`: Wumi Rails (`/rails?view=batches`) daily Settlement Batches (`STL-YYYY-MM-DD`: Gross Collections, 2.5% Wumi Rails Fee, Net Payout, Reconciliation Status) + CSV/A4 statement export.

#### G. Verification, Governance & Organization Admin
- `/verify`: Authenticated Zero-PHI Digital Medical Certificate QR/code verification portal (`WMC-*`).
- `/operations`: Emergency Break-Glass Review Queue & operational oversight.
- `/merge`: Duplicate patient record merge tool.
- `/staff` & `/staff/[userId]`: Staff directory, invite codes, Role Permission Catalog, and step-up password-gated per-user permission overrides.
- `/onboarding/register-organization` & `/platform`: New clinic/organization onboarding and platform-level org approval queue.
- `/sessions` & `/outbox`: Active device sessions and offline/outbox sync monitor.

#### H. Patient Web Portal (13 routes across 3 sidebar groups in `patient-shell.tsx` + `patient-nav-links.tsx`)
- **Health:**
  - `/patient`: Health Insights (vitals switcher, care plans, upcoming visits, alerts).
  - `/patient/card`: Scannable Zero-PHI QR Health Card + CNIC Reveal (`cnic-reveal.tsx`).
  - `/patient/records`: Medical Timeline + HL7 FHIR R4 export + Certificates, Immunizations, Care Plans, Referrals cards.
  - `/patient/reports`: Lab Reports.
  - `/patient/medications`: Active Medications & Refill Requests / Adherence (`patient-refills-and-adherence.tsx`).
- **Care & Billing:**
  - `/patient/appointments`: Appointment booking (`appointment-booking-form.tsx`) & history.
  - `/patient/messages`: Care Messages thread with clinicians.
  - `/patient/family`: Family & Dependent Profiles + Proxy Care Delegation (`family-care-panel.tsx`, `dependent-modal.tsx`).
  - `/patient/billing`: Invoices & Receipts.
- **Privacy & Account:**
  - `/patient/consents`: Consents & PIN-gated Vault (grant/deny/revoke per provider & record category).
  - `/patient/access-history`: "Who Viewed My Record" immutable audit log.
  - `/patient/profile`: Profile & Claim Code.
  - `/patient/security`: Security & Sessions.

---

### AUDIT CRITERIA (CHECK EVERY SCREEN AGAINST ALL 6)
1. **Zero-Training Layman Clarity:** Does a non-technical doctor, receptionist, or patient know the #1 primary action on the screen within 2 seconds? Are technical/internal labels (e.g., `Rails`, `Outbox`, `Break-Glass`, `pgTAP/RLS`, `TTL`, `FHIR`) explained in plain English or replaced with human labels?
2. **Information Architecture & Grouping:** On dense screens (especially `/patients/[id]`, `/lab/[orderId]`, `/pharmacy`, `/patient/records`, and `/`), are sections, tabs, accordions, and cards grouped by **clinical/user workflow order** rather than developer/migration order? Where should tabs or collapsible drawers replace vertical card sprawl?
3. **Visual Hierarchy & Purposeful Elements:** Identify every redundant badge, competing CTA button, inconsistent card style, cramped table, or decorative chip that adds cognitive load without helping the user act.
4. **Navigation & Wayfinding:** Audit the Clinic OS sidebar (`nav-links.tsx`), Patient Portal 3-group sidebar (`patient-nav-links.tsx`), `Cmd+K` palette, and breadcrumbs. Are there dead ends, confusing route names, or missing back-links?
5. **Forms, Modals & Safety Friction:** Audit multi-step forms (SOAP encounters, e-prescribing safety preview, step-up password gates, consent/break-glass modal, refill requests). Is constructive friction (like contraindication hard-stops) unmistakable, while routine data entry feels effortless?
6. **4-Theme & Responsive Parity:** Check for any cramped 390px mobile layouts, overflowing tables, or visual regressions across Lagoon Ink, Clinic Paper, Sky Clinical, and Teal·Navy·Gold.

---

### REQUIRED OUTPUT FORMAT
Structure your audit in **4 concrete sections**:

1. **Executive UX Verdict (Top 10 Highest-Impact Fixes):** Ranked by user impact (layman comprehension + visual cleanliness), naming the exact route and component.
2. **Navigation & Information Architecture Redesign:** Proposed cleaner sidebar groupings, plain-English label renames (if needed), and `/patients/[id]` + `/patient/records` tab/section consolidation.
3. **Screen-by-Screen Visual & Workflow Audit Table:** Cover every route group (A through H above) with columns:
   `Screen / Route` | `What Confuses a Layman Today` | `Clutter / Redundant Elements to Remove or Merge` | `Exact Proposed Layout, Tabs & Button Hierarchy` | `Plain-English Microcopy Fix`
4. **Implementation-Ready UI Refactor Plan:** Concrete, file-by-file change list (`src/app/...`, `src/components/...`) that preserves all existing Server Actions, Supabase RPC contracts, `data-testid`s, WCAG 2.2 AA contrast tokens, and `00_MASTER_ENGINEERING_RULES.md`.
```
