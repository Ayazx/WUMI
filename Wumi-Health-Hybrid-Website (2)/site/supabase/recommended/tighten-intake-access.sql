-- Recommended, NOT applied and not in migrations/ on purpose: `supabase db push` will not run it.
-- This Supabase project is shared with the workstation, so read the live policies and grants in the
-- dashboard first, then run this once in the SQL editor.
--
-- Why: the walkthrough form writes through the submit-demo-request function, which now checks sizes,
-- formats and volume. The first policy below still lets anyone insert rows directly with the public
-- key, skipping those checks. The profile grant stops a signed-in user from changing their own
-- access columns; approvals already go through the grant-demo-access function with the service role.

begin;

drop policy if exists "Anyone can insert demo requests" on public.demo_requests;

revoke update on public.profiles from authenticated;
grant update (full_name, display_name, avatar_url, bio) on public.profiles to authenticated;

commit;
