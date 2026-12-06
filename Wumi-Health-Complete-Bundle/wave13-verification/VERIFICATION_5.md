# Wave 13 · Track 7: Flutter app parity (verification)

Repository: WUMI-V1.01. Baseline is `3541a27`. Branch is `claude/wave13-track7-flutter-parity`, two commits, `patches/0001-*.patch` and `0002-*.patch`.
Apply them in order with `git am --keep-cr patches/*.patch`. The repository mixes CRLF and LF files, and without `--keep-cr`, `git am` strips the carriage returns and the CRLF files fail to apply.
The change stays in `lib/` and `test/`. There are no migrations, no new RPCs and no new packages.

## What a new patient can do now (in the app)

1. **Get sent to the welcome flow on first run.** If the server says the patient's `next_step` is not `done`, opening the patient home sends them to `/patient/welcome/<step>`.
   - The step comes from `api_get_my_onboarding_state`.
   - "Not now" stops the redirect for 30 days. After that, the home card is the way back in.
   - The redirect never fires while either read is loading or has failed. On a server without migration 261, the home shows the old identity prompt instead.
2. **Answer the branch question:** "Have you been to a Wumi clinic before?" (yes, not sure, or no).
   - **Yes or not sure:** they enter a CNIC or B-form and see the masked record. They can then link it with the clinic's code, a one-time code to the clinic's phone, or reception. They can also say "not me".
   - **No:** they choose to set up now or let the doctor finish. They then give their minimum identity (name, sex, date of birth, mobile, and ID or a reason for not having one).
3. **Fill in their health history.**
   - There are 14 sections, drawn from the server's frozen schema, and every answer is labelled "Reported by you".
   - Before anything is sent or queued, the answers are checked by a client copy of `authz.intake_validate`, so the form points at the field the server would refuse.
   - The patient can skip a section, choose "Prefer not to say", see the rows a clinician has already checked (read-only), and send the history to their clinic, with a choice about sharing it with future clinics.
   - A save made offline is kept in the encrypted outbox and sent when the phone is back online. It survives the app being killed.
4. **Find care.**
   - Warning signs come first. Any one of them opens the emergency screen, which has call buttons from the server's verified list and no booking.
   - Otherwise the patient picks a body area and answers a few questions, and is told who to see and how soon, with a "guidance, not a diagnosis" note.
   - From there they can browse the public directory for doctors, dentists, clinics and hospitals, and open profiles.
   - "Book at <clinic>" opens the existing booking flow on its time step, with that doctor and clinic already chosen.
5. **Lab tests.** The patient sees tests a doctor ordered, their own lab bookings (and can cancel them), and lab search with lab pages. They can request a lab visit or home collection at a proposed time, and the lab confirms it.
6. **Urdu is ready but held back.** All of the above has Urdu strings and right-to-left layouts (tested in the goldens). The app does not offer Urdu yet: PrimePass Co decided on 2026-12-07 to hold it until the whole app is translated. Patch 0002 filters `ur` out of `supportedLocales` in `lib/app.dart` (`kAppSupportedLocales`). Removing that filter turns Urdu on.

## What a solo doctor or dentist can do now

1. **Register as a solo practitioner.** The register screen keeps its role-first dropdown, which now includes "Doctor (solo practice)" and "Dentist (solo practice)".
   - Both request the `doctor` role with `role_request_reason = solo_practice:medical|dental`, and send no code and no specialties, the same as the web `/join`.
   - Neither path goes through the staff-code flow.
2. **Send credentials for review.** After verifying their email, the awaiting-approval screen shows "Send your documents". The form covers:
   - PMDC number (normalised the way the server does it), registration type, name on the register, and CNIC.
   - One to five specialties, using the shared `SpecialtyMultiSelect`, each with degree, institution, year and a certificate.
   - The PMDC certificate and basic degree (required), and optionally the CNIC and a practice photo.
   - Uploads go to the path the server mints (`api_create_credential_upload_target`). Type and size are checked first.
3. **Follow the review.** The status screen (`/practice/setup/status`) shows submitted, being checked, needs info (with the reviewer's note and the form again), approved, rejected, suspended or expired. Once approved, it shows the six-item setup checklist.
   - Practice setup itself (hours, fee, services, profile) stays on the web. The screen links to it when the build sets `--dart-define=WUMI_WEB_URL=https://…`. Without that, it tells the doctor where to go.

## What is still blocked, and on whom

| Blocked | On whom |
|---|---|
| None of this works against a real server until migrations 261 to 266 (tracks 1 to 6) are applied | The thread integrating the backend and web patches |
| The directory shows "Coming soon" and lab booking says it is not switched on, because the flags `public_directory`, `lab_patient_booking` and `lab_self_order` ship off | Product or ops: turn the flags on per environment |
| Approved solo doctors are not linked to web practice setup until a build sets `WUMI_WEB_URL` | Whoever owns the build configs (`config/*.json` or CI) |
| The Urdu copy (333 app strings and the intake labels) needs native-speaker review, and the clinical wording needs clinical review | PrimePass Co, or a reviewer they name |
| Turning Urdu on: held back by decision until the strings outside Wave 13 (1,983 of them) are translated | Translation of the rest of the app, then removing the filter in `lib/app.dart` |
| No run on a phone or emulator, and none against a live Supabase stack | Needs a device or emulator and a test project |

## Gates

| Gate | Command | Result |
|---|---|---|
| Analyze | `flutter analyze` (Flutter 3.44.2, Dart 3.12.2, the CI pin) | **No issues found** (the baseline was also clean) |
| Tests | `flutter test test/` | **1,249 passed, 1 skipped** on patch 0001. Patch 0002 then passed `flutter analyze` and its affected tests (`test/l10n`, `test/widget_test.dart`, onboarding); the full suite was not re-run for it (baseline: 1,174 passed, 1 skipped). Log: `flutter-test-after.txt` |
| New tests | `test/features/{onboarding,health_history,find_care,practice_onboarding}`, `test/l10n` | 75 new tests in 0001 and 1 in 0002, all passing |
| gen-l10n | `flutter gen-l10n` | Generates `app_localizations_ur.dart`. It reports 1,983 untranslated `ur` messages, and all of them are pre-Wave-13 keys. `test/l10n/w13_urdu_keys_test.dart` fails if any `w13*` key lacks Urdu or changes a placeholder |
| Goldens | `test/features/onboarding/w13_golden_test.dart` | 8 goldens: the branch question and the emergency screen × light/dark × LTR (en)/RTL (ur), in `test/features/onboarding/goldens/` |

The goldens use Flutter's test font, which keeps them stable across machines. They lock layout, direction, colour and spacing, but the text renders as boxes.
`screenshots/` holds the same 8 screens rendered with the app's real fonts plus Noto Naskh Arabic, for review by eye. To reproduce them, run:

```
flutter test test/features/onboarding/w13_golden_test.dart --dart-define=W13_REVIEW_DIR=/tmp/review
```

The review renders caught one real problem, which is now fixed: the emergency call buttons had black text on dark red in light mode.

**Intake validator parity.** The Dart port passes the 33 T2 parity fixtures, a fixture for 31 February, and a fixed-date fixture.

**Bugs the new widget tests caught, fixed before the commit:**
- The first save of a never-saved section crashed on a null check.
- Opening a section from a deep link and saving had nowhere to pop back to. It now returns to the overview.

## Contract use and deviations (the shipped RPCs win)

- **No new RPCs.** Every call is one the tracks shipped: T1 onboarding, T2 intake, T3 practitioner onboarding, T4 directory, T5 navigator and T6 labs. The `next_step` and status enums are the shipped ones, and an unknown `next_step` from a newer server is treated as done.
- **Route names follow §3.7, with one exception.** `RouteNames.labProfile` already exists as the lab-staff profile tab (`/lab/profile`), so the patient lab page is `patientLabProfile`.
  - Paths mirror the web: `/patient/welcome/:step`, `/patient/health-history/:section`, `/patient/find-care…`, `/patient/lab-tests…`, `/practice/setup`, `/practice/setup/status`.
- **Practice routes in the app.**
  - `/practice/setup` is the credential form for pending applicants. On the web, that path is the post-approval wizard.
  - Pending users may open both practice routes. The redirect's pending case lets them through and holds everything else at awaiting-approval.
- **Intake offline replay.** This adds `OutboxEligibleOp.intakeSectionSave` (`intake_section_save`) and a replay branch in `outbox_provider.dart`.
  - The branch calls `api_save_intake_section` with the original key as `p_request_id` and the section version captured at enqueue as `p_base_version`. It does not go through `api_replay_outbox_write`, because the section version is its own guard.
  - A second offline save of the same section chains on the first (base + 1).
  - Refusals (`version_conflict`, invalid payload, not authorised) are kept in the outbox's existing needs-attention list rather than retried.
- **Intake labels.** These are Dart tables (`intake_label_tables.dart`, English and Urdu), not ARB, because they are keyed by server enum values. The English text follows T2's `labels.ts`. A listed condition is saved with its English name as `display`, since clinicians read the record in English.
- **Navigator scope.** Not wired:
  - the AI free-text complaint (the `ai_symptom_navigator` flag ships off)
  - "use my record"
  - `api_share_navigation_summary` (attaching the summary to a booked appointment)

  Question option labels are English even in Urdu, because T5 serves them that way.
- **Directory.** Photos are not shown, and the hours JSON is not rendered.

## Files outside the listed ownership (needed by the spec)

| File | Why |
|---|---|
| `lib/core/outbox/outbox_entries.dart`, `outbox_provider.dart` | The intake must use `core/outbox` (spec). One new op and its replay branch |
| `lib/features/auth/presentation/register_screen.dart` | Adds the solo doctor and dentist options (spec: role-first register) |
| `lib/features/auth/presentation/awaiting_approval_screen.dart` | Adds the "Send your documents" card for a pending solo applicant |
| `lib/features/patient/presentation/patient_home_screen.dart` | The onboarding card replaces the soft prompt (spec), and adds Find care, Health history and Lab tests actions. Find care replaces the wave-10 "Symptom check" tile, whose route still exists |
| `lib/features/appointments/presentation/book_appointment_screen.dart` | Patient-mode prefill (`?practitionerId=&facilityId=&practitionerName=&facilityName=`) so the directory's "Book" lands on the time step. Staff mode is unchanged |

## Not verified

- **No device or emulator run, and no `integration_test/`.** Everything here is widget and unit tests with fake RPC answers. The real Supabase calls, the storage upload, `tel:` links, the date and time pickers on device, and the outbox replay against a live server were not exercised.
- **Urdu is unreviewed.** All Urdu was written for this track and needs native-speaker and clinical review.
- **Urdu is held back.** `app_ur.arb` exists, but `lib/app.dart` filters `ur` out of the advertised locales (decision 2026-12-07), so an Urdu device gets English throughout, as before. `test/l10n/w13_urdu_keys_test.dart` checks that `ur` stays out of the list.
- **Urdu font.** The app bundles no Arabic-script font, so Urdu uses the device's system font. Android has one; iOS uses its own Urdu font.
- **Queued intake conflicts.** A queued intake save that later conflicts shows up only in the outbox's existing needs-attention list. There is no intake-specific "your offline answers clashed" message.
- **The first-run redirect fires from `/patient/home` only.** A patient deep-linking elsewhere is not redirected, which is by design.
- **The intake overview has no separate "Review" step.** Send is on the overview, and the server's `review` section is completed by `api_submit_intake`.
