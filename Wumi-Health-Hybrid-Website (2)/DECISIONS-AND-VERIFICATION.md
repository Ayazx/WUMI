# Decisions and verification

The hybrid is the refined Wumi Launchpad's build, pages and product demos, carrying Wumi Preview Offline's text motion, headline writing and restraint. It was built in a separate copy. Both originals are untouched, nothing was deployed, and production was not changed.

The component-by-component table is in `DECISION-TABLE.md`. The text-effect audit is in `Motion-evidence/TEXT-EFFECT-INVENTORY.md`.

After the first delivery the build went through a ship-readiness pass: four independent reviews (deployment, content and metadata, front-end behaviour, security), with each finding checked again before anything was changed. A final review of the changes made since then (front end; intake function and configuration) reported 16 findings. Its second verification stage could not run because of a usage limit, so each finding was checked by hand: six were real and are fixed, the rest are listed under "Known and left alone". What the passes fixed, and what they leave for you, is under "Ship-readiness pass" below.

## The decisions that shaped it

1. **Base: the refined project.** It builds reproducibly, has tests, self-hosts its fonts, covers every route and alias, and passes accessibility checks. Offline is six hand-written files that depend on public CDNs, and its home headline stays invisible if a CDN is blocked.
2. **Motion: Offline's effects, one implementation.** The word rise, line masks, row wipe, block rise, rolling phrase and verb marquee were ported into one module that every page uses. Offline's two word-rise tunings are both kept (home hero, secondary pages). No GSAP, no Lenis, native scrolling.
3. **Offline's faults were repaired, not copied.** Its home headline animation never actually plays, its rolling phrase changes the page height every 2.6 seconds, and its masks clip descenders. The hybrid plays the headline, holds the phrase to one height and pads the masks.
4. **One system.** One header, one footer, one content width, one display type scale, one theme system (Sky Clinical light, Lagoon Ink dark), one motion module. Lime appears on one primary action per viewport.
5. **Fewer labels.** The coloured kicker above every refined heading is gone. So are founder initial badges and the "Care workflows" index that repeated a later section.
6. **Demos follow the product.** Wording, states and data in the consent, workspace and pharmacy demos were checked against the workstation, patient portal and patient app sources and corrected where they differed.

## Where the two sources disagreed

| Question | Settled as |
|---|---|
| Light background: Offline's warm `#f1f4ef` or Sky Clinical `#f2fafc` | Sky Clinical, as the brief names it |
| GSAP and Lenis, or neither | Neither |
| Status labels: Offline shows them, refined shows none | Shown, exactly "Live" and "In flight", with one definition used on Home, Security and Request demo |
| A kicker on every section, or not | Not |
| Tap targets: 40 px in the older docs, 44 px in the refined build | 44 px |
| Offline's ledger verbs (GRANT, SEAL, ENCRYPT) or product verbs | The product's own actions, in sentence case |

## Product fidelity

Corrected to match the product: record categories are Labs, Prescriptions and Encounters; decisions read Approve request, Decline and Revoke; the example grant lasts 7 days; a refused read is shown but writes no receipt (only permitted reads do); the patient portal card is "Who Viewed My Record"; the encounter is saved, then "signed and closed"; the pharmacist's action is "Accept" and a blocked dispense reads "Blocked — contact prescriber".

Deliberately different from the product, so the demos stay short: the pharmacy row shows the words "Medication masked"; the clinician's "Consent & Access" button jumps to the patient tab; there is no "Revoke all consents" and no Decline in the pharmacy inbox; the Safety holds counter stays at 1. The rails diagram and the Access history phone are unchanged because they are the pictured mandatory assets.

All patient names, identifiers, dates and results are fictional.

## Claims

- **Release status.** The pages say: "Live runs on Wumi's hosted workstation, which is invite-only and holds fictional data. In flight is built and tested, not yet released. No clinic uses Wumi with real patients yet." Clinic OS and its consent checks are marked Live; the patient portal, patient app, pharmacy inbox and second-person review of emergency access are In flight.
- **Emergency access** is described as it exists: a written reason, one hour, patient and facility managers notified, reviewed by someone else. Items in the Privacy Vault stay hidden even then. Nothing says "no override".
- **The audit chain** on Security is labelled a sample. The page states that the real audit log is append-only and that hash-linking is planned, not built.
- **Security never acts on scroll.** Consent, read attempts, receipts and chain verification happen only on a click, tap or key press. Verification returns the real SHA-256 result for the sample, including the failure when an entry is edited.

## Ship-readiness pass

Fixed in the source. Each row was reproduced before the change and re-tested after it.

| Area | What was wrong | What changed |
|---|---|---|
| Old pages inside the app | The small React app behind `/auth/callback` still contained the previous site's pages, reachable by clicking around from there. They included "There is no override path" and old test counts | The app now serves only sign-in, the sign-in callback and the admin queue, and hands every other URL back to the static pages. The bundle went from 591 KB to 461 KB. A test fails the build if the old wording comes back |
| Missing files | In development and preview a missing file answered with the app page and status 200 | It answers 404, as the host does |
| Redirects | `/demo` redirected locally but not in `vercel.json` | Added. A test compares every redirect page with `vercel.json` |
| Release wording | The status sentence and one answer on Home said more than the evidence supports. Sample dates in the demo were fixed to one day in December 2026 and would have read as expired | The tightened sentence is on Home, Security and Request demo. Sample dates follow the visitor's calendar |
| Social cards | Three cards still pictured the previous product panels | Rebuilt from the current pages with `qa/tools/og.cjs`. The card artwork is unchanged |
| Request demo, layout | The text under the demo jumped when the demo loaded (layout shift 0.11 at tablet width) | The space is reserved. Measured 0.000 over 14 loads |
| Request intake function | It emailed whatever a visitor typed, unescaped, to an address the visitor chose, and had no size, format or volume limits | Body capped at 8 KB. Fields must be text within the form's own limits, with a valid address. One request per address per hour, twenty per ten minutes in total. The visitor receipt repeats nothing typed. The team email escapes every field. Mail calls time out after 4 seconds. Four tests cover this without contacting Supabase |
| Request form | No page said the form keeps personal details | One sentence under the form says what is kept and how to have it deleted |
| Long messages | The "Open email app" link could grow past what some mail apps accept | Past 1,900 characters the link carries the subject only and the page says to copy the draft |
| Response headers | None were set | `vercel.json` sets four: no content sniffing, a referrer policy, same-origin framing and a permissions policy |
| Verb marquee at rest | With reduced motion or without JavaScript only 3 of the 12 verbs were readable on a phone, and the rest could not be reached | When the band is not gliding the verbs wrap, so all twelve show |
| Motion that runs by itself | The marquee and the rolling phrase could not be stopped (WCAG 2.2.2, Level A) | One small pause button at the end of the verb band stops and restarts both. Both also stop if reduced motion is switched on while the page is open |
| One lime action | The header button stayed lime beside the two form buttons and the demo's own primary button | The header button yields on every page. A check now steps through every page looking for two lime actions on screen |
| Rolling phrase | Any change could land as a cut instead of a roll, more often when the machine was busy (5 of 8 under load) | The start state is committed before the roll. 8 of 8 changes animate |
| Headline on slow connections | The headline waits for the motion script before it rises | The script is preloaded. On a slow 4G profile the wait fell from 358 ms to 71 ms |
| Print, high contrast, Back | A page printed before its script ran could show blank blocks. In forced-colours mode a headline lost a descender and the logo disappeared. A theme chosen on one page was not picked up after Back | A print rule, two forced-colours rules, and the theme is read again when a page is restored |
| Icon metadata | `favicon.png` carried design-tool metadata with a person's first name and account numbers | Removed. The pixels are identical |
| Dependencies | `npm ci` reported 26 advisories, 1 critical and 18 high | Updated within the versions `package.json` already allows, then rebuilt and re-tested. `npm ci` now reports 17 (3 high, 14 moderate, none critical), 6 of them in packages that reach a browser. Clearing the rest needs major upgrades of Vite, react-router and zod. Those belong to the build tools and the sign-in app, not the six pages, and no reachable path to them was found |
| Final review: request form receipt | A failed receipt email, including a timeout, stopped the team notice | Each email has its own error handling; the team notice is still sent |
| Final review: request form limits | A failed limit query let the request through; at the volume ceiling a known address got a different answer from a new one | A failed check answers 500 with nothing stored or sent; the ceiling is checked first, so every address gets the same 429 |
| Final review: addresses | Control and invisible characters were accepted into the log line and the mail | Refused before storage |
| Final review: pause control | In forced-colours mode the icon and focus ring disappeared over the hero picture | The control gets its own solid background and border in that mode |
| Final review: reduced motion | Turning reduced motion on mid-visit left off-screen text animating until scrolled to | The setting is checked on every frame of the loops |
| Final review: recommended SQL | Run one statement at a time, a failure could leave signed-in users unable to update any profile column | The statements run in one transaction |
| Final review: build | `esbuild` was used by a test without being declared | Declared as a development dependency at the version already installed |
| Final review: README | Advice to keep your own `.gitignore` dropped the rules for the token files and the portable copy | Advice now says to add the rules |
| Housekeeping | 7 lint errors, a stale second lockfile, an unused placeholder image, no `.gitignore`, a side-stripe border on Security | Lint has no errors. `package-lock.json` is the only lockfile. `.gitignore` keeps builds, secrets and the two token files out of git |

### Yours to decide

These are choices about your product and your words, so they were left as they are.

1. **"Live".** The evidence shows the workstation deployed, invite-only, on fictional data. It does not show the four newest migrations or the web patient portal deployed. If you prefer the strict reading, change every "Live" to "In flight" in `home.html`, `security.html` and `request-demo.html`.
2. **The note under the request form.** "We keep your name, work email, organization and message so we can arrange the walkthrough. To have them deleted, write to hello@wumihealth.com." It states what the form does and commits you to deleting on request. Reword or remove it in `public/request-demo.html`. A full privacy page is a separate decision.
3. **Two sentences copied from the product** sit awkwardly beside the Security page's account of emergency access: "Private by default. Only explicitly consented facilities or providers can read your history." and "stay hidden from routine provider reads". They are the product's own words, so they were kept.
4. **"Pricing is set per clinic at onboarding."** No source for this was found in the material provided.
5. **Founder titles** on About differ slightly from `content.md`.
6. **Two names for one action:** the header says "Request access" and the form says "Request a walkthrough".
7. **Rails diagram and consent demo wording** ("Run denied example", "Access denied", "Allowed") follows the pictured reference and the product, not the page copy style.
8. **Emails the functions send.** The receipt promises a reply "within 24 hours". The approval email from `grant-demo-access` links to an address on `lovable.app` that this site does not serve, and calls the product an "AI-powered HMIS demo".
9. **The Launchpad's own documents** (`AGENTS.md`, `CLAUDE.md`, `docs/`) still describe the previous site. They are yours, so they were not rewritten. `site/README.md` is the current description.

### Needs you

These cannot be done or confirmed from here.

1. **Deploy the intake function.** The site works with the function that is live today, but the fixes above take effect only after `supabase functions deploy submit-demo-request`. It was tested with its database and mail calls replaced, not against Supabase.
2. **Check two settings in Supabase:** `RESEND_API_KEY` and `ADMIN_NOTIFY_EMAILS`. Without them requests are stored but nobody is emailed. Confirm that hello@wumihealth.com is a monitored mailbox.
3. **Review and run `site/supabase/recommended/tighten-intake-access.sql`.** A database rule lets anyone insert a request directly and skip the function's limits, and a signed-in user can edit their own access columns. The file is outside `migrations/` on purpose, because the Supabase project is shared with the workstation.
4. **Content Security Policy.** This policy gave no violations on all six pages and the app page in Chromium, in both themes. It is not in `vercel.json` because it could not be tried on a real Vercel preview, in Safari or Firefox, or through a real sign-in. Add it as a fifth header after checking a preview with the console open: `default-src 'self'; script-src 'self' 'sha256-xeRrFoawkZV2ZEwMWWW/RG8sPUPc3zR0XFwCeyDnBpI='; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://api.fontshare.com; img-src 'self' data:; font-src 'self' https://fonts.gstatic.com https://cdn.fontshare.com; connect-src 'self' https://gqztkqgqqcboykoimwqv.supabase.co wss://gqztkqgqqcboykoimwqv.supabase.co; object-src 'none'; base-uri 'self'; form-action 'self' mailto:; frame-ancestors 'none'`. The hash belongs to the theme script in `index.html` and changes if that script is edited.
5. **Rotate the content-system token** noted at the end of this file.
6. **Look at it on real devices.** See "Emulated, not physical".

### Known and left alone

- When the closing button is only 10 to 20 px into view, the header button has already gone quiet and the closing button has not yet faded in, so for that sliver no lime action shows. The header button stays visible and usable as an outline.
- The header button also goes quiet while the product demo is on screen. In the dark theme the demo has its own lime button; in the light theme it does not, so there the header is simply an outline for that stretch.
- If the motion script stalls, the headline waits for it for at most 2.5 seconds and then shows without animation. That cap is deliberate.
- The admin functions have three small weaknesses that the public site never reaches: `admin-create-user` builds its temporary password with `Math.random` and returns raw error text, and `grant-demo-access` reads only the first page of users and compares addresses case-sensitively.
- The motion recordings were made before the pause button was added, so it does not appear in them.
- A burst of requests sent at the same moment can get past the volume ceiling and the one-per-hour check, because the function reads the table before it writes. Nothing else limits the form. A real fix needs a database function or a rate limit in front of the function. Those are for later.
- Addresses with non-ASCII letters (for example an internationalised domain) are refused by the form and the function. Normal addresses are unaffected.
- On a phone the space reserved for the product demo is shorter than the demo, so the text under it moves by up to about 900 px if the script is late and the visitor has already scrolled. Tablet and desktop move by under 100 px.
- Above about 1400 px the verb band ends at the pause button and leaves an empty strip on the right. This follows the intent that the button sits at the page edge. Say if you want the band full width.
- On the React sign-in app, a second visit to `/auth/callback` within five seconds after it has already handed over to the static home page shows the 404 page. A visit with `#` in the address, or with storage blocked, can also stall on the 404. These are only reached through the fallback route, not the public pages.
- Build tests check that the rewrites and the sitemap exist, but not that they are complete or non-empty. Mutation checks showed some changes to them pass unnoticed.
- The ignore file keeps the token files out of git, but git does not drop files already tracked. If your checkout already tracks `docs/SESSION_STATE.md` or `docs/imcp_helper.py`, remove them from the index before the first commit.

## Verification

Everything below ran against the frozen production build (`site/dist`) after the ship-readiness pass.

| Check | Result |
|---|---|
| Production build | Passes |
| Build and intake tests (`npm test`) | 16 of 16 pass |
| TypeScript, app config and node config | Both pass |
| Lint | 0 errors, 9 warnings in the older React components |
| Launchpad's own browser harness: 6 routes at 320, 390, 768 and 1440 px in both themes, with axe (WCAG 2.1 AA), geometry, focus and layout-shift checks | 48 page checks, no failures |
| Same harness, interaction flows at 390 and 1440 px, both themes, with and without reduced motion | 8 of 8 pass |
| Same harness, 200% browser zoom and doubled text size | 10 of 10 pass |
| Hybrid checks: text effects, fast scroll, deep links, Back, resize after fonts, glyph clearance, reduced motion, verbs at rest, no JavaScript, script failure, header against tabs, one lime action on every page, keyboard focus, forms, aliases, 404, sign-in links | 44 of 44 pass; 0 requests left the machine. Run against the build before this pass, the same checks fail 3 |
| App routes: `/auth/callback` and `/admin/access-requests` open the sign-in screen; its links and unknown paths land on the static pages; missing files answer 404 | Pass, no page errors |
| Portable copy opened from disk | No failed requests; navigation works |
| The finished ZIP, copied back from where it is delivered and extracted into an empty folder: `npm ci`, tests, typecheck, lint, serve, then the hybrid checks against the rebuilt copy | Installs. The compiled build as shipped passes 44 of 44 checks and its portable copy opens from disk. Rebuilding from source gives the same 73 files, byte for byte. 16 of 16 tests, typecheck clean, lint without errors. The source-only ZIP builds to the same files |

The harness is the Launchpad's own, with two lines changed (a file path, and one expected string that follows the corrected pharmacy wording). Forms were tested with fixtures: the request-demo success and failure paths were answered inside the test browser, so no real inquiry was sent. Nothing in any check contacted wumihealth.com, the clinic app or Supabase.

### Frame timing

Measured with the Launchpad's pointer-latency harness in headless Chromium at 60 Hz, three runs each, both builds on the same machine one after the other. These figures are from the first delivery. The spiral's script (`home-motion.js`) has not changed since, so they were not measured again.

| | Hybrid | Refined, same machine | Refined reference in the brief |
|---|---|---|---|
| Spiral reaches 95% of the pointer target, median | 19.3 ms | 21.9 ms | about 33 ms |
| Same, 95th percentile | 28.8 ms | 31.9 ms | |
| Frame interval, 95th percentile, all five phases | 16.7 to 16.8 ms | 16.7 to 16.8 ms | 16.8 ms |
| Long tasks | 0 | 0 | |

One of the three hybrid runs dropped 6 frames during the one-second "leave and re-enter" phase; the other two dropped 0 and 1, the same as the refined build. While wheel-scrolling the top of the home page with the pointer still, the hybrid missed 8 of 682 frame slots (1.2%) and the refined build 8 of 607 (1.3%); the worst frame was 33 ms on both. Switching the marquee or the text reveals off did not reduce the misses, so neither causes them (`qa/results/scroll-cost.txt`).

### Closing and footer height

| Viewport | Hybrid | Refined reference |
|---|---|---|
| 1440 × 900 | 401 px | 497 px |
| 390 × 844 | 523 px | 656 px |

The hybrid is shorter because the kicker is gone and the closing title uses the shared display scale. Footer height is unchanged (108 and 200 px).

## Emulated, not physical

Every browser check, screenshot and recording was made in Chromium with emulated viewports and emulated touch. No physical phone, tablet or desktop screen was used. Not tested: Safari, Firefox, iOS and Android browsers, screen readers with real speech output, and real 120 Hz displays (the marquee speed is per frame, as in Offline, so it runs faster there). Not exercised at all: a real Vercel deploy, the intake function running on Supabase, and a real sign-in.

## Before you share this package

- Two files were left out on purpose because they hold a content-system write token: `docs/SESSION_STATE.md` and `docs/imcp_helper.py`. That token should be treated as live until it is rotated. `site/.gitignore` lists both, so they stay out of git if you copy this folder over a checkout that has them.
- The source still contains what the Launchpad already ships or stores: the Supabase project address and publishable key (`src/integrations/supabase/client.ts`, already public in the live site's bundle), the project reference (`supabase/config.toml`), the intake function address (`public/assets/secondary.js`), and an administrator's email address in `docs/AUTH_SETUP.md` and two database migrations. Remove or redact these before sending the package outside the team.
- Housekeeping the Launchpad asks for (update `docs/SESSION_STATE.md`, push) was not done. Pushing its main branch deploys to production, which was out of bounds.
