# Speed pass: web app, website, mobile app

Base: `wumi-platform` main `ce33d70`, `wumi-health-launchpad` main `baa7334`, `WUMI-V1.01` main `f56639b` (fresh clones, 8 Dec). It builds on the earlier pass in `/mnt/project-files/link-sweep/`, which is already on main: instant press feedback and the `Referrer-Policy` fix.

## Apply

| Repo | Patch | Apply |
|---|---|---|
| wumi-platform | `0001-region-and-instant-nav.wumi-platform.patch` | `git am` on `ce33d70`. It also applies cleanly with the loading-screen patch in `/mnt/project-files/loading-and-favicon/`, in either order. |
| wumi-health-launchpad | `0001-asset-caching.wumi-health-launchpad.patch` | `git am`, then push. Vercel deploys it. |

The Supabase project is in Mumbai (`ap-south-1`, confirmed in the dashboard on 9 Dec), so the patch sets Vercel region `bom1` (Mumbai). Nothing else needs changing.

Once it's deployed, check that the change is live: `curl -sI https://app.wumihealth.com/sitemap.xml | grep x-vercel-id` should show `bom1::` in the second position, where it shows `iad1::iad1::` today.

## What was slow

### 1. The web app's server is on the other side of the world from its database (biggest cause)

- Live today, `app.wumihealth.com` runs its server code in Vercel `iad1` (Washington). The `x-vercel-id` header on a server-rendered page reads `iad1::iad1::…`, and Vercel's default region is `iad1`.
- The Supabase project (`gqztkqgqqcboykoimwqv`) answers in about 240 ms from a Washington edge. Its own processing time is 0 to 40 ms (`x-envoy-upstream-service-time`), and the edge alone answers in 40 ms. So each database or auth call from the app's server spends about 200 ms travelling. The project's region is Mumbai (`ap-south-1`), confirmed in the Supabase dashboard.
- Every screen waits on **5 to 7 of those calls one after another**: two session checks (middleware, then the page), then facilities, then the facility's details, then the page's own reads, and sometimes one more. For example, the clinic home's chain is session → session → `api_get_my_facilities` → `patients` + `facilities` → worklist, analytics, clinicians, notifications, branding → `api_get_provider_schedule`.
- Sign-in is worse: about 8 calls in a row (password, session, MFA challenge, verify, session …).

### 2. Every clinic menu click had a fixed ~250 ms wait, even with a fast database

`src/app/(shell)/loading.tsx` shows a loading panel on every staff navigation. Once React shows a loading fallback, it holds the real page back until the fallback has been on screen for at least 300 ms. So a click took about 350 ms even when the data arrived in 100 ms. That is the "Loading workstation…" flash between screens.

### 3. The website re-checked every file on every visit

Vercel serves static files with `max-age=0, must-revalidate`, so a returning visitor re-requested about 17 CSS and JS files before the home page could paint. The site itself is otherwise light. Lighthouse mobile, simulated slow 4G, on a production build: home 94, security 97, about 99, contact 98, request-demo 98. CLS is 0 on every page and TBT is 0 to 46 ms.

## What changed

| Repo | File | Change |
|---|---|---|
| wumi-platform | `apps/hospital-web/vercel.json` (new) | `"regions": ["bom1"]`: server code runs next to the database. No code changes. Data stays where it already is, and patient data stops crossing to a US server for processing. |
| wumi-platform | `src/app/(shell)/loading.tsx` (deleted) | A staff click keeps the current screen, with the existing top progress bar and dimmed link, until the new screen is ready, then swaps it in. The layout's loader still shows on a cold load and after sign-in. The patient portal keeps its skeleton, because it showed no such delay (110 to 145 ms per click). |
| wumi-platform | `docs/operations/DEPLOY.md` | Says why the region is pinned, and what to do if the database region differs. |
| wumi-health-launchpad | `vercel.json` | `/assets/*.css|js` cached for a year as immutable. Every one of them has a `?v=<content hash>` or a hashed name, so a change always gets a new URL. `/fonts/*` is cached for a day, with a week of stale-while-revalidate. |

What I deliberately didn't change before the 12 Dec pilot: the session checks (the middleware and the page each verify the session live, which is what the security rules require), any RLS or RPC, and any caching of patient data. Once the server is next to the database, each of those calls costs about 5 ms instead of about 230 ms, so cutting them would save little and carry risk.

## Measured

Setup: production build (`next build --webpack`, `next start`), local Supabase stack seeded from `WUMI-V1.01`, and Chromium. Every Supabase call goes through a proxy (`checks/sbproxy.cjs`) that adds a fixed delay. That includes calls from middleware, which the earlier pass's `delay.cjs` preload could not see. **230 ms** models today's Washington → database distance. **5 ms** models server and database in the same region. Each figure is the median of 3 runs after a warm-up.

### Full page load (sign-in done, `load` event = page fully streamed)

| Page | Today (230 ms per call) | Same region (5 ms) |
|---|---|---|
| Clinic home `/` | 1,455 ms | 115 ms |
| Staff `/staff` | 1,235 ms | 82 ms |
| Queue | 1,710 ms | 130 ms |
| Schedule | 1,711 ms | 131 ms |
| Worklist | 1,250 ms | 103 ms |
| Reception | 1,216 ms | 89 ms |
| Billing | 1,227 ms | 109 ms |
| Patient home | 1,718 ms | 111 ms |
| Health card | 989 ms | 102 ms |
| Appointments (patient) | 1,470 ms | 118 ms |
| Records (patient) | 998 ms | 101 ms |

### Clinic menu click → new screen's heading shown (`checks/softnav.cjs`)

| Click | Today | Region only | Region + no loading panel |
|---|---|---|---|
| Waiting room | 1,723 ms | 353 ms | 147 ms |
| Appointments | 1,717 ms | 347 ms | 134 ms |
| My clinical work | 1,017 ms | 355 ms | 117 ms |
| Find a patient | 1,003 ms | 355 ms | 90 ms |
| Signed-in devices | 772 ms | 356 ms | 120 ms |

With the loading panel removed but the server still in Washington, clicks take the same total time as today (1,009 to 1,729 ms), and the current screen stays up with the progress bar instead of the loader. So the region change is what makes it fast, and the loading-panel change is what makes it instant once the region is fixed.

Client weight is not a problem. Each clinic page loads about 170 KB of compressed JavaScript and 16 KB of CSS, and `_next/static` is already served as immutable.

## Mobile app (WUMI-V1.01)

No code changes. The app talks to Supabase directly from the phone, so the region problem above does not apply to it. A phone in Pakistan reaches Mumbai in roughly 30 to 60 ms per call. A static review found no obvious hot spots: the one `FutureBuilder` keeps its future in state, blur effects are limited to two screens and already fall back to a flat panel on low-end phones and under reduced motion, and long lists use builders. Making it faster needs a profiling session on a real mid-range Android phone (`flutter run --profile` with the performance overlay, on patient home, health card and the clinic queue), which I couldn't do here.

## Gates

| Gate | Result |
|---|---|
| `tsc --noEmit` | Clean |
| `npm run lint` (with `WUMI_MIGRATIONS_DIR` pointed at WUMI-V1.01) | Pass |
| `npm run test:unit` | 241/241 |
| Playwright: shell-regression, shell-roles, smoke, instant-feedback, golden-path-all-roles, facility-context, errors, public-routes, patient-portal (39 tests) | 36 pass, 3 fail. **The same 3 fail on the base build** (golden path "Open slots" heading, and two smoke CNIC lookups that time out on a form field), so no regression |
| Playwright `route-health` (330 checks: every page, 4 themes, 2 widths, runtime errors, layout, WCAG AA) | 317 pass, 13 fail. **The same 13 fail on the base build**: the route inventory check, and WCAG target-size on `/operations` and `/patient/appointments` |
| Website `npm test` | 10 pass, 6 fail, **the same 6 fail on the base** (demo request form tests, unrelated) |

The rest of the Playwright suite (about 150 workflow tests) was not run, because the full 517 take about 2 hours here. None of those tests reference the deleted loading panel or Vercel config.

## Not verified

- I could not deploy, so the "same region" column is the local stack at 5 ms, not a live measurement. Re-measure after deploy with `curl -w "%{time_starttransfer}"` on `/sitemap.xml` (1.96 s today).
- Real phones were not tested.
- The website's caching win is for returning visitors. Lighthouse can't measure it locally, because the local server doesn't apply `vercel.json` headers.
