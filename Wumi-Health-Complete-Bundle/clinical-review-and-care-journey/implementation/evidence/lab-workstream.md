# Laboratory implementation and evidence

## Implemented

- The shared LOINC catalog now distinguishes CBC without differential from CBC with automated differential. The baseline provides eight required core measurements, plus the two required automated differential measurements where applicable. Optional platelet and red cell indices and common differential results are available without assuming a particular analyzer measures them. Separate self-maps cover HbA1c, standalone hemoglobin, TSH, serum or plasma glucose and serum or plasma creatinine.
- Structured release checks required measurement values and configured units on the database. A partial structured panel cannot be released by adding a file. The authorized attachment-only workflow remains supported. Concurrent draft writes acquire the report lock and the draft RPC rejects changes after release.
- The audited laboratory report projection is constrained to the exact report, its order, patient, and accepting laboratory. It supplies released observations, valid attachments, specimen context, timestamps, and the decrypted conclusion. Attachments open from the private bucket via an audited ownership check and a short-lived signed URL.
- Web and Flutter laboratory users can open final narrative, structured and attachment reports. The web identifies a released report with no readable payload and prevents printing that state as a complete report. Flutter rehydrates draft attachments and opens final worklist rows in a separate read-only view.
- The audited order picker exposes the supported CBC variants and individual tests. Published measurements, labels, units, and old report history stay intact.

## Verification

- Database rollback suites: 183 passing assertions across 11 laboratory, attachment, interpretation, unit, release, notification, and ordering-provider suites. The tenant and rate-limit gates also passed their 18 assertions after the private draft writer moved into the authz schema. See the lab test logs in this directory.
- Web: 12 targeted Node tests pass. Scoped ESLint and TypeScript checks pass. Two new signed-in Playwright cases passed in the central browser run. They covered a narrative release and HbA1c entry and release. See integration-browser-initial.log. The separate lab-web-e2e.log is an interrupted duplicate runner and did not execute either case.
- Flutter: 75 lab tests pass. The analyzer passed for the lab code, localization, and updated Android integration scenario. The Android scenario now uses eight actual CBC results. Android execution is tracked by the integration owner rather than this workstream.
- The final migration also maps existing order menu entries for serum or plasma glucose and creatinine. The clean replay and integration evidence govern final acceptance.
- Sources for additions include the publisher's [automated CBC panel](https://loinc.org/58410-2), [automated differential panel](https://loinc.org/57021-8), [RDW-SD replacement identity](https://loinc.org/115742-9), [HbA1c](https://loinc.org/4548-4), [hemoglobin](https://loinc.org/718-7), [TSH](https://loinc.org/3016-3), [glucose](https://loinc.org/2345-7), and [creatinine](https://loinc.org/2160-0).

## Remaining scope and dependencies

- A performing laboratory must approve its analyzer or method crosswalk, eligibility rules, reference intervals, decision limits, and critical thresholds. The migrated baseline maps codes and units. It does not install generic ranges for these templates, activate analyzer integrations, or validate NGSP/IFCC conversion.
- This workstream supplies release completeness for the expanded templates and preserves the previous generic policy for existing unrelated panels. Facility-specific mandatory and conditional panels and lab-director catalog administration still need implementation.
- Existing legal and policy decisions about opening external artifacts, collecting specimens, correcting reports, and cross-site exchange still apply. Same-renderer parity for patient, clinician, FHIR and printed reports, site-defined release exceptions, and the entire analyzer/QC lifecycle remain separate verification or implementation items.
