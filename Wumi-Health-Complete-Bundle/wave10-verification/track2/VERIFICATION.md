# Track 2: pharmacy and lab governance — verification

Patches, both committed on branch `claude/track2-pharmacy-lab-governance`:

- `0001-Pharmacy-inventory-recalls-and-reconcilia.wumi-v1.01.patch`: WUMI-V1.01, based on `46abfa4`. It holds migrations 252 and 253 plus two pgTAP suites.
- `0001-Pharmacy-stock-and-shift-reconciliatio.wumi-platform.patch`: WUMI-Platform, based on `35428ff`. It holds 4 routes, the `components/pharmacy` and `components/lab` modules, and 2 e2e specs.

`git apply --check` passes for both patches on their base commits. Neither patch touches a file outside the owned paths.

## Gates

| Gate | Result |
|---|---|
| Migrations 252 and 253 on top of 001–251 | Both apply cleanly (PG16 plus a Supabase role shim) |
| `pharmacy_inventory_recalls_test.sql` | **65/65 pass** |
| `lab_analyzer_policy_and_amendments_test.sql` | **72/72 pass** |
| Regression: every existing pgTAP suite, with and without 252/253 | Failure counts are identical in all 141 files. That means no new failures; the baseline failures come from the local shim, not the real stack. |
| `WUMI_MIGRATIONS_DIR=… npm run lint` | PASS: eslint 0 errors, tokens clean, PHI-in-logs 563 files clean, brand and UI rules PASS |
| `npm run test:unit` | 109/109 pass |
| `npx next build --webpack` | PASS. `/pharmacy/inventory`, `/pharmacy/reconciliation`, `/lab/catalog` and `/lab/amendments` all build. |
| `tsc --noEmit` (includes the specs) | PASS |
| Playwright `tests/e2e/pharmacy-lifecycle.spec.ts` and `tests/e2e/lab-governance.spec.ts` | **Written but not run here.** The suite needs the seeded Supabase Docker stack, and this sandbox's proxy blocks the Docker image pulls. Run with `npx playwright test tests/e2e`. |

## Requirements

The prompt names PH01, PH02, PH05 and ST09 without defining them. Their rows below use the reading marked *(inferred)*.

| ID | Requirement | Where it is enforced | Proof |
|---|---|---|---|
| PH01 | Verified stock, lot and expiry ledger | `pharmacy_inventory_lots` holds `quantity_on_hand >= 0` and an identity that cannot change. `pharmacy_inventory_movements` is append-only, with a sign check per movement kind and `request_id` idempotency. `api_receive_pharmacy_stock` refuses expired stock and any product outside the facility market's current verified release. | pgTAP 5–13. The UI is the stock ledger and the receive modal. |
| PH02 *(inferred: hard dispense guard)* | Never dispense from a lot that is not available or has expired | The `apply_pharmacy_movement` trigger raises `lot_not_available` or `lot_expired` for any status other than available, or when `expiry_date <= current_date`. A quarantine can never go back to available. | pgTAP 14–25 |
| PH03 | Partial fill with counselling and handover | `pharmacy_partial_fills` requires `counseling_confirmed` to be true and a recipient of patient or proxy; the proxy relationship is encrypted. `guard_pharmacy_partial_fill` locks the medication request `FOR UPDATE` and raises `over_dispense` across concurrent fills. | pgTAP 14–25. The UI shows partial-fill balances on `/pharmacy/reconciliation`. |
| PH04 | Generic and brand substitution | `pharmacy_substitution_refusal` requires the same normalized ingredients (`resolve_ingredient_rxcuis`), then the same release characteristic, then the same dosage form, strength and route. IR to ER is refused as `release_mismatch`. A legacy order without a catalog product cannot be substituted (`formulation_unverifiable`). | pgTAP 26–33. The UI is the substitution audit log. |
| PH05 *(inferred: restricted-order rules)* | Controlled and restricted orders | The `medication_restriction_classes` register sits behind `api_authorize_pharmacy_substitution`, which only the prescriber can call. Substitution on a restricted order is refused unless that authorization exists. | pgTAP 51–55 |
| PH06 | Recall quarantine, returns and refunds | `api_quarantine_recalled_lot` quarantines every receipt of the same product lot, writes an audit row holding counts only, and returns the affected dispense ids. `api_record_pharmacy_return` links the return to its dispense, is idempotent on `request_id`, refuses to return more than was dispensed, and creates a `quarantined_return` lot that a CHECK keeps out of `available`. | pgTAP 35–50. The UI covers one-click recall with an affected-dispense banner, the return and refund form, and disposal records. |
| PH07 | Shift exceptions and prescription ownership | `api_list_pharmacy_shift_exceptions` returns unowned open prescriptions (including owners who left or lost the role), partial-fill balances, holds past 8 hours, and substitutions. `api_assign_prescription_owner` refuses `owner_not_eligible`. | pgTAP 56–62. The UI is `/pharmacy/reconciliation`. |
| ST09 *(inferred: verified-source stock only)* | No unverified product enters stock | Receiving fails closed with `catalog_product_unverified`. With no verified release, the read model returns `catalog_status: unavailable` and the UI hides Receive stock. | pgTAP 5–13. The e2e test "receiving fails closed". |
| ST10 | IR and ER are never silently substituted; restricted orders need the prescriber | The release characteristic is normalized (NULL, IR and "immediate release" all count as immediate), then compared. Restricted orders are handled as in PH05. | pgTAP 26–33 and 51–55 |
| A10 | Counselling and handover audit on each dispense | `api_dispense_from_lot` wraps the existing `api_dispense_medication` (step-up, safety checks, fill episodes) and writes the movement, the partial fill (counselling and recipient) and any substitution event in one transaction, keyed by `'lot:'‖facility‖request`. | pgTAP 14–25 |
| LB01 | Performing-lab analyzer, method and specimen policy | `lab_analyzer_policies` is scoped by analyzer, method, specimen, unit, age group and sex. Proposal and approval are two separate people with step-up (`approver_must_differ`). One approved policy can be in force per scope, and approval supersedes the previous one. | pgTAP. The UI is `/lab/catalog`, which shows "Unconfigured — requires lab director approval" when no policy is approved. |
| LB02 | Specimen accession | `lab_specimens` has a barcode unique per facility and `request_id` idempotency; `duplicate_accession` is refused. | pgTAP. e2e covers the duplicate barcode. |
| LB03 | Rejection and recollect | Rejection reasons are coded, and the orderer is notified. `replaces_specimen_id` is UNIQUE, must point at a `recollect_requested` specimen on the same order, and can only be used once. | pgTAP. e2e covers recollect lineage. |
| LB05 | Amended and corrected report lineage | `lab_report_amendments` is append-only (`lab_lineage_immutable`), with numbered sequence, encrypted reason and changes, and a signature digest. `api_amend_lab_report` locks the report, needs it to be final, amended or corrected, and requires step-up. | pgTAP. The UI is the lineage viewer and the signed amend form. |
| LB06 | Accession billing without duplicates | `lab_accession_charges` is UNIQUE on (facility, service request, barcode) and raises `duplicate_accession_charge`. It can only change from posted to rejected or reversed (`charge_already_closed`), the amount cannot be edited, and `request_id` makes posting idempotent. | pgTAP. The UI is the billing section, visible to lab admins only. |
| ST05 | Reference, decision and critical limits kept apart | They are separate columns with CHECKs: critical limits must lie outside the reference interval, and at least one value must be set. The UI shows them in separate columns and fieldsets. | pgTAP. e2e checks that inconsistent limits are refused. |
| ST06 | A correction re-evaluates critical limits | An amended value is flagged LL or HH against the approved policy's critical limits, and the existing `flag_critical_result` trigger then raises a new alert. With no policy in place, the existing flag is kept and no range is invented. | pgTAP (critical re-trigger on correction) |
| A08 | Specimen lineage is auditable | Every state change passes `specimen_transition_invalid`, and lineage is shown both ways (replaces and replaced by). | pgTAP |
| A09 | Legacy reports validated only by signed attestation | `api_attest_legacy_lab_report` needs step-up and 20–2000 characters, records once (`already_attested`), and is the only path to `originating_lab_validated`. | pgTAP |

## Known gaps and follow-ups

1. The existing `/pharmacy` dispense form is not in Track 2's owned files, so it still calls `api_dispense_medication` without a lot. Switching it to `api_dispense_from_lot` (lot select, counselling and recipient) is a small follow-up for whoever owns `/pharmacy`.
2. `nav.tsx` and `tests/a11y.spec.ts` are not owned either. The new routes link to each other through workspace tabs, and the two new specs run axe in all 4 themes. Adding the 4 routes to the global a11y route list is a follow-up.
3. Some data is left empty or entered by hand on purpose, so production fails closed:
   - The restriction-class register starts empty.
   - Lab policies start unconfigured.
   - Accession charge amounts are entered by hand, because partner price contracts are still a blocked dependency.
4. The pharmacy receive-and-recall e2e flow is gated behind `WUMI_TEST_PHARMACY_CATALOG=1`. It needs an isolated database with a synthetic, labelled catalog snapshot, the same pattern `dental-stock.spec.ts` uses.
5. Outside Track 2: Track 4's migration 256 fails because the `receptionist` role is not in `authz.valid_roles`. It was seen while dry-running later migrations.
