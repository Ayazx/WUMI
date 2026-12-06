# Wave 13, integrated: verification

The track patches T1, T2, T3, T4, T5, T6 and T8 are applied in migration order on the pinned bases, the conflicts are resolved, and the cross-track items are closed. Every gate below was run on the final code, on a real local Supabase stack (Postgres 17, GoTrue, PostgREST, real pgTAP through `supabase test db`). T7 (Flutter) has no patch for these repos and is not part of this delivery.

## What to apply

| Repo, base | Combined patch | Series |
|---|---|---|
| WUMI-V1.01 `3541a27` | `wave13-integrated.wumi-v1.01.patch` | `patches/wumi-v1.01/` (12 commits) |
| WUMI-Platform `7fa51d8` | `wave13-integrated.wumi-platform.patch` | `patches/wumi-platform/` (12 commits) |
| WUMI `67aeb5c` | `wave13-integrated.wumi.patch` | `patches/wumi/` (3 commits) |

Apply with `git am <patch>`. **WUMI needs `git am --keep-cr`**, because `TRACEABILITY.csv` has CRLF line endings and a plain `git am` rejects the hunk. Each combined patch was applied to a fresh clone of its base and gives a tree identical to the tested branch (tree ids match).

`wave13-integrated-files.zip` has the same changed files laid out by repo path. If you copy files instead of applying the patch, also **delete** `apps/hospital-web/src/app/(shell)/onboarding/register-organization/` in WUMI-Platform (T8 moved it to `(onboarding)`), or Next.js fails the build with two pages on one URL. No other file is deleted or moved.

## Gates

| Gate | Result |
|---|---|
| Migrations 001–268 on Postgres 17 (`supabase db reset`) | Apply cleanly |
| pgTAP, all suites (`supabase test db`) | **154/159 files pass, 3,662 tests.** The 5 failing files fail identically on the untouched base (151 files): `allied_care_quality_and_exchange`, `clinical_vocabulary_and_autocomplete`, `comms_handoff_and_closed_loop_ops`, `consent_revocation_and_patient_access`, `inpatient_bed_operations`. One message differs: `comms_handoff` now fails at the same line on `organizations_legal_registration_chk` instead of NOT NULL, because T3 relaxed `legal_registration_no`. |
| Wave-13 pgTAP suites | All pass: T1 `patient_onboarding_branch` 75/75, T2 `patient_health_history_intake` 87/87, T3 `solo_practice_onboarding`, T4 `public_care_directory`, T5 `symptom_navigator`, T6 `lab_discovery_and_booking`, T8 `wave13_feature_flags`, and the new `wave13_integration` 14/14 |
| `npx tsc --noEmit` | Clean |
| `npm run lint` (with `WUMI_MIGRATIONS_DIR`) | Pass: eslint, tokens, PHI-in-logs (706 files), brand and UI rules |
| `npm run test:unit` (with `WUMI_MIGRATIONS_DIR`) | 232/232. Without `WUMI_MIGRATIONS_DIR`, T2's schema-parity test cannot find migration 262 and fails, as T2 documented. |
| `npm run build` (webpack) | Pass |
| Refusal codes (`checks/check_refusal_codes.sh`, extended to 261–268) | 76 codes raised, all listed in standards §6.1 |
| **Playwright, full suite (498 tests), fresh database** | **Integrated: 427 pass, 59 fail, 12 skipped. Base: 414 pass, the same 59 fail, 12 skipped.** The failing set is identical test by test (`checks/playwright-failures-integrated.txt` and `-base.txt`). The 13 extra passes are the wave-13 tests. No regression. |

The 59 failures that both runs share, by spec: `route-health` 25 (its route list predates many routes, such as `/billing/dental`, and `/`, `/operations` and `/patient/appointments` fail their own checks), `clinical-release` 7, `smoke` 4, `write-path` 3, two each in `shell-roles`, `referrals-and-clinical-safety`, `reception-registration` and `e2e/lab-governance`, and one each in nine more specs. They are outside wave 13 and are left as they are.

Wave-13 Playwright specs in the full run: `practitioner-onboarding`, `symptom-navigator` (4), `wave13-integration` (2), `consent-revocation-and-proxy`, `org-application-fresh-account` (2), `staff-offboarding` (2) and `feature-flags` (2) all pass.

## Integration work

**Conflicts.** The `tenant_rpc_gate_test.sql` allow-list (T4, T6) and `errors.ts` (T4, T5, T8) were merged by keeping both sides. In `errors.ts`, codes raised by more than one track were literal duplicate keys and later blocks silently overrode earlier wording and statuses (T4's 404 for `feature_disabled`, 403 for `aal2_required`). They are now defined once in a final `// wave13:shared` block (contracts v2 §5).

**Prelude.** The seven copies differed slightly (a duplicated header line in 261 and 266, and the `id` column in a different place in 261 and 265). The canonical §2 text now lives only in 261. 262–267 carry a one-line pointer.

**Cross-track items.**
- The patient home shows a **Your practice** card with "Open Your practice" for doctor and dentist applicants, and the first-run redirect to the patient welcome is skipped for them. A dentist who confirms their email lands on the dentist form, using the practice type chosen at sign-up.
- Clinicians see a patient's **shared symptom check** in the patient-reported history panel ("Symptom check shared before the visit", labelled patient-reported, guidance only). The data comes from the new `api_list_shared_symptom_summaries` (migration 268). It is limited to the clinician's facility and the last 90 days, it is audited, and the patient cannot call it.
- T2's "my doctor will help me" list now reads T1's onboarding table through a static query, replacing T2's dynamic lookup (migration 268).
- T6's lab pages use the public shell (skip link, nav, emergency footer).
- T3 and T4 already covered solo doctors editing their own page, the menu links, public `/join` and the return to "Your practice" after sign-in. Those were taken from their updated patches.

**Review of T2's patch that edits other tests:** accepted. The immunization column-list edit is required by contract §9, and the `api_submit_intake` tenant-gate row is justified because the facility is derived inside `intake_actor`. Minor note for later: staff linked to two facilities get the lowest `facility_id`, not the active one.

**Bugs found only on the real stack, now fixed:**
1. Find care showed "request failed" because `api_get_symptom_navigator_config` was `STABLE` but writes a rate-limit row, and PostgREST runs STABLE functions read-only. It is now VOLATILE (migration 268).
2. The super-admin verification queue failed because pg-safeupdate refuses a bare `DELETE FROM _t3_page;`. It now uses `TRUNCATE` (268).
3. Doctor applicants were sent to the patient welcome flow (fixed in the patient layout).
4. A dentist was shown the doctor form after confirming their email (fixed in `/practice/setup`).
5. Test fixes: the T1 pgTAP needed `COLLATE "default"` on Postgres 17. T2's pgTAP needed an onboarding-state fixture plus one new assertion, and Penicillin lookups scoped to the test patient (seed data also has Penicillin). The T3 and T5 Playwright specs had strict-mode text matches, and T3 assumed email confirmation was off. `consent-revocation-and-proxy` now follows T5's `/patient/symptom-check` to `/patient/find-care` redirect.

Bugs 1 and 2 pass pgTAP on a plain database and fail only behind PostgREST, so `wave13_integration_test.sql` now gates both patterns for every `api_*` function.

**Founder decisions.**
- **Urdu is held** ("we will hold urdu for now"). The Urdu copy stays in the Find care code, but `URDU_ENABLED = false` in `src/app/(patient)/patient/find-care/languages.ts` hides the switch and ignores `?lang=ur`. The integration spec checks that no اردو link or `lang=ur` content appears.
- **D-5 is left as built:** fees are shown unless the doctor hides them, and the `directory_fees_opt_in_only` flag (off) flips it.

**Documents.**
- `WAVE13-CONTRACTS-v2.md` reconciles every track's proposed changes.
- WUMI gets the §6.1 refusal codes, completed to 268, and 26 TRACEABILITY rows (ON04, DX07 and LX05 are marked "implemented, switched off").
- The project-files copies of `01-DATABASE-AND-API-STANDARDS.md` (in `02-engineering-constitution/` and `wumi-engineering-docs/`) were updated to the integrated version.

## Not verified, and follow-ups

- No live AI provider, SMS/OTP, WhatsApp or email delivery. Those flags are off.
- T4's sitemap does not list lab pages, and the lab slug shortcut remains (follow-up).
- Flutter (T7) is not covered.
- The stack was local: Supabase CLI images from docker.io, with `studio, imgproxy, edge-runtime, logflare, vector, supavisor, postgres-meta` excluded. `.env.local` (local URL and anon key) is gitignored and not delivered. `supabase/config.toml` was not changed: email confirmations stay on, and the specs confirm email through the database.
- When you rerun Playwright after a rebuild, stop any old `next-server` first. A stale server keeps writing `.next/server/route-cache`, which then serves old script hashes and leaves the sign-in button disabled.

## checks/

- `pgtap-integrated.log`, `pgtap-base.log`
- `playwright-integrated.log`, `playwright-base.log`, `playwright-failures-integrated.txt`, `playwright-failures-base.txt`
- `unit.log`, `lint.log`
- `check_refusal_codes.sh`
