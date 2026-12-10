# ICD-10-CM and ICD-11 codes, with a plain-words diagnosis picker (9 Dec 2026)

Two patches. The database one goes first. The web app's new picker calls two new database functions, so it fails until migration 348 is applied.

| Repo | Base | Patch |
|---|---|---|
| WUMI-V1.01 | `main` at `f56639b` | `0001-icd-10cm-icd-11-codes.wumi-v1.01.patch` (8.4 MB: the code data) |
| wumi-platform | `main` at `e0d1ebc` | `0001-icd-10cm-icd-11-diagnosis-picker.wumi-platform.patch` |

## What changes

- **Migration `20261209000348_icd10cm_icd11_codes.sql`** (additive):
  - Loads **ICD-10-CM 2026** (74,719 codes, CMS, public domain) and **ICD-11 MMS 2025-01** (17,231 categories, WHO).
  - Adds `public.icd_crosswalk`: the WHO ICD-11 → ICD-10 one-category map (17,231 rows, FK on the ICD-11 side only).
  - Adds `api_search_diagnosis_codes(query)`: plain words or a code across ICD-10, ICD-10-CM and ICD-11. Under 2 characters returns nothing. Rate-limited on the existing `clinical_read` budget.
  - Adds `encounter_diagnoses.alt_codes` and `api_add_encounter_diagnosis_coded(...)`. The database derives the alternative codes from the crosswalk. The client never supplies them.
  - Re-creates `api_list_encounter_diagnoses` with two extra keys (`system`, `alt_codes`). Existing keys are unchanged.
  - Self-check: the migration fails rather than shipping a partial catalog.
- **ICD-10 is unchanged.** `api_add_encounter_diagnosis` and the mobile app's calls are untouched. The web action now calls the coded function, which does the same thing for an ICD-10 pick and also stores the alternatives.
- **`supabase/tests/audit_trigger_gate_test.sql`**: `icd_crosswalk` is added to the non-PHI allow-list, with the same rationale as `codes`. A reviewer must confirm this entry (the test says so).
- **Web picker** (`consultation-diagnosis.tsx`): Enter in the search box picks the top match and no longer submits the form. Two or more characters search the server across all three systems. The select keeps the label "Diagnosis code" and the ICD-10 value format `CODE|Display`. Entries from ICD-10-CM and ICD-11 add a suffix (`|icd-10-cm`, `|icd-11`) so identical codes stay apart.
- **Visit diagnosis list** shows the system for non-ICD-10 entries and "Also ICD-10 A97.0" style alternatives.
- **Tests:** `scripts/diagnosis-codes.test.mjs` (4 unit tests), `tests/diagnosis-picker.spec.ts` (browser), and `tests/next-wave.spec.ts` updated. That old test selected `J06.9|Acute upper respiratory infection`, but the seeded display is "…, unspecified", so it failed on the baseline already. It now passes.

## Apply

```bash
# 1. Database first (WUMI-V1.01)
cd WUMI-V1.01
git checkout -b icd-10cm-icd-11-codes f56639b
git apply /mnt/project-files/icd-codes/0001-icd-10cm-icd-11-codes.wumi-v1.01.patch
supabase db reset                 # local check
supabase test db                 # expect only the known family_dependents_and_proxy_care_test #37

# 2. Web app (wumi-platform)
cd ../wumi-platform
git checkout -b icd-10cm-icd-11-diagnosis-picker e0d1ebc
git apply /mnt/project-files/icd-codes/0001-icd-10cm-icd-11-diagnosis-picker.wumi-platform.patch
cd apps/hospital-web
npm ci
npm run test:unit                 # set WUMI_MIGRATIONS_DIR=…/WUMI-V1.01/supabase/migrations for the health-history test
npx playwright test tests/diagnosis-picker.spec.ts tests/next-wave.spec.ts -g "diagnosis" --trace off
```

Hosted: apply migration 348 with `supabase db push` in a quiet window, after the P0 checks in the production-readiness audit. Deploy the web app after the migration. Schema-only changes are additive, so the pilot's ICD-10 flow keeps working on the old web build too.

## Rollback

Only clean before a clinician records an ICD-10-CM or ICD-11 diagnosis. After that, roll forward.

```sql
DROP FUNCTION IF EXISTS public.api_add_encounter_diagnosis_coded(uuid, text, text, text, int, text);
DROP FUNCTION IF EXISTS public.api_search_diagnosis_codes(text, int);
ALTER TABLE public.encounter_diagnoses DROP COLUMN IF EXISTS alt_codes;
DROP TABLE IF EXISTS public.icd_crosswalk;
DELETE FROM public.codes WHERE system IN ('http://hl7.org/fhir/sid/icd-10-cm', 'http://id.who.int/icd/release/11/mms');
DELETE FROM public.code_systems WHERE system IN ('http://hl7.org/fhir/sid/icd-10-cm', 'http://id.who.int/icd/release/11/mms');
-- then restore the previous api_list_encounter_diagnoses body from migration 20261208000289.
```

## Verification (local stack, 9 Dec)

| Check | Result |
|---|---|
| `supabase db reset` (migrations 001–348 + seed) | Pass |
| Row counts | ICD-10-CM 74,719; ICD-11 17,231; crosswalk 17,231 |
| Search: `dengue`, `E11`, `100%`, one character | Correct; `%` matches literally; one character returns nothing |
| Coded add as the doctor (rolled back) | ICD-11 `1A00` stores ICD-10 `A00.9`; ICD-10 `E11.9` stores no ICD-11 alternative (see caveats) |
| `supabase test db` | 172 files. Only failure: family_dependents #37, which was already failing on the baseline |
| `npm run test:unit` (with `WUMI_MIGRATIONS_DIR`) | 245/245 |
| Lint gates (tokens, PHI logs, brand & UI) | Pass |
| ESLint on changed files; `tsc` on changed files | Clean (the repo's `PageProps` errors predate this change) |
| `next build` + browser tests | Build passes; `diagnosis-picker.spec.ts` and the updated `next-wave` diagnosis test pass |

## Caveats

- **Licences.** ICD-10-CM is US public domain (CMS). ICD-11 and the WHO mapping come from WHO, which publishes them under licence terms. The ICD-10 side of the crosswalk is stored as codes only, with no titles, and no full WHO ICD-10 list is loaded. Confirm the WHO terms with counsel before commercial use. The WHO ICD-10 commercial licence is a separate question and is still open.
- **Alternatives are only as good as WHO's map.** The one-category map links ICD-11 at block level, for example `5A11` → `E11`. So an ICD-10 subcategory such as E11.9 has no ICD-11 alternative in the source data, and none is guessed. ICD-10-CM has no crosswalk to ICD-10 in what was loaded.
- **Size.** The migration is 8.4 MB, and `codes` grows to about 92k rows. The mobile lab resolver reads `codes` by an explicit code list, so this doesn't change what it fetches.
- **No FHIR concept lists for the new systems.** Their CodeSystem says `content: not-present` and the ValueSet includes the whole system by reference. Publishing 92k concepts in one artefact row would ship with every artefact call.
- **Search speed.** It's a sequential scan with `ILIKE` over about 92k rows. That's fine for 25-row pickers at pilot volume. If it's slow on the pilot network, add a `pg_trgm` index on `codes(display)`.
- **Not reviewed:** the free-text autocompletes (reason for visit, examination, advice, return precautions). I didn't find a defect by reading the code. The picker's Enter-submits problem is fixed. If you still see the text autocompletes misbehave, tell me which field and what you typed.
