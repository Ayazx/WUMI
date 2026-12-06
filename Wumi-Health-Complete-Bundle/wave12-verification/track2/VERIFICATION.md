# Wave 12 Track 2: autonomous automation workers

Both patches are committed on branch `claude/wave12-track2-automation-workers`:

- `0001-Autonomous-automation-workers.wumi-v1.01.patch`: WUMI-V1.01, based on `e7c0c5b`. It adds migration 259, its pgTAP suite and the `run-automation-sweep` edge function.
- `0001-Add-automation-worker-monitor.wumi-platform.patch`: WUMI-Platform, based on `f3421b4`. It adds `/operations/automations` and `scripts/automation-workers.test.mjs`.

`git apply --check` passes for both patches on those base commits. `wave12-track2-files.zip` holds the same 7 files, laid out by repo path. Neither patch touches voice routes, `/operations/communications/voice`, `consultation-editor.tsx`, Flutter `lib/`, or migrations 258 and 260.

## Gates

| Gate | Result |
|---|---|
| Migration 259 on top of 001–257 | Applies cleanly (local PG16 with a Supabase role, auth, vault and pg_cron stand-in) |
| `autonomous_automation_workers_test.sql` | **62/62 pass with real pgTAP 1.3.2** (`pg_prove`). A planted wrong expectation fails as it should. |
| Regression: all 149 suites in `supabase/tests`, with and without 259 | Identical results except the new suite. No suite changes outcome. |
| Edge function | `tsc --strict` clean; 6/6 handler checks pass under Node (503 unset secret, 401 bad bearer with no RPC call, 405, 400, service-role RPC call, safe error codes). The harness is in `checks/run-automation-sweep.test.mjs`. |
| `npm run lint` (with `WUMI_MIGRATIONS_DIR`) | PASS: eslint 0 problems, tokens clean, PHI-in-logs clean (599 files), brand and UI rules pass |
| `npm run test:unit` | 130/130 pass, including 8 new tests |
| `npx next build --webpack` | PASS, and `/operations/automations` builds |

**About the 30 suites that fail in both runs.** They fail the same way on the untouched baseline, so they come from this sandbox's Supabase stand-in or from the suites themselves (for example `comms_handoff_and_closed_loop_ops_test.sql` inserts an organization without `legal_registration_no`). Run the whole directory once on a real stack with `supabase test db`.

## What was built

### Database (migration 259)

- **`authz.automation_worker_runs`** is the run ledger: job, facility, trigger (`cron`, `scheduler` or `manual`), who triggered it, `dry_run`, `status` (`succeeded`, `failed`, `skipped_locked`, `skipped_frozen`), `items_scanned`, `items_acted`, `error_code`, `started_at`, `finished_at`. RLS is on, all client access is revoked, inserts are audited, and triggers refuse UPDATE, DELETE and TRUNCATE.
- **Four sweepers**, each `(p_facility_id uuid, p_dry_run boolean DEFAULT false)`:
  - `authz.sweep_critical_lab_sla_escalations` (A09) moves open critical alerts past the facility SLA (the earlier of `ack_due_at` and the current policy window) to `escalated`, schedules the next level per policy, notifies the facility's doctors with the same lock-screen-safe title as migration 211, and writes an audit entry.
  - `authz.sweep_overdue_dental_recalls_and_handoffs` (A04, A11) opens tasks for overdue dental recalls (to the recall owner), dental lab cases not received within 24 hours of their due time (to the case owner), and handoffs left open for over 24 hours.
  - `authz.sweep_signed_consultation_followups` (A12, A14) opens a task for each signed consultation whose document has a valid `followUpDate`. The task is due at the end of that day in the facility's time zone and goes to the signer.
  - `authz.sweep_downtime_and_stale_holds` (A18) opens tasks for overridden safety holds whose override lapsed, active holds older than 24 hours, and facilities unfrozen in the last 7 days (to whoever lifted the freeze).
- **Every sweep** takes `pg_try_advisory_xact_lock` on (job, facility), so an overlapping trigger records `skipped_locked` and does nothing. A frozen facility records `skipped_frozen`. The work runs in a subtransaction, so a failure rolls back its own writes and records `failed` with a short code. Each run writes exactly one ledger row. Each candidate source is capped at 100 rows per run (200 consultations).
- **Idempotency.** The task `request_id` is `md5(job | source type | source id | bucket)`, where the bucket comes from the source row (the recall date, the case due time, the unfreeze time), never from "today". A partial unique index on `(facility_id, request_id)` for worker tasks enforces it, and a source that already has an open task is skipped.
- **`public.api_run_facility_automation_sweep(p_facility_id, p_job, p_dry_run DEFAULT true)`** and **`public.api_list_automation_worker_runs(p_facility_id)`** are `SECURITY DEFINER` with `search_path = ''`. They need the new `automation.sweep.run` permission (clinic, hospital and super admins) at the facility. Manual sweeps are limited to 30 an hour. A `service_role` caller (the edge function) may pass `p_facility_id NULL` to sweep every active facility.
- **Schedule.** `wumi-automation-sweep` runs `public.automation_sweep_tick()` at minute 17 of every hour for every active facility. Pause it with `SELECT cron.unschedule('wumi-automation-sweep');`.

### Edge function (`supabase/functions/run-automation-sweep/index.ts`)

- `POST` with `Authorization: Bearer <AUTOMATION_CRON_SECRET>` and a body such as `{"dry_run": false, "job": "all"}`. `dry_run` has no default, so a scheduler has to say whether it means to write.
- The secret is compared in constant time (HMAC of both values under a random per-request key). It returns 503 when the secret is unset or shorter than 32 characters, or when the Supabase URL or service key is missing, and 401 when the bearer is wrong.
- It calls the sweep RPC as `service_role` and returns counts by status plus failed jobs with their codes. It has no logging and returns no PHI.
- Deploy with `supabase functions deploy run-automation-sweep --no-verify-jwt` and set the secret with `supabase secrets set AUTOMATION_CRON_SECRET=...`.

### Web (`/operations/automations`)

- Job health cards show Healthy, Degraded, Stale (no real success in 2 hours), Failing or Never run, with last run, last real success, runs and failures in 24 hours, items acted on and the last error code. Health is computed against the database clock.
- Sweep controls: pick a job or all four, then **Dry run** or **Run for real**. A real run needs the confirmation checkbox; the server action checks it again.
- Run history: the last 100 runs in a captioned table with scoped headers.
- There are no hex or palette literals and no logging. Results and refusals show in the status banner as plain sentences.

## Decisions and limits

1. **Changes to the migration 256 table.** Worker tasks carry `created_by NULL`, because no person created them. That needed `DROP NOT NULL` on `operational_follow_up_tasks.created_by`, two new `source_type` values (`comms_handoff`, `pharmacy_hold`), and the partial unique index. If migration 258 or 260 also rewrites `operational_follow_up_tasks_source_type_check`, the later one has to keep these values.
2. **A09 overlaps the existing escalation tick.** Migration 211 already escalates every 5 minutes. Both only move rows they hold `FOR UPDATE` and re-check `status = 'open'`, so an alert is never escalated twice. Whichever runs first acts, and in practice the 5-minute tick usually wins.
3. **What a dry run writes.** It writes nothing to alerts, tasks or notifications. It does write its own ledger row. The consultation job also writes one `READ` audit row per document it decrypts, because reading a signed document has to be audited even in a dry run. In a dry run, `items_acted` means "would act".
4. **Only `followUpDate` drives A12/A14.** A document with an owner but no valid date gets no task, because the task needs a due time. The owner text is never copied; the signer owns the task.
5. **Holds are surfaced, never changed.** A18 creates tasks and leaves `medication_safety_holds` under migration 212's own lifecycle.
6. **Ledger growth.** Four rows per active facility per hour is about 35,000 rows a year per facility. A retention job is a follow-up.
7. **Not done here (not owned):**
   - linking `/operations/automations` from the operations hub, nav or command palette;
   - adding it to `tests/a11y.spec.ts`;
   - setting `verify_jwt = false` for the function in `supabase/config.toml` (the deploy flag above does the same).
8. **Lock contention is checked in code, not live.** A second session holding the lock was not simulated (it needs `dblink`). The suite checks that the gate uses `pg_try_advisory_xact_lock`, and the frozen-facility skip goes through the same gate.
