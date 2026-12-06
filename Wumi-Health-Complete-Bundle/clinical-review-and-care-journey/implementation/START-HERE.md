# Wumi Health OS implementation package

This package contains application and database changes, synthetic tests and a requirement-by-requirement delivery record. The full report program remains open. See `TRACEABILITY.csv` for the outcome and remaining work on each requirement. A verified status applies to the tested scope listed on that row. Rows with a working subset and outstanding acceptance checks retain those limits in the evidence column.

## Contents

- `patches/01-WUMI-V1.01.patch` contains backend migrations, Flutter code, synthetic dental fixtures and database tests.
- `patches/02-WUMI-Platform.patch` contains the provider and patient web implementation and browser tests.
- `TRACEABILITY.csv` covers the 70 workflows, 18 automation contracts and 18 clinical standards engineering requirements.
- `VERIFICATION.md`, `evidence/` and `screenshots/` contain validation results and the synthetic fixture evidence.
- `OPEN-ITEMS.md` identifies remaining product work, clinical decisions and named external dependencies.

## Apply to isolated branches

Use WUMI-V1.01 at `8ed58a6cd815ceecfc1023a1cc8b4cbfa56c3ccd` and WUMI-Platform at `81b950416f2f8e847815347206ca279ff52184d2`. Those branch tips matched GitHub at intake. WUMI `03610a11542c752956d2d165bc91c7bf47108dbb` and wumi-health-launchpad `baa73341e9c83eafbf1fd86505a1248299bd6754` were reviewed and did not receive patches.

```sh
git -C /path/to/WUMI-V1.01 -c core.whitespace=cr-at-eol am --keep-cr --3way /path/to/extracted/patches/01-WUMI-V1.01.patch
git -C /path/to/WUMI-Platform am --keep-cr --3way /path/to/extracted/patches/02-WUMI-Platform.patch
```

Apply all pending SQL in version order **before** building and starting new clients. Use a new local Supabase instance and the repository test configuration. A local database reset replaces local data. Use only a disposable synthetic instance. Load the baseline synthetic seed plus `supabase/dental-demo.seed.sql` when exercising the separate dental roles. Use authorized local app configuration and the repository test setup for synthetic sign-in. No app or repository was deployed or pushed during this run.

## Reproduce checks

- In provider web, install the pinned dependencies with `npm ci`. Run `npm run test:unit`, `npm run lint` with `WUMI_MIGRATIONS_DIR` pointing to the backend repository's migrations, and `npm run build`.
- In the backend, run the repository's PostgreSQL pgTAP suites against synthetic data. The focused suites include `appointment_rooming_test.sql`, `clinical_referrals_test.sql`, `dental_fitting_handoff_test.sql`, `inpatient_bed_operations_test.sql`, `lab_role_analytics_reconciliation_test.sql`, `lab_tat_and_critical_escalation_test.sql`, `mobile_consultation_commit_test.sql`, `patient_access_arrival_test.sql`, `prescribing_market_catalog_test.sql`, `rehabilitation_care_plans_test.sql`, and `structured_consultations_test.sql`.
- On Flutter, run `flutter pub get`, `dart analyze`, `flutter test` and the relevant release builds. The Linux Flutter test host needs a loadable `libsqlite3.so`. CI or an Android-capable environment is required for native device verification.
- For browser verification, set the test port and local Supabase environment as documented by the app, and run the consultation, lab report, patient booking and dental fitting specs. The dental spec is opt-in through `WUMI_TEST_DENTAL_HANDOFF=1`. The test helper accepts `WUMI_TEST_DB_CONTAINER` for a nondefault local DB container. The browser suite uses synthetic staff/portal roles.

Market catalog selection remains empty until an authorized product snapshot is installed. Rooming, rehab and inpatient functionality require appropriate scoped configuration and privileges. Verify the named limits in `OPEN-ITEMS.md` before use.
