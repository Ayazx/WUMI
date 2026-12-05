# Mockup source map

Every image here was captured from the hybrid's production build (`site/dist`) in Chromium. Viewports are emulated: 1440 × 900 for desktop and 390 × 844 with touch for phone. Captures use reduced motion so each page is shown complete at rest. The verb band under the home hero is the one exception: it is set to its first moving frame (one row and the pause button), which is how visitors with motion on see it. Paths below are relative to `site/`.

## How the images were made

| Folder | Tool | Settings |
|---|---|---|
| `desktop/`, `phone/` | `qa/tools/mockups.cjs` | Viewport capture, 2× pixel density |
| `full-page/` | `qa/tools/mockups.cjs` | Whole page. 1440 px at 1× density, 390 px at 2× |
| `mandatory-assets/` | `qa/tools/mockups.cjs` | The component alone, and the viewport around it |
| `close-ups/` | `qa/tools/states.cjs` | The component alone after the controls were clicked into each state. Sticky header hidden for the crop |
| `Wumi-hybrid-lookbook.pdf`, `index.html` | `qa/tools/lookbook.py` | Built from the folders above |

File names end in the theme (`light` is Sky Clinical, `dark` is Lagoon Ink). Close-ups and full pages also carry the width.

## Shared on every page

| Part | Source |
|---|---|
| Header, footer | `public/assets/shell-header.html`, `shell-footer.html`, `shell.css`, `shell.js` |
| Colour tokens, type scale, content width | `public/assets/shell.css` (`:root` and `[data-theme="dark"]`) |
| Theme switch, motion gate | `public/assets/theme.js` |
| Text motion | `public/assets/type-motion.js`, `type-motion.css` |
| Fonts | `public/fonts/` |

## Views and full pages

| Image name starts with | Route | Page source | Styles and scripts |
|---|---|---|---|
| `home-1-hero` | `/` | `public/home.html`, `#hero` | `home-polish.css`, `hero-optics.css`, `home-motion.js` (spiral), `consent-demo.*` (specimen) |
| `home-2-visit-on-one-surface` | `/#product` | `public/home.html`, `#product` | `home-polish.css`, `product-demo.*` |
| `home-3-three-rails-one-loop` | `/#platform` | `public/home.html`, `#platform` | `home-polish.css`, `rails-demo.*` |
| `home-4-patient-ownership` | `/#thesis` | `public/home.html`, `#thesis` | `home-polish.css`, `patient-phone.*`, rolling phrase in `type-motion.*` |
| `home-5-questions` | `/#faq` | `public/home.html`, `#faq` | `home-polish.css` |
| `home-6-closing-and-footer` | `/#closing` | `public/home.html`, `#closing` | `home-polish.css`, `shell.css` |
| `home` (full page) | `/` | `public/home.html` | All of the above |
| `security` | `/security` | `public/security.html` | `security-polish.*`, `consent-demo.*`, `view-motion.js` |
| `about` | `/about` | `public/about.html` | `secondary.css`, `secondary.js`, `view-motion.js` |
| `contact` | `/contact` | `public/contact.html` | `secondary.css`, `secondary.js` |
| `request-demo` | `/request-demo` | `public/request-demo.html` | `secondary.css`, `secondary.js`, `product-demo.*` |
| `not-found` | any unknown path | `public/404.html` | Inline styles plus `shell.css` |

## Mandatory assets

| Image name starts with | Where it appears | Source | Reference |
|---|---|---|---|
| `rails-diagram` | Home, "Three rails, one loop" | `public/assets/rails-demo.js`, `rails-demo.css` | `reference-1-rails-diagram.png` |
| `access-history-phone` | Home, patient ownership | `public/assets/patient-phone.js`, `patient-phone.css` | `reference-2-access-history-phone.png` |
| `patient-record-folder` | About, top of page | `public/about.html` (`.sec-folder-details`), `public/assets/secondary.css`, `secondary.js` | `reference-3-patient-record-folder.png` |

The three `reference-*.png` files are the images supplied with the brief, unedited.

## Product close-ups

| Image name starts with | Component | Source | States shown |
|---|---|---|---|
| `consent-` | Hero consent specimen | `consent-demo.js`, `consent-demo.css` | Pending; read refused; approved with a read receipt; revoked with the read refused |
| `workspace-1`, `workspace-2` | Clinician encounter | `product-demo.js`, `product-demo.css` | Open; signed and closed |
| `workspace-3`, `workspace-4` | Consents & Vault | same | Request pending; approved and read |
| `workspace-5` to `workspace-7` | Pharmacy inbox | same | Medication masked; accepted and blocked; on hold |
| `rails-` | Rails diagram | `rails-demo.js`, `rails-demo.css` | Ready; denied at the consent gate; granted with the read recorded |
| `access-history-` | Access history phone | `patient-phone.js`, `patient-phone.css` | All; Views; Changes; Emergency |
| `folder-` | Patient record folder | `about.html`, `secondary.css`, `secondary.js` | Closed; open |
| `audit-` | Audit sample | `security.html`, `security-polish.js`, `security-polish.css` | Ready; verified; edited entry detected |

All names, identifiers, dates and results in these demos are fictional.
