# WUMI HEALTH — MARKETING WEBSITE (wumihealth.com) & VISUAL ASSET AUDIT KIT

> Extracted read-only from `wumi-health-launchpad/public/` for UI/UX, brand storytelling, conversion, and ImageGen/VideoGen review.
> **Live URL:** `https://wumihealth.com` · **App URL:** `https://app.wumihealth.com` · **Themes:** Dark (`Lagoon Ink`) & Light (`Clinic Paper`) with cross-subdomain handoff.

## 1. AVAILABLE 2× RETINA SCREENSHOTS YOU CAN ALSO UPLOAD TO THE BROWSER
From `/Users/mac/Founder-OS/WUMI/product-screenshots/` (attach 4–8 of these directly as images in ChatGPT/Claude/Gemini alongside this kit for pixel-level visual critique!):
- `01-login-dark-aurora.png`
- `02-login-light-aurora.png`
- `03-mfa-demo-totp.png`
- `04-dashboard-dark-lagoon.png`
- `05-dashboard-light-paper.png`
- `06-dashboard-sky-clinical.png`
- `07-dashboard-navy-gold.png`
- `08-patient-insights.png`
- `09-patient-health-card.png`
- `10-patient-chart-timeline.png`
- `11-rails-settlement-batches.png`
- `12-patient-consents-vault.png`
- `13-lab-critical-inbox.png`
- `14-pharmacy-safety-inbox.png`
- `15-deck-v5-slide8.png`
- `16-reception-qr-scanner.png`
- `17-rx-allergy-cross-reactivity.png`
- `18-worklist-specialist-referrals.png`
- `19-chronic-care-plans.png`
- `20-patient-care-messages.png`
- `21-immunization-passport.png`
- `22-medical-certificates-qr.png`
- `23-public-certificate-verify.png`

## PAGE: /home (89.3 KB)
- **Title:** Wumi Health — The patient decides who sees what
- **Meta:** Wumi is a clinic operating system built on a patient-held, CNIC-anchored record. Every read is a consent event. Denial always wins.
- **Headings (H1-H3):**
  - The patient decides who sees what. Denial always wins.
  - Access scopes
  - Audit ledger
  - The record was never yours.
  - Paper dies in folders.
  - Consent is a checkbox.
  - Denial doesn't exist.
  - Three rails, one loop.
  - No grant, no read.
  - The record assembles.
  - Consent gate
  - For your clinic. For your patients.
  - Real software, not promises.
  - The visit, on one surface.
  - Every read leaves a mark.
  - One card. Whole history.
  - A medical record should belong to the person it describes the person it describes
  - Patient-held
  - Consent-governed
  - Rails, not features
- **Interactive CTAs/Links:** Product | Security | About | Contact | Clinic sign-in | Request access | Clinic sign-in ↗ | See what's live | Deny all | Encounter | Chain | Card | Orders | Notes | History | Verify chain | What do we need to run Wumi? | Who owns the record? | What happens when a patient denies a scope? | What about the files we already have? | How do labs and pharmacy connect? | What does it cost? | hello@ wumihealth.com

## PAGE: /security (41.7 KB)
- **Title:** Security — Wumi Health
- **Meta:** Consent is enforced in the database, not an app setting. Names, roles and read-paths are database rules.
- **Headings (H1-H3):**
  - Consent is enforced in the database, not an app setting .
  - The patient grants access
  - Denial always wins
  - Every read is audited
  - Try refusing .
  - Access scopes
  - Chain
  - A read request arrives.
  - The gate checks the grant.
  - Deny ink writes the line.
  - Ask us anything.
- **Interactive CTAs/Links:** Skip to content | Product | Security | About | Contact | Request access | Verify chain | Deny all | Ask us anything

## PAGE: /about (23.2 KB)
- **Title:** About — Wumi Health
- **Meta:** An engineer and a physician, building the record that follows the patient.
- **Headings (H1-H3):**
  - An engineer and a physician, building the record that follows the patient.
  - Records travel in shopping bags.
  - Every visit starts from zero.
  - Lab results never reach the record.
  - Muhammed Musa
  - Ayaz Ahmed Awan, MD
  - Pakistan first. MENA next.
- **Interactive CTAs/Links:** Product | Security | About | Contact | Request access | See the security posture | the founders read it Or write to us

## PAGE: /request-demo (28.8 KB)
- **Title:** Request a demo — Wumi Health
- **Meta:** 20 minutes. Your clinic's day, walked through Wumi.
- **Headings (H1-H3):**
  - 20 minutes. Your clinic's day, walked through Wumi.
- **Interactive CTAs/Links:** Skip to content | Product | Security | About | Contact | Request access | Encounter | Timeline | Lab inbox | Request a demo

## PAGE: /contact (22.2 KB)
- **Title:** Contact — Wumi Health
- **Meta:** Tell us what you run. We'll show you what Wumi changes on day one.
- **Headings (H1-H3):**
  - Tell us what you run.
- **Interactive CTAs/Links:** Skip to content | Product | Security | About | Contact | Request access | Send request | replies from hello@wumihealth.com

## 2. WEBSITE CSS TOKENS & THEME SYSTEM (excerpt from home.html)
```css

/* ============================================================
   WUMI HEALTH — THE LIVING LEDGER
   Token contract (verbatim from master prompt §4)
   ============================================================ */
:root {
  /* Guilloche — slanted security threads, theme-tinted */
  --guilloche: repeating-linear-gradient(135deg, transparent 0 6px, rgba(255,255,255,.075) 6px 7px);
  /* Ink scale */
  --s0:#0b0d0e; --s1:#121517; --s2:#181c1f; --s3:#1f2429; --s4:#292f35;
  --line:        rgba(255,255,255,.10);
  --line-strong: rgba(255,255,255,.16);
  --line-soft:   rgba(255,255,255,.07);
  --fg:#f4f8f5; --fg-2:#d2e0d9; --muted:#93a8a0; --meta:#84988f;

  /* Instruments */
  --acid:#c7ff2e; --acid-on:#0a0c05; --acid-hover:#d6ff5c; --acid-active:#a8e01f;
  --acid-soft: rgba(199,255,46,.12);
  --tide:#00cec9; --tide-soft: rgba(0,206,201,.12);
  --deny:#e5484d; --deny-ink:#ff6b70; --deny-soft: rgba(229,72,77,.12);

  /* Scrims — theme-aware overlay washes */
  --scrim-nav: rgba(11,13,14,.72);
  --scrim-menu: rgba(11,13,14,.9);
  --scrim-lb: rgba(11,13,14,.95);
  --scrim-pal: rgba(11,13,14,.6);

  /* Type */
  --font-display:"Geist","Inter",system-ui,sans-serif;
  --font-ui:"Geist","Inter","SF Pro Display",system-ui,sans-serif;
  --font-mono:"Geist Mono",ui-monospace,"SF Mono",Menlo,monospace;

  /* Space + shape */
  --container:1200px; --gutter:24px;
  --section-y:120px;
  --r-sm:6px; --r-md:8px; --r-lg:12px; --r-xl:14px; --r-btn:10px; --r-pill:9999px;

  /* Motion */
  --ease-out-expo:cubic-bezier(0.22,1,0.36,1);
  --ease-standard:cubic-bezier(0.2,0,0,1);
  --t-press:120ms; --t-ui:180ms; --t-reveal:320ms; --t-scene:600ms; --t-section:700ms;
}

/* ============================================================
   LIGHT THEME — ink on paper. Acid stays a fill (with dark text);
   state colors darken for contrast; QR tiles stay hard black-on-white.
   ============================================================ */
:root[data-theme="light"] {
  color-scheme: light;
  --guilloche: repeating-linear-gradient(135deg, transparent 0 6px, rgba(13,20,16,.07) 6px 7px);
  --s0:#f1f4ef; --s1:#ffffff; --s2:#e7eee7; --s3:#d9e2d8; --s4:#c9d4c8;
  --line:rgba(13,20,16,.12); --line-strong:rgba(13,20,16,.22); --line-soft:rgba(13,20,16,.08);
  --fg:#0d120f; --fg-2:#222b25; --muted:#3f4a42; --meta:#4e5a51;
  --acid-soft:rgba(96,138,0,.20);
  --tide:#006b66; --tide-soft:rgba(0,107,102,.12);
  --deny:#b8121a; --deny-ink:#b8121a; --deny-soft:rgba(184,18,26,.08);
  --scrim-nav:rgba(241,244,239,.8); --scrim-menu:rgba(241,244,239,.92);
  --scrim-lb:rgba(241,244,239,.95); --scrim-pal:rgba(241,244,239,.6);
}

* { box-sizing: border-box; }
html { scroll-behavior: auto; }
html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }

body {
  margin: 0;
  background: var(--s0);
  color: var(--fg);
  font-family: var(--font-ui);
  font-size: 15px;
  line-height: 1.62;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
  transition: background-color 220ms var(--ease-standard), color 220ms var(--ease-standard);
}
/* CSS atmosphere fallback (active when WebGL unavailable / reduced motion) */
body.no-webgl {
  background: radial-gradient(120% 90% at 50% 10%, #102224 0%, #0b0d0e 60%);
}
[data-theme="light"] body.no-webgl {
  background: radial-gradient(120% 90% at 50% 10%, #d9e9dd 0%, #f1f4ef 60%);
}

::selection { background: var(--acid-soft); color: var(--fg); }
:focus-visible { outline: none; box-shadow: 0 0 0 2px var(--s0), 0 0 0 4px var(--tide); border-radius: var(--r-sm); }

img, svg, canvas { display: block; max-width: 100%; }
button { font-family: inherit; }
a { color: inherit; }

/* Type scale */
.d1 { font-family: var(--font-display); font-weight: 550; font-size: clamp(40px,7.4vw,80px); line-height: 1.02; letter-spacing: -0.031em; margin: 0; }
.d2 { font-family: var(--font-display); font-weight: 550; font-size: clamp(28px,4.6vw,52px); line-height: 1.01; letter-spacing: -0.027em; margin: 0; }
.d3 { font-family: var(--font-display); font-weight: 500; font-size: clamp(22px,2.6vw,30px); line-height: 1.08; letter-spacing: -0.022em; margin: 0; }
.lead { font-family: var(--font-ui); font-size: clamp(16px,1.35vw,18px); line-height: 1.62; color: var(--fg-2); max-width: 62ch; margin: 0; }
.body-copy { font-size: 15px; line-height: 1.62; color: var(--muted); max-width: 52ch; margin: 0; }
.mono { font-family: var(--font-mono); font-size: 12px; letter-spacing: .04em; }
.mono-label { font-family: var(--font-mono
```
