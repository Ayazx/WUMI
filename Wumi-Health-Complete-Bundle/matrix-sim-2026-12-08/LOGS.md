# LOGS: The Matrix, live-Chrome simulation (8 Dec 2026)

Each step ran in its own Chrome context per role: super admin, hospital/clinic admin, reception (a nurse login), nurse, doctor, lab admin, lab tech, pharmacist, rehab, dental reception and dental admin, plus 8 patient personas. Staff signed in through /login with TOTP and patients confirmed through Mailpit. Every action has BEFORE and AFTER PNGs, and each shot was audited for banners, clipped or truncated controls and horizontal overflow, then read by eye. `shot-index.jsonl` lists every shot with its audit result. 63 of 1,396 carry a flag. Each flag is a deliberate refusal under test (wrong password, invalid value, role refusal) or the BEFORE shot of a defect that was then fixed.

- **M0 platform:**
  - Organisation application, reject, resubmit and approve.
  - Medication catalog import, which had a CRLF digest bug (D9).
  - Directory moderation and Pakistan time across about 35 screens (D1, D2, D13, D14, D16).
  - 2FA re-setup after an abandoned attempt (D4).
- **M1–M2 staff:**
  - Invites, scoped admin rights, refusal copy and reception's read-only hours.
  - Lab menu, practitioner onboarding (D5–D33).
- **M3 patients:**
  - Signup, identity, health history and emergency contact. The emergency contact RPC was repaired (D51).
  - Desk duplicate check (D45).
- **M4 appointments:**
  - Book, move, cancel and the slot race.
  - Check-in identifiers, rooming vitals guards and the no-show gate (D59, D61).
- **M5 doctor:**
  - Worklist and visit note autocomplete.
  - Diagnosis withdraw (D70), the drug interaction check with a contraindicated pair (D72, P0) and the clinical read budget (D73, P0).
  - Referrals, certificate-only printing (D79, PHI), signing by the author only (D86) and addenda.
- **M6–M8 consent, pharmacy, lab:**
  - Consent terms (D93, D94).
  - Decline reason to the prescriber, dispensing from stock lots (D88, D92).
  - Lab booking, specimen time in clinic time, held order resume and analyzer critical limits (D102, D104).
  - Signed corrections shown to the patient and doctor (D108).
- **M9 dental (0967–1087):**
  - Waitlist, odontogram, imaging, stages, plan, lab case, fitting and reconciliation (D110–D116).
- **M10 inpatient and ED (1088–1190):**
  - Triage vitals bounds, MAR schedule, hold and amend, handover dispute and correction.
  - Discharge note gate (D117–D122).
- **M11 billing (1189–1216):**
  - Issue, refusals named, partial and full payment, Rails fee, receipt and print, void (D123–D129).
- **M12 (1217–1396):**
  - Family care and vault PIN, App ID search, view-only grants and consent wording.
  - Break-glass with step-up, CA review and a patient banner.
  - Write-freeze cycle, vault protection, feedback, operations pages and the merge redirect.
  - Password reset via Mailpit and 4 themes at 1440, 1280 and 375.
  - Revoking devices, sign out then Back with no PHI (D130–D149).
- **Close-out:**
  - Lab policy date entered in clinic time (D150).
  - A confirm step before retiring an analyzer policy (D151).
  - Admin home reads "Facility administration" (D6).

## Commits (oldest first)

wumi-platform (base ea959a7):
- Matrix simulation fixes: Pakistan time, 2FA re-setup, catalog CRLF, staff scope, refusal copy
- Matrix sim M3: patient onboarding and health history fixes
- Matrix M4: rooming vitals guards, no-show gate, appointment card layout, emergency copy
- Matrix M5: worklist facility prompt and Pakistan time, history labels, autocomplete accept
- Matrix M5: list and withdraw a visit's diagnoses (D70)
- Matrix M5: prescribe-time drug interaction check (D72)
- M5: staff message copy, rehab referral specialty, referral keeps visit, sender withdrawal, certificate-only printing, full-width print
- M5 close-out: vitals start from rooming, plain encounter labels, sign lands on the signed visit, amended visits keep addenda
- D86/D87: only the visit's clinician is offered signing; rehab refusal explains the own-visit rule
- Pharmacy loop fixes from the Matrix run (D88-D92)
- Consent and rehabilitation fixes from the Matrix run (D93-D95)
- Matrix sim D96-D99: lab booking discovery, closed bookings, no-show timing, STAT CMP order
- Matrix sim D100-D108: lab specimen time, lineage labels, resume hold, critical display, corrections
- Dental: clear refusals and stage wording found in the Matrix run (D110–D116)
- Matrix M10-M11: inpatient and billing fixes (D117-D129)
- Matrix M12: consent, break-glass, vault, access history, sign-in fixes (D130-D149)
- Matrix close-out: lab policy date in clinic time, retire confirm, facility admin title (D6, D150, D151)

WUMI-V1.01 (base 909d81c), migrations 20261208000270–314:
- Matrix simulation fixes: interaction-drug formulary codes, switcher hides inactive facilities, permission wording
- Matrix sim M3: duplicate check sees own register, emergency contact RPC repair, intake labels
- Matrix M5: readable intake labels, reconciled facts stay on the chart, clinicians list rate limit
- Matrix M5: list and withdraw an open visit's diagnoses (D70)
- Matrix M5: clinical_read budget fits a clinic day; interaction copy without internal refs
- D78: flag referrals the sending clinician withdrew so the review worklist skips them
- D84: signed visit shows its recorded diagnoses
- D86: signing a visit is the author's act (api_finalize_encounter)
- Prescriber sees decline reason; dispensable lots for a claim (D88, D92)
- Consent requests: who asks, and patient-set terms (D93, D94)
- Matrix sim D98: refuse lab no-show before the booked slot
- Matrix sim D102, D104, D108: resume held lab orders, critical limits at entry, correction reads
- Dental lab case due time must be in the future (D114)
- Matrix M10-M11: inpatient and billing refusals (migrations 304-308)
- Matrix M12: App ID lookup, consent write flag, timeline and access history wording (migrations 309-314)
