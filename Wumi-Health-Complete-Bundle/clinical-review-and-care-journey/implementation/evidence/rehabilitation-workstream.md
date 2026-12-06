# Allied rehabilitation care-plan implementation

## Delivered

- Providers with the explicitly granted `rehabilitation.plan.write` permission can open **Rehabilitation** from an authored visit. The server also requires the active facility, encounter permission, and current patient chart access. Drafting the baseline, progress and discharge requires an in-progress treating encounter. The permission is opt-in, with no role-wide automatic grant.
- The route records a functional baseline, practitioner-entered goal measure and target, follow-up date, and patient instructions. Follow-up entries store reported progress, the current result and a new review date. Discharge captures a summary, final result, disposition, and patient-facing instructions. There are no prefilled findings or treatment suggestions.
- The patient-facing goal summary uses the existing care-plan data and portal presentation. Rehabilitation discharge instructions remain visible in the patient portal after closure. The dedicated clinic workspace is the only writer for rehab plans. Generic care plan updates cannot bypass its journal.
- The rehabilitation journal is private, encrypted with row-bound provenance, and tracks encounter, actor, request identity, and sequence. Retry handling returns the prior result for unchanged requests, prevents cross-plan reuse, and rejects stale writes. Patient projections contain the goals, current result, and public instructions, with no private clinical narrative.

The backend migration is `supabase/migrations/20261206000247_rehabilitation_care_plans.sql`. The provider entry point is `/visits/[id]/rehabilitation`; existing patient care-plan cards show the patient-readable output.

## Verified

- New rollback integration spec `supabase/tests/rehabilitation_care_plans_test.sql` passed **21 assertions**. It covers absence of capability, attributed creation, request retries, unauthorized peer and patient reads, private storage, protected generic mutation, progress, stale revision, discharge, preservation of separate entries, patient summary, and signed-encounter restrictions. More permissive signed-visit review is verified only when a patient supplies continued encounter access.
- The existing `chronic_care_plans_test.sql` passed all **47 assertions** after the migration.
- Evidence files are `rehabilitation-care-plans.tap` and `chronic-care-plans-regression.tap`. Production build and browser validation are tracked centrally.

## Remaining scope

This implements the clinical documentation core of AH02, AH03 and AH06. Dedicated allied-service onboarding, automatic referral intake/return, booking and follow-up workflows, discipline-specific assessment tools, multi-goal longitudinal plan extensions, payer authorization/claims, and native Flutter rehabilitation editing are outside this slice. Patient-facing category presentation on Flutter is currently compatible through its generic fallback. Local professional scope and credential approval remain facility inputs.
