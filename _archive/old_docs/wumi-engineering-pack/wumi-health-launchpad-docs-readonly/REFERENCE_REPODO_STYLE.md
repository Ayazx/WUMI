# Reference — Repodo Style Foundations

**Source:** https://www.repodo.com/ — extracted style guide, kept here for
influence. Not a binding spec for Wumi Health. Adapted selectively; the
Terminal Mint identity (Founder-OS) remains canonical.

**Influence vs. canon:**
- Adopt: display font, focus + skip-link discipline, state-coverage rule, radius softening, button press state.
- Keep: dark canvas (mint-tinted, not pure black), mint brand ramp, Inter body, Founder-OS motion contract.

**Full extraction lives here for future reference when the site drifts.**

---

## Brand
Repodo — "The World's First AI." Minimal, utility-first, accessibility-prioritized.

## Style Foundations (extracted)
- Display/primary font: Satoshi Variable (Fontshare). Body: Inter.
- Type base 16.96px / weight 550.
- Color: text primary `#fafafa`, text secondary `#050505`, surface base `#000000`, surface muted `srgb(0.17,0.17,0.17,0.6)`.
- Spacing scale (px): 8.48, 15.26, 18.66, 30.53, 46.97, 50.88, 67.84, 81.41.
- Radius: `xs=19.5px` (generous).
- Shadow: `rgba(0,0,0,0.5) 0px 16.96px 33.92px 0px` (deep, soft).

## Accessibility
- WCAG 2.2 AA.
- Keyboard-first.
- Focus-visible rules required.
- Contrast constraints required.

## Rules adopted
- Every interactive component defines states: default, hover, focus-visible, active, disabled, loading, error.
- Semantic tokens, not raw hex, in component guidance.
- Long-content, overflow, and empty-state handling mandatory.
- Density reference: buttons 12, links 6, inputs 6, navigation 2.
- Quality gates: non-negotiables use "must"; recommendations use "should."

## Anti-patterns (carryover)
- No low-contrast text, no hidden focus indicators.
- No one-off spacing/typography exceptions.
- No ambiguous labels.
- No component guidance without explicit state rules.
