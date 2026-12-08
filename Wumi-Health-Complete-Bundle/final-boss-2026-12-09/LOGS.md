# LOGS: Final Boss multi-facility simulation (8 Dec 2026)

Local stack: Supabase CLI (Postgres 17, API 64321, Mailpit 64324), hospital-web production build (`next build --webpack`, `next start` on 3100), Chrome for Testing through Playwright, one browser context per persona, Asia/Karachi time zone.

## FB-00 Platform bootstrap
- SA-01 registered through Mailpit and promoted to super admin with operator SQL (there is no UI for this, by design). TOTP enrolled, cancel and re-setup checked.
- Four org admins applied. ORG-1 was rejected for a missing licence, then resubmitted and approved. All four orgs approved.
- FB-D1: an approved org could not get a second facility. Fixed with migration 321 and an "Add a facility" form. F1B, F1C and F5B added, and a duplicate name refused.
- Dr. Ayesha Khan: asked for more information (Cardiology), resubmitted, approved, setup completed. Dr. Omar Qureshi: approved, setup completed.
- Feature flags turned on: public_directory, lab_patient_booking, lab_self_order. Dental switch cycled for Pearl.
- Catalog: malformed CSV refused, CSV publish broken then fixed (FB-D5), withdraw drill, same-version republish refused by design, republished as DRAP-SYN-2026-12b (FB-D6 copy fix).
- Directory: hospital profile with banned claims refused and the form cleared (FB-D7, fixed in the browser). Clinic sent back to draft, fixed and resubmitted. Two practitioners and four facilities published. Lab link fixed (FB-D8).
- Public pages checked signed out: /find-care, a specialty page, /find-care/labs, hospital, clinic, doctor and dentist pages (the dentist on /doctors/ redirects to /dentists/). Bogus slugs show "This listing is unavailable" with noindex but HTTP 200 (Next streams the shell before notFound; observation).

## FB-01 Hiring, dual membership, 2FA, RBAC
- 14 staff registered through Mailpit, joined with single-use WUMI- invite codes, enrolled TOTP and signed in again through /login/mfa: CA-1, REC-1, NURSE-1A, NURSE-1B (by CA-1 at F1A); LAB-TECH-1B (F1B) and PHARM-1C (F1C) by HA-1; REC-2, DOC-2, REHAB-2 by CA-2; DENT-REC-4, DENT-ADM-4 by the solo dental owner DENT-4; LAB-TECH-5A (F-8) and LAB-TECH-5B (G-9) by LAB-ADM-5. All six org admins enrolled TOTP too.
- There is no receptionist role, so front-desk personas are nurses (home: Front desk). REHAB-2 is a nurse; rehabilitation.plan.write is granted per migration 279.
- DOC-SHARED joined F1A as doctor while owning F3; her switcher lists both facilities.
- RBAC drill on NURSE-1B: grant billing.manage (step-up password), unheld permission refused, support access opened (new, FB-D9), deny by Wumi support, nurse refused; clinic admin's re-grant overwrote the deny (FB-D10, fixed in migration 322, re-run refused); support cleared the deny; role changed to lab technician (home switched to Laboratory); access ended and the nurse's refreshed tab landed on /login. NURSE-1B was then rehired as nurse.
- Dashboard 7D/14D/30D/90D clean for HA-1.
- Browser noise: the Mailpit UI's web-font requests fail through the sandbox proxy (ERR_TUNNEL_CONNECTION_FAILED). Harness only, not the product.

## FB-02 Readiness
- Price lists: F1A (CA-1, 4 services), F2 (CA-2, 3), F3 (Dr. Ayesha as owner, 3), F4 (DENT-ADM-4, 4). No leakage: Dr. Ayesha sees only F3 prices at F3 and is refused the F1A list as a doctor there. Duplicate code refused (service_code_taken; the form clears, P3 observation).
- Hours: CA-1 set Dr. Ayesha at F1A Mon–Sat 09:00–13:00 (20 min); F3 keeps 17:00–21:00 from setup. CA-2 could not set Dr. Salman's hours ("No active clinician found", FB-D11, fixed with migration 323), then set Mon–Sat 09:00–17:00 (15 min). Tablet and phone layouts checked (4 sub-44 px taps on phone, logged for FB-14).
- Pearl: 3 chairs, 2 assistants, 3 materials ("0 boxs" fixed, FB-D12).
- Capital: analyzer policies need a second lab director (four-eyes; the proposer gets no Approve button). Added persona LAB-DIR-5 Dr. Hina Pervaiz (lab_admin at F-8 and G-9). Five policies at F-8 and two at G-9 approved with password step-up; tests published with prices, order rules and home-collection zones. The menu showed a "[PENDING LEGAL …]" placeholder (FB-D13, fixed).
- F1B stays "Unconfigured" (one lab admin only, so no second signer); results there are not flagged against a local policy.
- Pharmacies: the CityCare owner could not open stock (FB-D14, migration 324 and switcher fix). Eight lots received at F6 and F1C, including the simvastatin/clarithromycin and warfarin/aspirin pairs.
- F1A: Medical Ward beds 1–4 and ICU 1–2; a duplicate bed is refused with a plain message.

## FB-03 Patient onboarding and record claims
- PAT-HERO (phone, 375×812) signed up through Mailpit and finished welcome: identity, penicillin allergy, no regular medicines, asthma picked from the ICD search, family history skipped. The medical read-back matched.
- PAT-02 walk-in at Margalla (F2). The hospital (F1A) then tried the same CNIC and got "already exists at this facility" although he was never there (FB-D15, message fixed); App ID lookup across orgs works. A typo-CNIC record at F1A raised the same-facility duplicate warning, then was registered anyway.
- Merge across orgs (F1A record into the F2 record) is refused by design (ADR-0012 facility boundary); the refusal now says why (FB-D16).
- PAT-02 claimed his F2 record: "That's not me" path, wrong code refused, real code linked. OTP claim refused because the phone was not clinic-verified and SMS is off locally (fails closed).
- PAT-09 linked at the hospital desk through /reception/claims by REC-1.
- PAT-04 used "Finish later", added an emergency contact and opened his health card. App ID and card token lookups resolve at F1A and F2. After he replaced his card, the old token gives "No matching patient found" at both orgs and the new token resolves at both.
- Reception requires a phone number, so a walk-in without one cannot be registered (product rule; observation).

## FB-04 Hero journey part 1: discovery, F3 visit, independent lab
- PAT-HERO (phone): chest pain red flag gave the emergency screen with Rescue 1122, Edhi 115 and Police 15 (FB-D17 fixed the doubled number). "Start again", "None of these", cough/breathing answers: suggestion Pulmonology or Family Medicine (disclaimer shown twice, FB-D18 fixed).
- Dr. Ayesha could not be found: saving her photo after publication had silently taken her listing off the directory (FB-D19, copy and warnings fixed; listing republished by SA-01). Found under Medicine, booked the F3 evening slot 18:00 on 9 Dec, shared the symptom summary with the visit.
- Moved to 19:00 through /patient/appointments/move: 18:00 open again and 19:00 amber BOOKED on both the patient's slot list and F3's schedule.
- F3 visit: checked in, symptom summary visible, allergy confirmed, asthma corrected (FB-D20 and FB-D21 wording fixes; FB-D22: confirmed problem now reaches Active problems). Autocomplete: reason J06.9 phrase, "denies chest pain", "nocturnal cough, wheeze", "left wheeze" all kept. STAT metabolic panel and a CBC sent to Capital F-8; CBC cancelled from /worklist. Asthma diagnosis, note signed, invoice INV-20261208-00001 issued from the F3 price list (PKR 2,500).
- Lab: PAT-HERO booked home HbA1c at F-8. New persona PAT-10 Bilquis booked three tests: cancelled one herself, G-9 declined one, F-8 marked one missed (slot moved into the past as a disclosed clock fixture). A passed time today cleared the form (FB-D23 fixed).
- F-8: HbA1c accessioned from the booking (no link to the order, FB-D24 fixed), rejected as haemolysed with recollection, CAP-0002 accessioned replacing it. STAT panel claimed, held, resumed; "6.5 mg/dL" refused and the form cleared (FB-D25 fixed); critical potassium 6.5 saved, wrong password refused, released with the tech's password.
- The lab released the panel with no specimen accessioned (FB-D27, migration 329; AFTER proof in FB-05).
- Dr. Ayesha acknowledged the critical alert and logged a phone follow-up; she could not read the rest of her own report once the visit was signed (FB-D26, migration 328 and "Results for your orders").
- LAB-ADM-5 signed amendment #1 (potassium 6.5 to 4.6, haemolysed sample): shown as Amended to Dr. Ayesha and to PAT-HERO with the lab's reason. Al-Shifa's lab (F1B) sees no order, no report, and is refused the order's URL.

## FB-05 Cross-org pharmacy safety (F2 + F1A → F6)
- DOC-2 (Margalla) prescribed Zocor (simvastatin 20 mg; stock is SIMV-20, the spec's 40 mg is not in the catalog) to CityCare; PHARM-6 saw only "Unclaimed prescription · Cardiovascular" before claiming, then dispensed from lot SIM-2611 with step-up and counselling (300 → 270).
- DOC-2 also ordered cholesterol to F-8: the lab had no measurement for it (FB-D28, migration 330). FB-D27 proof: release before accession refused with "No sample has been accessioned…", then CAP-0003 accessioned and the report released. PAT-HERO's HbA1c (6.1 %) from FB-04 released too.
- Booking screen crashed at the hospital desk: harness cookie key not base64 (H2, fixed in env). "Open appointments" now carries the patient's App ID (FB-D29).
- Next day at F1A: REC-1 booked and checked in PAT-HERO; Dr. Ayesha (switched to F1A) could not see the F2 simvastatin under private sharing. Registered Klaricid: the form now names the contraindicated pair and disables Send (FB-D30, migration 331). Generic clarithromycin sent after the interaction review.
- CRITICAL SAFETY PROOF: PHARM-6 claimed it and got the red "Contraindicated combination · Dispensing blocked" card naming Clarithromycin + Simvastatin, with no Dispense control. Declined with a reason; Dr. Ayesha saw the decline in her bell and the pharmacist's note on her visit. Her bell also showed the F3 critical alert as unknown at F1A (FB-D31 fixed).
- Replacement azithromycin: CityCare holds no stock, yet the untracked Dispense was offered (FB-D32 fixed). Placed on operational hold, two lots received, AZI-2611R quarantined for recall (DRAP-RECALL-2026-118), hold resumed, dispensed from AZI-2612A only.
- PAT-07 Tariq created (WMH-1TRG009=, the check symbol "=" works in lookups and links). DOC-2 prescribed aspirin, warfarin (major pair previewed and reviewed) and metformin. PHARM-6: the browser refused Dispense without a coded reason; dispensed warfarin and aspirin with coded reasons and step-up, metformin plainly.
- PAT-07 logged three doses (100 %, 1-day streak). After full dispensing no refill could be requested (FB-D33, migration 332); requested warfarin and metformin refills, duplicate blocked as "Refill pending", metformin cancelled. Dr. Salman could not find the queue (FB-D34 fixed); approved +1, the prescription reopened and PHARM-6 dispensed the refill.
- Shift reconciliation: all four checks clear (owners, partial fills, overdue holds, substitutions). It is a read-only snapshot; there is no sign-off to record (O26).
- Console: only harness noise (Mailpit fonts, tabs open during rebuild restarts, two mistyped URLs) and the H2 500.

## FB-06 Hospital acute care at F1A (ED → ward → ICU → MAR → handover → discharge)
- REC-1 registered PAT-05 Adeel Ahmed (WMH-Q92X0MC5) as a walk-in. An ED arrival still needs an appointment slot (O29): booked 09:20 with Dr. Ayesha and checked in; she ticked "This is an emergency department visit".
- Nadia Malik could not grant ED triage, MAR administration or handover signing (FB-D35, migration 333), then could not grant inpatient.operate, so no doctor could admit (FB-D37, migration 333 amended). Admission, transfer, MAR scheduling and discharge are doctor-only by design (O30).
- NURSE-1A triaged: ESI 2, HR 112, BP 88/56, SpO₂ 93 → "Urgent escalation recorded". She moved him to a bay. Marking him Admitted before the admission was refused in place, under a stale green "saved" banner (FB-D36 fixed).
- Dr. Ayesha admitted him to Medical Ward Bed 1 (no "General Ward" exists; the hospital's ward is "Medical Ward") and transferred him to ICU 1. The ED case then closed as Admitted.
- She charted paracetamol 1 g TDS and scheduled three doses. Dose 3 was cancelled by the doctor. NURSE-1A recorded dose 2 as held (NBM before angiography) and, once due at 22:30, dose 1 as administered with all five rights confirmed.
- SBAR handover: NURSE-1A to Tariq Javed. He disputed the vague recommendation, she sent a correction (the original shows "Replaced by a correction"), and he acknowledged.
- The doctor recorded the intake med-rec on the note and signed it. Discharge before the discharge med-rec was refused: "Open the discharge checks for this stay and resolve all outstanding items before releasing the bed." After the reconciliation was signed, discharge succeeded and the bed was released.
- PAT-HERO ED follow-up: REC-1 booked and checked her in, Dr. Ayesha opened an ED visit, NURSE-1A triaged ESI 3 and moved her to a bay. The nurse's discharge attempt now says only a doctor can do it (FB-D38). Dr. Ayesha discharged her.
- The closed ED encounters were still offered for admission, and a second stay was opened (FB-D39, migration 334). The erroneous stay was closed through the UI as entered in error.
- Console: only connection-refused errors from tabs left open across three rebuild restarts. No 5xx.

## FB-07 Pearl Dental Studio (F4) end to end
- PAT-06 Sana Javed created on a 375×812 phone (WMH-H751J2E7, quick profile). Online self-service was dead for every studio: nothing could configure the online team, and nothing linked to it (FB-D40, migration 335). After Dr. Omar switched it on (Chair 1, Assistant Rabia), Sana booked 10 Dec 10:00, moved it to 11:30, cancelled it, and booked 10:00 again from the new "Book a dental visit online" card. PAT-HERO booked 11 Dec 10:00 and moved it to 12:00.
- WhatsApp opt-in: both patients see the clean "No WhatsApp reminders available" state; no practice has a sender connection, by infrastructure decision (O33).
- DENT-REC-4 Hira found Sana by App ID (the label now says so, FB-D41), booked the joint Omar + Chair 2 + Assistant Noman slot for 9 Dec 10:00, added PAT-HERO to the waitlist from 12 Dec, and dismissed her. Hira cannot change chairs, hours or online booking (O34).
- Dr. Omar charted 36 fractured (whole) and 46 occlusal caries, with a six-point perio set on 46. Linking an X-ray failed on an unexplained format rule (FB-D41 fixed); two references were linked and the wrong one withdrawn. The AI scribe stays off with no approved provider key (O36).
- Salman (DENT-ADM-4) added a veneer price. Omar proposed Crown 36 (PKR 15,000, recall 2027-06-09) and Veneer 11 (PKR 12,000) under one plan, with the crown on the 10 Dec fitting and lab case IDC-2026-1209-36 at Islamabad Dental Ceramics.
- Sana approved the crown (possible before acknowledging the estimate, O37), acknowledged PKR 15,000, and declined the veneer.
- Lab case: dispatched, due revised to 08:00, received, remake requested (no reason field, O38), re-dispatched, received, fitting chair moved from Chair 1 to Chair 3, and the work accepted in the plan. Signing completion in the 9 Dec visit was correctly refused ("Open the consultation from the fitting appointment"). The desk checked in the 10 Dec fitting and Omar signed the stage complete there. The recall was closed.
- Salman prepared the stage charge, issued INV-20261208-00002 (PKR 15,000) and took cash in full. Daily reconciliation: Crown · Omar · 1 stage, Cash · 1 receipt (wording fixed, FB-D42). Stock: PO-PEARL-0001 for 10 lidocaine boxes received as lot LDX-2611 (exp 2027-11-30), 1 box used for the procedure, an over-deduction of 50 stopped by the form (max 9), and a PKR 6,500 lab expense recorded.
- Console: clean apart from the rebuild restart tabs.

## FB-08 — Clinical depth (8 Dec 2026, 22:50–23:18 PKT)

- Two-tab conflict: DOC-2 saved in tab 1; tab 2's save was refused with the conflict message and its draft kept. Reloading tab 2 showed tab 1's note.
- Vocabulary packs: GP, Pediatrics, Dental, OB/GYN and Internal medicine on the Reason field all kept "denies", "no", "without", "left" and "bilateral" on Tab, and "Undo completion" restored the typed text.
- Rehab loop:
  - DOC-2 referred PAT-07 to Physical Medicine & Rehabilitation and signed the visit. REHAB-2 (Zainab, nurse at F2) then got "This record is not open to you" (private sharing, no open visit).
  - PAT-07 opened Record sharing. The clinic list offered Wumi Health HQ (FB-D43, fixed with migration 336; a direct RPC grant to HQ now raises invalid_grantee). PAT-07 granted Margalla whole-record, view-and-update access for 30 days.
  - The physio's chart showed "Open referrals: No entries" for the new referral (FB-D44, fixed). CA-2 granted REHAB-2 rehabilitation.plan.write on the staff page with her password.
  - REHAB-2 started a visit, created the PT plan (baseline 150 m, goal 500 m) and recorded progress (200 m).
  - There was no way to record the payer's pre-authorisation (FB-D45, fixed with migration 337 and a "Record payer authorization" form). After the fix: SLIC-PT-2026-0412 for 2 sessions; 2 sessions consumed; at 2/2 the button is gone ("Renewal needed"); a duplicate reference in different case was refused.
  - Plateau logged with a return referral to family medicine. REHAB-2 accepted and completed the rehab referral with a response note; DOC-2 accepted the return referral from the worklist. PAT-07's Appointments page shows both cards (Completed with the specialist response, and Accepted). REHAB-2 signed the rehab visit.
- Care messages: PAT-07 asked about ibuprofen with warfarin (Medication); DOC-2 replied from the chart; PAT-07 saw the reply, and their own message marked Read.
- Certificates: DOC-2 issued WMC-WPZ3RX84. /verify answered rate_limited on first use (FB-D46, fixed with migration 338), then Valid. DOC-2 revoked it with a reason and /verify showed Revoked; WMC-V1Q0SAJ6 (medical fitness) stays valid. PAT-07 sees only the valid one (O44). Anonymous /verify goes to sign-in (O40).
- Addendum on the signed visit cfb46a1c: shown with its own timestamp; the patient timeline shows the visit as Amended.
- Exports: the patient's download is a FHIR R4 Bundle (16 entries, only PAT-07 referenced); DOC-2's download is the wumi.patient-record/1 JSON; DOC-SHARED (other org) is refused with 403 not_authorized; an anonymous caller gets 401. Coverage gap noted as O43.
- Defects this phase: FB-D43 to FB-D46.

## FB-09 — Multi-org billing and the 2.5% rails ledger (8 Dec 2026, 23:18–23:35 PKT)

- F3 (Dr. Ayesha, owner): INV-20261208-00001, PKR 2,500 for PAT-HERO, paid 1,250 cash (Partially paid) then 1,250 mobile wallet (Paid). The receipt lists both payments. /rails shows 31.25 + 31.25 = 62.50 and a net payout of 2,437.50. The billing page offered "Dental charges" at this medical clinic (FB-D49, fixed).
- F1A (CA-1): billed PAT-HERO's seen appointment with OPD consultation and ECG, PKR 4,200, card POS-44120, fee 105.00.
- F2 (CA-2): issued 2 physiotherapy sessions by mistake (PKR 5,000), voided it with a reason (no fee accrued), rebilled the family medicine consultation (PKR 2,000, bank transfer IBFT-90021), fee 50.00. The invoice numbers ran across clinics (FB-D47, fixed with migration 339).
- F4 (Pearl): the 11 Dec queue let the desk check PAT-HERO in three days early (FB-D48, fixed with migration 340, plus check-in hidden off today's view). The early arrival was cancelled with a reason and PAT-HERO rebooked 11 Dec 12:00 by self-service. To bill tonight the clinic admin opened Omar's Tuesday until 23:59 with 10-minute slots; PAT-HERO booked 23:30; the desk checked her in and billed consultation + scaling, PKR 9,000 (INV-20261208-00003, Pearl's own series). She paid 4,501 cash then 4,499 card. Fees 112.53 + 112.48 = 225.01, one paisa over (FB-D50, fixed with migration 341). Omar's hours were restored to Mon–Sat 10:00–18:00, 30 minutes.
- Harness slip: the first hours change hit Hira Naz instead of Omar (the helper's name match failed) and gave her Mon–Sat hours. Removing them showed that a clinic cannot close all of a clinician's days (FB-D51, fixed).
- After FB-D50: F1A follow-up invoice INV-20261208-00004, PKR 1,500 paid 751 + 749, fees 18.78 + 18.72 = 37.50. F1A total 5,700 → 142.50.
- Every fee is whole paisa and exactly base × 2.5% (checked in `rails_entries`). Each clinic's /rails lists only its own invoices. CA-2 opening F1A's invoice or receipt by URL is refused with nothing shown (O46).
- PAT-HERO /patient/billing lists 5 paid invoices from all 4 clinics and the voided F2 one, with no request_failed, on desktop and at 375×812 (no horizontal overflow). The patient invoice view opens with Print receipt.
- Lab and pharmacy fees are never accrued (O45).

## FB-10 — Facility switching and tenant isolation (8 Dec 2026, 23:33–23:44 PKT)

- Switch proof: DOC-SHARED opened PAT-05's chart at F1A, then switched to F3. The `wumi_active_org` cookie changed to F3. /worklist, /schedule, /queue and /billing showed only F3 data with no Al-Shifa names, patients or invoices. Opening PAT-05's chart by URL at F3 still showed Al-Shifa's admission notes (FB-D52, fixed with migration 342). After the fix, F3 shows the access gate with "Switch facility to open it there", an F1A visit URL is refused, and at F1A the chart opens as before.
- CA-2 (ORG-2) on ORG-1 URLs: the invoice says "not_authorized", the staff page says "not visible in your scope", /operations/inpatient asks for a verified hospital, and PAT-05's chart shows the gate without the patient's name. Nothing leaked.
- LAB-TECH-1B (F1B) on an F-8 order: "Order unavailable (not_authorized)". DOC-2 on PAT-05: access gate only, no name or history.
- PAT-08 Imran Shah registered on 375×812 through Mailpit. /dashboard, /billing, /pharmacy, /lab, /platform, /operations, /staff, /rails, /worklist and a patient chart all redirect to his own welcome step. The staff export API answers 403.
- Write freeze: HA-1 stopped all writes at F1A with a reason (password step-up). REC-1 could read /queue and /schedule; booking PAT-HERO was refused with facility_frozen. During the freeze, REC-2 booked PAT-07 at F2, PHARM-6 received Loprin lot LOP-2612 (200), PAT-HERO booked a fasting sugar at F-8 which LAB-TECH-5A confirmed, and DENT-REC-4 booked PAT-06 at Pearl. All succeeded, so the freeze stayed inside F1A. HA-1 recorded a sev2 incident, acknowledged and resolved it with a summary, and allowed writes again with a reason. REC-1's booking then went through at once. Frozen facilities show no banner (O48).

## FB-11 — Vault, consent, break-glass and adolescent lock (8 Dec 2026, 23:40–00:05 PKT)

- Vault: PAT-04's PINs 000000 and 123456 were refused (pin_too_simple); 480317 was accepted. She gave Margalla a 7-day whole-record consent, DOC-2 signed "Anxiety and insomnia review", and she moved that visit into the vault and locked it. DOC-2's chart and worklist hid it, but `/visits/34c96136…` still showed the note to its author (FB-D53, fixed by migration 343; refused after, with vault copy).
- DOC-SHARED (Dr. Ayesha) signed PAT-HERO's open Al-Shifa ED visit so treatment access ended. DOC-2 at Margalla requested whole-record access; PAT-HERO declined it.
- PAT-HERO granted Al-Shifa "Encounters, view only, 7 days". DOC-SHARED still saw "This record is not open to you". Investigating showed FB-D54: category consents could not open the chart, and, worse, any treating facility read every other organization's visit notes. Fixed by migration 344. After it, DOC-SHARED's chart opened with "Patient permission covers visits" and a labs-only grant to Margalla showed DOC-2 labs and no foreign visits.
- She changed the expiry to 30 days (shown Jan 7, 2027), then revoked: DOC-SHARED's refresh showed the access gate at once.
- Break-glass: DOC-SHARED gave an 80-character reason and her password; one-hour emergency access opened, attributed to Al-Shifa. PAT-HERO's /patient/access-history shows the red "Emergency Break-Glass access recorded (1 event)" banner and the Al-Shifa row. HA-1 recorded "Justified" on /operations (another admin than the grantee).
- Revoke All: two grants (Al-Shifa whole 7d, Margalla labs 30d) closed in one action with a reason ("2 grants and pending requests were closed"). DOC-2 is gated again; the live break-glass stays until expiry (O51).
- Adolescent lock: PAT-03 Mariam Javed and her son Ali (born 2010-05-20) registered through Mailpit on 375×812. Ali gave Mariam parent access, and she could open his health history. Ali then hid mental and reproductive health; Mariam's view of his intake was refused ("This person has protected their health history…", FB-D55 heading fix). Mariam added Hania (born 2020-09-02) as a dependent. O50 and O52 logged.

## FB-12 — Live concurrency races (9 Dec 2026, 00:00–00:05 PKT)

- PAT-08 finished his identity step first (CNIC, phone) so he could book.
- Race 1: PAT-HERO, PAT-08 and PAT-09 each loaded Dr. Salman Aziz's 10 Dec slots at Margalla, picked 10:00 and pressed Confirm together (Promise.all). PAT-08 got "The appointment was booked"; the other two got "Someone else just took that time… (slot_taken)" with six alternative times; one live row in the database. The losers' Clinician field showed the wrong doctor (FB-D56, fixed and re-shot). PAT-HERO then took 10:30 from the alternatives. A second conflict made for the AFTER shot was cancelled by PAT-08.
- Race 2: DOC-SHARED sent Adeel an aspirin e-Rx to "Any eligible pharmacy". PHARM-1C (Al-Shifa) and PHARM-6 (CityCare) pressed Claim together: CityCare won, Al-Shifa got already_accepted and the card left its queue. One claim, one audit UPDATE.
- Race 3: an urgent creatinine order to "Any eligible lab". LAB-TECH-5A (F-8) and 5B (G-9) pressed Claim order together: G-9 won, F-8 got already_accepted.
- Race 4: two tabs of DOC-SHARED edited Adeel's ED assessment and saved together. Tab B saved; tab A got encounter_conflict and kept its draft. The database holds tab B's text only.
- Race 5: CA-1 issued Adeel's ED invoice (Emergency assessment + ECG, PKR 6,200) and pressed Record payment (full, cash) in two tabs at once. One payment of 6,200, status Paid, one rails entry of 155.00 (exactly 2.5%); the other tab got exceeds_outstanding.
- No 5xx in any race. Copy notes in O53.

## FB-13 — Operations, small-cohort gate, comms and automations (9 Dec 2026, 00:03–00:08 PKT)

- Feedback at Margalla from PAT-HERO, PAT-07 and PAT-08 (two asked for assisted follow-up): CA-2's quality page suppressed the ratings. PAT-HERO then sent two more and the page showed 5 responses, 3.2/5 and 2 assisted requests from only three people (FB-D57, migration 345). After the fix Margalla is suppressed again and the copy says "5 different patients".
- Feedback at Al-Shifa from five different patients (PAT-HERO, PAT-02, PAT-04, PAT-09, PAT-10): CA-1 sees 5 responses, 3.6/5, 2 assisted requests (matches 4+5+3+4+2).
- CA-1 logged "ECG wait over 40 minutes in OPD" (moderate, root cause encrypted). It could not be moved on from OPEN (FB-D58, migration 346 + UI); after the fix it went Investigating then Closed with closed_at set.
- Communications: WhatsApp and Voice show Disabled (fail-closed) with pending sender, template and Calling API checks, so the staffed handoff queue stays empty and resolveHandoff / routeVoiceCallback have nothing to act on locally. CA-1 created a lab follow-up task (due 12:00) and completed it with a closure note. Voice monitor: Refresh sessions works, "No voice sessions have been recorded".
- Automations: dry run of all four jobs ("nothing was written. 4 items checked, 1 would be acted on"); Run for real without the confirmation box was refused (confirm_required); confirmed run acted on 1 item, which was a "Reconcile records captured during facility downtime" task from the FB-10 freeze. CA-1 closed it with a note.
- Security report lists authenticator enrolments and a revoked device session with names and times, no contact details. /outbox: nothing queued.

## FB-14 — Viewports, themes, print, keyboard and session hygiene (9 Dec 2026, 00:08–00:33 PKT)

- Sweep: 432 audited page shots over 1440×900, 1280×800, 1024×768 and 375×812 in Lagoon Ink, Clinic Paper, Sky Clinical and Teal · Navy · Gold (staff: schedule, queue, worklist, chart, billing, pharmacy, lab, operations, quality; patients: home, appointments, consents, card, records, billing). Each shot checks horizontal overflow, clipped text and buttons, flush padding, sub-44 px taps on phone, and (new in the harness) a cut-off selected value in a dropdown.
- The second pass (208 shots) found FB-D59: selected dropdown values cut off at 1024 and 375 on /schedule, /patient/appointments, /patient/consents, pharmacy dispense and the incident form. Fixed in the layouts and option text; the clean re-sweep (128 shots) has zero flags. Patient consents under a failed load showed "0 grants" and flush error text (FB-D60, fixed).
- QR card: black on white with a quiet zone in all four themes (PAT-04, checked by eye in navy and dark).
- Print (`@media print`): CA-1's receipt for Adeel's ED invoice, PAT-04's health card and PAT-07's medical certificate WMC-V1Q0SAJ6 print on white with black text and no navigation, from dark and navy.
- Keyboard: Tab shows a solid 2 px focus ring; Ctrl+K opens the launcher, Escape closes it, "Invoices" then Enter goes to /billing. The launcher does not find patients (O56).
- Double-click on Submit: the incident form and the patient feedback form each saved exactly one row.
- PAT-08: forgot password, reset email through Mailpit, new password set; the reset ended his other session. Signed in on two devices again, "Sign out all other devices" with confirmation sent the second one to /login. /sessions sends patients to /patient. Sign out, then browser Back, lands on /login with no PHI.
- CA-2 (staff) on /sessions with two devices: "Sign out every other device" ended them at once, the second device landed on /login and this device stayed signed in (no confirmation step, O57).
- Console and network, FB-11 to FB-14: no 5xx. The only console errors are harness ones (Mailpit fonts through the proxy, and connection refused while the server was being rebuilt).

## FB-15 — Coverage close-out and sign-off (9 Dec 2026, 00:33–01:05 PKT)

- Page ledger: matching every shot URL to the 116 routes left 8 routes with no shot. Each was then opened live: /join, /unavailable, /operations/branding, /reception/intake, /queue/rooming/<id> (Adeel, read by Dr. Ayesha; recording is nurse-only), /patient/welcome (lands on the intake step), /patient/symptom-check (permanently redirected to /patient/find-care, covered in FB-04) and /reception/intake/<patient>.
- Staff-assisted intake: PAT-04 picked "My doctor will help me at my first visit" and booked Dr. Ayesha at Al-Shifa for 10 Dec 09:20. REC-1 found him on Patient intake, opened his 14 sections and recorded "None that I know of" for allergies (1 of 14 answered).
- Branding: HA-1 uploaded a PNG logo for Al-Shifa; REC-1's header shows it.
- Dental follow-up: there was no missed dental visit to follow up, so PAT-HERO's 11 Dec Pearl booking was moved to 9 Dec 00:00 PKT with SQL (a disclosed clock fixture, triggers bypassed). Hira marked it no-show, Dr. Omar saw "Missed visit" on Dental follow-ups and completed it as "Patient reached". The date there was US-style (FB-D64, fixed). PAT-HERO's history therefore holds one fixture no-show at Pearl.
- Phone header: Dr. Ayesha's facility switcher sat under the Search and bell buttons at 375 (FB-D61). The 44 px tap rule failed on 83 phone screens (FB-D62). Both fixed; 103 phone pages re-shot with 0 small taps. A long clinic name in the booking select is repeated in full under it (FB-D63).
- Action modules: 84 server-action modules ("use server"). 82 were submitted live during the run; `patient/symptom-check/actions.ts` is unreachable (its page redirects to /patient/find-care, whose actions ran in FB-04); `login/mfa/actions.ts`, `lib/auth/enrollment-actions.ts`, `lib/facility-actions.ts` and `lib/notification-actions.ts` ran on every TOTP sign-in, enrolment, facility switch and critical-result acknowledgement.
- Checks: hospital-web lint clean (one `Date.now` purity error fixed), 241/241 unit tests (a test mock lacked `readFacilities` after FB-D31), token, PHI-log and brand checks pass. New pgTAP `final_boss_encounter_scope_test.sql` (7/7). Migration 323's trigger is now deferred to commit so callers that create their own practitioner row keep it.
- pgTAP on a second, clean Supabase stack (project `wumi-clean`, seeded): baseline at `362d3f5` passed 3,763 assertions with 1 failure. With migrations 321–346 applied, 10 files regressed (FB-D65: three reads with no rate-limit budget; tests written for the behaviour the run fixed on purpose). Migration 347 and six test updates bring it to 3,829 passing in 173 files, with only the same baseline failure (`family_dependents_and_proxy_care_test` #37). Chrome re-check after 347: Adeel's chart and Sana's appointments load normally.
