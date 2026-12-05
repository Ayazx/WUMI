# WUMI — CURRENT STATE (vault, for another agent to continue)

**Date 2026-11-29.** Consolidated living snapshot. **Not** a replacement for `MEMORY.md`/`SESSION_STATE.md`/`LOGS.md` (root) or `vault/02_verification/VERIFIED_FACTS.md`. **No fabrication; NOT PRODUCTION; NOT COMMITTED; synthetic only; no PHI; no HIVE change; `wumi-health-launchpad` frozen read-only; `Desktop/Wumi` read-only.**

## Read first (for handoff)
1. `vault/02_verification/VERIFIED_FACTS.md` — **single truth.** 2. `vault/02_verification/FINANCIALS_VERIFIED.md` §3. 3. `MEMORY.md`,`SESSION_STATE.md`,`LOGS.md`. 4. `wumi-engineering-pack/WUMI-MASTER.md` (+ `wumi-engineering-pack/WUMI-MASTER.pdf`, sanitized copies, `wumi-engineering-pack/README.md`). 5. `wumi-platform/docs/{REMAINING,PRODUCT-READINESS-MASTER,constitution/01-CURRENT-STATE}`. 

## Product baseline
- **`wumi-platform`** `wumi-platform/apps/hospital-web`, main@**`e088a27`**; local supabase `:64321`/`:64322`. 
- **`wumi-health`** Flutter `main_dev`, main@**`e4ba776`**, `com.wumihealth.app.dev`, `android`+`ios`, local `:64321`/`:64322`. 
- **`wumi-health-launchpad`** `wumihealth.com`, **frozen read-only**. 
- **`wumi-hive`** main@**`6b88fb5`**, registry `:64330`, **separate + untouched + `af_ready:false`.** 
- local `:64322` product; `:64330` HIVE; no production; no commit. 

## What's done (verified)
**P-08 COMPLETE.** `/reception/register`,`clinic_admin`,`api_register_patient`,P-09,CNIC `^\d{13}$`,`normalizeCnic`,`not_*`,`invalid_cnic`,`cnic_matches_existing_record`,`already_active`,no merge,`ok=registered`,`sp.*`,`patient.register`,`p_request_id`. unit **31/31**,lint,build,e2e **4**;P-09 **11/11**. 
**P-12 backend 3.1 DONE + tested (local-only).** `20261126000199`,`20261126000200`,`20261126000201`,`patient_register`,`api_register_patient(p_request_id)`,`patient_registration_requests`,`idempotency_conflict`,encrypted claim,concurrency; pgTAP **13/13**. 
**`wumi-platform` reception→schedule→clinical Playwright 9/9.** `wumi-health` `flutter test test/core test/features/clinician` **+368**. 

## P-12 **NOT COMPLETE**
`patient_register_replay_test.dart` **`BLOCKED — TEST HARNESS`**. `AuthUnknownException`/`MissingPlugin`...`EmptyLocalStorage`,`gotrue curl 200`,`package:http` 400 no gotrue logs,`setSession`. Offline **partial** `patient_register`,`pendingSync`,`registerPatientOffline`. **Persistent restart + concurrency proven; NOT strict acceptance; no physical-device.** 

## Features P-01…P-10 done/partial; P-12 not. (`wumi-platform/docs/product-development`,`wumi-platform/docs/REMAINING`.)

## Boundaries (handoff)
`wumi-platform`+`wumi-health`; `:64322`;`:64330`; no prod; synthetic; no commits/branches/pushes; preserve working tree; `wumi-health-launchpad` frozen; `Desktop/Wumi` read-only; **no HIVE**; no RLS/auth/encryption/audit/identity weakening; no auto-merge; no PHI/secrets; no external cert; no fake clinical; P-12 `patient.register`+P-12 migrations **local-only**. 

## Blockers / open
P-12 `BLOCKED—TEST HARNESS`; `patient.register`+`20261126000199/00200/00201` not canonical-doc/not applied prod; physical-device; `wumi-platform/docs/REMAINING` `G-*`; **`$6.0M` locked vs `vault` cap TBD**; audit `$0` vs `$15K/$13K`+51/49+restatement; `wumi-health-launchpad/docs/BUILD_FACTS.md` absent; **root `MEMORY.md` `imcp_pat…` rotate**; P-06 external AI NOT authorized; HIVE live NOT activated. 

## Continue
Read `WUMI-MASTER.md`, pick smallest safe task. **Don't reopen P-12 auth cycle or claim P-12/P-12 green.**
