# Wumi Healthcare WhatsApp and Voice OS
## Architecture and delivery specification · 6 December 2026 PKT

**Product decision.** A patient can start with a facility’s WhatsApp number, book or change a visit using the facility’s actual Wumi calendar, and reach a person from the same conversation or call. A provider sees the resulting bookings, replies, and follow-up work in the Wumi workspace they already use. Use one workflow engine and facility-specific service policies across chat, Flow, calling, patient web, and Flutter.

**Evidence.** Inspected `wumi-platform@dc47708` and `wumi-health@ac491ea` (233 migration files in the latter). The current adapter handles configured sender assets, neutral portal links, and dental reminder processing. Migration 00235 and the signed-in portal implement scoped dental booking, moving and cancellation against one configured team. Prior isolated tests exercised this path including a Chromium walkthrough, 101 application tests, five additional webhook probes and 252 database assertions. Probes observed silent HELP and urgent free text. Native checkout of an appointment, account pairing, live Calling and staff intake described here are design work. The verification matrix contains engineering acceptance criteria.

## 1. System topology and ownership

```mermaid
flowchart LR
  WA["Facility WhatsApp number"] --> I["Verified event ingress"]
  WA --> F["Encrypted Flow endpoint"]
  WA --> V["Calling gateway and media"]
  I --> DB["Wumi Postgres transport tables"]
  DB --> W["Scoped workflow worker"]
  F --> A["Wumi channel authorization and appointment RPCs"]
  V --> A
  W --> A
  P["Wumi web and Flutter"] --> A
  A --> C["Canonical Wumi domain RPCs, RLS and audit"]
  C --> DB
  W --> G["Meta Graph delivery"]
  DB --> Q["Reception, clinical queues and Outbox"]
```

Wumi owns chart identity, appointments and resource reservations, referral status, orders, report release, consent, money and audit. Channel state stores temporary intent, authorization and delivery evidence. External content may request an action but Wumi owns its eligibility, resulting state and receipt. Flutter and web share domain APIs. Flutter deep links use verified universal or app links with HTTPS portal fallback, preserve the original facility and intent through auth, and resume only after local authorization. No device or provider asset is a Wumi principal. Keep scheduled appointments and secure inbox available during Meta downtime.

### Facility and number setup

The legal hierarchy is `organizations → facilities → facility_memberships`. Legacy RPC arguments such as `api_my_online_dental_calendar(p_organization_id uuid,...)` name the **facility ID**. New contracts explicitly use `facility_id`. A WABA and WhatsApp phone number may cover one facility, selected sites of one legal organization, or a scoped set of service desks. One active Wumi owner per provider number. At intake, validate the exact Meta app, WABA and provider number tuple. For shared numbers, present generic choices and pin the user’s selection in a server-side continuation before accessing any schedule or chart. A reassignment creates a new binding generation and invalidates previous credentials, grants and jobs. Never infer a site from the patient phone, staff JWT role or text supplied by Meta.

Operator onboarding states are draft, assets verified, routing configured, templates approved, verified in sandbox, active, paused, disconnected. Facility admin with live membership and step-up initiates Embedded Signup. Callback uses server-side state and short-lived authorization code; Wumi verifies ownership, subscription, token scopes, unique provider assets, organization scope and allowed destinations. Keep credentials in a managed secret store. Show step-specific statuses and an audited activate, pause, disconnect and rotate operation. Validate a signed test message, facility time zone, staffed handoff, each enabled language and an opt-out. Calling and Flows activate separately by number and jurisdiction after entitlement, provider review and a witnessed staging session. Secret rotation accepts only explicitly authorized key versions during a bounded overlap.

Configure patient locale explicitly as English, Urdu, Roman Urdu or Arabic with locale-specific approval and RTL review. Map each to a Meta-supported template language code only after approval, including Roman Urdu copy where accepted. Provide a language picker. Maintain local hours, holidays, queue ownership and language coverage per service. A hospital can route OPD, dental, lab and pharmacy separately. Cross-site work transfer requires a receiving queue and live access, with audit on both ends. Offboarding drains or suppresses outstanding sends, redirects outstanding work to approved alternatives, revokes assets and unpairs grants.

## 2. Patient identity, secure continuation and disclosure

| State | What Wumi establishes | Next action |
| --- | --- | --- |
| Unauthenticated | Verified destination asset and an opaque per-binding contact reference | Offer Sign in, Create account, Claim existing clinic visit and Talk to reception. Return the same choices and timing class for all senders. |
| A. Linked patient | Active Wumi actor owns a current, nonmerged chart | Choose service, authorize short-lived appointment scope, confirm change. |
| B. Account without chart | Wumi session exists, verified identity workflow incomplete | Resume registration in Wumi. Use facility-specific CNIC/demographic rules and regulator-approved alternatives for people without CNIC. Preserve intent through email confirmation. |
| C. Existing unclaimed chart | Existing proof or registrar-assisted review establishes a claim candidate | Claim in Wumi via `api_claim_with_code`. The registrar uses `api_find_possible_patient_duplicates` and, under merge permissions, `api_find_patient_for_merge`. Possible matches go to review. Create or link only through canonical chart workflows. |
| D. Proxy | Active Wumi actor explicitly selects a dependent plus a live, action-scoped grant | `authz.is_patient_proxy` plus the domain authorization on every action. Use `api_create_dependent_patient` only from the authorized family workflow. Revocation immediately closes the scope. |

A verified sender or SMS code confirms control of a contact channel. Pairing separately requires Wumi authentication with recent proof appropriate to the action, confirmation of the masked destination and facility, and affirmative possession confirmation in the originating chat or active call. Never ask the caller to give their Wumi code aloud. Use PKCE-style browser nonce or same-origin transaction binding, single-use opaque links with digest storage, five-minute continuation TTL, a session-bound resume handle for email/signup, and allowlisted redirects. Strip query parameters after consumption and avoid referrer and log leakage. Require explicit pairing confirmation when a link was opened on a different device. Hard-expire appointment authorization after ten minutes and on call termination, disconnect, chart merge, account or verified contact change, proxy revocation or scope withdrawal. A command with already recorded affirmative confirmation may finish after call termination only under the one-operation rule in Section 6. Rate-limit by asset, contact and actor. Prefer portal completion on shared devices. Never expose matches, names of dependents, existing appointments, or account status during anonymous intake. Use a secure portal selection before a dependent action and default dependent native writes to disabled until positive and negative authorizations pass. Login, chart linking, proxy authority, messaging opt-in and clinical disclosure consent are independent. Live denial or expiry wins.

WhatsApp and voice may carry public facility information and, after pairing in an eligible deployment, the minimum appointment details the patient expressly accepts. Read back a private subject alias only after verification, such as “the dependent you selected in Wumi.” Default proactive message to “You have an update. Open Wumi to view.” “Your report is ready” or grantee names can disclose a care relationship on a lock screen. Keep those details inside Wumi unless a documented deployment policy affirmatively permits a less restrictive template for that recipient and use case. Preserve approved proxy, staff and emergency step-up flows in Wumi. Clinical notes, charts, results, CNICs, prescriptions, payment data and emergency grants stay on the authorized Wumi surface.

```mermaid
sequenceDiagram
  participant P as Patient
  participant M as WhatsApp
  participant W as Wumi Portal
  participant D as Wumi DB
  P->>M: BOOK / Call
  M->>D: Resolve verified asset, create neutral intake
  M-->>P: Entry choices and opaque URL
  P->>W: Sign in, register, claim or speak to reception
  W->>D: Verify active actor, chart, facility and proxy if selected
  W-->>P: Confirm contact and specific action scope
  P->>M: Confirm this conversation or call
  M->>D: Redeem bound challenge once
  D-->>M: Short-lived appointment scope or private fallback
```

## 3. Appointment transactions and recovery

Use `public.appointments` and the existing schedule. For the first native pilot, reuse the dental path in 00235. Read `api_my_online_dental_calendar(uuid,date)`, book or move via `api_commit_online_dental_slot(uuid,timestamptz,timestamptz,uuid,uuid)`, and cancel via `api_cancel_online_dental_appointment(uuid,uuid)`. The commit path invokes `api_book_dental_appointment` or `api_reschedule_appointment`. Preserve the practitioner/chair/assistant rules, `dental_reservations`, calendar hours and configured buffers. The existing online team is one configured team per enabled dental facility. Expand to multiple teams and services only by extending the canonical resource policy, selection and collision checks. Generic services use `api_get_available_slots`, `api_book_appointment`, `api_reschedule_appointment`, `api_cancel_appointment` inside authorized patient wrappers where service, resource and patient permissions are proven. Do not grant staff booking functions directly to messaging workers. `api_get_appointment_labels` and `api_get_appointment_patient_labels` keep their existing read scope. A service needing additional rooms, chairs, equipment, assistants, buffers, devices or recurring blocks calls an extended canonical scheduler or creates staff work until the constraints are modeled.

Slots returned to a Flow are offers, with expiry, facility, actor, selected subject, service, window and relevant calendar versions stored server-side. Finalize by consuming a versioned confirmation in the same transaction as a receipt, canonical change and domain notification. Re-read facility routing, account, grant, patient, contact and current record. Use shared canonical constraint/lock ordering across reception, portal and channel and exercise it under concurrent transactions. No appointment can be booked if any required resource is unavailable. Do not hold the old slot while a patient browses alternatives. A move keeps the original until the new slot commits. Confirm button records intent against the current appointment revision, without changing arrival status. Cancel can seed one canonical waitlist task or offer, not a second booking. After a stale offer, show fresh options in the same Flow. The server issues a new operation key for a changed choice.

An operation key is unique per binding and facility with an immutable request hash over actor, subject, action, appointment/version and exact offer. Canonicalize the tuple. Same key and payload returns the stored outcome after current authz, changed payload returns a conflict, and a rollback allows retry. Read-back is required for chat/Flow and call commits. Call disappearance before confirmation cancels the session. After durable confirmation the accepted operation may complete while the call drops, and the next verified channel reads the same receipt. Never announce a result on network ambiguity.

```mermaid
sequenceDiagram
  participant P as Flow or voice
  participant W as Wumi command
  participant D as Postgres scheduler
  participant R as Reception
  P->>W: Request service and date
  W->>D: Eligible calendar and resource candidates
  W-->>P: Expiring offers
  P->>W: Confirm versioned read-back and operation key
  par Slot race
    R->>D: Canonical staff booking
  and Same constraints
    W->>D: Recheck grant and attempt canonical transaction
  end
  alt Commit wins
    D-->>W: Appointment and operation receipt
    W-->>P: Confirmed
  else Reception wins
    D-->>W: Conflict and current availability
    W-->>P: Updated choices
  end
```

## 4. Facility workflows and what the provider can retire

| Facility | Native scope when enabled | Clinical and operational workspace | Work Wumi can consolidate |
| --- | --- | --- | --- |
| General and specialty clinics | Service discovery, book/move/cancel, waitlist, visit confirmation, callback, follow-up | Reception, check-in and queue, clinician worklist and visits, signed-in care plan and messages | Manual WhatsApp booking, callback spreadsheet and recurring reminder lists |
| Dental practices | Dentist/chair/assistant, cleaning and treatment blocks, cancellation offers, staged recalls, callback | Dental calendar and waitlist, tooth chart, plans, signed stage approvals, external dental lab case, inventory, estimate, billing and collections | Separate chair diary, manual recall and lab-chase lists, deposit follow-up |
| Hospitals | Facility/department chooser, eligible OPD, preadmission callback, discharge follow-up and referral navigation | Reception and queue, specialty worklists, lab pharmacy and billing, patient portal | Cross-department phone routing, generic status calls and repeated follow-up work |
| Diagnostic lab and imaging | Collection/scan scheduling for modeled resources, generic prep handoff, neutral update, pickup/callback | Order accessions and specimens, hold/reject, verified report and clinician critical escalation, secure portal and imaging reference | Manual prep reminders and “is it ready” calls |
| Pharmacies | Pickup scheduling where supported, refill link/request intake, delivery updates and callback | Refill reviewer, inventory/reservation policy, safety checks, clinician approval, pharmacist dispense and authorized pickup verification | Refill and stock callback lists, repeated status enquiries |
| Allied health | Service and site selection, recurring-session reminder, reschedule, referral and waitlist | Therapist schedule and room/device rules, consented home instructions, treatment episodes, staff exception queue | Paper attendance logs and manual recurring appointment follow-up |

Each site has a service catalog with appointment eligibility, duration, resources, age/guardian rules, lead time, cancellation cutoff, fee/deposit policy, visit instructions, modalities, working hours and escalation owner. Configurable capabilities take precedence over facility labels. Use callbacks for urgent, ambiguous, complex, inpatient or unavailable pathways. Use portal/domain actions for clinical workflows. See the workflow map for triggers, precise RPC use and implementation gaps.

## 5. Staff inbox, patient controls and lifecycle automation

Extend `/reception` and `/queue` with a unified work view, and `/outbox` with delivery and recovery. Each item has facility, service, source, type, age, SLA due, priority, owner, current state, last action, and allowed actions. Queue callers anonymously until staff verifies them. Inbox actions claim with an expected version, assign with live membership, snooze with reason, request a verified callback, securely link a chart, resolve with disposition, or escalate to on-call. Use a generic patient acknowledgement with callback expectation. Keep free text restricted to authorized case workers when needed, with encrypted bounded retention and sanitized display. HTML, links and attachments are untrusted. Filter roles and service boundaries server-side, log access, and show the signed-in user the same clinical controls they already have. Urgent or ambiguous content opens a priority task and receives approved urgent directions immediately. Staff duty or the regional emergency pathway must be staffed and configured before enabling the channel. Never allow an AI classifier to be the sole emergency gate.

Derive reminders, recall and follow-up from committed source events and versions. A booked visit can schedule reminder jobs, a new time supersedes earlier versions, a cancellation offers capacity, and staff-recorded no-show or missed phone call creates one follow-up. A missed call conveys availability or contact failure, not clinical urgency. For waitlist offers pick eligible opted-in entries using existing facility policy; holds expire, no auto-booking, recheck availability and eligibility at claim. Keep critical result timers and urgent routing independent of marketing/utility reminders and deliver through approved clinical paths. Quiet hours apply in the patient's configured time zone with facility fallback, and outreach budgets and language rules apply at send. STOP suppresses that facility or all listed sites served by the same shared number until the scope is clarified privately. Cancel pending outbound, including leases not yet dispatched. START guides the patient to a fresh opted-in preference; no automatic reinstatement. Rotate or change a verified contact in `/patient/security` and immediately invalidate the prior grant and destination version. Do not copy a preference to the new number. Expose language, routing, notifications and consent in Wumi. Email change and lost-access recovery revoke relevant continuation scopes through the same auth lifecycle.

## 6. Inbound calling and bounded voice automation

Enable a facility number for inbound Calling only after confirming Meta eligibility and regional support, connectivity and authorized live tests. Keep an independent human callback route. Separate call signaling from short-lived media; route inbound call webhooks to a session/media gateway according to the approved Meta interface. The session machine is OFFERED → CONNECTING → GREETED → FACILITY_SELECTED → VERIFIED → READBACK → CONFIRMED → COMMITTED → ENDED. HANDOFF and CALLBACK are available from every open state; PROVISIONAL read-back state is discarded on a lost call. Use a TURN/SIP/WebRTC topology supported by the enrolled integration, encrypted media, no durable raw audio by default, and explicit legally reviewed consent for any recording or clinical scribe. Never reuse booking audio as a scribe recording.

Initial voice tools are public_hours, request_callback, call_pair_status, list_offers, preview_change, confirm_change, read_receipt and request_handoff. Each has a fixed input/output contract, schema validation and authorized principal. Server generates confirmation after exact read-back of facility, practitioner or public service, local date/time and privately selected subject, and positive patient confirmation. Low confidence for name, date, practitioner, consent or language goes to clarification then staff. Handle Urdu and English with mixed speech, provide keypad or text fallback where supported, and let the caller request a human at any point. Do not expose database RPC selection, credentials or arbitrary query tools to the model. Description of severe or unclear symptoms triggers approved emergency directions and an urgent clinical/staff routing action, without independent diagnosis, prescribing, clinical triage disposition, results interpretation or payment capture. Warm handoff uses the provider-approved bridge if available, otherwise opens a deduplicated callback with truthful timing. Present an authorized staff member a minimal reason and workflow state.

## 7. Delivery, pilot gates and measures

1. **Protect intake first.** Land common asset routing, durable receipt, neutral entry, HELP/STOP, quiet-hour policy, retries, staff queue and fallback routes. Preserve existing portal bookings and reminder behavior. Witness opt-out, destination rotation and missed-call recovery with synthetic events and authorized Meta test devices.
2. **Pilot calendar next.** One GP and one dental facility can use portal-linked rollout. Enable native only for the verified dental team initially. Pilot requires atomic receipts, authenticated claim and proxy-denial cases, resource collisions with reception, and live Flow review. Enable voice with staff first, then verified booking only after the same release gate.
3. **Extend by canonical readiness.** Validate hospital OPD, labs, pharmacies and allied workflows one by one. Any unsupported path goes to staff. Retain clinician-led critical results, psych/clinical messages in portal, pharmacy safety and required payment/account steps. Gate each facility and channel separately and roll back via flags without losing receipts or open tasks.
4. **Witness recovery.** Test point-in-time recovery of the hosted database against Meta delivery ambiguity, environment-specific assets, secrets and encryption keys. Restore into a fenced environment with outbound disabled. Reconcile provider IDs, existing appointments, pending effects and critical queues before reopening. Verify audit and no duplicate side effects. Define jurisdictional data access/retention and restore objectives with deployment owners before patient traffic.

Measure by facility, language and channel. Use booked or recovered appointments divided by eligible starts, median and p95 time to verified booking and staff callback, no-show rate, rebook conversion, call abandonment, staff minutes per case, callback backlog by SLA, message cost per completed workflow, false duplicate rate, wrong-recipient incidents and booking conflicts. Compare with the facility’s baseline. Require zero cross-tenant disclosures or duplicate commits in acceptance and successful delivery/reconciliation drills. Proposed pilot operating targets are 95% of authenticated calendar interactions completing or reaching a clear staffed fallback, callback ownership within five staffed minutes for urgent intake, and prompt HTTP acknowledgement after durable ingress. Clinical urgent SLA is set by the facility and tested under its independent pathway. Review upcoming platform and policy requirements in the onboarding checklist before activation. [Meta Embedded Signup](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/overview/) · [Meta Calling](https://developers.facebook.com/documentation/business-messaging/whatsapp/calling/overview/) · [Meta Flows endpoint](https://developers.facebook.com/documentation/business-messaging/whatsapp/flows/guides/implementingyourflowendpoint/) · [WhatsApp Business Messaging Policy](https://business.whatsapp.com/policy/) · [NIST telephone-based authentication guidance](https://pages.nist.gov/800-63-4/sp800-63b/authenticators/)
