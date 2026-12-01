WUMI Domain Event Platform
Specification v1.0
Status: Draft RFC​
Owner: WUMI Engineering​
Authors: Platform Engineering​
Audience: Senior Engineers, Staff Engineers, Principal Engineers, AI Coding Agents, Future
WUMI Engineers




1. Executive Summary
1.1 Purpose
This document defines the canonical architecture, standards, contracts, conventions,
responsibilities, and engineering requirements for the WUMI Domain Event Platform.

The Domain Event Platform SHALL become the canonical communication mechanism between
bounded contexts within WUMI.

Every future subsystem—including, but not limited to:

   ●​   Patient Management
   ●​   Appointment Management
   ●​   Consultation
   ●​   Electronic Medical Records
   ●​   Laboratory
   ●​   Radiology
   ●​   Pharmacy
   ●​   Inventory
   ●​   Billing
   ●​   Claims
   ●​   Hospital Administration
   ●​   Analytics
   ●​   AI Copilot
   ●​   Notification Services
   ●​   Executive Dashboards
   ●​   Workflow Automation
SHALL communicate through Domain Events whenever cross-domain coordination is required.

The platform is not intended to replace direct in-process function calls inside a single aggregate
or transaction. It exists to eliminate unnecessary coupling between independent domains.




1.2 Scope
This specification defines:

   ●​   Domain Event contracts
   ●​   Event ownership
   ●​   Publishing rules
   ●​   Subscription rules
   ●​   Delivery guarantees
   ●​   Persistence model
   ●​   Event metadata
   ●​   Event versioning
   ●​   Repository organization
   ●​   TypeScript interfaces
   ●​   Integration patterns
   ●​   Security
   ●​   Multi-tenancy
   ●​   Observability
   ●​   Testing standards
   ●​   Migration strategy
   ●​   Operational requirements




1.3 Goals
The platform SHALL:

   ●​   reduce coupling
   ●​   improve modularity
   ●​   improve extensibility
   ●​   improve auditability
   ●​   improve observability
   ●​   enable future automation
   ●​   enable AI systems
   ●​   enable timeline generation
   ●​   enable notification systems
   ●​ enable analytics
   ●​ enable reporting
   ●​ enable workflow engines

without requiring domain modules to understand each other.




1.4 Non-Goals
The Domain Event Platform SHALL NOT become:

   ●​   an RPC framework
   ●​   a message queue abstraction
   ●​   an integration platform
   ●​   a workflow engine
   ●​   an orchestration engine
   ●​   a rules engine
   ●​   a distributed transaction coordinator

Those systems MAY consume Domain Events, but SHALL remain independent systems.




1.5 Success Criteria
The platform SHALL be considered successful when:

   ●​ Every bounded context publishes canonical domain events.
   ●​ No module directly depends on another module solely for notification of completed
      business actions.
   ●​ New consumers MAY subscribe without requiring publisher modifications.
   ●​ Event replay MAY reconstruct downstream read models.
   ●​ Event contracts remain backward compatible.
   ●​ AI systems consume event history without requiring invasive module integration.
   ●​ Audit systems derive activity from events rather than duplicated logging logic.




2. Background & Motivation
The WUMI Engineering Constitution establishes several architectural principles:
   ●​   Modular Architecture
   ●​   Domain-Driven Design
   ●​   High Cohesion
   ●​   Low Coupling
   ●​   Clear Ownership
   ●​   Explicit Contracts
   ●​   Scalable Evolution

As WUMI evolves beyond its MVP, the number of interactions between modules grows
quadratically.

Example:


 None
 Patient


 Appointment


 Consultation


 Billing


 Lab


 Radiology


 Inventory


 Pharmacy


 Notification


 Analytics


 AI


 Executive Dashboard


 Workflow
Without a common communication mechanism, every module gradually acquires direct
knowledge of every other module.

The resulting architecture becomes:


  None
  Appointment
      │
      ├────────▶ Billing
      ├────────▶ Notification
      ├────────▶ Timeline
      ├────────▶ Analytics
      ├────────▶ Audit
      ├────────▶ AI
      ├────────▶ Search
      ├────────▶ Dashboard
      └────────▶ Workflow


This violates nearly every architectural principle defined by the Engineering Constitution.

Instead:


  None
  Appointment Module


             │


  Publish AppointmentCompleted


             │


             ▼


  Domain Event Platform


             │


  ────────┼────────
             │


  Notification


  Timeline


  Analytics


  AI


  Workflow


  Audit


  Search


  Dashboard


The publisher remains unaware of every downstream consumer.

This is the defining architectural property of the platform.




3. Design Philosophy
The Domain Event Platform SHALL adhere to the following principles.


3.1 Business Events First
Events represent business facts.

Never technical operations.

Correct:
  None
  PatientRegistered


Incorrect:


  None
  InsertPatientRow


Correct:


  None
  ConsultationCompleted


Incorrect:


  None
  SaveConsultation()


Events SHALL describe business reality.




3.2 Past Tense
Every event SHALL represent something that has already happened.

Correct:


  None
  PatientRegistered
  InvoicePaid
  LabResultVerified
  MedicationDispensed


Incorrect:
  None
  RegisterPatient
  PayInvoice
  VerifyLab
  DispenseMedicine


Commands are imperative.

Events are historical.




3.3 Immutable
Events SHALL NEVER be modified.

Corrections SHALL be represented by new events.

Incorrect:


  None
  UPDATE event


Correct:


  None
  InvoiceCorrected




3.4 Domain Ownership
Every aggregate owns its own events.

Only Patient publishes Patient events.

Only Billing publishes Billing events.

Ownership SHALL NEVER be shared.
3.5 Explicit Contracts
Every event SHALL have:

   ●​   schema
   ●​   version
   ●​   owner
   ●​   metadata
   ●​   documentation

Undocumented events SHALL NOT exist.




3.6 Stable Interfaces
Consumers SHALL depend only on contracts.

Never implementations.




3.7 Event Consumers Are Independent
A publisher SHALL NEVER know:

   ●​   who consumes
   ●​   how many consumers exist
   ●​   what consumers do
   ●​   whether consumers succeed

This is fundamental.




4. Guiding Principles
Principle 1
Business domains own business events.
Principle 2
Events describe facts.

Never requests.




Principle 3
Publish once.

Consume many.




Principle 4
Events SHALL NOT contain presentation concerns.

No UI state.

No styling.

No component information.




Principle 5
Events SHALL NOT contain derived information.

Publish raw business facts.

Consumers derive projections.




Principle 6
Events SHALL be deterministic.

Given identical inputs, identical events SHALL be produced.
Principle 7
Events SHALL be replayable.

Consumers SHALL be capable of rebuilding projections.




Principle 8
Events SHALL be tenant-aware.

Every event SHALL identify tenant ownership.




Principle 9
Events SHALL be traceable.

Every event SHALL include:

   ●​   correlation ID
   ●​   causation ID
   ●​   actor
   ●​   timestamp




Principle 10
Publishing SHALL occur only after successful business transaction completion.




5. Architecture Overview
None
                      Domain Modules


       Patient
       Appointment
       Consultation
       Billing
       Pharmacy
       Lab
       Radiology
       Inventory


                  │


                  ▼


        Event Publisher Interface


                  │


                  ▼


       Domain Event Dispatcher


                  │


        ┌──────┴─────────┐


        ▼                    ▼


 Persistent Store       Subscribers


        │


        ▼


Replay / Audit
The dispatcher SHALL be responsible only for delivery.

It SHALL NOT:

   ●​   transform payloads
   ●​   execute business logic
   ●​   perform authorization
   ●​   evaluate workflows




6. Architecture Decision Records (ADRs)
ADR-001 — Domain Events Instead of Direct Module
Communication
Decision

Modules SHALL communicate indirectly through domain events.

Context

Direct service references create compile-time dependencies.

Compile-time dependencies eventually become architectural coupling.

Consequences

Positive:

   ●​   extensibility
   ●​   loose coupling
   ●​   replayability
   ●​   auditability

Negative:

   ●​ eventual consistency
   ●​ debugging complexity

Decision accepted.




ADR-002 — In-Process Dispatcher for MVP
Decision

The initial implementation SHALL use an in-process dispatcher.

No external broker SHALL be required.

Rationale

The Engineering Constitution emphasizes simplicity before complexity.

Introducing Kafka, NATS, RabbitMQ, or similar infrastructure would increase operational burden
without corresponding business value at the current stage.

The event platform is an architectural abstraction. Its public contracts MUST remain
independent of the underlying transport so that an external broker MAY be introduced in the
future without requiring changes to publishers or subscribers.




ADR-003 — Domain Events, Not Event Sourcing
Decision

The platform SHALL implement Domain Events, not full Event Sourcing.

Rationale

The canonical source of truth for WUMI remains the transactional domain model defined in the
Phase 2–4 specification.

Events SHALL describe completed business facts.

Events SHALL NOT become the authoritative persistence mechanism for aggregates.

This keeps:
   ●​    transaction semantics simple
   ●​    query complexity low
   ●​    onboarding straightforward
   ●​    migration risk minimal

Replay exists for rebuilding projections, not reconstructing primary state.




ADR-004 — Immutable Contracts
Events SHALL be immutable once published.

Historical correction SHALL always be represented by a subsequent compensating event rather
than mutation or deletion.

This guarantees audit integrity and deterministic replay.




7. Core Components
The Domain Event Platform SHALL consist of the following logical components:


  None
  platform/
  └── events/
         ├── contracts/
         ├── publisher/
         ├── dispatcher/
         ├── subscribers/
         ├── store/
         ├── serializer/
         ├── replay/
         ├── metadata/
         ├── testing/
         ├── observability/
         └── internal/
7.1 Event Publisher
Responsibilities:

   ●​   validate contracts
   ●​   attach metadata
   ●​   serialize event
   ●​   submit to dispatcher

The publisher SHALL NOT know subscriber implementations.




7.2 Dispatcher
Responsibilities:

   ●​   discover subscribers
   ●​   deliver events
   ●​   isolate subscriber failures
   ●​   collect metrics

The dispatcher SHALL NOT execute business logic.




7.3 Event Store
Responsibilities:

   ●​   durable persistence
   ●​   replay
   ●​   historical inspection
   ●​   auditing support

The Event Store SHALL NOT replace transactional domain repositories.




7.4 Serializer
Responsibilities:

   ●​ deterministic serialization
   ●​ schema version encoding
   ●​ payload validation
   ●​ backward compatibility handling

Serialization MUST be deterministic to guarantee replay fidelity.




7.5 Metadata Provider
Responsibilities:

   ●​    correlation identifiers
   ●​    causation identifiers
   ●​    actor identity
   ●​    tenant identity
   ●​    request identifiers
   ●​    timestamps
   ●​    trace propagation

Metadata SHALL be attached uniformly to every published event.




7.6 Replay Engine
Responsibilities:

   ●​    historical replay
   ●​    projection rebuilding
   ●​    consumer rehydration
   ●​    testing support

Replay SHALL support bounded ranges, aggregate-specific replay, and full-stream replay
subject to operational safeguards.




  None
  # 8. Event Lifecycle
  Every Domain Event SHALL progress through a deterministic
  lifecycle.


  Each stage has clearly defined responsibilities.


  No stage SHALL be skipped.



Business Transaction​
│​
▼​
Aggregate Mutation​
│​
▼​
Commit Transaction​
│​
▼​
Construct Domain Event​
│​
▼​
Attach Metadata​
│​
▼​
Validate Contract​
│​
▼​
Persist Event​
│​
▼​
Dispatch Event​
│​
▼​
Subscriber Processing​
│​
▼​
Acknowledgement​
│​
▼​
Metrics / Logging / Tracing
 None


 ---


 ## 8.1 Aggregate Mutation


 A Domain Event SHALL only exist if a business aggregate has
 successfully transitioned from one valid state to another.


 Events SHALL NEVER represent attempted actions.


 Example:



AppointmentCreated


 None


 is valid only after the appointment exists.



AppointmentCreationRequested


 None


 is a command.


 Not an event.


 ---


 ## 8.2 Transaction Boundary


 Publishing SHALL occur only after successful completion of the
 aggregate transaction.


 The following SHALL NOT occur:
Create Event

↓

Dispatch Event

↓

Database Rollback


    None


    This results in phantom events.


    Instead:



Commit Aggregate

↓

Persist Event

↓

Dispatch


    None


    This guarantees that downstream systems only observe committed
    business facts.


    ---


    ## 8.3 Event Construction


    Events SHALL be immutable value objects.
Construction SHALL include:


- Event Name
- Aggregate Type
- Aggregate Identifier
- Event Version
- Metadata
- Payload


Construction SHALL NOT include:


- Subscribers
- Delivery Information
- Retry Information
- Queue Information


Those belong to infrastructure.


---


## 8.4 Validation


Every event SHALL pass validation before persistence.


Validation SHALL verify:


- schema validity
- required fields
- payload compatibility
- metadata completeness
- version correctness


Validation failures SHALL abort publishing.


---
## 8.5 Persistence


Every successfully published event SHALL be durably persisted
before delivery.


Persistence guarantees:


- replay
- auditing
- debugging
- historical reconstruction


---


## 8.6 Dispatch


Dispatch SHALL occur after persistence.


Dispatch MAY be synchronous or asynchronous depending on dispatcher
implementation.


Publishers SHALL remain unaware of dispatch strategy.


---


## 8.7 Subscriber Execution


Subscribers SHALL execute independently.


Subscriber A SHALL NOT block Subscriber B.


Failures SHALL remain isolated.


---
  ## 8.8 Completion


  Successful processing SHALL produce:


  - metrics
  - traces
  - logs


  No additional business side effects SHALL occur within the event
  platform itself.


  ---


  # 9. Event Taxonomy


  Events SHALL be organized around Aggregate Roots defined by the
  canonical domain model.


  Each aggregate exclusively owns its events.


  Ownership SHALL NEVER overlap.


  ---


  # 9.1 Patient Domain


  Aggregate Root



Patient


  None


  Canonical Events
PatientRegistered

PatientUpdated

PatientMerged

PatientArchived

PatientReactivated

PatientContactUpdated

PatientEmergencyContactUpdated

PatientInsuranceUpdated

PatientIdentityVerified

PatientFlagAdded

PatientFlagRemoved


  None


  Required Metadata



tenantId

patientId

actorId

correlationId

causationId

occurredAt

schemaVersion


  None


  Payload
patientId

mrn

changes

reason

previousValues

newValues


  None


  Version Policy


  Major changes SHALL increment event version.


  Additional optional fields SHALL be minor compatible additions.


  Existing fields SHALL NEVER change semantic meaning.


  ---


  # 9.2 Appointment Domain


  Aggregate



Appointment


  None


  Events
AppointmentScheduled

AppointmentRescheduled

AppointmentCancelled

AppointmentCheckedIn

AppointmentStarted

AppointmentCompleted

AppointmentNoShow

AppointmentConfirmed


  None


  Metadata



appointmentId

patientId

doctorId

tenantId

actorId


  None


  Payload



appointmentId

schedule

location

visitType
status

notes


  None


  ---


  # 9.3 Consultation Domain


  Aggregate



Consultation


  None


  Events



ConsultationStarted

DiagnosisRecorded

ProcedureRecorded

PrescriptionIssued

ClinicalNoteAdded

ConsultationCompleted

ConsultationAmended


  None


  Payload



consultationId
patientId

providerId

encounterType

summary

diagnoses

procedures


  None


  ---


  # 9.4 Laboratory Domain


  Aggregate



LabOrder


  None


  Events



LabOrdered

SpecimenCollected

SpecimenRejected

LabProcessingStarted

LabResultRecorded

LabResultVerified

CriticalLabResultDetected

LabResultReleased
  None


  Payload



orderId

sampleId

testCodes

status

verification

criticalFlag


  None


  ---


  # 9.5 Radiology Domain


  Aggregate



RadiologyStudy


  None


  Events



ImagingOrdered

ImagingScheduled

ImagingStarted

ImagingCompleted
ImagesUploaded

RadiologyReportCreated

RadiologyReportSigned

RadiologyReportReleased


  None


  Payload



studyId

modality

findings

impression

attachments


  None


  ---


  # 9.6 Billing Domain


  Aggregate



Invoice


  None


  Events



InvoiceCreated
InvoiceUpdated

InvoiceCancelled

PaymentReceived

PaymentRefunded

InsuranceClaimSubmitted

InsuranceClaimApproved

InsuranceClaimRejected

InvoiceClosed


  None


  Payload



invoiceId

amount

currency

paymentMethod

reference

balance

status


  None


  ---


  # 9.7 Pharmacy Domain


  Aggregate
MedicationOrder


  None


  Events



MedicationOrdered

MedicationPrepared

MedicationDispensed

MedicationReturned

MedicationCancelled

MedicationAdministrationRecorded


  None


  ---


  # 9.8 Inventory Domain


  Aggregate



InventoryItem


  None


  Events



InventoryReceived

InventoryAdjusted

InventoryTransferred
InventoryConsumed

InventoryReserved

InventoryReleased

InventoryExpired

InventoryLowStockDetected


  None


  ---


  # 9.9 Hospital Domain


  Aggregate



Hospital


  None


  Events



DepartmentCreated

DepartmentUpdated

WardCreated

BedAssigned

BedReleased

StaffAssigned

StaffUnassigned
 None


 ---


 # 9.10 Document Domain


 Aggregate



ClinicalDocument


 None


 Events



DocumentCreated

DocumentUpdated

DocumentSigned

DocumentVoided

DocumentArchived

AttachmentUploaded

AttachmentRemoved


 None


 ---


 # 10. Canonical Event Naming Standards


 Every event SHALL follow one naming convention.
  None


  Examples



PatientRegistered

InvoicePaid

LabResultVerified

AppointmentCompleted

MedicationDispensed


  None


  The following SHALL NOT be used.



OnPatientRegistered

PatientRegister

DoRegisterPatient

PatientWasRegisteredEvent

EvtRegisterPatient


  None


  ---


  ## 10.1 Language


  Events SHALL be:


  - singular
  - PascalCase
  - English
  - business terminology


  ---


  ## 10.2 Verb Selection


  Preferred verbs



Created

Registered

Updated

Completed

Released

Verified

Cancelled

Approved

Rejected

Merged

Transferred

Dispensed

Archived

Signed

Assigned

Removed
  None


  Avoid technical verbs.



Saved

Inserted

Executed

Triggered

Called

Ran

Processed


  None


  ---


  ## 10.3 Namespace Convention


  Internally every event SHALL have a canonical identifier.



patient.registered.v1

patient.updated.v1

appointment.completed.v1

billing.payment-received.v1

lab.result-verified.v1


  None


  Display names MAY remain PascalCase.
Canonical identifiers SHALL remain lowercase.


---


# 11. Event Metadata Specification


Every event SHALL include immutable metadata.


```typescript
metadata {


      eventId


      eventName


      eventVersion


      aggregateType


      aggregateId


      tenantId


      actorId


      correlationId


      causationId


      requestId


      occurredAt


      publishedAt
         sourceModule


         schemaVersion


  }




eventId
Globally unique.

Never reused.

Never regenerated.




correlationId
Connects an entire business operation.

Example


  None
  Patient Registration


  ↓


  PatientRegistered


  ↓


  AppointmentScheduled


  ↓


  InvoiceCreated
  ↓


  NotificationSent


All share one correlationId.




causationId
Identifies which event caused another event.

Example


  None
  PatientRegistered


  ↓


  AppointmentScheduled


AppointmentScheduled contains


  None
  causationId = PatientRegistered.eventId


This allows complete causal graph reconstruction.




sourceModule
Required.

Examples
  None
  patient


  billing


  lab


  radiology


  inventory


  consultation


Never infer origin from event names.

Explicit declaration is mandatory.




12. Event Envelope Specification
The Event Envelope standardizes transport while keeping payloads domain-specific.

Every event SHALL be wrapped in a canonical envelope before persistence or dispatch.


  TypeScript
  EventEnvelope<TPayload> {
         metadata: EventMetadata
         payload: TPayload
  }


The envelope SHALL contain no business logic.

It SHALL serve only as the immutable transport container.

Envelope fields SHALL remain stable across all domains, while payloads MAY vary according to
aggregate ownership.
13. Event Versioning Policy
Every event contract SHALL declare an explicit version.

Versioning SHALL follow semantic compatibility principles rather than implementation releases.

Rules:

     ●​    Adding optional fields is backward compatible.
     ●​    Removing fields is a breaking change.
     ●​    Changing field meaning is a breaking change.
     ●​    Changing field type is a breaking change.
     ●​    Reordering JSON fields has no semantic meaning.
     ●​    Consumers MUST ignore unknown fields.
     ●​    Publishers MUST NOT remove required fields from an existing version.

A new major version SHALL be introduced only when compatibility cannot reasonably be
preserved.

Multiple versions MAY coexist during migration, but publishers SHOULD converge on the latest
supported version as part of planned upgrade cycles.


    None



​
​


    None
    # 14. Aggregate Ownership Rules


    Aggregate ownership is one of the most important architectural
    constraints of the Domain Event Platform.


    Every Domain Event SHALL have exactly one owning Aggregate Root.


    No Aggregate SHALL publish events owned by another Aggregate.


    Ownership determines:


    - Event schema authority
- Version authority
- Payload authority
- Lifecycle authority
- Backward compatibility authority


Violating aggregate ownership creates hidden coupling and ambiguous
responsibilities.


---


## 14.1 Ownership Matrix


| Aggregate | Owns |
|------------|------|
| Patient | PatientRegistered, PatientUpdated, PatientMerged,
PatientArchived |
| Appointment | AppointmentScheduled, AppointmentCompleted,
AppointmentCancelled |
| Consultation | ConsultationStarted, ConsultationCompleted,
DiagnosisRecorded |
| Lab Order | LabOrdered, LabResultVerified, LabResultReleased |
| Radiology Study | ImagingCompleted, RadiologyReportSigned |
| Invoice | InvoiceCreated, PaymentReceived |
| Medication Order | MedicationDispensed |
| Inventory Item | InventoryAdjusted, InventoryTransferred |
| Clinical Document | DocumentSigned |
| Hospital | BedAssigned, DepartmentCreated |


No downstream consumer SHALL publish another aggregate's event.


Example:


INVALID


```
Billing publishes PatientUpdated
```


VALID


```
Patient publishes PatientUpdated


Billing subscribes.
```


---


## 14.2 Aggregate Boundaries


Events SHALL NOT cross aggregate boundaries during creation.


Example:


```
ConsultationCompleted
```


MUST NOT include


```
Invoice Data


Inventory State


Lab Results


Notification Status
```


Instead:
```
ConsultationCompleted


↓


Billing reacts


↓


InvoiceCreated
```


Each aggregate owns only its own state.


---


## 14.3 Aggregate Version Independence


Every aggregate evolves independently.


Patient event version


```
v2
```


does NOT require


Billing event version


```
v2
```


Versioning SHALL remain aggregate-scoped.
---


# 15. Publishing Rules


Publishing SHALL follow deterministic rules.


---


## Rule 1


Publish only after successful business transaction.


---


## Rule 2


Publish exactly once.


Duplicate publishing SHALL be treated as a defect.


---


## Rule 3


Publish immutable facts.


Never intentions.


---


## Rule 4


Publishing SHALL NOT invoke subscribers directly.


The dispatcher owns delivery.
---


## Rule 5


Publishers SHALL depend only on


```
EventPublisher
```


interface.


Never on dispatcher implementation.


---


## Rule 6


Publishers SHALL NOT know subscribers.


The following information SHALL remain hidden:


- subscriber count
- subscriber identity
- subscriber implementation
- subscriber success


---


## Rule 7


Publishing SHALL be non-blocking with respect to downstream business
logic.


The publisher completes its responsibility once the event has been
durably accepted by the platform.
---


## Rule 8


Events SHALL represent completed business state.


Incorrect


```
Before Invoice Saved


↓


Publish InvoiceCreated
```


Correct


```
Invoice Saved


↓


Commit


↓


Publish InvoiceCreated
```


---


# 16. Subscription Rules


Subscribers SHALL be isolated.
Each subscriber is independently deployable.


Each subscriber owns its own business logic.


---


## Rule 1


Subscribers SHALL subscribe by contract.


Never by implementation.


---


## Rule 2


Subscribers SHALL be idempotent.


Receiving identical events twice SHALL produce identical final state.


---


## Rule 3


Subscribers SHALL NOT mutate event payloads.


Events are immutable.


---


## Rule 4


Subscribers SHOULD perform one business responsibility.


Example
Good


```
Notification Subscriber


↓


Send Notification
```


Bad


```
Notification Subscriber


↓


Send Notification


↓


Generate Invoice


↓


Adjust Inventory


↓


Create Timeline


↓


Update Analytics
```
---


## Rule 5


Subscribers SHALL publish new events if additional business facts
occur.


Example


```
PaymentReceived


↓


Subscriber


↓


InvoiceClosed


↓


Publish InvoiceClosed
```


Never modify original events.


---


## Rule 6


Subscribers SHALL NOT assume execution order with unrelated
subscribers.


---
# 17. Delivery Guarantees


The Domain Event Platform SHALL provide:


At-Least-Once Delivery


NOT


Exactly-Once Delivery.


Exactly-once delivery introduces significant implementation
complexity while providing minimal business value when subscribers
are correctly designed.


Therefore:


Subscribers MUST be idempotent.


---


## Delivery Properties


Guaranteed


- Durable persistence
- Replay capability
- Ordered delivery within aggregate
- Retry


Not Guaranteed


- Global ordering
- Exactly-once execution
- Distributed transaction semantics
---


# 18. Idempotency Requirements


Every subscriber SHALL be idempotent.


This is non-negotiable.


Processing


```
PaymentReceived
```


once


or


ten times


must produce identical business state.


---


## Idempotency Keys


Every event SHALL include


```
eventId
```


Consumers SHALL persist processed event identifiers.


Recommended table
```
processed_events


-------------------


event_id


consumer_name


processed_at
```


Composite unique key


```
(event_id, consumer_name)
```


prevents duplicate execution.


---


## Side Effects


External side effects SHALL also be idempotent.


Examples


Email


SMS


Push Notification


Webhook
FHIR Export


Each MUST maintain deduplication.


---


# 19. Ordering Guarantees


Ordering is defined only within a single aggregate instance.


Example


Patient


```
PatientRegistered


↓


PatientUpdated


↓


PatientArchived
```


Ordering MUST be preserved.


Across aggregates


```
Patient


Invoice


Appointment
Lab
```


No ordering guarantee exists.


Consumers MUST NOT rely on cross-aggregate sequencing.


---


## Aggregate Sequence Number


Each aggregate stream SHALL include


```
aggregateVersion
```


Example


```
PatientRegistered


version 1


PatientUpdated


version 2


PatientUpdated


version 3


PatientArchived


version 4
```


This supports replay validation.


---


# 20. Failure Handling


Subscriber failure SHALL NEVER invalidate an already committed
business transaction.


Business transaction


↓


Commit


↓


Publish


↓


Subscriber fails


↓


Retry


NOT


Rollback aggregate


---


## Publisher Failures
If event persistence fails


↓


Publishing fails


↓


Caller receives failure


No event SHALL be partially published.


---


## Subscriber Failures


Subscriber failures SHALL be isolated.


Notification failure SHALL NOT prevent


Analytics


Timeline


Audit


Search


from executing.


---


## Dispatcher Failure


Dispatcher SHALL persist enough information to resume delivery.
No committed event SHALL be silently discarded.


---


# 21. Retry Strategy


Retries SHALL use exponential backoff.


Recommended schedule


```
1 s


5 s


30 s


2 min


10 min


30 min


2 hr
```


Maximum retry count SHALL be configurable.


Infinite retries SHALL NOT be the default.


---


## Retry Metadata


Infrastructure MAY record
```
retryCount


lastAttempt


lastFailure


nextAttempt
```


These SHALL remain infrastructure metadata, not domain metadata.


---


# 22. Dead Letter Strategy


Events that permanently fail SHALL enter a Dead Letter Store.


Dead Letter entries SHALL contain


- event
- subscriber
- failure reason
- stack trace
- retry history
- timestamp


Dead Letter records SHALL NOT modify original event history.


---


## Recovery


Operators MAY
Replay


Ignore


Archive


Delete


dead letter entries according to operational policy.


Replay SHALL always preserve original metadata.


---


# 23. Replay Strategy


Replay exists for rebuilding projections.


Replay SHALL NOT re-execute business transactions.


Replay consumers SHALL explicitly opt in.


---


## Replay Modes


Aggregate Replay


```
Patient #123
```


Time Range Replay


```
Last 24 Hours
```


Consumer Replay


```
Timeline Projection
```


Full Replay


Entire event store.


---


## Replay Safety


Replay MUST mark events as replayed.


Subscribers MAY ignore replay events if side effects are undesirable.


Example


Notification Subscriber


↓


Ignore Replay


Timeline Projection


↓


Process Replay


Analytics
↓


Process Replay


---


# 24. Event Persistence Model


The Event Store SHALL act as the immutable historical ledger of all
published domain events.


It is NOT:


- the primary aggregate database
- a read model
- a projection store
- an analytics warehouse


Responsibilities


- durability
- replay
- auditing
- debugging
- operational diagnostics


Every stored event SHALL remain immutable.


Deletion SHALL occur only through documented data-retention
procedures consistent with legal and regulatory requirements.


No UPDATE operations SHALL modify historical payloads.


Corrections SHALL always be represented as new events.


---
# 25. Database Schema


## event_store


```
event_id                UUID           PRIMARY KEY


event_name              VARCHAR(255)


event_version           INTEGER


aggregate_type          VARCHAR(128)


aggregate_id            UUID


aggregate_version       INTEGER


tenant_id               UUID


actor_id                UUID


correlation_id          UUID


causation_id            UUID NULL


request_id              UUID NULL


source_module           VARCHAR(64)


occurred_at             TIMESTAMP


published_at            TIMESTAMP


payload                 JSONB
metadata             JSONB


checksum             CHAR(64)
```


---


## Rationale


event_id


Globally unique immutable identifier.


aggregate_version


Supports ordering validation.


correlation_id


Supports distributed tracing across business operations.


causation_id


Supports causal graph reconstruction.


checksum


Supports integrity verification and corruption detection.


payload


Canonical business data.


metadata


Infrastructure-independent contextual information.
---


## Indexes


Primary


```
event_id
```


Composite


```
tenant_id,
occurred_at
```


Composite


```
aggregate_type,
aggregate_id,
aggregate_version
```


Composite


```
correlation_id
```


Composite


```
causation_id
    ```


    Composite


    ```
    event_name,
    occurred_at
    ```


    Indexes SHALL be selected to optimize replay, debugging, auditing,
    and aggregate reconstruction without introducing unnecessary write
    amplification.




​
​


    None
    ## Constraints


    The following constraints SHALL exist on the Event Store.


    ### Primary Key


    ```
    PRIMARY KEY (event_id)
    ```


    Guarantees global uniqueness.


    ---


    ### Aggregate Version Constraint


    ```
    UNIQUE (
      aggregate_type,
      aggregate_id,
      aggregate_version
)
```


Guarantees deterministic ordering within an aggregate stream.


No aggregate SHALL contain duplicate version numbers.


---


### Correlation Integrity


Every event SHALL reference exactly one correlation identifier.


Events initiating a new business operation SHALL generate a new
correlation identifier.


Events resulting from another event SHALL inherit the correlation
identifier.


---


### Tenant Integrity


Every persisted event SHALL belong to exactly one tenant.


Cross-tenant events SHALL NOT exist.


---


## Additional Infrastructure Tables


### processed_events
Purpose


Tracks subscriber processing to guarantee idempotency.


```
processed_events


----------------------------


event_id


subscriber_name


processed_at


processing_duration


status


checksum
```


Primary Key


```
(event_id, subscriber_name)
```


Every subscriber SHALL maintain its own processing record.


---


### dead_letter_events


Purpose
Stores permanently failed subscriber executions.


```
dead_letter_events


--------------------------------


id


event_id


subscriber_name


failure_reason


stack_trace


retry_count


failed_at


resolved_at


status
```


Dead Letter storage SHALL NOT modify the original Event Store.


---


### event_replay_sessions


Purpose


Tracks replay operations.
```
event_replay_sessions


--------------------------------


id


started_by


started_at


completed_at


consumer


mode


status


events_processed


errors
```


Replay SHALL be observable.


---


### event_subscriber_offsets


Purpose


Supports future asynchronous transports.


```
event_subscriber_offsets
--------------------------------


subscriber_name


last_processed_event


updated_at
```


This table MAY remain unused for synchronous implementations but
SHALL exist as a forward-compatible abstraction.


---


# 26. Repository Structure


The repository SHALL follow the modular conventions established by
the WUMI Engineering Constitution.


```
packages/


      platform/


         events/


             README.md


             architecture.md


             index.ts


             contracts/


                   DomainEvent.ts
   EventEnvelope.ts


   EventMetadata.ts


   EventPublisher.ts


   EventSubscriber.ts


   EventDispatcher.ts


   EventStore.ts


   EventSerializer.ts


publisher/


   DefaultEventPublisher.ts


dispatcher/


   InProcessDispatcher.ts


   DispatcherRegistry.ts


subscribers/


   SubscriberRegistry.ts


   SubscriberLoader.ts


persistence/


   EventRepository.ts


   EventStoreAdapter.ts
serialization/


   JsonSerializer.ts


   SchemaValidator.ts


metadata/


   MetadataFactory.ts


   Correlation.ts


   RequestContext.ts


replay/


   ReplayService.ts


   ReplaySession.ts


observability/


   Metrics.ts


   Logger.ts


   Tracer.ts


testing/


   FakePublisher.ts


   FakeDispatcher.ts


   FakeStore.ts
                   Builders/


                   Fixtures/


                   Assertions/


                internal/


                   Errors/


                   Utilities/


                   Constants/


                   Validation/
```


---


## Module Integration


Every bounded context SHALL expose an


```
events/
```


directory.


Example


```
patient/


      events/
         PatientRegistered.ts


         PatientUpdated.ts


         PatientArchived.ts


      subscribers/


      handlers/
```


The platform owns infrastructure.


Domains own contracts.


---


# 27. TypeScript Interface Specifications


These interfaces define the canonical contracts.


Implementations MAY vary.


Contracts SHALL remain stable.


---


## DomainEvent


```typescript
export interface DomainEvent<TPayload> {


      readonly metadata: EventMetadata;


      readonly payload: Readonly<TPayload>;
}
```


Requirements


Payload SHALL be immutable.


Metadata SHALL be immutable.


No behavior SHALL exist.


---


## EventMetadata


```typescript
export interface EventMetadata {


      readonly eventId: string;


      readonly eventName: string;


      readonly eventVersion: number;


      readonly aggregateType: string;


      readonly aggregateId: string;


      readonly aggregateVersion: number;


      readonly tenantId: string;


      readonly actorId: string;


      readonly correlationId: string;
      readonly causationId?: string;


      readonly requestId?: string;


      readonly sourceModule: string;


      readonly occurredAt: Date;


      readonly publishedAt: Date;


      readonly schemaVersion: number;


}
```


---


## EventEnvelope


```typescript
export interface EventEnvelope<TPayload> {


      readonly metadata: EventMetadata;


      readonly payload: Readonly<TPayload>;


}
```


The envelope SHALL be transport-independent.


---


## EventPublisher
```typescript
export interface EventPublisher {


      publish<T>(


         event: DomainEvent<T>


      ): Promise<void>;


      publishMany(


         events: readonly DomainEvent<unknown>[]


      ): Promise<void>;


}
```


Publisher implementations SHALL guarantee:


- validation
- persistence
- dispatch initiation


---


## EventSubscriber


```typescript
export interface EventSubscriber<T> {


      readonly name: string;


      readonly subscriptions: readonly string[];


      handle(
         event: DomainEvent<T>


      ): Promise<void>;


}
```


Subscribers SHALL be stateless.


Business state SHALL remain inside domain services.


---


## EventDispatcher


```typescript
export interface EventDispatcher {


      dispatch(


         event: DomainEvent<unknown>


      ): Promise<void>;


}
```


The dispatcher SHALL remain unaware of business semantics.


---


## EventStore


```typescript
export interface EventStore {
      append(


         event: DomainEvent<unknown>


      ): Promise<void>;


      appendMany(


         events: readonly DomainEvent<unknown>[]


      ): Promise<void>;


      getByAggregate(


         aggregateType: string,


         aggregateId: string


      ): Promise<readonly DomainEvent<unknown>[]>;


      getByCorrelation(


         correlationId: string


      ): Promise<readonly DomainEvent<unknown>[]>;


}
```


The Event Store SHALL expose immutable historical records.


---


## EventSerializer
```typescript
export interface EventSerializer {


      serialize(


         event: DomainEvent<unknown>


      ): string;


      deserialize(


         value: string


      ): DomainEvent<unknown>;


}
```


Serialization SHALL be deterministic.


---


## EventSchemaValidator


```typescript
export interface EventSchemaValidator {


      validate(


         event: DomainEvent<unknown>


      ): ValidationResult;


}
```
Validation SHALL occur before persistence.


---


## MetadataFactory


```typescript
export interface MetadataFactory {


      create(


         context: RequestContext


      ): EventMetadata;


}
```


Metadata creation SHALL be centralized.


Individual modules SHALL NOT manually construct metadata.


---


# 28. Public APIs


The platform intentionally exposes a minimal surface area.


Additional APIs SHALL require architectural review.


---


## Publish


```typescript
publish(event)
```


Publishes a single event.


---


## PublishMany


```typescript
publishMany(events)
```


Publishes an atomic batch.


Either all events SHALL persist or none SHALL persist.


---


## Replay Aggregate


```typescript
replayAggregate(


      aggregateType,


      aggregateId


)
```


Replays one aggregate stream.


---


## Replay Correlation
```typescript
replayCorrelation(


      correlationId
)
```


Replays an entire business operation.


---


## Replay Consumer


```typescript
replayConsumer(


      subscriber
)
```


Rebuilds one projection.


---


## Register Subscriber


```typescript
register(


      subscriber
)
```


Dynamic registration SHALL remain infrastructure responsibility.


---
# 29. Integration Patterns


The Domain Event Platform SHALL support integration through domain
services rather than controllers, repositories, or UI layers.


Canonical flow:


```
HTTP/API


↓


Application Service


↓


Domain Service


↓


Aggregate


↓


Commit


↓


Publish Event


↓


Dispatcher


↓
Subscribers
```


Controllers SHALL NOT publish events.


Repositories SHALL NOT publish events.


UI components SHALL NEVER publish events.


---


## Transaction Boundary Pattern


The aggregate mutation and event publication SHALL be coordinated so
that events are emitted only after successful persistence.


The implementation MAY use a transactional outbox pattern if required
by the persistence layer.


This specification does not mandate a specific implementation, but it
mandates the observable behavior:


- committed aggregate ⇒ event exists
- rolled-back aggregate ⇒ event does not exist


There SHALL be no intermediate state visible to consumers.


---


## Event Chaining Pattern


Events MAY trigger additional business operations.


Example
```
PatientRegistered


↓


Subscriber


↓


Create Default Wallet


↓


WalletCreated


↓


Subscriber


↓


Generate Welcome Notification


↓


NotificationQueued
```


Each step publishes a new business fact.


No subscriber SHALL mutate an existing event.


---


## Projection Pattern
Read models SHALL subscribe to events rather than query operational
tables whenever practical.


Examples include:


- Patient Timeline
- Executive Dashboard
- Analytics Cubes
- Global Search Index
- Audit Timeline


These projections MAY be rebuilt entirely through replay.


Operational aggregates SHALL NOT depend on projection databases.


---


## Anti-Patterns


The following patterns are prohibited.


### Synchronous Cross-Domain Calls


```
Patient


↓


Billing


↓


Inventory


↓
Notification


↓


Analytics
```


This creates cascading coupling.


---


### Shared Mutable Payloads


Subscribers SHALL NOT enrich or modify event payloads.


Derived data belongs in projections.


---


### Infrastructure Events Masquerading as Domain Events


Invalid:


```
DatabaseConnectionOpened


CacheRefreshed


EmailSentSuccessfully
```


These are operational events, not domain events, and SHALL use the
observability platform instead of the Domain Event Platform.


```
​
​


    None
    # 30. Module-by-Module Integration


    This section defines how each bounded context SHALL integrate with
    the Domain Event Platform.


    Every module SHALL follow identical publishing semantics regardless
    of business domain.


    Each module owns:


    - aggregate lifecycle
    - event creation
    - payload correctness
    - schema evolution


    The platform owns:


    - persistence
    - dispatch
    - replay
    - observability
    - delivery


    ---


    # 30.1 Patient Module


    The Patient aggregate SHALL publish events representing changes to
    patient identity and demographics.


    Publishing examples:


    ```
    PatientRegistered
PatientUpdated


PatientMerged


PatientArchived


PatientReactivated
```


Example flow


```text
Create Patient


↓


Validate Business Rules


↓


Persist Patient


↓


Commit Transaction


↓


Publish PatientRegistered
```


The Patient module SHALL NOT:


- notify Billing
- notify Notifications
- notify Timeline
- notify Analytics


Those responsibilities belong to subscribers.


Subscribers may include:


- Timeline Projection
- Notification Service
- AI Context Builder
- Search Index
- Executive Dashboard


---


# 30.2 Appointment Module


Appointment owns scheduling.


Events


```
AppointmentScheduled


AppointmentConfirmed


AppointmentCheckedIn


AppointmentStarted


AppointmentCompleted


AppointmentCancelled


AppointmentRescheduled
AppointmentNoShow
```


Example


```text
AppointmentCompleted


↓


Timeline Subscriber


↓


Timeline Entry Created


↓


Analytics Subscriber


↓


Visit Metrics Updated


↓


Billing Subscriber


↓


InvoiceCreated


↓


Notification Subscriber
↓


Follow-up Reminder Scheduled
```


Appointment remains unaware of all downstream systems.


---


# 30.3 Consultation Module


Consultation SHALL publish clinical business events.


Examples


```
ConsultationStarted


DiagnosisRecorded


ClinicalNoteAdded


PrescriptionIssued


ProcedureRecorded


ConsultationCompleted
```


Important rule:


Clinical events SHALL describe facts.


NOT


```
GenerateDischargeSummary
```


Instead


```
ConsultationCompleted
```


Discharge Summary Generator becomes a subscriber.


---


# 30.4 Laboratory Module


Laboratory SHALL own laboratory workflow.


Events


```
LabOrdered


SpecimenCollected


SpecimenRejected


LabProcessingStarted


LabResultRecorded


LabResultVerified


CriticalLabResultDetected


LabResultReleased
```
Subscribers


Timeline


Notification


AI


Analytics


Executive Dashboard


Medical Record Projection


---


# 30.5 Radiology Module


Radiology SHALL publish imaging lifecycle events.


```
ImagingOrdered


ImagingStarted


ImagingCompleted


ImagesUploaded


RadiologyReportCreated


RadiologyReportSigned


RadiologyReportReleased
```
Consumers remain external.


---


# 30.6 Billing Module


Billing SHALL own financial state.


Examples


```
InvoiceCreated


PaymentReceived


RefundProcessed


ClaimSubmitted


ClaimApproved


ClaimRejected


InvoiceClosed
```


Example


```text
PaymentReceived


↓


Ledger Projection
↓


Executive Dashboard


↓


Patient Timeline


↓


Receipt Generator


↓


Notification
```


Billing SHALL NOT invoke those systems directly.


---


# 30.7 Pharmacy Module


Events


```
MedicationOrdered


MedicationPrepared


MedicationDispensed


MedicationReturned


AdministrationRecorded
```
Subscribers


Inventory


Timeline


Billing


Analytics


---


# 30.8 Inventory Module


Inventory SHALL publish inventory movement.


Examples


```
InventoryReceived


InventoryTransferred


InventoryAdjusted


InventoryReserved


InventoryReleased


InventoryConsumed


InventoryExpired


InventoryLowStockDetected
```
Subscribers


Procurement


Analytics


Executive Dashboard


---


# 30.9 Hospital Administration


Examples


```
DepartmentCreated


DepartmentUpdated


WardCreated


WardClosed


BedAssigned


BedReleased


StaffAssigned


StaffRemoved
```


---


# 30.10 Documents
Examples


```
DocumentCreated


DocumentUpdated


DocumentSigned


DocumentArchived


AttachmentUploaded


AttachmentRemoved
```


Subscribers


Timeline


Search


Audit


AI Context


---


# 31. Security Model


The Domain Event Platform SHALL preserve security boundaries
established by the core application.


It SHALL NOT bypass authorization performed by domain modules.
The platform assumes published events already represent authorized
business operations.


---


## Security Principles


1.


Authorization occurs before publication.


2.


Publishing SHALL NOT elevate privileges.


3.


Consumers SHALL independently authorize external side effects.


4.


Events SHALL be immutable.


5.


Every event SHALL remain attributable.


---


## Identity


Every event SHALL contain


```
actorId
```
This represents the authenticated principal responsible for
initiating the business action.


The actor MAY be


- clinician
- receptionist
- laboratory technician
- pharmacist
- administrator
- patient
- background service


Actor type MAY be encoded separately if required.


---


## Service Identity


Background processes SHALL publish under service identities.


Example


```
actorId


system-ai


system-billing


system-import


system-sync
```
Machine-generated activity SHALL remain distinguishable from human
activity.


---


## Sensitive Data


Events SHOULD contain the minimum information necessary.


Avoid embedding:


- scanned documents
- large binaries
- image payloads
- unnecessary PHI
- duplicated demographic information


Prefer references.


Example


Good


```
documentId
```


Bad


Entire PDF


---


## PHI Handling
Protected Health Information SHALL follow the same security policies
as transactional storage.


Replay SHALL NOT weaken PHI protections.


Audit requirements SHALL apply equally to replay operations.


---


# 32. Tenant Isolation


Multi-tenancy is a first-class architectural concern.


Every event SHALL belong to exactly one tenant.


---


## Tenant Identifier


Mandatory


```
tenantId
```


No exceptions.


---


## Isolation Rules


Queries SHALL always include tenant constraints.


Replay SHALL require tenant scope unless explicitly authorized.
Cross-tenant projections SHALL require dedicated administrative
authorization.


Subscribers SHALL never accidentally process events belonging to
another tenant.


---


## Event Store


Recommended partitioning


```
tenant_id


occurred_at
```


supports


- replay
- auditing
- archival
- operational maintenance


---


# 33. Permissions


The platform itself SHALL remain authorization-neutral.


Authorization belongs to domain modules.


However,


operational functions SHALL require elevated permissions.
Examples


Replay


Dead Letter Recovery


Subscriber Management


Schema Registration


Consumer Diagnostics


Event Inspection


These SHALL require platform administration privileges.


---


# 34. Audit Requirements


Every event SHALL be auditable.


Minimum audit information


- who
- when
- tenant
- aggregate
- event
- correlation
- causation
- payload checksum


Audit SHALL NEVER depend upon log files.
Logs expire.


Events do not.


---


## Audit Trail


Example


```text
PatientRegistered


↓


AppointmentScheduled


↓


ConsultationCompleted


↓


InvoiceCreated


↓


PaymentReceived


↓


MedicationDispensed
```


Entire patient journey reconstructs from events.
This directly supports one of WUMI's long-term goals: a comprehensive
longitudinal activity history spanning clinical, operational, and
financial workflows.


---


# 35. Observability


Observability SHALL be built into the platform from the beginning.


It SHALL NOT be added later.


Three pillars


- Logs
- Metrics
- Traces


---


## Structured Logging


Every log SHALL include


```
eventId


eventName


tenantId


aggregateId


correlationId


subscriber
duration


status
```


Free-form string logs SHOULD be avoided.


Structured logging enables automated diagnostics and correlation.


---


## Log Levels


TRACE


Internal diagnostics.


DEBUG


Development.


INFO


Successful publication.


WARN


Recoverable failures.


ERROR


Failed publication.


FATAL
Platform integrity issue.


---


## Correlation


Every log SHALL include


```
correlationId
```


This allows a single business operation to be followed across
multiple modules and subscribers.


---


# 36. Metrics


The platform SHALL expose operational metrics.


Minimum required metrics


Publishing


```
events_published_total
```


Dispatch


```
events_dispatched_total
```


Failures
```
subscriber_failures_total
```


Retries


```
event_retry_total
```


Replay


```
events_replayed_total
```


Latency


```
publish_duration


dispatch_duration


subscriber_duration
```


Queue depth (future async implementations)


```
pending_events
```


Dead Letter


```
dead_letter_total
```


Metrics SHALL be tagged by:


- tenant (where appropriate)
- module
- subscriber
- event name
- outcome


High-cardinality labels SHOULD be avoided where they negatively
impact metrics storage.


---


# 37. Logging


Logging SHALL be structured, deterministic, and machine-readable.


Every publish operation SHOULD emit:


```text
INFO
Event Published
eventId=...
eventName=PatientRegistered
aggregateId=...
tenantId=...
correlationId=...
duration=12ms
```


Subscriber failures SHOULD emit:


```text
    ERROR
    Subscriber Failed
    subscriber=TimelineProjection
    eventId=...
    retry=2
    error=...
    ```


    Payloads containing PHI MUST NOT be logged in plaintext.


    Instead, log identifiers, checksums, or redacted representations.


    Sensitive logging policies SHALL align with the security standards
    defined elsewhere in the WUMI Engineering Constitution.

​
​


    None
    # 38. Tracing


    Distributed tracing SHALL be considered a first-class capability of
    the Domain Event Platform.


    The objective of tracing is not merely operational diagnostics, but
    deterministic reconstruction of a complete business operation across
    bounded contexts.


    Every published event SHALL participate in a trace.


    ---


    ## 38.1 Trace Context


    Every event SHALL carry sufficient metadata to reconstruct causality.


    Minimum trace metadata:
```
correlationId


causationId


eventId


aggregateId


aggregateType


tenantId


actorId


sourceModule
```


This metadata SHALL propagate unchanged unless a new business
operation begins.


---


## 38.2 Correlation Tree


A complete business workflow SHOULD be reconstructable as a directed
acyclic graph.


Example


```text
PatientRegistered
│
├───────────────┐
│                │
▼                 ▼
AppointmentScheduled
                │
                ▼
ConsultationStarted
                │
      ┌────────┴────────┐
      ▼                      ▼
PrescriptionIssued     LabOrdered
      │                      │
      ▼                      ▼
MedicationDispensed    LabResultVerified
      │                      │
      └────────┬────────┘
                ▼
          ConsultationCompleted
                │
                ▼
            InvoiceCreated
                │
                ▼
          PaymentReceived
```


This graph SHALL be derivable entirely from:


- eventId
- correlationId
- causationId


No subscriber-specific knowledge SHALL be required.


---


## 38.3 Trace Lifecycle
Every trace SHALL begin with a root business event.


Examples:


```
PatientRegistered


AppointmentScheduled


HospitalAdmissionCreated
```


Subsequent events SHALL inherit:


```
correlationId
```


and reference their triggering event through:


```
causationId
```


---


## 38.4 Trace Storage


Tracing SHALL remain independent from logging.


Logs expire.


Metrics aggregate.


Events persist.
The Event Store SHALL therefore become the canonical trace source.


Dedicated tracing systems MAY enrich operational diagnostics but
SHALL NOT replace canonical event metadata.


---


# 39. Testing Standards


The Domain Event Platform SHALL maintain the highest testing
standards because every future subsystem depends upon its
correctness.


Testing SHALL be layered.


No single testing strategy is sufficient.


---


## 39.1 Unit Tests


Every component SHALL have isolated unit tests.


Required coverage:


Publisher


Dispatcher


Serializer


Metadata Factory


Validation


Replay
Dead Letter Handling


Retry Logic


Contract Validation


Ordering Validation


Unit tests SHALL avoid external infrastructure.


---


## 39.2 Contract Tests


Every event contract SHALL have automated validation.


Contract tests SHALL verify:


- required fields
- schema compatibility
- metadata completeness
- serialization determinism
- version compatibility


Contract changes SHALL fail CI when breaking compatibility.


---


## 39.3 Integration Tests


Integration tests SHALL verify:


Aggregate


↓
Publisher


↓


Persistence


↓


Dispatcher


↓


Subscriber


↓


Projection


Entire event flows SHALL execute automatically.


---


## 39.4 Replay Tests


Replay correctness is critical.


Replay tests SHALL verify:


Historical replay reproduces identical projections.


Replay ordering remains deterministic.


Replay skips side effects where configured.


Replay detects corrupted streams.
Replay handles partial ranges.


---


## 39.5 Failure Tests


Failures SHALL be intentionally injected.


Examples


Subscriber throws exception


Database unavailable


Serializer failure


Duplicate delivery


Corrupted payload


Missing metadata


Each SHALL have deterministic expected behavior.


---


## 39.6 Idempotency Tests


Every subscriber SHALL be tested with duplicate delivery.


Example


```
PaymentReceived
↓


Process


↓


Process Again


↓


Process Again


↓


Process Again
```


Final business state SHALL remain identical.


---


## 39.7 Performance Tests


Performance tests SHALL measure:


Publishing latency


Dispatch latency


Subscriber throughput


Replay throughput


Persistence throughput


Recovery time
---


## 39.8 Load Tests


Representative workloads SHALL include:


100 events/sec


1,000 events/sec


10,000 events/sec (future target)


Replay of one million events


Concurrent replay sessions


Large tenant isolation


The initial implementation is not expected to sustain all future
targets, but architecture SHALL avoid preventing them.


---


## 39.9 Regression Tests


Every bug discovered within the platform SHALL result in:


1.


Regression test.


2.


Bug fix.
Regression tests SHALL remain permanently.


---


# 40. Performance Targets


The platform SHALL prioritize predictability over peak throughput.


Healthcare systems value consistency more than benchmark numbers.


---


## Initial Targets


Single Event Publish


Target


```
<20 ms
```


Dispatch


Target


```
<10 ms
```


Subscriber Registration


Target


```
O(1)
```


Aggregate Replay


Target


```
10,000 events/minute
```


Projection Replay


Target


```
100,000 events/hour
```


These values SHALL be reviewed as production telemetry becomes
available.


---


## Scalability Philosophy


Optimization SHALL follow evidence.


Premature optimization is prohibited.


No optimization SHALL reduce readability without measurable benefit.


---


# 41. Scalability Considerations
The architecture SHALL scale horizontally through abstraction rather
than premature infrastructure complexity.


---


## 41.1 Transport Independence


Publishers SHALL depend only upon:


```
EventPublisher
```


Consumers SHALL depend only upon:


```
EventSubscriber
```


Neither SHALL know transport implementation.


Therefore


```
InProcessDispatcher
```


MAY later become


```
MessageBrokerDispatcher
```


without publisher modifications.


---
## 41.2 Event Store Evolution


Current implementation:


Single relational database.


Future possibilities:


Partitioning


Archival


Streaming


Cold storage


Read replicas


These SHALL remain implementation concerns.


Contracts SHALL remain unchanged.


---


## 41.3 Subscriber Scaling


Subscribers SHOULD remain independently scalable.


Examples


Timeline


Analytics


Search
AI


Notification


Future deployments MAY assign dedicated workers to individual
subscriber groups without affecting publishers.


---


## 41.4 Projection Independence


Projection databases SHALL remain disposable.


If destroyed,


Replay SHALL rebuild them.


Operational correctness SHALL never depend upon projection
persistence.


---


## 41.5 Future External Broker


This specification intentionally avoids requiring Kafka, RabbitMQ,
NATS, or similar technologies.


However, the abstraction SHALL permit future adoption.


Migration SHALL require replacing infrastructure implementations
rather than modifying domain modules.


---


# 42. Migration Strategy
The Domain Event Platform SHALL be introduced incrementally.


Existing modules SHALL continue functioning throughout migration.


Large-scale refactoring SHALL be avoided.


---


## Phase 1


Platform infrastructure.


Publisher.


Dispatcher.


Event Store.


Metadata.


Testing.


No existing modules required.


---


## Phase 2


Patient integration.


Patient publishes canonical events.


No subscribers required initially.


Validate persistence.
Validate replay.


---


## Phase 3


Appointment integration.


Introduce:


Timeline Projection


Audit Projection


Replay validation.


---


## Phase 4


Consultation


Laboratory


Radiology


Billing


Pharmacy


Inventory


Each migrated independently.


---
## Phase 5


Introduce platform consumers.


Notification


Executive Dashboard


Analytics


Search


AI Context Builder


Workflow Engine


Consumers SHALL depend solely upon published contracts.


---


## Phase 6


Evaluate asynchronous dispatcher.


Migration SHALL require zero domain changes.


---


# 43. Backward Compatibility Policy


Backward compatibility is mandatory.


Breaking contracts have organization-wide impact.


---
## Compatibility Rules


Allowed


Adding optional fields.


Adding new event types.


Adding metadata fields.


Adding subscribers.


Not Allowed


Removing required fields.


Changing field meaning.


Changing event semantics.


Renaming existing events.


Changing aggregate ownership.


---


## Deprecation


Deprecated events SHALL remain supported throughout the documented
migration window.


Publishers SHOULD emit deprecation warnings.


Consumers SHOULD migrate before removal.
Removal SHALL require formal architectural approval.


---


## Schema Evolution


Consumers MUST ignore unknown fields.


Publishers MUST preserve existing required fields.


Schemas SHALL evolve through additive changes whenever possible.


---


# 44. Coding Standards


The Domain Event Platform SHALL follow the standards established by
the WUMI Engineering Constitution, with the following additional
requirements.


---


## Immutability


Every event object SHALL be immutable.


Readonly types SHALL be preferred.


Mutation after construction is prohibited.


---


## Pure Contracts


Interfaces SHALL contain no implementation.
Contracts SHALL remain transport-independent.


---


## Dependency Direction


Domain


↓


Contracts


↓


Infrastructure


Never the reverse.


---


## Naming


Interfaces


```
EventPublisher


EventDispatcher


EventStore
```


Implementations


```
DefaultEventPublisher
    InProcessDispatcher


    PostgresEventStore
    ```


    Avoid implementation names in domain modules.


    ---


    ## Error Handling


    Platform errors SHALL be explicit.


    Typed exceptions SHOULD be preferred over generic runtime failures.


    Errors SHALL include contextual metadata without exposing sensitive
    payloads.


    ---


    ## Documentation


    Every public contract SHALL include documentation describing:


    - purpose
    - invariants
    - ownership
    - compatibility guarantees


    Undocumented public interfaces SHALL be considered incomplete.

​
​


    None
    # 45. Example Event Flows
This section defines canonical end-to-end event flows for common WUMI
business operations.


These examples are normative architectural patterns.


Actual implementation details MAY vary provided the architectural
guarantees defined by this specification remain intact.


---


# 45.1 Patient Registration


Business Flow


```text
Receptionist


↓


Register Patient


↓


Patient Aggregate


↓


Persist Patient


↓


Commit Transaction


↓
Publish PatientRegistered


↓


──────────────────────────────────────────


Timeline Projection


↓


Create Timeline Entry


──────────────────────────────────────────


Search Projection


↓


Index Patient


──────────────────────────────────────────


Audit Projection


↓


Record Audit Entry


──────────────────────────────────────────


Analytics


↓


Increment Registration Metrics
──────────────────────────────────────────


AI Context Builder


↓


Initialize Patient Context
```


Observations


The Patient module has no knowledge that:


- Timeline exists
- Search exists
- Analytics exists
- AI exists


Only one event is published.


Everything else is downstream.


---


# 45.2 Consultation Completion


```text
Doctor


↓


Complete Consultation


↓


Consultation Aggregate
↓


Persist


↓


Commit


↓


Publish ConsultationCompleted


↓


──────────────────────────────


Timeline


↓


Patient Timeline Updated


──────────────────────────────


Billing


↓


InvoiceCreated


↓


Publish InvoiceCreated


──────────────────────────────
Notification


↓


Follow-up Reminder


──────────────────────────────


Analytics


↓


Clinical Metrics Updated


──────────────────────────────


AI Context Builder


↓


Clinical Summary Updated
```


Notice


Billing is not called.


Billing subscribes.


---


# 45.3 Laboratory Workflow


```text
Lab Ordered
↓


Publish LabOrdered


↓


Sample Collected


↓


Publish SpecimenCollected


↓


Processing Started


↓


Publish LabProcessingStarted


↓


Results Recorded


↓


Publish LabResultRecorded


↓


Verification


↓


Publish LabResultVerified
↓


Release


↓


Publish LabResultReleased
```


Subscribers


Timeline


↓


Timeline Entry


Notification


↓


Doctor Alert


Analytics


↓


Lab Statistics


Search


↓


Clinical Search Index
---


# 45.4 Payment Processing


```text
Receive Payment


↓


Persist Payment


↓


Commit


↓


Publish PaymentReceived


↓


────────────────────────


Invoice Projection


↓


InvoiceClosed


↓


Publish InvoiceClosed


────────────────────────


Patient Timeline
↓


Financial Timeline Entry


────────────────────────


Receipt Generator


↓


Receipt Created


────────────────────────


Executive Dashboard


↓


Revenue Updated
```


Payment never invokes these systems directly.


---


# 45.5 Medication Dispensing


```text
PrescriptionIssued


↓


Pharmacy Subscriber


↓
Prepare Medication


↓


MedicationDispensed


↓


Inventory Subscriber


↓


InventoryConsumed


↓


Timeline Subscriber


↓


Timeline Updated


↓


Analytics Subscriber


↓


Medication Metrics Updated
```


Each business fact becomes a new event.


No event mutates another.
---


# 45.6 Hospital Admission


```text
PatientAdmitted


↓


BedAssigned


↓


AdmissionTimelineUpdated


↓


BillingAdmissionCreated


↓


InitialCarePlanGenerated


↓


ExecutiveDashboardUpdated
```


Each represents an independent bounded context.


---


# 45.7 Replay Flow


```text
Replay Requested
↓


Replay Engine


↓


Read Event Store


↓


Dispatch Historical Events


↓


Projection


↓


Rebuild State


↓


Complete
```


Replay SHALL NOT:


- resend emails
- resend SMS
- create duplicate invoices
- charge patients
- mutate aggregates


Replay exists solely to rebuild derived state.
---


# 46. Risks


Every architectural decision introduces tradeoffs.


The following risks have been identified.


---


## Risk 1


Event Proliferation


Large systems naturally accumulate hundreds or thousands of event
types.


Mitigation


Strict ownership.


Canonical naming.


Architecture reviews.


Event registry.


---


## Risk 2


Poor Event Design


Incorrect events become permanent API contracts.


Mitigation
Architectural review before publication.


Schema validation.


Documentation.


Versioning policy.


---


## Risk 3


Hidden Business Logic


Developers may gradually place business logic inside subscribers.


This creates invisible workflows.


Mitigation


Subscribers SHOULD perform one responsibility.


Complex orchestration belongs in dedicated workflow systems
introduced later.


---


## Risk 4


Subscriber Explosion


One event may eventually have dozens of consumers.


Mitigation
Subscriber discovery.


Observability.


Dependency visualization.


Architectural governance.


---


## Risk 5


Eventual Consistency


Consumers execute after publishers.


Temporary inconsistency is expected.


Example


InvoiceCreated


↓


Timeline updates 150 ms later.


Mitigation


Design UX around eventual consistency.


Critical synchronous operations SHALL remain within aggregate
boundaries.


---


## Risk 6
Replay Side Effects


Poorly implemented subscribers may:


Send Email


Create Notification


Generate Invoice


during replay.


Mitigation


Replay-aware subscribers.


Explicit replay metadata.


Strict replay testing.


---


## Risk 7


Schema Drift


Independent teams may evolve events inconsistently.


Mitigation


Canonical contracts.


Contract tests.


Schema registry.
Version review.


---


## Risk 8


Overusing Events


Not every function call deserves an event.


Incorrect


```text
ValidatePassword


↓


Publish PasswordValidated
```


Correct


```text
PatientRegistered
```


Events describe meaningful business facts.


---


# 47. Alternatives Considered


Several architectural alternatives were evaluated.


---
## Alternative A


Direct Module Communication


```text
Patient


↓


Billing


↓


Inventory


↓


Timeline


↓


Analytics


↓


AI
```


Advantages


Simple initially.


Disadvantages


Tight coupling.
Circular dependencies.


Poor scalability.


Rejected.


---


## Alternative B


Shared Database


Every module reads every table.


Advantages


Minimal implementation.


Disadvantages


No ownership.


No modularity.


No encapsulation.


Rejected.


---


## Alternative C


Full Event Sourcing


Aggregate state reconstructed exclusively from events.
Advantages


Complete history.


Perfect replay.


Disadvantages


Higher complexity.


Operational burden.


Steep learning curve.


Significant migration cost.


Not aligned with the current WUMI architecture.


Rejected for now.


---


## Alternative D


External Broker First


Kafka.


RabbitMQ.


NATS.


Advantages


Scalability.
Durability.


Streaming.


Disadvantages


Operational complexity.


Infrastructure burden.


Premature optimization.


Rejected for MVP.


---


## Alternative E


Transactional Outbox with Broker


Advantages


Excellent production architecture.


Reliable delivery.


Future scalability.


Disadvantages


Additional infrastructure.


Operational complexity.


Decision
Deferred.


This specification intentionally defines contracts rather than
mandating transport implementation.


---


# 48. Future Evolution


The Domain Event Platform SHALL evolve without requiring changes to
published contracts.


Future enhancements SHOULD occur beneath stable interfaces.


---


## Phase 2 Evolution


Introduce:


Persistent subscriber queues.


Advanced replay controls.


Dead Letter dashboard.


Schema registry.


Event Explorer UI.


---


## Phase 3 Evolution


Introduce:
External message broker.


Distributed workers.


Horizontal subscriber scaling.


Cross-region replication.


Projection orchestration.


---


## Phase 4 Evolution


Introduce:


Workflow Engine.


Rules Engine.


AI Context Service.


Clinical Automation.


FHIR Event Gateway.


External Integration Hub.


These systems SHALL consume canonical domain events rather than
requiring modifications to domain modules.


---


## Long-Term Vision
The Domain Event Platform SHALL become the foundational communication
layer for every cross-domain capability within WUMI.


Future platform services—including Timeline, Notifications, Search,
Analytics, AI, Executive Dashboards, Workflow Automation, and
External Integrations—SHALL derive their behavior from stable domain
events rather than direct module dependencies.


This architectural approach preserves loose coupling, supports
incremental evolution, and enables new capabilities to be introduced
without modifying existing business domains.


---


# 49. Implementation Roadmap


Implementation SHALL proceed incrementally.


Each milestone SHALL produce deployable software.


No milestone SHALL require a complete platform rewrite.


---


## Milestone 1


Core Contracts


Deliverables


- DomainEvent
- EventMetadata
- EventEnvelope
- EventPublisher
- EventDispatcher
- EventSubscriber
- EventStore interfaces


Definition of Done


Stable contracts.


Unit tests.


Documentation.


No implementations exposed to domains.


---


## Milestone 2


Core Infrastructure


Deliverables


Publisher implementation.


In-process dispatcher.


Serializer.


Metadata factory.


Subscriber registry.


Definition of Done


Events publish successfully.


Subscribers execute.
Observability active.


---


## Milestone 3


Persistence


Deliverables


Event Store.


Migration scripts.


Indexes.


Replay infrastructure.


Definition of Done


Published events durable.


Aggregate replay operational.


---


## Milestone 4


Patient Integration


Deliverables


Patient event contracts.


Publishing.
Replay validation.


Definition of Done


Patient lifecycle emits canonical events.


---


## Milestone 5


Appointment Integration


Deliverables


Appointment contracts.


Timeline projection.


Audit projection.


Definition of Done


Patient journey reconstructable.


---


## Milestone 6


Clinical Domains


Consultation.


Laboratory.


Radiology.
Definition of Done


Clinical workflows emit complete event streams.


---


## Milestone 7


Financial Domains


Billing.


Pharmacy.


Inventory.


Definition of Done


Operational and financial events integrated.


---


## Milestone 8


Operational Tooling


Deliverables


Event Explorer.


Replay Console.


Dead Letter Viewer.


Subscriber Diagnostics.
Metrics Dashboard.


Definition of Done


Platform observable.


Operational support complete.


---


## Milestone 9


Advanced Platform


Deliverables


Async dispatcher abstraction.


Transport adapters.


Performance tuning.


Definition of Done


Ready for future broker adoption without domain changes.


---


# 50. Appendix


## A. Canonical Terminology


**Aggregate**
The consistency boundary responsible for enforcing business
invariants and publishing domain events.
**Bounded Context**
A logical business domain with explicit ownership of its models and
behaviors.


**Domain Event**
An immutable representation of a business fact that has already
occurred.


**Event Envelope**
The transport wrapper containing immutable metadata and a
domain-specific payload.


**Correlation ID**
An identifier linking all events that participate in a single
business operation.


**Causation ID**
The identifier of the event that directly caused another event to be
published.


**Projection**
A read model derived from one or more domain event streams.


**Replay**
The deterministic reprocessing of historical events to rebuild
projections.


**Subscriber**
A component that reacts to one or more domain events without the
publisher's knowledge.


**Publisher**
The infrastructure responsible for validating, persisting, and
dispatching domain events.


---
## B. Platform Invariants


The following invariants are mandatory and SHALL NOT be violated:


1. Domain Events are immutable.
2. Every event has exactly one owning aggregate.
3. Every event belongs to exactly one tenant.
4. Every event contains canonical metadata.
5. Publishers never know subscribers.
6. Subscribers never mutate events.
7. Events are persisted before dispatch.
8. Subscribers are idempotent.
9. Replay never mutates aggregate state.
10. Aggregate ordering is deterministic.
11. Event contracts are versioned.
12. Breaking changes require a new event version.
13. Cross-domain communication occurs through events rather than
direct dependencies whenever asynchronous coordination is
appropriate.
14. Observability is built into every publish and dispatch operation.
15. The Domain Event Platform remains transport-independent.


---


## C. RFC Compliance


All implementations claiming compliance with **WUMI Domain Event
Platform Specification v1.0** SHALL satisfy every normative
requirement identified by the keywords:


- **MUST**
- **MUST NOT**
- **SHALL**
- **SHALL NOT**
- **SHOULD**
- **SHOULD NOT**
- **MAY**


Deviations from normative requirements require explicit architectural
approval and documented justification through a WUMI Architecture
Decision Record (ADR).


---


**End of WUMI Domain Event Platform Specification v1.0**
