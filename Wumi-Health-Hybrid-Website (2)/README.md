# Wumi Health hybrid website: full package

The final hybrid of Wumi Preview Offline and the refined Wumi Launchpad, with its source, a compiled build, mockups, motion recordings and test results. Everything here works from a fresh extraction. Only `npm ci` needs the internet; the compiled build and the portable copy need nothing.

The same source is also delivered on its own as `Wumi-Health-Hybrid-Source.zip`: the contents of `site/` without the compiled builds, in one folder, ready to become a repository.

## Start here

| To do this | Open this |
|---|---|
| See the website now, no install | `site/dist-portable/index.html` in any browser |
| See the mockups | `Mockups/index.html`, or `Mockups/Wumi-hybrid-lookbook.pdf` |
| Watch Offline's text effects beside the hybrid's | `Motion-evidence/index.html` |
| Read what was decided and what was tested | `DECISIONS-AND-VERIFICATION.md`, then `DECISION-TABLE.md` |
| Put it live | "Deploying" in `site/README.md`, then "Needs you" in `DECISIONS-AND-VERIFICATION.md` |

## Run the real build

Node 20.9 or newer. Install with npm.

```sh
cd site
npm ci
npm run build      # rebuilds dist/
npm run preview    # http://localhost:4173
npm test           # builds, then 16 tests
npm run typecheck  # both TypeScript configs
npm run lint       # no errors
```

`site/dist/` already holds the compiled production build, so any static server can serve it as it is, for example `npx serve site/dist` or `python3 -m http.server --directory site/dist`. Use a server for `dist/` (its links start at the site root). Use `dist-portable/` when you want to open files directly.

## What is in the package

| Folder | Contents |
|---|---|
| `site/` | Full editable source of the hybrid, its lockfile, fonts with licences, config examples, the edge functions, the compiled build (`dist/`) and the portable copy (`dist-portable/`). See `site/README.md` |
| `Mockups/` | Desktop and phone views, full-page captures in both themes, product close-ups, the three mandatory assets with their reference images, an offline image index, a PDF lookbook and a source map |
| `Motion-evidence/` | 14 side-by-side recordings of Offline and hybrid text effects (desktop and phone), 7 recordings of the spiral, the Security sequence, the rails diagram and the folder, and the written text-effect inventory |
| `qa/` | The test harnesses that were run and their results. See `qa/README.md` |
| `DECISION-TABLE.md` | Section, Offline contribution, Refined contribution, Hybrid decision, Reason |
| `DECISIONS-AND-VERIFICATION.md` | Decisions, what the ship-readiness pass fixed, what is yours to decide, what was verified and how, and what was not |

## Not in the package

- `node_modules` (restore with `npm ci`).
- Two files from the Launchpad's `docs/` folder that hold a content-system access token: `SESSION_STATE.md` and `imcp_helper.py`.
- The original Offline and Launchpad sources. They are untouched and stay where they were.

Nothing in this package has been deployed, and the production site was not changed.
