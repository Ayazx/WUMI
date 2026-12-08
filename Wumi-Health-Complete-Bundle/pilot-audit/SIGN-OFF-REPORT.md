# Wumi Health OS: Visual Clinic Simulation Sign-Off Report

**Date:** 7 Dec 2026.

**Target:**
- The local production build (`next build --webpack`, served on http://127.0.0.1:3100).
- Local Supabase: API 64321, Postgres 64322, Mailpit 64324.
- A read-only check of https://app.wumihealth.com. Only page loads were made there; nothing was written to the hosted project gqztkqgqqcboykoimwqv.

**Verdict: zero known P0/P1 defects remain on the local build.**
- Every fix below has an AFTER screenshot that was opened and inspected. No fix was passed on tests or DOM selectors alone.
- Four product decisions and a list of P2 polish items are still open (sections 6 and 7). None of them blocks a clinic visit.

Screenshots are in `screenshots/sim/` (336 PNGs) and `screenshots/` (the Phase 1 set). The patches are in `patches/` (section 8).

---

## 1. Clinic, staff and roles

**Org:** Wumi Pilot Medical Center, Islamabad. The clinic admin applied through the UI (31a–d) and the superadmin approved it (32a–d). A second org, Wumi Pilot Diagnostics, Islamabad (type lab), was applied for by the lab director and approved by the superadmin (118a–g).

| # | Role | Account flow | Evidence |
|---|---|---|---|
| 1 | Superadmin | Approves orgs; turns on feature flags (lab_patient_booking, lab_self_order, public_directory), each with a confirm dialog and a reason; opens the catalog import page; invites to the lab org | 32a–d, 113a–b, 118e–h, 127a |
| 2 | Clinic admin | Signs up through the Mailpit link, applies for the org, sees the MFA screen, invites staff, sets availability, sets permission overrides, bills, prints the receipt, opens the security report | 30a–34d, 52a–53c, 63a–c, 78a–79c, 115a, 123b–c, 129a–d, 131a |
| 3 | Nurse / reception | Joins via invite; registers, books, checks in and rooms patients | 40a–d, 60a–64d, 124a–d |
| 4 | GP | Joins; writes the SOAP note, diagnosis, lab order, prescription and referral, then signs the visit; uses break-glass | 41a–d, 65a–71b, 75a–e, 106a, 108a–f |
| 5 | Dentist | Joins; uses the odontogram, treatment stages and plan, dental lab case, fitting booking and rehab plan | 42a–d, 51, 122a–130b |
| 6 | Lab tech | Joins; accessions, enters results, signs and releases; proposes policies; confirms bookings | 43a–d, 72a–74c, 114a–c, 116a–b, 119a–b, 121a–b |
| 7 | Pharmacist | Joins; claims, holds and resumes, then dispenses | 44a–d, 76a–77e |
| + | Lab director (lab_admin, added) | Invited by the clinic admin; approves policies with step-up; publishes the lab menu | 115a–e, 116c–d, 117a–d, 119c–e |

Every staff account was created the way a real user would do it: signup, the Mailpit confirm link, then the invite code under My profile > Staff invite. That tab is new (patch 0003); before it, an invited account had no way to enter its code. The password for all pilot accounts is `Pilot@Clinic2026!`.

## 2. Click-by-click patient journeys

Numbers are PNG names in `screenshots/sim/`. Times are Pakistan time (PKT).

### Patient 1: new online patient

1. **Sign up and identity:**
   - Register, confirm the email in Mailpit, first landing (10–15).
   - Welcome steps 2–4 (16, 17, 19); identity details filled (18).
2. **Book a slot:**
   - Pilot clinic slots, pick a slot, booked (16a–d).
   - Reception schedule shows it as Booked (17a).
3. **Health history:**
   - Open allergies and add one (18a–d).
   - **FIX (P1):** the error banner did not say which answer was wrong. 18e-BEFORE / 18e-AFTER (patch 0007).
   - Saved, and progress shows "1 answered" (18e–h).
4. **Symptom check:**
   - The red-flag path shows the emergency advice (19a–b).
   - The routine path gives a suggestion, which is shared with the visit (19c–f).
5. **Appointments and billing:**
   - First view of appointments and billing (20).
   - Slots load, slot selected, booking receipt, billing after booking (21–24).

### Patient 2: walk-in registered at reception, later claims the record online

1. **Reception (nurse):**
   - Register form, empty and then filled (60a–b).
   - **FIX:** Gender was lost after "Check duplicates". 60c is after the fix (patch 0004).
   - Registered (60d–e).
   - Schedule: find the patient, open a slot, book (61a–d).
   - Check-in: confirm identity, checked in (62a–c).
2. **Clinic admin:** grants the nurse a rooming override (63a–c).
3. **Nurse:** rooming form, vitals filled, recorded (64a–d).
4. **GP:**
   - Worklist and workspace (65a–c); the visit opens (66a).
   - SOAP note, saved (66b–c).
   - Diagnosis (67a–b).
   - Lab order CBC/CRP (68a–b).
   - Prescription sent (69a–b).
   - Referral (70a–b).
   - Visit signed (71b).
5. **Lab tech:**
   - Inbox, claimed (72a, 72c).
   - Result entry, draft saved (73a–b).
   - Review, sign and release (74a–c).
6. **GP after release:** worklist, chart, notification, notification target (75a–d). A duplicate referral was cancelled (75e).
7. **Pharmacist:**
   - Inbox, claimed (76a–b).
   - Put on hold, resumed (77a–b).
   - Dispense-ready, dispensed (77c, 77e).
8. **Clinic admin billing:**
   - Billing and queue, draft invoice (78a–c).
   - **FIX (P1):** a new facility had no price list, so nothing could be billed. Typed charges were added: 78d-AFTER (patch 0005, migration 272).
   - Lines added, issued, paid (78e–79a).
   - **FIX (P1):** the receipt printed a dash for the patient under a not_authorized banner, and the logo was forced to black. 79b-BEFORE / 79b-AFTER, print view 79c-AFTER.
9. **Patient 2 online:**
   - Sign up (80a–b).
   - Profile, find the clinic record, enter the code, record linked (81a–f).
   - Reports, records and billing (82b, 82d, 82e).
   - **FIX (P1):** a dispensed 5-day course disappeared from current medicines, and doses could not be logged. Home 82a-BEFORE / 82a-AFTER, medicines 82c-BEFORE / 82c-AFTER-final, dose log 82f-BEFORE / 82f-dose-logged-AFTER (patch 0006, migration 273).
   - Feedback submitted (83a–c).

### Patient 3: reschedule, cancel and the double-booking race

1. Sign up and identity (90a–f).
2. Book 11:00 (91a–b).
3. Reschedule: the old slot frees and the new slot shows Booked (91c–92d).
4. Cancel: the slot shows Available again (93a–c).
5. **Race:**
   - Patients 1 and 3 pick the same slot (94a). Patient 1 wins (94b).
   - **FIX (P1):** after slot_taken, the clinician select jumped back to its first option while the alternative slots shown were for the original clinician. 94c-BEFORE / 94c-AFTER (patch 0008).
   - An alternative slot was booked (94d).

### Patient 4: family proxy, adolescent lock, consent revocation, break-glass

1. Sign up and add a dependent (100a–101d).
2. **Proxy booking for the child:**
   - **FIX (P1):** the booked visit did not carry a label for proxies. 102b-BEFORE / 102b-AFTER (migration 274).
3. **Teen:**
   - Signs up and grants the parent access (103a–d).
   - Lock dialog, lock enabled (104a–b).
   - **FIX (P1):** the family list did not return the lock state. 104b-BEFORE / 104b-AFTER (migration 275).
   - Unlocked, locked again (104c–d).
4. **Consent:** granted to the clinic (105a–c); the GP can see the chart (106a).
5. **Revoke and break-glass:**
   - Revoke (107a). The GP is fenced out at once (108a).
   - GP opens the access modal, then the break-glass form: reason "patient_incapacitated", justification and step-up password (108b–d). The chart opens for 1 hour (108e).
   - **FIX (P1):** in the break-glass chart, Ongoing care showed "Refill requests are unavailable." 108f-BEFORE / 108f-AFTER (migration 276).
6. **Access history (patient):**
   - The red "Emergency Break-Glass access recorded" banner and the highlighted row (108g / 108h).
   - **FIX (P1):** times showed in UTC, so 03:11 PKT read as 22:11 on the previous day. 108g-…-times-BEFORE / 108h-…-times-AFTER (patch 0009).

### Patient 5: dental, rehab and lab self-booking

1. **Sign up and onboarding:** signup via Mailpit, onboarding question, "My doctor will help me", identity, waiting (110a–g).
2. **Dental booking:** self-booked a dentist on Tue 8 Dec 09:00, "Toothache lower right" (111a–d).
3. **Lab booking:**
   - Lab booking is "not open yet" (112a–b). The superadmin turns on the flags (113a–b).
   - Lab tech's catalog, menu and bookings at the clinic (114a–c).
   - The clinic admin invites a lab director (115a). She signs up and joins (115a–d).
   - **FIX (P1):** the lab director landed on /staff with a not_authorized banner and an invite form that could never work. 115d-BEFORE / 115e-AFTER (patch 0010).
   - Lab policies proposed by the tech and approved with step-up by the director (116a–d).
   - **FIX (P1):** every "Add test" on a clinic's lab menu failed with invalid_offering_field. It now explains that a clinic's in-house lab cannot be listed, and links to Register a lab: 117d-AFTER (migration 277, patch 0011). Before the fix the error appeared only in the run log, so there is no BEFORE PNG.
   - Standalone lab org applied for and approved (118a–g). The superadmin invites the tech (118h–id). Policies approved and 2 tests published (119a–e).
   - The patient finds the lab, opens its public page and books HbA1c home collection for 9 Dec 09:30. The status is "Waiting for the lab" (120a–e).
   - The tech confirms; the patient sees Confirmed (121a–c).
   - **FIX (P2):** "near Near Jinnah…" (121d-AFTER) and "PKR 500.00·" spacing (120b → 120f-AFTER) (patch 0012).
4. **Dental module:**
   - **FIX:** /schedule/dental showed request_failed when dental is off. It now shows a plain "not switched on" message. 122a-BEFORE / 122a-…-not-enabled-AFTER (patch 0012).
   - The operator switched dental on (section 5).
   - Dental schedule (123a). The clinic admin adds Chair 1 and Nadia, the dental assistant.
   - **FIX (P1):** the Dentist dropdown had blank options. 123b-BEFORE / 123c-AFTER (migration 278).
5. **Arrival:** reception sees 09:00 BOOKED; "Verify and check in" (two identifiers) puts the patient IN WAITING ROOM (124a–d).
6. **Dentist visit:**
   - Workspace, consultation opened; Dental, plan, imaging, scribe and rehab tabs (125a–g).
   - Tooth 46, occlusal caries (126a–b).
   - Stages: RCT molar PKR 18,000 and PFM crown PKR 22,000 (126c).
   - Plan "Tooth 46: root canal, then crown", total PKR 40,000 (126d–e).
7. **Patient approval:** the patient acknowledges both estimates and approves both stages (127b–c).
8. **Fitting and lab case:**
   - Fitting booked for 15 Dec 10:00 (128a–c).
   - Lab case IDC-2026-1142, due 13 Dec 5 pm, marked Dispatched (128d–f).
9. **Rehab:**
   - Clinic admin overrides (129a–b).
   - **FIX (P1):** rehabilitation.plan.write could never be granted. 129c-BEFORE / 129d-AFTER (migration 279, patch 0013).
   - Rehab plan "Jaw-opening exercises after root canal" saved (130a–b).
10. **Security report:** it now explains that it needs two-step sign-in (131a-AFTER).

Postgres rows confirm the arrived and booked appointments, the in-progress encounter and the active rehabilitation plan.

## 3. Phase 1: the three named bugs

These are in `screenshots/`, with BEFORE and AFTER at desktop, laptop, tablet and mobile.

| Bug | Screenshots | Fix |
|---|---|---|
| "Find slots" clipped or truncated at 1440, 1280, 1024 and 375 | p1-before / p1-after-patient-appointments-{desktop,laptop,tablet,mobile} | patch 0002 |
| "Upcoming visits": request_failed or "could not be loaded", text flush to the card edge | p1-*-patient-appointments-drift, p1-after-patient-appointments-drift-errorstate, -drift-repaired-by-270 | migration 270 (RLS helper EXECUTE grants), patch 0002 (padding) |
| "My bills and receipts": request_failed | p1-*-patient-billing-drift, p1-*-patient-billing-badlink, p1-after-patient-billing-drift-repaired-by-270 | migration 270, patch 0002 (bad invoice link) |

Root cause: the appointments and billing RLS policies call helper functions. When `authenticated` loses EXECUTE on them, every read fails. I reproduced that drift locally (BEFORE) and fixed it with migration 270 (AFTER). On prod, only the bad-link case reproduced (section 10).

Separately, patch 0001 fixes slow or refused button presses on patient onboarding, a menu that jumped back to the first question, and the CNIC reveal.

## 4. Phase 3: responsive sweep (1440, 1280 and 375)

- **Coverage:** every role's routes, about 250 screenshots, with the audit run on each (unexpected banners, ancestor clipping, horizontal overflow).
- **Result:** the final re-sweep is clean.
- **Phone-width fixes (patch 0014), AFTER shots in `screenshots/sim/`:**
  - S375-clinicadmin-availability-AFTER
  - S375-clinicadmin-schedule_availability-AFTER
  - S375-clinicadmin-reception_intake-AFTER
  - S375-clinicadmin-settings_public-profile-AFTER
  - S375-labtech-lab-AFTER (BEFORE: S375-labtech-lab-hscroll-BEFORE)
  - S375-patient5-patient_access-history-AFTER and S375-patient5-access-history-chips-AFTER (BEFORE: …-chips-BEFORE)
  - S375-patient5-patient_profile-AFTER (BEFORE: S375-patient5-profile-save-identity-BEFORE)
- **No BEFORE shots for the rest:** the sweep overwrote the other phone-width BEFOREs with the AFTER render. Those defects are described in the commit message for patch 0014.

**Disclosure about the checker:** I changed the clipping audit (`lib.cjs`) to stop walking up the tree at the first ancestor that scrolls. Content inside a scroller the user can scroll is reachable, and outer ancestors that clip the scroller's overflow do not hide it. Before this change, the odontogram and the wide policy tables were flagged even though they scroll on purpose. To keep this honest, the scrollers that were missing `position: relative` got it (lab catalog, odontogram).

## 5. Operator steps run here (no UI exists for them)

```sql
insert into authz.dental_enabled_facilities (organization_id) values ('065f90b1-afd0-4ba8-b17d-89c27f502ac2');
-- service_catalog for the pilot clinic, seed-only today:
-- CONSULT-OPD 2000, DENT-EXAM 1500, DENT-COMP-FILL 4500, DENT-RCT-MOLAR 18000, DENT-CROWN-PFM 22000 (PKR)
```

## 6. Product decisions for you (not fixed)

1. **A standalone lab's owner cannot invite staff.**
   - The owner is lab_admin, which has no staff.manage.
   - With the two-person policy rule, the lab cannot publish a test without Wumi support inviting a second person.
   - Suggestion: give lab_admin staff.manage at type=lab facilities.
2. **No way to switch dental on for a multi-specialty clinic.** There is no UI or RPC; only solo dental onboarding or seeds do it.
3. **No price list editor.** service_catalog is seed-only. Typed charges (patch 0005) keep billing usable meanwhile.
4. **Migration 279 needs your approval.** It lets a facility's staff.manage holder grant rehabilitation.plan.write there, as a scoped exception to "you can only grant what you hold". Please confirm this is acceptable.

Also noted:
- **No DRAP medication snapshot:** pharmacy receiving and catalog import were not run.
- **Security report requires MFA:** it shows a clear message now.
- **Doctor loses chart access after signing.**
- **No reference intervals on lab results.**

## 7. P2 polish (not fixed)

**Lab:**
- "[PENDING LEGAL…]" text is visible on /lab/menu.
- The proposal toast tells a technician "a second lab director must approve".
- Policy times show "From … UTC".
- The sidebar highlights two items on /lab/menu.
- Booking a lab test with no order says "No lab offers this test online yet".

**Patient portal and public pages:**
- Public pages show "Sign in" while the user is signed in.
- The patient's own access-history rows say "Facility unavailable · Authorized actor".
- Access history shows raw table names and duplicate "viewed" rows.

**Dental:**
- The visit reason is not prefilled from the appointment.
- Stage text is raw lowercase.
- Empty stages read "Unassigned stages: No stages assigned".
- The GP appears in the dentist list.
- The dental scribe says "Record not found".

**Layout:**
- The overrides table is cramped.
- The chart labels visit times as UTC.
- At 375, the odontogram and policy tables scroll sideways on purpose.

## 8. Patches (GitHub was not connected)

Apply with `git am` on the base shown. Both series were verified to apply cleanly on their bases.

| Repo | Base commit | Patches | Folder |
|---|---|---|---|
| wumi-platform | `5a8a8ac` | 15 (0001–0015) | `patches/wumi-platform/` |
| WUMI-V1.01 (Supabase) | `3bedfc1` | 10 (migrations 270–279 + pgTAP tests) | `patches/wumi-v1.01/` |

```bash
cd wumi-platform && git checkout 5a8a8ac -b clinic-sim && git am /path/to/patches/wumi-platform/*.patch
cd WUMI-V1.01   && git checkout 3bedfc1 -b clinic-sim && git am /path/to/patches/wumi-v1.01/*.patch
npx supabase db push   # staging first; never run against prod without review
```

**To push from your machine:** after `git am`, run `git push -u origin clinic-sim` in each repo. Or connect GitHub (https://claude.ai/connect-github) and I can push.

## 9. Checks (run on the final tree)

| Check | Result |
|---|---|
| `npm run lint` (incl. hex-color and PHI-in-logs rules; `WUMI_MIGRATIONS_DIR` set) | Pass |
| `tsc --noEmit` | Pass |
| `npm run test:unit` | 236/236 |
| `npx next build --webpack` | Compiled successfully |
| pgTAP (new tests) | dispensed course 3/3, appointment labels 2/2, family lock 1/1, refills follow chart 2/2, rehab grant 3/3; refills/adherence suite 65/65 |
| Visual | Every fix above has an inspected AFTER PNG |

Per the brief, tests were not used as proof of any fix. They only confirm that nothing else broke.

## 10. Production parity (read-only)

See `prod-parity/FINDINGS.md`.
- The bad-invoice-link request_failed reproduces on prod; patch 0002 fixes it.
- The truncation at 1024 and 375 reproduces on prod; patch 0002 fixes it.
- The demo "Dental Patient" cannot sign in on prod (Invalid login credentials). Fixing it needs a prod seed change, which I did not make.
- RLS grant drift was not seen on prod. Migration 270 is safe to apply as a no-op.
