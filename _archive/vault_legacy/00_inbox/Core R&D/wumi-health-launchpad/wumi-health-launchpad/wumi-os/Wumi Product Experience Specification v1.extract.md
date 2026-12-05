Wumi Product Experience Specification
v1.0
Companion document to the Thesis, Strategic Change Log, and MVP Execution Plan. This
document describes how Wumi should be experienced — not designed. No screens,
components, layouts, or visual systems appear here; that work belongs to UX designers reading
this document next, not to this one.

A note on scope, carried forward honestly from the Execution Plan rather than smoothed over:
Wumi today is three Layer 1 features in front of a handful of friend-clinics. This document
describes the experience at every stage the Thesis anticipates, but it does not pretend the
multi-role, multi-module platform exists yet. Where a role or workflow is real today, that's stated
plainly. Where it's a Phase 2+ anticipation, that's stated too.




PART 1 — Product Philosophy: what Wumi should feel
like
Not a command center. Not mission control. Both of those metaphors imply a user who watches
a system and intervenes — they're built for people whose job is oversight. Almost nobody at a
small clinic has that job. The clinic owner is also the doctor. The receptionist is also the only
receptionist.

Wumi should feel like a quiet second pair of hands — something that handles what was
previously dropped, not something that demands to be operated. The defining feeling, derived
directly from the Thesis's framing of "human middleware" (§2): Wumi exists because no system
currently holds enough context to make coordination work unnecessary. The experience should
make that absence felt by its resolution — a missed call simply gets answered; a canceled slot
simply gets refilled — not by a dashboard announcing that it did so.

This has a direct, almost uncomfortable implication for later stages too: as Wumi grows into
Layers 3-5, the temptation will be to make the product feel more impressive, more "AI-powered,"
more like a platform with presence. The philosophy established here should resist that pull. The
feeling that should scale is competence that doesn't ask to be noticed, not visible intelligence. A
tool that constantly reminds you it's smart is a tool that hasn't earned the trust to be quiet.




PART 2 — Experience by role
Clinic owner (real today) Cares about: revenue not silently leaking, not being blamed for things
outside their control, not adding work to an already full day. Daily reality: rarely opens
specialized software themselves; hears about problems secondhand, from staff or patients.
What matters most: a small number of trustworthy totals (calls recovered, slots refilled), checked
occasionally, not monitored constantly. Success looks like: going a week without thinking about
Wumi and then glancing at a number that confirms it's working.

Receptionist / front-desk staff (real today) Cares about: not being blamed when something
goes wrong, not having a harder job than before. Daily reality: the person actually forwarding
the clinic's calls, sending intake links, watching the schedule. What matters most: whatever they
need to act on right now (an unanswered call that needs a manual follow-up, a patient who
hasn't completed intake before tomorrow's visit) — not a historical log of everything that's
already resolved itself. Success looks like: fewer things to personally remember, not a new
system to personally maintain.

Doctor (present today only as a bystander to the MVP; central from Phase 2 onward) Cares
about: not losing time, not being handed more screens. At the MVP stage, the doctor's
experience of Wumi should be almost entirely passive — they should notice that the front desk
seems less chaotic, nothing more. This changes materially once ambient documentation (Phase
3) arrives, at which point the doctor becomes Wumi's most demanding daily user — but that
experience doesn't exist yet and shouldn't be designed prematurely.

Administrator / practice manager (anticipated, Phase 2+) Cares about: fewer fires. Will
become the most natural owner of the schedule/EMR view (Layer 2) once it exists, since this
role — per the Thesis — often makes day-to-day software decisions even when the owner signs
the contract.

Billing staff, nurses, hospital leadership (anticipated, Phase 3-5) Described here only to flag
that their real experience needs design specifically when the corresponding layer is actually built
(billing/claims for billing staff, ambient documentation for nurses, analytics/network features for
hospital leadership). Designing their experience today, before any of those layers exist, would
be designing for a product that isn't real yet — exactly the kind of premature scope the
Execution Plan already cut.




PART 3 — The daily experience: login, attention, action
Clinic owner, on opening Wumi: should immediately see a small number of totals — calls
recovered this week, slots refilled this week — and nothing that requires a decision. Nothing
should demand attention unless something has actually gone wrong (a string of unrecovered
calls, a stalled intake). Everything else stays hidden, because surfacing it would train the owner
to check obsessively, which contradicts the "quiet second pair of hands" philosophy from Part 1.
Receptionist, on opening Wumi: should immediately see anything still requiring a human — an
unanswered call that the automated recovery couldn't resolve, a patient whose intake hasn't
arrived before tomorrow's visit. Resolved items (a call already recovered, an intake already
completed) should not be visible by default; they're proof for the owner's weekly glance, not a
worklist for daily attention. What requires action: only genuinely unresolved items. What's
hidden: everything that already resolved itself, which — if this product is working — should be
the majority of activity.

This distinction (owner sees totals; receptionist sees only what's unresolved) is the single most
important information-hierarchy decision in this entire document, because it's the literal
expression of who needs to act versus who needs to trust.




PART 4 — How work moves through Wumi
Three flows exist today, and each follows the same underlying shape: an event happens, the
system attempts resolution automatically, and a human only enters the loop if automatic
resolution fails.

Missed call: a call goes unanswered → an automated message offers a callback or booking link
within seconds → the patient responds or doesn't → if no response within a defined window, this
becomes a visible, unresolved item for the receptionist, not before.

Cancellation: a patient cancels → the freed slot is automatically offered to the next person on a
waitlist → accepted or not → if nobody on the waitlist accepts within a window, the slot becomes
a visible gap for the receptionist to fill manually, exactly as it would have been before Wumi
existed — the system never makes things worse than the status quo, only better when it can.

Intake: a link is sent before a visit → the patient completes it or doesn't → if incomplete close to
the visit time, this becomes a visible reminder item, not an escalation — intake friction is real but
not urgent.

Notice what's consistent: nothing escalates loudly. Every flow's failure state is "becomes visible
to the one person who can act," never an alert, a popup, or anything that interrupts. This is a
deliberate consequence of Part 1's philosophy — a tool that interrupts to announce its own
failures is worse than the silence it replaced.




PART 5 — How AI should appear
AI should be invisible when it succeeds and visible only at the edges of its own
competence. A patient receiving a missed-call callback message shouldn't need to know or
care that AI sent it — it should read like the clinic itself responding. This is not about hiding AI
for its own sake; it's the direct consequence of Part 1's "quiet second pair of hands" framing: a
product that announces its own AI-ness at every successful action is performing intelligence
rather than delivering it.

The one place AI's presence should be made legible, deliberately: whenever a human is the
fallback. When an unresolved call or unfilled slot surfaces to a receptionist, the framing should
be honest that this is "the thing the system couldn't resolve on its own" — not because AI needs
credit, but because a receptionist needs to trust that what reaches them is genuinely the
residue, not noise.

Where this changes later, anticipated but not designed yet: ambient documentation (Phase 3) is
the first feature where AI output requires active human review before anything is finalized — a
clinical note, unlike a callback message, cannot be allowed to act invisibly. The approval
boundary established here, to be carried forward when that phase is actually built: AI acts
autonomously on coordination tasks with no clinical or financial consequence (Layer 1);
AI drafts and a human approves on anything clinical or financial (Layer 3+). This boundary
is the same one the Thesis already drew in §6's "trust is sequenced" principle, expressed here
as an interaction rule rather than a business rule.




PART 6 — How clinics experience the difference from a
traditional HMIS
What clinic staff should notice: almost nothing changes about how they already work. Per the
Execution Plan's own framing, the entire sales case is "we found money you're losing and time
you're wasting, and we fixed both without changing how you work" — the experiential
consequence of that promise is that Wumi should require the smallest possible behavior change
of anyone whose job doesn't change. No new system to learn for the receptionist beyond
"forward the number, send the link." No new system at all for the doctor, at this stage.

What owners should notice: a number they didn't have before, delivered without effort. This is
the opposite of a traditional HMIS's onboarding experience, which typically requires weeks of
configuration before any value appears — Wumi's entire experiential bet, consistent with the
Execution Plan's emphasis on fast, demoable ROI, is that value should appear before the owner
has done anything resembling "implementation."




PART 7 — How the experience evolves toward hospitals
This section is explicitly anticipatory — the Thesis is clear that hospital sales is a structurally
different, slower motion, and nothing here should be read as something to build now.

What becomes more important: shared visibility across roles (a billing team needs to see what a
clinical team documented; an administrator needs to see what a department is doing) —
single-owner, single-glance simplicity from Part 3 stops being sufficient once multiple people
genuinely need different views of the same underlying work. What becomes less important: the
"almost no behavior change" promise from Part 6, which was right-sized for a solo clinic owner
but cannot remain the design target once dozens of staff with different roles are involved — at
hospital scale, some deliberate workflow change is the point, not something to be avoided.




PART 8 — How future modules integrate without
fragmenting
The unifying principle, derived directly from the Thesis's Layer architecture: every new module
should extend the same event-resolution shape described in Part 4 (event happens →
automatic resolution attempted → human enters only on failure), not introduce its own
separate logic. A billing module that works completely differently from how the scheduling
module already works would feel like two products stitched together — exactly the
fragmentation the Thesis explicitly says incumbent HMIS systems already suffer from (§1,
"patchwork of single-purpose applications").

Concretely: when claims scrubbing (Phase 4) arrives, a flagged claim should surface to whoever
can act on it the same way an unresolved call surfaces to a receptionist today — quietly, only
when automatic resolution genuinely couldn't complete, framed as "the residue," never as a
dashboard of everything in flight. If this consistency is maintained, a clinic that has been using
Wumi for two years and a clinic using it for two months should both recognize the same
underlying logic, even though one has far more modules active than the other.




PART 9 — Information hierarchy
Highest visibility, always: the small number of outcome totals that prove the value proposition
true (calls recovered, slots refilled) — because these are the only numbers the owner role
actually needs, per Part 2.

Secondary, visible to the operational role only: unresolved items requiring action — visible to
receptionists and administrators, not pushed to owners, because surfacing operational noise to
the person who only needs proof would violate the "quiet" philosophy from Part 1.
Buried unless searched for: the full historical log of every resolved event. It should exist — for
the pilot-tracking discipline already established in this process, the underlying data absolutely
needs to be retained and queryable — but it should never be the thing anyone is shown by
default. Resolved history is for retrospective analysis (exactly what the pilot tracker built earlier
in this process is for), not daily viewing.

Why this hierarchy, stated plainly: every layer of visibility here exists to protect the one
experiential promise this entire document is built around — that using Wumi should feel like less
to think about, not more.




PART 10 — Workflow philosophy: queues, tasks,
timelines, or modules?
Not modules, not at this stage. A module-navigation mental model ("go to the Scheduling
module, now go to the Billing module") asks the user to organize their own day around the
software's internal structure — exactly the kind of friction Part 1 says Wumi should remove, not
add.

The right model today: a queue of the unresolved, scoped per role as described in Part 9. The
receptionist's entire relevant universe is "the things still needing a human." This is not a task list
in the productivity-app sense (no due dates, no project structure) and not a timeline (no
chronological browsing of everything that happened) — it is specifically a residue queue,
emptying by default as automation succeeds, and that emptiness is itself the product working.

This will not remain the only model forever. By Phase 3-4, once multiple roles and modules
coexist (Part 7), some timeline or case-history view becomes genuinely necessary — a doctor
reviewing a patient's history is inherently a timeline question, not a queue question. The honest
anticipation here: the queue model is correct for Layer 1-2's coordination work; a
timeline/record model becomes necessary specifically when clinical continuity (Layer 3)
enters the product — these are different kinds of work and should not be forced into one
workflow philosophy prematurely.




PART 11 — Three stages of the experience
Stage 1 — Clinic MVP (now) A residue queue for the receptionist, a handful of weekly totals for
the owner, and almost no behavior change for anyone else. The experience is defined by its
smallness.
Stage 2 — Hospital Platform (anticipated) The same residue-queue logic extends to more
roles and more modules (Part 8), and shared visibility (Part 7) becomes necessary where
solo-owner simplicity once sufficed. The underlying philosophy from Part 1 — quiet competence
over visible intelligence — does not change; what changes is how many people need to see
different slices of the same underlying resolution logic.

Stage 3 — Healthcare Operating System (visionary, held as loosely here as the Thesis holds
it in §15) If Wumi ever becomes the cross-party trust layer the Thesis describes, the experience
for any single clinic should still feel exactly like Stage 1 felt to that clinic on day one — quiet,
residue-based, undemanding. What changes at this stage is invisible to any single user: it's the
fact that the same resolution logic is now settling transactions between parties who never
directly interact with each other through the product at all. The promise this document makes, to
be honored at every future stage: growth in scale should never be felt by any individual
user as growth in demands on their attention.




PART 12 — Product Experience Manifesto
How Wumi should feel: like a quiet second pair of hands, not a system to operate.
Competence that doesn't ask to be noticed.

How people should work inside it: from a residue queue, scoped to exactly what their role
needs to act on — never from a dashboard of everything, never required to learn the software's
internal structure to get through their day.

How decisions should be made: every workflow follows the same shape — automatic
resolution attempted first, a human enters only when automation genuinely couldn't resolve
something, and what reaches a human is always the real residue, never noise dressed up as
urgency.

How future features should be evaluated, the standard this manifesto sets for every team
reading it for years to come: a feature belongs in Wumi only if it can honestly answer two
questions — does this reduce what a person has to think about, rather than adding something
new to track? and does its failure state degrade gracefully to exactly the status quo, rather than
to something worse or louder than before? A feature that requires a new dashboard, a new
alert, or a new thing to "check" is not yet designed correctly, no matter how valuable its
underlying capability is — the capability needs to be re-shaped into the resolution-and-residue
pattern before it belongs in this product, not bolted on alongside it.
