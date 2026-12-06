# WAVE 13 — Frozen contracts (Track 0 output)

**Status:** FROZEN 2026-12-07 (PKT). Written by Track 0 after reading the code at the baseline HEADs.
**Rule:** after publication a signature, route or ownership changes only by amending this file (add a dated entry to §10) and telling the affected tracks. Where this file and `WAVE13-MASTER-PROMPT.md` disagree, **this file wins**; where this file and the code disagree, the code wins and the track records it.

Companion files in this folder: `AUDIT.md`, `GAP-REGISTER.csv`, `ORPHANS.csv`, `RESEARCH.md`, `RESEARCH-MATRIX.csv`, `CONCEPT-PROMISES.csv`, `TRACEABILITY-ADDITIONS.csv`, `T8-WORK-PACKAGES.md`, `inventory/` (mechanical inventory), `scripts/wave13/inventory.py` (reproduces it).

---

## 0. Baselines re-checked (2026-12-06, 20:00 UTC)

| Repo | Prompt says | Found | Match |
|---|---|---|---|
| WUMI-V1.01 | `3541a27` | `3541a27` "Autonomous automation workers for A04, A09, A11, A12, A14, A18" | yes |
| WUMI-Platform | `7fa51d8` | `7fa51d8` "Add automation worker monitor at /operations/automations" | yes |
| WUMI | `67aeb5c` | `67aeb5c` "chore(wave12): integrate all 4 tracks …" | yes |
| Newest migration | `…000260_clinical_vocabulary_and_autocomplete.sql` | same (257 migration files, 154 pgTAP files) | yes |

Inventory at baseline (from `scripts/wave13/inventory.py`): 191 tables, 392 `public.api_*` RPCs (344 called from web or Flutter), 79 web `page.tsx` routes, 104 Flutter route names.

---

## 1. Migration numbers (unchanged from the prompt)

| Track | File | Notes |
|---|---|---|
| T1 | `supabase/migrations/20261207000261_patient_onboarding_branch.sql` | Also creates the **wave-13 prelude** (§2) first. |
| T2 | `…/20261207000262_patient_health_history_intake.sql` | Starts with the verbatim prelude. |
| T3 | `…/20261207000263_solo_practice_onboarding.sql` | Starts with the verbatim prelude. |
| T4 | `…/20261207000264_public_care_directory.sql` | Starts with the verbatim prelude. |
| T5 | `…/20261207000265_symptom_navigator.sql` | Starts with the verbatim prelude. |
| T6 | `…/20261207000266_lab_discovery_and_booking.sql` | Starts with the verbatim prelude. |
| T8 | `…/20261207000267_wave13_p0_remediation.sql` | Name fixed now. Starts with the verbatim prelude. |

Before writing, run `ls supabase/migrations | tail -3`. If any number is taken, renumber the whole block upward keeping this order and amend §10.

---

## 2. Wave-13 shared prelude (frozen SQL, identical in every wave-13 migration)

Tracks build in parallel on separate branches, so no track may depend on another track's migration being present. Shared plumbing therefore lives in one **idempotent** prelude that every wave-13 migration starts with, byte-for-byte. Re-running it is a no-op. Only T8 may change it, by amending this section.

```sql
-- ── wave-13 prelude v1 (frozen in WAVE13-CONTRACTS.md §2; do not edit in a track) ──
CREATE TABLE IF NOT EXISTS authz.feature_flags (
  key         text PRIMARY KEY CHECK (key ~ '^[a-z][a-z0-9_]{2,62}$'),
  enabled     boolean NOT NULL DEFAULT false,
  description text NOT NULL CHECK (length(btrim(description)) BETWEEN 5 AND 300),
  updated_by  uuid REFERENCES auth.users(id),
  updated_at  timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE authz.feature_flags ENABLE ROW LEVEL SECURITY;
ALTER TABLE authz.feature_flags FORCE ROW LEVEL SECURITY;
REVOKE ALL ON authz.feature_flags FROM PUBLIC, anon, authenticated;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'feature_flags_audit') THEN
    CREATE TRIGGER feature_flags_audit AFTER INSERT OR UPDATE OR DELETE ON authz.feature_flags
      FOR EACH ROW EXECUTE FUNCTION authz.audit_row();
  END IF;
END $$;

CREATE OR REPLACE FUNCTION authz.feature_enabled(p_key text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT COALESCE((SELECT f.enabled FROM authz.feature_flags f WHERE f.key = p_key), false);
$$;
REVOKE ALL ON FUNCTION authz.feature_enabled(text) FROM PUBLIC, anon, authenticated;

-- Rate limit usable by anon callers (authz.rate_limit raises not_authenticated when auth.uid() is NULL).
CREATE TABLE IF NOT EXISTS authz.public_rate_limit_counters (
  actor_key     text NOT NULL,           -- 'uid:<uuid>' or 'anon:<sha256 hex of client key>' or 'anon:*'
  bucket        text NOT NULL,
  window_start  timestamptz NOT NULL,
  attempt_count integer NOT NULL DEFAULT 0,
  PRIMARY KEY (actor_key, bucket, window_start)
);
ALTER TABLE authz.public_rate_limit_counters ENABLE ROW LEVEL SECURITY;
ALTER TABLE authz.public_rate_limit_counters FORCE ROW LEVEL SECURITY;
REVOKE ALL ON authz.public_rate_limit_counters FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION authz.rate_limit_public(
  p_bucket text, p_client_key text, p_limit integer, p_window_seconds integer, p_anon_global_limit integer
) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_uid uuid := (SELECT auth.uid());
  v_window timestamptz := to_timestamp(floor(extract(epoch FROM now()) / p_window_seconds) * p_window_seconds);
  v_key text;
  v_count integer;
BEGIN
  IF v_uid IS NOT NULL THEN
    v_key := 'uid:' || v_uid::text;
  ELSE
    -- shortcut: the client key is caller-supplied (the Next.js server passes a hashed IP); a caller who rotates it
    -- is still bounded by the anon-global ceiling below. Upgrade to an edge limiter if abuse appears.
    v_key := 'anon:' || encode(extensions.digest(COALESCE(NULLIF(btrim(p_client_key), ''), 'none'), 'sha256'), 'hex');
    INSERT INTO authz.public_rate_limit_counters AS c (actor_key, bucket, window_start, attempt_count)
    VALUES ('anon:*', p_bucket, v_window, 1)
    ON CONFLICT (actor_key, bucket, window_start) DO UPDATE SET attempt_count = c.attempt_count + 1
    RETURNING attempt_count INTO v_count;
    IF v_count > p_anon_global_limit THEN RAISE EXCEPTION 'rate_limited' USING ERRCODE = 'P0001'; END IF;
  END IF;
  INSERT INTO authz.public_rate_limit_counters AS c (actor_key, bucket, window_start, attempt_count)
  VALUES (v_key, p_bucket, v_window, 1)
  ON CONFLICT (actor_key, bucket, window_start) DO UPDATE SET attempt_count = c.attempt_count + 1
  RETURNING attempt_count INTO v_count;
  IF v_count > p_limit THEN RAISE EXCEPTION 'rate_limited' USING ERRCODE = 'P0001'; END IF;
END;
$$;
REVOKE ALL ON FUNCTION authz.rate_limit_public(text, text, integer, integer, integer) FROM PUBLIC, anon, authenticated;
-- ── end wave-13 prelude v1 ──
```

- Each track seeds **only its own** flag rows (§6) with `INSERT … ON CONFLICT (key) DO NOTHING`, default `enabled = false` unless §6 says otherwise.
- `authz.feature_flags` and `authz.public_rate_limit_counters` are in the `authz` schema, so the public-schema audit gate does not see them; the prelude attaches the audit trigger to `feature_flags` and the counters are deliberately unaudited (same rationale as `public.rate_limit_counters`).
- The operator UI and RPCs for flags are T8's (§3.8).

---

## 3. RPC contracts

### 3.0 Conventions every track follows

- Every RPC: `LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''`, `REVOKE ALL … FROM PUBLIC, anon`, explicit `GRANT EXECUTE` to the roles listed. Writes take `p_request_id uuid` and are idempotent on `(auth.uid(), p_request_id)` (pattern: `authz.patient_booking_requests` in `…0241`). Edits take `p_base_version int` and refuse `version_conflict` (pattern: `…0192`).
- Authenticated reads call `authz.rate_limit('<bucket>', n, window)`. Anon-callable reads call `authz.rate_limit_public(...)` (§2). Writes on tables with the `authz.rate_limit_write()` trigger are covered by it.
- **Naming trap (read this):** in the existing schema, `organization_id` on `practitioner_availability`, `appointments`, `authz.dental_enabled_facilities` and in `api_book_patient_appointment(p_organization_id …)` / `api_get_available_slots` **references `public.facilities(id)`**, not `public.organizations(id)`. `public.organizations` is the newer group entity (`…0207`, linked by `facilities.organization_id`). New wave-13 columns say `facility_id` or `org_group_id` explicitly; never `organization_id`.
- Refusals: `RAISE EXCEPTION '<code>' USING ERRCODE = 'P0001'`. Every new code is listed below, added by its track to `hospital-web/src/lib/errors.ts` (append-only block marked `// wave13:T<n>`) and to the `01-DATABASE-AND-API-STANDARDS.md §6` table (T8 consolidates the doc edit in one commit from the codes listed here). Reused codes keep their existing meaning: `not_authenticated`, `not_authorized`, `rate_limited`, `invalid_argument`, `version_conflict`.
- Returned JSON uses `snake_case` keys. Enumerated strings are lower-case `snake_case`.
- No PHI in refusal messages, URLs or logs. CNIC/B-form never appears in a URL or return payload except the existing masked form.

### 3.1 T1 — Patient entry branch and safe record claim

New table `authz.patient_onboarding_state` exactly as the prompt §6.3, plus `version int NOT NULL DEFAULT 1`. New table `authz.claim_assist_requests` (`id`, `user_id`, `patient_id`, `kind` (`'in_person' | 'otp'`), `status` (`'pending' | 'completed' | 'cancelled' | 'expired'`), `facility_id` NULL until reception completes, `otp_hash bytea`, `otp_expires_at`, `otp_attempts int`, `completed_by`, `evidence jsonb` (no PHI: `{ "documents_seen": ["cnic_original" | "b_form" | "passport"], "photo_match": bool }`), `request_id`, timestamps). Internal `authz.link_account_to_patient(p_uid uuid, p_patient_id uuid, p_method text, p_evidence jsonb)` reproduces the exact link writes of `api_claim_with_code` (`…0042` lines 81–95: `patients.user_id`, code status, audit row) and is used by the OTP and in-person paths. **`api_claim_with_code` / `api_probe_unclaimed_record` bodies stay untouched**; a pgTAP test asserts the patient row ends identical whichever path linked it.

| RPC | Args | Returns | Grants | Refusals |
|---|---|---|---|---|
| `api_get_my_onboarding_state` | `()` | `{ status, entry_answer, path, patient_id, has_patient_row, has_minimum_identity, intake_status, pending_claim_assist: null \| {kind, status}, next_step, version }` | authenticated | — |
| `api_set_onboarding_answer` | `(p_entry_answer text, p_base_version int, p_request_id uuid)` | state object as above | authenticated | `invalid_entry_answer`, `illegal_onboarding_transition`, `version_conflict` |
| `api_choose_onboarding_path` | `(p_path text, p_base_version int, p_request_id uuid)` | state object | authenticated | `invalid_onboarding_path`, `illegal_onboarding_transition`, `minimum_identity_required`, `version_conflict` |
| `api_find_clinic_record` | `(p_identifier text, p_request_id uuid)` | `{ result: 'match' \| 'no_match', patient_id?, masked?: { initials, birth_year, masked_identifier } }` — wraps `api_probe_unclaimed_record`; **`rate_limited`, not found and already-claimed all return `{ result: 'no_match' }`** (the existing probe raises a distinct `rate_limited`; the wrapper catches it, still writes the probe's audit row, and records `not_me`/attempt metadata in onboarding state) | authenticated | `invalid_identifier` (format only, checked before any lookup) |
| `api_mark_record_not_me` | `(p_patient_id uuid, p_request_id uuid)` | `{ recorded: true }` (audited; never reveals anything) | authenticated | — |
| `api_request_claim_otp` | `(p_patient_id uuid, p_request_id uuid)` | `{ result: 'sent', phone_hint: '••• •• 47', expires_at }` or `{ result: 'unavailable', next: 'in_person' }` | authenticated | `rate_limited` (only after a code was sent; first call never distinguishes) |
| `api_claim_with_otp` | `(p_patient_id uuid, p_code text, p_request_id uuid)` | `{ linked: true, patient_id }` or `{ linked: false, status: 'invalid_code' \| 'locked_admin_review' }` | authenticated | `otp_expired` |
| `api_request_in_person_claim` | `(p_patient_id uuid, p_request_id uuid)` | `{ claim_assist_id, status: 'pending', what_to_bring: ['cnic_original' …] }` | authenticated | — |
| `api_list_pending_in_person_claims` | `(p_facility_id uuid, p_cursor text, p_limit int)` | `{ items: [{ claim_assist_id, patient_id, app_id, display_name_masked, requested_at }], next_cursor }` — only patients whose unclaimed record's `managing_organization` = `p_facility_id` or who have an appointment there | authenticated (reception, clinic_admin) | `not_authorized` |
| `api_complete_in_person_claim` | `(p_claim_assist_id uuid, p_facility_id uuid, p_evidence jsonb, p_request_id uuid)` | `{ linked: true, patient_id }` | authenticated (reception, clinic_admin; aal2 per existing reception rules) | `claim_assist_not_pending`, `evidence_required`, `not_authorized` |

- `next_step` enum (frozen; web and Flutter render from it): `answer_entry_question`, `find_record`, `confirm_match`, `claim_with_code`, `claim_with_otp`, `claim_in_person_pending`, `choose_path`, `minimum_identity`, `intake`, `deferred_waiting_for_visit`, `done`.
- OTP path is **`[DESIGN ONLY]`** at baseline: reception stores `patients.phone` normalised but never verifies it (`…0199` `api_register_patient`), and there is no SMS adapter (WhatsApp sending is blocked on Meta activation). Build the RPCs behind flag `claim_otp` (off). With the flag off or no verified phone, `api_request_claim_otp` returns `{ result: 'unavailable', next: 'in_person' }`. T1 adds `patients.phone_verified_at timestamptz` and `phone_verified_method text` (NULL for all existing rows) so a later wave can verify at the desk.

### 3.2 T2 — Health-history intake and reconciliation

Sections (frozen keys, in order): `about_you`, `emergency_contact`, `allergies`, `medications`, `conditions`, `procedures`, `hospital_stays`, `family_history`, `lifestyle`, `womens_health`, `vaccinations`, `access_needs`, `care_preferences`, `documents`, `review`.

Storage decisions (frozen):
- Allergies and conditions **reuse** `public.allergy_intolerances` / `public.conditions` (`asserter='patient'`) and the existing web RPCs `api_add_my_asserted_fact`, `api_update_my_asserted_fact`, `api_delete_my_asserted_fact` (already used by `/patient/medications`). The prompt's claim that the web has no equivalent is wrong; see AUDIT §2.1.
- Hospital stays go in `public.procedures` with `category = 'hospital_admission'` (reuse, no new table).
- Lifestyle goes in **new `public.social_history_entries`** keyed by frozen item keys (`tobacco_smoked`, `smokeless_tobacco`, `shisha`, `alcohol`, `physical_activity`, `diet_pattern`, `sleep`, `occupation`), each with `answer` (`'current' | 'former' | 'never' | 'unknown' | 'prefer_not_to_say'`), optional structured detail jsonb, and `loinc_code` NULL unless Track 0 research cites the code (RESEARCH.md Q3). No invented codes.
- Women's health goes in `public.social_history_entries`-style rows in a **new `public.reproductive_history_entries`** (items `pregnancy_status`, `lmp`, `gravida`, `para`, `contraception`, `menopause`), sensitive by default (Vault protected).
- Vaccinations: `public.patient_immunizations` gains `asserter text NOT NULL DEFAULT 'practitioner' CHECK (asserter IN ('patient','practitioner'))`, `verification_status` (same enum as allergies), and `facility_id`/`recorded_by` become nullable **only when** `asserter='patient'` (CHECK). `administered_on` may be NULL only for `asserter='patient'` with `date_precision = 'unknown'`.
- New tables: `public.medication_statements`, `public.procedures`, `public.family_member_history`, `public.social_history_entries`, `public.reproductive_history_entries`, `public.patient_access_needs`, `authz.patient_intake_progress`, `public.patient_intake_submissions` — columns as the prompt §7.3 plus `version int`.

| RPC | Args | Returns | Grants | Refusals |
|---|---|---|---|---|
| `api_get_my_intake` | `(p_patient_id uuid DEFAULT NULL)` (NULL = self; a dependent's id when the caller is an active proxy) | `{ patient_id, sections: [{ key, status, version, updated_at, payload }], submitted_at, mode }` | authenticated | `not_authorized` |
| `api_get_patient_intake` | `(p_patient_id uuid, p_facility_id uuid)` | same shape, staff view; audited read; `has_patient_access` | authenticated (clinical, reception for deferred patients only) | `not_authorized` |
| `api_save_intake_section` | `(p_patient_id uuid, p_section text, p_payload jsonb, p_base_version int, p_request_id uuid)` | `{ section, status, version }` | authenticated | `invalid_section`, `invalid_section_payload` (with `detail` key path), `version_conflict`, `not_authorized`, `uncoded_entry_requires_description` |
| `api_set_intake_section_status` | `(p_patient_id uuid, p_section text, p_status text, p_request_id uuid)` (`skipped` \| `declined`) | `{ section, status }` | authenticated | `invalid_section`, `invalid_status` |
| `api_submit_intake` | `(p_patient_id uuid, p_mode text, p_share_with_future_providers boolean, p_request_id uuid)` | `{ submission_id, submitted_at, sections_completed int }` | authenticated | `invalid_mode`, `minimum_identity_required` |
| `api_reconcile_reported_fact` | `(p_table text, p_row_id uuid, p_action text, p_correction jsonb, p_facility_id uuid, p_request_id uuid)` | `{ action, practitioner_row_id?: uuid }` | authenticated (doctor, nurse with chart access) | `invalid_reconcile_table`, `invalid_reconcile_action`, `not_patient_reported`, `not_authorized` |
| `api_list_patient_reported_history` | `(p_patient_id uuid, p_facility_id uuid, p_since timestamptz DEFAULT NULL)` | `{ sections: [{ key, items: [{ table, row_id, summary, verification_status, new_since_last_visit, confirmed_by?, confirmed_at? }] }] }` | authenticated (clinical) | `not_authorized` |
| `api_list_deferred_intakes` | `(p_facility_id uuid, p_cursor text, p_limit int)` | `{ items: [{ patient_id, app_id, display_name, appointment_id?, appointment_start?, arrived_at?, intake_progress_pct }], next_cursor }` | authenticated (reception, nurse, clinic_admin) | `not_authorized` |

- `p_table` allow-list: `allergy_intolerances`, `conditions`, `medication_statements`, `procedures`, `family_member_history`, `social_history_entries`, `reproductive_history_entries`, `patient_immunizations`, `patient_access_needs`.
- `confirm` creates a **new** `asserter='practitioner'` row linked by `derived_from_reported_id` and sets the patient row's `verification_status='confirmed'`; it never edits the patient's own fields.
- Proxy writes go through the existing `authz.family_proxy_writers` mechanism (`…0220`).

### 3.3 T3 — Solo-practice specialist registration and verification

Frozen design decisions (from code reading; see AUDIT §2.4):
- **Role model:** coarse role stays a single row per user (`authz.user_coarse_roles` PK is `user_id`), so the practitioner's coarse role is `doctor` (dentists are `doctor` too; `authz.valid_roles` has no dentist role and `authz.on_signup()` accepts `requested_role='doctor'`). At the solo facility the practitioner gets **one** `facility_memberships` row with role `doctor`, plus **facility-scoped `authz.user_permission_overrides` grants** for the practice-admin permissions (availability, staff invites, branding, billing setup). Do **not** create a second membership row (`clinic_admin`) at the same facility: `authz.has_permission` picks one membership row with `LIMIT 1` and no role ordering, so two rows give non-deterministic permissions.
- **Practice record:** `public.organizations.kind text NOT NULL DEFAULT 'facility_group' CHECK (kind IN ('facility_group','solo_practice'))`; replace `legal_registration_no NOT NULL` with `CHECK (kind = 'solo_practice' OR legal_registration_no IS NOT NULL)`. Facility `type` = `'clinic'` (medical) or `'dental'` (dental) and dental also inserts `authz.dental_enabled_facilities (organization_id = facility id)`.
- **Credential documents** cannot use `public.attachments` (its `patient_id` is NOT NULL and it lives in the patient `reports` bucket). T3 creates a private storage bucket `practitioner-credentials` and table `authz.practitioner_credential_documents (id, verification_request_id, kind ('pmdc_certificate'|'degree'|'specialty_certificate'|'cnic_front'|'cnic_back'|'practice_photo'), storage_path, sha256, mime, size_bytes, uploaded_by, created_at)`. Readable only by the submitter and super-admins via RPC-issued signed URLs.
- **Public photo:** stored in a public bucket `directory-public` at `practitioners/<practitioner_id>/<random uuid>.webp`; `practitioner_profiles.photo_path text` (not an attachment id). shortcut: a published photo URL stays fetchable by anyone who kept it after unpublish; it is non-PHI and chosen for publication; upgrade to signed URLs if moderation needs takedown.
- **Dental specialty set** (frozen; derived codes from `authz.pmdc_specialty_code`, verify against the live catalogue in pgTAP): `family-dentistry`, `operative-dentistry`, `oral-oral-and-maxillofacial-surgery`, `orthodontics`, `periodontology`, `prosthodontics`. A `practice_type='dental'` submission must claim at least one of these; a `'medical'` submission must claim at least one bookable non-dental code.
- **PMDC identifier system URI** (frozen): `urn:wumi:pmdc-registration` until PMDC publishes a URI. Value is the registration number as printed.
- **Verification states:** `submitted → in_review → (needs_info ↔ in_review) → approved | rejected`; `approved → suspended | expired`; `suspended → approved` (reinstate, needs new evidence). Reviewer ≠ submitter (CHECK, like `lab_analyzer_policies.approved_by <> proposed_by`). Two-person approval: default **off** (`practitioner_two_person_approval` flag), see D-4.
- **Pending applicants and the shell gate:** `(shell)/layout.tsx` redirects any non-super-admin with no facility membership to `/patient`. A pending applicant has no membership, so credential submission and the waiting state live in a new route group `app/(onboarding)/` (§4), not in `(shell)`.

| RPC | Args | Returns | Grants | Refusals |
|---|---|---|---|---|
| `api_get_my_practitioner_onboarding` | `()` | `{ status: 'not_started' \| verification status, practice_type, request_id?, missing: [..], submitted_at?, decision_reason?, practice: { org_group_id, facility_id }?, setup_checklist: [{ key, done }], profile_publish_status? }` | authenticated | — |
| `api_create_credential_upload_target` | `(p_kind text, p_mime text, p_size_bytes bigint, p_request_id uuid)` | `{ document_id, bucket, path, expires_at }` | authenticated (pending `doctor` request only) | `invalid_document_kind`, `file_too_large`, `unsupported_mime`, `not_pending_practitioner` |
| `api_submit_practitioner_verification` | `(p_payload jsonb, p_request_id uuid)`; payload keys: `practice_type`, `pmdc_registration_no`, `registration_category`, `name_on_register`, `cnic` (blind-indexed then discarded), `specialties: [{ code, qualification: { degree, institution, year }, certificate_document_id }]`, `document_ids: [..]` | `{ verification_request_id, status: 'submitted' }` | authenticated | `not_pending_practitioner`, `specialty_required`, `specialty_not_bookable`, `dental_specialty_required`, `medical_specialty_required`, `qualification_evidence_required`, `invalid_registration_number`, `duplicate_open_request` |
| `api_list_practitioner_verifications` | `(p_status text, p_cursor text, p_limit int)` | `{ items: [{ id, submitted_at, practice_type, name_on_register, pmdc_registration_no, specialty_codes, status, age_hours }], next_cursor }` | authenticated (super_admin, aal2) | `not_authorized`, `aal2_required` |
| `api_get_practitioner_verification` | `(p_id uuid)` | full request incl. signed document URLs (5 min) and evidence history | authenticated (super_admin, aal2) | same |
| `api_review_practitioner_verification` | `(p_id uuid, p_decision text, p_evidence jsonb, p_reason text, p_request_id uuid)`; decisions `start_review`, `request_info`, `approve`, `reject`, `suspend`, `reinstate`; evidence `{ register_checked_at, register_url, register_screenshot_document_id, registration_status_seen, registration_valid_until (date read off the register; becomes `expires_at`), name_and_father_name_match: bool, specialties: [{ code, verified: bool, qualification_seen }], attestation: true }` | `{ status, provisioned?: { org_group_id, facility_id, practitioner_id } }` | authenticated (super_admin, aal2) | `not_authorized`, `aal2_required`, `self_review_forbidden`, `evidence_required`, `no_verified_specialty`, `invalid_decision`, `illegal_verification_transition`, `reason_required` |
| `api_update_my_practitioner_profile` | `(p_payload jsonb, p_base_version int, p_request_id uuid)` | `{ version, publish_status }` | authenticated (approved practitioner) | `version_conflict`, `invalid_profile_field`, `prohibited_claim` (copy blocked by a word list built from PMDC Code of Ethics reg. 31: no superlatives such as "best" or "No. 1", no success rates, no comparisons, no testimonials; and "specialist" only for PMDC-verified specialties, reg. 8(2)) |
| `api_set_my_practice_details` | `(p_payload jsonb, p_base_version int, p_request_id uuid)`; `{ practice_name, address: { line1, area, city, province, map_pin? }, consultation_modes, fee_minor, fee_currency, show_fee, services: [..], booking_mode }` | `{ version }` | authenticated (approved practitioner of that practice) | `version_conflict`, `invalid_practice_field` |
| `api_submit_profile_for_publication` | `(p_request_id uuid)` | `{ publish_status: 'pending_review' }` | authenticated | `profile_incomplete` (with `missing` list), `practitioner_not_verified` |
| `authz.sweep_expiring_practitioner_credentials` | `(p_dry_run boolean)` | `{ warned_60, warned_30, warned_7, expired, unpublished }` | worker only (`automation_worker_runs` pattern, advisory lock) | — |

- Hours: the web has **no availability editor today** (`api_upsert_availability_template`, `api_get_availability_editor` are called only from Flutter). T3's setup wizard builds the web hours step on those existing RPCs; it does not add new availability RPCs.
- Suspension effects (frozen): `practitioners.active=false`, all `practitioner_availability.active=false` for that practitioner, profile `publish_status='suspended'`; existing appointments untouched; patient appointment views show the notice via `api_get_appointment_labels` gaining `practitioner_notice` (T3 extends the label RPC output additively).

### 3.4 T4 — Public directory and profiles

Public RPCs are granted to `anon, authenticated`, return only allow-listed keys, and call `authz.rate_limit_public(bucket, p_client_key, 120, 60, 3000)`. The Next.js server passes `p_client_key = sha256(client IP + daily salt)`; browsers never call these RPCs directly (pages are server-rendered). Every listing requires `publish_status='published'`, a verified practitioner/facility, `practitioners.active`, and (for practitioners) an `approved` and unexpired verification.

| RPC | Args | Returns | Grants | Refusals |
|---|---|---|---|---|
| `api_public_search_care` | `(p_query text, p_specialty_code text, p_city text, p_kind text, p_mode text, p_gender text, p_language text, p_available_within_days int, p_cursor text, p_limit int, p_client_key text)` | `{ items: [card], next_cursor }`; card keys **exactly** `kind, slug, display_name, title, photo_url, specialties: [{code, display}], practice_name, area, city, fee: { amount_minor, currency } \| null, consultation_modes, languages, next_available: 'today' \| 'tomorrow' \| 'this_week' \| 'later' \| null, verification: { pmdc_verified: bool, pmdc_registration_no: text, verified_on: date } \| null (registration number shown with "checked on <date>" and a link to pmdc.pk, RESEARCH Q6), practice_label: 'solo_practice' \| null` | anon, authenticated | `invalid_argument`, `rate_limited` |
| `api_public_get_practitioner` | `(p_slug text, p_client_key text)` | profile keys: card keys + `bio, qualifications: [{ degree, institution, year }], affiliations: [{ kind, slug, name, area, city }], years_in_practice, booking: { practitioner_id, facility_ids: [..] }` | anon, authenticated | `listing_not_found` (same for unpublished/suspended/missing) |
| `api_public_get_facility` | `(p_slug text, p_client_key text)` | `kind, slug, name, description, photos, services, hours, address: { area, city, province }, map_pin?, appointment_phone?, departments?, practitioners: [card]` | anon, authenticated | `listing_not_found` |
| `api_public_get_slots` | `(p_practitioner_id uuid, p_facility_id uuid, p_from date, p_to date, p_client_key text)` | `{ days: [{ date, slots: [{ start, end }] }] }` (no booking or patient data) | anon, authenticated | `listing_not_found`, `invalid_argument` (window > 14 days) |
| `api_list_directory_moderation` | `(p_status text, p_kind text, p_cursor text, p_limit int)` | `{ items: [{ kind, id, name, submitted_at, verification_summary }], next_cursor }` | authenticated (super_admin, aal2) | `not_authorized`, `aal2_required` |
| `api_publish_listing` | `(p_kind text, p_id uuid, p_decision text, p_reason text, p_evidence jsonb, p_request_id uuid)`; decisions `publish`, `unpublish`, `reject` | `{ publish_status }` | authenticated (super_admin, aal2) | `not_authorized`, `aal2_required`, `evidence_required` (facility publish needs licence evidence, see RESEARCH Q5), `practitioner_not_verified`, `reason_required` |
| `api_update_facility_public_profile` | `(p_facility_id uuid, p_payload jsonb, p_base_version int, p_request_id uuid)` | `{ version, publish_status }` | authenticated (clinic_admin/hospital_admin/lab_admin of that facility, or solo practitioner with override) | `version_conflict`, `prohibited_claim`, `not_authorized` |
| `api_submit_facility_for_publication` | `(p_facility_id uuid, p_request_id uuid)` | `{ publish_status: 'pending_review' }` | same | `profile_incomplete` |

- New table `public.facility_public_profiles` (facility_id PK, slug unique, description, photos text[], services jsonb, hours jsonb, map_pin, appointment_phone (opt-in), departments jsonb, publish_status, published_at, version).
- Ranking (frozen): availability bucket, then city/area match, then display name. No AI ranking, no paid ranking, no ratings.
- Book hand-off: the "Book" button links to `/patient/book/<practitioner-slug>?facility=<facility-slug>` (T4-owned route). Signed-out users hit the existing return-cookie path in `middleware.ts` → `/login` or `/register` → back. T4 adds `/patient/book/` to the allow-list in `lib/workstation-retry.ts`.

### 3.5 T5 — Symptom navigator

| RPC | Args | Returns | Grants | Refusals |
|---|---|---|---|---|
| `api_get_symptom_navigator_config` | `(p_locale text)` | `{ ai_enabled: bool, red_flags: [{ code, label, care_setting }], categories: [{ key, label, icon, care_setting }], emergency_contacts: [{ label, number, jurisdiction, source_url }] }` | authenticated | — |
| `api_start_symptom_navigation` | `(p_locale text, p_red_flags text[], p_request_id uuid)` | `{ session_id, gate: 'emergency' \| 'clear', emergency?: { contacts, instruction } }` | authenticated | `invalid_red_flag_code` |
| `api_submit_symptom_answers` | `(p_session_id uuid, p_payload jsonb, p_request_id uuid)`; payload `{ complaint_text?, category_key?, answers: { <question_id>: value }, use_my_record: bool }` | `{ next_questions: [question_id], done: bool }` | authenticated | `session_not_found`, `session_closed`, `invalid_answer`, `too_many_questions` |
| `api_finalize_symptom_navigation` | `(p_session_id uuid, p_request_id uuid)` | `{ urgency, specialty_codes: [{ code, display, why }], care_setting, reason_plain, fallback_used: bool, disclaimer_key: 'guidance_not_diagnosis' }` | authenticated | `session_not_found`, `session_closed` |
| `api_share_navigation_summary` | `(p_session_id uuid, p_appointment_id uuid, p_request_id uuid)` | `{ shared: true }` | authenticated | `appointment_not_yours`, `session_not_found` |
| `api_record_navigation_model_result` | `(p_session_id uuid, p_execution_id uuid, p_output jsonb)` | post-validated result (drops non-catalogue codes, escalate-only urgency, block-list scan) | **service only**: called by the gateway route with the user's JWT; refuses unless `ai_symptom_navigator` flag on | `feature_disabled`, `schema_invalid` |

- New `authz.red_flag_catalog (code PK, label_en, label_ur, care_setting, source, approved_by, approved_at, version)`. Seed **only** the four codes that already exist in `…0254` (`chest_pain`, `severe_dyspnea`, `acute_neuro_deficit`, `uncontrolled_bleeding`) as approved-at-baseline; every new code from the prompt §10.3 list is seeded with `approved_by NULL` and labelled `[PENDING CLINICAL REVIEW]`; **unapproved codes still trigger the emergency screen** (fail-safe), they just cannot be removed or reworded without review.
- `authz.symptom_category_specialty_map` as the prompt. Fallback codes verified present in the live catalogue: `family-medicine`, `medicine`, `pediatrics`, `family-dentistry`.
- Emergency contacts table `authz.emergency_contacts (id, label, number, jurisdiction, source_url, accessed_on, verified_by)`. Seed **only** the three numbers RESEARCH.md Q11 confirmed on official pages: Rescue 1122 (Punjab, all districts: rescue.gov.pk; Khyber Pakhtunkhwa: rescuekp.gov.pk), Edhi ambulance 115 (nationwide NGO: edhi.org), Police 15 (Punjab official pages). Every other area shows "Go to the nearest emergency department now" plus Edhi 115. Chhipa 1020, Sindh 1122 outside Karachi, Umang and 1166 stay out until verified from the organisation's own page (`[UNVERIFIED]`). Province comes from the patient's city when known, else the card shows all rows with their jurisdiction notes.
- Gateway route: `apps/hospital-web/src/app/api/ai/v1/tasks/[task]/route.ts` + `src/lib/ai-gateway/**`. **There is no gateway today.** There is one direct provider call: `app/(shell)/visits/[id]/dental/scribe/generate/route.ts` → `lib/dental-scribe-provider.mjs` (OpenAI, env-gated, off by default). T5 does not touch it; moving it behind the gateway is backlog item B-07.

### 3.6 T6 — Lab discovery and patient lab booking

`public.lab_test_offerings.code` is `(loinc_system, loinc_code)` FK to `public.codes(system, code)` (the same FK `authz.lab_analyzer_policies` uses); an offering can be published only if the same facility has an approved, unretired analyzer policy for that LOINC code. Public reads use `authz.rate_limit_public`.

| RPC | Args | Returns | Grants | Refusals |
|---|---|---|---|---|
| `api_public_search_labs` | `(p_query text, p_city text, p_home_collection boolean, p_test_code text, p_cursor text, p_limit int, p_client_key text)` | `{ items: [{ slug, name, area, city, home_collection, tests_matched: int, verification: {...} }], next_cursor }` | anon, authenticated | `rate_limited` |
| `api_public_get_lab` | `(p_slug text, p_client_key text)` | `{ slug, name, address, hours, home_collection_areas: [{ city, areas, fee_minor }], offerings: [{ offering_id, name, loinc_code, specimen, preparation, turnaround, price_minor?, currency?, home_collection, requires_order }] }` | anon, authenticated | `listing_not_found` |
| `api_upsert_lab_offering` | `(p_facility_id uuid, p_payload jsonb, p_base_version int, p_request_id uuid)` | `{ offering_id, version, publish_status }` | authenticated (lab_admin) | `no_approved_analyzer_policy`, `invalid_offering_field`, `version_conflict` |
| `api_set_lab_home_collection_areas` | `(p_facility_id uuid, p_areas jsonb, p_request_id uuid)` | `{ count }` | authenticated (lab_admin) | `invalid_argument` |
| `api_list_my_pending_lab_orders` | `(p_patient_id uuid DEFAULT NULL)` | `{ items: [{ service_request_id, test_display, ordered_by, ordered_at, target_lab?: { slug, name } }] }` | authenticated | `not_authorized` |
| `api_book_lab_visit` | `(p_patient_id uuid, p_facility_id uuid, p_offering_ids uuid[], p_service_request_id uuid, p_mode text, p_slot_start timestamptz, p_address jsonb, p_request_id uuid)` | `{ booking_id, status: 'requested' }` | authenticated | `order_required`, `self_order_disabled`, `home_collection_unavailable`, `address_required`, `not_authorized` |
| `api_cancel_lab_booking` | `(p_booking_id uuid, p_reason text, p_request_id uuid)` | `{ status: 'cancelled' }` | authenticated | `booking_not_cancellable` |
| `api_lab_list_bookings` | `(p_facility_id uuid, p_status text, p_cursor text, p_limit int)` | `{ items: [..], next_cursor }` | authenticated (lab staff) | `not_authorized` |
| `api_lab_confirm_booking` | `(p_booking_id uuid, p_decision text, p_reason text, p_request_id uuid)` | `{ status }` | authenticated (lab staff) | `invalid_decision`, `booking_not_pending` |
| `api_lab_start_accession_from_booking` | `(p_booking_id uuid, p_request_id uuid)` | `{ specimen_ids: [..] }` — calls the existing `api_accession_lab_specimen` path exactly once per booking | authenticated (lab staff) | `booking_not_confirmed`, `already_accessioned` |

### 3.7 T7 — Flutter

No new RPCs. Uses every RPC above with the same `next_step` and status enums. Practice setup after approval **deep-links to the web** (`/practice/setup`); credential submission and status are native.

### 3.8 T8 — Audit P0 remediation (see `T8-WORK-PACKAGES.md`)

| RPC | Args | Returns | Grants | Refusals |
|---|---|---|---|---|
| `api_list_feature_flags` | `()` | `{ items: [{ key, enabled, description, updated_at }] }` | authenticated (super_admin, aal2) | `not_authorized`, `aal2_required` |
| `api_set_feature_flag` | `(p_key text, p_enabled boolean, p_reason text, p_request_id uuid)` | `{ key, enabled }` | authenticated (super_admin, aal2) | `unknown_flag`, `reason_required` |

---

## 4. Routes (web) and owners

| Route | Group / file | Owner | Audience |
|---|---|---|---|
| `/patient/welcome`, `/patient/welcome/[step]` | `app/(patient)/patient/welcome/**` | T1 | patient |
| `/reception/claims` | `app/(shell)/reception/claims/**` | T1 | reception |
| `/patient/health-history`, `/patient/health-history/[section]`, `/patient/health-history/review` | `app/(patient)/patient/health-history/**` | T2 | patient, proxy |
| `/reception/intake`, `/reception/intake/[patientId]` | `app/(shell)/reception/intake/**` | T2 | reception, nurse |
| `/join`, `/join/doctor`, `/join/dentist`, `/join/organization` | `app/join/**` (public) | T3 | public |
| `/practice/setup`, `/practice/setup/status` | `app/(onboarding)/practice/setup/**` (new group, own `layout.tsx` owned by T3; signed-in, no membership required) | T3 | pending/approved practitioner |
| `/practice/setup/[step]` (post-approval wizard) | `app/(onboarding)/practice/setup/[step]/**` | T3 | approved practitioner |
| `/platform/practitioner-verifications`, `/platform/practitioner-verifications/[id]` | `app/(shell)/platform/practitioner-verifications/**` | T3 | super_admin |
| `/onboarding/register-organization` | **moved** from `app/(shell)/onboarding/…` to `app/(onboarding)/onboarding/register-organization/**` | T8 (WP-1) | new facility owner |
| `/find-care`, `/find-care/[specialty]` | `app/(public)/find-care/**` except `labs/` | T4 | public |
| `/doctors/[slug]`, `/dentists/[slug]`, `/clinics/[slug]`, `/hospitals/[slug]` | `app/(public)/…/[slug]/**` | T4 | public |
| `/patient/book/[practitionerSlug]` | `app/(patient)/patient/book/**` | T4 | patient |
| `/platform/directory-moderation` | `app/(shell)/platform/directory-moderation/**` | T4 | super_admin |
| `/settings/public-profile` | `app/(shell)/settings/public-profile/**` | T4 | facility admin |
| `sitemap.xml`, `robots.txt` | `app/sitemap.ts`, `app/robots.ts` | T4 | public |
| `/patient/find-care` (navigator) + `/patient/symptom-check` → 308 redirect | `app/(patient)/patient/find-care/**`; redirect in `next.config.ts` | T5 | patient |
| `/api/ai/v1/tasks/[task]` | `app/api/ai/v1/tasks/[task]/route.ts` | T5 | server |
| `/find-care/labs`, `/labs/[slug]` | `app/(public)/find-care/labs/**`, `app/(public)/labs/[slug]/**` | T6 | public |
| `/patient/lab-tests`, `/patient/lab-tests/book`, `/patient/lab-tests/[bookingId]` | `app/(patient)/patient/lab-tests/**` | T6 | patient |
| `/lab/menu`, `/lab/bookings` | `app/(shell)/lab/menu/**`, `app/(shell)/lab/bookings/**` | T6 | lab admin/staff |
| `/platform/feature-flags` | `app/(shell)/platform/feature-flags/**` | T8 | super_admin |

`/dentists/[slug]` is added (the prompt had only `/doctors`) so dentists are labelled honestly; T4 renders both from `api_public_get_practitioner` by `practice_type`.

Flutter route names (T7 adds to `route_names.dart`): `welcome`, `welcomeStep`, `healthHistory`, `healthHistorySection`, `findCare`, `findCareResults`, `practitionerProfile`, `facilityProfile`, `labSearch`, `labProfile`, `labBooking`, `practiceOnboarding`, `practiceOnboardingStatus`.

---

## 5. Shared-file change list (single owner lands all entries)

| File | Owner | Exact change |
|---|---|---|
| `hospital-web/src/middleware.ts` | T4 | Keep `publicPages`; add `const publicPrefixes = ["/find-care", "/doctors/", "/dentists/", "/clinics/", "/hospitals/", "/labs/", "/join"]` and allow when `path === p` or `path.startsWith(p + "/")` (or `p` ends with `/`). Add `/sitemap.xml`, `/robots.txt` to `publicPages`. |
| `hospital-web/src/lib/workstation-retry.ts` | T4 | Allow `/patient/book/<slug>` and `/practice/setup` as return targets. |
| `hospital-web/src/components/patient/patient-nav-links.tsx` | T1 | "My health": add `{ key: "health-history", href: "/patient/health-history", label: "Health history" }` after "Health overview"; replace `symptom-check` with `{ key: "find-care", href: "/patient/find-care", label: "Find care" }`; "Care and bills": add `{ key: "lab-tests", href: "/patient/lab-tests", label: "Lab tests" }` after Appointments, and add `{ key: "dental", href: "/patient/dental", label: "Dental treatment" }` (today reachable only from a button on Appointments). |
| `hospital-web/src/lib/dashboard-nav.ts` | T3 | Add: reception `Patient intake` → `/reception/intake` (T2), reception `Record claims` → `/reception/claims` (T1), lab `Test menu` → `/lab/menu` and `Lab bookings` → `/lab/bookings` (T6), super-admin `Practitioner verifications` → `/platform/practitioner-verifications` (T3), `Directory moderation` → `/platform/directory-moderation` (T4), `Feature flags` → `/platform/feature-flags` (T8), facility admin `Public profile` → `/settings/public-profile` (T4). Update the `onboarding` entry href only if the path changes (it does not; only the route group moves). |
| `hospital-web/src/app/register/**` | T1 | Add a line under the form: "Are you a doctor or dentist? Join as a practitioner" → `/join`. Keep `registerPatient`. After `signUp` with a session, redirect to `/patient/welcome`; the email-confirmation redirect target becomes `/login?ok=registered&next=/patient/welcome`. |
| `hospital-web/src/app/(onboarding)/layout.tsx` | T3 | New minimal signed-in layout (no facility gate). T8 adds only its page directory under it. |
| `hospital-web/src/lib/errors.ts` | each track | Append-only block `// wave13:T<n>` with that track's refusal codes from §3. |
| `next.config.ts` | T5 | Add the `/patient/symptom-check` → `/patient/find-care` permanent redirect. No other edits. |
| `supabase/tests/audit_trigger_gate_test.sql` | each track | Append only its own rows with rationale. Keep all rows on conflict. |
| `lib/l10n/*.arb` (Flutter) | T7 | — |
| `TRACEABILITY.csv` (WUMI repo) | T0 proposes in `TRACEABILITY-ADDITIONS.csv`; the final integration gate appends | — |

---

## 6. Feature flags (keys frozen; all seeded `enabled = false`)

| Key | Seeded by | Meaning |
|---|---|---|
| `claim_otp` | T1 | OTP claim path offered (stays off: no verified phones, no SMS sender). |
| `public_directory` | T4 | Public pages render listings. Off = pages show "Coming soon" and `noindex`. Turn on after the first published listing is moderated. |
| `practitioner_two_person_approval` | T3 | Approval needs a second super-admin. |
| `ai_symptom_navigator` | T5 | Free-text + model path. Off until C1–C5 clear; deterministic gate + category picker always on. |
| `signed_out_navigator` | T5 | Deterministic category picker on a public page (D-3). |
| `lab_self_order` | T6 | Global kill switch; per-lab opt-in is a column on the lab's offerings. |
| `lab_patient_booking` | T6 | Patient lab booking from orders and the directory. |

---

## 7. New TRACEABILITY ids

Full rows (same 10 columns as `TRACEABILITY.csv`) are in `TRACEABILITY-ADDITIONS.csv`: `ON01`–`ON07`, `IP01`–`IP07`, `DX01`–`DX07`, `LX01`–`LX05`. Status changes the integration gate should apply when evidence exists: `SH01`, `SH02`, `SH06`, `CL01`, `A01`, `A02`; plus the stale statuses listed in AUDIT §4 (`HO04`, `HO05`, `PH06`, `PH07`).

---

## 8. Founder decisions (open) and the default each track builds

| # | Decision | Default being built |
|---|---|---|
| D-1 | Add PMDC-approved specialties missing from Appendix III (Endocrinology/Diabetology) via `'PMDC approval'`? | Not yet. Consequence, stated plainly: an MBBS doctor with no Appendix III postgraduate specialty cannot use the solo path; they can still join a clinic by staff invite. |
| D-2 | Book before finishing intake? | Yes, after minimum identity. |
| D-3 | Signed-out AI navigator? | No. Signed-out gets the deterministic category picker only (flag `signed_out_navigator`, off). |
| D-4 | Who reviews practitioners; two-person approval? | Super-admin with recorded register evidence; reviewer ≠ submitter. Two-person approval **built but off** (research found no platform publishing a two-person rule; revisit when there are two reviewers). |
| D-5 | Show fees? | **Changed by research:** fee shown when set (`show_fee` defaults true; hiding needs a reason), because the PMDC Code of Ethics reg. 39(6) asks for fees to be displayed. `[PENDING LEGAL]` on whether that clause covers online listings. |
| D-6 | Self-ordered lab tests? | Off (`lab_self_order`); per-lab opt-in; legality per test unconfirmed (RESEARCH Q9). |
| D-7 | Ratings and reviews? | Not in this wave. |
| D-8 | AI provider? | None live; adapter interface + offline fixtures. |
| D-9 | Named clinical reviewer (C3) | Required before intake wording, red flags, category map and eval set leave `[PENDING CLINICAL REVIEW]`. |
| D-10 (new) | Who completes in-person record claims at the desk, and which documents count? | Reception or clinic admin at the facility that created the record; original CNIC/B-form seen; photo match recorded as yes/no. |
| D-11 (new) | Phone verification at reception (unlocks the OTP claim path later) | Not built; needs an SMS or WhatsApp sender. |

---

## 9. Brief adjustments for tracks 1–6 (what changed vs the master prompt)

1. **All tracks:** start each migration with the §2 prelude; use `authz.rate_limit_public` for anon reads (the existing `authz.rate_limit` raises `not_authenticated` for anon); use `facility_id` naming (§3.0).
2. **T1:** wrap the probe in `api_find_clinic_record` (the probe raises a distinct `rate_limited`, so H-1's identical-response rule is not met by calling it directly). OTP is `[DESIGN ONLY]` (no verified phones, no SMS sender). T1 additionally owns the reception side of in-person claims (`/reception/claims`, two RPCs) because no other track has it. Create `authz.link_account_to_patient` instead of "shared internals" (none exist; `api_claim_with_code` links inline).
3. **T2:** reuse the existing web asserted-fact RPCs for allergies and conditions. Hospital stays go in `procedures`. Lifestyle and women's health use the two new keyed tables. `patient_immunizations` gets `asserter` + nullable facility/recorder for patient rows only.
4. **T3:** single `doctor` membership + facility-scoped permission overrides (no second membership row). Relax `organizations.legal_registration_no` with a CHECK. New credential bucket and table (attachments are patient-only). Pending applicants live in the new `(onboarding)` route group because the shell gate sends them to `/patient`. Web hours step is new UI on existing availability RPCs. Dentists sign up with `requested_role='doctor'`.
5. **T4:** add prefix matching to the middleware (it is exact-match today) and the return-path allow-list; own `/patient/book/[slug]`; add `/dentists/[slug]`; facility publish needs licence evidence because org approval today records none (AUDIT G-012).
6. **T5:** no red-flag catalogue exists (only a jsonb default of four codes on per-facility protocols); create `authz.red_flag_catalog`. No AI gateway exists; one direct OpenAI call exists in the dental scribe (leave it, backlog B-07). Seed emergency numbers only from cited primary sources.
7. **T6:** offerings FK to `public.codes` and require an approved analyzer policy at the same lab; accession hand-off via `api_lab_start_accession_from_booking`.
8. **T7:** practice setup deep-links to web; no Urdu exists in the app at all (`lib/l10n` has only `app_en.arb`).
9. **T8:** defined in `T8-WORK-PACKAGES.md` (organization application unreachable for new accounts; feature-flag operator surface; refusal-code doc consolidation).

---

## 10. Amendment log

| Date | Change | Tracks told |
|---|---|---|
| 2026-12-07 | Initial freeze by T0, including the research-driven changes listed in RESEARCH.md Part 1. | all |
