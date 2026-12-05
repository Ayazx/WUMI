# Hybrid decision table

Each row is one component. "Offline" is Wumi Preview Offline. "Refined" is the refined Wumi Launchpad. Both originals are untouched; the hybrid was built in a separate copy (`site/`).

## Foundation

| Section | Offline contribution | Refined contribution | Hybrid decision | Reason |
|---|---|---|---|---|
| Build base | Six hand-written HTML files with inline CSS and JavaScript, GSAP and Lenis from public CDNs, no build, no tests | Vite project with shared header and footer injected at build, hashed asset URLs, pretty routes, redirect pages, a build test suite and self-hosted fonts | Refined project is the base | It builds and tests reproducibly, covers every route and alias, passes axe on all pages and makes no third-party requests. Offline's home page leaves its headline invisible if a CDN is blocked |
| Header | Fixed header, lime button only after the hero button scrolls away | One shared header on every page with menu sheet, theme switch, sign-in link and current-page state | Refined header, with Offline's rule: the header button stays an outline while the page's own primary action is on screen | One header behaviour everywhere, and one lime action per viewport. The rule also covers the form buttons and the product demo, and a check scans every page for it |
| Footer | Larger footer with email row and hover underlines | Compact shared footer: wordmark, five links, email, copyright | Refined footer, on the shared content grid | It is already the measured, reduced version; the brief names it as the reference |
| Content grid | Container widths set page by page | 1200 px shell, sections on their own widths | One width token (`--wumi-wrap`) for header, every page section and footer | Shared left and right edges on every route |
| Type system | Display scale: weight 550, line-height 1.01 to 1.04, tracking -0.027 to -0.031 em, Geist and Geist Mono | Self-hosted Geist, Geist Mono and Inter; sizes set per page | Offline's display weight and tracking as shared tokens (`--wumi-d1/d2/d3`), refined's self-hosted fonts, used by all six pages | Offline's headlines carry the restraint the brief asks to keep; one scale removes per-page drift |
| Themes and palette | "Living Ledger" tokens on a warm light ground `#f1f4ef` | Sky Clinical (light) and Lagoon Ink (dark) tokens, theme switch stored locally, no flash on load | Refined theme system and tokens unchanged; lime only on the primary action | The brief names Sky Clinical and Lagoon Ink. Token values match the product's own palette |
| Text motion | Word rise, line masks, row wipe, block rise, rolling phrase, verb marquee | None on text; one entrance on the hero specimen | Offline's effects ported into one module used by every page, with its faults repaired | Core acceptance item. See `Motion-evidence/TEXT-EFFECT-INVENTORY.md` |
| Scrolling | Lenis smoothing on the home page | Native | Native | The brief asks for native scrolling; no text effect needs Lenis |
| Section labels | Mono labels above some sections (four on About) | A coloured kicker above every heading | Section kickers removed on every page; the heading is the first read | The design rules ban a label chip on every section, and the brief asks to remove redundant labels |
| Release status | "Live" and "In flight" labels with a definition | No status labels | Labels kept, exactly "Live" and "In flight", with a tightened definition shown on Home, Security and Request demo | The product evidence does not support an unqualified "live". The same sentence appears on all three pages |

## Home

| Section | Offline contribution | Refined contribution | Hybrid decision | Reason |
|---|---|---|---|---|
| Hero copy | Two-sentence headline "The patient decides who sees what. Every look leaves a receipt." with the word rise | Kicker, three-line headline, intro, two actions | Offline's two-sentence headline and word rise (which now actually plays), refined intro and actions, no kicker | The brief asks for Offline's text treatment in the hero |
| Hero illustration | WebGL background and a small demo window | Pointer-following spiral with the live consent specimen in front | Refined spiral and specimen. The specimen arrives with a clip only, so the consent buttons never move | Mandatory depth and interaction; buttons must stay stationary under the pointer |
| Band under the hero | Ledger-verb marquee | "Care workflows" index of three rails | Offline's marquee, with the product's own verbs and one small pause button at its right end. When it is not gliding (reduced motion, no JavaScript) the verbs wrap so all twelve can be read | Typography in motion from Offline. The three rails get a full section two screens later, so the index was a repeat. Motion that runs by itself for more than five seconds needs a way to stop it (WCAG 2.2.2) |
| The visit, on one surface | "Real screens, fictional patients" product window with count-up vitals | Three-workspace product demo (clinician encounter, Consents & Vault, pharmacy inbox) | Refined demo, corrected against the product sources, with the status row beneath. Sticky header never covers the tabs | The refined demo is the faithful one. Count-up removed: clinical values should not animate through wrong numbers |
| Three rails, one loop | "How a result reaches the record" staged flow | Rails diagram with denied and granted runs | Refined rails diagram, unchanged | Mandatory asset (reference image 1) |
| Patient ownership | Thesis heading with the rolling phrase | Heading, two principles and the Access history phone with four filters | Refined layout and phone; Offline's rolling phrase on the heading's second line, held to one height and stopped by the same pause button | Mandatory asset (reference image 2) plus Offline's signature phrase |
| Problem rows, tenets, "What's live today" list, pull quote | Four further sections | None | Not carried over. The live list is reduced to the status row | They repeat what the demos show, and the spec counts are not supported by the claims evidence |
| Questions | "What clinics ask." accordion with a line-mask title | Same six questions in native `details` | Refined native `details`, Offline's title treatment. One answer rewritten to match the demo | Native disclosure works without JavaScript and by keyboard |
| Closing and footer | "Run one clinic on Wumi." with a line mask | Compact closing and footer | Refined closing, Offline's line mask on the title, no kicker | Stays under the refined reference heights (see the verification note) |

## Security

| Section | Offline contribution | Refined contribution | Hybrid decision | Reason |
|---|---|---|---|---|
| Hero | Headline word rise | "Your record. Your permission." with a sample receipt | Refined content, Offline's word rise. The receipt now shows a permitted read | In the product only permitted reads leave a receipt |
| Consent playground | "Try refusing." demo | Full consent demo with scope picker, decision, read attempt and receipt history | Refined demo with product wording (Approve request, Decline, Revoke; Labs, Prescriptions, Encounters; 7-day example grant). Refused reads show "no receipt" | Fidelity to the workstation and portal. Nothing here acts on scroll |
| Audit sample | "How hash-linking shows an edit." | Verifiable sample chain with real SHA-256 digests | Refined chain, Offline's plainer title, labelled as a sample | The real audit log has no hash chain yet, so this must read as an illustration. Verification needs a click and returns the real result |
| Access rules | Three wiped "problem" rows on Home | Three rule rows | Four rows with Offline's row wipe: ordinary grants, Privacy Vault, emergency access (one hour, written reason, reviewed), what is live | Emergency access exists, so no "no override" claim; vault items stay hidden even then |

## About, Contact, Request demo, 404

| Section | Offline contribution | Refined contribution | Hybrid decision | Reason |
|---|---|---|---|---|
| About hero | Headline word rise | Patient record folder with material colours and selectable tabs | Refined folder, Offline's word rise on the headline | Mandatory asset (reference image 3). A tab the visitor selects stays selected while scrolling; on small screens the folder scrolls inside its own frame |
| Founders | Text rows with hover trails | Two founder cards with initial badges | Refined cards without the initial badges | Fewer decorative boxes |
| Contact | Headline word rise; form with a hidden spam field | Form that opens a prepared email, with validation and a clear success state | Refined form and behaviour, described on the page as an email draft; Offline's headline treatment | The form does not send anything itself, and the page says so. The hidden spam field was not carried over |
| Request demo | "20 minutes." two-tone headline | Agenda, interactive sample, request form that posts only on the production domain | Refined page with the status sentence under the sample; Offline's headline treatment. A short note under the form says what is kept and how to have it deleted | Product availability reads the same here as on Home and Security. The form stores personal details, so the page says so |
| 404 | Outlined "404" numeral | Plain page with one action | Refined page with a real heading that uses the page-entry rise | A heading is better than a decorative numeral |
| Routes | Six files | Pretty routes, `/product` and sign-in redirects | Refined routes plus `/demo`; a portable copy with relative links for offline viewing | Deep links, Back and aliases all resolve; the package opens without a server |

## Where the three mandatory assets appear

| Asset | In the site | In the package |
|---|---|---|
| Rails diagram | Home, "Three rails, one loop" (`/#platform`) | `Mockups/mandatory-assets/rails-diagram-*`, `Mockups/close-ups/rails-*`, `Motion-evidence/interactions/rails-denied-and-granted-*` |
| Access history phone | Home, patient ownership (`/#thesis`) | `Mockups/mandatory-assets/access-history-phone-*`, `Mockups/close-ups/access-history-*` |
| Patient record folder | About, top of page | `Mockups/mandatory-assets/patient-record-folder-*`, `Mockups/close-ups/folder-*`, `Motion-evidence/interactions/about-folder-*` |
