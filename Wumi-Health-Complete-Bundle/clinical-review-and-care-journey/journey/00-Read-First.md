# Wumi care journey audit and workflow proposal

6 December 2026 · Read-only research and offline simulations

## Decision

Wumi has enough in source to prepare a supervised demonstration of outpatient booking, patient lookup, encounters, lab and pharmacy worklists, and dental operations. **Do not clear the end-to-end journey for live clinical use on this evidence.** The largest gap is the transfer of accountable work between roles and organizations. A chart can be signed while the results, referrals or medication exceptions it created still have no verified owner. On the lab side, known report and catalog problems already interrupt the journey.

Prioritize a general practice, receiving lab and dispensing pharmacy as one coordinated rehearsal. Add focused and staged dentistry as a parallel validation track with its own sign-off. Make ED and inpatient activation a separate program with separate ownership and release criteria. A simulated success is evidence about the proposal. Deployed behavior and clinical performance require observation.

| File | Use it for |
|---|---|
| 01-Journey-Simulations.md | Three full journeys, checkpoints, failure paths, competing products and web/mobile evidence |
| 02-Clinical-Documentation.md | First-visit profile, history, general and system exam fields, note and dental designs, filled synthetic records and review questions |
| 03-Completion-and-Automation.md | Keyboard and mobile interactions, terminology, automation contracts, test cases and experiment design |
| 04-Workflow-Inventory.csv | Filter by facility, role, evidence, priority or automation ID. Entries include approval, recovery and exit conditions. |
| 05-Evidence-and-Delivery.md | Repo and standards register, known blockers, validation and implementation proposal |
| component-checks.tap | Output from 27 existing synthetic component tests |

## What this changes in the proposed product

1. **Give every consequential task an owner and fallback.** A booking is confirmed only after the slot is committed. A QR scan identifies a candidate. A referral is closed only after a receiving service responds and the sender records what happens next. A critical-result acknowledgement and a documented action are different events.
2. **Make the visit adaptive.** A verified header and longitudinal context stay in view. The clinician moves through history, relevant examination, assessment and plan. General physical examination and focused exam modules show actual observations, limitations and provenance. A first visit can proceed with a sparse profile.
3. **Design completion as an editor capability.** Suggest typed terms or structured records, preserve negation and laterality, and let the user explicitly confirm unfamiliar or high-risk items. Render the same terminology across mobile and web.
4. **Repair release and prescribing controls first.** A released report needs a meaningful readable artifact or validated analytes, as applicable. The first rollout needs versioned local medication and laboratory catalogs, corrected-result handling and operational metrics with defined denominators.
5. **Measure actual care.** Establish a baseline of task success, duplicate entry, errors, recovery, patient understanding and staff burden. Use denominators that represent care actually attempted and observable outcomes.

## Scope and evidence

Remote HEAD checks matched the four reviewed repository revisions. Product artifacts were read only. This package uses source inspection, vendor publications, primary standards and three offline tabletop simulations. Twenty-seven existing component tests also passed with synthetic inputs and mocked interfaces. No patient records, live authenticated workflow, production database, measured latency or actual Meta delivery/calls were inspected. No deployment or product modification was made. Generated examples are fictitious and intended for protocol and usability review.

**Evidence vocabulary** — Confirmed in source means the path or relevant behavior was located at the pinned revision. Simulated offline means synthetic events were stepped through in the proposed design. Proposed means a design without verified product support. Unverified means the available evidence did not establish the relevant workflow. “Observed in an approved environment” is reserved for actual exercises with environment evidence. No workflow was assigned that status here.
