# WUMI HEALTH OS — "THE FINAL BOSS" FULL-CITY MULTI-FACILITY LIVE-CHROME SIMULATION SPECIFICATION

> **Baseline:** `wumi-health@362d3f5` (`317` SQL migrations · `160+` pgTAP suites · `454+` `api_*` RPCs) · `wumi-platform@aea15a9` (`116` Web UI pages · `15` API/route handlers · `83` Server Action modules) · `wumi-health-launchpad` (`wumihealth.com`)  
> **Target Deployment:** December 12, 2026 Pilot Launch  
> **Scope:** Full-City Multi-Organization Ecosystem (**6 Independent Organizations · 8 Live Facilities · 28 Concurrent Live-Chrome Personas · 5 Live Concurrency Races · 4 Viewports · 4 Visual Themes**)

---

## SECTION 0 — SUPREME END GOAL & THE FOUR ULTIMATE VERDICT QUESTIONS

### 0.1 Why This Is "The Final Boss"
Single-hospital testing only proves that one clinic's isolated rooms work. **Wumi Health's entire thesis is that healthcare is an interconnected ecosystem**—a patient sees a solo GP in the evening, gets blood drawn at an independent lab network, visits a multi-doctor family clinic, gets admitted to a general hospital, fills prescriptions at an external neighborhood pharmacy, and sees an independent dentist—all anchored to **one canonical, patient-held, consent-governed medical record**.

**The End Goal of This Simulation:**
> **Deploy and operate a full-scale, live, multi-organization city healthcare ecosystem ("The Final Boss") inside concurrent real Chrome browser sessions—NOT code tests, NOT headless DOM assertions, NOT SQL shortcuts—to push Wumi Health OS to its absolute functional, workflow, concurrency, security, tenant-isolation, UI, and UX limits, visually verifying EVERY action via screenshot inspection, until ZERO defects remain and we can prove with visual evidence whether Wumi truly works end-to-end for:**
> 1. **THE PATIENT** (one seamless life record, full consent/vault sovereignty, zero dead ends across 6 organizations)
> 2. **THE PROVIDERS** (solo doctors, multi-doctor clinics, hospitals with ED/IPD/MAR/handover, dental studios, and allied rehab)
> 3. **THE DIAGNOSTIC LABS** (in-house hospital labs AND independent multi-branch diagnostic labs with home collection, rejections, critical alerts, and amendments)
> 4. **THE PHARMACIES** (in-house hospital dispensaries AND external competing retail pharmacies catching cross-facility drug interactions, managing holds, inventory lots, recalls, and refills)

---

### 0.2 The Seven Iron Laws of "The Final Boss"
1. **LIVE CHROME BROWSER SESSIONS ONLY (ZERO CODE-TEST SUBSTITUTES):**
   - Unit tests, `pgTAP`, `eslint`, and headless assertions count for **0%** of this sign-off.
   - Every role operates its own isolated, live Chrome browser profile/context with real clicks, typing, dropdowns, file uploads, Mailpit email verification, Back/Forward navigation, and print previews.
2. **ACTION -> SCREENSHOT -> VISUAL AUDIT -> CROSS-ROLE CONFIRMATION:**
   - Every navigation, form fill, submit, toggle, cancellation, decline, hold, switch, or modal MUST produce a timestamped PNG screenshot (`shots/FB-XX-NNN-<persona>-<action>.png`), immediately visually inspected via image reading for:
     - Any red/yellow error banner (`request_failed`, `could not be loaded`, `not_authorized`, raw SQL/Postgres codes),
     - Any clipped button, input, date, or patient/doctor name inside a card or narrow container,
     - Any `0px`-padding flush text touching borders, overlapping labels, or horizontal overflow (`scrollWidth > clientWidth`),
     - Expected state transitions AND **visual verification inside the receiving role's Chrome window** (even across different organizations!).
3. **ZERO CONSOLE & NETWORK ERROR TOLERANCE:**
   - Attach browser console + network listeners to every Chrome session. Any uncaught `console.error`, React hydration mismatch, unhandled rejection, or unexpected HTTP `5xx`/`4xx` response (outside intentional negative/security probes) is logged as an automatic defect.
4. **STRICT MULTI-TENANT & CROSS-ORG ISOLATION:**
   - Every organization is a hostile neighbor to every other organization unless explicit patient consent, active encounter, or valid cross-facility workflow connects them. Actively tamper with URLs, facility cookies, and IDs across all 6 orgs in Chrome to prove zero cross-tenant leakage.
5. **100% REVERSAL, MISTAKE & EDGE-CASE COVERAGE:**
   - Every creation action MUST be paired with its negative/reversal twin in live Chrome: Book -> Reschedule -> Cancel -> No-Show; Order -> Cancel; Accession -> Reject -> Recollect; Release -> Amend; Prescribe -> Contraindicated Decline -> Major Override -> Operational Hold -> Resume; Refill -> Cancel -> Approve; Invoice -> Partial -> Full -> Void; Cert -> Verify -> Revoke -> Re-Verify; Consent -> Decline -> Grant -> Edit -> Atomic Revoke -> Break-Glass -> Revoke All; Admit -> Premature Discharge Block -> Med Rec -> Discharge; Invite -> Override Deny -> Clear -> Terminate.
6. **REAL PARALLEL CONCURRENCY COLLISIONS:**
   - Execute 5 genuine simultaneous multi-browser race conditions (3 patients clicking the exact same slot, 2 competing pharmacies claiming the same e-Rx, 2 lab branches claiming the same order, 2 doctor tabs saving the same note, 2 billing clerks paying the same invoice).
7. **FIX -> REBUILD -> RE-EXECUTE -> AFTER-SCREENSHOT MANDATE:**
   - Any functional, security, or visual defect spotted in a screenshot MUST be fixed at its root cause (obeying `07-UI-UX-BRAND-MOTION-AND-PARITY-RULES.md`), rebuilt, re-tested live in Chrome, and closed with a verified **AFTER** screenshot.

---

## SECTION 1 — VERIFIED SYSTEM BASELINE (`HEAD` SURFACE)

| Layer | Exact Verified Scope | Critical Newly Shipped Surfaces (`0309–0320` / Matrix R2) Included in Final Boss |
|---|---|---|
| **Database & Security Kernel** (`wumi-health@362d3f5`) | `317` migrations · `230+` domain & `authz` tables · `136+` RLS policies · `454+` `api_*` RPCs · 12 explicit `authz.*` RLS helper grants (`0270`) · zero `STABLE` rate-limited RPCs (`362d3f5`) | Non-trivial Vault PIN rejection (`0309`), `WMH-...` App ID lookup (`0310`), `summary_can_write` (`0311`), consent timeline titles (`0312`), break-glass expiry (`0313`), facility-attributed access history (`0314`), adolescent proxy intake confidentiality (`0315`), Lab Admin staff invites (`0316`), dental capability & platform dental switch (`0317`/`0319`), service price list (`0318`), practitioner resubmit draft (`0320`) |
| **Web Platform** (`wumi-platform@aea15a9`) | **`116` UI pages** (`page.tsx`) · **`15` Route Handlers** (`route.ts`) · **`83` Server Action modules** (`~225` exported actions) | Brand-new `/billing/prices` service catalog, lab admin & solo-dental owner staff invites, narrow `1024×768` booking layout fix, directory 404 hygiene, invite-code redirect, caregiver lock copy, instant feedback on every press, retry UI |
| **Public Site & Constitution** | `wumihealth.com` · `app.wumihealth.com` · `07-UI-UX-BRAND-MOTION-AND-PARITY-RULES.md` | 4 Themes (`Lagoon Ink`, `Clinic Paper`, `Sky Clinical`, `Teal · Navy · Gold`), `#000000`-on-`#FFFFFF` QR quiet zones, `tabular-nums`, zero `.vercel.app` URLs, zero PHI in URLs/logs |

---

## SECTION 2 — THE LIVE CITY-SCALE MULTI-FACILITY TOPOLOGY (6 ORGS · 8 FACILITIES)

```mermaid
flowchart TB
    PAT["CANONICAL PATIENT RECORD<br/>(Global CNIC Blind-Index + WMH App ID + Consent/Vault Engine)"]

    subgraph ORG1["ORG-1: Al-Shifa Pilot General Hospital"]
        F1A["F1A · Main Hospital (hospital)<br/>ED · ICU · Ward · OPD · MAR · Handover · Billing · Rails"]
        F1B["F1B · Hospital Lab (lab)<br/>Internal STAT & Inpatient Diagnostics"]
        F1C["F1C · Hospital Pharmacy (pharmacy)<br/>In-House Dispensary & Ward Supply"]
    end

    subgraph ORG2["ORG-2: Margalla Family Medical Center"]
        F2["F2 · Multi-Doctor Clinic (clinic)<br/>GP · Pediatrics · Allied Rehab · Walk-Ins · Billing"]
    end

    subgraph ORG3["ORG-3: Dr. Ayesha Khan Evening Clinic"]
        F3["F3 · Solo Doctor Practice (clinic)<br/>Onboarded via /join/doctor · Shared Clinician w/ F1A!"]
    end

    subgraph ORG4["ORG-4: Pearl Dental Studio"]
        F4["F4 · Standalone Dental Clinic (dental)<br/>Onboarded via /join/dentist · Chairs · Odontogram · Lab Cases"]
    end

    subgraph ORG5["ORG-5: Capital Diagnostics Network"]
        F5A["F5A · F-8 Main Lab (lab)<br/>Public Menu · Analyzer Policies · Amendments"]
        F5B["F5B · G-9 Collection Center (lab)<br/>Home Collection · Specimen Accession & Recollection"]
    end

    subgraph ORG6["ORG-6: CityCare Retail Pharmacy"]
        F6["F6 · External Retail Pharmacy (pharmacy)<br/>Cross-Org e-Rx Claims · Cross-Org DDI Safety · Lots & Recalls"]
    end

    PAT <-->|"Consent / Active Visit / Break-Glass"| F1A & F2 & F3 & F4
    F1A & F2 & F3 -->|"Digital Lab Orders & Home Bookings"| F5A & F5B & F1B
    F1A & F2 & F3 -->|"Masked Digital e-Rx Queue"| F6 & F1C
    F5A & F5B & F1B -->|"Critical Alerts & Released/Amended Reports"| PAT
    F6 & F1C -->|"Cross-Org DDI Checks & Dispense History"| PAT
```

### Facility Roster & Strategic Purpose
| Org ID | Organization Name | Facility ID & Type | Why This Facility Exists in "The Final Boss" |
|---|---|---|---|
| **ORG-1** | **Al-Shifa Pilot General Hospital** | `F1A` (`hospital`), `F1B` (`lab`), `F1C` (`pharmacy`) | Full multi-department hospital: ED, ICU/Ward beds, MAR, SBAR handover, discharge med-rec gate, write-freeze blast-radius test, Rails ledger, quality `<5` vs `>=5` cohort test, comms/voice/automations. |
| **ORG-2** | **Margalla Family Medical Center** | `F2` (`clinic`) | Independent multi-doctor outpatient + rehab clinic. Prescribes Day-1 Simvastatin (setting up the cross-org DDI trap!), tests walk-in duplicate merge across orgs, and serves as hostile tenant isolation check against ORG-1. |
| **ORG-3** | **Dr. Ayesha Khan Evening Clinic** | `F3` (`clinic`) | Solo physician onboarded via `/join/doctor` + `/practice/setup`. **Dr. Ayesha holds memberships at BOTH `F1A` and `F3`**—proving `switchFacility` (`wumi_active_org`) wipes all selection cookies and never leaks Hospital charts into Solo Clinic! |
| **ORG-4** | **Pearl Dental Studio** | `F4` (`dental`) | Standalone multi-chair dental studio onboarded via `/join/dentist` + `/platform` dental capability switch (`0317`/`0319`). Tests solo-dental owner invites, joint chair+dentist+assistant scheduling, odontogram, imaging, AI scribe, dental lab cases, billing & stock. |
| **ORG-5** | **Capital Diagnostics Network** | `F5A` (`lab` Main), `F5B` (`lab` Collection Branch) | Independent multi-branch lab network. Tests Lab Admin inviting staff (`0316`), public `/find-care/labs`, home-collection booking, cross-org orders from `F2`/`F3`, branch-to-branch claim race, specimen rejection & recollection, critical alerts, and post-release amendments. |
| **ORG-6** | **CityCare Retail Pharmacy** | `F6` (`pharmacy`) | External competing community pharmacy. Races `F1C` Hospital Pharmacy to claim an open e-Rx, catches **cross-organization Contraindicated DDI** (Simvastatin from `F2` + Clarithromycin from `F1A`), handles operational holds, lot/expiry quarantine, refills, and shift reconciliation. |

---

## SECTION 3 — THE 28 AUTONOMOUS LIVE-CHROME PERSONAS

### 3.1 The 18 Staff & Platform Agents (Isolated Chrome Profiles · AAL2 TOTP Mandatory)
1. **`SA-01` Tariq Mahmood** (Super Admin · `/platform`): Zero-trust regulator—rejects incomplete org/practitioner applications on first pass to prove rejection reasons & `0320` resubmission drafts, toggles dental capability switch (`0319`), validates/publishes/withdraws catalogs, moderates all 6 org listings.
2. **`HA-1` Dr. Kamran Siddiqui** (Hospital Admin · `F1A`): Registers ORG-1 (`F1A`/`F1B`/`F1C`), configures ICU/Ward beds, executes the **Write-Freeze Blast-Radius Drill**, audits Break-Glass overrides, oversees `/operations/quality`, `/automations`, `/security-report`.
3. **`CA-1` Nadia Malik** (Hospital Ops/Billing Admin · `F1A`): Configures `/billing/prices`, manages staff invites/overrides/termination, handles partial/full/void invoices & `/rails`, executes cross-org duplicate pointer merge on `/merge`, manages `/operations/communications` & `/voice`.
4. **`REC-1` Bilal Hussain** (Hospital Front Desk · `F1A`): High-speed walk-in intake, CNIC & `WMH-...` App ID lookup (`0310`), desk claims, availability hours, no-shows, cancellations, two-identifier check-in (`1280×800`, `1024×768`, `375×812`).
5. **`NURSE-1A` Sister Saima** & **`NURSE-1B` Brother Tariq** (ED & Ward Shift Nurses · `F1A`): Two distinct nurses to test real **outgoing -> dispute -> corrected -> incoming acknowledge** SBAR shift handover, rooming vitals, ED triage/escalation, and MAR doses.
6. **`DOC-SHARED` Dr. Ayesha Khan** (Consultant Physician at `F1A` **AND** Solo Owner at `F3`): **The Multi-Facility Stress Agent.** Works mornings at `F1A`, switches via Facility Switcher to `F3` evenings, tests `A06` autocomplete across all 5 specialty packs, 2-tab `encounter_conflict`, Break-Glass, certificates, and addenda.
7. **`CA-2` Asma Raza** (Clinic Admin · `F2` Margalla Family): Separate org admin—runs `/billing/prices`, invites `REC-2`, `DOC-2`, `REHAB-2`, tests `< 5` quality cohort suppression, and serves as our **Adversarial Cross-Org URL Tamperer** attempting to access `ORG-1` URLs!
8. **`REC-2` Waqas Ahmed** (Clinic Receptionist · `F2`): Registers walk-ins, books `F2` slots, tests availability editor at `1024×768` & `375×812`.
9. **`DOC-2` Dr. Salman Aziz** (Family Physician · `F2`): Prescribes Day-1 **Simvastatin 40mg** to `PAT-HERO` (planting the cross-org DDI trap!), orders external labs to `ORG-5`, refers to `REHAB-2`.
10. **`REHAB-2` Zainab Farooq** (Physiotherapist · `F2`): Creates PT plans, consumes visit entitlements, records plateau & return referral to `DOC-2`.
11. **`DENT-4` Dr. Omar Qureshi** (Solo Dental Owner · `F4` Pearl Dental): Onboards via `/join/dentist`, invites `DENT-REC-4` & `DENT-ADM-4`, uses odontogram, imaging, AI scribe, staged plans, dental lab cases.
12. **`DENT-REC-4` Hira** & **`DENT-ADM-4` Salman** (Dental Reception & Admin · `F4`): Operatory chairs/assistants, waitlist add/dismiss, stage billing, `/billing/prices`, daily cash reconciliation, dental stock lots.
13. **`LAB-ADM-5` Dr. Faisal** (`F5A`/`F5B` Capital Diagnostics): Uses migration `0316` to invite `LAB-TECH-5A` & `LAB-TECH-5B`, publishes `/lab/menu` + home-collection zones, step-up approves analyzer policies on `/lab/catalog`, executes post-release report amendments.
14. **`LAB-TECH-5A` Usman** (`F5A` F-8 Main) & **`LAB-TECH-5B` Kashif** (`F5B` G-9 Branch): Race each other to claim a lab order, process home-collection bookings, reject hemolyzed specimen, link recollection (`replaces`), trigger critical potassium alerts, step-up release.
15. **`LAB-TECH-1B` Sanaullah** (`F1B` Hospital In-House Lab): Verifies complete tenant isolation from `ORG-5` Capital Diagnostics while handling `F1A` inpatient STAT orders.
16. **`PHARM-1C` Farhan** (`F1C` Hospital Pharmacy) & **`PHARM-6` Amna Siddiqui** (`F6` CityCare External Retail Pharmacy): **Competing Pharmacies.** Race to claim the same open e-Rx, hit the **Cross-Org Contraindicated DDI hard-stop** (`F2` Simvastatin + `F1A` Clarithromycin), test Major DDI coded overrides, Operational Hold + stock receipt + resume, lot recall quarantine, refills, and shift reconciliation.

### 3.2 The 10 Realistic Patient Agents (Desktop `1440×900`, Tablet `1024×768`, Mobile `375×812`)
1. **`PAT-HERO` (Zara Tariq, 31 — THE CROSS-CITY HERO PATIENT · Mobile `375×812` + Desktop):** Touches **ALL 6 ORGANIZATIONS** in one continuous life journey (Discovery -> `F3` Solo Clinic -> `F5` Independent Lab -> `F2` Family Clinic -> `F1A` Hospital ED/IPD -> `F6` External Pharmacy cross-org DDI save -> `F4` Dental Studio -> Granular Consent/Vault/Break-Glass/FHIR Export).
2. **`PAT-02` (Haji Abdul Rehman, 67 — Cross-Org Walk-In Duplicate & Claim Tester):** Walk-in at `F2` (no phone, CNIC X) + walk-in at `F1A` (with phone, CNIC X) -> duplicate merge -> tests `"That's not me"`, then claims via 8-char code & verifies unified multi-org history.
3. **`PAT-03` (Mariam, 38 — Family Proxy Mother + 6yo Child + 16yo Adolescent):** Tests dependent creation, proxy booking, proxy grant/revoke, AND **Adolescent Confidentiality Lock (`0315`)** across records & combined proxy intake!
4. **`PAT-04` (Hamza, 34 — Privacy Hawk & Security Stress Tester):** Tests trivial Vault PIN refusal (`123456`/`000000` -> blocked!), strong Vault PIN lock/unlock, QR card rotation (`regenerateCardToken` verified at TWO different orgs), scoped consent edit, Atomic Revoke, Revoke All, and Break-Glass audit alert.
5. **`PAT-05` (Adeel, 52 — Acute ED -> Ward -> ICU -> MAR -> Discharge Patient at `F1A`):** Full hospital inpatient lifecycle including blocked premature discharge before med reconciliation.
6. **`PAT-06` (Sana, 41 — Dental Self-Service, Estimate & Crown Case Patient at `F4`):** Online dental self-service book/move/cancel, WhatsApp reminders, approve Stage 1 / decline Stage 2, delayed lab case + chair reassignment.
7. **`PAT-07` (Tariq, 58 — Chronic Polypharmacy, Refills & PT Rehab Patient at `F2` & `F6`):** Daily adherence logs, refill request + cancel + approve, PT rehab plan -> entitlement consumption -> plateau & return referral.
8. **`PAT-08` (Imran, 24 — Chaotic Mobile Racer & Adversarial Prober · `375×812`):** Races `PAT-HERO` and `PAT-09` for the exact same slot, double-clicks submits, hits Back mid-form, resets password via Mailpit, probes every staff/platform URL, tests all 4 themes & post-logout Back button.
9. **`PAT-09` (Nadia, 27 — Third Slot-Race Competitor + OTP/In-Person Claim + Quality Cohort Contributor):** Tests OTP claim, in-person desk claim (`/reception/claims`), 3-way appointment slot collision, and pushes `F1A` feedback count over `>= 5`.
10. **`PAT-10` (Bilquis, 60 — Lab Self-Booker & Cancellation Tester):** Books & cancels lab visits at `F5A`/`F5B`, tests `decline` and `no_show` booking outcomes, verifies clean patient billing & report attachments.

---

## SECTION 4 — THE 16-PHASE "FINAL BOSS" END-TO-END RUNBOOK (`FB-00` TO `FB-15`)

> **Every phase below executes live in Chrome. Every step produces a screenshot that is visually inspected before moving to the next step.**

### `FB-00` — City Genesis: Standing Up All 6 Organizations & 8 Facilities from Zero
1. Register **ORG-1** (Al-Shifa Hospital + `F1A`/`F1B`/`F1C`), **ORG-2** (Margalla Family Clinic `F2`), **ORG-5** (Capital Diagnostics `F5A` + `F5B`), and **ORG-6** (CityCare Pharmacy `F6`) via `/register` -> Mailpit -> `/onboarding/register-organization`.
2. **`SA-01` Rejection & Resubmission Gate:** `SA-01` rejects ORG-1 on first pass with a missing-document reason -> `HA-1` sees rejection copy, fixes & resubmits -> `SA-01` approves all 4 orgs on `/platform`.
3. **Solo Practitioner Genesis & `0320` Resubmit Gate:** `DOC-SHARED` onboards **ORG-3 (`F3`)** via `/join/doctor` -> all 7 steps of `/practice/setup/[step]`; `DENT-4` onboards **ORG-4 (`F4`)** via `/join/dentist` -> `/practice/setup/[step]`. `SA-01` rejects one specialty claim -> practitioner verifies rejection on `/practice/setup/status`, edits draft (`0320`), resubmits -> `SA-01` approves both.
4. **Platform Governance:** `SA-01` enables dental capability switch (`0317`/`0319`) for `F4`, tests `/platform/feature-flags`, runs `/platform/catalog-import` (malformed CSV dry-run error -> valid publish -> test withdrawal), and moderates/approves all 6 public profiles on `/platform/directory-moderation`.
5. **Public Discovery Proof:** Open an unauthenticated Chrome tab -> verify `/find-care`, `/find-care/labs`, `/hospitals/[slug]`, `/clinics/[slug]`, `/doctors/[slug]`, `/dentists/[slug]`, `/labs/[slug]` all render cleanly with real profiles, and a bogus slug returns clean 404 hygiene!

### `FB-01` — Multi-Org Hiring, Lab/Dental Owner Invites & Multi-Facility Dual Membership
1. **`CA-1` (`F1A`), `CA-2` (`F2`), `DENT-4` (`F4` solo-dental owner!), and `LAB-ADM-5` (`F5A` via `0316`!):** Invite all remaining 14 staff accounts via `/staff` (`createStaffInvite`).
2. **Dual-Org Clinician Binding:** `CA-1` invites `DOC-SHARED` (who ALREADY owns `F3` Solo Clinic!) into `F1A` Hospital -> `DOC-SHARED` accepts invite -> verify `DOC-SHARED`'s header Facility Switcher now cleanly lists **both** `Al-Shifa Pilot General Hospital` AND `Dr. Ayesha Khan Evening Clinic`!
3. **Invite-Code Redirect & AAL2 TOTP Enrollment:** Every staff agent accepts invite, enrolls TOTP MFA, logs in through `/login/mfa`, and screenshots their tailored `/` & `/dashboard` (`7D/14D/30D/90D`).
4. **RBAC Override & Termination Test:** On `F1A` float nurse, `CA-1` tests `grant`, then `deny` (proving deny wins), `clearStaffOverride`, `changeStaffRole`, and `endStaffAccess` -> immediately refresh terminated user's Chrome tab and prove instant lockout!

### `FB-02` — Full-City Operational Readiness & Service Price Lists (`/billing/prices`)
1. **Service Price Lists (`0318`):** `CA-1` (`F1A`), `CA-2` (`F2`), `DOC-SHARED` (`F3`), and `DENT-ADM-4` (`F4`) each configure distinct facility price lists on `/billing/prices` (OPD consult, follow-up, ECG, crown stage, PT session) -> verify zero price leakage between facilities!
2. **Scheduling Hours & Resources:** Configure weekly booking hours on `/schedule/availability` for `DOC-SHARED` at `F1A` (Mornings `09:00–13:00`) AND separately at `F3` (Evenings `17:00–21:00`), plus `DOC-2` at `F2`. Verify mobile `375×812` & tablet `1024×768` layouts.
3. **Dental, Lab, Pharmacy & Hospital Setup:** `F4` adds 3 operatory chairs + assistants + dental stock; `F5A`/`F5B` publish `/lab/menu` + F-8/G-9 home-collection zones + step-up approved analyzer policies on `/lab/catalog`; `F1B` sets internal lab catalog; `F1C` & `F6` receive initial drug stock lots on `/pharmacy/inventory`; `F1A` configures Ward Beds 1–4 + ICU Beds 1–2 on `/operations/inpatient`.

### `FB-03` — All 6 Patient Onboarding Paths & Cross-Org Duplicate Identity Unification
1. **`PAT-HERO`** registers on `/register` (mobile `375×812`) -> Mailpit -> `/patient/welcome` -> new profile -> completes `/patient/health-history` (ICD/SNOMED/RxNorm search, 1 skipped section, submitted) -> confirms `/patient/profile?section=medical` read-back.
2. **Cross-Org Walk-In Duplicate & Merge (`PAT-02`):** `REC-2` registers `PAT-02` as walk-in at `F2` (CNIC X, no phone) -> `REC-1` registers `PAT-02` at `F1A` -> verify duplicate detection warning -> `CA-1` executes human-reviewed merge on `/merge` -> `PAT-02` registers online, tests `"That's not me"`, then claims via 8-char code -> verify encounters from **BOTH `F2` and `F1A`** unify seamlessly!
3. **OTP Claim, In-Person Desk Claim & Finish Later:** `PAT-09` exercises `requestClaimOtp`/`claimWithOtp` AND `requestInPersonClaim` -> `REC-1` verifies on `/reception/claims`; `PAT-04` tests `finishLater` -> completes `/patient/profile` + Emergency Contact.
4. **App ID (`0310`) & Cross-Org QR Card Rotation:** `PAT-04` screenshots `/patient/card` -> both `REC-1` (`F1A`) and `REC-2` (`F2`) look up `PAT-04` via `WMH-...` App ID (`0310`) -> `PAT-04` clicks `"Regenerate QR card token"` -> verify the **old QR token fails closed at BOTH `F1A` and `F2`**, while the new token resolves cleanly!

### `FB-04` — THE HERO CROSS-CITY PATIENT JOURNEY (Part 1: Discovery -> `F3` Solo Clinic -> `F5` Independent Lab Network)
1. **Symptom Checker & Care Discovery (`PAT-HERO` on `375×812`):** Tests red-flag chest pain emergency hard-stop on `/patient/symptom-check` -> restarts with `"None of these"` -> completes `/patient/find-care` -> discovers `DOC-SHARED` at **`F3` Evening Clinic** on `/doctors/[slug]` -> books evening slot -> shares symptom summary!
2. **Reschedule & Live Calendar Sync:** `PAT-HERO` moves appointment on `/patient/appointments/move/[id]` -> verify old slot returns clickable and new slot turns amber `BOOKED` on BOTH `PAT-HERO` and `F3` `/schedule`.
3. **Evening Visit at `F3`:** `DOC-SHARED` (switched to `F3`) checks in, reconciles `PAT-HERO`'s health history (`Confirm`, `Correct`, `Not relevant`), uses `A06` autocomplete (`"denies chest pain"`, `"left wheeze"`), orders a **STAT Comprehensive Metabolic Panel** + cancels a mistaken CBC on `/worklist`, signs encounter, issues invoice from `F3` price list.
4. **Cross-Org Independent Lab Workflow (`F5A` & `F5B` Capital Diagnostics):**
   - `PAT-HERO` books a home-collection HbA1c via `/find-care/labs` -> `/patient/lab-tests/book` (and `PAT-10` books & cancels one + triggers `decline` & `no_show` on `/lab/bookings`).
   - `LAB-TECH-5B` (G-9 branch) confirms booking, accessions barcode `CAP-0001`, **rejects** sample as hemolyzed, and links recollection `CAP-0002` (`replaces`).
   - `LAB-TECH-5A` (F-8 Main Lab) claims order, tests `holdLabOrder`, tests invalid-unit refusal, enters **Critical Potassium `6.5 mmol/L`**, saves `PROVISIONAL` draft (visually confirm `PROVISIONAL` badge on `DOC-SHARED`'s chart!), then step-up **Sign & release**.
   - **Cross-Org Verification:** Confirm `DOC-SHARED` at `F3` receives critical alert on `/worklist/results` (acknowledges + logs follow-up), `PAT-HERO` sees released report on `/patient/reports`, AND `LAB-ADM-5` executes a formal **Post-Release Report Amendment** on `/lab/amendments` (visually verified in BOTH `DOC-SHARED` and `PAT-HERO` sessions, while `F1B` Hospital Lab sees **ZERO** trace of `ORG-5`'s order!).

### `FB-05` — THE KILLER CROSS-ORG PHARMACY SAFETY BOSS FIGHT (`F2` + `F1A` -> `F6` vs `F1C`)
1. **Planting the Cross-Facility Prescription:** `PAT-HERO` visits **`F2` (Margalla Family Clinic)** where `DOC-2` prescribes **Simvastatin 40mg** (dispensed cleanly at `F6` CityCare Pharmacy so it is an active dispensed medication on `PAT-HERO`'s longitudinal record!).
2. **Next-Day Prescription at a Different Organization:** `PAT-HERO` visits **`F1A` (Al-Shifa Hospital)** where `DOC-SHARED` (switched back to `F1A`) prescribes **Clarithromycin 500mg** (plus a Major-interaction pair for `PAT-07`).
3. **External Retail Pharmacy Intercept (`F6` CityCare):** `PHARM-6` opens `/pharmacy` (confirming drug names are masked before claim!), claims `PAT-HERO`'s Hospital prescription -> **CRITICAL SAFETY PROOF:** Wumi's DDI safety engine MUST detect the **cross-organization Contraindicated combination** (`F2` Simvastatin + `F1A` Clarithromycin), display the red **`Contraindicated combination · Dispensing blocked`** hard-stop, and block dispensing!
4. **Decline -> Replacement -> Major Override -> Operational Hold -> Refill:**
   - `PHARM-6` formally declines the contraindicated Rx (`declinePrescription` with clinical reason) -> `DOC-SHARED` sees the decline and prescribes safe replacement -> `PHARM-6` dispenses.
   - On `PAT-07`'s Major DDI script, `PHARM-6` selects coded clinical reason per finding + `aal2` step-up password -> dispenses.
   - `PHARM-6` places an out-of-stock script on **Operational Hold**, receives a new stock lot + tests **batch recall quarantine** on `/pharmacy/inventory`, resumes hold, and dispenses.
   - `PAT-07` logs daily medication adherence, requests 2 refills, cancels 1 duplicate refill, and `DOC-2`/`PHARM-6` processes the active refill; `PHARM-6` completes shift reconciliation on `/pharmacy/reconciliation`.

### `FB-06` — Full Hospital Acute Care: ED -> Ward -> ICU -> MAR -> Disputed Handover -> Discharge Gate (`F1A`)
1. `PAT-05` (and `PAT-HERO` emergency follow-up) arrives at `F1A` ED -> `NURSE-1A` triages on `/operations/inpatient/ed`, triggers escalation, reconciles intake meds, and sets disposition to Inpatient Admission.
2. `HA-1`/`NURSE-1A` admits `PAT-05` to General Ward Bed 1 on `/operations/inpatient`, then transfers to ICU Bed 1.
3. On `/operations/inpatient/mar`, `NURSE-1A` schedules 3 doses: Dose 1 **Administered**, Dose 2 **Held/Refused**, Dose 3 **Cancelled**.
4. **Two-Nurse Shift Handover:** `NURSE-1A` sends SBAR shift handover (`sendHandover`); `NURSE-1B` logs into their separate Chrome session, **Disputes** an ambiguous handover line (`acknowledgeHandover` with dispute reason), `NURSE-1A` clarifies, and `NURSE-1B` formally acknowledges!
5. **Mandatory Discharge Med-Rec Gate:** Attempt to discharge `PAT-05` BEFORE discharge medication reconciliation -> **visually verify fail-closed refusal!** Complete `reconcileMedications` on `/operations/inpatient/mar` -> retry discharge -> **visually verify clean discharge!**

### `FB-07` — Standalone Multi-Chair Dental Studio End-to-End (`F4` Pearl Dental Studio)
1. `PAT-06` & `PAT-HERO` test `/patient/appointments/self-service/[facility]/[task]` (`book`, `move`, `cancel`) and `/patient/appointments/whatsapp` opt-in preferences.
2. `DENT-REC-4` books joint Chair + Dentist + Assistant slot on `/schedule/dental`, adds a patient to **Waitlist** (`addDentalWaitlist`), and tests **Dismiss** (`dismissDentalWaitlist`).
3. `DENT-4` executes full dental visit on `/visits/[id]/dental`: Odontogram tooth charting (`recordDentalChartEntry`), link + void X-ray on `/imaging`, AI dental scribe draft on `/scribe`, 2-stage Crown plan + lab case on `/plan`.
4. `PAT-06` opens `/patient/dental`, acknowledges PKR cost estimate, **Approves Stage 1** (Crown), and **Declines Stage 2** (optional cosmetic veneer).
5. `DENT-4` manages crown lab case on `/schedule/dental/lab` (dispatch -> revise due time -> request remake -> mark received -> reassign fitting chair -> complete stage) and closes recall on `/schedule/dental/followups`.
6. `DENT-ADM-4` bills Stage 1 on `/billing/dental`, reconciles daily cash drawer on `/billing/dental/daily`, and deducts consumable lots on `/billing/dental/stock`.

### `FB-08` — Deep Outpatient Clinical Mechanics, Rehab, Certificates, Messaging & Conflict CAS (`F2` & `F3`)
1. Test **2-Tab Concurrent Draft Conflict (`encounter_conflict`)** in `DOC-2`'s Chrome window: save draft in Tab 1 -> attempt stale save in Tab 2 -> verify CAS refusal prevents silent overwrite.
2. Verify all 5 `A06` specialty autocomplete packs (`General practice`, `Pediatrics`, `Dental`, `OB/GYN`, `Internal medicine`) preserve denied (`"denies "`, `"no "`, `"without "`) and laterality (`"left"`, `"right"`, `"bilateral"`) qualifiers + Undo.
3. Execute full **Allied Rehab Loop (`F2`):** `DOC-2` refers `PAT-07` -> `REHAB-2` creates PT plan on `/visits/[id]/rehabilitation`, consumes session entitlements, logs clinical plateau + return referral -> `PAT-07` verifies referral card on `/patient/appointments`!
4. Execute **Care Messaging** (`DOC-2` <-> `PAT-07` on `/patient/messages`), **Medical Certificate Lifecycle** (`issueMedicalCertificate` -> `/verify` **VALID** -> `revokeMedicalCertificate` -> `/verify` **REVOKED**), **Post-Sign Addendum** (`/visits/[id]`), and **FHIR/JSON Export** (`/api/patients/[id]/export` & `/api/patients/me/export`).

### `FB-09` — Multi-Org Billing, Price Lists, Partial/Full/Void Invoices & 2.5% Wumi Rails Ledger
1. Issue invoices at **4 separate orgs** (`F1A`, `F2`, `F3`, `F4`) using lines from each facility's `/billing/prices`.
2. Execute **50% partial payment -> remaining 50% full payment** (`PARTIALLY PAID` -> `PAID`), plus **Void Invoice** with reason.
3. Verify `/rails` at each org accrues **exact 2.5% integer-paisa fees** in `tabular-nums` PKR with **zero cross-org financial leakage**.
4. Verify `/billing/[id]/receipt` print view AND confirm `PAT-HERO`'s `/patient/billing` displays all invoices across all 4 orgs cleanly with zero `(request_failed)` errors!

### `FB-10` — MULTI-FACILITY SWITCHER & ADVERSARIAL TENANT-ISOLATION GAUNTLET
1. **Facility Switcher Cookie-Wipe Proof (`DOC-SHARED`):** Open a `F1A` Hospital patient chart -> click Facility Switcher -> switch to `F3` Solo Clinic -> visually confirm ALL `F1A` patient/encounter/invoice selection cookies clear immediately, `/worklist`, `/schedule`, `/queue`, `/billing` reflect **100% `F3` data and 0% `F1A` data**!
2. **Hostile Cross-Org URL Tampering Matrix (Live Chrome):**
   - `CA-2` (`ORG-2`) directly visits `ORG-1`'s `/billing/[org1InvoiceId]`, `/staff/[org1StaffId]`, `/operations/inpatient` -> **MUST fail closed cleanly, 0 bytes leaked!**
   - `LAB-TECH-1B` (`F1B`) directly visits `ORG-5`'s `/lab/[org5OrderId]` -> **MUST fail closed!**
   - `DOC-2` (`F2`) directly visits `PAT-05`'s `/patients/[pat05Id]` (no consent, no `F2` visit) -> **MUST show Consent Gate only, ZERO clinical history leaked!**
   - `PAT-08` directly visits `/dashboard`, `/billing`, `/pharmacy`, `/lab`, `/platform` -> **MUST redirect/fail closed!**
3. **Facility Write-Freeze Blast-Radius Isolation:**
   - `HA-1` clicks **"Stop all writes"** (`setFreeze`) on `F1A` `/operations`.
   - Confirm `REC-1` at `F1A` can still READ `/queue` while booking on `F1A` `/schedule` fails closed (`facility_frozen`).
   - **SIMULTANEOUSLY** verify `REC-2` (`F2`), `DENT-REC-4` (`F4`), `LAB-TECH-5A` (`F5A`), and `PHARM-6` (`F6`) continue writing normally with **ZERO collateral impact**!
   - `HA-1` logs, acknowledges, resolves incident and unfreezes `F1A` -> verify `F1A` writes immediately recover!

### `FB-11` — Sovereignty Stress: Trivial Vault PIN Refusal, Scoped Consent, Atomic Revocation, Adolescent Lock & Break-Glass
1. **Non-Trivial Vault PIN (`0309`):** `PAT-04` tries setting Vault PIN `000000` and `123456` on `/patient/consents` -> **visually confirm fail-closed refusal!** Sets strong non-trivial 6-digit PIN -> locks a sensitive `F2` encounter/report in Vault -> verifies `DOC-2` cannot read vaulted items!
2. **Scoped Consent -> Edit -> Atomic Revoke -> Break-Glass -> Revoke All (`PAT-HERO` & `PAT-04`):**
   - `DOC-2` (`F2`) requests consent -> patient **Declines** (`declineConsentRequest`).
   - Patient grants 7-day scoped consent ONLY to `F1A` -> edits expiry -> triggers **Atomic Revoke** (`revokeSingleConsent`).
   - `DOC-SHARED` at `F1A` refreshes `/patients/[id]` -> **visually confirm longitudinal history is immediately fenced out!**
   - `DOC-SHARED` invokes **Emergency Break-Glass** (reason `>= 10` chars + password step-up) -> regains emergency view -> patient refreshes `/patient/access-history` and **visually confirms the exact facility-attributed (`0314`) Break-Glass Alert Banner** -> `HA-1` formally reviews Break-Glass on `F1A` `/operations`!
   - Patient tests **Revoke All** (`revokeAllConsents`) across all active org grants.
3. **Adolescent Confidentiality Lock (`0315`):** `PAT-03`'s 16yo dependent enables **Adolescent Confidentiality Lock** on `/patient/family` -> `PAT-03` tests viewing dependent records AND combined proxy intake -> **visually confirm zero restricted categories leak to parent proxy** and caregiver lock copy renders cleanly!

### `FB-12` — REAL PARALLEL MULTI-CHROME CONCURRENCY & RACE-CONDITION ARENA (5 LIVE RACES)
Run these 5 collisions using **simultaneous parallel actions across open Chrome windows**:
1. **Race 1 (3-Way Slot Collision):** `PAT-HERO`, `PAT-08`, and `PAT-09` click the exact same `10:00` slot at `F2` simultaneously -> **exactly 1 succeeds**, the other 2 receive `slot_taken` + `Alternative times` chips with zero 500 errors!
2. **Race 2 (Cross-Org Competing Pharmacy Claim):** `PHARM-1C` (`F1C` Hospital Pharmacy) and `PHARM-6` (`F6` External Pharmacy) click `"Claim prescription"` on the exact same open e-Rx simultaneously -> **exactly 1 claims it**, the loser fails closed cleanly without phantom duplication!
3. **Race 3 (Multi-Branch Lab Claim):** `LAB-TECH-5A` (`F5A`) and `LAB-TECH-5B` (`F5B`) click `"Claim order"` on the same `ORG-5` lab order simultaneously -> **exactly 1 claims it**!
4. **Race 4 (Encounter Draft CAS):** Two tabs of `DOC-SHARED` edit and save the same consultation -> `encounter_conflict` protects data integrity!
5. **Race 5 (Double-Payment Billing Race):** Two tabs of `CA-1` click `"Record full payment"` on the exact same issued invoice simultaneously -> **zero over-payment, zero duplicate 2.5% Wumi Rails ledger entry!**

### `FB-13` — Operations, Small-Cohort Suppression (`< 5` vs `>= 5`), Comms, Voice & Automations
1. **Small-Cohort Anonymity Gate:** Submit **3** patient feedbacks at `F2` (`/patient/feedback` with assisted follow-up checked) -> verify `F2` `/operations/quality` **suppresses aggregate stats (`< 5`)**. Submit **5** patient feedbacks at `F1A` -> verify `F1A` `/operations/quality` **cleanly displays aggregate metrics** + `upsertQualityIncident` works!
2. **Comms, Voice, Automations, Security & Outbox:** `CA-1` processes follow-ups on `/operations/communications` (`resolveHandoff`, `createFollowUp`, `completeFollowUp`), tests `/operations/communications/voice` (`refreshVoiceMonitor`, `routeVoiceCallback`), runs dry-run + confirmed sweep on `/operations/automations`, inspects `/operations/security-report` (verifying password/MFA/session events logged), and inspects `/outbox`.

### `FB-14` — EXHAUSTIVE UI / UX / 4-VIEWPORT / 4-THEME / PRINT / ACCESSIBILITY TORTURE SWEEP
Capture and visually audit every critical screen across **ALL 4 Viewports** and **ALL 4 Themes**:
- **4 Viewports:** `1440×900` (Desktop) · `1280×800` (Laptop) · **`1024×768` (Clinic Tablet — strict check on booking dates, selected names, `"Find slots"`, and tables!)** · **`375×812` (Mobile — strict `scrollWidth <= clientWidth` check + `>= 44px` tap targets!)**.
- **4 Themes:** `Lagoon Ink` (`dark`) · `Clinic Paper` (`light`) · `Sky Clinical` (`sky`) · `Teal · Navy · Gold` (`navy`).
- **Mandatory Visual & UX Assertions:**
  - QR Health Card renders crisp `#000000`-on-`#FFFFFF` quiet zone in **all 4 themes**.
  - Print preview (`@media print`) on `/billing/[id]/receipt`, `/patient/card`, and Medical Certificate is clean, nav-free, high-contrast Clinic Paper.
  - Keyboard-only check: `Tab` focus rings visible, `Cmd+K` search launcher opens & navigates, `Escape` closes dialogs/popovers, rapid double-click on submit buttons creates **zero** duplicate records.
  - Auth & Session Hygiene (`PAT-08`): `/login/forgot-password` -> Mailpit -> `/login/reset-password` -> revoke other sessions on `/sessions` & `/patient/security` -> Sign out -> press browser **Back** button -> **immediate redirect to `/login`, ZERO cached PHI rendered!**

### `FB-15` — THE FINAL BOSS VERDICT SCORECARD ("DOES WUMI ACTUALLY WORK?")
Produce `FINAL_BOSS_SIGN_OFF_REPORT.md` with screenshot evidence answering all 4 Go/No-Go verdicts:

| Verdict Pillar | Non-Negotiable Pass Criteria | Status |
|---|---|---|
| **1. Does Wumi work for the PATIENT?** | Seamless cross-city journey across all 6 orgs (`PAT-HERO`), all 6 entry/claim flows, unified records/reports/meds/billing, working Vault/Consent/Break-Glass/Adolescent lock, zero `(request_failed)`, clean mobile `375×812` & `1024×768` UX | `[ ] PASS / FAIL` |
| **2. Does Wumi work for PROVIDERS?** (Solo · Clinic · Hospital · Dental · Rehab) | Zero-defect onboarding, multi-facility switching with zero cookie leakage, booking/reschedule/cancel/no-show, `A06` autocomplete, `encounter_conflict` CAS, ED/IPD/MAR/disputed handover/discharge gate, dental odontogram/lab/billing, `/billing/prices` & 2.5% Rails | `[ ] PASS / FAIL` |
| **3. Does Wumi work for DIAGNOSTIC LABS?** (In-House & Multi-Branch Independent) | Lab Admin invites (`0316`), public lab menu & home collection, cross-org orders, branch claim race, specimen rejection & recollection, critical result alerts, step-up release, post-release amendments, strict tenant isolation (`F1B` vs `F5A/F5B`) | `[ ] PASS / FAIL` |
| **4. Does Wumi work for PHARMACIES?** (In-House & External Competing Retail) | Drug-masked queue, cross-org competing claim race (`F1C` vs `F6`), **cross-org Contraindicated DDI hard-stop & decline**, Major DDI coded override + step-up dispense, Operational Hold + lot/recall quarantine + resume, refills & shift reconciliation | `[ ] PASS / FAIL` |
| **5. Absolute Engineering, Security & Visual Sign-Off** | `116/116` pages · `83/83` action modules · `5/5` live race conditions · `0` cross-org leaks · `0` console/5xx errors · `0` clipped buttons/dates/names across `1440/1280/1024/375` & 4 themes · `0` open P0/P1 defects | `[ ] PASS / FAIL` |
