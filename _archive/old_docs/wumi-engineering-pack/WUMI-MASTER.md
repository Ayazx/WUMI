# WUMI — MASTER DOCUMENT (single source for co-founder + engineers)

**Generated 2026-11-29.** Demo-only/frozen product. **Synthetic only; no production; no real patient/PHI; nothing committed.** Sources untouched. This **does not invent**; it consolidates **verified** docs + current code/DB checks and marks everything NOT VERIFIED / NOT DOCUMENTED / UNRESOLVED. Cross-checks preserved. Copies live beside this in `wumi-engineering-pack/`; sources are `wumi-platform/docs`, `wumi-health/docs`, `wumi-health-launchpad/docs` (frozen), `wumi-hive/docs`, `vault`, root. 

**Authority order:** `vault/02_verification/VERIFIED_FACTS.md` (company truth; no fabrication; dead numbers excluded) > product docs > living `MEMORY/SESSION_STATE/LOGS`. Conflicts below flagged. **Ask/confirm anything in §OPEN QUESTIONS before relying on it.**

---

## 1. COMPANY

- **Name:** Wumi Health. **Category:** Pakistan-origin **digital health**: **clinic OS + patient-held, consent-governed, CNIC-anchored records + labs/pharmacy rails.** Pakistan first, MENA next. **Patient decides who sees what; denial always wins.** 
- **Brief:** `WUMI_Company_Brief.pdf` (15pp, plain English, no financials/refs/founder attribution). `wumi-health-launchpad/docs/CONTENT.md`,`DESIGN_SPEC.md`. Public `https://wumihealth.com`. **`wumi-health-launchpad` = separate frozen B2B marketing site (`wumihealth.com`); NOT the product; not modified.** 
- **Founders (confirmed):** **Muhammed Musa** Founder & CEO, Ph.D. CS, leads all engineering, **51%**; **Ayaz Ahmed Awan, MD** Co-founder, practicing physician, 12+ publications, founded MCORP, **49%**. Bootstrap **$20K** ($10K each); friends 15 yrs. 
- **Fundraise:** **$500K pre-seed SAFE**. **`AGENTS.md` locks $6.0M post cap (2026-08-26); `vault/.../FINANCIALS_VERIFIED.md` says cap TBD (prior $3.5M/$5.0M); `WUMI_Company_Brief.pdf` no financials. UNRESOLVED — confirm.** 
- **Verified truth source:** `vault/02_verification/VERIFIED_FACTS.md`; `FINANCIALS_VERIFIED.md` §3. **Dead numbers never resurrect.** 
- **`wumi-platform`** main @`e088a27`; **`wumi-health`** main @`e4ba776`; **`wumi-health-launchpad`** `wumihealth.com`; **`wumi-hive`** main @`6b88fb5`. 
- **NOT external interoperability certified; NOT clinical certification; NOT legal/compliance approval.**

## 2. PRODUCT SURFACES / TECH STACK

### `wumi-platform` — hospital **workstation** (web demo)
Next.js `apps/hospital-web`, `(shell)`, server actions, `@supabase`, `clinic_admin/doctor/nurse/...`, `wumi-platform/docs`. Routes `/`,`/reception`,`/reception/register`,`/schedule`,`/worklist`,`/queue`,`/patients`,`/visits`,`/lab`,`/pharmacy`,`/billing`,`/rails`,`/outbox`,`/merge`,`/operations`,`/sessions`,`/reception`... 
### `wumi-health` — **Flutter mobile** app (`main_dev`, `com.wumihealth.app.dev`, `android`+`ios`,`main_prod/staging`, flavor `dev`, `--dart-define-from-file=config/dev.json`, `SUPABASE_URL`,`SUPABASE_ANON_KEY`,`AppConfig`, `Supabase.initialize`, `supabase.auth.mfa`,`aal2`, `RegisterPatientScreen`,`ClinicianLookup`, encrypted `OutboxDatabase`,`OutboxReplayService`). 
### `wumi-health-launchpad` — **frozen public website** (`wumihealth.com`, Vercel; read-only here).
### `wumi-health` — **Supabase** backend `wumi-health`: Postgres **RLS**, `authz`, `SECURITY DEFINER` RPCs, `pgcrypto`, `CNIC blind-index + encrypt_phi`, audit, `auth.mfa`, `fhirVersion 4.0.1`, `patient.*`,`encounter.*`,`registry.*`,`hive`..., `npx supabase`. 

## 3. ARCHITECTURE (`wumi-platform/docs/constitution`, `wumi-platform/docs/architecture`, `wumi-hive`)

**`wumi-platform/docs/constitution/02-ARCHITECTURE/{SYSTEM-ARCHITECTURE,OFFLINE-FIRST-ARCHITECTURE}`.** `PLATFORM_MAP`,`DASHBOARD-*`,`OFFLINE-CONFLICTS`,`OUTBOX-API-BEHAVIOUR`,`OUTBOX-DB-CONCURRENCY`,`clinical/OFFLINE-CONFLICT-CLINICAL`. 

- **Server-authoritative DB; no client trust.** `SECURITY DEFINER SET search_path=''`, `REVOKE`, `GRANT`, **RLS**, `authz.is_active`,`has_permission`,`has_patient_access`,`not_authenticated`,`not_authorized`,`audit`. 
- **`wumi-health` Supabase `api_*` RPCs.** `api_register_patient`,`api_find_possible_patient_duplicates`,`api_open_patient_record`,`api_start_treatment_encounter`,`api_lookup_patient`,`api_claim_with_code`,`api_replay_outbox_write`,`api_mark_outbox_applied`,... 
- **Identity (canonical `api_register_patient`).** provider active + `encounter.write OR patient.register`; `invalid_cnic` `^\d{13}$`; `cnic_matches_existing_record`(unclaimed)/`already_active`(claimed); `cnic_blind_index`,`encrypt_phi`,`patient_identifiers` partial UNIQUE; `UNCLAIMED user_id=null`; `app_id`; `claim_path`,`claim_code`; `cnic_verification='unverified'`; **no auto-merge; no cross-facility id;** `not_*` `P0001`. `claim_code` hash-only. 
- **Roles.** `patient,clinic_admin,doctor,hospital_admin,lab_admin,lab_technician,nurse,pharmacist,super_admin`. `encounter.write`=**doctor,nurse**. `patient.register`(local-only)=`clinic_admin,doctor,hospital_admin,nurse,super_admin`. **NO `receptionist` `fm.role`.** patient not provider. `fm.role` validated `authz.is_known_role`. `user_permission_overrides`. 
- **Clinical access.** `encounter.write`+open treatment encounter + `has_patient_access`; **`api_open_patient_record`,`api_start_treatment_encounter`;** `not_authorized`; `aal2`. “record not open” until treatment/consent/break-glass. 
- **Audit/FHIR.** `authz.audit_log`,`hive.audit_log`, immutable; `hive.decisions`; `fhirVersion="4.0.1"`,`api_validate_fhir_export`,`api_export_fhir_bundle`. 
- **Offline (wumi-health mobile).** `OutboxEligibleOp`=`identity_edit,consent_grant,consent_revoke,medical_info_edit,patient_register`. **clinical/claim never queued.** `OutboxDatabase` `drift`,`ColumnCipher` AES-GCM keystore, encrypted `payload`, `idempotencyKey`,`operation`,`eligibleOp`,`attemptCount`,`retryAt`,`kOutboxMaxAttempts=6`,`recoverStrandedReplaying`,`dequeueNext`,`markDone`,`markFailed`,`markConflict`,`retryDeadLetter`,`discardDeadLetter`,`watchPendingCount`,`watchDeadLetter`. `OutboxReplayService` `replayCallback`,`connectivity`,`start`,`simulateOffline`,`_drain`. `baseVersion`. `api_replay_outbox_write`,`api_mark_outbox_applied`. **`patientRegister` replay branch (P-12, not canonical-registered).** 

## 4. P-08 PATIENT REGISTRATION PARITY (COMPLETE, P-08)

`wumi-platform` `/reception/register`. `clinic_admin`. same `api_register_patient`. `patient-registration.mjs` `normalizeCnic`,`normalizePhone`,`validateRegistration`. `Pending sync`/`Confirmed`/`Action required`. P-09 `api_find_possible_patient_duplicates`. `patient.register`. `p_request_id`. 
**Verified P-08:** unit **31/31**, lint 0, build PASS, Playwright **4 passed**, P-09 pgTAP **11/11**. P-08 `docs/product-development/08-PATIENT-REGISTRATION-PARITY`. 

## 5. P-12 PATIENT OFFLINE INTAKE (**NOT COMPLETE**; `BLOCKED — TEST HARNESS`; not claimed)

### Backend **3.1 DONE + tested (local-only)**
- `20261126000199_patient_register_permission.sql` `patient.register`. 
- `20261126000200_api_register_patient_idempotency.sql`. `p_request_id DEFAULT NULL`. `NULL`→canonical. set→`patient_registration_requests`. `UNIQUE(request_scope,request_key)`. scope=`api_register_patient:uid:facility:key`. `request_fingerprint`=sha256 normalized. `actor_uid`,`facility_id`,`status`,`patient_id`,`result`,`claim_code_cipher`,`created_at`,`updated_at`. same key+same→replay original `idempotent_replay=true`. same key+diff→`idempotency_conflict`. interrupted+retry→adopt. concurrent→one outcome. **`claim_code` `authz.encrypt_phi`; `patient_claim_codes` hash-only. RLS+revoked.** `authz.*` preserved. `api_register_patient_impl`. **auth+`invalid_cnic` before idempotency.** `patient_registration_idempotency_test` **13/13**. 
- `20261126000201_cnic_concurrent_on_conflict.sql`. `patient_identifiers` `ON CONFLICT (value_bidx) WHERE type='cnic'...DO NOTHING`+`cnic_matches_existing_record`. no partial. 
- **Concurrency (independent connections):** same key+identical→one; same key+diff→`idempotency_conflict`; diff key+same CNIC→one `registered`+`cnic_matches_existing_record`; no `23505`; no partial; no dup; no cross-facility. scripts `wumi-health/supabase/tests/patient_registration_concurrency*.sh`. 
- **`patient.register` + P-12 migrations LOCAL-ONLY; NOT production; NOT canonical-doc; NOT committed.**

### Offline **3.2 partial**
`OutboxEligibleOp.patientRegister`. `registerPatientOffline`. `requestId`. client UUIDv4 `Random.secure`. `p_request_id=idempotencyKey`. encrypted. `pendingSync`. `patient_register` replay branch (`api_register_patient`,`p_request_id`,NOT `api_replay_outbox_write`, verified outcome,`markConflict`,retryable,no PHI). `patient_register_outbox_test`+3,`patient_register_restart_test`(persistent restart + `recoverStrandedReplaying`)+1. 
**`patient_register_replay_test.dart` (real `SupabaseClient`,`OutboxReplayService`,`OutboxDatabase`, real local `api_register_patient`, no mock) `BLOCKED — TEST HARNESS`** `AuthUnknownException empty 400` + `MissingPlugin shared_preferences`→`EmptyLocalStorage`, `gotrue curl 200`, `package:http` 400 no gotrue logs, `setSession` fallback; **NOT PASS.** 
**NOT claimed:** no unmocked Flutter+Supabase E2E green; **no physical-device restart**; no app-termination `patientRegister` device test; strict P-12 acceptance **NOT MET**. 

## 6. FEATURES — `wumi-platform/docs/product-development/P-01…P-12`, `REMAINING`, `PRODUCT-READINESS-MASTER`, `constitution/01-CURRENT-STATE/CAPABILITY-MATRIX`, `docs/product-development/`

P-01 lab trust; P-02 lab safety/signing/unit; P-02a provisional; P-03 pharmacy ack; P-04a money; P-05 billing; P-07 FHIR R4; P-08 **complete**; P-09 duplicate; P-10 AI prompt registry; P-12 **not complete**; P-02 real Chief dispatch AF3-D; **P-06 external AI NOT authorized.** 

## 7. CLINICAL + IDENTITY + PRIVACY + SAFETY + COMPLIANCE

CNIC-anchored patient-held; consent `Denial always wins`; `has_patient_access`; `break-glass`; no merge; `cnic_verification=unverified`; `not_authorized`; `aal2`; **no PHI in logs; `wumi-platform` phi-logs gate**; `wumi-health` `CNIC`,`CNIC blind-index`,`encrypt_phi`,`PHI`,`G-26/G-27`; `PAT-05`; outbox no-PHI; **RLS/auth/encryption/audit NOT weakened**; `wumi-platform/docs/security`,`compliance`,`constitution/08-SECURITY-AND-PRIVACY`,`clinical/OFFLINE-CONFLICT-CLINICAL`,`CONTRAINDICATION-POLICY`. **No fake clinical outputs; no AI clinical certification; `wumi-platform/docs/constitution/06-ARTIFICIAL-INTELLIGENCE`.** 

## 8. HIVE (`wumi-hive`, **NOT product P-12; untouched; NOT for clinical**)

`wumi-hive` `docs/HIVE-ARCHITECTURE`,`autonomous-founder`,`af-implementation`,`31-DEMONSTRATION-AND-HANDOFF`. `wumi-hive-registry` **`:64330` separate; NOT `:64322`; `:64322` not touched; `af_ready:false`; AF NOT applied live; no HIVE change; no AF3-A/B/C/D/I; no unattended; `patient.register` NOT HIVE.** 

## 9. VERIFIED FACTS + FINANCIALS (`vault`, no fabrication)

`VERIFIED_FACTS`,`FINANCIALS_VERIFIED`,`UNKNOWN_FACTS_REGISTER`. **`FINANCIALS_VERIFIED` §3:** `$36K→$1.06M`, **peak ~$475K**, **EBITDA+ FY29**, churn 15→10→8, KSA FY27+, `$500K`,`24-30mo`,`45/25/20/10`, **dead numbers excluded.** `wumi-platform` `PRODUCT-READINESS-MASTER` `MASTER-008`. `wumi-health-launchpad` **no `docs/BUILD_FACTS.md`.** 

## 10. ENGINEERING + QA + CONSTITUTION

`wumi-platform/docs/constitution/*`,`REMAINING`,`docs/product-development`,`wumi-health/docs`,`wumi-health-launchpad`,`wumi-hive`. Build/`flutter analyze`,`flutter test`,`pgTAP`,`Playwright`,`npm run lint/build`. 

## 11. DEMO (`wumi-platform` `docs/DEMO`, my rehearsal, `wumi-hive` `31-DEMONSTRATION-AND-HANDOFF`)

**`wumi-platform` `:3100`** (`next start`, local `:64321`/`:64322`, `:64330` separate, kill `:3100`, `dev-totp.mjs`, 2FA, synthetic `Wumi@DevTest2026` local-only `clinic.admin@wumihealth.dev`/`doctor@wumihealth.dev`, `clinic_admin`,`aal2`, **no real PHI, no production**). reception→register→`ok=registered`→dup→schedule→clinician. **Playwright 9/9.** 
**`wumi-health` `:8088` + Android emulator `com.wumihealth.app.dev`.** `wumi-health`... `+368`. **`patient_register_replay_test` BLOCKED; P-12 NOT COMPLETE; no physical-device.** 
**Public `wumihealth.com` read-only** + Clinic sign-in→`wumi-workstation.vercel.app` **production NOT used.** 

## 12. BOUNDARIES

`wumi-platform`+`wumi-health`; local `:64322`; `:64330` separate; no prod; synthetic; no PHI; no commits/branches/pushes; preserve working tree; `wumi-health-launchpad` frozen; `Desktop/Wumi` read-only; no HIVE runtime; no RLS/auth/encryption/audit/identity weakening; no auto-merge; `wumi-platform/docs`,`wumi-health`,`wumi-health-launchpad`,`wumi-hive`,`vault`. 

---

## 13. CROSS-CHECK RESULTS (docs vs current code/DB; NOT every line re-read)

**Matches canonical:** `api_register_patient`,`api_find_possible_patient_duplicates`,`cnic_matches_existing_record`,`already_active`,`invalid_cnic`,`not_*`,`encounter.write`,`authz.is_active`,`has_permission`,`has_patient_access`,`cnic_blind_index`,`patient_identifiers`,CNIC `^\d{13}$`,no merge,`SECURITY DEFINER`,`search_path=''`,RLS,audit,`claim_code`,`app_id`,`claim_path`,`cnic_verification=unverified`,`UNCLAIMED`,`aal2`,`fhirVersion 4.0.1`,`P0001`,`:64322`,`:64330`,`OutboxEligibleOp`,`api_replay_outbox_write`,`api_mark_outbox_applied`,`baseVersion`,`kOutboxMaxAttempts=6`,`ColumnCipher`,`founder`/`chief` roles, `PRODUCT-READINESS`,`constitution`. 

**NOT yet in canonical docs (local-only additions; verify; not committed):**
1. `patient.register` + `20261126000199_patient_register_permission` (`encounter.write→encounter.write OR patient.register`; P-09; `encounter.write` unchanged doctor/nurse; no `receptionist` fm.role).
2. `p_request_id`+`patient_registration_requests`+`api_register_patient_impl`+`20261126000200_api_register_patient_idempotency`; `20261126000201_cnic_concurrent_on_conflict`; `patient_registration_idempotency_test`; concurrency scripts. 
3. `patientRegister`+`pendingSync`+`registerPatientOffline`; `patient_register_outbox_test`;`patient_register_restart_test`. 
4. **P-08 `/reception/register`+`patient.register`+`p_request_id`; P-12 NOT COMPLETE; `patient_register_replay_test` `BLOCKED — TEST HARNESS`; NOT in `wumi-platform/docs`.**
**`patient.register` doc hit only once; `p_request_id`/`patient_registration_requests` NOT in docs.** 

**Other gaps:** `wumi-health-launchpad/docs/BUILD_FACTS.md` **not present**; `wumi-health-launchpad` frozen; `wumi-hive/docs/...` HIVE not product; `vault` `cap TBD` vs `AGENTS $6.0M` conflict; `FINANCIALS_VERIFIED` legacy retired rows noted. 

**NOT claimed:** production; commits; physical-device; external cert; `P-12`; `patient_register_replay_test`; canonical `wumi-hive` `wake-lifecycle`... (HIVE section). 

## 14. OPEN QUESTIONS FOR CONFIRMATION (ask co-founder; NOT verified by me; do not assume)

1. **Funding:** `$500K SAFE`, **`$6.0M` locked vs `vault` cap TBD/$3.5M/$5.0M vs brief no financials.** Also bootstrap `$20K`+`$15K/$13K`+`$0 audit` conflict, Sep-2025 audit restatement, $0 equity vs 51/49. **RESOLVE.** 
2. **`wumi-platform/docs/REMAINING`** `G-*`, G-82 clinical sign-off, G-85, retention, production gaps. 
3. **P-12:** not complete; `patient.register`+`20261126000199/00200/00201`+`patient_register_replay_test` harness + `P-12` canonical-doc gap; `patientRegister`+`pendingSync`. **Confirm not accepted.** 
4. **Clinical/legal/AI:** no external cert; `cnic_verification=unverified`; NADRA seam; `not_authorized`; consent; break-glass; no AI provider; `P-06` not authorized; `fhirVersion` export not external exchange. 
5. **`wumi-health-launchpad`** frozen; `BUILD_FACTS.md` absent; **`MEMORY.md` has `imcp_pat_…` → rotate** (not printed; sanitized copy). 
6. **HIVE:** `wumi-hive` separate; not live; `af_ready:false`. 
7. Anything marked `UNKNOWN_FACTS`, `NOT VERIFIED`, `UNRESOLVED`, `LOCAL-ONLY`, `NOT COMMITTED`, `NOT PRODUCTION`. 

## SOURCES (pointers)
Root `WUMI_Company_Brief.pdf`,`MEMORY.md`,`SESSION_STATE.md`,`LOGS.md`,`AGENTS.md`,`CLAUDE.md`. `wumi-platform/docs/{PRODUCT-READINESS-MASTER,REMAINING,DEMO,architecture/*,constitution/**,clinical/*,security,compliance,decisions,interop,memory,product-development}`. `wumi-health/docs`. `wumi-health-launchpad/docs`. `wumi-hive/docs`. `vault/02_verification/*`. `docs/product-development/*`. 
**Full per-doc copy tree in `wumi-engineering-pack/`; sanitized; sources untouched.**
