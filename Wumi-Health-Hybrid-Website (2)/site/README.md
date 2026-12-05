# Wumi Health hybrid website

The public Wumi Health site: Home, Security, About, Contact, Request demo and a 404 page. It combines the text motion and restraint of Wumi Preview Offline with the illustrations and product demos of the refined Wumi Launchpad.

## Run it

Node 20.9 or newer. It was built and tested on Node 22. `package-lock.json` is the only lockfile, so install with npm.

```sh
npm ci
npm run build        # writes dist/
npm run preview      # serves dist/ at http://localhost:4173
```

`npm run dev` starts the Vite dev server with reloading.

To look at the site without installing anything, open `dist-portable/index.html` in a browser. That copy uses relative links, so it also works from a sub-folder or a plain static host. `npm run portable` rebuilds the site and then the portable copy.

## Check it

```sh
npm test             # builds, then 14 tests: routes, redirects, header and footer, asset URLs, scripts, stylesheets, sitemap, and the request intake function
npm run typecheck    # both TypeScript configs
npm run lint         # no errors; 9 warnings in the older React components
```

The browser checks (accessibility, interactions, text motion, frame timing) are in the `qa/` folder of the full delivery package.

## Where things are

| Path | What it holds |
|---|---|
| `public/home.html`, `security.html`, `about.html`, `contact.html`, `request-demo.html`, `404.html` | The six pages, as plain HTML |
| `public/assets/shell-header.html`, `shell-footer.html`, `shell.css`, `shell.js` | The shared header and footer, design tokens, theme switch |
| `public/assets/theme.js` | Runs first: applies the saved theme and decides whether motion is allowed |
| `public/assets/type-motion.js`, `type-motion.css` | All text motion: word rise, line masks, row wipe, block rise, rolling phrase, verb marquee, and the one pause button for the two that run by themselves |
| `public/assets/home-polish.css`, `home-motion.js`, `hero-optics.css` | Home layout and the pointer-following spiral |
| `public/assets/consent-demo.*`, `product-demo.*`, `rails-demo.*`, `patient-phone.*` | The interactive product demos. All data is fictional |
| `public/assets/secondary.css`, `secondary.js`, `security-polish.*` | Security, About, Contact and Request demo |
| `public/fonts/` | Geist, Geist Mono and Inter with their licences (SIL Open Font License 1.1) |
| `vite.config.ts` | Injects the shared header and footer, stamps asset URLs, writes the routes and redirects |
| `scripts/portable.mjs` | Builds `dist-portable/` |
| `src/` | The small React app behind `/auth/callback` and `/admin/access-requests` (built as `app.html`). It serves sign-in and the admin screen only and hands every other URL back to the static pages. The Launchpad's older page components are still in `src/pages` but are no longer routed or bundled |
| `supabase/` | Edge functions and migrations that already shipped with the Launchpad. They deploy through Supabase, not with the site. `functions/submit-demo-request` was hardened for this release (see Deploying). `recommended/` holds database statements to review and run by hand |
| `docs/`, `content.md`, `AGENTS.md`, `CLAUDE.md` | The Launchpad's earlier design record and agent instructions. They describe the previous site (GSAP, Lenis, older copy and fonts). This README is the current description |

## Text motion in one paragraph

Mark a heading group with `data-entry` and its heading with `data-words` for the page-entry word rise. Use `data-masklines` on a section heading (each `<br>` becomes its own line mask), `data-rise` on a block, and `data-wipe` on a row. Hidden start states apply only while `theme.js` has set `data-tm` on the root element, which it does only when JavaScript is running and the visitor has not asked for reduced motion. Without it every page is complete at rest.

## Forms

- **Contact** prepares an email draft in the page. Nothing is sent by the site.
- **Request demo** posts to the intake function only on the production domain. Anywhere else it shows a preview of the request and sends nothing, so local testing cannot create real inquiries. The function checks sizes and formats again, accepts one request per address per hour and twenty per ten minutes in total, and its emails repeat nothing a visitor typed without escaping it. `npm test` covers those rules without contacting Supabase.

## Configuration

`supabase/functions/.env.example` lists the variable names the edge functions read. The site itself needs none: `.env.example` only documents a variable the retired page header used.

## Deploying

This copy has not been deployed. `vercel.json` carries the same routes and redirects as the build, plus four response headers (no content sniffing, a referrer policy, same-origin framing, and a permissions policy), so the project deploys on Vercel as a Vite site with no extra settings. Vercel builds from source, so `dist/` is for local use and is ignored by git.

**As a new project:** create a repository from this folder, import it in Vercel, and add the domain when you are ready.

**Into the existing Launchpad repository** (a push to `main` deploys wumihealth.com, so use a branch first):

1. On a new branch, copy this folder's contents over the checkout. If you keep your own `.gitignore`, add the rules from this folder's `.gitignore` to it.
2. Delete what the hybrid retired: `public/vendor/`, `public/assets/wumi.js`, `public/placeholder.svg` and `bun.lockb`. `npm test` fails if the first two are still there.
3. Run `npm ci`, `npm test` and `npm run typecheck`.
4. Push the branch and open the Vercel preview URL. On a preview URL the request form shows a draft and sends nothing.
5. Merge to `main` to go live.

**The request form's backend deploys separately.** The site works with the function that is live today, but the hardened one only takes effect after `supabase functions deploy submit-demo-request`. Check that `RESEND_API_KEY` and `ADMIN_NOTIFY_EMAILS` are set in the Supabase project, or requests are stored without anyone being emailed. Then read `supabase/recommended/tighten-intake-access.sql`: it closes a database rule that lets a request skip the function, and it is not applied automatically because the Supabase project is shared with the workstation.

The build needs no environment variables. `VITE_WORKSTATION_URL` was read by the Launchpad's old page header, which is no longer bundled, so the Vercel setting can stay or go.

The three social cards with product screenshots (`public/og-home.png`, `og-security.png`, `og-request-demo.png`) are refreshed from the built pages with `qa/tools/og.cjs` in the delivery package.
