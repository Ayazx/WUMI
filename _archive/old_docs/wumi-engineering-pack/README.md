# Wumi engineering pack (for co-founder)

Copies of all relevant **verified** architecture / engineering / concept / company docs. Source repos untouched. Synthetic/local only; **secrets redacted in these COPIES; nothing committed; no production; `wumi-health-launchpad` source read-only.**

## Contents
- `wumi-root/` — `WUMI_Company_Brief.pdf`, living `MEMORY/SESSION_STATE/LOGS`, `AGENTS/CLAUDE`. **`MEMORY.md` in source has an Instatic `imcp_pat_…` PAT; `imcp_pat_REDACTED` here. Rotate separately.**
- `wumi-platform-docs/` — `PRODUCT-READINESS-MASTER`, `REMAINING`, `DEMO`, `architecture/`, `constitution/00..13`, `clinical/`, `security`,`compliance`,`decisions`,`interop`,`memory`, `docs/product-development`.
- `wumi-health-docs/` — `STACK/REQUIREMENTS/DESIGN-SYSTEM/PRODUCT_GAP_ANALYSIS/UX-PATTERNS`.
- `wumi-health-launchpad-docs-readonly/` — frozen public site (`CONTENT/DESIGN_SPEC/DESIGN_SYSTEM/STRUCTURE/MOTION/AUTH_SETUP/DEMO_ACCESS_CONTROL`). **`docs/BUILD_FACTS.md` not present.** `.py`/`.pyc`/`.env` not copied.
- `wumi-hive-docs/` — `HIVE-ARCHITECTURE`, `autonomous-founder/`, `af-implementation/`, `docs/autonomous-founder/31-DEMONSTRATION-AND-HANDOFF.md`. **HIVE untouched.**
- `vault/` — `VERIFIED_FACTS`, `FINANCIALS_VERIFIED`, `UNKNOWN_FACTS_REGISTER`, etc. **Never fabricate; never resurrect dead numbers.**
- `product-development-and-root-docs/` — root `docs/product-development/*` (P-01…P-12, evidence logs). **`P-12 NOT COMPLETE`.**

## Single source of truth
`vault/02_verification/VERIFIED_FACTS.md`; `vault/02_verification/FINANCIALS_VERIFIED.md` §3. `wumi-platform` `PRODUCT-READINESS-MASTER`, `constitution`.

## Cross-check (docs vs current code/DB)
**Matches:** `api_register_patient`,`api_find_possible_patient_duplicates`,`cnic_matches_existing_record`,`already_active`,`invalid_cnic`,`not_*`,`encounter.write`,`authz.is_active`,`cnic_blind_index`,`patient_identifiers`,CNIC `^\d{13}$`,no merge,`SECURITY DEFINER`,RLS,audit,`fhirVersion 4.0.1`,`UNCLAIMED`,`claim_code`,`app_id`,`claim_path`,`cnic_verification=unverified`,`aal2`,`:64322`,`:64330`,`OutboxEligibleOp`.
**NOT yet in canonical docs (local-only, uncommitted additions; verify):**
1. `patient.register` + `20261126000199` (`api_register_patient`: `encounter.write`→`encounter.write OR patient.register`; P-09 too; `encounter.write` unchanged doctor/nurse; no `receptionist` fm.role).
2. `p_request_id` + `patient_registration_requests` + `api_register_patient_impl` + `20261126000200` (scoped key+sha256+replay+`idempotency_conflict`+encrypted `claim_code`,no-merge,authz-first); `20261126000201` (`ON CONFLICT` CNIC `cnic_matches_existing_record`,no partial).
3. `patientRegister` + `pendingSync` + `registerPatientOffline` (`wumi-health` outbox); `patient_register_replay_test.dart` **`BLOCKED — TEST HARNESS`**.
4. **P-08 `/reception/register` + `patient.register` + `p_request_id`. P-12 NOT COMPLETE.**
**Physical-device restart NOT verified. No production. No HIVE. No website change.**

## Boundaries
`:64322` local; `:64330` HIVE separate+untouched; no production migration/data; no commit; no PHI/secrets; `wumi-health-launchpad` frozen; `Desktop/Wumi` read-only; not claim external certification; no fake clinical.
