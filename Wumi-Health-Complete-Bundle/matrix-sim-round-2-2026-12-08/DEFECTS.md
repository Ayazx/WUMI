# Defects found (Matrix run, 8 Dec 2026)
- D1 [P2] Shell header date is UTC: at 04:44 PKT Tue 8 Dec the SA home says "Monday, 7 December 2026" (shot 0001).
- D2 [P2] Org application "Submitted" column shows UTC "2026-12-07 23:45" (PKT 04:45 on 8 Dec) (shot 0010).
- D3 [P3] Org form keeps all values after a successful submit, inviting a duplicate application (0010).
- D4 [P1] FIXED-PENDING. Staff/patient who opens "Set up authenticator app", leaves, and comes back can never enable 2FA: "The authenticator settings could not be updated" (GoTrue 422 mfa_factor_name_conflict on the abandoned unverified factor). Shot 0025. Fix: enrollAuthenticator removes stale unverified TOTP factors first.
- D5 [P3] Sidebar highlights "Staff & invitations" while on My profile (/staff/profile) (0025).
- D6 [P3] Hospital admin home is titled "Clinic administration" (0021). FIXED (M12 close-out): eyebrow reads "Facility administration" (1392).
- D7 [P1, clinical safety] Formulary had no codes resolving to simvastatin, clarithromycin, warfarin or clopidogrel, so the interaction table's only contraindicated pair and all ingredient-level major pairs were unreachable from a web prescription; the pharmacy hard-stop could never fire on a real script. Fix: migration 280 adds SIMV-20, CLARI-500, WARF-5, CLOP-75 with their RxNorm ingredients.
- D8 [P3] Sidebar highlights "Organization approvals" on every /platform/* page (0027). Catalog import file input is unstyled "Choose File No file chosen".
- NOTE pilot: prescribing is fail-closed until a DRAP snapshot is published on /platform/catalog-import. Confirm prod has a live release before 12 Dec.
- D9 [P1] Medication catalog import can never publish a multi-line (LF) snapshot: the page says the digest "matches", the dry run answers checksum_mismatch, because a submitted textarea arrives with CRLF line breaks. Prescribing stays closed on a fresh deployment. Shot 0038. Fix: server accepts the LF form when it is exactly the verified digest.
- D4 VERIFIED: AFTER shot 0053 (HA enabled 2FA after an abandoned setup).
- D10 [P2] "Sign-in email" / "Account phone" cards on staff My profile and patient Security render unstyled: browser-size labels, the "Request email change" button looks like plain text, phone line in a larger font than the rest (0053). Fix: same label/button classes as the password form (contacts.tsx).
- D11 [P3] Active sessions list names every device "node" (sign-in happens server side, so GoTrue records Node's user agent) (0053). FIXED in M12 as D149 (1377).
- D12 [P2] After reject + resubmit, the super admin's facility switcher lists "Al-Shifa Pilot General Hospital" twice; one is the rejected org's inactive facility. Fix: migration 281 (super-admin branch of api_get_my_facilities skips inactive facilities).
- D13 [P3] Directory moderation "sent 2026-12-07" date in UTC (PKT is 8 Dec) (0062).
- D14 [P1 for night shift] Directory moderation "Date you checked it" caps at the UTC date, so from 00:00 to 05:00 PKT the moderator cannot enter today; Publish silently does nothing (native bubble only) (0068, 0071). DB already uses Asia/Karachi. Fix: max = certificateToday() (Asia/Karachi).
- D1 root cause: formatToday falls back to the server's UTC when the user has no facility (super admin). Fix: fall back to Asia/Karachi.
- D15 [P2] Server log: Route "/hospitals/[slug]" "encountered the unstable value new Date() while prerendering" on a real request.
- D16 [P2] Practitioner application status "Sent 2026-12-07" in UTC (PKT 8 Dec) (0086). Same class as D2/D13.
- D17 [P3, a11y] /practice/setup renders two <main> landmarks (onboarding main + a hidden auth-stage main).
- D18 [P2] Practitioner "Update and send again" after "needs info" opens a blank form: PMDC number, names, specialties and all documents must be entered and uploaded again (0097).
- D19 [P3] After resubmission the reviewer sees every document twice (old and new copies, unlabeled) (SA detail page).
- D20 [P3] Practitioner profile preview shows an empty dark box where the photo goes when no photo is uploaded (no initials/placeholder) (0117).
- D21 [P3] SA approval refused with generic evidence_required when the per-specialty "qualification seen" text is empty; the redirect clears every field including the uploaded register screenshot (0136). Retry with the field filled approved (0139). Not fixed (copy names the rule; logged for UX).
- D2/D13/D16 + UTC class FIX: shared src/lib/clinic-time.ts (moved the existing Pakistan-time formatTimestamp from patient-data, plus formatDay); 30 display sites across platform, staff, billing, lab, pharmacy, operations, certificates, refills, notifications, patient timeline now show Asia/Karachi wall time instead of UTC slices. Not changed: rails accrual day grouping and CSV filename dates (settlement logic; separate decision).
- D22 [NOTE/decision] Staff are not required to enroll 2FA; a clinic admin with staff.manage and PHI access can work at aal1 (DB requires aal2 only for super-admin actions). Product/security decision.
- D23 [P3] "ACCEPTED" invite status badge uses the warning (yellow) tone. FIXED earlier: Accepted uses the active tone (status-badge.tsx).
- D24 [P3] Sidebar nav scrolls inside a fixed area with no scroll cue; the last visible item is cut in half at 1280×800 and 1440×900 (0153, 0178).
- D25 [P2] A dental-enabled solo practice gets no dental entry in its sidebar or workspace; the dental schedule is only reachable from a button on /schedule (0237).
- D26 [P2] FIXED (migration 282): permission picker showed an internal note ("seeded unused for the Phase-8 ADMIN-02 demo") and two empty descriptions to clinic admins (0241).
- D27 [P2] FIXED: clinic admin was offered "Remove access"; the DB allows deny only for a super admin with a facility access grant, which has no web UI, so the save failed with a misleading message (0249). UI now offers Remove access only to super admins. DECISION: who may remove role defaults; super-admin facility-access screen missing (api_grant_super_admin_access has no UI).
- D28 [P2] FIXED: generic not_authorized copy said "Your role cannot open patient records" on every refusal (availability, staff, overrides). Now neutral.
- D29 [P2] FIXED: /staff and /staff/[id] decided admin rights from any facility, so a hospital admin switched to their lab (where they are lab admin) saw the invite form and "Invites could not be loaded" + refusal (0341).
- D30 [P2] FIXED: availability editor let reception (nurse role, no availability.write) edit and then refused on save (0325). Now read-only with a note. NOTE: there is no receptionist role; reception runs as nurse.
- D31 [P3] FIXED: lab menu told a hospital "is registered as a clinic".
- D32 [NOTE/decision] Lab menu shows "[PENDING LEGAL: which tests a patient may order without a doctor in Pakistan is not yet confirmed]" to lab admins. Legal decision pending; left as is.
- D33 [NOTE/decision] A lab org owner (lab_admin) cannot invite lab staff; SA created the invites (0341-0345). Matches the open "lab owner inviting staff" decision. Same for a solo dentist inviting a receptionist (SA invited Hira/Salman).
- D34 [NOTE] Pharmacy inbox is a global marketplace: Al-Shifa pharmacist saw 9 masked scripts from Wumi Dev Clinic seed data. Confirm hosted prod has no dev seed scripts before the pilot.
- D35 [P2] FIXED: more UTC renderings (pharmacy movements, visits, sessions, voice, patient visit list) and stale "(UTC)" headers after the clinic-time change.
- D36 [P3] Lab policy "Effective from (UTC, optional)" and other datetime inputs (communications Due, amendments Collected, catalog Valid until) take UTC; staff think in PKT. Communications Due FIXED as D143; lab policy "Effective from" FIXED as D150; catalog import "Valid until (UTC)" left (super-admin only, value is part of the verified snapshot digest).
- D37 [DECISION] Every refusal banner ends in its support code, e.g. "(invalid_identifier)", by design (tests/errors.spec.ts "keeps the code"). The brief counts raw codes as defects; whether patients should see the code is a product call. Left as is.
- D38 [P2] FIXED Patient welcome identity: a CNIC/phone typo round-tripped to the server and cleared every field. IdentityCheck now mirrors the server checks in the browser (setCustomValidity), so nothing is lost.
- D39 [P3] FIXED Health history field errors said only "Check this answer." (e.g. phone "12345"). Now each type says what a valid answer looks like.
- D40 [P1] FIXED Health history: picking a condition from the short list (family health, conditions) still demanded the "Name or description" text, and the coded-name field showed no error, so the patient saw "Some answers need a look" with nothing marked and could not save. The picked condition now names itself, and the name field says what it needs.
- D41 [P3] DECISION/content: Daily life uses one answer set (Yes now / In the past / Never) for every item, so Diet and Sleep read 'Yes, now'. Needs per-item wording.
- D42 [P3] FIXED Health history read-back listed habits and women's-health rows, and the fields inside each row, in storage order (jsonb re-sorts keys); vaccine names read 'Covid 19'. summary.ts now follows the form order; migration 283 names COVID-19/BCG/HPV/IUD correctly.
- D43 [P3] FIXED Health history counted 'Step N of 14' then 'Step 15 of 15' on review. Review now says 'Last step'.
- D44 [DECISION] Front desk registration requires a CNIC; a walk-in child without a B-form or an adult without ID cannot be registered at the desk (self-signup allows 'no ID yet' with a reason). Product call: allow a no-ID reason at the desk?
- D45 [P1] FIXED Front desk duplicate check never warned: it only counted patients the desk could already open clinically, so the same name + DOB + phone registered twice at Al-Shifa with no warning (WMH-82979A3R and WMH-0NXCZ5XV). Migration 284 counts the facility's own register too (count-only, other facilities stay hidden); pgTAP 7b added. The duplicate pair is kept for the M12 merge test.
- D46 [P2] FIXED Duplicate warning showed raw reason codes (phone_surname_birth_date, name_birth_date) and 'Review the match above' with no match shown. Now plain reasons, record count, and what to do next.
- D48 [DECISION/INFRA] Claim-by-OTP can never send: authz.deliver_claim_otp is a stub that returns false, so every patient sees 'We can't send a code' and falls back to the desk. Needs an SMS/WhatsApp sender before the OTP path exists. Desk claim works.
- D49 [P2] FIXED Server-rendered dates without a time zone: front desk claim list ('08/12/2026', ambiguous and UTC), patient intake appointment times (5 hours off on a UTC server), receipt timestamps, health-history 'last sent'. All pinned to Asia/Karachi.
- D47 [P3] FIXED Before a patient profile has a name, the portal header and card showed the e-mail prefix ('fatima.shah') although sign-up asked for the full name. Now shows the sign-up name.
- D50 [P2] FIXED Patient profile > Emergency contact: before personal details exist, the patient could type a contact but Save stayed disabled with no reason. Now says to save personal details first, with a link.
- D51 [P0] FIXED Patient emergency contact could never be saved: api_update_emergency_contact called a rate_limit overload that does not exist, wrote audit columns that do not exist, and mis-called the version check, so every save showed 'request_failed ... contact your facility administrator'. Migration 285 repairs it (and refuses a non-phone as invalid_phone); pgTAP emergency_contact_rpc_test.sql (5).
- D52 [P1] FIXED Health Card 'Active allergies: None reported' when the patient had never answered the allergy question, which an emergency team reads as no known allergies. Now shows the patient's actual answer, or 'Not answered yet'.
- D53 [P3] FIXED Emergency stop screen said "If no number below covers your area" under the list. Now "If none of these numbers covers your area" (English and Urdu).
- D54 [DECISION/CONTENT] Emergency numbers list Punjab and KP Rescue 1122, Edhi 115 and Punjab police 15; nothing for Islamabad (pilot city), Sindh or Balochistan. Each number needs a check on the official page before it is added (migration 265 seed).
- D55 [DECISION/CLINICAL] Symptom guide shows 'Wumi's doctors are still reviewing this guide (pending clinical review)' to patients. Needs clinical sign-off before the pilot, or the line stays.
- D56 [P3] FIXED Patient upcoming visit on a phone: the actions column sat beside the details and squeezed the date into 3 lines; the time read "10:00 GMT+5" and fell back to UTC when a facility had no zone. Actions now drop below on small screens; times read "10:00 Pakistan time"; fallback zone is Asia/Karachi.
- D57 [P2/OPS] Patient booking lists dev seed clinicians (Demo Dentist, Dev Doctor, Wumi Demo Dental) and pre-selects Demo Dentist. Same class as D34: confirm the hosted pilot database has no dev seeds.
- D58 [P2] FIXED Patient 'Past and cancelled visits' on a phone: the date line was shrink-0 and ran past the card edge (clipped 'GMT+5'). It now wraps.
- D59 [P2] FIXED Waiting room offered "Mark as no-show" hours before the appointment (marked Sadia Noor absent at 05:57 for 09:15) and the badge read "NOSHOW". A no-show has no undo on this screen, so the option now appears only once the appointment time has come, and the badge reads "No-show". DECISION: the database still accepts an early no-show (pgTAP suites mark future appointments); say if the database should refuse it too.
- D60 [DECISION] Rooming vitals need an explicit per-person 'rooming.vitals.write' grant on top of the nurse role (authz.can_record_appointment_rooming). Without it a nurse's waiting room shows no 'Rooming vitals' and no hint why. Granted to Saima by the clinic admin in Chrome. Product call: make it part of the nurse role, or show the nurse a hint.

## D61 [P1] Rooming vitals: implausible values accepted, half BP clears the form
- Seen: NURSE Saima, /queue/rooming (Zara Ahmed). Systolic 128 + pulse 78 without diastolic -> server refusal invalid_rooming_measurements and every typed value was lost. Server bounds are loose (temperature -100..150 C) so a Fahrenheit 98.6 in the C field saves.
- Fix (UI): min/max fat-finger guards on every rooming input (measurements.ts ROOMING_FIELDS), new BloodPressurePair client check (pair required, systolic >= diastolic) so the browser blocks before the round trip.
- Decision: tighten server bounds in the rooming RPC (clinical owner to pick the ranges).

## D62 [P2] Worklist with no active facility shows a red not_authorized error
- Seen: DOC (two memberships, none selected) opens /worklist and /worklist/results -> danger banner "Your role does not allow this here... (not_authorized)". The page invented that error client-side when no facility was chosen.
- Fix: no fake error; a warn banner asks the clinician to choose a facility with Switch facility (same idea as the queue page).

## D63 [P2] "Your worklist is clear" while patients wait for this doctor
- Seen: DOC /worklist at Al-Shifa says clear while Hamza and Zara are checked in and roomed for Dr. Khan. The worklist RPC lists drafts, open orders and patients already seen; arrivals live only on /queue.
- Fix (copy): the empty state now says checked-in patients wait in the waiting room and links there.
- Decision: add a "Waiting for you" section (arrived appointments for this practitioner) to api_get_clinician_worklist.

## D64 [P2] Doctor sees raw keys in the patient-reported history
- Seen: DOC chart for Zara: "Lmp: 2026-11-25", "Tobacco Smoked: never", "Physical Activity", "Twice Daily"; symptom check "Age band: Adult 18 64 · Duration: Weeks 1 4 · How bad was it: 3 · Suggested: cardiology, medicine".
- Fix: migration 286 makes authz.intake_label sentence case with clinical names (Last menstrual period, Pregnancies (gravida), Births (para), Smoking, Diet, Pregnancy). Panel labels symptom-check answers (Age: 18 to 64 · Going on for: 1 to 4 weeks · Severity now (0 to 10): 3) and specialties (Cardiology, Medicine).

## D65 [P2] Worklist times in UTC and raw encounter class "AMB"
- Seen: DOC /worklist "Started 08 Dec, 01:06" for a visit opened at 06:06 Pakistan time; visit type "AMB"; chart "This encounter" row "ENCOUNTER AMB"; /visits "Encounter class: AMB".
- Fix: worklist formatter pinned to Asia/Karachi (same shortcut as lib/clinic-time); new lib/encounter-class.ts maps AMB/VR/EMER/IMP/HH to Outpatient/Telehealth/Emergency/Inpatient/Home visit on worklist, chart and visit page.

## D66 [P1] Doctor's Confirm/Correct vanishes from the chart under private sharing
- Seen: DOC corrects Zara's "Type 2 diabetes mellitus without complications" to "Type 2 diabetes mellitus, on metformin, HbA1c not yet checked". The clinician row was saved but Active problems still showed only the patient's wording. api_reconcile_reported_fact wrote no source_encounter_id, and the summary hides clinician rows not tied to a facility encounter under private posture.
- Fix: migration 287. Reconcile ties the clinician copy (conditions, allergies) to this facility's in-progress visit; the summary shows a reconciled report once, as the clinician copy. pgTAP +2 in patient_health_history_intake_test.sql.
- Note: rows reconciled before 287 stay unlinked (local test data only).

## D67 [P2] api_list_facility_clinicians had no rate limit (base commit, failing rate_limit_coverage_gate)
- Fix: migration 288 adds clinical_read 600/h; function made VOLATILE because the limiter writes.

## D68 [P1] Visit note autocomplete: Tab/Enter don't accept, Enter submits the note
- Seen: DOC types "denies chest pai" (suggestion "chest pain" shown), presses Tab: nothing accepted. Types "left whee" (suggestion "wheeze"), presses Enter: suggestion not accepted and the whole visit note was submitted (?ok=saved). The field hint says "Tab/Enter accepts"; the handler only accepted after an ArrowDown highlight.
- Fix: clinical-autocomplete-input and the symptom TermInput in consultation-editor accept the highlighted suggestion, or the top one when none is highlighted, on Tab/Enter while suggestions show.
- Note: the symptom fields (TermInput) ignore the vocabulary pack; only the narrative fields use it. Product decision whether packs should cover symptoms.

## D69 [P2] Specialty vocabulary packs are seed-sized and have no fallback
- Seen: Pediatrics, Dental, Internal medicine: "left whee" in Respiratory gives no suggestion (packs hold 1 to 8 phrases per field; Internal medicine exam has 1).
- Fix: suggestClinicalPhrases adds general-practice phrases after the pack's own (unit test added). Content decision: grow the packs with clinical owners.

## D70 [P1] A wrong diagnosis can't be seen in the visit or withdrawn
- Seen: DOC added E11.2 "Type 2 diabetes mellitus with renal complications" by mistake (meant E11.9). The visit's "This encounter" list never shows diagnoses, there was no remove/void control and no RPC, and the wrong code sat on Active problems.
- Fix: migration 289 api_list_encounter_diagnoses + api_withdraw_encounter_diagnosis (open visit only, encounter.write at the visit's facility; the mirrored problem-list entry kept as entered-in-error/inactive). Diagnosis panel lists the visit's diagnoses with "Recorded in error". New pgTAP encounter_diagnosis_withdraw_test.sql (8 pass).

## D71 [P2, decision] Lab order has no CMP panel and no STAT priority
- Seen: runbook asks for a STAT CMP. The doctor's Lab order lists 7 tests (no CMP/BMP) and has no priority field; the order RPC sets routine. Content (catalog) and product decision.

## D72 [P0] Prescriber gets an all-clear for a contraindicated pair (simvastatin + clarithromycin)
- Seen: DOC prescribed Simvastatin 20mg OD to Ghulam Rasool (PAT07), then Clarithromycin 500mg BD. The form said "No matches found in the recorded allergies or current medicines checked for Clarithromycin" and sent it. The knowledge base holds 36567+21212 as contraindicated, but the prescriber preview only ran a client-side allergy/duplicate name match; drug-drug checks ran only at the pharmacy. The database's prescribe-time mode (patient + candidate ingredients) was never called.
- Fix: checkPrescriptionInteractions server action (formulary_ingredients -> api_check_medication_safety prescribe-time mode) feeds a live "Drug interaction with a current medicine" panel with tier, mechanism and what to do; contraindicated/major (or a check that cannot run) needs "I reviewed this interaction" ticked, and prescribe re-checks on the server and refuses with interaction_review_required. The all-clear line now only shows when the interaction check ran clean.
- Limits: registered market products still rely on the pharmacy check (copy says so); the acknowledgement is not stored on the prescription (decision: add an interaction-override field like the allergy override).

## D73 [P0] Doctor's hourly clinical_read budget runs out mid-clinic
- Seen: after ~30 minutes of consultation work the prescribing interaction check failed; rate_limit_counters showed clinical_read = 600/600 for Dr. Khan. One chart render spends ~14 clinical_read calls (summary, timeline, care thread, consultation, diagnoses, care plans, immunizations, certificates, referrals, refills, reported history, symptom summaries...), and every save/order/sign re-renders: ~40 renders/hour. Once spent, every chart read and the safety check refuse.
- Fix: migration 290: the general 600/hour clinical_read budget becomes 3000/hour inside authz.rate_limit; stricter limits on the same bucket (certificate verify 120/hour) unchanged. pgTAP clinical_read_budget_test.sql (3 pass).
- Decision: the exact budget; longer term charge one read per chart render instead of per panel. Note the certificate verifier shares the counter, so after 120 reads in an hour a user cannot verify certificates.

## D74 [P2] Interaction copy shows internal design references to clinicians
- Seen: the contraindication panel read "This is the DANGER limb (D6-41): the harm is life-threatening..."; two more rows carry "(D6-41)" and "(D6-42(c): ...)".
- Fix: migration 291 removes the internal references; clinical text, tiers, sources and ids unchanged. rx02_reference_layer_test passes.
- D75 Staff care-messages panel showed patient wording ("Send a note to your care team"). Copy now depends on viewerKind. Fixed, re-shot 0710.
- D76 Referral specialty list had no rehabilitation entry; doctor had to use Other. Added "Physical Medicine & Rehabilitation" (catalog name). Fixed, re-shot 0711/0712.
- D77 Sending a referral from inside a visit dropped ?visit=, leaving the visit. Modal now returns to the visit. Fixed, re-shot 0722.
- D78 A referral the sender cancelled stayed on the worklist asking the sender to review their own withdrawal. Migration 292 + worklist copy; pgTAP 32/32. Fixed, re-shot 0743.
- D79 (PHI) "Print certificate" called window.print on the whole chart: visit note, history, messages and the "never printed" private clinical notes went to paper; revoked certificates were printable. Now prints only that certificate, private notes and controls print-hidden, no print on revoked. Fixed, re-shot 0740/0741.
- D80 Every print from the staff shell squeezed into the 248px sidebar grid column. .wumi-shell prints as block. Fixed, re-shot 0742.
- Decision candidate: printed certificate carries the WMC code but no line telling an employer where to verify it (and /verify sits inside the staff shell).
- D81 Rooming vitals panel said "awaiting review" forever; doctor had to retype every reading. Vitals form now prefilled from the latest rooming set, panel retitled. Fixed, re-shot 0748. (Doctor's Vitals form has no SpO2 or respiratory rate fields: scope note.)
- D82 "This encounter" list showed FHIR jargon (SERVICE REQUEST, REVOKED, IN-PROGRESS). Plain labels. Fixed, re-shot 0749.
- D83 Sign and close sent the author to "This record is not open to you" (private chart). Now opens /visits/[id]?ok=signed. Fixed; Chrome re-run on Ghulam's sign in M8.
- D84 Signed visit summary showed "Diagnosis —": RPC read encounters.diagnosis_display, which nothing writes. Migration 293; pgTAP 9/9. Fixed, re-shot 0755.
- D85 After one addendum the visit is "amended" and the author was locked out of further addenda. Fixed, re-shot 0756/0757.
- Decision: under the private default, the doctor loses Zara's chart (and its export) the moment the visit is signed. This is the pending "doctor access after close" decision; export verified from Ghulam's open chart instead (0758/0759).
- D86 (governance) Any facility member with encounter.write (every nurse) could sign and close another clinician's open consultation; no signer recorded. api_finalize_encounter now author/assigned-practitioner only (migration 294, pgTAP lifecycle 28/28, 6 other finalize suites green); chart hides the sign control for non-authors. Re-shot 0771 (nurse) / 0773 (doctor).
- D87 Rehab page refusal said "Open the visit in its active facility…" when the real rule is "your own visit". Copy fixed, re-shot 0772.
- Finding (decision): while a doctor's visit is open, the chart drops every other clinician into that draft (they can edit the doctor's note) and offers no way to start their own visit, so a physio cannot open a rehab encounter until the doctor signs. Not changed.
- Harness: staff passwords are Firstname@Pilot2026!; Wumi@DevTest2026 belongs to wumihealth.dev accounts. One wrong-password step-up was a genuine refusal (reauth_failed, 0765).
- D88 Pharmacist's decline reason never reached the prescriber (bell said "declined", chart said CANCELLED, no why). Migration 295 api_list_declined_prescriptions (author only, pgTAP 26/26); warn banner above "This encounter". Fixed, re-shot 0787; doctor then prescribed the suggested azithromycin (0788/0791).
- D83 re-run: DOC signed Ghulam's visit and landed on /visits/ca67e374…?ok=signed (0805). Verified.
- D89 Held prescriptions showed raw "ON-HOLD" to pharmacist and doctor. StatusBadge + chart label "On hold". Fixed, re-shot 0797/0798.
- D90 Patient portal showed prescriber shorthand "OD". Plain "once daily" etc. Fixed, re-shot 0807.
- D91 "1 refills allowed". Pluralised. Fixed, re-shot 0818.
- D92 [P1] Dispensing never drew from stock: the web form called api_dispense_medication, never api_dispense_from_lot, so lot balances stayed at 200 after dispenses and recall quarantine could not trace recipients; counselling/handover were never recorded. Migration 296 api_list_dispensable_lots (holding pharmacist only, exact prescribed product; pgTAP recalls suite 68/68); form shows lot picker, handover (patient/carer + relationship) and counselling confirmation when stock exists, otherwise the old path. Fixed: GLU-2711 200→140 with ledger -60 (0828); partial fill 10 of 30 appears in reconciliation (0835). Layout fixes (lot text cut, tall button) re-shot 0825/0826.
- Finding: the hold reason is stored (encrypted, audit) but never shown on the held card, so the next shift sees "On hold" without why. Not changed.
- Finding: prescriber form has no dispense unit, so the pharmacist must pick it on the untracked path (lot path takes the lot unit).
- Finding: generic->brand substitution flow exists in the DB (0252) but has no UI; lot picker offers only the prescribed product.
- Test-env note: pharmacy_inventory_recalls_test collides with the simulation's seeded PK catalog release; ran with that release withdrawn inside the test's rolled-back transaction.
- M8 coverage: masked queue, contraindicated block + decline, major interaction with coded reasons + step-up (bad password refused), hold (empty reason refused) and resume, dispense, patient dose log, refill request / pharmacist short-reason refusal / approve, duplicate refill cancel, stock receive ledger, partial fill, reconciliation. Not exercised: owner reassignment (no unowned claim exists).
- M6 path: the signed private chart closed to Zainab; she requested patient permission (0837-0839).
- D93 Patient consent request showed only "Zainab Farooq", with no role or facility. Migration 297 adds grantee_detail; shown on pending and active cards; grantee badge reads Clinician/Facility. Fixed, re-shot 0841/0845. (No pgTAP for the label.)
- D94 [P1] "Approve with these terms" always failed (pending_scope_unavailable): api_update_consent_scope refused non-active consents, so a patient could only accept a clinician's terms or decline. Migration 298 + pgTAP consent_scoping 16/16. Fixed, re-shot 0844/0845 (view and update, expires Jan 7, 2027).
- D95 Rehab entitlements never listed (page passed p_patient_id null), so "Record covered session" was unreachable. Now uses the visit's patient. Also: session/referral confirmations no longer say "plan saved"; no session button once exhausted; progress form prefills the plan's review date. Fixed, re-shot 0855-0867. Exhaustion refusal verified on the 3rd of 2 sessions.
- Decision: no screen or RPC records a payer's session authorization (authz.rehab_visit_entitlements is only filled from outside). Seeded one by SQL for the run (SIM-PAYER-AUTH-0001). Who records payer authorizations is the person's call.
- M6 verified: plan create (empty refused), progress, covered sessions, plateau and interrupted-care return referrals; PAT07 sees the Orthopaedic Surgery referral on /patient/appointments (0866).
- Finding: patient booking panel defaults to "Demo Dentist / Wumi Demo Dental" for a non-dental patient (first clinician alphabetically).
- Regression caught: first cut of migration 297 replaced the rate-limited api_list_my_consents wrapper (rate_limit_coverage_gap). 297 now changes only _unbudgeted and restores the wrapper; gate passes; D93 re-shot 0886.
- D96 Patient "Book a lab test" without a doctor's order showed nothing to choose. Now lists labs taking online bookings, with a plain empty state. Fixed, re-shot 0870/0871.
- D97 Cancelled booking detail still said "Sample pending" and offered "discuss results". Closed bookings say "No sample taken" and hide the block. Fixed, re-shot 0879.
- D98 Lab could mark a booking "missed" hours before its slot. Migration 299 refuses booking_not_due (pgTAP lab_discovery 54a); button only shown once the slot starts. Fixed, re-shot 0887.
- D99 Doctor's lab order form had no CMP/electrolytes and no priority, so a STAT order was impossible. Added common analytes and routine/urgent/STAT. Fixed, STAT CMP ordered for Zara (0892/0893).
- Finding: a lab-declined booking shows as plain "Cancelled" on the lab's list. Finding: lab menu shows raw "[PENDING LEGAL: …]" text to the lab admin. Finding: pharmacy returns list shows a raw dispense id.
- D100 Specimen "Collected (UTC)" made Pakistani techs type UTC; wall time was stored 5h off. Read as clinic time (+05:00, like MAR); STAT/Urgent label instead of raw "stat". Fixed: entered 07:38 stored 07:38 PKT (0900).
- D101 Specimen log said "replaces d9e7b2b2" (raw ids). Shows barcodes; date no longer wraps. Fixed (0908/0909).
- D102 [P1] A held lab order could never be resumed; the only action left was Reject. Migration 300 api_resume_service_request (pgTAP lab_claim 19/19, tenant gate 5/5) + Resume button. Fixed: resumed (0917/0918), doctor bell "A held lab order is being processed again" (0920).
- D103 Result inputs were ragged (width depended on unit text). Fixed (0924).
- D104 [P1] Result entry ignored the lab's approved analyzer critical limits (K critical high 6.5), so 6.8 saved as plain H, no critical alert would fire. Migration 301 (pgTAP analyzer suite 74/74, entry/interp/unit/publish suites green). Fixed: K 6.9 "Critically high (HH)" (0927); release raised lab_critical_alerts; doctor saw it on /worklist/results.
- Note: runbook's "critical K 6.4" is below this lab's approved 6.5 limit, so 6.4 correctly flagged H; 6.9 used for the critical path.
- D105 Chart context "Recent results" listed names only, hiding a critical potassium. Shows value, flag, provisional; critical first. Fixed (0930).
- D106 Encounter list showed "DIAGNOSTIC REPORT … REGISTERED". Now "Lab report … awaiting results/provisional/released". Fixed (0931).
- D107 Critical follow-up worklist: unstyled "Acknowledge receipt"/"Record follow-up" buttons, raw "HH", off-house textarea. Fixed (0938-0941); ack, short-note refusal, follow-up recorded.
- D108 [P1] After a signed correction the patient and doctor saw 6.2 with a bare "Corrected" badge (patient had been told 6.9 critical). Migration 302 api_list_report_corrections (patient/proxy/lab-access clinician/orderer; pgTAP 77/77). Patient report and doctor's visit now say what changed, when and why (0956/0957). Lab lineage flags readable. Regression caught in run: first cut was STABLE, PostgREST ran it read-only and the rate-limit write failed; made VOLATILE.
- M7 verified: STAT claim, accession (duplicate barcode refused), hemolyzed reject (no reason refused), recollect with lineage, hold/resume, invalid value refused, critical draft, wrong step-up refused, release, doctor ack/follow-up, patient report, lab-admin correction (no reason refused), booked FBS result released ("Result ready"), accession charge posted then reversed (no reason refused).
- Finding: patient's lab-booking list still says "Sample collected" after the result is released (detail page says "Result ready").
- Finding: critical alert card has no link to the patient's chart.

## M9 dental (shots 0967–1087)
- D110 Waitlist refusal for a patient new to the clinic was opaque → copy tells desk to book from Available times. Verified 0979.
- D111 WhatsApp reminders empty state gave no reason → names that no booked dental practice sends WhatsApp. Verified 1086 (PAT07).
- D112 Imaging study date accepted a future date in the picker and the refusal blamed "identifier and visit access" → `max` = clinic today (clinicToday helper) and refusal names the date. Verified 1008 (before) / 1087 (after).
- D113 Stage status showed raw `pending` / `booked`, surface options lowercase → stageStatusLabel (staff and patient wording), SURFACES labels, StatusBadge for fitting status on plan and lab queue. Verified 1022, 1041, 1053.
- D114 Lab case could be created / revised with a due time already past (SQL 303 refuses `dental_case_due_in_past`; copy on plan and lab queue; pgTAP 21/21). Verified 1026 (before), 1029/1030 (after), 1043/1044 (revise).
- D115 Patient stage card did not show the follow-up check; stock unit options lowercase; "1 of 1 pieces" → fixed. Verified 1068, 1085.
- D116 Daily reconciliation "1 stages" → "1 stage". Verified 1078 (before) / 1084 (after).
Coverage: book, waitlist add/dismiss/refusal, patient self-book/move/cancel, check-in gate, odontogram finding + perio (range refusal), imaging link/duplicate/future refusal/withdraw, stage proposal (tooth refusal), plan create (empty refusal), stage→plan→booked fitting, lab case add (past refusal), dispatch, revise (past refusal), receive, remake (empty refusal), re-dispatch, receive, chair reassign, accept lab work, patient acknowledge/approve/decline/withdraw/re-approve, sign at wrong visit refused, sign at fitting visit, recall closed, charges prepared, invoice issued, daily reconciliation, materials/PO (over-receive refusal)/receipt/usage/expense.
Local-only test data (not committed): Qureshi service_catalog rows (Crown prep 4,500, Crown fit 12,000, consultation 1,500) because no price-list editor exists; fitting appointment moved from 15 Dec to 8 Dec 20:30 with triggers disabled so the fitting-visit sign-off could run today.
Findings (no code change): scribe is off unless an OpenAI key and data-processing approval are configured (route 404s by design); each completed stage becomes its own draft invoice; a staff-booked dental visit cannot be moved by the patient or from the queue (only cancel); patient stage cards do not name the plan, so two identical procedures look the same.

## M10 inpatient and ED (shots 1088–1190)
- D117 ED triage accepted HR 500 and temperature 98.6 (°F typed as °C). Form now caps each vital (HR 0–300, RR 0–80, SpO₂ 0–100, SBP 0–300, DBP 0–200, temp 25–45) and SQL 304 authz.ed_validate_vitals refuses the same bounds (pgTAP ed_acuity 53/53). Verified 1182 (browser cap) / 1183 (server refusal, cap removed).
- D118 Scheduling a dose before admission returned a generic "invalid" refusal. SQL 305 raises mar_schedule_outside_stay (before admission or >30 days ahead) with plain copy (pgTAP MAR 69/69). Verified 1185.
- D119 MAR status and history showed raw "administered" / "held" beside "Scheduled" / "Due". Readable labels. Verified 1162.
- D120 A held dose offered the prescriber "Amend to held" (a no-op). Amend options now exclude the current outcome. Verified 1162.
- D121 Correcting a disputed handover reset the receiving nurse to blank, so "Sign and send corrected handover" was blocked. SQL 306 returns incoming_id; the correction preselects the original nurse (pgTAP MAR/handover 69/69). Verified 1158/1159, then Bilal acknowledged (1161).
- D122 [P1] Signing an inpatient stay's encounter with no note closed it; discharge needs a non-empty signed note and an addendum does not supply one, so the bed could never be released (1171–1176). SQL 307: api_finalize_encounter refuses inpatient_discharge_note_required while the stay is open; chart copy added (pgTAP bed ops 21/21, finalize suites green). Verified 1178 (refused), 1181 (signed with note).
- Copy: cannot_grant_unheld_permission now says to ask Wumi support. Verified 1188.
Coverage: admit (verify box), ED triage/reassess/consult/disposition/departure, MAR schedule (past + pre-admission refusals), administer (five-rights browser + server refusal), hold (no-reason refusal), doctor cancel, handover send, dispute (no-reason refusal), correction, acknowledge, bed transfer, reconciliation, discharge refused without note, empty sign refused, signed note, discharge.
Local-only data: permission overrides for Saima, Bilal and Ayesha seeded by SQL (reason "LOCAL SIM SEED: no UI path can grant this (decision pending)"); the D122 encounter reopened by SQL so the fixed flow could be re-run.
Decisions for the person: no UI path grants ED/inpatient permissions (HA cannot grant what HA lacks; SA cannot see hospital staff), joins the rehab permission decision. No UI creates an EMER encounter, so ED identity reconcile and ED→admit are unreachable.
Findings (no code change): admission source list shows app IDs only (one "WMH-CYQ9PY6*"); a once-daily order can be scheduled several times a day (no frequency check); nurses cannot schedule or cancel doses (doctor only, by design of can_schedule); bed board dates use "2026-12-08 08:34" while MAR uses "8 Dec 2026, 08:34 PKT"; "Dental treatment" button appears on hospital visits at a facility with a dental service.

## M11 billing (shots 1189–1216)
- D123 Empty draft: "Issue invoice" was disabled with no reason, and the line-count card's caption read "PKR". Now "Add a charge before issuing." and "charge/charges". Verified 1211.
- D124 A negative unit price (or zero quantity) reached the table CHECKs and showed request_failed. SQL 308 refuses invalid_amount / invalid_quantity by name (pgTAP billing_core 18/18; payment_idempotency, rails_ledger green). Verified 1192 (before) / 1212 (after).
- D125 Payment method showed raw "cash", "bank_transfer" in the form, payment log, receipt and dental daily reconciliation. One label map (lib/payment-methods.ts). Verified 1213 (form), 1215 (receipt).
- D126 Overpaying returned request_failed: the billing RPCs' { reason } codes (exceeds_outstanding, invoice_not_payable, not_draft, empty_invoice, has_payments, already_void, service_not_found) had no copy. Added, with a unit test in tests/errors.spec.ts. Verified 1196 (before) / 1213 (after).
- D127 Receipt header said "paid" (raw status). Uses the status badge's label (statusLabel). Verified 1215; print media black on white (1216, @page 10mm).
- D128 Invoice stat values wrapped ("PKR / 20,000.00") in the four-up row at 1440px. StatGrid value now scales to its card (container query, clamp 1.25–1.875rem). Verified 1214.
- D129 A voided invoice still showed "outstanding PKR 20,000.00" to staff (the patient portal already said "Voided"). Staff page now says "Voided, nothing owed". Verified 1214; patient side 1210.
Coverage: open billing from queue, empty-issue gate, negative line refusal, two lines, issue, overpay refusal, 50% card payment → Partially paid, remaining cash → Paid, Rails 2.5% (37.50 + 37.50 = 75.00 of 3,000), receipt screen and print, PAT01 bill and invoice, mistake invoice issued, void without reason refused, void with reason, PAT02 sees it under Voided.
Findings (no code change): draft lines cannot be removed before issue (only void after); app IDs can end in a Crockford check symbol such as "*" (by design, migration 022) — earlier "WMH-CYQ9PY6*" note withdrawn.
- M10 addendum: clean discharge verified 1224 after reconciliation + signed note. The "due dose without an outcome" discharge blocker was not reached live (the 09:00 dose was not yet due when discharge ran); covered by pgTAP inpatient_mar_and_handover only.

## M12 (family care, consent, break-glass), 8 Dec 2026

| ID | Defect | Fix | Proof (BEFORE → AFTER) |
|---|---|---|---|
| D130 | Caregiver panel copy: unclear success message and lock labels | family-care-panel.tsx plain copy | earlier M12 shots |
| D131 | Vault PIN accepted 111111 / 123456 | migration 309 `pin_too_simple`, vault-actions copy; pgTAP vault_pin 7a–7c | earlier M12 shots |
| D132 | Doctor App ID search on Find a patient refused `not_authorized` (only App ID path was the merge finder, needs patient.merge) | migration 310: api_lookup_patient resolves an App ID (any case); reception action skips merge finder on clinician path; pgTAP clinical_write_rpc 11a | 1248/1249 → 1257, 1259, 1261 (unknown ID: "No matching patient"), REC regression 1262 |
| D133 | Chart offered "Start a visit" under a view-only patient grant; save refused as a role problem | migration 311 summary `access.can_write`; chart hides write sections with plain explanation; stale "Consent request sent" flash dropped on open chart; pgTAP consent_scoping 9a/11a | 1275 → 1276, read-write 1280 |
| D134 | Patient consent banners used jargon ("revoked atomically and fenced…", "1 active grants") | consents/page.tsx plain copy, singular/plural | 1283 → 1290, 1289 |
| D135 | Patient timeline titled a revoked grant "Consent granted", a declined request "Consent revoked", no clinician name | migration 312; pgTAP longitudinal_timeline 17 | 1291 → 1292 |
| D136 | Break-glass modal reset Emergency category after a refused password (React form action reset) | consent-breakglass-modal.tsx submits via onSubmit | 1300 → 1307 |
| D137 | Emergency access opened chart with no sign it was emergency access or when it ends | migration 313 `access.break_glass_until`; chart header "Emergency access, audited, until …" | 1304 → 1305 |
| D138 | Patient access history named the staff member's oldest facility, not where access happened (break-glass at Al-Shifa shown as evening clinic) | migration 314 uses grant facility, else lists every facility; pgTAP access_history 15 | 1310 → 1312 |
| D139 | Access history showed raw table names, "Authorized actor", "Name unavailable · Facility unavailable" for the patient's own and system actions | migration 314 `is_self`; page shows You / Wumi system / plain record names | 1309 → 1313, 1314 |
| — | reauth copy said "Signing and dispensing…" in break-glass | errors.ts generic copy | 1307 |

Findings, no change: revoking a grant leaves an open visit's treating relationship in place until the visit is signed (ties to the pending "doctor access after visit closes" decision). Local-only: Dr Ayesha's password reset to Ayesha@Pilot2026! in local auth to run break-glass step-up.
| D140 | Privacy vault could never hold anything: api_add_to_vault/api_remove_from_vault had no UI, so "Protected items" stayed 0 | consents page lists visits while unlocked with Move into vault / Remove from vault (setVisitProtection action); vault_locked copy | 1328 → 1329, doctor sees "Visit recorded" 1331 |
| D141 | Vault unlock expiry shown in UTC ("09:29:00 UTC") in the patient portal | vault-controls uses clinic time | 1328 |

Write-freeze cycle (CA incident, stop writes, REC registration refused facility_frozen with draft kept, acknowledge, allow writes, resolve, REC retry registers WMH-M9YPKSRD): 1317–1326, no defect. Finding: "Stop all writes" has no confirm step (reversible).
Break-glass review by CA recorded as Justified: 1313/1315/1316.
| D143 | Communications follow-up "Due (UTC)": entry read as UTC but shown back in clinic time (enter 10:00, see 15:00) | entry read as Pakistan wall time, label "Due (clinic time)" | 1336 → D143 shots (16:00 in, 16:00 shown) |
| D144 | Automation workers page had no link anywhere (URL only) | link on Operations | D144 shot, link navigates |
| D145 | Security report had no way back to Operations | PageHeader back link | D145 shot |

DECISION (not fixed): patient feedback "Request assisted support follow-up" is stored but reaches no staff screen (only a suppressed aggregate count). Needs a product call on where it lands and what identity staff may see (recommend: comms handoff queue, channel portal, showing App ID). PAT01 submission 1332/1333; CA queue empty 1334/1335.
Note: /operations/voice does not exist (voice lives in Communications); Platform catalog import still labels "Valid until (UTC)" (SA only, left).

| ID | Defect | Fix | Proof (BEFORE → AFTER) |
|---|---|---|---|
| D146 | Opening a merged-away patient's chart (old App ID link) showed a fenced "no access" page with no way to the surviving record | chart calls `patient_root` when access is denied and redirects to the survivor with a merged note | 1351 → redirect to WMH-82979A3R |
| D147 | Forgot-password "lost email" help addressed staff only; patients had no route | heading "Lost access to your email?", staff and patient routes in one line | 1359 → AFTER shot |
| D148 | Reset-password form showed the server mismatch error and the live mismatch hint together (same message twice) | server error hidden while the live hint shows | 1360 → AFTER shot |
| D149 | Every signed-in device listed as "node" with the server's IP (sign-in runs in a server action, so GoTrue recorded the Next server); patient page also showed "Last active —" | browser User-Agent forwarded on server and middleware Supabase clients; shared `deviceName()` ("Chrome on Linux") on patient and staff pages; last active falls back to sign-in time | 1376 → 1377, 1379 |

PAT08 close-out: password reset via Mailpit, 4 themes × 1440/1280/375 (1363–1374, no overflow), revoke all other devices (1378 → 1380, revoked browser lands on /login 1382), sign out then Back shows only /login, no PHI (1383 → 1385).
Finding, no change: the session IP is still the app server's (172.18.0.1 locally, Vercel's in production) and every auth call reaches Supabase from the server IP, so Supabase per-IP auth rate limits are shared by all users. Worth checking before the pilot clinic's morning sign-in rush.
| D150 | Lab policy "Effective from (UTC)" read the entry as UTC and showed it back in clinic time (enter 10:00, see 15:00) | read as Pakistan wall time, label "clinic time" (same fix as D143) | 1387 → 1388/1389 ("From 2026-12-09 10:00") |
| D151 | "Retire" on an active analyzer policy acted in one click; it removes the critical call-back limits and restoring needs a new proposal plus a second director | Retire opens a confirm with the consequence; Confirm retire submits | 1393 → 1394 (open), 1395 (cancel), 1396 (done) |

Open, not fixed (P2/P3, logged earlier, outside the pilot's clinical paths): D3 org form keeps values after submit; D8 catalog import file input unstyled (super admin); D15 server log warning on /hospitals/[slug]; D17 a hidden second <main> after soft navigation (React keeps the previous route hidden); D18/D19 practitioner resubmission starts blank and the reviewer sees documents twice; D21 SA approval clears fields on refusal; D24 sidebar's last item half visible at 1280×800 and 1440×900 (scrollbar shows on hover only); D57 confirm the hosted pilot database has no dev seed clinicians.

## Round 2 (8 Dec 2026, shots 1400–1472)

Asks from the user's review, then the open list above.

| ID | Problem | Fix | Shots |
|---|---|---|---|
| D152 | Only the super admin could invite staff to a lab or a solo dental practice | lab_admin holds staff.manage (migration 315); the staff page asks the database for staff.manage at the active facility; a lab offers only lab roles, and only a hospital offers Hospital administrator | 1400 → 1401, 1402, 1403 |
| D25 | Dental had no sidebar entry, its buttons showed at clinics without dental, and nobody could switch dental on for a clinic or hospital | capability "dental" (migration 316) drives "Dental chairs", Dental schedule and Dental treatment; super admin switches dental per facility with a reason on Feature switches (migration 318) | 1404, 1405, 1422–1434, 1446, 1447 |
| D153 | No price list editor; prices were seeded by SQL | Billing → Price list: add, edit, retire, bring back (migration 317); feeds the invoice charge picker | 1406 (refusal before fix), 1407–1421 |
| D154 | New read RPCs were STABLE, and PostgREST runs those read-only, so their rate limit failed with request_failed | made VOLATILE; pgTAP now fails if any rate-limited api_ function is STABLE | 1406 → 1407 |
| D155 | No screen made an EMER encounter, so ED identity reconcile and ED to admit were unreachable | at a hospital the visit form offers "This is an emergency department visit" (one way) | 1435–1445 |
| D3 | Org registration form kept its values after submit | form remounts on success | 1468 → 1469 |
| D8 | Catalog import file input unstyled | house file: classes | 1470 |
| D15 | "unstable value new Date()" on /doctors and /dentists pages; social image base was localhost | request-time marker in practitioner metadata; metadataBase from NEXT_PUBLIC_APP_URL | curl + /tmp/next.log clean |
| D18/D19 | Resubmission started blank; reviewer saw replaced documents with no label | earlier answers and documents come back (CNIC re-entered); reviewer sees "Replaced by a newer upload" (migration 319) | 1461, 1462, 1463, 1464 |
| D21 | Approval refusals cleared the reviewer's form | the two common refusals (missing register evidence, validity date not after today) are now caught in the browser before sending; a server refusal still clears the form | 1457, 1458 |
| D24 | Last sidebar item half visible at 1280×800 | sidebar fades at the bottom, with a thin scrollbar | 1471, 1472 |
| D156 | "Feature flags" in the sidebar, "Feature switches" on the page | sidebar says Feature switches | 1470 |

Still open: D17 (hidden second main after soft navigation), D57 (prod seed check), the nav highlights "Organization approvals" on the catalog import page, a refused price form clears what was typed, and the capability cache means a dental switch reaches open sessions within 20 seconds.
