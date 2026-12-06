# Track 8 — Audit P0 remediation work packages

Source: `GAP-REGISTER.csv` rows with severity P0 and `owner_track = T8`. Every other P0 is owned by T1–T6. Migration: `20261207000267_wave13_p0_remediation.sql` (starts with the wave-13 prelude, `WAVE13-CONTRACTS.md §2`). Files below are disjoint from T1–T7 and from each other.

---

## WP-1 · A new clinic, hospital, lab or pharmacy owner can apply (G-025)

**Mission.** Today a brand-new account cannot reach the organization application: `app/(shell)/layout.tsx:23-26` redirects any non-super-admin with no facility membership to `/patient`, and the only links to the form are inside staff workspaces. Make the application reachable from a fresh account without weakening the staff shell gate.

**Ownership.**
- Move `app/(shell)/onboarding/register-organization/**` → `app/(onboarding)/onboarding/register-organization/**` (same URL). The `(onboarding)` group and its `layout.tsx` are created by T3; T8 adds only this page directory. If T8 lands first, it creates the same minimal layout described in the contract and T3 rebases onto it.
- `tests/role-workspaces-and-org-onboarding.spec.ts` (extend) and a new `tests/org-application-fresh-account.spec.ts`.
- Do not touch: `api_submit_organization_application` / `api_review_organization_application` bodies, `(shell)/layout.tsx`.

**Specification.**
- The page keeps its server actions and RPC calls unchanged. It now renders for any signed-in user.
- A patient-only user sees one explanatory line ("Register the facility you own or manage. Wumi checks it before it goes live.") and the existing form.
- After submission the user stays a patient until approval (existing behaviour); show "Application received" with the review status from `api_list_organization_applications`.
- `/join/organization` (T3) links here.

**Verification gate.** Playwright: fresh signup → `/onboarding/register-organization` renders (no redirect) → submit → status visible; an existing clinic admin still reaches it; `/dashboard` still redirects a patient-only user to `/patient`. Lint, unit, `next build --webpack`.

---

## WP-2 · A clinic admin can offboard a staff member or change their role (G-026)

**Mission.** `api_end_membership` and `api_change_membership_role` (`…0202:266,309`) exist with pgTAP coverage but no screen calls them, so a leaver keeps access until an engineer intervenes (OP02 "staff offboarding"). Wire them into the staff detail page.

**Ownership.** `app/(shell)/staff/[userId]/**` only (page actions and a confirm dialog), plus `tests/staff-offboarding.spec.ts`. No DB change.

**Specification.**
- "Change role" (select of roles the RPC accepts) and "End access at this facility" (confirm dialog with the person's name, the facility, and "They will be signed out of this facility now"). Re-verify password with the existing `api_verify_password` step used on this page.
- After ending access, call the existing `api_revoke_user_sessions` for that user. Show the refusal text for any `P0001` (R-09).
- Hide both actions for the admin's own account.

**Verification gate.** Playwright: admin ends a nurse's membership → the nurse's next request lands on `/patient` (no facility) and the staff list shows them as ended; role change reflects in the list; self-row has no actions. Lint, unit, build.

---

## WP-3 · Operators can see and switch wave-13 feature flags (G-027)

**Mission.** Every wave-13 risk switch (AI navigator, OTP claim, public directory, lab self-order) needs an operator toggle with an audit trail. No flag table exists today; the prelude creates it. T8 owns the operator surface.

**Ownership.** `api_list_feature_flags`, `api_set_feature_flag` in migration `…0267`; `app/(shell)/platform/feature-flags/**`; pgTAP `supabase/tests/wave13_feature_flags_test.sql`.

**Specification.** Signatures in `WAVE13-CONTRACTS.md §3.8`. Super-admin + aal2; `p_reason` required and written to the audit row; unknown keys refused (`unknown_flag`); keys cannot be created from the UI (only migrations seed them). The page lists every key with its description, state, who changed it and when.

**Verification gate.** pgTAP ≥ 12 assertions (non-super-admin refused, aal1 refused, reason required, audit row written, unknown key refused, `authz.feature_enabled` reflects the change). Playwright: toggle `public_directory` and see the public page change from "Coming soon" to listings (once T4 lands).

---

## WP-4 · Refusal-code documentation (housekeeping, needed by every track)

**Mission.** Each wave-13 track adds refusal codes. Keep `01-DATABASE-AND-API-STANDARDS.md §6` the single source.

**Ownership.** The §6 table in `02-engineering-constitution/01-DATABASE-AND-API-STANDARDS.md` (project files copy and the repo copy, if one exists).

**Specification.** Add every code listed in `WAVE13-CONTRACTS.md §3` with its HTTP mapping, in one commit after T1–T6 freeze signatures.

**Verification gate.** A script diff: every `RAISE EXCEPTION '<code>'` in migrations `…0261`–`…0267` appears in §6.

---

## P1–P3 backlog (not built this wave without founder approval)

| # | Gap | Item |
|---|---|---|
| B-01 | G-018 | Paginate the patient booking provider picker (R-16); today it loads every provider. |
| B-02 | G-028 | Account-recovery form on `/login` wired to `api_submit_account_recovery`. |
| B-03 | G-029 | Campaign deep links (`api_redeem_campaign_deep_link`) on `/register?c=…` (SH01). |
| B-04 | G-012 | Harden `api_review_organization_application`: evidence capture, aal2, rate limit, reviewer ≠ submitter (new `api_v2_` per R-14). |
| B-05 | G-031 | Pharmacy lot dispensing and substitution authorisation screens. |
| B-06 | G-032 | Lab critical-result safety policy screen. |
| B-07 | G-022 | Move the dental scribe's direct OpenAI call behind the T5 gateway and prompt registry. |
| B-08 | G-033 | Discharge readiness check in the inpatient workspace. |
| B-09 | G-034 | Unmerge, legal hold and archive/restore admin screens. |
| B-10 | G-036 | Urdu for the rest of the web portal and Flutter app. |
| B-11 | G-039 | Patient-specific refusal copy. |
| B-12 | G-041 | Refresh website facts from measured queries. |
| B-13 | G-043 | Extend the audit-coverage gate to authz PHI tables; FORCE RLS on new and PHI tables. |
| B-14 | G-044 | Decide on three unreferenced tables. |
