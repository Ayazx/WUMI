# WUMI HEALTH — LIVE BACKEND SQL, SCHEMA & RPC CONTRACT

> Upload to **ChatGPT**, **Claude**, and **Gemini** when writing SQL migrations, pgTAP tests, Webapp RPC calls, or Flutter repositories.
> Extracted live from `wumi-health/supabase/migrations/` (**217** migrations, **234** `public.api_*` RPCs, **89** public tables).

---

## 1. SEEDED DEV PERSONAS & DETERMINISTIC IDS (FOR pgTAP & DEMO SEEDS)

| Persona | Email | `auth.users.id` | Facility / Patient ID |
|---|---|---|---|
| Dev Patient | `patient@wumihealth.dev` | `d0000000-0000-0000-0000-000000000001` | Patient `e0000000-0000-0000-0000-0000000000d1` |
| Doctor | `doctor@wumihealth.dev` | `d0000000-0000-0000-0000-000000000002` | Clinic `00000000-0000-0000-0000-0000000000c1` |
| Nurse | `nurse@wumihealth.dev` | `d0000000-0000-0000-0000-000000000003` | Clinic `00000000-0000-0000-0000-0000000000c1` |
| Lab Tech | `lab.tech@wumihealth.dev` | `d0000000-0000-0000-0000-000000000004` | Lab `00000000-0000-0000-0000-0000000000fa` |
| Pharmacist | `pharmacist@wumihealth.dev` | `d0000000-0000-0000-0000-000000000006` | Pharmacy `00000000-0000-0000-0000-0000000000fb` |
| Clinic Admin | `clinic.admin@wumihealth.dev` | `d0000000-0000-0000-0000-000000000007` | Clinic `00000000-0000-0000-0000-0000000000c1` |
| Hospital Admin | `hospital.admin@wumihealth.dev` | `d0000000-0000-0000-0000-000000000008` | Clinic `00000000-0000-0000-0000-0000000000c1` |
| Super Admin | `superadmin@wumihealth.dev` | `d0000000-0000-0000-0000-000000000009` | Platform (`facility_id IS NULL`) |

Next migration timestamp prefix: `20261202000220_<snake_case>.sql` (increment from latest migration).

---

## 1B. CORE TABLE COLUMN QUICK-REFERENCE (EXACT LIVE POSTGRES SCHEMA)
- **`public.consents`**: `id, patient_id, grantee_type ('provider'|'facility'), grantee_user_id, grantee_facility_id, scope ('whole'|'category'), category ('labs'|'prescriptions'|'encounters'|'imaging'), status ('draft'|'proposed'|'active'|'rejected'|'inactive'|'entered-in-error'), expires_at, granted_by, created_at, fhir_extensions, purpose ('records.share'|'identity.verify'), access_level ('read_only'|'read_write'), revoked_at, revoked_by, revocation_reason`
  - Active facility consent check: `c.patient_id = v_root AND c.grantee_type = 'facility' AND c.grantee_facility_id = p_facility_id AND c.status = 'active' AND c.revoked_at IS NULL AND (c.expires_at IS NULL OR c.expires_at > now())`
- **`public.patient_relationships`** (backed by `authz.is_patient_proxy(p_patient_id)`, RLS + audit + write-rate triggers ALREADY attached!): `id, patient_id, proxy_user_id, relationship text, status ('active'|'inactive'), created_at`.
  - `authz.is_patient_proxy(p_patient_id)` returns `EXISTS (SELECT 1 FROM public.patient_relationships r WHERE r.patient_id = p_patient_id AND r.proxy_user_id = (SELECT auth.uid()) AND r.status = 'active')`.
  - `public.api_get_patient_health_analytics(p_patient_id, p_days)` checks `v_is_self OR v_is_proxy OR authz.has_patient_access(v_root, NULL)`, emits AUDIT-02 `READ` on `('patients', v_root)` when `NOT v_is_self`, and returns `{ patient_id, window_days, summary, vitals, lab_trends, privacy_pulse }`.
- **`public.encounters`**: facility column is `organization_id` (uuid REFERENCES `public.facilities(id)`); exclude `status = 'entered-in-error'`.
- **`public.facility_memberships`**: `id, user_id, facility_id, role, created_at, valid_from, valid_until` (active: `valid_from <= now() AND (valid_until IS NULL OR valid_until > now())`; roles: `doctor, nurse, lab_tech, lab_admin, pharmacist, clinic_admin, hospital_admin, super_admin`).
- **`public.patients`**: `id, user_id, app_id, card_token, given_name, family_name, gender, birth_date, managing_organization, merged_into, merged_at, merged_by, record_sharing_posture ('private'|'open')`. (Note: `patients_merge_shape_check` requires `merged_into`, `merged_at`, AND `merged_by` to be all NULL or all NOT NULL!)
- **`public.facilities`**: `id, name, type, status, timezone, organization_id`.

---

## 2. ALL PUBLIC TABLES (89)

```text
public.ai_executions
public.ai_prompt_definitions
public.ai_prompt_versions
public.allergen_cross_map
public.allergy_intolerances
public.analyte_reference_catalog
public.analyte_value_sets
public.appointment_reminders
public.appointments
public.attachments
public.availability_delegates
public.break_glass_grants
public.break_glass_reviews
public.care_messages
public.chronic_care_plans
public.clinical_referrals
public.code_systems
public.codes
public.conditions
public.consents
public.diagnostic_reports
public.drug_interactions
public.encounter_addenda
public.encounter_diagnoses
public.encounters
public.encounters_archive
public.episode_of_care
public.facilities
public.facility_freezes
public.facility_memberships
public.formulary_ingredients
public.identity_providers
public.identity_services
public.identity_verifications
public.incidents
public.invoice_lines
public.invoices
public.lab_critical_alerts
public.lab_safety_policies
public.legal_holds
public.medical_certificates
public.medication_dispenses
public.medication_request_targets
public.medication_requests
public.medication_safety_holds
public.membership_history
public.notifications
public.observations
public.organizations
public.panel_components
public.patient_claim_codes
public.patient_identifiers
public.patient_immunizations
public.patient_registration_requests
public.patient_relationships
public.patients
public.payment_idempotency
public.payments
public.pdpb_consents
public.pharmacy_inbox_feed
public.practitioner_availability
public.practitioner_availability_overrides
public.practitioner_specialties
public.practitioners
public.probe_rate_limit
public.processors
public.profiles
public.provenance
public.provider_notification_ledger
public.rail_rates
public.rails_entries
public.rate_limit_counters
public.record_shares
public.reference_ranges
public.reminder_preferences
public.rxnorm_atc_class
public.service_catalog
public.service_request_targets
public.service_requests
public.settlement_batch_items
public.settlement_batches
public.specialties
public.staff_invites
public.terminology_reviews
public.unit_map
public.upload_reservations
public.vault_grants
public.vault_items
public.vault_pin
```

---

## 3. ALL `authz.*` SECURITY HELPERS (131)

```sql
authz.accrue_rail_fee(p_payment_id uuid) returns public.rails_entries  -- (20261106000132_rails_ledger.sql)
authz.admin_set_override( p_target_user_id uuid, p_permission text, p_effect text, p_facility_id uuid DEFAULT NULL, p_reason text DEFAULT NULL ) RETURNS void  -- (20261126000203_privilege_export_merge_payment.sql)
authz.admin_unlock_user( p_target_user_id uuid ) RETURNS void  -- (20260618000007_create_auth_attempts.sql)
authz.advisory_next_free( p_practitioner_id uuid, p_organization_id uuid, p_from timestamptz, p_limit int DEFAULT 6 ) RETURNS jsonb  -- (20260727000117_api_book_appointment.sql)
authz.append_only_guard() RETURNS trigger  -- (20261201000210_break_glass_hardening.sql)
authz.assert_billing_manager(p_organization_id uuid) RETURNS uuid  -- (20261201000213_settlement_batches.sql)
authz.assert_consent_scope( p_access_level text, p_scope text, p_category text, p_expires_at timestamptz ) RETURNS void  -- (20261201000209_consent_scoping.sql)
authz.assert_holding_pharmacist( p_medication_request_id uuid, p_organization_id uuid ) RETURNS public.medication_requests  -- (20261201000212_pharmacy_safety_hold.sql)
authz.assert_outbox_base_version( p_base_version bigint, p_current_version bigint ) returns void  -- (20261117000175_outbox_conflict.sql)
authz.audit_block() RETURNS trigger  -- (20260618000047_advisor_hardening_initplan_search_path.sql)
authz.audit_row() RETURNS trigger  -- (20260618000018_audit_log.sql)
authz.authored_encounter(p_encounter_id uuid) returns boolean  -- (20261117000181_auth_boundaries.sql)
authz.bind_identifier_cipher() returns trigger  -- (20261111000135_ciphertext_row_binding.sql)
authz.bind_row_cipher() returns trigger  -- (20261112000137_phi_row_binding_generic.sql)
authz.block_delete_on_legal_hold() RETURNS trigger  -- (20261126000202_security_gates_hardening.sql)
authz.block_dispense_on_active_safety_hold() RETURNS trigger  -- (20261201000212_pharmacy_safety_hold.sql)
authz.build_fhir_bundle( p_patient_id uuid, p_actor_uid uuid, p_organization_id uuid DEFAULT NULL ) RETURNS jsonb  -- (20261126000204_fhir_r4_export_and_validation.sql)
authz.bump_perm_version_for_role() RETURNS trigger  -- (20260618000005_create_permission_overrides.sql)
authz.bump_perm_version_for_user() RETURNS trigger  -- (20260618000005_create_permission_overrides.sql)
authz.can_admin_user(p_target_user_id uuid) RETURNS boolean  -- (20261126000203_privilege_export_merge_payment.sql)
authz.can_edit_availability(p_practitioner_id uuid) RETURNS boolean  -- (20260727000115_availability.sql)
authz.can_grant_availability_delegate(p_practitioner_id uuid) RETURNS boolean  -- (20260727000115_availability.sql)
authz.can_read_report_object(p_name text) RETURNS boolean  -- (20260711000083_lab_attachment.sql)
authz.care_message_facility_link(p_root uuid, p_facility_id uuid) RETURNS boolean  -- (20261202000218_care_messaging_and_immunizations.sql)
authz.care_plan_json(p_plan public.chronic_care_plans) RETURNS jsonb  -- (20261202000217_chronic_care_plans.sql)
authz.check_family_proxy_capacity(p_proxy uuid, p_chart uuid) RETURNS void LANGUAGE plpgsql VOLATILE SECURITY INVOKER SET search_path = ''  -- (20261202000220_family_dependents_and_proxy_care.sql)
authz.checked_medication_safety( p_medication_request_id uuid, p_dispensed_ingredient_rxcuis text[] ) RETURNS jsonb  -- (20261201000212_pharmacy_safety_hold.sql)
authz.claim_code_hash(p_code text) RETURNS bytea  -- (20260618000017_phi_crypto_helpers.sql)
authz.clinic_day_start() RETURNS timestamptz  -- (20260707000072_worklist_clinic_local_day.sql)
authz.close_appointment_on_encounter_finalize() RETURNS trigger  -- (20260727000119_appointment_lifecycle_rpcs.sql)
authz.cnic_blind_index(p_cnic text) RETURNS bytea  -- (20260618000017_phi_crypto_helpers.sql)
authz.consents_stamp_revocation() RETURNS trigger  -- (20261201000209_consent_scoping.sql)
authz.consume_registration_code( p_code text, p_user_id uuid, p_email text, p_selected_role text ) RETURNS text  -- (20260618000006_create_registration_codes.sql)
authz.consume_safety_hold_override() RETURNS trigger  -- (20261201000212_pharmacy_safety_hold.sql)
authz.current_role_at(p_facility_id uuid) RETURNS text  -- (20261126000203_privilege_export_merge_payment.sql)
authz.decrypt_phi(p_cipher bytea, p_key_name text default 'phi_dek_v1') returns text  -- (20261111000135_ciphertext_row_binding.sql)
authz.decrypt_phi_bound(p_cipher bytea, p_context text) returns text  -- (20261111000135_ciphertext_row_binding.sql)
authz.encounter_has_dependents(p_encounter_id uuid) returns boolean  -- (20261117000176_archive_tier.sql)
authz.encrypt_phi(p_plain text, p_key_name text DEFAULT 'phi_dek_v1') RETURNS bytea  -- (20260618000017_phi_crypto_helpers.sql)
authz.encrypt_phi_bound(p_plain text, p_context text) returns bytea  -- (20261111000135_ciphertext_row_binding.sql)
authz.enforce_dispense_safety_hold( p_medication_request_id uuid, p_safety jsonb ) RETURNS void  -- (20261201000212_pharmacy_safety_hold.sql)
authz.escalate_critical_alerts() RETURNS integer  -- (20261201000211_lab_tat_and_critical_escalation.sql)
authz.facility_day_start(p_facility_id uuid) RETURNS timestamptz  -- (20260727000113_facility_timezone.sql)
authz.facility_manager_uids(p_facility_id uuid) RETURNS SETOF uuid  -- (20261201000210_break_glass_hardening.sql)
authz.facility_zone(p_facility_id uuid) RETURNS text  -- (20260727000115_availability.sql)
authz.flag_critical_result() RETURNS trigger  -- (20261201000211_lab_tat_and_critical_escalation.sql)
authz.guard_encounter_appointment_link() RETURNS trigger  -- (20260727000119_appointment_lifecycle_rpcs.sql)
authz.has_category_consent( p_patient_id uuid, p_category text DEFAULT NULL ) RETURNS boolean  -- (20260707000059_clinician_summary_read.sql)
authz.has_consent_at_level( p_patient_id uuid, p_category text, p_level text ) RETURNS boolean  -- (20261201000209_consent_scoping.sql)
authz.has_facility_access(p_facility_id uuid) RETURNS boolean  -- (20261126000203_privilege_export_merge_payment.sql)
authz.has_live_break_glass(p_patient_id uuid) RETURNS boolean  -- (20261201000209_consent_scoping.sql)
authz.has_live_vault_grant(p_patient_id uuid) RETURNS boolean  -- (20260705000055_vault_boundary.sql)
authz.has_open_posture_access(p_patient_id uuid) RETURNS boolean  -- (20260707000065_consent_posture.sql)
authz.has_patient_access( p_patient_id uuid, p_category text DEFAULT NULL ) RETURNS boolean  -- (20260707000065_consent_posture.sql)
authz.has_patient_write_access( p_patient_id uuid, p_category text DEFAULT NULL ) RETURNS boolean  -- (20261201000209_consent_scoping.sql)
authz.has_permission(p_permission text, p_facility_id uuid DEFAULT NULL) RETURNS boolean  -- (20261126000203_privilege_export_merge_payment.sql)
authz.has_super_admin_access( p_uid uuid, p_facility_id uuid ) RETURNS boolean  -- (20261126000203_privilege_export_merge_payment.sql)
authz.has_treating_relationship(p_patient_id uuid) RETURNS boolean  -- (20261201000209_consent_scoping.sql)
authz.invoice_status_for(p_invoice public.invoices) returns text  -- (20261106000131_billing_core.sql)
authz.is_active(p_user_id uuid) RETURNS boolean  -- (20260618000008_create_authz_helpers.sql)
authz.is_bookable_window( p_practitioner_id uuid, p_organization_id uuid, p_start timestamptz, p_end timestamptz ) RETURNS boolean  -- (20260727000115_availability.sql)
authz.is_critical_result(p_interpretation text, p_overridden boolean) RETURNS boolean  -- (20261201000211_lab_tat_and_critical_escalation.sql)
authz.is_known_role(p_role text) returns boolean  -- (20261115000152_access_matrix_and_membership_rpcs.sql)
authz.is_past_window(p_start timestamptz) RETURNS boolean  -- (20260905000127_refuse_past_windows.sql)
authz.is_patient_proxy(p_patient_id uuid) RETURNS boolean  -- (20260728000123_proxy_and_staff_labels.sql)
authz.is_patient_self(p_patient_id uuid) RETURNS boolean  -- (20260618000025_has_patient_access.sql)
authz.is_provider_hidden( p_resource_type text, p_resource_id uuid, p_patient_id uuid ) RETURNS boolean  -- (20260707000065_consent_posture.sql)
authz.is_vault_blocked( p_resource_type text, p_resource_id uuid, p_patient_id uuid ) RETURNS boolean  -- (20260705000055_vault_boundary.sql)
authz.issue_app_id() RETURNS text  -- (20260618000022_issue_app_id.sql)
authz.lab_can_insert_report_object(p_object_name text) RETURNS boolean  -- (20260711000098_lab_insert_policy_uuid_safe.sql)
authz.lab_can_read_report_object(p_object_name text) RETURNS boolean  -- (20260711000091_lab_attachment_order_scoped.sql)
authz.lab_holds_order_for_patient(p_patient_id uuid) RETURNS boolean  -- (20260711000083_lab_attachment.sql)
authz.lab_holds_report(p_report_id uuid) RETURNS boolean  -- (20260711000091_lab_attachment_order_scoped.sql)
authz.lab_safety_policy(p_organization_id uuid) RETURNS public.lab_safety_policies  -- (20261201000211_lab_tat_and_critical_escalation.sql)
authz.lab_sees_service_request( p_order_id uuid, p_visibility_scope text, p_accepted_by_org uuid, p_fulfillment_actor text, p_status text ) RETURNS boolean  -- (20260711000076_lab_inbox_rls.sql)
authz.lab_tat_rows(p_organization_id uuid, p_since timestamptz) RETURNS TABLE (  -- (20261201000211_lab_tat_and_critical_escalation.sql)
authz.medical_certificate_json(c public.medical_certificates) RETURNS jsonb LANGUAGE sql STABLE STRICT SECURITY INVOKER SET search_path = ''  -- (20261202000219_medical_certificates.sql)
authz.move_encounter_to_archive( p_encounter_id uuid, p_actor uuid, p_reason text default 'age_threshold' ) returns boolean  -- (20261117000176_archive_tier.sql)
authz.normalize_pk_phone(p_phone text) RETURNS text  -- (20260618000042_api_claim_flow.sql)
authz.observation_analyte_in_panel() returns trigger  -- (20261112000142_observation_analyte_in_panel.sql)
authz.on_signup() RETURNS trigger  -- (20260618000023_signup_trigger_patient_link.sql)
authz.ordered_by_caller(p_service_request_id uuid) returns boolean  -- (20261112000138_ordering_provider_sees_own_result.sql)
authz.ordered_by_report(p_diagnostic_report_id uuid) returns boolean  -- (20261112000141_ordering_provider_reads_values.sql)
authz.outbox_current_version(p_payload jsonb) returns bigint  -- (20261117000189_outbox_applied_state.sql)
authz.patient_notice_recipient(p_patient_id uuid) RETURNS uuid  -- (20260728000123_proxy_and_staff_labels.sql)
authz.patient_on_legal_hold(p_patient_id uuid) RETURNS boolean  -- (20261126000202_security_gates_hardening.sql)
authz.pharmacy_display_category_for( p_code_system text, p_code text ) RETURNS text  -- (20260714000103_rx02_reference_layer.sql)
authz.pharmacy_holds_active_claim_for_safety( p_medication_request_id uuid, p_patient_id uuid ) RETURNS boolean  -- (20260717000111_d6_50_pharmacy_narrow_allergy_read.sql)
authz.pharmacy_may_read_active_meds_for_safety( p_medication_request_id uuid, p_patient_id uuid ) RETURNS boolean  -- (20260717000110_d6_49_pharmacy_narrow_safety_read.sql)
authz.pharmacy_sees_medication_request( p_script_id uuid, p_visibility_scope text, p_accepted_by_org uuid, p_intent text, p_status text ) RETURNS boolean  -- (20260714000100_pharmacy_inbox_feed_rls.sql)
authz.phi_binding_report() returns jsonb  -- (20261112000137_phi_row_binding_generic.sql)
authz.phi_context_tag(p_context text) returns text  -- (20261111000135_ciphertext_row_binding.sql)
authz.pin_terminology_version() RETURNS trigger  -- (20261117000170_terminology_artifacts.sql)
authz.pmdc_specialty_code(p_printed text) RETURNS text  -- (20260727000118_specialties.sql)
authz.pmdc_specialty_display(p_printed text) RETURNS text  -- (20260727000118_specialties.sql)
authz.practitioner_takes_appointments( p_practitioner_id uuid, p_organization_id uuid DEFAULT NULL ) RETURNS boolean  -- (20260727000118_specialties.sql)
authz.provenance_on_encounter_create() returns trigger  -- (20261113000145_provenance_on_release_and_create.sql)
authz.provenance_on_report_release() returns trigger  -- (20261113000145_provenance_on_release_and_create.sql)
authz.provider_badge_identity(p_uid uuid) RETURNS jsonb  -- (20260707000066_provider_badge.sql)
authz.provider_sees_appointment( p_practitioner_id uuid, p_organization_id uuid ) RETURNS boolean  -- (20260727000116_provider_read_branch.sql)
authz.rails_entry_status(p_payment_id uuid, p_stored_status text) RETURNS text  -- (20261201000213_settlement_batches.sql)
authz.rate_limit( p_bucket text, p_limit integer, p_window_seconds integer ) returns integer  -- (20261115000157_rate_limit_shared_guard.sql)
authz.rate_limit_coverage_gate() returns void  -- (20261117000179_read_limits_gate.sql)
authz.rate_limit_exemptions() returns table (fn text, reason text)  -- (20261117000179_read_limits_gate.sql)
authz.rate_limit_unwired() RETURNS TABLE(fn text, writes boolean)  -- (20261126000202_security_gates_hardening.sql)
authz.rate_limit_write() returns trigger  -- (20261115000161_facility_freeze_and_incidents.sql)
authz.recompute_invoice_totals(p_invoice_id uuid) returns public.invoices  -- (20261106000131_billing_core.sql)
authz.record_login_attempt( p_email_hash text, p_ip inet ) RETURNS jsonb  -- (20260618000007_create_auth_attempts.sql)
authz.record_login_success( p_email_hash text, p_ip inet ) RETURNS void  -- (20260618000007_create_auth_attempts.sql)
authz.record_reset_attempt( p_email_hash text, p_ip inet ) RETURNS jsonb  -- (20260618000007_create_auth_attempts.sql)
authz.record_security_event( p_event_type text, p_metadata jsonb DEFAULT NULL, p_ip inet DEFAULT NULL, p_target_user_id uuid DEFAULT NULL ) RETURNS uuid  -- (20260618000027_audited_read_breakglass_api.sql)
authz.refuse_terminology_review_mutation() RETURNS trigger  -- (20261117000171_terminology_review.sql)
authz.refuse_write_to_merged_patient() returns trigger  -- (20261113000146_patient_merge.sql)
authz.reminder_leads_valid(p_leads int[]) RETURNS boolean  -- (20260727000121_reminders.sql)
authz.resolve_day_rules( p_practitioner_id uuid, p_organization_id uuid, p_date date ) RETURNS TABLE (  -- (20260727000115_availability.sql)
authz.resolve_ingredient_rxcuis( p_system text, p_code text, p_display text ) RETURNS text[]  -- (20260714000104_api_check_medication_safety.sql)
authz.resource_belongs_to_patient( p_resource_type text, p_resource_id uuid, p_patient_id uuid ) RETURNS boolean  -- (20260707000065_consent_posture.sql)
authz.restore_encounter_from_archive(p_encounter_id uuid) returns boolean  -- (20261117000176_archive_tier.sql)
authz.result_auto_interpretation( p_value numeric, p_range_low numeric, p_range_high numeric, p_value_unit text, p_range_unit text ) RETURNS text  -- (20260711000089_one_sided_range_interpretation.sql)
authz.safety_hold_digest(p_hold_findings jsonb) RETURNS text  -- (20261201000212_pharmacy_safety_hold.sql)
authz.safety_hold_findings(p_safety jsonb) RETURNS jsonb  -- (20261201000212_pharmacy_safety_hold.sql)
authz.set_pharmacy_display_category() RETURNS trigger  -- (20260714000103_rx02_reference_layer.sql)
authz.settlement_batch_items_guard() RETURNS trigger  -- (20261201000213_settlement_batches.sql)
authz.settlement_batch_json(p_batch public.settlement_batches) RETURNS jsonb  -- (20261201000213_settlement_batches.sql)
authz.settlement_batches_guard() RETURNS trigger  -- (20261201000213_settlement_batches.sql)
authz.settlement_reconcile( p_organization_id uuid, p_payment_ids uuid[] ) RETURNS jsonb  -- (20261201000213_settlement_batches.sql)
authz.specialty_aliases_normalised(p_aliases text[]) RETURNS boolean  -- (20260727000118_specialties.sql)
authz.sync_pharmacy_inbox_feed() RETURNS trigger  -- (20260714000100_pharmacy_inbox_feed_rls.sql)
authz.validate_fhir_bundle(p_bundle jsonb) RETURNS jsonb  -- (20261126000204_fhir_r4_export_and_validation.sql)
authz.wave6_is_self(p_root uuid, p_uid uuid) RETURNS boolean LANGUAGE sql STABLE STRICT SECURITY INVOKER SET search_path = ''  -- (20261202000218_care_messaging_and_immunizations.sql)
authz.wave6_patient_root(p_patient_id uuid, p_uid uuid) RETURNS uuid LANGUAGE sql STABLE SECURITY INVOKER SET search_path = ''  -- (20261202000218_care_messaging_and_immunizations.sql)
```

---

## 4. ALL `public.api_*` RPC SIGNATURES (234)

```sql
public.api_accept_medication_request(p_medication_request_id uuid, p_organization_id uuid DEFAULT NULL::uuid) returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_accept_service_request(p_service_request_id uuid, p_organization_id uuid DEFAULT NULL::uuid) returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_accept_staff_invite( p_invite_code text ) RETURNS jsonb  -- (20261130000207_organizations_and_staff_invites.sql)
public.api_acknowledge_critical_result( p_alert_id uuid, p_organization_id uuid, p_action_taken text ) RETURNS jsonb  -- (20261201000211_lab_tat_and_critical_escalation.sql)
public.api_acknowledge_incident(p_incident_id uuid) returns jsonb  -- (20261115000164_incident_permission_before_existence.sql)
public.api_add_encounter_addendum( p_encounter_id uuid, p_text text ) RETURNS uuid  -- (20261126000202_security_gates_hardening.sql)
public.api_add_encounter_diagnosis( p_encounter_id uuid, p_system text DEFAULT NULL, p_code text DEFAULT NULL, p_display text DEFAULT NULL, p_rank int DEFAULT NULL, p_note text DEFAULT NULL ) RETURNS uuid  -- (20260707000060_encounter_documentation.sql)
public.api_add_invoice_line( p_invoice_id uuid, p_quantity numeric, p_service_id uuid default null, p_description text default null, p_unit_price numeric default null ) returns jsonb  -- (20261106000131_billing_core.sql)
public.api_add_membership( p_user_id uuid, p_facility_id uuid, p_role text, p_valid_until timestamptz DEFAULT NULL ) RETURNS jsonb  -- (20261126000203_privilege_export_merge_payment.sql)
public.api_add_my_asserted_fact( p_kind text, -- 'allergy' | 'condition' p_code_system text DEFAULT NULL, p_code_code text DEFAULT NULL, p_code_display text DEFAULT NULL, p_clinical_status text DEFAULT NULL, p_note text DEFAULT NULL, p_base_version bigint DEFAULT 0 ) RETURNS uuid  -- (20261117000191_outbox_compare_and_set.sql)
public.api_add_to_vault( p_resource_type text, p_resource_id uuid ) RETURNS uuid  -- (20260705000055_vault_boundary.sql)
public.api_admin_clear_override( p_target_user_id uuid, p_permission text, p_facility_id uuid DEFAULT NULL ) RETURNS void  -- (20261126000203_privilege_export_merge_payment.sql)
public.api_admin_set_override( p_target_user_id uuid, p_permission text, p_effect text, p_facility_id uuid DEFAULT NULL, p_reason text DEFAULT NULL ) RETURNS void  -- (20261126000203_privilege_export_merge_payment.sql)
public.api_ai_execution_record( p_prompt_key text, p_prompt_version int, p_workflow_id text, p_input_schema_version text DEFAULT NULL, p_output_schema_version text DEFAULT NULL, p_status text DEFAULT 'accepted', p_model text DEFAULT NULL, p_tokens_in int DEFAULT NULL, p_tokens_out int DEFAULT NULL, p_cost_usd numeric DEFAULT NULL, p_estimated boolean DEFAULT false, p_retry_count int DEFAULT 0, p_error_classification text DEFAULT NULL, p_execution_key text DEFAULT NULL, p_traces uuid[] DEFAULT '{}'::uuid[], p_organization_id uuid DEFAULT NULL ) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=''  -- (20261125000197_ai_prompt_registry.sql)
public.api_ai_prompt_define( p_prompt_key text, p_name text DEFAULT '', p_purpose text DEFAULT '', p_category text DEFAULT 'other', p_system_prompt text DEFAULT '', p_instruction text DEFAULT '', p_input_schema jsonb DEFAULT '{}'::jsonb, p_expected_output_schema jsonb DEFAULT '{}'::jsonb, p_variables jsonb DEFAULT '[]'::jsonb, p_organization_id uuid DEFAULT NULL ) RETURNS jsonb  -- (20261125000197_ai_prompt_registry.sql)
public.api_ai_prompt_history( p_prompt_key text, p_organization_id uuid DEFAULT NULL ) RETURNS TABLE(id uuid, prompt_key text, version int, status text, name text, created_at timestamptz)  -- (20261125000197_ai_prompt_registry.sql)
public.api_ai_prompt_publish( p_prompt_key text, p_version int, p_organization_id uuid DEFAULT NULL ) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=''  -- (20261125000197_ai_prompt_registry.sql)
public.api_ai_prompt_resolve( p_prompt_key text, p_version_hint int DEFAULT NULL, p_organization_id uuid DEFAULT NULL ) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=''  -- (20261125000197_ai_prompt_registry.sql)
public.api_ai_prompt_retire( p_prompt_key text, p_version int, p_organization_id uuid DEFAULT NULL ) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=''  -- (20261125000197_ai_prompt_registry.sql)
public.api_amend_observation( p_observation_id uuid, p_value_quantity numeric DEFAULT NULL, p_value_string text DEFAULT NULL, p_value_boolean boolean DEFAULT NULL, p_value_integer integer DEFAULT NULL, p_value_codeable_system text DEFAULT NULL, p_value_codeable_code text DEFAULT NULL, p_value_codeable_display text DEFAULT NULL ) RETURNS uuid  -- (20260711000093_amend_recompute_interpretation.sql)
public.api_approve_consent_request(p_consent_id uuid) returns void  -- (20261117000178_read_limits_remainder.sql)
public.api_approve_pending_action(p_approval_id uuid) RETURNS jsonb  -- (20261126000203_privilege_export_merge_payment.sql)
public.api_approve_staff_member( p_target_user_id uuid, p_role text ) RETURNS void  -- (20260618000016_admin_api_wrappers.sql)
public.api_archive_encounter( p_organization_id uuid, p_encounter_id uuid, p_reason text default 'age_threshold' ) returns boolean  -- (20261117000177_archive_rpcs.sql)
public.api_arrive_appointment( p_appointment_id uuid ) RETURNS jsonb  -- (20260727000119_appointment_lifecycle_rpcs.sql)
public.api_book_appointment( p_patient_id uuid, p_practitioner_id uuid, p_organization_id uuid, p_start_time timestamptz, p_end_time timestamptz, p_is_overbook boolean DEFAULT false, p_overbook_reason text DEFAULT NULL, p_description text DEFAULT NULL ) RETURNS jsonb  -- (20261117000172_slot_conflict_alternatives.sql)
public.api_break_glass_access( p_patient_id uuid, p_reason text, p_reason_code text DEFAULT 'emergency_treatment' ) RETURNS uuid  -- (20261201000210_break_glass_hardening.sql)
public.api_cancel_appointment( p_appointment_id uuid, p_reason text DEFAULT NULL ) RETURNS jsonb  -- (20260727000119_appointment_lifecycle_rpcs.sql)
public.api_cancel_service_request( p_service_request_id uuid ) RETURNS uuid  -- (20260707000064_clinician_worklist_read.sql)
public.api_change_membership_role( p_membership_id uuid, p_role text ) RETURNS jsonb  -- (20261126000202_security_gates_hardening.sql)
public.api_check_medication_safety( p_medication_request_id uuid DEFAULT NULL, p_patient_id uuid DEFAULT NULL, p_candidate_ingredient_rxcuis text[] DEFAULT NULL, p_dispensed_ingredient_rxcuis text[] DEFAULT NULL ) RETURNS jsonb  -- (20260717000111_d6_50_pharmacy_narrow_allergy_read.sql)
public.api_claim_with_code( p_patient_id uuid, p_code text, p_pending_consent jsonb DEFAULT NULL ) RETURNS jsonb  -- (20260618000042_api_claim_flow.sql)
public.api_complete_claim_info( p_patient_id uuid, p_email text DEFAULT NULL, p_birth_date date DEFAULT NULL, p_gender text DEFAULT NULL, p_phone text DEFAULT NULL ) RETURNS void  -- (20260618000042_api_claim_flow.sql)
public.api_create_care_plan( p_patient_id uuid, p_facility_id uuid, p_title text, p_category text, p_target_metric text, p_target_value text, p_care_instructions text, p_condition_code text DEFAULT NULL, p_current_value text DEFAULT NULL, p_review_interval_days integer DEFAULT 30, p_next_review_date date DEFAULT NULL ) RETURNS uuid  -- (20261202000217_chronic_care_plans.sql)
public.api_create_clinical_referral( p_patient_id uuid, p_from_facility_id uuid, p_target_specialty text, p_reason_text text, p_priority text DEFAULT 'routine', p_to_facility_id uuid DEFAULT NULL, p_encounter_id uuid DEFAULT NULL, p_clinical_notes text DEFAULT NULL ) RETURNS uuid  -- (20261202000216_clinical_referrals.sql)
public.api_create_dependent_patient( p_given_name text, p_family_name text, p_gender text, p_birth_date date, p_relationship text DEFAULT 'child' ) RETURNS jsonb LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = ''  -- (20261202000220_family_dependents_and_proxy_care.sql)
public.api_create_invoice( p_patient_id uuid, p_organization_id uuid, p_encounter_id uuid default null, p_appointment_id uuid default null ) returns jsonb  -- (20261106000131_billing_core.sql)
public.api_create_medication_request( p_encounter_id uuid, p_system text, p_code text, p_display text, p_dose_quantity numeric, p_dose_unit text, p_route text, p_frequency text, p_duration_days int, p_dispense_quantity numeric, p_refills_allowed int, p_instructions text, p_prior_prescription_id uuid DEFAULT NULL, p_part_of_encounter_id uuid DEFAULT NULL, p_episode_of_care_id uuid DEFAULT NULL, p_allergy_override boolean DEFAULT false, p_allergy_override_reason text DEFAULT NULL ) RETURNS uuid  -- (20260707000062_medication_request_prescribe.sql)
public.api_create_service_request( p_encounter_id uuid, p_system text, p_code text, p_display text, p_priority text DEFAULT 'routine', p_reason text DEFAULT NULL, p_fulfillment_actor text DEFAULT 'lab', p_part_of_encounter_id uuid DEFAULT NULL, p_visibility_scope text DEFAULT 'global', p_target_facility_ids uuid[] DEFAULT NULL ) RETURNS uuid  -- (20260711000092_service_request_target_validity.sql)
public.api_create_settlement_batch( p_organization_id uuid, p_period_kind text, p_period_start date ) RETURNS jsonb  -- (20261201000213_settlement_batches.sql)
public.api_create_staff_invite( p_facility_id uuid, p_role text, p_invited_email text DEFAULT NULL, p_expires_in_hours int DEFAULT 72 ) RETURNS jsonb  -- (20261130000207_organizations_and_staff_invites.sql)
public.api_create_upload_target( p_patient_id uuid, p_ext text, p_mime text, p_size bigint, p_sha256 text, p_encounter_id uuid DEFAULT NULL, p_category text DEFAULT 'report' ) RETURNS text  -- (20260707000063_write_storage.sql)
public.api_decide_terminology_review( p_organization_id uuid, p_proposal_id uuid, p_decision text, p_rationale text ) RETURNS jsonb  -- (20261117000171_terminology_review.sql)
public.api_decline_medication_request( p_medication_request_id uuid, p_reason text ) RETURNS jsonb  -- (20260714000102_pharmacy_lifecycle_rpcs.sql)
public.api_delete_my_asserted_fact( p_kind text, -- 'allergy' | 'condition' p_id uuid, p_base_version bigint default 0 ) RETURNS void  -- (20261117000191_outbox_compare_and_set.sql)
public.api_dispense_medication( p_medication_request_id uuid, p_quantity_value numeric DEFAULT NULL, p_quantity_unit text DEFAULT NULL, p_dispensed_brand_text text DEFAULT NULL, p_dispensed_code_system text DEFAULT NULL, p_dispensed_code_code text DEFAULT NULL, p_dispensed_code_display text DEFAULT NULL, p_dispensed_ingredient_rxcuis text[] DEFAULT NULL, p_interaction_ack jsonb DEFAULT NULL, p_interaction_override_note text DEFAULT NULL, p_expected_result_digest text DEFAULT NULL, p_idempotency_key text DEFAULT NULL, p_stepup_password text DEFAULT NULL ) RETURNS jsonb  -- (20260714000105_api_dispense_medication.sql)
public.api_end_membership( p_membership_id uuid, p_reason text DEFAULT 'ended_by_administrator' ) RETURNS jsonb  -- (20261126000202_security_gates_hardening.sql)
public.api_export_fhir_bundle( p_patient_id uuid, p_organization_id uuid DEFAULT NULL ) RETURNS jsonb  -- (20261126000204_fhir_r4_export_and_validation.sql)
public.api_export_patient_record(p_patient_id uuid) RETURNS jsonb  -- (20261126000203_privilege_export_merge_payment.sql)
public.api_finalize_encounter( p_encounter_id uuid ) RETURNS uuid  -- (20260707000060_encounter_documentation.sql)
public.api_find_patient_for_merge(p_app_id text) RETURNS jsonb  -- (20261126000203_privilege_export_merge_payment.sql)
public.api_find_possible_patient_duplicates( p_given_name text, p_family_name text, p_birth_date date, p_phone text DEFAULT NULL::text, p_organization_id uuid DEFAULT NULL::uuid ) RETURNS jsonb  -- (20261126000199_patient_register_permission.sql)
public.api_get_access_matrix(p_facility_id uuid) returns TABLE(role text, permission text)  -- (20261117000178_read_limits_remainder.sql)
public.api_get_appointment_detail(p_id uuid) RETURNS jsonb  -- (20260905000126_booked_by_self.sql)
public.api_get_appointment_labels(p_appointment_ids uuid[]) returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_get_appointment_patient_labels(p_appointment_ids uuid[]) RETURNS jsonb  -- (20260728000123_proxy_and_staff_labels.sql)
public.api_get_availability_editor(p_practitioner_id uuid, p_organization_id uuid) returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_get_available_slots( p_practitioner_id uuid, p_organization_id uuid, p_date date ) returns jsonb  -- (20261115000168_read_rate_limits.sql)
public.api_get_care_thread(p_encounter_id uuid) RETURNS jsonb  -- (20260707000068_episode_of_care.sql)
public.api_get_clinician_summary( p_patient_id uuid, p_correlation_id uuid DEFAULT NULL, p_purpose text DEFAULT 'TREAT', p_organization_id uuid DEFAULT NULL ) RETURNS jsonb  -- (20261126000203_privilege_export_merge_payment.sql)
public.api_get_clinician_worklist( p_organization_id uuid DEFAULT NULL ) RETURNS jsonb  -- (20261117000194_worklist_scope.sql)
public.api_get_closed_days(p_practitioner_id uuid, p_organization_id uuid, p_from date, p_to date) returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_get_dispense_draft(p_medication_request_id uuid) returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_get_encounter_visit(p_encounter_id uuid) RETURNS jsonb  -- (20261126000202_security_gates_hardening.sql)
public.api_get_facility_dashboard_metrics( p_organization_id uuid, p_days int DEFAULT 14 ) RETURNS jsonb  -- (20261130000208_facility_dashboard_metrics.sql)
public.api_get_facility_state(p_organization_id uuid) returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_get_invoice(p_invoice_id uuid) RETURNS jsonb  -- (20261126000202_security_gates_hardening.sql)
public.api_get_lab_inbox(p_limit integer DEFAULT 50, p_offset integer DEFAULT 0) returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_get_lab_order_detail( p_order_id uuid ) RETURNS jsonb  -- (20261126000206_lab_order_detail_report_id.sql)
public.api_get_lab_order_detail_unbudgeted( p_order_id uuid ) RETURNS jsonb  -- (20261126000206_lab_order_detail_report_id.sql)
public.api_get_lab_result_draft(p_diagnostic_report_id uuid) returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_get_lab_results(p_status_filter text DEFAULT NULL::text, p_search text DEFAULT NULL::text, p_limit integer DEFAULT 50, p_offset integer DEFAULT 0) returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_get_lab_specimen(p_service_request_id uuid) returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_get_lab_tat_report( p_organization_id uuid, p_days integer DEFAULT 14 ) RETURNS jsonb  -- (20261201000211_lab_tat_and_critical_escalation.sql)
public.api_get_lineage(p_target_table text, p_target_row uuid) returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_get_my_access_history(p_limit integer DEFAULT 50, p_offset integer DEFAULT 0, p_type text DEFAULT NULL::text) returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_get_my_dashboard_capabilities(p_organization_id uuid) RETURNS jsonb  -- (20261126000203_privilege_export_merge_payment.sql)
public.api_get_my_facilities() RETURNS TABLE (organization_id uuid, name text, role text)  -- (20261126000202_security_gates_hardening.sql)
public.api_get_my_medical_info() returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_get_my_provider_badge() RETURNS jsonb  -- (20260707000066_provider_badge.sql)
public.api_get_my_record() returns jsonb  -- (20261115000168_read_rate_limits.sql)
public.api_get_my_timeline( p_types text[] DEFAULT NULL, p_from timestamptz DEFAULT NULL, p_to timestamptz DEFAULT NULL, p_facility_id uuid DEFAULT NULL, p_limit int DEFAULT 50, p_offset int DEFAULT 0 ) RETURNS jsonb  -- (20261126000203_privilege_export_merge_payment.sql)
public.api_get_my_trend_series(p_code text, p_unit text) returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_get_my_trends() returns jsonb  -- (20261115000168_read_rate_limits.sql)
public.api_get_or_create_lab_diagnostic_report( p_service_request_id uuid, p_collected_at timestamptz DEFAULT NULL, p_specimen_type text DEFAULT NULL, p_specimen_note text DEFAULT NULL ) RETURNS uuid  -- (20261112000139_report_inherits_order_code.sql)
public.api_get_outbox_status() returns table (  -- (20261117000185_table_wrappers.sql)
public.api_get_patient_health_analytics( p_patient_id uuid DEFAULT NULL, p_days integer DEFAULT 90 ) RETURNS jsonb  -- (20261202000215_role_and_patient_analytics.sql)
public.api_get_patient_longitudinal_timeline( p_patient_id uuid, p_organization_id uuid DEFAULT NULL, p_categories text[] DEFAULT NULL, p_limit integer DEFAULT 100, p_offset integer DEFAULT 0 ) RETURNS jsonb  -- (20261201000214_longitudinal_timeline.sql)
public.api_get_patient_record( p_patient_id uuid, p_category text default null ) returns jsonb  -- (20261115000168_read_rate_limits.sql)
public.api_get_perm_version() returns integer  -- (20261117000178_read_limits_remainder.sql)
public.api_get_permission_catalog() returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_get_pharmacy_inbox(p_limit integer DEFAULT 50, p_offset integer DEFAULT 0) returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_get_pharmacy_prescription_detail( p_medication_request_id uuid ) RETURNS jsonb  -- (20260714000101_pharmacy_prescription_detail_read.sql)
public.api_get_pharmacy_prescriptions(p_filter text DEFAULT NULL::text, p_search text DEFAULT NULL::text, p_limit integer DEFAULT 50, p_offset integer DEFAULT 0) returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_get_platform_analytics( p_days integer DEFAULT 30 ) RETURNS jsonb  -- (20261202000215_role_and_patient_analytics.sql)
public.api_get_provider_schedule( p_practitioner_id uuid, p_organization_id uuid, p_from timestamptz DEFAULT NULL, p_to timestamptz DEFAULT NULL ) RETURNS jsonb  -- (20260727000116_provider_read_branch.sql)
public.api_get_rails_ledger( p_organization_id uuid, p_limit integer default 50 ) returns jsonb  -- (20261106000132_rails_ledger.sql)
public.api_get_rails_ledger_unbudgeted( p_organization_id uuid, p_limit integer DEFAULT 50 ) RETURNS jsonb  -- (20261201000213_settlement_batches.sql)
public.api_get_report_signed_url(p_attachment_id uuid) RETURNS text  -- (20260707000065_consent_posture.sql)
public.api_get_role_analytics( p_organization_id uuid, p_role_view text DEFAULT 'clinic', p_days integer DEFAULT 14 ) RETURNS jsonb  -- (20261202000215_role_and_patient_analytics.sql)
public.api_get_settlement_batch( p_batch_id uuid, p_organization_id uuid ) RETURNS jsonb  -- (20261201000213_settlement_batches.sql)
public.api_get_user_permissions(p_user_id uuid, p_facility_id uuid) returns TABLE(permission text, granted boolean, source text)  -- (20261117000178_read_limits_remainder.sql)
public.api_get_user_role(p_facility_id uuid DEFAULT NULL::uuid) returns text  -- (20261117000178_read_limits_remainder.sql)
public.api_grant_consent( p_patient_id uuid, p_grantee_type text, p_grantee_user_id uuid DEFAULT NULL, p_grantee_facility_id uuid DEFAULT NULL, p_scope text DEFAULT 'whole', p_category text DEFAULT NULL, p_expires_at timestamptz DEFAULT NULL, p_base_version bigint DEFAULT 0 ) RETURNS uuid  -- (20261117000191_outbox_compare_and_set.sql)
public.api_grant_family_proxy( p_proxy_email text, p_relationship text DEFAULT 'caregiver', p_can_manage_consents boolean DEFAULT false ) RETURNS jsonb LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = ''  -- (20261202000220_family_dependents_and_proxy_care.sql)
public.api_grant_scoped_consent( p_patient_id uuid, p_grantee_type text, p_access_level text, p_grantee_user_id uuid DEFAULT NULL, p_grantee_facility_id uuid DEFAULT NULL, p_scope text DEFAULT 'whole', p_category text DEFAULT NULL, p_expires_at timestamptz DEFAULT NULL ) RETURNS jsonb  -- (20261201000209_consent_scoping.sql)
public.api_grant_super_admin_access( p_organization_id uuid, p_reason text, p_ticket_ref text, p_ttl_minutes int DEFAULT 60 ) RETURNS jsonb  -- (20261126000203_privilege_export_merge_payment.sql)
public.api_has_permission(p_permission text, p_facility_id uuid DEFAULT NULL::uuid) returns boolean  -- (20261117000178_read_limits_remainder.sql)
public.api_has_vault_pin() returns boolean  -- (20261117000178_read_limits_remainder.sql)
public.api_hide_record_from_providers( p_resource_type text, p_resource_id uuid ) RETURNS uuid  -- (20260707000065_consent_posture.sql)
public.api_hold_service_request( p_service_request_id uuid ) RETURNS jsonb  -- (20260711000079_lab_lifecycle_rpcs.sql)
public.api_issue_invoice(p_invoice_id uuid) returns jsonb  -- (20261106000131_billing_core.sql)
public.api_issue_medical_certificate( p_patient_id uuid, p_facility_id uuid, p_certificate_type text, p_title text, p_summary_text text, p_valid_from date, p_valid_until date DEFAULT NULL, p_encounter_id uuid DEFAULT NULL, p_clinical_notes text DEFAULT NULL ) RETURNS jsonb LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = ''  -- (20261202000219_medical_certificates.sql)
public.api_lab_create_upload_target( p_service_request_id uuid, p_diagnostic_report_id uuid, p_ext text, p_mime text, p_size bigint, p_sha256 text ) RETURNS text  -- (20260711000083_lab_attachment.sql)
public.api_lab_get_attachment_signed_url(p_attachment_id uuid) RETURNS text  -- (20260711000091_lab_attachment_order_scoped.sql)
public.api_lab_save_report_attachment( p_service_request_id uuid, p_diagnostic_report_id uuid, p_path text, p_mime text, p_size bigint, p_sha256 text, p_title text DEFAULT NULL ) RETURNS uuid  -- (20260711000096_lab_save_attachment_hardening.sql)
public.api_list_admin_users() returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_list_archived_encounters( p_organization_id uuid, p_patient_id uuid default null ) returns table (  -- (20261117000185_table_wrappers.sql)
public.api_list_booking_subjects() returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_list_break_glass_events( p_facility_id uuid, p_days integer DEFAULT 30 ) RETURNS jsonb  -- (20261201000210_break_glass_hardening.sql)
public.api_list_care_messages( p_patient_id uuid DEFAULT NULL, p_facility_id uuid DEFAULT NULL, p_limit integer DEFAULT 50 ) RETURNS jsonb  -- (20261202000218_care_messaging_and_immunizations.sql)
public.api_list_critical_results( p_organization_id uuid, p_status text DEFAULT 'pending', p_limit integer DEFAULT 50 ) RETURNS jsonb  -- (20261201000211_lab_tat_and_critical_escalation.sql)
public.api_list_encounter_attachments(p_encounter_id uuid) returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_list_facility_referrals( p_facility_id uuid, p_direction text DEFAULT 'all', p_status text DEFAULT NULL ) RETURNS jsonb  -- (20261202000216_clinical_referrals.sql)
public.api_list_identity_services(p_organization_id uuid) returns TABLE(service_code text, provider_code text, provider_name text, service_status text, provider_status text, usable boolean)  -- (20261117000178_read_limits_remainder.sql)
public.api_list_identity_verifications( p_organization_id uuid, p_patient_id uuid ) returns jsonb  -- (20261111000133_identity_verification.sql)
public.api_list_incidents(p_organization_id uuid, p_open_only boolean DEFAULT true) returns TABLE(id uuid, severity text, title text, detected_at timestamp with time zone, acknowledged_at timestamp with time zone, resolved_at timestamp with time zone, resolved_by uuid, summary text)  -- (20261117000178_read_limits_remainder.sql)
public.api_list_invoices( p_organization_id uuid, p_status text default null, p_limit integer default 50 ) returns jsonb  -- (20261106000131_billing_core.sql)
public.api_list_lab_facilities() returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_list_medication_safety_holds( p_organization_id uuid, p_status text DEFAULT 'open', p_limit integer DEFAULT 50 ) RETURNS jsonb  -- (20261201000212_pharmacy_safety_hold.sql)
public.api_list_merged_into(p_patient_id uuid) RETURNS TABLE (  -- (20261126000203_privilege_export_merge_payment.sql)
public.api_list_my_care_plans() RETURNS jsonb  -- (20261202000217_chronic_care_plans.sql)
public.api_list_my_consents() returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_list_my_family_care() RETURNS jsonb LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = ''  -- (20261202000220_family_dependents_and_proxy_care.sql)
public.api_list_my_notifications(p_limit integer DEFAULT 50, p_offset integer DEFAULT 0) returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_list_my_referrals() RETURNS jsonb  -- (20261202000216_clinical_referrals.sql)
public.api_list_my_sessions() returns TABLE(session_id uuid, created_at timestamp with time zone, refreshed_at timestamp without time zone, not_after timestamp with time zone, user_agent text, ip inet, is_current boolean)  -- (20261117000178_read_limits_remainder.sql)
public.api_list_organization_applications( p_status text DEFAULT NULL ) RETURNS jsonb  -- (20261130000207_organizations_and_staff_invites.sql)
public.api_list_patient_care_plans(p_patient_id uuid, p_facility_id uuid DEFAULT NULL) RETURNS jsonb  -- (20261202000217_chronic_care_plans.sql)
public.api_list_patient_certificates( p_patient_id uuid DEFAULT NULL, p_facility_id uuid DEFAULT NULL ) RETURNS jsonb LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = ''  -- (20261202000219_medical_certificates.sql)
public.api_list_patient_encounters(p_patient_id uuid) returns table (  -- (20261113000147_patient_family_reads.sql)
public.api_list_patient_immunizations(p_patient_id uuid DEFAULT NULL) RETURNS jsonb  -- (20261202000218_care_messaging_and_immunizations.sql)
public.api_list_pharmacy_facilities() returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_list_processors() returns TABLE(name text, role text, data_processed text, data_location text, contract_status text, retention_note text, verified_at timestamp with time zone)  -- (20261117000178_read_limits_remainder.sql)
public.api_list_service_catalog(p_organization_id uuid) returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_list_settlement_batches( p_organization_id uuid, p_limit integer DEFAULT 30 ) RETURNS jsonb  -- (20261201000213_settlement_batches.sql)
public.api_list_specialties(p_bookable_only boolean DEFAULT false) RETURNS jsonb  -- (20260727000118_specialties.sql)
public.api_list_staff_invites( p_facility_id uuid ) RETURNS jsonb  -- (20261130000207_organizations_and_staff_invites.sql)
public.api_list_terminology_artifacts() RETURNS jsonb  -- (20261117000185_table_wrappers.sql)
public.api_list_unmapped_units() RETURNS jsonb  -- (20261126000202_security_gates_hardening.sql)
public.api_log_incident( p_organization_id uuid, p_severity text, p_title text, p_summary text default null ) returns jsonb  -- (20261115000161_facility_freeze_and_incidents.sql)
public.api_lookup_patient( p_cnic text DEFAULT NULL, p_card_token text DEFAULT NULL ) RETURNS jsonb  -- (20261126000203_privilege_export_merge_payment.sql)
public.api_lookup_patient_demographics( p_cnic text default null, p_card_token text default null ) returns table (  -- (20261115000155_front_desk_identity_lookup.sql)
public.api_mark_attachment_entered_in_error( p_attachment_id uuid, p_reason text DEFAULT NULL ) RETURNS jsonb  -- (20260711000091_lab_attachment_order_scoped.sql)
public.api_mark_care_messages_read(p_patient_id uuid, p_facility_id uuid) RETURNS integer  -- (20261202000218_care_messaging_and_immunizations.sql)
public.api_mark_dispense_entered_in_error( p_dispense_id uuid, p_reason text DEFAULT NULL ) RETURNS jsonb  -- (20260714000106_dispense_corrections_and_lists.sql)
public.api_mark_noshow( p_appointment_id uuid ) RETURNS jsonb  -- (20260727000119_appointment_lifecycle_rpcs.sql)
public.api_mark_notification_read( p_id uuid ) RETURNS jsonb  -- (20260711000077_notifications.sql)
public.api_mark_outbox_applied(p_idempotency_key text) returns jsonb  -- (20261117000189_outbox_applied_state.sql)
public.api_merge_patient( p_duplicate_id uuid, p_survivor_id uuid, p_reason text ) RETURNS jsonb  -- (20261126000203_privilege_export_merge_payment.sql)
public.api_override_medication_safety_hold( p_hold_id uuid, p_organization_id uuid, p_coded_reason text, p_override_reason text, p_stepup_password text ) RETURNS jsonb  -- (20261201000212_pharmacy_safety_hold.sql)
public.api_place_legal_hold( p_patient_id uuid, p_reason text, p_organization_id uuid DEFAULT NULL ) RETURNS jsonb  -- (20261126000202_security_gates_hardening.sql)
public.api_place_medication_safety_hold( p_medication_request_id uuid, p_organization_id uuid, p_dispensed_ingredient_rxcuis text[] DEFAULT NULL ) RETURNS jsonb  -- (20261201000212_pharmacy_safety_hold.sql)
public.api_probe_unclaimed_record(p_cnic text) RETURNS jsonb  -- (20260618000042_api_claim_flow.sql)
public.api_propose_terminology_change( p_organization_id uuid, p_system text, p_code text, p_proposed_display text, p_rationale text ) RETURNS jsonb  -- (20261117000171_terminology_review.sql)
public.api_record_identity_verification( p_verification_id uuid, p_status text, p_provider_transaction_id text default null, p_failure_code text default null, p_failure_class text default null, p_cost_minor bigint default null ) returns jsonb  -- (20261111000133_identity_verification.sql)
public.api_record_immunization( p_patient_id uuid, p_facility_id uuid, p_vaccine_code text, p_vaccine_name text, p_dose_number integer, p_administered_on date, p_lot_number text DEFAULT NULL, p_site text DEFAULT NULL, p_next_due_date date DEFAULT NULL, p_notes text DEFAULT NULL ) RETURNS uuid  -- (20261202000218_care_messaging_and_immunizations.sql)
public.api_record_login_attempt( p_email_hash text, p_ip inet DEFAULT NULL ) RETURNS jsonb  -- (20260618000016_admin_api_wrappers.sql)
public.api_record_observation( p_encounter_id uuid, p_code_system text, p_code_code text, p_code_display text, p_value_quantity numeric, p_value_unit text, p_effective_time timestamptz DEFAULT NULL, p_note text DEFAULT NULL ) RETURNS uuid  -- (20260707000060_encounter_documentation.sql)
public.api_record_payment( p_invoice_id uuid, p_amount numeric, p_method text, p_reference text DEFAULT NULL, p_idempotency_key text DEFAULT NULL ) RETURNS jsonb  -- (20261126000203_privilege_export_merge_payment.sql)
public.api_record_reset_attempt( p_email_hash text, p_ip inet DEFAULT NULL ) RETURNS jsonb  -- (20260618000016_admin_api_wrappers.sql)
public.api_record_security_event(p_event_type text, p_metadata jsonb DEFAULT NULL::jsonb) returns uuid  -- (20261117000178_read_limits_remainder.sql)
public.api_regenerate_card_token() RETURNS text  -- (20260618000040_api_card_and_consent_list.sql)
public.api_regenerate_provider_badge_token() RETURNS text  -- (20260707000066_provider_badge.sql)
public.api_register_patient( p_cnic text, p_given_name text, p_family_name text, p_birth_date date, p_gender text, p_phone text, p_email text default null, p_request_id text default null, p_organization_id uuid default null ) returns jsonb language plpgsql security definer set search_path = '' as $s2$  -- (20261126000200_api_register_patient_idempotency.sql)
public.api_register_patient_impl( p_cnic text, p_given_name text, p_family_name text, p_birth_date date, p_gender text, p_phone text, p_email text DEFAULT NULL::text, p_organization_id uuid DEFAULT NULL::uuid ) RETURNS jsonb  -- (20261126000201_cnic_concurrent_on_conflict.sql)
public.api_reject_service_request( p_service_request_id uuid, p_reason text ) RETURNS jsonb  -- (20260711000079_lab_lifecycle_rpcs.sql)
public.api_release_legal_hold( p_hold_id uuid, p_reason text ) RETURNS jsonb  -- (20261126000202_security_gates_hardening.sql)
public.api_remove_from_vault( p_resource_type text, p_resource_id uuid ) RETURNS void  -- (20260705000055_vault_boundary.sql)
public.api_replay_outbox_write( p_idempotency_key text, p_operation text, p_payload jsonb, p_base_version bigint, p_organization_id uuid DEFAULT NULL ) RETURNS jsonb  -- (20261126000202_security_gates_hardening.sql)
public.api_request_approval( p_action text, p_organization_id uuid, p_target_user_id uuid DEFAULT NULL, p_payload jsonb DEFAULT '{}'::jsonb ) RETURNS jsonb  -- (20261126000203_privilege_export_merge_payment.sql)
public.api_request_consent( p_patient_id uuid, p_grantee_type text, p_grantee_user_id uuid DEFAULT NULL, p_grantee_facility_id uuid DEFAULT NULL, p_scope text DEFAULT 'whole', p_category text DEFAULT NULL ) RETURNS uuid  -- (20260618000026_consent_api.sql)
public.api_reschedule_appointment(p_appointment_id uuid, p_new_start timestamp with time zone, p_new_end timestamp with time zone, p_is_overbook boolean DEFAULT false, p_overbook_reason text DEFAULT NULL::text) RETURNS jsonb  -- (20260905000127_refuse_past_windows.sql)
public.api_resolve_card_token(p_card_token text) returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_resolve_incident(p_incident_id uuid, p_summary text default null) returns jsonb  -- (20261115000164_incident_permission_before_existence.sql)
public.api_resolve_provider_badge(p_token text) returns jsonb  -- (20261117000178_read_limits_remainder.sql)
public.api_restore_encounter( p_organization_id uuid, p_encounter_id uuid ) returns boolean  -- (20261117000177_archive_rpcs.sql)
public.api_retract_observation( p_observation_id uuid, p_reason text ) RETURNS jsonb  -- (20261126000202_security_gates_hardening.sql)
public.api_reveal_record_to_providers( p_resource_type text, p_resource_id uuid ) RETURNS uuid  -- (20260707000065_consent_posture.sql)
public.api_review_break_glass( p_grant_id uuid, p_facility_id uuid, p_outcome text, p_note text ) RETURNS jsonb  -- (20261201000210_break_glass_hardening.sql)
public.api_review_organization_application( p_organization_id uuid, p_decision text, p_reason text DEFAULT NULL ) RETURNS jsonb  -- (20261130000207_organizations_and_staff_invites.sql)
public.api_revoke_all_consents( p_patient_id uuid, p_reason text DEFAULT NULL ) RETURNS jsonb  -- (20261201000209_consent_scoping.sql)
public.api_revoke_consent(p_consent_id uuid, p_base_version bigint DEFAULT 0) RETURNS void  -- (20261117000191_outbox_compare_and_set.sql)
public.api_revoke_family_proxy(p_relationship_id uuid) RETURNS jsonb LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = ''  -- (20261202000220_family_dependents_and_proxy_care.sql)
public.api_revoke_medical_certificate( p_certificate_id uuid, p_facility_id uuid, p_revocation_reason text ) RETURNS jsonb LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = ''  -- (20261202000219_medical_certificates.sql)
public.api_revoke_super_admin_access(p_grant_id uuid) RETURNS jsonb  -- (20261126000203_privilege_export_merge_payment.sql)
public.api_revoke_user_sessions( p_user_id uuid, p_session_id uuid DEFAULT NULL ) RETURNS jsonb  -- (20261126000203_privilege_export_merge_payment.sql)
public.api_save_attachment( p_patient_id uuid, p_path text, p_mime text, p_size bigint, p_sha256 text, p_encounter_id uuid DEFAULT NULL, p_category text DEFAULT 'report', p_title text DEFAULT NULL, p_allow_duplicate boolean DEFAULT false ) RETURNS uuid  -- (20260707000071_attachment_dedupe_controls.sql)
public.api_save_encounter( p_patient_id uuid, p_organization_id uuid, p_class_code text DEFAULT 'AMB', p_reason text DEFAULT NULL, p_note text DEFAULT NULL, p_assessment text DEFAULT NULL, p_encounter_id uuid DEFAULT NULL, p_part_of_encounter_id uuid DEFAULT NULL, p_episode_of_care_id uuid DEFAULT NULL, p_expected_updated_at timestamptz DEFAULT NULL ) RETURNS uuid  -- (20261126000202_security_gates_hardening.sql)
public.api_search_codes( p_system text, p_query text, p_limit integer default 20 ) returns jsonb  -- (20261115000168_read_rate_limits.sql)
public.api_search_codes_by_alias( p_query text, p_limit int DEFAULT 20 ) RETURNS jsonb  -- (20261117000170_terminology_artifacts.sql)
public.api_search_codes_unbudgeted( p_system text, p_query text, p_limit int DEFAULT 20 ) RETURNS jsonb  -- (20261117000170_terminology_artifacts.sql)
public.api_search_consent_grantees( p_query text, p_grantee_type text DEFAULT NULL ) RETURNS jsonb  -- (20260618000045_api_search_consent_grantees.sql)
public.api_search_providers( p_query text, p_mode text, p_organization_id uuid DEFAULT NULL, p_specialty_code text DEFAULT NULL ) RETURNS jsonb  -- (20260727000118_specialties.sql)
public.api_send_care_message( p_patient_id uuid, p_facility_id uuid, p_body text, p_category text DEFAULT 'general', p_reply_to_id uuid DEFAULT NULL ) RETURNS uuid  -- (20261202000218_care_messaging_and_immunizations.sql)
public.api_set_availability_delegate( p_practitioner_id uuid, p_delegate_user_id uuid, p_active boolean DEFAULT true ) RETURNS jsonb  -- (20260727000115_availability.sql)
public.api_set_availability_override( p_practitioner_id uuid, p_organization_id uuid, p_override_date date, p_kind text, p_starts_at_local time DEFAULT NULL, p_ends_at_local time DEFAULT NULL, p_slot_minutes int DEFAULT NULL, p_reason text DEFAULT NULL ) RETURNS jsonb  -- (20260727000115_availability.sql)
public.api_set_facility_freeze( p_organization_id uuid, p_frozen boolean, p_reason text ) RETURNS jsonb  -- (20261126000203_privilege_export_merge_payment.sql)
public.api_set_lab_safety_policy( p_organization_id uuid, p_critical_ack_minutes integer DEFAULT NULL, p_escalation_interval_minutes integer DEFAULT NULL, p_max_escalation_level integer DEFAULT NULL, p_tat_target_stat_minutes integer DEFAULT NULL, p_tat_target_urgent_minutes integer DEFAULT NULL, p_tat_target_routine_minutes integer DEFAULT NULL ) RETURNS jsonb  -- (20261201000211_lab_tat_and_critical_escalation.sql)
public.api_set_practitioner_specialties( p_practitioner_id uuid, p_codes text[], p_primary text DEFAULT NULL, p_for_user_id uuid DEFAULT NULL ) RETURNS jsonb  -- (20260727000118_specialties.sql)
public.api_set_record_sharing_posture( p_posture text, p_stepup_password text ) RETURNS void  -- (20260707000065_consent_posture.sql)
public.api_set_reminder_preferences( p_leads int[] ) RETURNS jsonb  -- (20260727000121_reminders.sql)
public.api_set_vault_pin( p_pin text, p_current_pin text DEFAULT NULL, p_account_password text DEFAULT NULL ) RETURNS void  -- (20260706000056_vault_stepup_enforcement.sql)
public.api_settle_settlement_batch( p_batch_id uuid, p_organization_id uuid ) RETURNS jsonb  -- (20261201000213_settlement_batches.sql)
public.api_start_episode( p_patient_id uuid, p_title text, p_type_system text DEFAULT NULL, p_type_code text DEFAULT NULL, p_type_display text DEFAULT NULL, p_encounter_id uuid DEFAULT NULL ) RETURNS uuid  -- (20260707000068_episode_of_care.sql)
public.api_start_identity_verification( p_organization_id uuid, p_patient_id uuid, p_service_code text, p_request_id text, p_consent_id uuid default null ) returns jsonb  -- (20261111000133_identity_verification.sql)
public.api_start_treatment_encounter( p_patient_id uuid, p_organization_id uuid DEFAULT NULL, p_purpose text DEFAULT 'treatment' ) RETURNS jsonb  -- (20260707000069_treatment_encounter_resume.sql)
public.api_submit_organization_application( p_org_name text, p_legal_registration_no text, p_facility_name text, p_facility_type text, p_city text DEFAULT NULL, p_booking_mode text DEFAULT 'appointments', p_verification_docs jsonb DEFAULT '[]'::jsonb ) RETURNS jsonb  -- (20261130000207_organizations_and_staff_invites.sql)
public.api_unmerge_patient( p_patient_id uuid, p_reason text ) returns jsonb  -- (20261113000149_merge_permission_not_chart_access.sql)
public.api_update_care_plan( p_plan_id uuid, p_facility_id uuid, p_status text DEFAULT NULL, p_current_value text DEFAULT NULL, p_next_review_date date DEFAULT NULL, p_care_instructions text DEFAULT NULL ) RETURNS jsonb  -- (20261202000217_chronic_care_plans.sql)
public.api_update_consent_scope( p_consent_id uuid, p_access_level text DEFAULT NULL, p_expires_at timestamptz DEFAULT NULL, p_clear_expiry boolean DEFAULT false ) RETURNS jsonb  -- (20261201000209_consent_scoping.sql)
public.api_update_emergency_contact( p_name text, p_phone text, p_base_version bigint DEFAULT NULL ) RETURNS jsonb  -- (20261126000205_emergency_contact_rpc.sql)
public.api_update_my_asserted_fact( p_kind text, -- 'allergy' | 'condition' p_id uuid, p_clinical_status text DEFAULT NULL, p_note text DEFAULT NULL, p_base_version bigint DEFAULT 0 ) RETURNS void  -- (20261117000191_outbox_compare_and_set.sql)
public.api_update_referral_status( p_referral_id uuid, p_facility_id uuid, p_status text, p_response_note text DEFAULT NULL ) RETURNS jsonb  -- (20261202000216_clinical_referrals.sql)
public.api_upsert_availability_template( p_practitioner_id uuid, p_organization_id uuid, p_weekday int, p_starts_at_local time, p_ends_at_local time, p_slot_minutes int, p_effective_from date DEFAULT NULL, p_effective_to date DEFAULT NULL, p_active boolean DEFAULT true, p_id uuid DEFAULT NULL ) RETURNS jsonb  -- (20260727000115_availability.sql)
public.api_upsert_result_observation( p_service_request_id uuid, p_diagnostic_report_id uuid, p_code_system text, p_code text, p_code_display text DEFAULT NULL, p_value_type text DEFAULT 'quantity', p_value_quantity numeric DEFAULT NULL, p_value_string text DEFAULT NULL, p_value_boolean boolean DEFAULT NULL, p_value_integer integer DEFAULT NULL, p_value_codeable_system text DEFAULT NULL, p_value_codeable_code text DEFAULT NULL, p_value_codeable_display text DEFAULT NULL, p_unit text DEFAULT NULL, p_range_low numeric DEFAULT NULL, p_range_high numeric DEFAULT NULL, p_range_unit text DEFAULT NULL, p_manual_critical boolean DEFAULT false, p_interpretation_override text DEFAULT NULL, p_note text DEFAULT NULL ) RETURNS uuid  -- (20260711000097_freetext_observation_dedupe.sql)
public.api_validate_fhir_export( p_patient_id uuid, p_organization_id uuid DEFAULT NULL ) RETURNS jsonb  -- (20261126000204_fhir_r4_export_and_validation.sql)
public.api_vault_lock() RETURNS void  -- (20260707000074_vault_lock_rpc.sql)
public.api_vault_unlock( p_pin text, p_method text DEFAULT 'pin' ) RETURNS jsonb  -- (20260706000056_vault_stepup_enforcement.sql)
public.api_verify_medical_certificate(p_verification_code text) RETURNS jsonb LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = ''  -- (20261202000219_medical_certificates.sql)
public.api_verify_password(p_password text) returns boolean  -- (20261117000178_read_limits_remainder.sql)
public.api_verify_settlement_batch( p_batch_id uuid, p_organization_id uuid ) RETURNS jsonb  -- (20261201000213_settlement_batches.sql)
public.api_verify_vault_pin(p_pin text) RETURNS boolean  -- (20260705000055_vault_boundary.sql)
public.api_void_invoice( p_invoice_id uuid, p_reason text ) RETURNS jsonb  -- (20261126000202_security_gates_hardening.sql)
```

---

## 5. GOLDEN REFERENCE MIGRATION (`20261202000216_clinical_referrals.sql`)
Follow this EXACT pattern for every new migration (RLS, audit trigger, rate-limit trigger, 0-leak authority-first RPCs):

```sql
-- 20261202000216_clinical_referrals.sql
--
-- Cross-facility clinical referrals backend.
--
-- Security invariants:
--   1. public.clinical_referrals has RLS ENABLED + FORCE ROW LEVEL SECURITY.
--      Only authenticated SELECT is granted (fail-closed policy: active user who
--      is patient self OR has facility access to from_facility_id or to_facility_id).
--      All mutations happen exclusively via SECURITY DEFINER RPCs.
--   2. Immutable audit trigger (authz.audit_row()) and write rate-limit trigger
--      (authz.rate_limit_write()) attached to public.clinical_referrals.
--   3. All 4 RPCs are VOLATILE SECURITY DEFINER SET search_path = '', invoke
--      PERFORM authz.rate_limit(...) directly in their bodies, revoke PUBLIC/anon
--      EXECUTE, grant EXECUTE to authenticated, and enforce 0-leak authority-first
--      authorization checks.

-- ── 1. Table & Indexes ───────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.clinical_referrals (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id        uuid NOT NULL REFERENCES public.patients(id),
  encounter_id      uuid REFERENCES public.encounters(id),
  from_facility_id  uuid NOT NULL REFERENCES public.facilities(id),
  to_facility_id    uuid REFERENCES public.facilities(id),
  referring_user_id uuid NOT NULL REFERENCES auth.users(id),
  target_specialty  text NOT NULL CHECK (char_length(btrim(target_specialty)) > 0),
  priority          text NOT NULL DEFAULT 'routine'
                      CHECK (priority IN ('routine', 'urgent', 'stat')),
  status            text NOT NULL DEFAULT 'pending'
                      CHECK (status IN ('pending', 'accepted', 'completed', 'declined', 'cancelled')),
  reason_text       text NOT NULL CHECK (char_length(btrim(reason_text)) >= 10),
  clinical_notes    text,
  response_note     text,
  responded_by      uuid REFERENCES auth.users(id),
  responded_at      timestamptz,
  created_at        timestamptz NOT NULL DEFAULT now(),
  updated_at        timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_clinical_referrals_patient_created
  ON public.clinical_referrals (patient_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_clinical_referrals_from_status_created
  ON public.clinical_referrals (from_facility_id, status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_clinical_referrals_to_status_created
  ON public.clinical_referrals (to_facility_id, status, created_at DESC);

-- ── 2. RLS, Grants & Triggers ────────────────────────────────────────────────
ALTER TABLE public.clinical_referrals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clinical_referrals FORCE ROW LEVEL SECURITY;

REVOKE ALL ON public.clinical_referrals FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.clinical_referrals TO authenticated;

DROP POLICY IF EXISTS p_clinical_referrals_select ON public.clinical_referrals;
CREATE POLICY p_clinical_referrals_select ON public.clinical_referrals
  FOR SELECT
  TO authenticated
  USING (
    (SELECT authz.is_active((SELECT auth.uid())))
    AND (
      (SELECT authz.is_patient_self(clinical_referrals.patient_id))
      OR (SELECT authz.has_facility_access(clinical_referrals.from_facility_id))
      OR (
        clinical_referrals.to_facility_id IS NOT NULL
        AND (SELECT authz.has_facility_access(clinical_referrals.to_facility_id))
      )
    )
  );

DROP TRIGGER IF EXISTS clinical_referrals_audit ON public.clinical_referrals;
CREATE TRIGGER clinical_referrals_audit
  AFTER INSERT OR UPDATE OR DELETE ON public.clinical_referrals
  FOR EACH ROW EXECUTE FUNCTION authz.audit_row();

DROP TRIGGER IF EXISTS rate_limit_write ON public.clinical_referrals;
CREATE TRIGGER rate_limit_write
  BEFORE INSERT OR UPDATE ON public.clinical_referrals
  FOR EACH ROW EXECUTE FUNCTION authz.rate_limit_write();

-- ── 3. RPC 1: api_create_clinical_referral ───────────────────────────────────
CREATE OR REPLACE FUNCTION public.api_create_clinical_referral(
  p_patient_id       uuid,
  p_from_facility_id uuid,
  p_target_specialty text,
  p_reason_text      text,
  p_priority         text DEFAULT 'routine',
  p_to_facility_id   uuid DEFAULT NULL,
  p_encounter_id     uuid DEFAULT NULL,
  p_clinical_notes   text DEFAULT NULL
)
RETURNS uuid
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid  uuid := (SELECT auth.uid());
  v_root uuid;
  v_id   uuid;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'not_authenticated' USING ERRCODE = 'P0001';
  END IF;

  PERFORM authz.rate_limit('clinical_write', 240, 60);

  IF NOT (SELECT authz.is_active(v_uid))
     OR p_from_facility_id IS NULL
     OR NOT (SELECT authz.has_facility_access(p_from_facility_id))
     OR NOT (SELECT authz.has_permission('encounter.write', p_from_facility_id)) THEN
    RAISE EXCEPTION 'not_authorized' USING ERRCODE = 'P0001';
  END IF;

  -- 0-leak: missing patient and unauthorized patient raise identical 'not_authorized'.
  IF p_patient_id IS NULL
     OR NOT EXISTS (SELECT 1 FROM public.patients p WHERE p.id = p_patient_id) THEN
    RAISE EXCEPTION 'not_authorized' USING ERRCODE = 'P0001';
  END IF;

  v_root := public.patient_root(p_patient_id);

  IF NOT (SELECT authz.has_patient_access(v_root, 'encounters')) THEN
    RAISE EXCEPTION 'not_authorized' USING ERRCODE = 'P0001';
  END IF;

  IF p_encounter_id IS NOT NULL
     AND NOT EXISTS (
       SELECT 1
       FROM public.encounters e
       WHERE e.id = p_encounter_id
         AND e.patient_id = ANY(public.patient_ids(v_root))
         AND e.organization_id = p_from_facility_id
     ) THEN
    RAISE EXCEPTION 'not_authorized' USING ERRCODE = 'P0001';
  END IF;

  IF p_priority IS NULL OR p_priority NOT IN ('routine', 'urgent', 'stat') THEN
    RAISE EXCEPTION 'invalid_argument' USING ERRCODE = 'P0001';
  END IF;

  IF p_target_specialty IS NULL OR char_length(btrim(p_target_specialty)) = 0 THEN
    RAISE EXCEPTION 'invalid_argument' USING ERRCODE = 'P0001';
  END IF;

  IF p_reason_text IS NULL OR char_length(btrim(p_reason_text)) < 10 THEN
    RAISE EXCEPTION 'invalid_argument' USING ERRCODE = 'P0001';
  END IF;

  IF p_to_facility_id IS NOT NULL
     AND NOT EXISTS (SELECT 1 FROM public.facilities f WHERE f.id = p_to_facility_id) THEN
    RAISE EXCEPTION 'invalid_argument' USING ERRCODE = 'P0001';
  END IF;

  INSERT INTO public.clinical_referrals (
    patient_id,
    encounter_id,
    from_facility_id,
    to_facility_id,
    referring_user_id,
    target_specialty,
    priority,
    status,
    reason_text,
    clinical_notes
  )
  VALUES (
    v_root,
    p_encounter_id,
    p_from_facility_id,
    p_to_facility_id,
    v_uid,
    btrim(p_target_specialty),
    p_priority,
    'pending',
    btrim(p_reason_text),
    NULLIF(btrim(p_clinical_notes), '')
  )
  RETURNING id INTO v_id;

  RETURN v_id;
END;
$$;

REVOKE ALL ON FUNCTION public.api_create_clinical_referral(uuid, uuid, text, text, text, uuid, uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.api_create_clinical_referral(uuid, uuid, text, text, text, uuid, uuid, text) TO authenticated;

-- ── 4. RPC 2: api_list_facility_referrals ────────────────────────────────────
CREATE OR REPLACE FUNCTION public.api_list_facility_referrals(
  p_facility_id uuid,
  p_direction   text DEFAULT 'all',
  p_status      text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid   uuid := (SELECT auth.uid());
  v_items jsonb := '[]'::jsonb;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'not_authenticated' USING ERRCODE = 'P0001';
  END IF;

  PERFORM authz.rate_limit('clinical_read', 600, 3600);

  IF NOT (SELECT authz.is_active(v_uid))
     OR p_facility_id IS NULL
     OR NOT (SELECT authz.has_facility_access(p_facility_id)) THEN
    RAISE EXCEPTION 'not_authorized' USING ERRCODE = 'P0001';
  END IF;

  IF p_direction IS NULL OR p_direction NOT IN ('all', 'outgoing', 'incoming') THEN
    RAISE EXCEPTION 'invalid_argument' USING ERRCODE = 'P0001';
  END IF;

  IF p_status IS NOT NULL
     AND p_status NOT IN ('pending', 'accepted', 'completed', 'declined', 'cancelled') THEN
    RAISE EXCEPTION 'invalid_argument' USING ERRCODE = 'P0001';
  END IF;

  SELECT COALESCE(
    jsonb_agg(
      jsonb_build_object(
        'id',                       r.id,
        'patient_id',               r.patient_id,
        'encounter_id',             r.encounter_id,
        'app_id',                   p.app_id,
        'full_name',                NULLIF(btrim(COALESCE(p.given_name, '') || ' ' || COALESCE(p.family_name, '')), ''),
        'from_facility_id',         r.from_facility_id,
        'from_facility_name',       ff.name,
        'to_facility_id',           r.to_facility_id,
        'to_facility_name',         tf.name,
        'referring_user_id',        r.referring_user_id,
        'referring_clinician_name', COALESCE(
                                      NULLIF(btrim(COALESCE(pr.given_name, '') || ' ' || COALESCE(pr.family_name, '')), ''),
                                      NULLIF(btrim(prof.display_name), ''),
                                      'Clinician'
                                    ),
        'target_specialty',         r.target_specialty,
        'priority',                 r.priority,
        'status',                   r.status,
        'reason_text',              r.reason_text,
        'clinical_notes',           r.clinical_notes,
        'response_note',            r.response_note,
        'responded_by',             r.responded_by,
        'created_at',               r.created_at,
        'responded_at',             r.responded_at,
        'updated_at',               r.updated_at,
        'direction',                CASE
                                      WHEN p_direction = 'incoming' THEN 'incoming'
                                      WHEN p_direction = 'outgoing' THEN 'outgoing'
                                      WHEN r.from_facility_id = p_facility_id THEN 'outgoing'
                                      ELSE 'incoming'
                                    END
      )
      ORDER BY
        CASE r.priority WHEN 'stat' THEN 1 WHEN 'urgent' THEN 2 ELSE 3 END ASC,
        r.created_at DESC,
        r.id DESC
    ),
    '[]'::jsonb
  )
  INTO v_items
  FROM public.clinical_referrals r
  JOIN public.patients p          ON p.id = r.patient_id
  JOIN public.facilities ff       ON ff.id = r.from_facility_id
  LEFT JOIN public.facilities tf  ON tf.id = r.to_facility_id
  LEFT JOIN public.practitioners pr ON pr.user_id = r.referring_user_id
  LEFT JOIN public.profiles prof    ON prof.id = r.referring_user_id
  WHERE (
          (p_direction = 'outgoing' AND r.from_facility_id = p_facility_id)
          OR (p_direction = 'incoming' AND r.to_facility_id = p_facility_id)
          OR (p_direction = 'all' AND (r.from_facility_id = p_facility_id OR r.to_facility_id = p_facility_id))
        )
    AND (p_status IS NULL OR r.status = p_status);

  INSERT INTO authz.audit_log (actor_uid, actor_role, table_name, row_pk, action, new_data)
  VALUES (
    v_uid,
    (SELECT authz.current_role_at(p_facility_id)),
    'clinical_referrals',
    NULL,
    'READ',
    jsonb_build_object(
      'op',          'list_facility_referrals',
      'facility_id', p_facility_id,
      'direction',   p_direction,
      'status',      p_status,
      'returned',    jsonb_array_length(v_items)
    )
  );

  RETURN v_items;
END;
$$;

REVOKE ALL ON FUNCTION public.api_list_facility_referrals(uuid, text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.api_list_facility_referrals(uuid, text, text) TO authenticated;

-- ── 5. RPC 3: api_list_my_referrals ──────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.api_list_my_referrals()
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid        uuid := (SELECT auth.uid());
  v_patient_id uuid;
  v_family     uuid[];
  v_items      jsonb := '[]'::jsonb;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'not_authenticated' USING ERRCODE = 'P0001';
  END IF;

  PERFORM authz.rate_limit('clinical_read', 600, 3600);

  IF NOT (SELECT authz.is_active(v_uid)) THEN
    RAISE EXCEPTION 'not_authorized' USING ERRCODE = 'P0001';
  END IF;

  SELECT p.id INTO v_patient_id
  FROM public.patients p
  WHERE p.user_id = v_uid
    AND p.merged_into IS NULL
  LIMIT 1;

  IF v_patient_id IS NULL THEN
    RETURN '[]'::jsonb;
  END IF;

  v_family := public.patient_ids(v_patient_id);

  SELECT COALESCE(
    jsonb_agg(
      jsonb_build_object(
        'id',                       r.id,
        'patient_id',               r.patient_id,
        'encounter_id',             r.encounter_id,
        'from_facility_id',         r.from_facility_id,
        'from_facility_name',       ff.name,
        'to_facility_id',           r.to_facility_id,
        'to_facility_name',         tf.name,
        'referring_clinician_name', COALESCE(
                                      NULLIF(btrim(COALESCE(pr.given_name, '') || ' ' || COALESCE(pr.family_name, '')), ''),
                                      NULLIF(btrim(prof.display_name), ''),
                                      'Clinician'
                                    ),
        'target_specialty',         r.target_specialty,
        'priority',                 r.priority,
        'status',                   r.status,
        'reason_text',              r.reason_text,
        'clinical_notes',           r.clinical_notes,
        'response_note',            r.response_note,
        'created_at',               r.created_at,
        'responded_at',             r.responded_at,
        'updated_at',               r.updated_at
      )
      ORDER BY r.created_at DESC, r.id DESC
    ),
    '[]'::jsonb
  )
  INTO v_items
  FROM public.clinical_referrals r
  JOIN public.facilities ff         ON ff.id = r.from_facility_id
  LEFT JOIN public.facilities tf    ON tf.id = r.to_facility_id
  LEFT JOIN public.practitioners pr ON pr.user_id = r.referring_user_id
  LEFT JOIN public.profiles prof    ON prof.id = r.referring_user_id
  WHERE r.patient_id = ANY(v_family);

  RETURN v_items;
END;
$$;

REVOKE ALL ON FUNCTION public.api_list_my_referrals() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.api_list_my_referrals() TO authenticated;

-- ── 6. RPC 4: api_update_referral_status ─────────────────────────────────────
CREATE OR REPLACE FUNCTION public.api_update_referral_status(
  p_referral_id   uuid,
  p_facility_id   uuid,
  p_status        text,
  p_response_note text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid       uuid := (SELECT auth.uid());
  v_ref       public.clinical_referrals;
  v_updated   public.clinical_referrals;
  v_from_name text;
  v_to_name   text;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'not_authenticated' USING ERRCODE = 'P0001';
  END IF;

  PERFORM authz.rate_limit('clinical_write', 240, 60);

  IF NOT (SELECT authz.is_active(v_uid))
     OR p_facility_id IS NULL
     OR NOT (SELECT authz.has_facility_access(p_facility_id))
     OR NOT (
       (SELECT authz.has_permission('encounter.write', p_facility_id))
       OR (SELECT authz.has_permission('staff.manage', p_facility_id))
     ) THEN
    RAISE EXCEPTION 'not_authorized' USING ERRCODE = 'P0001';
  END IF;

  -- 0-leak: missing referral or referral belonging to another facility raises 'not_authorized'.
  IF p_referral_id IS NULL THEN
    RAISE EXCEPTION 'not_authorized' USING ERRCODE = 'P0001';
  END IF;

  SELECT r.* INTO v_ref
  FROM public.clinical_referrals r
  WHERE r.id = p_referral_id
    AND (r.from_facility_id = p_facility_id OR r.to_facility_id = p_facility_id)
  FOR UPDATE;

  IF v_ref.id IS NULL THEN
    RAISE EXCEPTION 'not_authorized' USING ERRCODE = 'P0001';
  END IF;

  IF p_status IS NULL OR p_status NOT IN ('accepted', 'completed', 'declined', 'cancelled') THEN
    RAISE EXCEPTION 'invalid_argument' USING ERRCODE = 'P0001';
  END IF;

  -- Enforce facility-side transition authority.
  IF p_status = 'cancelled' THEN
    IF v_ref.from_facility_id <> p_facility_id THEN
      RAISE EXCEPTION 'not_authorized' USING ERRCODE = 'P0001';
    END IF;
  ELSE
    -- 'accepted' | 'declined' | 'completed' allowed by to_facility_id,
    -- or by from_facility_id when to_facility_id IS NULL (open specialty referral).
    IF NOT (
      (v_ref.to_facility_id IS NOT NULL AND v_ref.to_facility_id = p_facility_id)
      OR (v_ref.to_facility_id IS NULL AND v_ref.from_facility_id = p_facility_id)
    ) THEN
      RAISE EXCEPTION 'not_authorized' USING ERRCODE = 'P0001';
    END IF;
  END IF;

  -- Terminal referrals cannot be transitioned again.
  IF v_ref.status IN ('completed', 'declined', 'cancelled') THEN
    RAISE EXCEPTION 'invalid_state_transition' USING ERRCODE = 'P0001';
  END IF;

  UPDATE public.clinical_referrals
     SET status        = p_status,
         response_note = COALESCE(NULLIF(btrim(p_response_note), ''), response_note),
         responded_by  = v_uid,
         responded_at  = now(),
         updated_at    = now()
   WHERE id = v_ref.id
  RETURNING * INTO v_updated;

  SELECT f.name INTO v_from_name FROM public.facilities f WHERE f.id = v_updated.from_facility_id;
  IF v_updated.to_facility_id IS NOT NULL THEN
    SELECT f.name INTO v_to_name FROM public.facilities f WHERE f.id = v_updated.to_facility_id;
  END IF;

  RETURN jsonb_build_object(
    'id',                 v_updated.id,
    'patient_id',         v_updated.patient_id,
    'encounter_id',       v_updated.encounter_id,
    'from_facility_id',   v_updated.from_facility_id,
    'from_facility_name', v_from_name,
    'to_facility_id',     v_updated.to_facility_id,
    'to_facility_name',   v_to_name,
    'referring_user_id',  v_updated.referring_user_id,
    'target_specialty',   v_updated.target_specialty,
    'priority',           v_updated.priority,
    'status',             v_updated.status,
    'reason_text',        v_updated.reason_text,
    'clinical_notes',     v_updated.clinical_notes,
    'response_note',      v_updated.response_note,
    'responded_by',       v_updated.responded_by,
    'responded_at',       v_updated.responded_at,
    'created_at',         v_updated.created_at,
    'updated_at',         v_updated.updated_at
  );
END;
$$;

REVOKE ALL ON FUNCTION public.api_update_referral_status(uuid, uuid, text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.api_update_referral_status(uuid, uuid, text, text) TO authenticated;

```

---

## 6. GOLDEN REFERENCE pgTAP TEST SUITE (`clinical_referrals_test.sql`)

```sql
-- Cross-facility clinical referrals pgTAP suite (20261202000216_clinical_referrals.sql).
BEGIN;

CREATE EXTENSION IF NOT EXISTS pgtap WITH SCHEMA extensions;

SELECT plan(24);

-- ── Fixtures ──────────────────────────────────────────────────────────────────
-- Users:
--   cr_doc_a   (fa00...01): doctor at Facility A
--   cr_doc_b   (fa00...02): doctor at Facility B
--   cr_doc_c   (fa00...03): doctor at Facility C (foreign tenant)
--   cr_pat_u   (fa00...04): patient user linked to Patient 1
--   cr_nopat_u (fa00...05): authenticated user with NO patient row
INSERT INTO auth.users (instance_id, id, aud, role, email) VALUES
  ('00000000-0000-0000-0000-000000000000', 'fa000000-0000-0000-0000-000000000001', 'authenticated', 'authenticated', 'cr_doc_a@test.wumi'),
  ('00000000-0000-0000-0000-000000000000', 'fa000000-0000-0000-0000-000000000002', 'authenticated', 'authenticated', 'cr_doc_b@test.wumi'),
  ('00000000-0000-0000-0000-000000000000', 'fa000000-0000-0000-0000-000000000003', 'authenticated', 'authenticated', 'cr_doc_c@test.wumi'),
  ('00000000-0000-0000-0000-000000000000', 'fa000000-0000-0000-0000-000000000004', 'authenticated', 'authenticated', 'cr_pat_u@test.wumi'),
  ('00000000-0000-0000-0000-000000000000', 'fa000000-0000-0000-0000-000000000005', 'authenticated', 'authenticated', 'cr_nopat@test.wumi');

UPDATE public.profiles SET display_name = 'Dr. Amina Khan' WHERE id = 'fa000000-0000-0000-0000-000000000001';

INSERT INTO public.facilities (id, name, type) VALUES
  ('fb000000-0000-0000-0000-000000000001', 'Referral Clinic A',   'clinic'),
  ('fb000000-0000-0000-0000-000000000002', 'Referral Hospital B', 'hospital'),
  ('fb000000-0000-0000-0000-000000000003', 'Foreign Clinic C',    'clinic');

INSERT INTO public.facility_memberships (user_id, facility_id, role) VALUES
  ('fa000000-0000-0000-0000-000000000001', 'fb000000-0000-0000-0000-000000000001', 'doctor'),
  ('fa000000-0000-0000-0000-000000000002', 'fb000000-0000-0000-0000-000000000002', 'doctor'),
  ('fa000000-0000-0000-0000-000000000003', 'fb000000-0000-0000-0000-000000000003', 'doctor');

INSERT INTO public.practitioners (user_id, given_name, family_name, qualification) VALUES
  ('fa000000-0000-0000-0000-000000000001', 'Amina', 'Khan', 'MBBS, FCPS');

-- Patients:
--   p1 (fc00...01): linked to cr_pat_u, consented to Facility A + active encounter at A
--   p2 (fc00...02): NO consent/encounter with Facility A (unauthorized patient test)
INSERT INTO public.patients (id, user_id, app_id, given_name, family_name, gender, birth_date, managing_organization) VALUES
  ('fc000000-0000-0000-0000-000000000001', 'fa000000-0000-0000-0000-000000000004', authz.issue_app_id(), 'Tariq', 'Jamil', 'male', '1984-05-11', 'fb000000-0000-0000-0000-000000000001'),
  ('fc000000-0000-0000-0000-000000000002', NULL,                                   authz.issue_app_id(), 'Nadia', 'Raza',  'female', '1992-08-22', 'fb000000-0000-0000-0000-000000000003');

INSERT INTO public.encounters (id, patient_id, organization_id, status, class_code, period_start, recorded_by) VALUES
  ('fd000000-0000-0000-0000-000000000001', 'fc000000-0000-0000-0000-000000000001', 'fb000000-0000-0000-0000-000000000001', 'in-progress', 'AMB', now(), 'fa000000-0000-0000-0000-000000000001');

-- ── (1)-(4) Unauthenticated refusals & privilege checks ───────────────────────
SELECT ok(
  NOT has_function_privilege('anon',   'public.api_create_clinical_referral(uuid,uuid,text,text,text,uuid,uuid,text)', 'EXECUTE')
  AND NOT has_function_privilege('public', 'public.api_list_facility_referrals(uuid,text,text)', 'EXECUTE')
  AND NOT has_function_privilege('anon',   'public.api_list_my_referrals()', 'EXECUTE')
  AND NOT has_function_privilege('anon',   'public.api_update_referral_status(uuid,uuid,text,text)', 'EXECUTE'),
  '(1) PUBLIC/anon have zero EXECUTE privilege on all 4 referral RPCs'
);

SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claims', '{}', true);

SELECT throws_ok(
  $$SELECT public.api_create_clinical_referral(
      'fc000000-0000-0000-0000-000000000001',
      'fb000000-0000-0000-0000-000000000001',
      'Cardiology', 'Persistent chest discomfort on exertion')$$,
  'P0001', 'not_authenticated',
  '(2) unauthenticated api_create_clinical_referral raises not_authenticated'
);

SELECT throws_ok(
  $$SELECT public.api_list_facility_referrals('fb000000-0000-0000-0000-000000000001')$$,
  'P0001', 'not_authenticated',
  '(3) unauthenticated api_list_facility_referrals raises not_authenticated'
);

SELECT throws_ok(
  $$SELECT public.api_list_my_referrals()$$,
  'P0001', 'not_authenticated',
  '(4) unauthenticated api_list_my_referrals raises not_authenticated'
);

SELECT throws_ok(
  $$SELECT public.api_update_referral_status(
      '99999999-9999-9999-9999-999999999999',
      'fb000000-0000-0000-0000-000000000001',
      'cancelled')$$,
  'P0001', 'not_authenticated',
  '(5) unauthenticated api_update_referral_status raises not_authenticated'
);

-- ── (6) Direct table write refusal ────────────────────────────────────────────
SELECT set_config('request.jwt.claims', '{"sub":"fa000000-0000-0000-0000-000000000001","role":"authenticated"}', true);

SELECT throws_ok(
  $$INSERT INTO public.clinical_referrals (patient_id, from_facility_id, referring_user_id, target_specialty, reason_text)
    VALUES ('fc000000-0000-0000-0000-000000000001','fb000000-0000-0000-0000-000000000001','fa000000-0000-0000-0000-000000000001','Cardiology','Direct insert attempt should fail')$$,
  '42501', NULL,
  '(6) direct INSERT on clinical_referrals by authenticated fails with 42501'
);

-- ── (7)-(11) api_create_clinical_referral validation & authorization ──────────
SELECT throws_ok(
  $$SELECT public.api_create_clinical_referral(
      'fc000000-0000-0000-0000-000000000001',
      'fb000000-0000-0000-0000-000000000002',
      'Cardiology', 'Cross-tenant facility spoofing attempt')$$,
  'P0001', 'not_authorized',
  '(7) doctor at A cannot create referral from facility B'
);

SELECT throws_ok(
  $$SELECT public.api_create_clinical_referral(
      'fc000000-0000-0000-0000-000000000002',
      'fb000000-0000-0000-0000-000000000001',
      'Cardiology', 'Unauthorized patient without consent or encounter')$$,
  'P0001', 'not_authorized',
  '(8) doctor at A cannot create referral for patient without access'
);

SELECT throws_ok(
  $$SELECT public.api_create_clinical_referral(
      '99999999-9999-9999-9999-999999999999',
      'fb000000-0000-0000-0000-000000000001',
      'Cardiology', 'Non-existent patient id must be 0-leak')$$,
  'P0001', 'not_authorized',
  '(9) missing patient raises identical not_authorized (0-leak)'
);

SELECT throws_ok(
  $$SELECT public.api_create_clinical_referral(
      'fc000000-0000-0000-0000-000000000001',
      'fb000000-0000-0000-0000-000000000001',
      'Cardiology', 'Too short', 'routine')$$,
  'P0001', 'invalid_argument',
  '(10) reason_text shorter than 10 chars raises invalid_argument'
);

SELECT throws_ok(
  $$SELECT public.api_create_clinical_referral(
      'fc000000-0000-0000-0000-000000000001',
      'fb000000-0000-0000-0000-000000000001',
      'Cardiology', 'Valid clinical reason over ten characters', 'critical')$$,
  'P0001', 'invalid_argument',
  '(11) invalid priority raises invalid_argument'
);

-- Create 3 referrals from Facility A for Patient 1:
--   ref_stat:    directed A -> B, priority = stat
--   ref_urgent:  directed A -> B, priority = urgent (will be cancelled by A)
--   ref_open:    open A -> NULL,  priority = routine (will be completed by A)
SELECT set_config('test.ref_open',
  public.api_create_clinical_referral(
    'fc000000-0000-0000-0000-000000000001',
    'fb000000-0000-0000-0000-000000000001',
    'Endocrinology',
    'Routine diabetes management follow-up and insulin titration review.',
    'routine',
    NULL,
    'fd000000-0000-0000-0000-000000000001',
    'Latest HbA1c 7.9%'
  )::text, true);

SELECT set_config('test.ref_urgent',
  public.api_create_clinical_referral(
    'fc000000-0000-0000-0000-000000000001',
    'fb000000-0000-0000-0000-000000000001',
    'Nephrology',
    'Urgent nephrology consult for declining eGFR trend over two visits.',
    'urgent',
    'fb000000-0000-0000-0000-000000000002',
    'fd000000-0000-0000-0000-000000000001',
    NULL
  )::text, true);

SELECT set_config('test.ref_stat',
  public.api_create_clinical_referral(
    'fc000000-0000-0000-0000-000000000001',
    'fb000000-0000-0000-0000-000000000001',
    'Cardiology',
    'STAT cardiology consult for acute ST-T changes and chest pain.',
    'stat',
    'fb000000-0000-0000-0000-000000000002',
    'fd000000-0000-0000-0000-000000000001',
    'Troponin pending'
  )::text, true);

-- ── (12)-(15) api_list_facility_referrals ordering, joins & isolation ─────────
SELECT is(
  (SELECT array_agg(elem ->> 'priority')
     FROM jsonb_array_elements(
       public.api_list_facility_referrals('fb000000-0000-0000-0000-000000000001', 'outgoing', NULL)
     ) AS elem),
  ARRAY['stat', 'urgent', 'routine']::text[],
  '(12) api_list_facility_referrals orders by priority (stat -> urgent -> routine)'
);

SELECT ok(
  (SELECT (elem ->> 'full_name') = 'Tariq Jamil'
      AND (elem ->> 'from_facility_name') = 'Referral Clinic A'
      AND (elem ->> 'to_facility_name') = 'Referral Hospital B'
      AND (elem ->> 'referring_clinician_name') = 'Amina Khan'
      AND (elem ->> 'direction') = 'outgoing'
     FROM jsonb_array_elements(
       public.api_list_facility_referrals('fb000000-0000-0000-0000-000000000001', 'all', 'pending')
     ) AS elem
     WHERE elem ->> 'id' = current_setting('test.ref_stat')),
  '(13) api_list_facility_referrals returns joined patient, facility, clinician names and direction'
);

SELECT throws_ok(
  $$SELECT public.api_list_facility_referrals('fb000000-0000-0000-0000-000000000001', 'sideways', NULL)$$,
  'P0001', 'invalid_argument',
  '(14) invalid direction raises invalid_argument'
);

-- Doctor at Hospital B sees 2 incoming referrals directed to B
SELECT set_config('request.jwt.claims', '{"sub":"fa000000-0000-0000-0000-000000000002","role":"authenticated"}', true);
SELECT is(
  jsonb_array_length(
    public.api_list_facility_referrals('fb000000-0000-0000-0000-000000000002', 'incoming', NULL)
  ),
  2,
  '(15) receiving facility B sees 2 incoming directed referrals'
);

-- Foreign doctor at Clinic C cannot list Facility A or see rows via RLS
SELECT set_config('request.jwt.claims', '{"sub":"fa000000-0000-0000-0000-000000000003","role":"authenticated"}', true);
SELECT throws_ok(
  $$SELECT public.api_list_facility_referrals('fb000000-0000-0000-0000-000000000001', 'all', NULL)$$,
  'P0001', 'not_authorized',
  '(16) cross-tenant doctor C is refused access to Facility A referrals'
);

SELECT results_eq(
  $$SELECT count(*)::int FROM public.clinical_referrals
     WHERE patient_id = 'fc000000-0000-0000-0000-000000000001'$$,
  ARRAY[0],
  '(17) RLS fail-closed SELECT hides A->B referrals from foreign clinic C'
);

-- ── (18)-(22) api_update_referral_status lifecycle & transition authority ─────
-- Doctor A cannot accept a referral directed to Hospital B
SELECT set_config('request.jwt.claims', '{"sub":"fa000000-0000-0000-0000-000000000001","role":"authenticated"}', true);
SELECT throws_ok(
  format($$SELECT public.api_update_referral_status('%s'::uuid, 'fb000000-0000-0000-0000-000000000001', 'accepted', 'Unauthorized self-accept')$$,
         current_setting('test.ref_stat')),
  'P0001', 'not_authorized',
  '(18) sending facility A cannot accept a referral directed to facility B'
);

-- Doctor A CAN cancel its own outgoing referral (ref_urgent) and complete open referral (ref_open)
SELECT is(
  public.api_update_referral_status(
    current_setting('test.ref_urgent')::uuid,
    'fb000000-0000-0000-0000-000000000001',
    'cancelled',
    'Patient rescheduled externally'
  ) ->> 'status',
  'cancelled',
  '(19) sending facility A cancels its outgoing referral'
);

SELECT is(
  public.api_update_referral_status(
    current_setting('test.ref_open')::uuid,
    'fb000000-0000-0000-0000-000000000001',
    'completed',
    'Outside endocrinology consult summary received'
  ) ->> 'status',
  'completed',
  '(20) sending facility A can complete an open referral (to_facility_id IS NULL)'
);

-- Receiving Hospital B cannot cancel ref_stat, CAN accept and then complete it; terminal update rejected
SELECT set_config('request.jwt.claims', '{"sub":"fa000000-0000-0000-0000-000000000002","role":"authenticated"}', true);
SELECT throws_ok(
  format($$SELECT public.api_update_referral_status('%s'::uuid, 'fb000000-0000-0000-0000-000000000002', 'cancelled', 'Cannot cancel incoming')$$,
         current_setting('test.ref_stat')),
  'P0001', 'not_authorized',
  '(21) receiving facility B cannot cancel an incoming referral'
);

SELECT ok(
  (public.api_update_referral_status(
      current_setting('test.ref_stat')::uuid,
      'fb000000-0000-0000-0000-000000000002',
      'accepted',
      'Admitted to CCU workup'
    ) ->> 'status') = 'accepted'
  AND
  (public.api_update_referral_status(
      current_setting('test.ref_stat')::uuid,
      'fb000000-0000-0000-0000-000000000002',
      'completed',
      'Angiography completed, discharge summary sent'
    ) ->> 'status') = 'completed',
  '(22) receiving facility B transitions directed referral pending -> accepted -> completed'
);

-- ── (23)-(24) Patient self-read (api_list_my_referrals) & audit trigger ───────
SELECT set_config('request.jwt.claims', '{"sub":"fa000000-0000-0000-0000-000000000004","role":"authenticated"}', true);
SELECT ok(
  jsonb_array_length(public.api_list_my_referrals()) = 3
  AND (SELECT count(*)::int FROM public.clinical_referrals
        WHERE patient_id = 'fc000000-0000-0000-0000-000000000001') = 3,
  '(23) patient self-read via api_list_my_referrals and RLS SELECT returns all 3 own referrals'
);

SELECT set_config('request.jwt.claims', '{"sub":"fa000000-0000-0000-0000-000000000005","role":"authenticated"}', true);
SELECT is(
  public.api_list_my_referrals(),
  '[]'::jsonb,
  '(24) authenticated user without patient row receives empty JSONB array from api_list_my_referrals'
);

SELECT * FROM finish();

ROLLBACK;

```
