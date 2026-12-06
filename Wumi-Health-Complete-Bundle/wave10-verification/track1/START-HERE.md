# Wumi hospital track

This package contains the database and Hospital Web changes for emergency triage, inpatient medication administration, nursing handover, and discharge checks.

| Target | Patch | Tested main revision |
| --- | --- | --- |
| WUMI-V1.01 | `patches/0001-WUMI-V1.01-hospital-workflows.patch` | `46abfa41f40c49bc2e07e98b81b02bd2290a03d6` |
| WUMI-Platform | `patches/0002-WUMI-Platform-hospital-workstations.patch` | `35428ff8de7c4a85cf4d2d2caccec4c0e5f31eda` |

The specification also references WUMI source-of-truth revision `3a4ed88dd0f777fec97140da524d5de9d1fe57ea` as inspected. The marketing repository was inspected at `baa73341e9c83eafbf1fd86505a1248299bd6754`. The working base was the current main tip of each repository at execution.

## Apply to review branches

From a directory containing both repositories and an extracted copy of this package in a variable named `package_dir`:

```sh
git -C WUMI-V1.01 switch -c hospital-track-1-review 46abfa41f40c49bc2e07e98b81b02bd2290a03d6
git -C WUMI-V1.01 am "$package_dir/patches/0001-WUMI-V1.01-hospital-workflows.patch"

git -C WUMI-Platform switch -c hospital-track-1-review 35428ff8de7c4a85cf4d2d2caccec4c0e5f31eda
git -C WUMI-Platform am "$package_dir/patches/0002-WUMI-Platform-hospital-workstations.patch"
```

Apply backend migrations 0250 and 0251 in order to a seeded staging database already at 0249, then reload PostgREST’s schema cache before starting the updated web app. Reconcile the migration ledger before promoting branches where the higher-numbered 0256 is already recorded. A fresh replay of the current combined branch stops at upstream migration 0256 because it uses a `receptionist` role absent from the role catalog.

## Open the workstations

- From **Inpatient bed operations**, use **Emergency triage**, **MAR and discharge**, or **Nursing handover**. Navigation follows the selected hospital and delegated permissions.
- In **Emergency triage**, choose a verified emergency encounter or create a temporary identity for an urgent exception. Enter the clinician-assigned ESI and measured vitals. Confirm the identity match when a real patient and emergency encounter become available. Transfer milestones record the accepting clinician or the documented fallback.
- In **MAR and discharge**, a prescriber schedules a dose from a structured inpatient order. The administering clinician verifies the patient, medication, dose, route and time, then records the outcome. A separate authorized prescriber can amend certain non-administered outcomes with a reason. Previously administered doses keep their record and require their own distinct dose slot for any later legitimate dose.
- In **Nursing handover**, the outgoing nurse signs SBAR and chooses a different authorized nurse. The receiving nurse acknowledges or disputes it, and can acknowledge a corrected handover. The queue shows handovers where the signed-in nurse is a participant.
- Before releasing a bed, review critical lab follow-up, the signed note, the handover state, overdue dose outcomes and current medication reconciliation. All five checks also run at the database boundary.

## Scoped approvals

The facility must be an active verified hospital. Use per-user, per-facility grants in the existing permission override model.

| Grant | Intended assignee and use |
| --- | --- |
| `ed.triage.write` | Delegated ED nurse or physician |
| `inpatient.transfer.external` | Delegated hospital nurse or physician documenting consultations and transfer milestones |
| `inpatient.mar.administer` | Delegated nurse or physician administering medications, with `inpatient.operate` also required for the prescriber scheduling and amendment workflows |
| `inpatient.handover.sign` | Assigned outgoing and incoming nurses |
| `inpatient.operate` | Existing clinician permission for admissions, transfers, discharge and medication reconciliation |

## Verification

See [Verification and remaining scope](verification/VERIFICATION.md) for the source-of-truth mapping and the reproduction steps. The archive contains sanitized evidence from a synthetic test database and browser sessions.
