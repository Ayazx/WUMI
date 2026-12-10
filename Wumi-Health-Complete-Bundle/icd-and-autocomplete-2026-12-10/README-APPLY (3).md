# Autocomplete and autofill fixes (9 Dec 2026)

Two patches. GitHub is not connected here, so nothing was pushed.

| Repo | Base | Patch |
|---|---|---|
| wumi-platform | `main` at `e0d1ebc` (staff MFA gate) | `0001-autocomplete-fixes-20261209.wumi-platform.patch` |
| WUMI-V1.01 | `main` at `f56639b` (Final Boss migrations 321–347) | `0001-autocomplete-fixes-20261209.wumi-v1.01.patch` |

```bash
# Web app
cd wumi-platform
git checkout -b autocomplete-fixes-20261209 e0d1ebc
git am 0001-autocomplete-fixes-20261209.wumi-platform.patch

# Database + mobile
cd WUMI-V1.01
git checkout -b autocomplete-fixes-20261209 f56639b
git am --keep-cr 0001-autocomplete-fixes-20261209.wumi-v1.01.patch   # --keep-cr: the Dart file uses CRLF
supabase db push            # applies migration 20261209000348 only
```

Both patches were applied with `git am` to fresh checkouts of those commits and give the same tree as the tested branches. The pending mobile parity patch (`mobile-web-parity/`) still applies on top of the WUMI-V1.01 patch.

The migration only replaces the body of `api_search_codes_unbudgeted` (same signature, same grants), so it is safe to push before or after the web deploy.

## What was broken and what changed

| # | Where | What the user saw | Fix |
|---|---|---|---|
| 1 | Web, patient chart → Diagnosis → "Find an ICD-10 diagnosis" | Typing "J06" or "typhoid" seemed to do nothing. The matches were put inside a closed dropdown below the box, so nothing visible changed. **Most likely the broken autocomplete you saw.** | While a search has matches, the dropdown opens as a visible list. The doctor still clicks the diagnosis; nothing is pre-selected. (`consultation-diagnosis.tsx`) |
| 2 | Mobile pickers (allergy, condition, lab analyte, medicine) and web patient health history | Searching by code found nothing: "I10", "E11", "J06", "718-7" gave an empty list. Typing `%` listed the whole catalog. | Migration 348: `api_search_codes` matches a code prefix, treats `%` and `_` as plain characters, and lists prefix hits first. |
| 3 | Web, patient health history (allergies, conditions, medicines, family history) | After deleting back to one letter, the old matches stayed on screen. A slow reply could replace newer matches. The browser's own history list covered the matches. | Clear matches under 2 characters, ignore out-of-order replies, `autocomplete="off"`. (`section-form.tsx`) |
| 4 | Mobile, add allergy or condition sheet | A slow earlier search could overwrite newer matches, or reopen the list after a pick. | Same request-sequence guard the lab analyte sheet already uses. (`add_fact_sheet.dart`) |

## Browser autofill attributes

| Form | Before | After |
|---|---|---|
| Reception → Register patient (name, CNIC, birth date, phone, email) | none, so Chrome can offer **the receptionist's own** saved name, phone and email into the patient record | `autocomplete="off"` |
| Patient chart forms (visit note, vitals, diagnosis, lab order, prescription) | none, so the browser can offer text typed for **an earlier patient** | `autocomplete="off"` on each form |
| Staff → invite (email, invite code) | none, so the admin's own email is offered | `off` |
| Patient → add dependant birth date; profile emergency contact | none, so the patient's own details are offered | `off` |
| Patient → profile name and birth date | none | `given-name`, `family-name`, `bday` |
| Ctrl+K search | none | `off` |

Already correct, unchanged: sign-in (`username`, `current-password`), register and join (`name`, `email`, `new-password`), reset password, MFA and contact codes (`one-time-code`), welcome steps, lab booking address and phone.

## Checked and working, no change

- Web visit note: Reason for visit and all 16 symptom, exam, advice and follow-up fields suggest, accept with Tab or Enter, and keep "denies"/"left" qualifiers (17 fields tested).
- Web Ctrl+K page search.
- Mobile booking search (specialty, doctor, facility) and grant-access search: server checked; under 3 letters a doctor-name search answers "too short" by design.
- **DRAP medicine search ("Registered product")** always says "A verified market catalog is unavailable" locally, and will on prod until a verified PK catalog release is published. The code works (covered by `prescribing_market_catalog_test.sql`). This is the open P1-9 item: publish the DRAP release from `/platform/catalog-import`. The generic formulary dropdown below it still works.

## Verification

| Gate | Result |
|---|---|
| Web lint, token, PHI-log and brand gates | pass |
| Web unit tests | 241/241 pass |
| `next build` | pass |
| Playwright: `consultation`, `demo-polish`, `next-wave` diagnosis test, `reception-registration`, `patient-portal`, `medical-profile` | 15/15 pass on a freshly reset database. `next-wave.spec.ts:160` fails on `main` (stale label and catalog text, listed in the audit's baseline). The patch updates it and adds a check that the list opens with nothing pre-selected. |
| Migration on a full `supabase db reset` | applies cleanly after 347 |
| pgTAP | new `code_search_matches_codes_test.sql` 6/6; `terminology_test` 32/32, `asserter_integrity_test` 25/25 and `terminology_seed_test` 13/13 still pass |
| Flutter | **not run**: no Flutter SDK in this environment. Run `flutter analyze` and `flutter test` in CI. The Dart change is 6 lines copied from the lab analyte sheet. |

Evidence is in `evidence/`: before and after screenshots of the diagnosis search and the patient allergy search, the code-search results before and after, and the browser probe log.

Not checked: Chrome with a real saved autofill profile (a test browser has none). Chrome usually honours `autocomplete="off"` on these fields, but it has ignored it for address fields in the past, so a quick check at the reception desk is worth doing.
