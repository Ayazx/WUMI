# Dental fitting and demo delivery

## Implemented

- Reconciled both supplied dental demo patches against the isolated checkout of WUMI-Platform `81b9504` and WUMI-V1.01 `8ed58a6`. The synthetic patient appears in the dental demo picker and the canonical dental seed populates the six patient records, seven bookings, representative odontogram and periodontal reading, two-stage crown, lab case, charges, stock and recalls. Fresh synthetic resets also create an alternate chair and crown recall.
- The patient can acknowledge the displayed stage price separately from approving treatment. This records the exact amount and currency, actor and time, leaves the clinical decision pending and creates no payment. The treatment plan displays the acknowledgement. A clinical proxy alone cannot acknowledge financially on the patient's behalf.
- The clinician can link an external lab case to the stage and its booked fitting from the plan. The clinical plan shows the work's custody and acceptance status. Only a treating clinician in an active, patient-matched encounter can accept received work.
- Reception can revise a due time without changing dispatch status. Delay and remake work remains visible. Moving the fitting uses the canonical appointment lineage. Reception can change its chair within the same slot, with authorization, existing capacity/cleanup rules, version checks, and audit.
- Receipt and acceptance are separate. A remake clears the active acceptance. For stages with a linked lab case the server blocks signing until all linked lab work is accepted and the clinician opens the current fitting consultation. Historical stages without a linked case retain their original behavior. Completed treatment retains its linked custody state.

Backend is in `supabase/migrations/20261206000242_dental_fitting_handoff.sql`. Web entry points are provider `/visits/[id]/dental/plan`, provider `/visits/[id]/dental`, staff `/schedule/dental/lab`, and the signed-in patient `/patient/dental`.

## Verification

Ran 12 dental pgTAP specs against the isolated Postgres 17/Supabase database with normal synthetic medical and dental seeds. The combined **285 assertions passed**. The new `dental_fitting_handoff_test.sql` contains 38 assertions and rolls back. It verified separate estimate and treatment decisions, staff and patient scoping, plan/odontogram fixture linkage, lab delay, appointment reschedule, same-slot chair reassignment and retry, remake and resumed acceptance, identity-confirmed arrival, distinct fitting consultation, signed placement, PKR 12,000 checkout with PKR 3,000 paid, stock decrement, and recall closure. It rejects an attempt to sign the fitting from the earlier preparation visit. The 11 existing specs cover fixture access, chart, stock, consent and stage, checkout, lab transitions, booking, online calendar, imaging links, scribe access and dental WhatsApp contract behavior.

The optional `tests/dental-fitting-workspace.spec.ts` uses three separate seeded roles and verifies the plan, fitting desk and separate patient actions without mutating the synthetic treatment state. Run after local build against a fresh seeded gateway using `WUMI_TEST_DENTAL_HANDOFF=1`. Test execution is tracked by the integration owner. Scoped lint was run on all changed dental web files. No production deployment or live message delivery occurred.

## Traceability

| Item | Verified or delivered | Remaining scope |
|---|---|---|
| DN01-DN02 | Existing practitioner/chair/assistant policies and capacity, waitlist and booking verified. Same-slot fitting chair reassignment and time reschedule verified. | Facility-specific onboarding, resource policies and a clinical service catalog still require operational review. |
| DN03 | FDI chart, existing surfaces and six-site probing verified with realistic fixture. | Broader focused/comprehensive templates, full pediatric mixed-dentition exam, additional periodontal fields, independent dental clinical review and native mobile parity remain open. |
| DN04 | Existing authorized external imaging references verified via DB tests. | External acquisition and integration and interpretation workflow remain separate. |
| DN05 | Separate estimate acknowledgement, patient clinical decision, clinical sign-off, staged plan, partial billing and receipt verified. | Local financial authority of guardians and formally approved consent content require local policy. |
| DN06 | Linked fitting, delay, receipt, remake, dentist acceptance, appointment-linked sign-off and immutable completion state verified. | Reception and practitioner browser checks pending centrally. Structured external lab dispatch contracts or live partner systems remain unverified. |
| DN07 | Procurement, lots, expiry, receiving and stock consumption SQL verified, including one stock use in the crown rehearsal. | The stock movement is independently recorded; procedure-level inventory linkage remains open. |
| DN08 | Existing owned recall check and closure verified. | Detailed outcome and follow-up policy for declined, no response or opted-out recall still needs work. |
| DN09 | Existing dental scribe availability/role controls verified via DB tests. | Live vendor and clinical quality/correction workflow unverified. |
| A11 | Workspace and case-state handoff inside Wumi verified. | Automated partner communications and dental recall outcomes remain separate dependencies. |

This workstream does not claim hospital, ED, allied health or full Flutter dental feature completion. Existing preconfigured synthetic login support stays confined to dedicated demo or development data.
