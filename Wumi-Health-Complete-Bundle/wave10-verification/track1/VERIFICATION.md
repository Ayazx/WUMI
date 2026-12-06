# Hospital track verification

## Requirements and evidence

| ID | Verified workflow | Evidence and remaining scope |
| --- | --- | --- |
| HO01 | Scoped bed inventory and admission links, alongside role-specific hospital workstations | Existing 20-assertion bed suite at 0249. Browser admission and navigation. Formal staffing-roster and credentialing validation remain outside the track. |
| HO02 | Provisional and verified ED identity, clinician-assigned ESI, measured vital inputs, urgent notification for ESI 1 and 2, and versioned reassessment | ED pgTAP and browser ED journey. Site-specific clinical triage rules and staffing escalation protocols require hospital approval. |
| HO03 | Admission from an emergency encounter, bed occupancy and release, and bounded transfer | Existing bed suite at 0249, ED and MAR suites, and browser admission and discharge. |
| HO04 | Signed SBAR by two different nurses, received/disputed status, and acknowledged correction | MAR pgTAP and two independent browser nursing sessions. |
| HO05 | Prescriber-scheduled dose slots, five-rights confirmation, matching dose/unit/route, verified order and patient, outcomes with rationale, medication hold, duplicate rejection and bounded amendment | MAR pgTAP and browser valid/invalid dose submission. Manual medication-product verification uses the existing inpatient order. Barcode hardware validation is outside the track. |
| HO06 | Deterioration and specialty consult events, recorded acceptance, documented fallback and confirmed external departure | ED pgTAP. Receiving-facility communication remains operational outside the application. |
| HO07 | Local claim checks reject an unverified emergency identity and deduplicate payer references per canonical episode | ED pgTAP. Eligibility responses, insurer submission, remittance and payment posting require a payer integration. |
| HO08 | Database-enforced discharge readiness checks signed note, current medication reconciliation, unresolved critical alerts, handover acknowledgements and undocumented due doses | MAR pgTAP and browser sign-off and bed release. Community handoff, longitudinal follow-up and receiving organizations remain broader workflow items. |
| A16 | Schedule and due-state prompts with human confirmation, reason capture and auditable amendment | MAR pgTAP and browser. Schedules come from explicit prescriber orders and time slots. Medication administration requires confirmation by an authorized clinician. |

## Test results

| Gate | Result |
| --- | --- |
| ED pgTAP | 51 passed |
| MAR, handover and discharge pgTAP | 68 passed |
| Existing hospital bed pgTAP at the 0249 baseline | 20 passed |
| Hospital Web unit tests | 109 passed |
| ESLint, semantic tokens, PHI log scanner and brand rules | Passed |
| Next.js production build with webpack | Passed |
| Chromium Playwright | Staff sign-in setup and the full hospital journey passed |
| axe-core in Chromium | ED reconciliation dialog, five-rights MAR form and receiving nurse handover across dark, light, sky and navy passed |
| Patch replay | Both patches applied with matching Git trees in separate baseline checkouts |

## Reproduce

Use the application’s local seeded database with synthetic accounts, an available PostgREST endpoint and verified synthetic staff TOTP factors.

```sh
docker exec -i "$WUMI_TEST_DB_CONTAINER" psql -XAtq -v ON_ERROR_STOP=1 -U postgres < supabase/tests/ed_acuity_and_triage_test.sql
docker exec -i "$WUMI_TEST_DB_CONTAINER" psql -XAtq -v ON_ERROR_STOP=1 -U postgres < supabase/tests/inpatient_mar_and_handover_test.sql
```

In `WUMI-Platform/apps/hospital-web`, supply the local `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` used by the build and test server.

```sh
npm ci
WUMI_MIGRATIONS_DIR=/path/to/WUMI-V1.01/supabase/migrations npm run lint
npm run test:unit
npx next build --webpack
npx playwright install chromium
npx playwright test tests/e2e/inpatient-ed-mar.spec.ts --project=chromium
```

The browser test uses the repository’s synthetic doctor and two nurse accounts, adds a dedicated synthetic hospital, and checks axe rules tagged through WCAG 2.2 AA across the four application themes. Browser coverage is Chromium desktop. Clinical policies, clinical usability sign-off, barcode devices and full production deployment were outside this verification.

## Compatibility

- The baseline 0249 bed suite passed all 20 tests before the new safety gate. After 0251, its signed-note-only discharge step is refused as designed. Its fixture needs a signed medication reconciliation under the new contract. The owned MAR suite tests the refusal, the new prerequisites and successful bed release via the original discharge RPC.
- Fresh replay of the upstream 0256 communication migration fails its role-permission foreign key. This release package includes evidence and the two independently validated hospital migrations.
- The first web workstation uses Pakistan Standard Time for scheduling and display. Times are stored in PostgreSQL as timestamps with time zone. This convention needs localization before rollout in other jurisdictions.
- The first reconciliation compares eligible medications recorded in the same hospital. Clinicians attest to reviewing outside medications and include relevant details in their rationale. Reconciliation records the decision and rationale and contributes to discharge readiness. It does not amend or issue prescriptions.
