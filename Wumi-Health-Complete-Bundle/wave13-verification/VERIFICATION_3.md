# Wave 13 Track 8: audit P0 remediation

Three patches, each committed on branch `claude/wave13-track8` and checked with `git apply --check` on the pinned base:

| Patch | Repo, base | What it does |
|---|---|---|
| `0001-Org-application-staff-offboarding-feature-switches.wumi-platform.patch` | WUMI-Platform `7fa51d8` | WP-1, WP-2 and WP-3 web: the moved org application, staff role change and offboarding, `/platform/feature-flags`, `errors.ts` block `// wave13:T8`, and 3 new Playwright specs plus 1 edited spec |
| `0001-Migration-267-feature-flags-and-coarse-role-sync.wumi-v1.01.patch` | WUMI-V1.01 `3541a27` | Migration `20261207000267_wave13_p0_remediation.sql` and pgTAP `wave13_feature_flags_test.sql` |
| `0001-Refusal-codes-standards-6.1.wumi.patch` | WUMI `67aeb5c` | WP-4: a §6.1 table in `wumi-engineering-docs/02-engineering-constitution/01-DATABASE-AND-API-STANDARDS.md` (the project-files copy is updated too) |

`wave13-track8-files.zip` has the same files laid out by repo path, plus `checks/check_refusal_codes.sh`. In WUMI-Platform the org application is a **move**: when you copy files instead of applying the patch, delete `src/app/(shell)/onboarding/register-organization/`, or Next.js fails the build with two pages on the same URL.

## Gates

| Gate | Result |
|---|---|
| Migration 267 on top of 001–260 | Applies cleanly, and applies a second time with no change (local PG16 stand-in from T3's harness) |
| `wave13_feature_flags_test.sql` | **34/34 pass.** A planted wrong expectation fails (30/31 in that run). Without 267 the suite errors, as it should. |
| Regression: all 150 other suites, with and without 267 | Identical results. The membership, session, tenant-gate, read-limit and audit-gate suites (`access_matrix_membership`, `security_gates_hardening`, `session_revocation`, `tenant_rpc_gate`, `read_limits_coverage`, `audit_trigger_gate`, `organizations_and_staff_invites`, `membership_window`) all pass. 34 suites fail identically in both runs because of this sandbox's Supabase stand-in (no vault keys, no GoTrue), so run the directory once on a real stack with `supabase test db`. |
| `npm run lint` (with `WUMI_MIGRATIONS_DIR`) | PASS: eslint clean, tokens clean, PHI-in-logs clean (611 files), brand and UI rules pass |
| `npm run test:unit` | 151/151 pass |
| `npx tsc --noEmit` | Clean |
| `npx next build --webpack` | PASS. `/onboarding/register-organization`, `/staff/[userId]` and `/platform/feature-flags` build. |
| WP-4 refusal-code check | `checks/check_refusal_codes.sh <migrations> <standards.md>` finds 34 codes in migrations 263 and 267 and all are in §6.1. A planted code is reported as missing. |
| **Playwright** | **[UNVERIFIED] Written and type-checked, not run.** This sandbox has no Docker, so no local Supabase (GoTrue, PostgREST). `npx playwright test --list` lists all 6 new tests. Run them on the real stack: `npx playwright test tests/org-application-fresh-account.spec.ts tests/staff-offboarding.spec.ts tests/feature-flags.spec.ts tests/role-workspaces-and-org-onboarding.spec.ts`. |

## WP-1 (G-025): a new facility owner can apply

- `app/(shell)/onboarding/register-organization/**` moved to `app/(onboarding)/onboarding/register-organization/**`. The URL is unchanged, so nav, workspace tiles and the return-path allow-list need no edit. `(shell)/layout.tsx` is untouched, so `/dashboard` still sends a patient-only account to `/patient`.
- `app/(onboarding)/layout.tsx` is **T3's** (contract §5). T8 ships no layout. Without T3's layout the page still renders under the root layout, only without the header. The middleware already requires a session.
- A patient-only account (no facility, not super admin) sees "Register the facility you own or manage. Wumi checks it before it goes live." After submitting, everyone sees "Application received. Review status: Pending …" using the newest row from `api_list_organization_applications`. Patient-only accounts also see "Your account stays a patient account until then."
- No RPC bodies changed. Approval already grants the submitter the admin membership (migration 207).
- `role-workspaces-and-org-onboarding.spec.ts` now expects "Application received." instead of "Organization application submitted.".

## WP-2 (G-026): change a staff member's role or end their access

- `/staff/[userId]` has a new **Access at <facility>** card. It reads the target's `facility_memberships` rows at the active facility, and the newest `membership_history` row, through RLS (`staff.manage` only; both policies exist since migrations 151 and 152).
- **Change role:** a select of the 7 assignable roles, a confirm dialog and a password step-up (`api_verify_password`), then `api_change_membership_role`.
- **End access at this facility:** a confirm dialog naming the person, their role and the facility, with "They will be signed out of this facility now." It needs the password, then calls `api_revoke_user_sessions`, then `api_end_membership`.
- **Order differs from the brief, and the code wins:** sessions are revoked *before* the membership ends. `api_revoke_user_sessions` lets a facility admin act only on someone who still shares an active membership, so after the end it refuses with `not_authorized`. pgTAP assertions 32–34 prove this. Revoking deletes all of that person's Wumi sessions, not just this facility's. The dialog says so. Access tokens already issued stay valid until they expire (about an hour), but facility data access ends at once, because RLS and the shell gate read memberships live.
- Both actions are hidden on the admin's own page. The database refuses them too (`cannot_change_own_role`, `cannot_end_own_membership`). Every `P0001` refusal shows as a banner with its code (the new codes are in `errors.ts`).
- After the end, the person is no longer in `api_list_admin_users` (it is scoped to active members), so `/staff/<id>` shows **Access ended**: "No longer on staff at <facility>", the role and the end date.
- **One DB change, which the brief said to avoid:** before this, `api_change_membership_role` updated only the membership. The staff list and page header show the account-level (coarse) role, so a nurse made doctor still showed as nurse. Migration 267 replaces the function with the same body plus one `UPDATE authz.user_coarse_roles`. The coarse role follows when no other staff membership holds a different role, and `perm_version` always moves. pgTAP assertions 27–31 cover it. Without this, the gate "role change reflects in the list" cannot pass.
- **Not done (outside T8's files):** the brief's "staff list shows them as ended". `/staff` (`staff/page.tsx`) lists only active members, so a leaver drops off the list, and their ended state shows on their own page. An "Ended" section on `/staff` is a small follow-up for whoever owns that page.

## WP-3 (G-027): feature switches

- `authz.feature_flag_changes` is an append-only ledger: key, before, after, reason (5–500 characters), changed_by, request_id, changed_at, and `UNIQUE (changed_by, request_id)`. RLS is enabled and forced, all client access is revoked, writes are audited with `authz.audit_row()` (so the reason lands in `authz.audit_log`), and UPDATE and DELETE raise `append_only`.
- `api_list_feature_flags()` and `api_set_feature_flag(p_key, p_enabled, p_reason, p_request_id)` follow contract §3.8. They need a global `super_admin` membership and an aal2 JWT, and refuse with `not_authorized` or `aal2_required`. Set refuses `reason_required`, `unknown_flag` (keys are never created) and `invalid_argument`. A replayed `p_request_id` returns the first result and writes nothing; reusing it for a different change gives `idempotency_conflict`. Both call `authz.rate_limit(` (`feature_flags_read` 600/h, `feature_flags_write` 60/h), so `rate_limit_coverage_gate` passes.
- The list also returns `updated_by`, `updated_by_name` and `last_reason`. These are extra fields, recorded in contract §10.
- `/platform/feature-flags` lists every key with its description, On/Off, who changed it last, when and why, and a Turn on/Turn off form with a required reason and a review dialog. The request id is minted per render, so a double submit is idempotent. Non-super-admins get the restricted empty state.
- T8 seeds no flags (each track seeds its own, §6). `feature-flags.spec.ts` skips itself when `public_directory` (T4, migration 264) is not in the database.
- The nav entry `Feature flags → /platform/feature-flags` belongs to T3 (`dashboard-nav.ts`, contract §5).

## WP-4: refusal codes

- `01-DATABASE-AND-API-STANDARDS.md` gains **§6.1 Wave-13 additions**: every refusal code in contract §3, plus wave-13 reused codes the table lacked (`rate_limited`, `version_conflict`, `reason_required`), plus the WP-2 codes the staff page now surfaces. Each has its HTTP status and UI behaviour. It is in the WUMI repo patch and in project files.
- The check script covers 263 and 267 today, because those are the only wave-13 migrations available. **Run it again at integration** with all of 261–267 in place. Any code a track added beyond the contract will be listed as missing and needs a row.
- `errors.ts` maps `aal2_required` to 401, to match §6.

## Contract amendments (WAVE13-CONTRACTS.md §2 and §10, project files)

- The §2 prelude now has the agreed `feature_flags.id` column and the `ADD COLUMN IF NOT EXISTS` line. The header still says "v1", so it stays byte-identical to the copies the tracks already wrote. Migration 267's prelude is byte-identical to T3's migration 263.
- §10 records the prelude fix, the `id` and rate-limit gate notes, the layout ownership, the extra list fields, the `aal2_required` status and the `api_change_membership_role` replacement.

## Not built (backlog, needs founder approval)

B-01 to B-14 in `T8-WORK-PACKAGES.md` are untouched.
