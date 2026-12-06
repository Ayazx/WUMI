# Wumi Wave 11 Track 1

This package wires the ten named Wave 10 destinations into the Operations, Pharmacy and Laboratory hubs and Command Palette. It also expands the rich synthetic demo to cover the clinical and operational data those workstations use.

| Repository | Required base | Patch |
| --- | --- | --- |
| WUMI-V1.01 | `450dc42b9293bc49b5eb6e2ec547c4e86df85fc7` | `patches/0001-WUMI-V1.01-wave10-rich-demo.patch` |
| WUMI-Platform | `045ccc33529a92b5542cf16c48cf73201f97ae67` | `patches/0002-WUMI-Platform-wave10-workstation-navigation.patch` |

Apply each patch using `git am` in its matching repository. The backend patch changes only `scripts/demo-seed-rich.sql`. The web patch changes the Command Palette and the three parent hub pages.

## Open the demo

Use a disposable demo database migrated through 0256 and initialized with the base Wumi demo seed. Apply the rich seed with the repository’s demo preparation flow, or run this command from the backend repository against the local demo container.

```sh
docker exec -i supabase_db_wumi-health psql -U postgres -d postgres -v ON_ERROR_STOP=1 < scripts/demo-seed-rich.sql
```

| Login | Selected facility | Walkthrough |
| --- | --- | --- |
| `doctor@wumihealth.dev` | Wumi Demo Training Hospital | Operations for ED and beds. Verify ESI 2–4, reconcile the temporary identity, or open the active MAR stay. |
| `nurse@wumihealth.dev` | Wumi Demo Training Hospital | Operations for MAR and nursing handover. Open the occupied medicine bed to see administered and held doses and a pending incoming SBAR. |
| `hospital.admin@wumihealth.dev` | Wumi Demo Training Hospital | Operations for bed configuration, quality measures, cohort suppression and incident follow-through. |
| `lab.admin@wumihealth.dev` | Wumi Dev Diagnostic Lab | Laboratory for the unapproved synthetic analyzer policy, specimen recollection, an amended report and an accession charge. |
| `pharmacist@wumihealth.dev` | Wumi Dev Pharmacy | Pharmacy for three available lots, one quarantined recall lot and a routed prescription that needs an owner. |
| `clinic.admin@wumihealth.dev` | Wumi Dev Clinic | Operations for two communication handoffs and two follow-up tasks. One task is already overdue on the initial seed. |

Use **Cmd+K** on macOS or **Ctrl+K** on other platforms. The palette loads shortcuts for the active facility when opened. The training nurse is a non-login historical participant. The seeded nurse login can acknowledge its pending handover.

The seed anchors timestamps to the first installation. Rerunning preserves the original timestamps, stock balances and any actions taken during the demo. The stock examples use a withdrawn synthetic product registry. The analyzer example uses a training specimen type with an unapproved policy. External communication channels remain disabled while the staffed queue is populated.

See [verification](verification/VERIFICATION.md) for test coverage.
