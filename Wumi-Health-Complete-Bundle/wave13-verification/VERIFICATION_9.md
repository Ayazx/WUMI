# Slow and broken presses: onboarding choice screen and product-wide sweep

Base: WUMI-Platform `a5d327e` and WUMI-V1.01 `main` (both already contain Wave 13 integrated). These repos are public, so `git clone https://github.com/Ayazx/wumi-platform` works without a linked account. The Dec 3 zips in project files are older than the Wave 13 base and do not build.

| Repo | Patch | Apply |
|---|---|---|
| WUMI-Platform | `0001-instant-feedback-link-sweep.wumi-platform.patch` (12 files) | `git am` on `a5d327e` |
| WUMI-V1.01 | `0001-decrypt-phi-strips-binding.wumi-v1.01.patch` (migration 269) | `git am`, then `supabase db push` |

## What was wrong (reproduced on a real local stack)

1. **No feedback while the server works.** Every onboarding press runs about 10 database calls (session check, state read, write, then the next screen). Nothing on screen changed until all of them finished: about 1.1 s at 200 ms per database call, longer on a cold server.
2. **A press made before the page's scripts loaded was refused.** On a slow phone the buttons are visible before React is ready, so the browser posts the form itself. The app sent `Referrer-Policy: no-referrer`, under which the browser sends `Origin: null`, and Next rejects that as a forged server action: HTTP 500, "Invalid Server Actions request". The press did nothing. This affected every form in the product, not just onboarding.
3. **A new patient's menu links bounced back.** Until the first question was answered, every patient page loaded and then jumped to "Have you been to a clinic…". Clicking Health card, Appointments or Find care looked broken.
4. **Health card CNIC.** The value shown was the storage envelope `wumi1.<32-hex tag>.<number>`. That is exactly what the old (migration 017) body of `authz.decrypt_phi` returns for a value bound by migration 135, so the founder's database is running the old body. The long token did not wrap, so it pushed the Hide button off the card, which is why it could not be hidden.

## What changed

- **Instant feedback everywhere** (`src/components/brand/pending-feedback.tsx`, root layout, `globals.css`): a small script in `<head>` runs before React. On any internal link or form press, the pressed control dims, gets `aria-busy`, and cannot be pressed twice. A bar also runs along the top of the screen. Both clear when the next screen arrives, when an action that doesn't navigate finishes, or after 15 s. Background refreshes stay quiet. With reduced motion, the bar is static.
- **`Referrer-Policy: same-origin`** (`next.config.ts`): referrers are still never sent to other sites, and same-site posts carry a real Origin.
- **First-run redirect only from the portal home** (`first-run-redirect.tsx`). The first-run check also has its own Suspense boundary, so it no longer delays the patient shell.
- **One fewer database read per onboarding press**: the page puts the state version in the form. If that version is stale (an old tab or the back button), the action reads the state again and retries.
- **CNIC**: the formatters remove the envelope. The value wraps, and the button reads Show/Hide with a 28 px target. Migration 269 restores the correct `decrypt_phi` body for every reader (it changes nothing on a database that already has it).

## Measured (production build, local Supabase, 200 ms added to every database call; median of 2 to 6 runs)

| Press | Feedback before | Feedback after | Next screen before | Next screen after |
|---|---|---|---|---|
| "No, this is my first time" | 1,142 ms | 37 ms | 1,142 ms | 932 ms |
| Set it up now | 1,131 ms | 36 ms | 1,131 ms | 923 ms |
| My doctor will help me | 1,137 ms | 23 ms | 1,137 ms | 925 ms |
| Not now, take me to my home page | 927 ms | 34 ms | 927 ms | 941 ms |
| Press before scripts load | HTTP 500, stays on screen | | | lands on next screen (~0.5 s) |

Scripts: `checks/measure.cjs` (uses `checks/delay.cjs` as a `--require` preload on `next start`), `checks/early3.cjs`.

## Sweep

- Static: `checks/links.py` checks every internal path literal in `src/` against the 129 built routes. **0 unmatched.**
- Runtime: `checks/crawl.cjs` signed in as public, patient, a brand-new patient, doctor, nurse, lab tech, pharmacist, clinic admin and super admin, and followed every internal link it found (250 pages). It found **no 404s, no error screens, no failed requests, no console errors and no buttons without a handler.** The only broken navigation was cause 3 above. After the fix, a new patient stays on 30 of 33 pages; the 3 that still go to the welcome flow are `/patient`, `/` and `/login`, which is intended.

## Gates

| Gate | Result |
|---|---|
| `tsc --noEmit` | Clean |
| `npm run lint` | Pass |
| `npm run test:unit` | 232/232 |
| pgTAP (`supabase test db`) | 154/159 files, 3,662 tests. Same 5 files fail as on the base (VERIFICATION of Wave 13) |
| New `tests/instant-feedback.spec.ts` | 3/3: a press shows at once; a press before scripts load goes through; menu links stay |
| `tests/patient-portal.spec.ts` | 5/5. The CNIC check now asserts a formatted number and no `wumi1.` |
| **Full Playwright (498)** | **428 pass, 61 fail, 12 skipped. 59 failures match the Wave 13 base list exactly.** The other 2 pass on rerun: `practitioner-onboarding` needed the storage service, which was off in my first run, and `demo-polish` "?" overlay is flaky. **No regression.** |

## Not verified, and for you

- I could not reach the founder's deployed database. Run `supabase db push` to apply migration 269. The web fix already hides the envelope on the health card even before that.
- Migration number 269: if another thread also adds a 269, renumber one of them.
- Real phones were not tested. Slow scripts were simulated by delaying every JS chunk by 1.5 to 3 s.
