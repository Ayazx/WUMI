# Wumi Health production readiness audit, 9 Dec 2026

**Update, 9 Dec, second pass:** the test suites that were skipped have now been run, and the code fixes are written as patches in `patches/`. See "Second pass" at the end.

Run of `PROMPT.md` in this folder. Read-only: nothing on production was changed, no sign-in was tried on prod, no form was submitted.

**Audited heads (GitHub `main`, 9 Dec):** wumi-platform `f1b50f6`, WUMI-V1.01 `f56639b`, wumi-health-launchpad `5ba4c95`. All earlier patches are on `main`: Final Boss (`ce33d70`, migrations 321 to 347), the speed pass (`bd3ed9f`) and the loader and favicon (`f1b50f6`).

## Verdict

**GO WITH CONDITIONS for 12 Dec.** The code is in good shape. The database security model checked out, the gates pass, and the web app is live next to the database. The risks are in **production settings and paperwork that nobody has checked on the live project**. Two items could each be a full account takeover or a broken pilot, and only the founder can check them (P0-1, P0-2). Clear the P0 items and the P1 conditions below before the first real patient.

## Must do before 12 Dec

| ID | Sev | Area | What is wrong | Why it matters | Fix | Effort | Owner |
|---|---|---|---|---|---|---|---|
| P0-1 | P0 (verify) | Security | `docs/operations/HIVE-DEPLOY-CHECKLIST.md` §3 records the prod Supabase project `gqztkqgqqcboykoimwqv` as "seed loaded". The seed's password (`WUMI-V1.01/supabase/seed.sql:81`) and every demo TOTP secret (`hospital-web/src/lib/demo-totp.ts`) are now in **public** repos, and the seed includes `superadmin@wumihealth.dev`. | If those accounts still exist on prod, anyone can sign in as super admin with a password and code that anyone can read on GitHub. | Supabase dashboard → Authentication → Users → search `wumihealth.dev`. Delete every match, plus their memberships. Then search for any other test persona from the simulations. | S | founder |
| P0-2 | P0 (verify) | Deploy | The live web app already runs the Final Boss code (it is on `main` and `x-vercel-id` shows `bom1`). Nothing proves migrations `20261208000321` to `347` are applied to the prod database. | If they are missing, the pages that call the new RPCs fail on day one. | `supabase migration list --linked` from WUMI-V1.01. If any are missing, run `supabase db push` (README-APPLY step 4). | S | founder |
| P1-1 | P1 | Security | Staff MFA is optional. `lib/auth/session.ts:25` asks for a second factor only when the user has already enrolled one. Matrix D22 is still open. | Anyone with a phished or reused staff password can open patient charts. | Quickest: have every pilot staff member enrol an authenticator before 12 Dec, and check the security report. **Patched:** `patches/wumi-platform/0001-…` sends active staff with no authenticator to `/staff/profile` until they set one up, and their API calls get `403 mfa_enrollment_required`. Still enrol everyone before 12 Dec, so no one is surprised at the desk. | S | product + eng |
| P1-2 | P1 | Legal | There is no privacy notice or terms anywhere. `/register` has no consent step, `app.wumihealth.com/privacy` and `/terms` redirect to sign-in, and the website has no privacy page. | Patients hand over a CNIC and health history without being told where the data goes (Mumbai). App stores also require a privacy policy URL. | Publish a short privacy notice and terms on wumihealth.com. Link them from `/register` with a checkbox that writes the existing `pdpb_consents` row. | M | legal + eng |
| P1-3 | P1 | Ops | Email sending on prod is unverified. Supabase's built-in sender allows only a handful of emails an hour. | Sign-up confirmation and password reset emails stop arriving after the first few patients. | Dashboard → Auth → SMTP: confirm a custom sender (Resend is already used by the website) and raise the email rate limit. | S | founder |
| P1-4 | P1 | Security | Sign-in throttling depends only on Supabase's own limits (G-30). The web login does not use the advisory counter, and there is no CAPTCHA. | Credential stuffing against staff accounts goes unchecked if the dashboard limits are loose. | Dashboard → Auth → Rate limits: check the per-IP sign-in and OTP limits. Turn on leaked-password protection and CAPTCHA (Turnstile). | S | founder |
| P1-5 | P1 | Ops | Nothing monitors or alerts. `RUNBOOK.md` §4–5 says so: "Nothing pages, nothing emails, nothing watches." Nobody is on call. | If the app or database goes down during the pilot, the first person to notice is a receptionist. | Set up a free uptime check on `app.wumihealth.com/login` and the Supabase health endpoint, sending alerts to a phone. Name an on-call person for 12–19 Dec. Use Vercel and Supabase log views as the error source. | S | ops |
| P1-6 | P1 | Reliability | The hosted backup has never been tested. `RUNBOOK.md` §3 says "Hosted PITR is unmeasured". DR-02 also requires Vault keys to be backed up separately from the database. | Losing data with no tested restore. A database dump without the Vault keys restores as unreadable ciphertext. | Turn on PITR (or confirm daily backups on the plan). Take a manual backup on 11 Dec. Export the Vault secrets under dual control. | S | founder |
| P1-7 | P1 | Website security | The website's demo form posts to `functions/v1/submit-demo-request` on the **patient database's project** (`wumi-health-launchpad/supabase/config.toml`: `verify_jwt = false`, service role). It has no rate limit or CAPTCHA. It puts the visitor's name and notes **unescaped into HTML** and emails that HTML from wumihealth.com to **any address typed in**. The function is live (the preflight answers 200). | Anyone can make wumihealth.com send their content to any inbox. That is a phishing relay, and it can wreck the domain's email reputation just as patient emails start. | Escape the fields, or send plain text without the visitor's text. Add a honeypot and a per-IP limit. **Patched:** `patches/wumi-health-launchpad/0001-…` escapes every field, sends a fixed-text receipt, caps lengths, checks the email format and keeps addresses out of the logs. Redeploy it with `supabase functions deploy submit-demo-request`. A per-IP limit or CAPTCHA is still open. | S | eng |
| P1-8 | P1 | Legal / residency | `docs/compliance/PROCESSORS.md` lists no Vercel, Resend or Supabase region and no signed DPAs. The regulatory matrix says the legal basis for Pakistani health data in Mumbai is unclear. | No legal footing for the processors if anything goes wrong. | Accept the Supabase and Vercel DPAs (self-serve) and the Resend DPA. Add those rows to `public.processors`. Send counsel the residency question this week. | S | founder + legal |
| P1-9 | P1 | Clinical | Final Boss pilot checks are still undone on prod: a live DRAP catalog release; WhatsApp, voice and SMS off or verified; the symptom guide clinically reviewed (D55) or switched off; a named Clinical Safety Officer (G-68). | Prescribing without a live catalog, or patients acting on unreviewed triage text. | A one-day checklist for the founder and the clinical lead. | S | product + clinical |

## Fix in pilot week 1 (P2)

| ID | Area | Finding | Fix |
|---|---|---|---|
| P2-1 | Mobile security | Anyone can lock a known staff email out of **mobile** sign-in for 15 minutes. `api_record_login_attempt` is callable by anon, keyed on an unsalted `sha256(email)`, and the IP is always `null`, so every caller shares the counter (`20260618000007`, `login_screen.dart:69`). | Key the counter on the real client IP server-side, or drop the pre-check and rely on the Supabase limits. |
| P2-2 | Architecture | The marketing site and the patient database share one Supabase project, so they also share `auth.users`. The site has its own admin model (`has_role('admin')`) and an `admin-create-user` function running with the service role. Both sit outside the two-person approval rules. | Check that `public.user_roles` holds no unexpected admins. After the pilot, move the website backend to its own project. |
| P2-3 | Web headers | The CSP has only `frame-ancestors`/`base-uri`/`object-src`/`form-action`: no `script-src` or `default-src`. HSTS has no `includeSubDomains`. | Add a nonce-based CSP after the pilot, tested in report-only mode first. `includeSubDomains` is **patched** (same web app patch). |
| P2-4 | Clinical copy | The emergency copy says "115 (or Rescue 1122 in Punjab and KP)" (`public-shell.tsx:42`, `find-care/page.tsx:174`). The pilot is in Islamabad, and D54 is open. | Have the clinical lead confirm the Islamabad numbers and wording. |
| P2-6 | Quality | **The browser test suite fails on `main`:** 62 of 517 tests fail on unpatched `f1b50f6` against a freshly reset local stack. Most are tests that fell behind the UI (21 in `route-health`, 7 in `clinical-release`, 4 in `smoke`), for example a "Clinician actions" heading or a "CNIC or card" label that no longer exists. Nobody saw this because the CI e2e job is switched off (see P2-5). | Triage in pilot week 1: update the stale selectors, then turn on the e2e job so `main` stays green. The failing list is in `e2e-baseline-failures.txt`. |
| P2-5 | Ops | CI needs `WUMI_SCHEMA_TOKEN`/`vars.WUMI_SCHEMA_REPO`, or the PHI gate fails. Branch protection (A5) and rotating the Supabase token that was pasted into chat (A4) are still listed as open. | Founder: check the Actions tab is green on `main`, rotate the token, and turn on branch protection. |

## Backlog (P3)

- The default Next.js files `next.svg`, `vercel.svg`, `globe.svg`, `file.svg` and `window.svg` in `hospital-web/public/` are **removed** in the web app patch.
- The website has 2 high and 4 moderate `npm audit` findings (`zod`, `glob`). The web app has 0.
- `identity_providers`/`identity_services` have no RLS. All grants are revoked, so nothing can reach them, but enabling RLS adds defence in depth.

## What checked out (evidence)

- **Database boundary:** all 760 `SECURITY DEFINER` functions (latest definitions across 344 migrations) set `search_path = ''`. Every `public` table has RLS on or no grants at all. Only 12 functions are callable by anon, and all are intentional: the public directory, specialties, slots, the sitemap and the login/reset counters.
- **Secrets:** across the full git history of all three repos, the only JWTs are the stock local-dev `supabase-demo` service key and the prod **anon** key, which is public by design. No service-role, Stripe, AWS, GitHub or Supabase access tokens were found.
- **Web app gates on `f1b50f6`:** lint, token, PHI-log and brand gates pass (801 files). 241/241 unit tests pass. `next build` passes. `tsc --noEmit` is clean after build; it fails before build only because `PageProps`/`LayoutProps` are generated types. `npm audit --omit=dev` finds 0 vulnerabilities.
- **API routes:** all 12 were read. Every data route authenticates (`apiSession`/`getUser`) and leaves permission checks to the RPC. `/api/demo/totp` answers `{"enabled":false}` on prod. The WhatsApp webhook returns 404 and voice returns 401 (both off).
- **AI:** in production `resolveProvider` always returns "unconfigured", so no patient text can reach a model (A-07 holds).
- **Live web app:** region `bom1` (`x-vercel-id: iad1::bom1::` on `/sitemap.xml`). HSTS, `X-Frame-Options: DENY`, `nosniff` and `no-store` are set on authenticated routes. The return cookie is `Secure; HttpOnly; SameSite=lax`. The sign-in return path is allow-listed (`workstation-retry.ts`), so it cannot be used as an open redirect. *Note: the region is Mumbai (`bom1`), not Singapore.*
- **Storage:** `practitioner-credentials` is private. Only `directory-public` is public.
- **Edge Function** `run-automation-sweep` uses a 32+ character secret compared in constant time.

## Not checked, and how to close it

| Gap | Why | How to close |
|---|---|---|
| Prod database and Auth settings (P0-1, P0-2, P1-3, P1-4, P1-6) | No prod credentials, and this audit is read-only by rule | Founder, about 30 minutes in the Supabase dashboard |
| Live website `wumihealth.com` | This environment's network blocks it | Lighthouse and headers from any browser. The repo's `vercel.json` sets nosniff, a referrer policy, `SAMEORIGIN` and a permissions policy, but no CSP or HSTS. |
| Mobile (Flutter analyze, tests, device profiling) | No Flutter SDK | CI job `app` in WUMI-V1.01. The release build has minify on and `allowBackup="false"`. |
| CI status on `main` | The repos are not attached to this session | GitHub Actions tab |

## Second pass (9 Dec): suites run, patches written

| Check | Result |
|---|---|
| Local Supabase stack from WUMI-V1.01 `f56639b` | all 344 migrations applied cleanly, seed loaded |
| pgTAP (`supabase test db`) | 3,830 tests in 172 files; only failure is the known `family_dependents_and_proxy_care_test` #37 |
| Playwright on unpatched `main` (`f1b50f6`), fresh database | 443 passed, **62 failed**, 12 skipped (P2-6) |
| Playwright with the web app patch | the same 62 fail and nothing else. The patch's one regression (a staff member whose access had ended was trapped on the setup page) was fixed and re-run green: `staff-offboarding`, `auth-and-demo-totp`, `account-lifecycle` and `patient-portal` all pass apart from one test that also fails on `main` |
| Staff MFA gate, live | `lab.admin@wumihealth.dev` (seeded without an authenticator) signs in, opens `/lab`, lands on `/staff/profile` with "Set up authenticator app", and `/api/v1/worklist` answers 403 `mfa_enrollment_required` (`staff-mfa-gate.png`) |
| Web app gates with the patch | lint, token, PHI-log and brand gates pass; 241/241 unit tests pass (7 new assertions for the gate); `next build` passes |
| Demo form function | compiles (esbuild) |

### Patches (GitHub is not connected, so nothing was pushed)

| Repo | Base | Patch | What it changes |
|---|---|---|---|
| wumi-platform | `f1b50f6` | `patches/wumi-platform/0001-Require-staff-to-set-up-an-authenticator-before-usin.patch` | `middleware.ts` and `lib/auth/session.ts`: active staff with no verified authenticator can reach only `/staff/profile` and their own patient portal. The gate uses the role claim, so it can only make access stricter; patients, pending staff and tokens without the claim are unchanged. Also adds HSTS `includeSubDomains` and removes the 5 placeholder SVGs. |
| wumi-health-launchpad | `5ba4c95` | `patches/wumi-health-launchpad/0001-Demo-request-email-escape-visitor-input-fixed-text-r.patch` | `supabase/functions/submit-demo-request/index.ts`, as described in P1-7 |

Apply with `git am <patch>`, push, then redeploy the Edge Function: `supabase functions deploy submit-demo-request --project-ref gqztkqgqqcboykoimwqv`.

**Before you deploy the MFA gate:** every pilot staff account without an authenticator is sent to the setup page on its next click, so tell staff first. The sidebar still shows its links while setup is pending; clicking one returns to setup. The only seeded account this affected was `lab.admin`, whose test sign-in helper also expects an authenticator (it fails on `main` as well).
