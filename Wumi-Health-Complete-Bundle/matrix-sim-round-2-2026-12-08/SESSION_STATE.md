# SESSION_STATE: Matrix round 2 (8 Dec 2026)

- **Status:** every round-2 ask is built and shot in live Chrome (shots 1400–1472). D3, D8, D15, D18, D19, D21, D24, D25 closed; new D152–D156 found and fixed. See DEFECTS.md (round 2 section at the end).
- **Repos (not pushed, GitHub not connected):**
  - wumi-platform: 1 commit on 41e3a74, head 4d6f027.
  - WUMI-V1.01: 2 commits on d42f0d9, head 612a4d3 (migrations 315–319, pgTAP).
- **Gates on these heads:** lint passes (tokens, PHI-in-logs, brand); `npm run test:unit` 239/239; `next build --webpack` passes; pgTAP organizations_and_staff_invites 16/16, dashboard_capabilities 16/16, shell_role_matrix 11/11, price_list_and_dental_switch 11/11.
  - solo_practice_onboarding shows 2 failures and public_care_directory 5, all from sim data (an extra open practitioner request, an earlier sweep run, the directory flag switched on). Test 31 passes once the sim's request is removed in a rolled-back transaction. Confirm with `supabase db reset && supabase test db` in CI.
- **Decisions made:** the Wumi super admin switches dental on per clinic or hospital. Emergency visits can be opened only at a hospital, and the change cannot be undone.
- **Still waiting on product decisions (from round 1):** who grants ED, inpatient and rehab permissions; doctor access after a signed visit; proxy/caregiver view of the principal's record; where assisted-support feedback goes; 2FA for staff (D22); refusal codes shown to patients (D37); CNIC for desk registration (D44); OTP sender (D48); emergency numbers (D54); symptom guide clinical review (D55); payer authorisation for rehab.
- **Local-only data added this round:** Hina Baig (hina.baig@alshifa.test, Hina@Pilot2026!) with an open practitioner request and an organisation application; hospital price list CONS-OPD and CBC; a draft invoice; Rashid Mehmood's EMER visit, admitted to ICU-1.
- **Prod:** no reads or writes this round.
