# DIRECTOR-NOTES: "One Thread", Phase 1 (16:9 master)

Baseline used: `WUMI-V1.01-main.zip` and `WUMI-Platform-main.zip` (both dated 3 Dec 2026, 218 migrations, highest `20261202000221`), `product-screenshots/`, `02-engineering-constitution/07`. The package files are the 16:9-only versions in `pitch-videos/`.

## 1. Decisions taken (package section 11 was unanswered, so the recommended defaults apply)

| # | Decision | What I did | Why |
|---|---|---|---|
| D1 | Narrator | Female scratch narrator for the master; a male alternate scratch file is in `audio/`. | Package recommendation. |
| D2 | Voice | SCRATCH text-to-speech (Kokoro v1.0, runs locally, Apache-2.0). Final must be a human Pakistani-English voice artist. | No voice artist session exists yet. Nothing was sent to an outside speech service. |
| D3 | Pilot mention | Left out everywhere. | Needs the hospital's written OK and legal review. |
| D4 | Urdu | Urdu voiceover SCRIPT delivered (`master_16x9_urdu_vo_script.md`), for a native copywriter to polish. Supers stay English (Urdu UI is not shipped). | Package recommendation. |
| D5 | Live action | None exists, so this cut is motion graphics plus real product UI. The live-action plan is in `SHOOT-PACK.md`. No AI-generated people appear in the film. | Coordinator instruction; keeps privacy simple. |
| D6 | Build tool | Remotion 4.0.549 (React, renders through ffmpeg), using the preinstalled headless Chromium. | Master prompt preference: frame-accurate and reusable for the five stakeholder films and later aspect ratios. |
| D7 | Music and SFX | Original score and sound effects synthesised in code for this film (no samples, no third-party recordings). | Nothing to license; owned outright. A human composer/mixer should replace or finish it. |
| D8 | Only 16:9 | 1920x1080 at 30 fps is the only render. Key action stays inside the centre 1080x1080. | Goal line. |
| D9 | Handwriting on the paper forms | Set in Geist, like every other word in the film. An earlier cut used a handwriting face (Caveat) on the props; the compliance audit read the type rule literally (Geist and Geist Mono only), so it was removed. | If you would rather have real handwriting on the forms, that is a written exception for you to grant; it is a one-line change. |
| D10 | Icons | `lucide-react`, the icon set the product itself uses (ISC licence). | Same look as the product. |

## 2. Motion-graphic treatment (replaces the live-action shots until a shoot happens)

The idea survives without actors by telling Rafiq's day through objects. In "Today" he is a token number and a handwriting sample repeated on form after form. In the Wumi world his name is already on every screen. The last shot mirrors the first: the token board that said a number now gives way to a greeting by name.

Picture timeline (seconds). From 0:32 every cut sits on a 90 BPM beat (0.667 s) so picture and score lock.

| Shot | In | Out | Picture (motion graphics) |
|---|---|---|---|
| S01 | 0.00 | 4.00 | Fade from black. Cool, desaturated. A wall token board (red LED, mono type) reads NOW SERVING A 12. Below it a paper queue ticket, TOKEN A 47, sits on a worn document folder stuffed with papers and nudges on every "tap". Slow 3% push. |
| S02 | 4.00 | 8.00 | Same tableau, closer. At 6.0 it dims and the super lands: **It's how it felt.** |
| S03 | 8.00 | 10.00 | A blank paper registration form slides in: Name, Age, Known conditions, Allergies, Current medicines. Empty. |
| S04 | 10.00 | 12.50 | The form fills in by hand (Rafiq Ahmed, 62, Diabetes, Penicillin, Metformin). A second and third form (Lab, Pharmacy) land on top and fill with the same answers. "The same story, told again." |
| S05 | 12.50 | 15.00 | A clear plastic bag tips out crumpled lab slips, one with a coffee ring, old dates. Top-down. This framing is the match-cut source for S12. |
| S06 | 15.00 | 18.00 | A handwritten prescription slip under a hard pool of lamp light; the writing is an illegible scribble; the slip turns sideways as if someone is trying to read it. |
| S07 | 18.00 | 20.00 | Everything slides away. Only the small ticket A 47 remains low in frame, lots of negative space. Super: **Every visit. From zero.** Sound cuts to one held tone. |
| S08 | 20.00 | 25.33 | Lagoon Ink canvas. The ticket becomes a point of teal light at centre (the patient). Five provider nodes light up around it on the words: Hospital, Clinic, Lab, Pharmacy, and Dental. Small labels. Very slow pull-out. |
| S09 | 22.15 | 27.50 | The thread draws from the patient point through every provider in one continuous stroke (5 segments of 650 ms), completing at 25.40 exactly on "The patient." Super: **The patient.** |
| S10 | 27.50 | 32.00 | The thread gathers and curves into the protective arc of the official W mark. The arc is revealed from the official SVG path by an animated mask; the rest of the mark fades in from the same file at 28.0. Three short lines follow the VO: One record. Held by them. Shared by choice. |
| S11 | 32.00 | 36.00 | Clinic Paper, warm. Phone: the patient booking form advances on three taps, then a push-in to the real banner "Your appointment has been booked and confirmed." Chip: Appointment booked. Place label: Home. |
| S12 | 36.00 | 41.33 | Match cut: the phone with the health card QR sits exactly where the plastic bag was, then straightens; a scan line sweeps the QR. Front desk screen: the lookup result row (app ID, name, sex, birth year), then staff press Arrive and the queue row reads "In waiting room". The scan does not check him in, so the film never says it does. Place label: Reception. |
| S13 | 41.33 | 48.00 | Doctor's screen: opens on the patient header (name, app ID), not the whole workstation, which nobody could read. Then three push-ins with callouts: Allergies (red, with alert icon), Current medications, Clinical timeline. Place label: Consulting room. |
| S14 | 48.00 | 54.00 | Lab screen: the clinical reason for the test, then "CRITICAL RESULT ESCALATION" and the potassium row flagged "CRITICAL · HH" (synthetic value; reference ranges kept out of frame). A pulse travels along the journey rail from Lab back to Doctor, and the doctor's notification "A critical lab result is ready" with Acknowledge surfaces. Caption: **Not acknowledged? Escalates to facility doctors, then managers.** Place label: Lab, then Consulting room. |
| S15 | 54.00 | 61.33 | Pharmacy screen: the inbox down to the Amoxicillin row, push-in on that row, then the hard-stop panel in two clean halves: "CLINICAL HARD-STOP · DISPENSE BLOCKED", "Penicillin + Amoxicillin" and the mechanism; then "CONTRAINDICATED · ALLERGY", the recommended action, "Use Hold or Decline below to notify the ordering clinician" and the pharmacist's own Hold and Decline buttons. The "NON-OVERRIDABLE" badge is never in frame. Chip: Blocked — contact prescriber. Place label: Pharmacy. |
| S16 | 61.33 | 67.33 | Phone cards: Family & Dependents, Rafiq invites his daughter Sana as caregiver, the banner "Caregiver invited", and the real Revoke button is ringed. (The planned "refill card" was dropped: caregivers viewing medicines is not supported in the code.) Place label: Home. |
| S17 | 67.33 | 70.00 | Three panels on three half-beats (67.33, 67.67, 68.00): the same QR card at a hospital, a clinic and a dental clinic FRONT desk (lab and pharmacy roles cannot scan); a scan line sweeps each, "Matching records" lands; the thread links all three. Super: **One card. Every front desk on Wumi.** |
| S18 | 70.00 | 75.33 | "Active consents": the one grant he has given (Wumi Demo Clinic, scope, expiry) with Revoke ringed; then "Who Viewed My Record": access receipts with actor, role, facility, action and basis; rows stagger in 40 ms apart. |
| S19 | 75.33 | 80.67 | Three page titles from his portal, large enough to read: Medical Timeline, Lab Reports, Invoices & Receipts; the thread underlines all three. Super: **His record. His to see.** ("Healthcare, in the open" was dropped: the Strategist found it reads as exposure.) |
| S20 | 80.67 | 85.33 | Mirror of S01, graded warm. Where the token board said NOW SERVING A 12, a greeting now reads: Salam, Rafiq sahib. Where the stuffed folder sat, only his phone with the health card. |
| S21 | 85.33 | 92.00 | The thread sweeps across frame; the official full logo is revealed behind it with a clip-path wipe (never redrawn). Tagline, wumihealth.com and the legal line are all on by 87.0 and hold to the end. |

Persistent devices in the Wumi world (0:32 to 1:21):
- **Journey rail:** a thin thread low in frame with nodes Home, Reception, Doctor, Lab, Pharmacy, Family. The current node is lit; the thread draws forward on each scene change. It keeps "the patient connects every provider" on screen through the feature section.
- **W mark bug:** the official mark, small, top right.
- **Place label:** icon plus word, top left.
- **Status chips:** always colour plus icon plus label, wording copied from the real UI.

## 3. Motion and type rules applied
- One easing: `cubic-bezier(0.22, 1, 0.36, 1)`. Micro 140 to 200 ms, surfaces 240 to 380 ms, data 450 to 650 ms. Only transform, opacity, clip-path and stroke-dashoffset are animated. No bounce. After the compliance audit the slow linear camera drifts became a 630 ms eased settle at the start of each hold, and four durations that sat outside the ranges were brought inside them.
- Geist for words (including place labels, rail labels and the words on props), Geist Mono for IDs, tokens, times and codes; tabular numbers.
- Colours come from `globals.css` tokens (Lagoon Ink and Clinic Paper) plus the two brand anchors. The cool "Today" grade is a static filter over those same tokens, not new hexes.
- Supers stay on screen at least 0.3 s per word and never under 1.5 s. Legal line holds at least 4.5 s.

## 4. What is scratch in this cut (replace before anything public)
- **Voice:** text-to-speech (Kokoro v1.0, voice `af_heart`; male alternate `am_michael` in `audio/vo_en_male_alt.wav` with its own mix). "Wumi" was fed to the engine as "Woomee" so it says the name correctly. A human Pakistani-English voice artist must record the final.
- **Urdu:** the script is written but has not had a native review. The Urdu audio file (`audio/vo_ur.wav`) is a robotic timing guide only; eight lines run long in Urdu and need trimming by the copywriter.
- **Score and sound effects:** synthesised in code. No crowd, no street, no real instruments, no spoken "Salam, Rafiq sahib". See `SOUND-NOTES.md`.
- **Picture for S01 to S10 and S20:** motion graphics standing in for the live-action shots in `SHOOT-PACK.md`.
- **Nobody has listened to or watched this film.** I cannot hear audio or watch video. I checked loudness and peak numbers, word timings, captions against the script, the contact sheet and still frames.

## 5. Licences
| Item | Licence | Note |
|---|---|---|
| Remotion 4.0.549 (render tool) | Remotion licence | Free for individuals, non-profits and for-profit companies of up to 3 people. A larger company needs a paid company licence before using this render commercially. **Human to confirm which applies.** |
| Kokoro v1.0 voice model, `kokoro-onnx` | Apache-2.0 | Scratch voice only. Ran locally; no text left the machine. |
| espeak-ng | GPL-3.0 (tool) | Used only for the Urdu timing guide, which is not in the film. |
| Geist, Geist Mono | SIL OFL 1.1 | Product fonts. |
| Caveat | SIL OFL 1.1 | No longer used in the film (see D9); its font file was removed from the film. The package is still installed. |
| lucide-react icons | ISC | The product's own icon set. One tooth outline was drawn by hand because lucide has none. |
| Music, sound effects | Original, generated for this film | Nothing to license. |
| Logos | Wumi's own files, copied unchanged | `assets/brand/`. |
| ffmpeg 6.1.1 | LGPL/GPL tool | Encoding only. |

## 6. How the product screens were captured
- A local copy of the product (3 Dec 2026 baseline) ran in this workspace with **synthetic data only**. Production was never touched, read or logged in to.
- Story people (all invented): Rafiq Ahmed (62), his daughter Sana Ahmed, Dr Mehreen Anwar, lab technician Adeel Rehmani, "Wumi Demo Clinic", "Wumi Demo Diagnostic Lab". Seed script: `assets/ui/story-seed.sql`. Log: `assets/ui/CAPTURE-LOG.md`.
- Captures are only cropped, scaled, panned or revealed. Nothing inside a capture is redrawn. Chips and callouts the film adds use wording copied from the UI.
- Two things were staged and are logged: the camera view inside the scan dialog is simulated, and the critical flag was set through the same server function the mobile app uses (the web lab screen has no control for it), then released in the web UI.
- The invented names were not screened against real people on the web. **Human to do a quick name check before publishing.**

## 7. Changes made after my own frame inspection (details in `QA-REPORT.md`)
1. Pharmacy shot re-framed: the old pan cut words mid-letter at both edges; it now shows two clean halves cut on the column gap, and adds the real "Use Hold or Decline" line. The "NON-OVERRIDABLE" badge is out of frame so the picture does not suggest a permanent automatic block.
2. Status chips enlarged from 20 px to 24 px type.
3. "Current medications" callout and the third front-desk panel now stay up longer than 1.5 s (two sync points moved by a third of a second; sound effects and mix rebuilt to match).
4. Place label now changes from Lab to Consulting room when the doctor's notification appears.
5. Critical-result card split in two so its subtitle is no longer cut mid-word.
6. The red "Revoke" chip was removed (it read like a status); the real Revoke button is ringed instead.
7. End-card legal line enlarged from 23 px to 27 px (done at the storyboard gate).

### Round 2: after the compliance audit and the stakeholder panel
8. Consent shot replaced. The old frame ringed the page sentence "Only explicitly consented facilities or providers can read your history", which the product itself contradicts (treatment access and break-glass exist). The shot now shows "Active consents": one grant, its scope and expiry, and Revoke.
9. Pharmacy opening cropped above the hard-stop panel so "NON-OVERRIDABLE" is never in frame; a push-in on the prescription row replaces the unreadable full screen; the Hold and Decline buttons are shown large.
10. Lab shot opens on the clinical reason and the potassium row only; a traced caption says where an unacknowledged alert goes next.
11. Doctor shot opens on the patient header, not the whole workstation (which also had a sparkle icon that could be read as AI).
12. Front desk lookup, access receipts and the three record cards re-cropped: no cut sentences, no UTC timestamps, no "FHIR", "analyte" or "break-glass" wording in readable type, and no "2 critical flags" banner that disagreed with the lab screen.
13. Booked-appointment card: the row that prints the UTC time is now hidden until the crop has closed.
14. End card: "Ask for a demo at" was added in front of wumihealth.com. Withdrawn in round 3 (see 17).
15. Type and motion brought to the letter of the rules: labels in Geist, "HH" in Geist Mono, forms in Geist, eased settles, durations inside the ranges; the "Allergies" callout now has colour and icon.
16. Two caption cues lengthened to 1.5 s. Claims ledger grew from 58 to 67 rows.

### Round 3: after the second compliance audit
17. End card shows the address alone again. Compliance failed "Ask for a demo at": nothing in the product shows that the site takes demo requests. A human can confirm that and put the line back (open question 3).
18. Tabular figures are now set for the whole film. The age "62" on the paper forms had been in proportional figures.
19. The closing phone shot now uses the logged capture that has no CNIC row at all. The earlier file had a part-masked CNIC row hidden just above the screen edge. It was never in frame.
20. The escalation caption at 0:51 moved above the cards, clear of where players draw captions.
21. The claims ledger now quotes every readable product sentence word for word, including the hard-stop panel's mechanism and recommended action (66 rows after the demo line was removed). The unused handwriting font file was deleted and the super times in `script.json` were brought into line with the picture.
22. After the third audit passed, the remaining labels inside the product screens were added to the ledger (text only, no new render). One cosmetic point is left for the next pass: the top of one unreadable line of text shows at the bottom edge of the closing phone (1:21 to 1:25).

## 8. Product findings met on the way (not fixed here; nothing in the repos was changed)
1. Patient portal prints appointment times in UTC (a 17:00 slot reads 12:00). Kept out of frame. The booking form's date field also prints month first (12/10/2026) in very small type.
2. CNIC masking is not the `****1234` style everywhere: the health card shows `35201-•••••••-4` and the front desk lookup shows `****-3334`. Both are kept out of frame; no CNIC digits appear in the film.
3. Health card copy promises "instant check-in" but the scan is an identity lookup; staff still press Arrive.
4. Mobile booking snackbar mentions reminders, which are not built. Kept out of frame.
5. Consents page copy says "Only explicitly consented facilities or providers can read your history", but in-visit treatment access and audited break-glass also exist. That sentence is no longer in the film. **Human to decide if the page copy should be corrected in the product.** The voiceover line "He decides who sees his record" is the spoken cousin of it and should get a legal read. So should the health card's small print at 0:37, "clinical access still follows your Consent & Vault rules".
6. Seed data contains a patient named "Sana Mir", the name of a real public figure. Not in the film.
7. The sources disagree on the pharmacy hold. The web panel labels the allergy stop "NON-OVERRIDABLE"; the migration and the engineering constitution describe a pharmacist override with password and reason. The film says "held for the pharmacist's review" and shows Hold and Decline. **Someone who knows the product must settle which is true before a pharmacist sees the film.**
8. The hard-stop panel shows drug advice ("non-beta-lactam alternative, for example azithromycin or co-trimoxazole") and the phrase "The danger limb:". The truth research says that reference table still needs clinical sign-off. **A clinician should approve showing it.**
9. Story gap a doctor will notice: the chart shows a penicillin allergy alert, and twelve seconds later an amoxicillin prescription for the same patient is at the pharmacy. No check is shown being skipped, but the film does not say who prescribed it. A line or a shot could close this (for example, a prescription written elsewhere).
10. The QR in the film is a real code from the local synthetic copy. It holds only a random token that exists nowhere else.

## 9. What a human must still do
1. Watch and listen to `master_16x9.mp4` once, start to finish. Nobody has.
2. Approve the script (`SCRIPT-LOCK.md`) and this cut, or send notes.
3. Book the voice artist and record the final voiceover (and the male alternate if wanted).
4. Decide on the live-action shoot (`SHOOT-PACK.md`), or approve motion graphics as the final look.
5. Have a native Urdu copywriter review the Urdu script.
6. Confirm the Remotion licence position and do the name check in section 6.
7. Only then: the stakeholder films (outline only exists) and other aspect ratios.

## 10. Open questions
1. Pilot hospital: mention it or not? It is left out. Mentioning needs the hospital's written OK.
2. Narrator: female (this cut) or male (alternate mix is ready)?
3. Is "wumihealth.com" the right address for the end card, and can it take demo requests? If yes, save a screenshot of that page in `product-screenshots/` and "Ask for a demo at" can go back in front of the address. It was removed because nothing in the product shows it.
4. Is the end-card legal line acceptable to your counsel?
5. Should a final Urdu master be made, or English with Urdu voiceover only?
6. The tagline says "Every provider." with no "on Wumi". Two reviewers read it as a claim about reach. Keep, or change to "Every provider on Wumi."?
7. The stakeholder panel wants things only you can supply: a named pilot or one true number, what it costs to start, whether Wumi replaces or sits beside an existing hospital, lab or pharmacy system, and how old paper records get in. See `QA-REPORT.md` section 4.
8. Two panels noticed that the closing mirror shot briefly shows the board at A 12 against his token A 47. It is there for under a second so the greeting can replace the number. Keep the mirror, or drop the board from the closing shot?

## 11. Run notes
- The run paused once for about two hours when the account usage limit was reached; three agents were restarted and finished. The workspace also restarted once; no files were lost.
- Three stray log files (`/apt.log`, `/pip.log`, `/kokoro.log`) were written to the root of the workspace machine by a mistake of mine. A safety check stopped me deleting them, so they are still there. They hold install output only and go away with the workspace.
- `02-ONE-FOR-ALL-PRODUCTION-PACKAGE.md` in project files was overwritten with the version whose script sections match the locked script. The changes are listed in `SCRIPT-LOCK.md`.
- The local product copy needed a development password; it is kept in one local-only file that is not delivered.
- Project files adds a content-provenance tag (C2PA) to videos and images saved there. The delivered video, contact sheet, storyboard frames, captures and logo copies are therefore a few kilobytes larger than the files the checks ran on. Picture and sound are unchanged (checked by stream hash on the video and pixel hash on the contact sheet).
