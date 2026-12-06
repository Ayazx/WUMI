# Wumi WhatsApp for healthcare

**Hypothetical product and systems blueprint · 6 December 2026 PKT**

A patient messages or calls a facility’s WhatsApp number to get care arranged, check the next step, change plans or reach a person. The facility receives the request in the Wumi workspace it already uses. Wumi records the outcome, who owns any unfinished work and what the patient was told. The same interaction can begin in chat, resume on a call, and finish at reception without re-entering the request.

The strongest reason for a facility to adopt it is practical. Reception stops maintaining a parallel appointment list, the lab stops retyping orders, and clinicians stop relying on a delivered message as proof that somebody handled a result. For the patient, the benefit is fewer calls, fewer wasted journeys and a clear answer when the plan changes.

This is a proposed target design. The prior candidate proved WhatsApp-to-portal appointment booking, moving and cancellation locally, and tested reminder, STOP and callback behavior with synthetic provider responses. Native Flow transactions, inbound WhatsApp calling and broad facility rollout remain future work. The workbook is a reference catalogue for regional and specialty discovery. It gives providers a way to add new workflows through the same controls.

## 1. The patient’s first minute

The patient sees or hears four useful choices in the appropriate language.

| Entry | What they can do |
|---|---|
| **Book or change a visit** | See a facility’s published services, choose an available time, confirm an appointment, move, cancel or request a place on a waitlist. |
| **See what happens next** | Get approved logistical instructions, find an appointment, complete an intake form, open the relevant report or bill in Wumi, or request follow-up. |
| **Sign in or get started** | Sign in, create a Wumi account, securely claim an existing clinic chart, act for an authorized family member or recover access. |
| **Talk to a person** | Reach reception or request a callback with an expected response time. Urgent concerns follow the facility’s explicitly approved route. |

Patients can type, tap a button, or call the same number where Calling is enabled. Support Urdu and English first, including code-switching, dates read aloud, keypad choices and a way to request assistance without a smartphone. An unknown phrase gets a simple menu or human route. A person should never have to guess a command.

### Check whether the patient has a Wumi account

The first response is the same for every number. After secure sign-in, account creation or recovery, Wumi privately checks whether the person has an account and which patient records they are allowed to act on. Phone possession and WhatsApp identity provide channel evidence. Neither grants access to a chart or guardian privileges.

| Verified state | What happens next |
|---|---|
| Returning patient with a linked record | Resume the original request after validating facility, contact and requested action. |
| Login exists, patient profile is incomplete | Finish the required profile information privately, then return to the request. |
| Clinic already has an unclaimed chart | Use the clinic’s approved claim or assisted identity process. A new login does not create a second clinical record. |
| Patient is genuinely new | Create and verify the account, collect only necessary details, establish one patient record and resume the original purpose. |
| Parent, guardian or caregiver | Verify the adult and their authorized relationship. Ask which person they are acting for only after they are signed in. Recheck authority at confirmation and delivery. |
| Shared, changed or recycled number, lost access, or possible match | Use a neutral reply and offer recovery or staff. Revoke affected channel grants and suspend unsafe queued deliveries. No patient names, dependent list, CNIC or account existence in chat. |

Use an expiring, single-use continuation bound to the inbound session, verified contact version, facility and action. Scope any native channel grant to the confirmed actor and patient. Require fresh verification for sensitive changes and clinical or financial disclosure. Never ask for full identity or card numbers through chat. [NIST authentication guidance](https://pages.nist.gov/800-63-4/sp800-63b/authenticators/) · [WhatsApp Business Messaging Policy](https://business.whatsapp.com/policy/)

## 2. The same care journey at every facility

Each entry in the workflow catalogue has a trigger, Wumi record, allowed patient action, named staff owner, outcome and benefit measure. A clinic activates the workflows it can staff and support. Service rules and messages use versioned configuration.

| Stage | What Wumi can automate | Where a person or signed-in Wumi takes over |
|---|---|---|
| **Discover** | Hours, location, accessibility, languages, published fees, services, facility selection and directions. | Reception answers unusual requests or availability that has not been published. |
| **Identify** | Neutral routing, account pairing, restore an interrupted request and identify that a linked profile needs completion. | Front desk handles possible duplicates, new identity proofing, claims and guardian verification as required. |
| **Schedule** | Availability, booking, confirming, moving, cancelling, waitlist, multi-resource capacity and no-show follow-up. | Staff decide exceptional access, deposit rules, eligibility and special preparation. |
| **Prepare and arrive** | Minimal appointment reminders, approved preparation logistics, a route to complete forms, check-in and privately authorized queue updates. | Nurse or coordinator owns intake review, actual clinical readiness and any priority decision. |
| **Receive care** | Coordinate handoff, staff readiness, procedure logistics, referral acceptance and next steps. | Authorized providers assess, document, diagnose, prescribe and obtain clinical consent. |
| **Order, test and dispense** | Track order acceptance, collection windows, generic status, callback, stock availability and pickup logistics. | Lab and pharmacist own specimen, result and dispensing decisions. Sensitive information is read in Wumi. |
| **Pay and reconcile** | Offer secure payment, receipt access, balances and a dispute callback. Match payment provider updates to invoices. | Finance reviews refunds, disputes, failed claims and deposit transfers. No card credentials in WhatsApp or voice. |
| **Recover and follow up** | Deliver clinician-approved follow-up timing, offer a return visit, schedule referral or recall, and track acknowledgement. | Duty staff own missing, contradictory or clinically consequential cases. |
| **Keep control** | Stop an outreach purpose, change communication preferences, request access history or portal export and see how to reach staff. | Identity, privacy and clinical teams review recovery, rights requests, disclosure and unresolved concerns. |

## 3. How different facilities get value

| Facility and staff | Organize around | First credible adoption proof |
|---|---|---|
| **Medical clinic, specialist practice and hospital OPD** | Reception, nurse, clinician, cashier and referrer. Walk-ins, resource calendars, referrals, lab orders and follow-ups. | A referral is accepted and completed with a returned outcome, and staff can switch off the duplicate follow-up sheet. |
| **Dental practice** | Dentist, chair, assistant, instrument and external dental lab. Staged treatment, quotes, guardian approvals and recalls. | A delayed crown alerts the owner before travel. The fitting moves, the chair fills and the deposit reconciles. |
| **Diagnostic lab and collection centre** | Order, collection, specimen, lab quality control, result version and responsible clinician. | Reject and recollect a sample. Route the corrected report to the covering clinician and verify acknowledgement. |
| **Retail and hospital pharmacy** | Pharmacist verification, stock, partial fill, pickup, delivery and recalls. | One pharmacist-owned partial fill preserves remaining quantity and gives the patient a reliable next step. |
| **Imaging centre** | Scanner, service duration, approved preparation, arrival and report release. | A scanner outage moves affected bookings and the clinician receives an amended report in Wumi. Imaging acquisition and viewing remain with the imaging provider. |
| **Rehab and allied health** | Therapist, group size, equipment, recurring series and payment or visit entitlements. | A missed session is rebooked without consuming entitlement twice. |
| **Day procedure, surgery and hospital wards** | Clearance, room, team, recovery support, family contact authorizations and post-discharge ownership. | Failed preassessment moves the case without breaking finance, bed capacity or a required clinical handoff. |
| **Maternity and paediatrics** | Separate maternal and child records, verified guardian consent and scheduled follow-up. | A caregiver books for the correct child and receives only permitted updates. |
| **Dialysis, infusion and oncology** | Recurring chair and qualified team, local prerequisites, pharmacy readiness and missed-visit escalation. | A closed chair triggers rebooking and clinical review where needed, without treating a proposed slot as clearance. |
| **Mental health, home care and long-term care** | Neutral language, restricted data, authorized family contact, field dispatch and covering staff. | A missed contact or cancelled home visit lands with the correct duty team and has an accepted disposition. |
| **Multi-site network or payer** | Facility routing, chosen authority, receivables, prior approval and follow-up responsibilities. | The second clinic can operate independently. A denied approval is routed to one owner without revealing another organisation’s record. |

Facility templates describe service duration, skills, shared resources, prerequisites, escalation roster, messages, languages, no-phone fallback and partner interfaces. A template can configure a reservation. It cannot grant access to a clinical record. Existing cases retain their design version across template changes. Where an incumbent remains authoritative, Wumi marks requests as pending until that system confirms. This protects a clinic from two competing calendars.

## 4. The shared provider workspace

- **Reception and contact centre** own availability, first contact, identity exceptions, callback, failed delivery and unresolved shifts. They can pause automation for a conversation and take over with the original request and current state visible.
- **Nursing and care coordination** own preparation review and unresolved follow-up. They see overdue handoffs and can accept responsibility from another team.
- **Treating and covering clinicians** see related order, correction, referral and patient request with an accountable next step. Delivery of a notification does not close a critical clinical task.
- **Lab, pharmacy and imaging staff** receive an authorized order or task without retyping the referral. They return a status or an official record through the owning module with provenance and acknowledgement.
- **Finance** sees a separate payment and deposit reconciliation queue. Appointment status and cleared money status remain independently visible.
- **Facility administrators** configure accounts, location routing, coverage, hours, permitted templates, staffing, consent, disclosure, language and budget. Monitor disconnected senders, unresolved work and provider usage. Pause a number, service or workflow without withdrawing care.
- **The patient and caregiver** get one current next step, a reliable route to a person, a choice of contact methods, and no requirement to repeat a private story in a chat thread.

## 5. How the API fits Wumi

```mermaid
flowchart LR
   WhatsApp[Facility WhatsApp chat and calls] --> Edge[Messaging, Flow and voice adapters]
   Edge --> Verify[Session, patient and facility verification]
   Verify --> Commands[Authorized Wumi commands]
   Desk[Reception and Wumi apps] --> Commands
   Commands --> Records[(Appointments, orders and care records)]
   Records --> Events[Durable events and receipts]
   Events --> Worker[Delivery and follow-up workers]
   Worker --> WhatsApp
   Worker --> Inbox[Clinical and operations inbox]
   Inbox --> Desk
```

Use Next.js for Wumi provider and patient journeys, Flutter for the existing patient/staff app, Supabase Auth for authenticated verification, and PostgreSQL for canonical operations and audit. Implement WhatsApp Messaging and Flows at the channel edge. Add an independently operated bridge for authorized inbound voice. The conversation layer normalizes language and handles approved business intent. It supplies typed commands, never direct database access.

| Boundary | Interfaces and responsibilities |
|---|---|
| **Provider edge** | Validate Meta webhooks, route account and sender asset to one tenant and configured location choice, acknowledge only after durable ingestion, normalize payload and reject unsupported input. Configure Flows endpoint and versioned keys, and separately enable the Calling media path. |
| **Identity and permissions** | Resolve authenticated Wumi actor, patient or proxy, purpose, facility, contact and current grant. Keep clinical consent, reminder preference and permission to appoint separate. |
| **Scheduling and other commands** | List permitted services and slots, initiate book/move/cancel, create callback or waitlist entry, and fetch authorized receipt. Existing appointment operation holds the practitioner, chair, assistant, room or scanner atomically. Facility policy defines prerequisites and cutoffs. |
| **Events and workers** | Consume appointment, referral, result, dispense, payment or follow-up events. Commit state change, receipt and outbound intent together. Deliver asynchronously, observe sender limits and reconcile provider statuses. |
| **Inbox and workflow ownership** | Own every refused, pending, overdue or ambiguous action. Record owner, deadline, disposition and transfer. Provide consented staff takeover and fallback. |
| **Tenant administration** | Per-facility sender authorization, clinic onboarding, key rotation, template/flow version, contact settings, retention, audit, spend and suspension. Routes are isolated even when a single group operates several locations. |

**Typical command fields** are facility, location, service, authenticated actor, subject, authorized session, expected appointment or offer revision, confirmation evidence and idempotency key. A successful write produces a durable action receipt. An exact retry returns that receipt. Changed arguments under the same key are refused. An expired offer becomes a new search. A failed move leaves the existing appointment in place. Confirmation is generated only when Wumi or the authoritative partner commits.

**Channel events** distinguish accepted request, queued, sent, delivered, read, replied, committed, attended and resolved. A Meta acknowledgement proves transport only. A booking receipt proves commitment. A clinician’s acknowledgement or disposition proves progress on the clinical task. Keep truth in separate records so reporting does not inflate success.

**Voice uses the same workflow.** A call identifies the facility and the caller’s chosen language. The agent can give approved information and help with logistics, read back the actual date/time/location and ask for explicit confirmation. Patient-specific actions require verified scope. If the call disconnects after confirmation, use the stored receipt or an owned callback. After-hours, poor audio and urgent concerns go to the locally approved human route. Obtain facility approval for any audio processing and make recording opt-in under local policy.

**When automation fails.** A provider outage does not stop care. Keep signed-in web/Flutter and front desk available. Resume queued intents with current consent and version checks. Suppress duplicates and quarantine unknown delivery outcomes. Use staffed or established downtime processes when authoritative scheduling is unavailable. After restoration reconcile bookings, permissions, scheduled jobs and tasks before restarting high-risk work.

[Meta Flows endpoint design](https://developers.facebook.com/documentation/business-messaging/whatsapp/flows/guides/implementingyourflowendpoint/) · [Meta Business Calling](https://developers.facebook.com/documentation/business-messaging/whatsapp/calling/) · [Embedded Signup](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/overview/) · [WhatsApp Business terms](https://www.whatsapp.com/legal/business-solution-terms/)

## 6. How to know a facility has a reason to keep it

| Measure | Benchmark |
|---|---|
| Patient effort | Compare failed contacts, repeated questions, avoidable journeys and whether the person can explain the next step. Include declines, no-phone arrivals and accessibility. |
| Staff workload | Compare active minutes, calls, re-entry and escalations at both the facility and the receiving partner. Count time spent recovering from automation. |
| Service delivery | Count attendance, clinics filling vacated slots, acknowledged referrals, collections completed, prescriptions collected and follow-ups actually acted on. Count missed and abandoned cases. |
| Reliability | Measure absent, duplicate, stale and wrongly routed events. Track time to staff takeover, unresolved cases and actual queue tails. Measure silence and ambiguous sends separately. |
| Economics | Record provider message and media charges, model usage, support, partner costs and price per completed eligible task. Have the buyer decide if a register or parallel list can actually be retired. |

## 7. Prove it in four releases

1. **First contact and durable messaging.** For one clinic, prove patient account continuation, secure chart claims, language fallback, staffed help, reminders, STOP, contact changes and recovery of a failed send. Use a Meta test number and synthetic records. Measure callback ownership and opportunity for the staff to close without a separate spreadsheet.
2. **Native scheduling.** Introduce one WhatsApp Flow per eligible service with distinct appointment receipts and resource contention checks. Rehearse reception racing WhatsApp for the last slot, a guardian booking, cancellation before deposit handling and a lost connection after commit.
3. **Inbound voice and partner handoffs.** Compare calls against an existing reception baseline. Prove a failed transfer, late lab result and repeated confirmation across chat and phone. Run a closed clinic–lab–pharmacy journey before discussing independent partner system replacement.
4. **Facility editions and self-service onboarding.** Validate disabled and enabled tenants side by side, successful disconnect, isolated credentials, policy and approved local templates. Add dental, lab, pharmacy, OPD and specialty templates based on witnessed hard cases and paid demand. Keep the proven fallback for every new channel.

No live release until the facility owns the emergency fallback, local privacy, clinical and data-processing requirements are reviewed, real provider capability is validated, restored permissions and scheduled jobs match expectations, and named operators have tested controls. Business scope ends where clinical sign-off, disclosure policy, financial authorization or staffed coverage starts.
