# WUMI MOTION — choreography script (creative director)

Motion register: calm precision instrument. Nothing performs; everything
settles. The reference is Linear/Aceternity restraint: a product UI that is
already interesting moves very little, and when it moves, it moves once.

**Engine split:**
- **GSAP ScrollTrigger** owns scroll-linked moments (staggered enters, the
  pinned story beats if added later, progress).
- **CSS** owns hover/focus/ambient (nudge, tumble, pulse, shine, marquee).
- **Lenis** owns scroll smoothing site-wide.
- **`prefers-reduced-motion`** collapses all of it to instant.

Easing everywhere: `cubic-bezier(0.22, 1, 0.36, 1)` (outExpo). Durations ≤900ms,
stagger ≤120ms, travel ≤40px. GSAP may animate `transform/opacity/filter` only.

---

## 1. Hero (statement)

- **Intent:** The sentence assembles itself — authority inherits from certainty.
- **Entrance:** `reveal-line` masks per line, 900ms, 120ms stagger, 80ms base delay. Trigger: page load (not scroll). Subhead + CTA + telemetry follow at fixed delays (1.0s / 1.2s / 1.4s equivalents via CSS delay).
- **Ambient:** tide glow follows pointer (rAF-throttled); hero content drifts up + fades on scroll-out (scroll-linked, max 620px).
- **Hover/focus:** magnetic CTA leans ≤9px; secondary link underline slides; hot-word skews −6° + glows.
- **Motion copy:** pulsing dot label stays `6 of 13 phases closed` — the system emits a live heartbeat.

## 2. Dashboard preview (overlap frame)

- **Intent:** The product arrives before the pitch — trust through artifact.
- **Entrance:** BlurFade (26px/14px blur/700ms) on scroll-in (threshold .15). Tab shell idle; first tab visible.
- **Ambient:** none (frame is at rest — pointer-glow only on hover).
- **Hover/focus:** Tilt ±2.5° on pointer, pointer-glow radial follows cursor (−mx/−my CSS vars), tab switch instant.
- **Motion copy:** sidebar/timeline tabs read as system state — `Consent enforced` (chrome chip), dash-pill labels (`Checked in`, `Results ready`).

## 3. How-it-works (rail)

- **Intent:** A process that runs itself — the rail draws while you read.
- **Entrance:** steps BlurFade staggered 110ms; rail hairline draws via `transform: scaleY(0→1)` origin-top 1200ms, triggered with the header.
- **Ambient:** none.
- **Hover/focus:** icon nudge 4px on row hover.
- **Motion copy:** step titles carry the verbs (`checks in`, `documents`, `publish`) — motion never narrates separately.

## 4. Value rows (editorial)

- **Intent:** Annual-report gravity — still, factual, unhurried.
- **Entrance:** rows BlurFade staggered 90ms.
- **Hover:** hairline row hover tint, meta line shifts to signal color (transition 150ms).
- **Never:** rows never animate numbers or icons inside rows.

## 5. Acid stats block

- **Intent:** The one loud moment — contrast earns it.
- **Entrance:** acid block clips in via BlurFade; NumberFlow counts on scroll-in (transform 900ms, single run).
- **Hover:** none. Stats must not beg.
- **Motion copy:** labels are declaratives ("Tables under row-level security"), suffix `measured against the repository` on the first cell.

## 6. Modules bento

- **Intent:** Breadth without sprawl.
- **Entrance:** cards BlurFade staggered 70ms. Featured (pharmacy) card carries card-shine.
- **Hover:** card lift −2px + hairline tightens (ridge highlight).
- **Motion copy:** status vocabulary is the motion: a `Live` dot holds, `In flight` dot pulses slow (2.4s) — status reads through motion alone.

## 7. Marquee

- **Intent:** Rhythm reset before the close; nothing new to learn.
- **Entrance:** none (loop runs on load). Pause on hover.
- **Motion copy:** the eight phrases per CONTENT.md — mono, uppercase, alternating muted/acid.
- **Reduced-motion:** scroll-stop; strip becomes a centered list.

## 8. Closing CTA

- **Intent:** One exit, unmistakable.
- **Entrance:** BlurFade + BlurText on the H2 (`accent word "talk"`), spotlight stays.
- **Hover:** Magnetic CTA ≤9px + btn-shine sweep (600ms).
- ----

## The signature moment — the consent entry (DO THIS FIRST)

The move that makes the site feel built by people who mean it:

In the dashboard preview's **Patient timeline** tab, the top event card is
"Consent granted — clinician access, full record". On first scroll into view
(GSAP ScrollTrigger, once), this card enters LAST: it scales from 0.96 → 1,
its shield icon draws (stroke-dashoffset 28→0, 500ms), and a hairline
emits leftward into the rail (200ms). Delay it 900ms after the frame enters.
Effect: the ledger **lands** — the watcher's eye reads "an event was just
written," which is the product's entire argument, communicated with zero words.

Reduced-motion: card is present, never animates.

## Never-moves list
- Hairline borders, elevation shadows, radii — static, always.
- Color tokens (no color anim except accent-word hover-color).
- Body copy, editorial rows, footer — at rest.
- Nav pill — transform for show/hide only.

## Motion budget

| Section | Simultaneous animated props | Max travel | Max duration | Budget flag |
|---|---|---|---|---|
| Hero | 4 per line (opacity/filter/x/y: 2) | 40px (parallax) | 900ms | OK — load-owned |
| Dashboard | 2 (opacity, transform on card) | 12px | 500ms | OK |
| Rail | 2/strow | 26px | 700ms | OK |
| Rows | 2/row | 26px | 700ms | OK |
| Acid | 1 (counter transform) | — | 900ms | OK |
| Bento | 3/card | 26px | 700ms | OK |
| Marquee | 1 (loop) | ∞ (loop) | infinite | Loop-exempt |
| Closing | 3 | 26px | 700ms | OK |

Global rule: if a section exceeds its budget, kill ambient first, enter second.