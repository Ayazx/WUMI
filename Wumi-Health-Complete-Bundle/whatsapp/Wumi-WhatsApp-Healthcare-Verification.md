# Wumi WhatsApp healthcare identity verification

**6 December 2026 PKT · source and synthetic retest**

## Release assessment

The existing WhatsApp route passes the supported signed-in dental appointment journey. It does not yet recognize or securely pair an existing Wumi account at the WhatsApp boundary, guide a new user through registration and back to the original request, or complete actions natively in chat or voice. It is suitable for a supervised, synthetic rehearsal of the portal-link workflow. Native channel identity and staffed recovery remain development work.

**The healthcare decision is to verify an account privately, then verify the patient and the requested action.** Existing account, existing patient chart, verified contact, guardian authority, and disclosure consent are separate facts. A private workflow must distinguish them. Public chat should give the same first reply to known and unknown numbers so it does not confirm that anybody is a patient.

## What the implementation actually does

The inspected web and health revisions are dc47708 and ac491ea. The webhook adapter validates the Meta envelope and configured sender asset. It handles BOOK, MOVE, CANCEL and predetermined portal destinations. It passes a sender hash to a budget and event-claim function, which returns a facility. That path never queries for an account matching the sender. The reminder path uses an already linked and opted-in patient’s verified phone and current destination version.

The facility calendar route requires the Wumi session. Migration 00235 looks for a current patient record linked to that session. An active login with a verified number and no linked chart returns link_patient. Registration creates a login and profile. The registrar or account holder must separately establish or claim the patient chart through existing Wumi identity workflows. The regular BOOK link does not bind the conversation to that account. Signing in with a different legitimate account opens that account’s scoped records, never the original sender’s records by phone match.

| Case | Actual implementation outcome | Assessment for healthcare |
|---|---|---|
| Known number and number with no account send BOOK | New adapter test observed identical link text. No account lookup or clinical identifier reached the RPC. | Pass for nondisclosure. Native recognition and continuation remain open. |
| Unknown visitor follows the link | A production-mode local browser observed sign-in and return to the exact facility for an existing account. | Pass for existing-account return. New signup and return through email confirmation were not tested end to end. Signup code uses a generic login confirmation route, with an immediate session redirected to /patient. |
| Login exists, verified phone, no chart | Real Postgres test returned link_patient for reads and booking. Signup created no clinical chart and reminder preferences were empty. | Pass. Give a user the explicit choices to complete a new profile or securely claim an existing chart. |
| Account has a linked chart | Real Postgres and Chromium allowed booking at an enabled facility. The booked visit could be moved and cancelled. No other person’s visits were returned for the new fixture. | Pass for self-service through the portal. The test uses one configured dentist, chair and assistant. |
| Shared phone, number rotation, caregiver | Raw chat does not disclose account state. Existing SQL covers a rotated verified destination and separate guardian/proxy workflows. The online dental self-service path targets the signed-in person’s own linked profile. | Pass for the tested isolation rules. Native channel pairing and separately scoped dependent booking remain unimplemented. |
| Clinic chart already exists without an account | Existing claim SQL passed. The neutral booking response has no special in-chat claim route. | Preserve the existing chart and send the user to a secure claim or reception. Account signup alone never establishes authority over that chart. |
| Results and private details | REPORTS replies with a fixed signed-in portal link. No result is placed in the chat reply. | Pass for this link behavior. Validate the privacy of other channels and templates separately. |
| HELP or unstructured request for urgent assistance | The real adapter under a signed synthetic webhook acknowledged it and sent no response or staff task. Callback handling currently depends on a supported button and matching context. | Fails the healthcare first-contact requirement. Provide a generic human-help and approved urgent fallback. Avoid relying on free-text recognition as the only way to reach staff. |
| Native chat and calls | Existing adapter and local tests contain no completed native pairing, native appointment operation, live media connection or call intake. | Requires a separate release and authorized provider test. |

## Recommended first-contact design

1. Route to the intended facility from the verified business account and number. Offer three clear choices in the same neutral opening, “Sign in to Wumi”, “Create a Wumi account” and “Talk to reception”. Include Urdu and English. Let someone get help without proving account ownership. Show the facility-approved path for urgent assistance without presenting a chat or bot as an emergency service.
2. Use a short-lived single-use continuation bound to the facility, intended contact and action. Store an opaque reference with no chart data. The patient signs in through Wumi. Account creation, confirmation and recovery keep the intended workflow, with expiry and restart if the link gets stale. Replies and timings avoid revealing which numbers are registered.
3. Validate linked patient record on return. A user with an existing unclaimed chart goes through Wumi’s approved claim or assisted identity route. A genuinely new patient completes the profile policy and gets a new record only when appropriate. Similar names and possible duplicates go to staff. Protect claim and recovery using existing rate limits and patient identity controls.
4. When native booking is enabled, bind verified Wumi actor and selected patient to the conversation, facility and action scope. Capture affirmative linking. Invalidate the scope on contact/account changes, expiry, guardian revocation or disconnect. Confirm the exact appointment before changing it. Use Wumi’s canonical reservation and receipt. For a call, use the same authorization and retain staffed transfer without asking a caller to read back private identity or payment information.
5. Keep clinical information and payments in the signed-in portal. Route medical questions, results interpretation and disputes to an authorized human. Use neutral language for reminders. A transport OTP or provider signature establishes limited evidence of account or channel control. It cannot establish facility membership, chart identity or authority to act for someone else.

NIST’s current identity guidance discusses risks in telephone-based authentication, including SIM change and number porting. Meta’s business policy addresses sensitive identifiers, health information and direct human escalation. Meta Flows also documents recipient validation for its data endpoint. These sources inform the engineering design. The facility still needs to decide its local identity and disclosure policy. [NIST SP 800-63B-4 authenticators](https://pages.nist.gov/800-63-4/sp800-63b/authenticators/) · [WhatsApp Business Messaging Policy](https://business.whatsapp.com/policy/) · [Meta Flows endpoint](https://developers.facebook.com/documentation/business-messaging/whatsapp/flows/guides/implementingyourflowendpoint/)

## Test receipt and reproduction

- 101 application unit tests and five additional signed synthetic webhook probes passed. The tests for silent HELP and urgent requests confirm existing behavior and expose a product gap.
- 252 database assertions passed across seven suites. These include ten new account/profile boundary cases, appointment booking, dental online calendar, dental WhatsApp, claim, identity verification and family/proxy. All fixture changes were rolled back.
- One production-mode Chromium walkthrough passed against the isolated local stack. It took an unauthenticated facility link through Wumi sign-in, booking, moving and cancellation. No Meta account was involved.
- 18 proposed identity scenarios passed in the included reference model. This is a decision simulation of the desired design. It does not exercise Wumi production functionality.
- The adapter and browser used synthetic data and simulated Graph responses. No live messages or calls, onboarding changes, production deployment or clinical processing occurred.

The pack contains the targeted pgTAP fixture and a Node test using the installed adapter. To repeat, use the audited source and its seeded synthetic Supabase database, apply the candidate migrations, and run the SQL fixture through psql with ON_ERROR_STOP. Run the Node tests with WUMI_WEB_DIR set to the absolute hospital-web application directory on a Node release supporting TypeScript type stripping. Use the existing Playwright spec whatsapp-patient-calendar.spec.ts against the isolated production build. The design model runs with the Python standard library.

Before live use, witness the full first-contact journey for an existing patient, a new patient, an unclaimed chart, a shared handset, a lost email and a revoked guardian. Require a real authorized Meta test number, matched HTTPS staging, staff ownership and a hosted recovery check. Measure successful self-service completion and staffed callback completion. Avoid claiming account pairing or healthcare readiness until the first-contact gaps pass in the actual channel.
