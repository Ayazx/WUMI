# Text-effect inventory: Wumi Preview Offline and the hybrid

This is the audit behind the hybrid's motion layer. Part 1 lists every text effect, typography-in-motion treatment and scroll animation in Wumi Preview Offline, as coded and as it behaves in a browser. Part 2 shows where each one lives in the hybrid and what was repaired. Part 3 lists what was left behind and why.

Line references are to the untouched Offline source (`index.html`, `assets/wumi.js`, `security.html` and so on). Behaviour was observed in headless Chromium with the Offline site's CDN scripts answered from identical local copies. Nothing here was checked in Safari, Firefox or on a physical phone.

Recordings named in the last column are in `text-effects/`, each as `-desktop.mp4` (1440 × 900 per pane) and `-phone.mp4` (390 × 844 per pane), Offline on the left and the hybrid on the right.

## Part 1. What Offline does

No Offline text effect depends on GSAP, ScrollTrigger or SplitText. All of them are CSS transitions switched by a class. GSAP only drives Lenis smooth scrolling and one background canvas.

Shared values: easing `cubic-bezier(0.22, 1, 0.36, 1)` ("expo out"), reveal classes `rv-line`, `rv-w`, `wipe`, `rise` (`index.html:127-141`), revealed by adding `in` to the element or an ancestor. Nothing removes `in`, so every reveal plays once per page load.

| # | Effect | Route and element | Source | Trigger | Animated unit | Timing, easing, stagger | Clipping | Replay and resting state | Phone | Reduced motion |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hero headline word rise | Home, `#heroH1` "The patient decides who sees what. / Every look leaves a receipt." | `index.html:903-906`, `wumi.js:268-283` | Page entry (`setTimeout(heroEnter, 0)`) | Word, inside two authored line masks | Each word `translateY(105%)` and `blur(4px)` to rest, 0.6 s expo out, 35 ms per word across both lines. Lead and action row follow at 180 ms and 250 ms (0.32 s, 2 px rise) | `overflow: hidden` on line and word, no padding. 12.5 px of room for 12 px of descender at 76 px | Once. Rest: two plain sentences | Same code at 36 px. Each authored line wraps to two and moves as one block | Static and complete |
| 2 | Page headline word rise | Security, About, Contact, Request demo: `h1.te` | `security.html:98-100`, `438-442`, `469-482` (same pattern inline on each page) | Page entry through an IntersectionObserver | Word | `translateY(110%)`, `blur(4px)`, opacity 0 to rest. 0.55 s expo out with a 0.45 s fade, 45 ms per word. Following blocks stagger 90 ms, capped at 360 ms | `overflow: hidden`, no padding. 11.4 px of room for up to 12 px of ink at 72 px | Once. Rest: the plain sentence | Same | Words still appear one at a time over about 0.5 s (no reduced rule for `.te`) |
| 3 | Section title mask rise | Home: eight `h2[data-masklines]` ("The record was never yours.", "What clinics ask.", "Run one clinic on Wumi." and five more). Security: three. About: one | `wumi.js:386-432`, `index.html:127-128` | Viewport entry. The observer asks for 12% inset, but the scroll handler fires first at 24 px inside the viewport | The whole heading as one block (the code comment promises lines) | `translateY(105%)` to rest, 0.6 s expo out, no stagger between authored lines | No padding. 0 to 0.5 px of descender cut at 52 px | Once | A heading that wraps to three lines moves as one block | Static |
| 4 | Block rise | Home leads, audit cards, tenets, FAQ items, spec rows. Sub-pages: `[data-rise]` on leads, rows, cards, forms | `index.html:132`, `wumi.js:396-399` | Viewport entry, as above | Block | Opacity 0 to 1 and 2 px rise, 0.32 s expo out, 90 ms batch stagger | None | Once | Same | Static |
| 5 | Row wipe | Home `#problem`, three `.prow.wipe-row` rows | `index.html:131`, `931-938`, `wumi.js:397` | Viewport entry | Row | `clip-path: inset(0 100% 0 0)` to `inset(0)`, 0.6 s expo out | The clip is the effect | Once | Same | Static |
| 6 | Verb marquee | Home `#marquee`, twelve ledger verbs in mono capitals | `index.html:349-354`, `922-924`, `wumi.js:493-548` | Runs from load. Pauses off screen and in a hidden tab | The strip | 0.55 px per frame leftwards, up to +2.4 px per frame from scroll velocity (decay × 0.9), drag and fling clamped to ± 8 px per frame | Band `overflow: hidden` | Loops. Rest under reduced motion: static strip | Same. Vertical page scroll passes through | Static |
| 7 | Rolling phrase | Home `#thesisH2`: "A medical record should belong to" + "the person it describes" / "the patient" / "no clinic" / "no database" | `index.html:635-637`, `1202-1205`, `wumi.js:808-845` | `setInterval`, 2.6 s, from page load, on or off screen | Phrase | Old phrase out: up 110%, `rotateX(40deg)`, blur, fade, 0.55 s. New phrase in from below, 0.55 s expo out, 0.08 s delay. Container width tweens 0.5 s | `overflow: hidden`, no padding. 4.3 px of room for 5 px of ink at 28 px | Loops forever. Rest under reduced motion: the first phrase | Wraps at the first tick at 390 px | Static |
| 8 | Outlined "404" | 404 page, `.big404` | `404.html:52`, `106` | Page entry | The numeral as one line mask | 0.6 s expo out | Line mask | Once | Same | Static |
| 9 | Vitals count-up | Home Clinician tab, four `[data-count]` numerals | `wumi.js:683-709` | Product window 25% in view | Number | 0 to value in 0.9 s, expo out | None | Once | Same | Final values |
| 10 | Hover type states | Nav and footer underline draw (home only), `.gub` link, problem-row "01" to "ERR" swap with a "fail mode" line | `index.html:173-191`, `362-371`, `713-715`, `788-792` | Hover (and focus on `.gub`) | Link or row | 0.18 s to 0.5 s expo out | n/a | Reversible | No hover. The fail-mode line is hidden below 768 px | Instant |

### What Offline's own code gets wrong

These were found by running the pages, and each one shaped the port.

1. **The home hero word rise never plays.** The word spans are created and given their end state in the same task, and a "reveal what is on screen" pass has already marked both lines as revealed. Zero transitions start on the words; the headline is simply there. The identical idea works on the four secondary pages.
2. **The rolling phrase changes the page height.** The heading goes 158, 210, 263 px tall and back every 2.6 s at 1440 px because each new phrase is measured inside the old phrase's width and wraps. At 390 px it wraps on the first tick. The outgoing phrase never animates, and the incoming phrase animates only while the pointer is moving.
3. **A blocked CDN leaves the home headline, lead and buttons invisible.** The script removes the no-JavaScript fallback and then stops at the first GSAP call.
4. **Masks have no room for descenders.** With display line-heights of 1.01 to 1.04, up to 0.7 px of "g", "y" and "," is cut during and after the rise.
5. **Reduced motion is incomplete on secondary pages.** The headline words still stagger in.
6. **Screen readers get the mechanics.** Marquee verbs are read twice, the rolling phrase changes with no stable name, and hover-only "ERR / fail mode" text is always exposed.
7. **The page paints, hides, then reveals.** Scripts load after first paint, so unrevealed blocks visibly blink out before animating in.

## Part 2. Where each effect lives in the hybrid

One module carries all of it on every page: `site/public/assets/type-motion.js` and `type-motion.css` (classes keep their Offline names so the two can be read side by side), switched on by `site/public/assets/theme.js` before first paint. Scrolling stays native.

| # | Offline effect | Hybrid element | What is the same | What was repaired or changed | Recording |
|---|---|---|---|---|---|
| 1 | Hero headline word rise | Home `h1` inside `[data-entry="hero"]`: "The patient decides who sees what." | 35 ms per word, 0.6 s expo out, `blur(4px)` to 0, no fade. Lead at 180 ms and action row at 250 ms, 0.32 s, 2 px | It now plays: the hidden state is painted for two frames before the reveal starts, and the headline is excluded from the generic on-screen pass. Words travel 125% so they clear the padded mask | `02-page-entry-headline-home` |
| 2 | Page headline word rise | `h1` inside `[data-entry]` on Security, About, Contact, Request demo and 404 | 45 ms per word, 0.55 s expo out with a 0.45 s fade. Followers in 90 ms steps | Reduced motion now shows the finished headline at once. Inline markup and authored line breaks survive the split | `01-page-entry-headline-security` |
| 3 | Section title mask rise | Every `h2[data-masklines]` on Home, Security, About and Request demo, and the closing title "Run one clinic on Wumi." | 0.6 s expo out, same observer inset and threshold, plays once | Each authored line gets its own mask, as Offline's comment intended; the second line follows 90 ms later (Offline's batch stagger). Mask padding protects ascenders and descenders | `03-section-title-line-mask`, `07-closing-title` |
| 4 | Block rise | `[data-rise]` leads, cards, FAQ rows and forms on every page | Opacity and 2 px, 0.32 s expo out, 90 ms batch stagger capped at 360 ms | Anything on screen is revealed 120 ms after scrolling pauses, so a block reached by a jump, a deep link or keyboard focus is never left hidden | Visible in every clip |
| 5 | Row wipe | Security, the four rule rows under "How Wumi handles access." (`[data-wipe]`) | `clip-path` left to right, 0.6 s expo out, once | The home "problem" section is not in the hybrid, so the wipe moved to the closest equivalent: a short list of plain statements. The clip is removed after the reveal so focus rings are not cropped | `06-row-wipe` |
| 6 | Verb marquee | Home, under the hero (`[data-marquee]`) | Same speed, scroll boost, drag and fling constants, pause off screen and in a hidden tab | Verbs are the product's own actions in sentence case (Request, Approve, Decline, Revoke, View, Order, Prescribe, Sign, Accept, Hold, Scan, Review). The list is a real `<ul>` present without JavaScript; copies are `aria-hidden`; the animation frame loop stops when the band is off screen instead of idling | `05-verb-marquee` |
| 7 | Rolling phrase | Home `#thesis-title`, second line | Same four phrases, 2.6 s interval, same out and in transforms, timings and easing | A hidden sizer holds the longest phrase, so the heading keeps one height. Both directions animate without pointer movement. It runs only while 60% on screen, pauses while the Access history phone beside it is hovered or focused, and the heading carries one fixed accessible name | `04-rolling-phrase` |
| 8 | Outlined "404" | 404 page `h1` "Page not found." | Enters with the page headline word rise (row 2) | The outlined numeral was decoration with no heading; the hybrid 404 has a real `h1` and one action | Not recorded |

### Behaviour that holds for every effect

Checked by `qa/hybrid-checks.cjs` (44 checks) on the production build.

- **First paint.** `theme.js` runs in the `<head>` and sets `data-tm` only when JavaScript is running and motion is welcome. Start states apply only under that attribute, so the page never paints text, hides it and reveals it again.
- **Failure.** If `type-motion.js` does not arrive, `theme.js` removes the attribute after 2.5 s and all text shows. With JavaScript off the attribute is never set.
- **Reduced motion.** The attribute is never set. Every headline, row, phrase and the marquee are complete and still. The rolling phrase shows "the person it describes."
- **Fast scroll, deep links, Back.** Jumping to the end of the page, loading `/#faq` or `/#closing`, and returning with Back all land on readable text. A debounced check reveals anything on screen that the observer missed; it also runs on `pageshow`, `hashchange`, resize and before printing.
- **Fonts and resize.** Masks are sized by the text itself, so they follow web-font swap and viewport changes. The marquee re-measures after fonts load.
- **Glyph room.** Masks are padded 0.12 em above and 0.2 em below. Measured against rendered ink, the tightest clearance is 11 px at 1440 px wide and 7.7 px at 390 px, first and last words included. After a reveal the mask is dropped entirely.
- **Reading order.** One semantic order. Split headings expose the whole phrase once through `aria-label`, with the word masks `aria-hidden`.
- **Phones.** Same module and timings. Line masks follow authored breaks; wrapped lines inside one mask rise together.
- **Replay.** Each reveal plays once per page load, as in Offline. The marquee and rolling phrase loop while visible.

## Part 3. Not carried over, and why

| Offline item | Decision | Reason |
|---|---|---|
| Lenis smooth scrolling and GSAP | Left out | The brief asks for native scrolling. No text effect needs either, and the refined build's frame budget was earned without them |
| Vitals count-up | Left out | Clinical values should not pass through wrong numbers on the way to the right one |
| Problem rows with the "ERR" hover swap | Left out | The section is not part of the hybrid; the hover text was unreachable by touch and keyboard. Its wipe moved to Security |
| Nav section dot, scroll spine, ghost-to-lime nav button | Left out | The shared header has one behaviour on every page. The one-primary-action rule is kept by the header itself |
| Magnetic buttons, pointer wash, glow-ring button, tenet border trail | Left out | Decoration on controls. The brief asks for restraint and steady targets |
| Command palette, toasts, boot splash and other unwired code | Left out | Not text effects; several were already dead code in Offline |
| Demo window "assemble" | Kept in spirit | The hero specimen arrives with a clip only, with no scale, so the consent buttons never move under the pointer |
