# app.wumihealth.com read-only parity check — 7 Dec 2026

Method: Playwright, signed in with the demo personas shown on the public login page; only page loads (GETs), no writes.
Screenshots are in this folder (prod-*.png), each one inspected.

| Check | Prod result | Screenshot |
|---|---|---|
| /patient/appointments, demo Patient, 1440/1280/1024/375 | Loads: 1 upcoming visit, 17 past, no request_failed, no could-not-be-loaded | prod-appointments-{desktop,laptop,tablet,mobile}.png |
| /patient/appointments?ok=<uuid> (after-booking receipt) | Loads clean | prod-appointments-okreceipt-desktop.png |
| Find slots button | Not clipped at any width. At 1024 the date input ("12/08/20") and both selects ("Dev Patie", "Demo De") truncate; at 375 the visit clock icon shrinks to a dot. Both fixed by patch 0002 (container-query rows, shrink-0 icon) | prod-appointments-tablet.png, prod-appointments-mobile.png |
| /patient/billing, demo Patient | Loads 3 paid invoices, no banner | prod-billing-{desktop,...}.png |
| /patient/billing?invoice=not-a-uuid | **REPRODUCED**: yellow "The request could not be completed… (request_failed)" (Postgres 22P02). Fixed by patch 0002 | prod-billing-badlink-desktop.png |
| /patient/billing?invoice=<unknown uuid> | Clean "Invoice unavailable" | prod-billing-unknown-uuid-desktop.png |
| Demo "Dental Patient" sign-in | **NEW DEFECT**: "Email or password is not valid (Invalid login credentials)" for dental.patient@wumihealth.dev. Account missing or password differs in the hosted seed; fixing it needs a prod seed write | prod-dentalpatient-signin-desktop.png |

## RLS helper grant drift (migration 270) on prod
Not seen. The appointments page reads `public.appointments` and billing reads `public.invoices` / `invoice_lines`
directly as `authenticated` (not via SECURITY DEFINER RPCs), and both succeed on prod. So `authenticated` can execute
the helpers those policies call. The full catalog check (check-rls-helper-grants.sql) still needs the Supabase SQL editor;
no database credentials were available here. Migration 270 is a no-op on a healthy database, so applying it is safe but
not required to fix what prod shows today.
