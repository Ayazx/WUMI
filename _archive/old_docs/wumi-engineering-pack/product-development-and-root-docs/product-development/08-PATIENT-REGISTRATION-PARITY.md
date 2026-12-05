# Patient registration parity (P-08)

Status: IMPLEMENTED — web receptionist registration, mobile workflow audited. Local dev DB only.

## Mobile audit (existing)
- `wumi-health/lib/features/clinician/lookup/presentation/register_patient_screen.dart`
- RPC: `api_register_patient` (`wumi-health/supabase/migrations/20260707000058_lookup_register_rpc.sql`)
- Repository `ClinicianLookupRepository.registerPatient`, errors, `PkPhone` normalization, local education strings, optional photo seam, progress indcator.

## Web implementation (new)
- `wumi-platform/apps/hospital-web/src/app/(shell)/reception/register/page.tsx`, `actions.ts`
- `wumi-platform/apps/hospital-web/src/lib/patient-registration.mjs`, `money.mjs` reused for roles, tokens from `src/app/globals.css`.
- Uses same RPC `api_register_patient`; server validation with `validateRegistration`; normalized with DB later.
- Possible-match warnings per P-09 on the receptionist page.

## Parity matrix
| Workflow | Mobile | Web | Status |
|---|---|---|---|
| Patient demographics/CNIC/phone/email/DOB/gender | yes | yes | parity |
| CNIC uniqueness | RPC | RPC | parity |
| Possible-duplicate warnings | no (new) | yes | web-only warning |
| Registration auth | doctor/clinic_admin | doctor/clinic_admin | parity |
| Duplicate handling | no auto-merge | no auto-merge | parity |
| Success navigation | practice list | reception dashboards | UX differs; both safe |

## Tests
- New: `wumi-platform/apps/hospital-web/scripts/patient-registration.test.mjs`
- New: `wumi-platform/apps/hospital-web/tests/reception-registration.spec.ts` (1 valid, 1 invalid)
- Existing identity pgTAP + FHIR validation pgTAP (P-07/P-09).

## Evidence
- `docs/product-development/p08-web-registration-log.log` (production build evidence: P08 specimen formats, validation rules).
- `docs/product-development/e2e-p08-reception-register.log` (Playwright, 2 tests).

## Limitations
- Patient photos from mobile not yet integrated on web; optional on mobile only.
- Web uses no automatic duplicate navigation; user selects manually.
