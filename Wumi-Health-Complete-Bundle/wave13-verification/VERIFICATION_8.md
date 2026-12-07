# Medical profile: patients can see and edit what they told us

## The problem

After onboarding, a patient who filled in the 14-section health history could not see their answers anywhere. The hub showed only "Done / Not started" per section, and the review step showed entry counts ("Allergies · Done · 1 entry"), not the answers.

## What changed (WUMI-Platform, `apps/hospital-web`)

| Where | What the patient now sees |
|---|---|
| **My profile → Medical profile** (new tab, `/patient/profile?section=medical`) | Every section in plain words: each allergy, medicine, condition, operation, family condition, habit, vaccine and preference, with its details ("Penicillin · Type: Medication · What happened: Rash"). Each section has **Edit** (or **Start**) to the existing intake page. Progress ("4 of 14 sections answered"), whether it was sent and when, and one button: Set up, Continue where you left off, or Review and send. Items a clinician has confirmed are listed as such. |
| **Health overview** (`/patient`) | A "Your medical profile" card: allergies, medicines and health conditions, one line each, with "View and edit". Before anything is entered it shows "Set it up", so a patient who chose "Not now" still has a way in. |
| **Health card** (`/patient/card`) | A "Medical profile" panel next to Emergency contact: medicines and conditions (allergies are already on the card strip). |
| **Medicines** (`/patient/medications`) | "Medicines you told us about", with Edit. Before, only prescriptions were listed. |
| **Health history review step** (patient and reception) | The full answers instead of counts, so the patient (or reception, with the patient) checks the actual content before sending. |
| **Health history hub** | A link "See everything you told us in your Medical profile". |

Smaller fixes on the Health Card, outside the CNIC block: the emergency-contact Edit link opens the Emergency contact tab, the stale "Profile & Claim" link text now says "My profile", and an allergy recorded by both the clinic and the patient shows once (it showed "Penicillin, Penicillin").

Privacy: if the patient ticked "keep protected in my Vault" on conditions, the overview and card say "Protected in your Vault" and do not name the conditions. The full list stays on the Medical profile, which only the patient sees.

No database change. Everything reads the existing `api_get_my_intake` (patient or proxy, rate-limited, audited for proxies). Editing uses the existing intake pages and save RPCs.

## Files

- `0001-medical-profile.wumi-platform.patch`: one commit on WUMI-Platform `main` at `a5d327e` (Wave 13 integrated). Apply with `git am`. Applied to a clean checkout of `a5d327e`, it gives a tree identical to the tested one.
- Screenshots: `medical-profile.png`, `medical-profile-mobile.png` (390 px), `overview-summary.png`, `health-card.png`.

New: `health-history/summary.ts` (turns saved answers into lines), `profile/medical-profile.tsx`, `scripts/health-history-summary.test.mjs`, `tests/medical-profile.spec.ts`. Changed: `profile/page.tsx`, `patient/page.tsx`, `card/page.tsx`, `medications/page.tsx`, `health-history/intake-views.tsx`, `health-history/page.tsx`.

## Checks (run on the final code)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Clean |
| `npm run lint` (eslint, tokens, PHI-in-logs, brand rules) | Pass |
| `npm run test:unit` | 236/236 (232 before plus 4 new) |
| `npm run build` | Pass |
| Playwright on a real local Supabase stack (migrations 001–268, seeded) | New `medical-profile.spec.ts` passes: saves allergies, medicines, conditions and family history through `api_save_intake_section` as the seeded patient, then checks the Medical profile, Edit link, overview, Health Card and Medicines. axe WCAG 2.2 AA finds nothing on the three pages, and no horizontal overflow at 390 px. Related specs pass as well: `patient-portal` (4), `prescription-refills` (3, including axe on Medicines in 4 themes), `wave13-integration` (2), `account-lifecycle` (1). |

Not run: the full 498-test Playwright suite, Flutter, and proxy (family member) view of the Medical profile.

**Overlap with the link-sweep thread.** That thread changes only the CNIC Show/Hide block on `card/page.tsx`. This patch touches the imports, data loading, allergy line and the right-hand column of the same file. `git am -3` should merge them. If it does not, apply the link-sweep patch first and then this one.

## Audit: other things the patient enters but cannot see or use

Ranked by how much a patient would notice.

1. **A carer cannot find a family member's health history.** The intake supports filling it for a dependent (`/patient/health-history?for=<id>`, checked in the database), but no page links to it. Family and caregivers should get "Health history" next to each dependent. Small fix.
2. **Past symptom checks are gone after the result screen.** Find care saves the session and the patient can share it with a clinic, but the patient has no list of their own past checks. Needs a patient-side read RPC (only `api_list_shared_symptom_summaries`, for clinicians, exists).
3. **Blood group cannot be entered by the patient.** The Health Card always says "Blood group: Not recorded" unless a clinic records it. The intake does not ask, and the "Reported by you" form on Medicines offers only allergy or condition. Add it to "About you" or to that form (the `urn:wumi:clinical-fact` blood-group code already exists).
4. **Saved preferences are not used.** "What should we call you", preferred language, preferred doctor (gender) and preferred contact channel (WhatsApp, SMS, call) are stored, but no greeting, booking filter or reminder reads them. Either use them or say on the form that they are for the clinic only.
5. **"Previous reports" cannot be uploaded.** The intake section says uploading is "not available yet". It is a promise with no feature behind it.
6. **Patient-reported operations, hospital stays and family history appear only in the Medical profile**, not in My records. That is probably right (they are not clinic records), but My records could link to the Medical profile.
7. **Onboarding answers outside the intake are fine.** Name, date of birth, CNIC and phone from the welcome flow land in Personal details. The intake's emergency contact uses the same storage as the profile's, so the Health Card shows it.
