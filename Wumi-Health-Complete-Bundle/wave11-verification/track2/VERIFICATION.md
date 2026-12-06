# Wave 11 Track 2: verified catalog import and lab policy onboarding

Both patches are committed on branch `claude/wave11-track2-catalog-lab-import`:

- `0001-Verified-medication-catalog-ingestion-and.wumi-v1.01.patch`: WUMI-V1.01, based on `450dc42`. It adds migration 257 and its pgTAP suite.
- `0001-Add-verified-medication-catalog-import.wumi-platform.patch`: WUMI-Platform, based on `045ccc3`. It adds `/platform/catalog-import/**` and `scripts/catalog-import.test.mjs`.

`git apply --check` passes for both patches on those base commits. Neither patch touches a file outside the owned paths. `wave11-track2-files.zip` holds the same 8 files, laid out by repo path.

## Gates

| Gate | Result |
|---|---|
| Migration 257 on top of 001–256 | Applies cleanly (local PG16 plus a Supabase role and schema shim) |
| `catalog_and_lab_policy_ingestion_test.sql` | **57/57 pass**, see the note below |
| Regression: `prescribing_market_catalog`, `pharmacy_inventory_recalls`, `lab_analyzer_policy_and_amendments` with 257 applied | 32/32, 65/65, 72/72 |
| `npm run lint` (with `WUMI_MIGRATIONS_DIR`) | PASS: eslint 0 problems, tokens clean (no hex or palette literals), PHI-in-logs clean, brand and UI rules pass |
| `npm run test:unit` | 122/122 pass, including 10 new tests |
| `npx next build --webpack` | PASS, and `/platform/catalog-import` builds |

**About the pgTAP run.** This sandbox was not allowed to build and install pgTAP. The suites ran against a small local stand-in for the five pgTAP functions they use (`plan`, `ok`, `is`, `throws_ok`, `finish`). A planted failing assertion confirmed the stand-in reports failures. Run the suites once with real pgTAP: `supabase test db`.

## What was built

### Database (migration 257)

- **`authz.medication_catalog_import_runs`** records every dry run, publish and rollback. Each run stores the source file's SHA-256 (`payload_sha256`), a digest the database computes over the exact jsonb it validated (`canonical_sha256`), the row and error counts, and the release it created. A trigger keeps runs immutable: the only change allowed is published to rolled_back, once.
- **`api_publish_medication_catalog_release(p_country_code, p_snapshot, p_payload_sha256, p_dry_run DEFAULT true)`** is `SECURITY DEFINER` with `search_path = ''`. It accepts only a global `super_admin` membership on an `aal2` session (`mfa_required` otherwise).
  - **Dry run:** validates the envelope and every row, records a `dry_run` run and returns the row errors. The envelope checks are format, country (the operator's choice must match the file), authority (PK must be DRAP, US must be FDA), an https source, the version and the expiry. The row checks are required fields and lengths, duplicate registration ids, `formulary_code` in `public.codes`, and a non-empty `resolve_ingredient_rxcuis`.
  - **Publish:** refuses any row error (`snapshot_invalid`) and any content without a clean dry run of exactly the same digests by the same operator in the last 24 hours (`dry_run_required`). It also refuses synthetic fixtures (`synthetic_snapshot_refused`) and reused source versions (`release_version_exists`).
  - **Atomic swap:** under an advisory lock for the country, one transaction withdraws the prior release, inserts the release and its products, records the run and writes an `authz.audit_log` entry with both digests. A retried publish replays.
- **`api_withdraw_medication_catalog_release(p_release_id, p_reason)`** is the kill-switch. It needs a super admin at aal2 and a reason of 10–600 characters. It sets the run to `rolled_back` and writes an audit entry. It never falls back to an older release, so prescribing and stock receipt for that country close at once. Repeating it is harmless.
- **`api_list_medication_catalog_imports()`** is the console's read model, limited to super admins at aal2.
- **`api_bulk_upsert_lab_analyzer_policies(p_facility_id, p_policies, p_request_id)`** needs `lab.policy.approve` at the facility. It takes 1–100 rows (sized to stay inside the per-minute write budget) in one atomic call: any bad row (`unknown_analyte`, `invalid_policy`, `duplicate_policy_scope`) aborts the whole batch.
  - **Idempotency:** replaying the same `request_id` with the same rows returns the first result; different rows raise `request_conflict`.
  - **Upsert:** a row identical to the approved policy in force counts as `unchanged`; a row that changes a scope supersedes that scope's pending proposal.

### Web (`/platform/catalog-import`)

- Upload or paste a JSON snapshot, or a CSV whose source details come from the form. The browser shows the file's SHA-256 next to the expected digest the operator entered, along with structural row errors as you type.
- The dry run sends the file only when the digests match. The server action computes the SHA-256 again over the raw text, then parses, checks and calls the database dry run. The result table lists the row, field and problem for each error.
- The Publish section appears only for a clean dry run of the current text. Publishing needs a confirmation checkbox, and the server checks again that the text has not changed since the dry run.
- Each live release has a withdraw form with a reason and a confirmation. Import history shows the last 50 runs.
- The code has no hex or palette literals and does no logging. Forms use labels, fieldsets and legends, tables have captions and scope attributes, and results sit in `aria-live` regions. Refusal codes are shown as human sentences plus the code.

## Decisions and limits

1. **Lab bulk rows land as proposals, not approvals.** The 0253 table enforces `approved_by <> proposed_by`. The bulk call stages the director's approved menu in one step, and a second director still approves each row with step-up, using the existing `api_approve_lab_analyzer_policy`. Skipping that would break the two-person rule.
2. **Where the checksum is checked.** The raw file bytes exist only in the browser and the server action, so `payload_sha256` is checked in both places. The database pins `canonical_sha256` for what it actually ingested.
3. **Synthetic fixtures can never go live.** A snapshot marked `"synthetic": true`, or with a source host under `.invalid`, `.test`, `.example` or `localhost`, can be dry-run but not published. The only exception is the transaction-local `wumi.catalog_fixture_mode = 'on'` that the pgTAP suite sets.
4. **Upload size.** Next's default server-action body limit is 1 MB, so the console caps a snapshot at 900 KB. A full national registry export will likely be larger. Raising `serverActions.bodySizeLimit` in `next.config.ts` (not an owned file) or splitting the file is a follow-up.
5. **Not done here (not owned):**
   - linking `/platform/catalog-import` from `nav.tsx` or the `/platform` page;
   - adding it to `tests/a11y.spec.ts`;
   - a lab-director UI for bulk onboarding (`/lab/catalog` belongs to another track; the RPC is ready for it).
6. **No real data.** No real DRAP or FDA registration, and no clinical reference range, appears anywhere. Every fixture is labelled synthetic, and every interval in the lab tests is deliberately non-physiological (for example glucose 1000–2000 mg/dL).
