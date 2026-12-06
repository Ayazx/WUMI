# PROMPT 4 (GEMINI — LOCAL ANTIGRAVITY EXECUTION) — Wumi Health OS: Flutter Native Parity (Rehab, Rooming, Dental, Inpatient), WhatsApp/Voice Staffed Handoff & Closed-Loop Ops, End-to-End Verification

## 1. Mission & Quality Bar
This is **Track 4 of the 4-agent parallel sprint**, executed directly in the local workspace by Antigravity.
It closes:
1. **WhatsApp/Voice Production Readiness & Staffed Handoff + Closed-Loop Operational Assignments & Downtime Continuity** (`CL04`, `CL05`, `OP01`–`OP04`, `A03`, `A04`, `A05`, `A06`, `A07`, `A11`, `A13`, `A14`, `A18`, `ST14`, `ST15`, `ST16`, `ST17`, `ST18`).
2. **Flutter Mobile Native Parity** across the newly landed backend workflows (`0242` Dental Fitting/Estimate, `0244` Scoped Rooming Vitals, `0247` Rehabilitation Care Plans, `0249` Inpatient Bed Operations).
3. **Live Verification & Deployment:** Full `hospital-web` lint/unit/build, Flutter `check_ui_rules.sh` + `flutter analyze` + `flutter test` + `flutter build web` + Android toolchain/build check, git push across repos, and Vercel deployment verification.

---

## 2. Strictly Disjoint Ownership Boundaries
- **Pinned Migration Number:**
  - `supabase/migrations/20261206000256_comms_handoff_and_closed_loop_ops.sql`
- **pgTAP Suite:**
  - `supabase/tests/comms_handoff_and_closed_loop_ops_test.sql`
- **Flutter Modules (`wumi-health/`):**
  - `lib/features/rehabilitation/` (models, repository, workspace screen, unit/widget tests)
  - `lib/features/rooming/` (models, repository, delegated vitals capture screen, unit/widget tests)
  - `lib/features/dental/` (dental stage/estimate acknowledgement & lab custody parity + tests)
  - `lib/features/inpatient/` (inpatient bed board & stay status parity + tests)
- **Web Routes (`wumi-platform/apps/hospital-web/`):**
  - `src/app/(shell)/operations/communications/` (WhatsApp/Voice readiness & fail-closed Meta credential/Calling API gate, staffed missed-call/lost-handoff queue, closed-loop follow-up assignments, downtime continuity log)
  - `scripts/comms-handoff.test.mjs` (unit tests for fail-closed channel readiness, handoff state transitions, and closed-loop assignment validation)

---

## 3. Exact Engineering Specification

### 3.1 Migration `20261206000256_comms_handoff_and_closed_loop_ops.sql`
1. **Channel Readiness & Meta/Voice Entitlement Gate (`CL04`, `CL05`, `A04`, `ST17`):**
   - `authz.facility_channel_configs`: `facility_id`, `channel` (`'whatsapp' | 'voice'`), `sender_verified boolean`, `consent_template_approved boolean`, `calling_api_entitled boolean`, `after_hours_blackout_policy jsonb`, `enabled boolean` (CHECK constraint: `enabled = false OR (sender_verified AND consent_template_approved AND (channel <> 'voice' OR calling_api_entitled))`).
   - Fails closed: cannot enable WhatsApp or Voice in DB unless prerequisites are verified.
2. **Staffed Handoff Queue (`CL05`, `A04`):**
   - `authz.comms_handoff_queue`: Tracks missed calls, unroutable/poor-audio voice transfers, expired WhatsApp 24h windows, and lost handoffs (`id`, `facility_id`, `channel`, `reason_code`, `caller_ref_hash`, `status` `'open' | 'claimed' | 'resolved' | 'escalated'`, `claimed_by`, `resolved_at`, `resolution_note_cipher bytea`, `request_id`).
3. **Closed-Loop Operational Assignments (`A11`, `A14`, `A18`):**
   - `authz.operational_follow_up_tasks`: Links `facility_id`, `source_type` (`'consultation_note' | 'dental_recall' | 'lab_followup' | 'referral' | 'downtime_reconcile'`), `source_id`, `assigned_to`, `due_at`, `status` (`'open' | 'completed' | 'escalated' | 'cancelled'`), `closure_note_cipher bytea`, `request_id`.
4. **RPCs (all `SECURITY DEFINER SET search_path = ''`, rate-limited, audited, fail-closed):**
   - `api_get_facility_comms_readiness(p_facility_id uuid)`
   - `api_list_comms_handoff_queue(p_facility_id uuid)`
   - `api_resolve_comms_handoff(p_facility_id uuid, p_handoff_id uuid, p_action text, p_note text, p_request_id uuid)`
   - `api_create_operational_follow_up(...)` & `api_complete_operational_follow_up(...)`

### 3.2 Flutter Native Parity (`wumi-health/lib/features/`)
- Strict adherence to `07-UI-UX-BRAND-MOTION-AND-PARITY-RULES.md`:
  - **ZERO hex color literals** in `lib/features/**` (always use `Theme.of(context).colorScheme` / `WumiColors`).
  - **ZERO `print()` calls** anywhere in `lib/`.
  - **360×640 safe** responsive layouts with zero overflow.
- Deliver typed models, Supabase RPC repositories, clean screens, and unit/widget tests for:
  1. `lib/features/rooming/` (`api_can_record_appointment_rooming`, `api_get_appointment_rooming`, `api_record_appointment_rooming` with explicit provenance & format bounds)
  2. `lib/features/rehabilitation/` (`api_get_rehabilitation_workspace`, `api_create_rehabilitation_plan`, `api_record_rehabilitation_update`)
  3. `lib/features/dental/` (`api_list_my_dental_stages`, `api_acknowledge_dental_estimate`, `api_list_dental_lab_cases`)
  4. `lib/features/inpatient/` (`api_get_inpatient_board`, `api_apply_inpatient_transition`)

### 3.3 Web Operations Communications & Closed-Loop Hub (`apps/hospital-web/`)
- Add `/operations/communications` (`page.tsx`, `actions.ts`, `comms-hub-client.tsx`) + link from `/operations`:
  - Shows live fail-closed WhatsApp & Voice readiness posture (never fakes live Meta delivery).
  - Staffed Handoff Queue (claim/resolve/escalate missed calls & expired channel windows).
  - Closed-Loop Follow-Up Assignments board (create/complete operational tasks with due dates and overdue badges).
- Add unit test suite `scripts/comms-handoff.test.mjs`.

---

## 4. Verification Gates
- `wumi-health`: `./scripts/check_ui_rules.sh` PASS, `flutter analyze` 0 issues, `flutter test` all PASS, `flutter build web` PASS, Android toolchain/build check logged.
- `wumi-platform/apps/hospital-web`: `WUMI_MIGRATIONS_DIR=... npm run lint` (0 errors), `npm run test:unit` (all PASS), `npx next build --webpack` (all routes PASS).
- Push `WUMI-V1.01`, `WUMI-Platform`, and `WUMI` to `origin/main` and verify Vercel production deploy.
