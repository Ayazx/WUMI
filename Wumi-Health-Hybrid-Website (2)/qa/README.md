# QA: what was run and how to run it again

All browser checks run in Chromium through Playwright with emulated viewports. None of this is a physical-device test.

## Results

| File | What it holds |
|---|---|
| `results/reference-harness.json`, `reference-harness.log` | The refined Launchpad's own harness run against the hybrid build: all routes at 320, 390, 768 and 1440 px in both themes (axe WCAG 2.1 AA, geometry, focus, layout shift), interaction flows at 390 and 1440 px in both themes with and without reduced motion, 200% zoom, and doubled text size |
| `results/hybrid-checks.json` | 44 checks written for the hybrid: text effects, fast scroll, deep links, Back, resize after fonts, glyph clearance in masks, rolling phrase, marquee, reduced motion, all twelve verbs readable when the band is still, no JavaScript, script failure, header against demo tabs, at most one lime action on screen at every scroll position of every page, keyboard focus, forms with fixtures, aliases, 404, sign-in links |
| `results/pointer-latency-*.json` | Hero spiral: pointer step response and frame intervals, hybrid and refined on the same machine |
| `results/scroll-cost.txt` | Missed frames while wheel-scrolling the top of the home page, with the marquee and text reveals switched off in turn |
| `results/closing-footer.json` | Closing plus footer heights at 1440 × 900 and 390 × 844 |

## Harnesses

| File | Run |
|---|---|
| `reference-harness/interaction-checks.py` | `python3 interaction-checks.py --dist ../../site/dist --out out.json` (needs Python Playwright and `npm i axe-core`; set the `AXE` path at the top of the file). Two lines differ from the Launchpad's copy: the axe path, and one expected string that follows the pharmacy wording ("Prescription placed on hold") |
| `hybrid-checks.cjs` | Serve `site/dist` (`npm run preview -- --port 4103`), then `node hybrid-checks.cjs http://127.0.0.1:4103 ../site/dist` |
| `spiral/measure.py` | The Launchpad's pointer-latency harness, unchanged apart from a fallback when the container exposes no CPU quota file: `python3 measure.py <tag> <dist>` |
| `scroll-cost.cjs` | `node scroll-cost.cjs http://127.0.0.1:4103` |
| `closing-footer.cjs` | `node closing-footer.cjs hybrid=http://127.0.0.1:4103` measures the closing section and footer on the home page |
| `portable-check.cjs` | Opens `site/dist-portable` from `file://` and checks that nothing fails to load |
| `tools/record.cjs`, `tools/index.cjs` | Record the motion evidence. Expects the Offline site on port 4101 and the hybrid on 4103; needs `ffmpeg` |
| `tools/mockups.cjs`, `tools/states.cjs`, `tools/lookbook.py` | Capture the mockups and build the index and lookbook. Stills are taken with motion at rest; the verb band is set to its first moving frame so it looks as visitors see it |
| `tools/og.cjs` | Rebuilds the product panel inside the three social cards from the built pages: `node og.cjs <folder with the current cards> <output folder> [base URL]` |

Form checks use fixtures. The request-demo success and failure paths are exercised by answering the intake request inside the test browser, so no real inquiry is ever sent.
