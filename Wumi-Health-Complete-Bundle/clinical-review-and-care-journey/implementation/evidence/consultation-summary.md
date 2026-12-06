# Structured consultation and terminology

## Implemented

The provider chart can open a selected encounter and show scoped recent chart context, including visits, problems, medicines, allergies, results and open referrals. The consultation offers acute primary care, chronic follow-up, pediatric, telehealth and dental-focused templates, targeted history, measured or observed exam context, focus by system and side, explicit absence states, assessment, advice, precautions and a documented follow-up owner and date.

The chart saves a versioned encrypted consultation payload and a readable note in the existing encounter in one transaction. Current rendered notes include clinical assessment. The saved version is required to sign. The existing visit page shows the resulting note and uses its existing append-only addendum workflow. A legacy draft edit remains readable while the older structured projection is identified as stale. New web draft requests have idempotency and changed-payload rejection. A scoped read returns the structured document for compatible mobile work.

The examination and symptom controls offer non-diagnostic descriptive vocabulary with explicit accept, preserved denial and qualifier, and undo. The diagnosis picker filters the active seeded ICD-10 catalog by code, display and aliases and requires deliberate selection.

## Scope and verification boundaries

The documentation fields do not certify each specialty protocol. Structured owner and date entries document a follow-up plan in the note. Operational task assignment and closure are separate workflows. The fixed descriptive terminology list is low-risk local editor assistance. A terminology service, licensed dictionaries, clinical catalog breadth, multilingual completeness and general nursing/administrative completion need further verification or work.

The existing archive dependent guard protects the encrypted consultation rows. Archiving a structured consultation would require extending the existing cold-tier archive workflow to retain the payload.
