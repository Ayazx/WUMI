# WAVE13-CONTRACTS v2: reconciled after integration

**Status:** v2, 2026-12-06 (integration gate). Supersedes nothing in v1 except where a row below says so. v1 (`wave13-onboarding-discovery-audit/WAVE13-CONTRACTS.md`) stays the reference for every signature not listed here.

**Rule used:** the code wins, then the contract, then the prompt. Every change below is in the integrated branches (`wave13-integrated` in WUMI-V1.01 and WUMI-Platform) and passes the gates in `VERIFICATION.md`. Nothing frozen in v1 was removed or renamed; every change is additive or a documented deviation.

---

## 1. Migrations

| Number | File | Change from v1 |
|---|---|---|
| 261 | `20261207000261_patient_onboarding_branch.sql` | Holds the **only** copy of the §2 prelude, byte-for-byte as in v1 §2 (with the `feature_flags.id` fix). |
| 262–267 | as v1 | Their prelude copies are replaced by a two-line pointer to 261. The copies differed slightly (a duplicated header line in 261 and 266, the `id` column placed after `key` in 261 and 265); functionally the same, but no longer "identical". Migrations run in order, so 261 always runs first. |
| **268** | `20261207000268_wave13_integration.sql` | **New.** Cross-track joins no single track could build (§3.9), plus two fixes found only over PostgREST: `api_get_symptom_navigator_config` becomes `VOLATILE` (it writes a rate-limit row; STABLE functions run read-only over the API), and `api_list_practitioner_verifications` is re-created with `TRUNCATE` instead of a bare `DELETE` (pg-safeupdate refuses it). Signatures unchanged. |

## 2. Prelude

Unchanged text (v1 §2 plus the `id` column). It now runs once, in 261. A future wave that needs the prelude again copies it from 261 or from v1 §2.

## 3. RPC contract changes, by track

### 3.1 T1, patient entry branch and claim
1. `api_choose_onboarding_path` gains an optional 4th argument `p_no_identifier_reason text DEFAULT NULL` (one of `not_issued_yet`, `child_without_bform`, `lost_or_expired`, `will_show_at_visit`). 3-argument calls work unchanged.
2. The state JSON carries `candidate` (`patient_id` plus the masked preview), so the confirm screen needs no second call.
3. Claim codes retired by an OTP or in-person claim are marked `expired` (no new status).
4. An OTP lock is `otp_attempts ≥ 3` plus status `cancelled` (no new status).
5. Reception RPCs (`api_list_pending_in_person_claims`, `api_complete_in_person_claim`) do not require aal2, matching `api_register_patient`.
6. `what_to_bring` is always `["cnic_original"]`.

### 3.2 T2, health-history intake and reconciliation
1. Patient writes are RPC-only: the new tables grant `SELECT` only; every write goes through `api_save_intake_section` (validation, compare-and-set, idempotency). Stricter than the prompt's RLS self-write.
2. New guard trigger `guard_reported_verification` on the nine fact tables stops API callers (`authenticated`, `anon`) from setting `verification_status` on their own rows. Owner-run fixtures, migrations and SECURITY DEFINER review RPCs are not affected.
3. Confirm inserts a practitioner copy linked by `derived_from_reported_id`; the patient's row is never edited. "Not relevant" maps to `refute`.
4. Sensitive answers go to the Vault only when the patient has a Vault PIN.
5. Staff write scope: a booked or arrived appointment (12 h ago to 30 days ahead) or an open encounter at the facility, plus `patient.register` or `encounter.write`.
6. If the latest submission says "don't share", only a team with an open encounter at that facility sees the panel.
7. `api_submit_intake` derives its facility from `authz.intake_actor()` (no facility argument in the frozen signature); it has a row in the `tenant_rpc_gate_test` allow-list.
8. **Integration (268):** `api_list_deferred_intakes` keeps its signature and shape but now reads `authz.patient_onboarding_state` directly: only patients whose account chose `defer_to_clinician` are listed, matched on `patient_root()`. The `to_regclass` / `EXECUTE` guard is gone.

### 3.3 T3, solo-practice onboarding
1. Setup pages live under `app/(onboarding)/practice/setup` (not `(shell)`), so accounts with no membership are not sent to `/patient`.
2. Uploads go through the route handler `/practice/setup/upload` with the user's own session (server actions stop at 1 MB).
3. The review RPC returns bucket and path; the review page signs URLs with the reviewer's session for 5 minutes.
4. Refusal `aal2_required` (the …0257 guard says `mfa_required`).
5. Approving with no verified specialty moves the request to `needs_info` with reason `no_verified_specialty` and does not raise; reinstate raises.
6. `practitioner_profiles` and the idempotency ledger carry an `id` column (for `authz.audit_row()`).
7. PMDC registration categories: full, permanent, temporary. Provisional is excluded on purpose.
8. `credential_documents.sha256` is NULL (the frozen RPC has no hash argument).

### 3.4 T4, public directory
1. Extra flag `directory_fees_opt_in_only` (default **false**). Off: a fee is shown unless the doctor hid it. On: shown only when the doctor chose to show it. **D-5 is still unconfirmed by the founder; the switch is left as built (fees shown by default).**
2. Additive RPCs: `api_public_directory_sitemap(p_client_key)` and `api_get_my_facility_public_profile(p_facility_id)`.
3. Additive key: `booking.facilities: [{id, name, area, city, slug}]` on `api_public_get_practitioner`.
4. New refusal codes `slug_taken`, `feature_disabled` (public RPCs while the flag is off); `profile_incomplete` carries the missing items in DETAIL.
5. Tenant-gate allow-list row for `api_publish_listing` (super-admin, aal2 only).
6. Anon rate limit: `authz.rate_limit_public(bucket, sha256(ip|salt|day), 120/60s, 3000 global)`; signed-in callers also hit `authz.rate_limit(...)`.
7. Facility publish needs licence evidence (authority, number, `checked_on` within 365 days, attestation, optional https register URL), else `evidence_required`.

### 3.5 T5, symptom navigator
1. New RPC `api_prepare_symptom_navigation_model_call(p_session_id uuid)` (flag, published prompt, budgets, permission-filtered context before any provider call). Refusals: `feature_disabled`, `prompt_not_published`, `ai_budget_exceeded`, `session_not_found`, `session_closed`, `rate_limited`.
2. `api_record_navigation_model_result` gains `p_meta jsonb DEFAULT '{}'`. Known consequence: a patient could call it with invented model output for their own session while the AI flag is on; it still goes through post-validation.
3. Extra keys: config adds `questions`; each red flag carries `review_status`; finalize adds `session_id` and `review_status`.
4. `next.config.ts`: besides the redirect, `X-Robots-Tag` is scoped so it skips the public directory paths (T4's request), with a separate `/` entry.
5. **Urdu held (founder, 2026-12-06: "we will hold urdu for now").** The Urdu copy stays in the Find care code, but `URDU_ENABLED = false` in `(patient)/patient/find-care/languages.ts` hides the اردو switch and ignores `?lang=ur`; the server action accepts only `en`. Flip that one constant to release it.
6. New refusal codes: `invalid_red_flag_code`, `session_not_found`, `session_closed`, `invalid_answer`, `too_many_questions`, `appointment_not_yours`, `feature_disabled`, `prompt_not_published`, `schema_invalid`, `ai_budget_exceeded`.

### 3.6 T6, lab discovery and booking
1. New refusal codes `order_not_bookable`, `order_already_booked`, `test_not_offered`; reuses `feature_disabled`, `listing_not_found`, `request_conflict`, `invalid_argument`.
2. Additive RPCs: `api_lab_get_menu(p_facility_id)` and `api_list_my_lab_bookings(p_patient_id)`.
3. Tenant-gate allow-list rows for `api_cancel_lab_booking`, `api_lab_confirm_booking`, `api_lab_start_accession_from_booking` (facility derived from the booking).
4. Lab slug is `slugify(name)` + last 8 hex of the facility id (`authz.lab_public_slug`), a marked shortcut until labs use `facility_public_profiles.slug`. Lab opening hours are `null` for the same reason.
5. No slot engine: the patient proposes a time within 30 days; the lab confirms or declines.
6. `requires_order = 'lab_policy'` is treated as "needs an order" online.
7. The patient UI books for the signed-in patient only (the RPCs accept a proxy).
8. The seek-care notice is shown only for self-ordered tests.
9. **Integration:** `/find-care/labs` and `/labs/[slug]` now render inside T4's `PublicShell`.

### 3.7 T7, Flutter
Not part of this integration (no T7 delivery in project files).

### 3.8 T8, audit P0 remediation
1. `api_list_feature_flags` items also carry `updated_by`, `updated_by_name`, `last_reason`.
2. `aal2_required` is HTTP 401 everywhere (standards §6).
3. Migration 267 replaces `api_change_membership_role` (body from …0202 plus one `UPDATE authz.user_coarse_roles`), so the staff list shows the new role.
4. Offboarding revokes sessions **before** ending the membership (`api_revoke_user_sessions` refuses once no membership is shared).
5. `app/(onboarding)/layout.tsx` ships from T3 only.

### 3.9 New in v2: integration RPC (migration 268)

| RPC | Signature | Returns | Access | Refusals |
|---|---|---|---|---|
| `api_list_shared_symptom_summaries` | `(p_patient_id uuid, p_facility_id uuid)` | `{ items: [{ session_id, appointment_id, appointment_start, shared_at, category_key, category_label, urgency, specialty_codes, answers, review_status: 'patient_reported' }] }`, newest first, last 90 days | authenticated; same rule as `api_list_patient_reported_history` (active, facility access, `encounter.write` or `staff.view`, and patient access or a booking link at that facility). Only sessions shared with an appointment **at `p_facility_id`**. Audited read, `authz.rate_limit('clinical_read', 600, 3600)`. Never returns model text, hashes or the model name. | `not_authenticated`, `not_authorized`, `rate_limited` |

Used by T2's patient-reported history panel ("Symptom check shared before the visit").

**Two database rules added for every track** (now gated in `wave13_integration_test.sql`): a `public.api_*` function that writes anything, including `authz.rate_limit`, must be `VOLATILE`; and no `api_*` body may run `DELETE FROM x;` with no `WHERE` (use `TRUNCATE` for temp tables). Both pass pgTAP on a plain database and fail only behind PostgREST.

## 4. Routes
All v1 §4 routes exist and build. No route moved. Added in integration: none. Behaviour changes on existing routes:
- `/patient` shows a "Your practice" card linking to `/practice/setup` when `api_get_my_practitioner_onboarding().eligible` is true, and the T1 first-run redirect to `/patient/welcome` is skipped for those accounts.
- `/practice/setup` falls back to the practice type chosen at sign-up (`role_request_reason = solo_practice:<type>`) when `?type=` is absent, so a dentist who confirmed their email is not shown the doctor form.

## 5. Shared files
Every v1 §5 entry landed with its owner, confirmed at integration: middleware public prefixes and `/practice/setup` return (T4), patient nav including Health history, Find care and Lab tests (T1), every staff nav entry (T3), register page link to `/join` (T1), `(onboarding)/layout.tsx` (T3), `next.config.ts` (T5).

**`errors.ts` rule, amended:** track blocks stay append-only, but a code raised by more than one track is defined once, in a final `// wave13:shared` block, with one neutral wording and the standards-table HTTP status. At integration that covered `aal2_required` (401), `evidence_required` (422), `version_conflict` (409), `prohibited_claim` (422), `profile_incomplete` (422), `practitioner_not_verified` (409), `minimum_identity_required` (422) and `feature_disabled` (403). Before this, several were literal duplicate keys in one object, and later `Object.assign` blocks silently overrode earlier tracks' wording and statuses (T4's 404 for `feature_disabled`, 403 for `aal2_required`).

## 6. Feature flags

| Key | Seeded by | Default |
|---|---|---|
| `claim_otp` | T1 | off |
| `public_directory` | T4 | off |
| `directory_fees_opt_in_only` | T4 (**new in v2**) | off (fees shown by default; D-5 open) |
| `practitioner_two_person_approval` | T3 | off |
| `ai_symptom_navigator` | T5 | off |
| `signed_out_navigator` | T5 | off |
| `lab_self_order` | T6 | off |
| `lab_patient_booking` | T6 | off |

All are switched at `/platform/feature-flags` (T8): super-admin, aal2, a reason, and a ledger row.

## 7. Refusal codes
`01-DATABASE-AND-API-STANDARDS.md §6.1` now lists every code raised by 261–268. The integrated check (`check_refusal_codes.sh`, extended to 268) found 8 missing and they were added: `request_changed` / `request_conflict`, `slug_taken`, `prompt_not_published`, `ai_budget_exceeded`, `order_not_bookable`, `order_already_booked`, `test_not_offered`. `feature_disabled` is listed for T4, T5 and T6.

## 8. Founder decisions still open (unchanged defaults)
- **D-5** fees shown by default: built as "shown unless hidden"; one switch flips it.
- **D-3** signed-out navigator: off.
- **D-6** which lab tests a patient may self-order: `lab_self_order` off, `[PENDING LEGAL]`.
- **D-8 / D-9 / C1–C5** AI provider, named clinical reviewer, DPA, held-out evaluation set: `ai_symptom_navigator` off.
- **D-11** phone verification: `claim_otp` off.
- **Urdu on Find care**: held by the founder; built, not exposed (§3.5 item 5).

## 9. Amendment log (v2 rows)

| Date | Change |
|---|---|
| 2026-12-06 | Integration: prelude runs once, in 261. |
| 2026-12-06 | Integration: migration 268 adds `api_list_shared_symptom_summaries` and replaces `api_list_deferred_intakes`'s dynamic T1 lookup with a static one. |
| 2026-12-06 | Integration: §3.1–§3.8 record every deviation the tracks asked to have approved. |
| 2026-12-06 | Integration: Urdu on Find care held behind `URDU_ENABLED = false` (§3.5). |
| 2026-12-06 | Integration: `errors.ts` shared-code rule (§5); §6.1 completed for 261–268. |
| 2026-12-06 | Integration: flag `directory_fees_opt_in_only` added to §6. |
