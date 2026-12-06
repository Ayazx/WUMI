# Patient access, scheduling and reception handoff

## Implemented

- Patient web books and moves visits with an actor-scoped request ID, authoritative database slot checks, and confirmation only after a committed appointment receipt. An identical retry returns the same active booking. A changed request or revoked relationship cannot replay it. A lost slot stays in the booking panel and shows safe alternatives. An unavailable move preserves the previous appointment.
- Patient web lists authorized dependent appointments alongside the patient’s own and labels their holder. It confirms cancellation only after a positive matching response and reread. Dental resource moves continue through their capacity-aware calendar.
- Reception can scan or look up a patient, inspect that individual’s facility-local appointments, and attest to checking two approved identifiers. The operational arrival checks active facility, patient, appointment and valid appointment-write permission. It records an audit event and moves the appointment into the waiting room without opening a clinical chart.
- The assigned clinician can open the verified appointment from the queue. The database links a new encounter to the exact appointment, reuses a matching draft, and leaves unrelated or ambiguously assigned legacy drafts untouched. The workbench opens the returned encounter identifier. Previously installed clients retain their existing API signatures.
- The waiting room keeps free-text clinical reasons out of the displayed schedule. Reception keeps scanned card values out of the search field after auto-submission.

## Verification

- Migration 20261206000241 was applied and reapplied in the isolated synthetic Postgres container. The patient-access-arrival.tap file records 31 passing rollback assertions for self/proxy authority, replay, booking conflicts, reschedule atomicity, stale receipts, facility mismatch, identity attestation, and appointment-linked consultation.
- Focused Playwright spec tests/patient-access-booking.spec.ts covers signed-in booking, moving and cancelling. The broader journey spec now checks the explicit identity attestation. Browser run results are recorded separately by the integration owner.

## Boundaries

- Current web booking uses the existing linked patient record and authorized proxy set. Operational checks attest to staff verification rather than asserting autonomously verified bedside identity. Live identity provider availability, a manual downtime reconciliation queue, and clinic-specific identity policies require separate review.
- Existing app/voice channel integrations need approved organization assets, provider templates, an authorized test number, opt-in and staffed handoff. No third-party communication was sent. This work did not add an autonomous symptom-to-specialty or emergency decision system. Facility-approved clinical routing and a staffed urgent path need separately verified protocols.
- The new idempotency and attendance entry points are integrated in web. The installed Flutter scheduling flow continues using its backward-compatible contracts. Runtime device parity should be verified separately.

## Appointment rooming

- Migration 20261206000244 adds the explicit facility-specific rooming grant, which the existing staff permission manager can delegate. Intake measures against the verified arrival and the assigned clinician sees the original batch with recorded time, author, role and method in that exact encounter. Staff capture remains separate from signed observations. Repeat sets retain their own provenance, and malformed requests make no partial writes.
- The focused appointment-rooming.tap rollback suite passed 19 assertions on the synthetic database. It verifies exact grants and target, verified arrival, atomic validation, idempotency, clinician read boundaries and the absence of automatically signed clinical observations.
- The optional focused tests/appointment-rooming.spec.ts exercises an intake-to-clinician handoff using the disposable seeded browser environment and cleans up its own appointment and grant. Owner-run Playwright results should be tracked separately.
