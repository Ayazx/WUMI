# SESSION_STATE: The Matrix, live-Chrome simulation (8 Dec 2026)

Neither repo here has an AGENTS.md that defines this file, so it is kept beside the patches, as for the 7 Dec clinic-sim. Copy it to the governance repo if that is where it belongs.

- **Status:** M0–M12 run in live Chrome against the local production build (127.0.0.1:3100, local Supabase, Mailpit). 1,401 screenshots (1,396 in the audited index), D1–D151 logged in DEFECTS.md. Every P0/P1 found is fixed and re-shot. A short list of P2/P3 items stays open (bottom of DEFECTS.md) along with the product decisions below.
- **wumi-platform:** 17 commits on base `ea959a7`, head `41e3a74`. Not pushed. Patches are in `patches/wumi-platform/`.
- **WUMI-V1.01:** 15 commits on base `909d81c`, head `d42f0d9` (migrations 20261208000270–314 plus pgTAP). Not pushed. Patches are in `patches/wumi-v1.01/`, applied with `git am --keep-cr` because one test file has CRLF endings.
- **Blocker:** GitHub is not connected, so nothing was pushed. Unblock: `git am` the patches and push, or connect GitHub at https://claude.ai/connect-github.
- **Gates on the final heads:**
  - lint (tokens, PHI-in-logs, brand rules) passes;
  - `npm run test:unit` passes 239/239 with `WUMI_MIGRATIONS_DIR` set;
  - `next build --webpack` passes;
  - the pgTAP suites for M12's migrations pass (clinical_write_rpc, consent_scoping, longitudinal_timeline, access_history, vault_pin, vault_stepup).
  - The full pgTAP sweep on the simulation database shows 14 failing files, none from logic changed here:
    - 5 expect `supabase test db` to create the pgTAP extension;
    - the rest assert seed state that the run changed: flags `lab_patient_booking`, `lab_self_order` and `public_directory` switched on, a live catalog release, a listed real lab, extra facilities.
    - Proof on two suites this run edited: inside a rolled-back transaction that resets those flags and the release, pharmacy_inventory_recalls passes 68/68. The 4 lab_discovery assertions still failing count listed labs exactly, and the sim's Al-Shifa Diagnostic Lab is listed too.
    - Confirm with `supabase db reset && supabase test db` in CI.
- **Waiting on product decisions:**
  1. Lab owner inviting lab staff, and a solo dentist inviting a receptionist (today only the super admin can).
  2. A dental switch for clinics, plus dental entry in the sidebar (D25).
  3. A price list editor (service_catalog rows were seeded by SQL locally).
  4. Who may grant ED, inpatient and rehab permissions: a hospital admin cannot grant what they lack, and a super admin cannot see hospital staff.
  5. Doctor access to a chart after the visit is signed. Today it is lost under private sharing, and revoking consent leaves an open visit's access until signing.
  6. No screen creates an EMER encounter, so ED identity reconcile and ED to admit cannot be reached.
  7. A proxy or caregiver has no view of the principal's record.
  8. Assisted-support feedback is stored but reaches no staff screen. The suggestion is the comms handoff queue, showing the App ID.
  9. Also open from earlier notes:
     - 2FA is not required for staff (D22).
     - Refusal codes like "(invalid_amount)" are shown to patients (D37).
     - Desk registration needs a CNIC (D44).
     - Claim-by-OTP has no sender (D48).
     - Emergency numbers need checking (D54).
     - The symptom guide is pending clinical review (D55).
     - Payer authorisation for rehab has no screen.
- **Pilot checks before 12 Dec (read-only, not done here):**
  - A live DRAP catalog release on prod.
  - No dev seed clinicians on prod (D57).
  - Supabase per-IP auth rate limits: every sign-in reaches Supabase from the app server's IP.
- **Local-only data, not in patches:**
  - Dr Ayesha Khan's local password is now `Ayesha@Pilot2026!`.
  - Usman Tariq's local password is now `Usman@Second2026!`.
  - SQL-seeded permission overrides (reason "LOCAL SIM SEED").
  - One rehab payer entitlement.
  - Dental service prices.
  - One D122 encounter reopened.
  - Two retired test analyzer policies.
  - supabase/config.toml has local edits and is deliberately left uncommitted.
- **Prod:** app.wumihealth.com was used for read-only checks only. No writes were made to gqztkqgqqcboykoimwqv.
