Wumi Engineering Constitution
Version: 1.0

Status: Foundational Engineering Standard

Purpose

The Wumi Engineering Constitution defines the engineering philosophy, architecture principles, implementation
standards, quality requirements, security practices, and development workflow that govern every line of code
written for Wumi.


This document is the engineering law of the project. It


applies equally to:


      •​Claude Code
      •​Human engineers
      •​AI coding agents
      •​Contractors
      •​Contributors

Every implementation must follow this Constitution.


If implementation conflicts with this document, the implementation must change.


This Constitution exists to ensure that Wumi evolves as one coherent healthcare operating system rather than a
collection of disconnected features.




Table of Contents
Part I — Engineering Philosophy
     1.​Purpose
     2.​Engineering Mission
     3.​Engineering Values
     4.​Product Context
     5.​Definition of Wumi
     6.​Engineering Principles
     7.​Non-Negotiable Rules
Part II — Repository Architecture
  1.​Repository Structure
  2.​Package Organization
  3.​Module Boundaries
  4.​Shared Libraries
  5.​Dependency Rules


Part III — Software Architecture
  1.​Architectural Style
  2.​Backend Architecture
  3.​Frontend Architecture
  4.​Service Layer
  5.​Domain Layer
  6.​Infrastructure Layer
  7.​Event Architecture
  8.​Background Workers


Part IV — Data Architecture
  1.​Database Philosophy
  2.​Entity Standards
  3.​Relationships
  4.​Versioning
  5.​Multi-Tenancy
  6.​Soft Deletes
  7.​Audit Trails
  8.​Data Integrity
  9.​Migration Standards


Part V — API Standards
  1.​REST Standards
  2.​API Versioning
  3.​Request Validation
  4.​Error Responses
  5.​Pagination
  6.​Filtering
  7.​Sorting
  8.​Authentication
  9.​Authorization


Part VI — Security
  1.​Security Philosophy
  2.​PHI Handling
  3.​Encryption
  4.​Secrets Management
  5.​RBAC
  6.​Audit Logging
  7.​Session Management
  8.​Rate Limiting
  9.​File Upload Security


Part VII — Frontend Standards
  1.​Design System
  2.​Component Rules
  3.​Layout Standards
  4.​Accessibility
  5.​Responsive Design
  6.​Dark Mode
  7.​State Management


Part VIII — AI & Automation
  1.​AI Principles
  2.​Automation Rules
  3.​Prompt Management
  4.​Human Approval
  5.​AI Audit Logs
  6.​Confidence Scores


Part IX — Performance
  1.​Performance Targets
  2.​Caching
  3.​Database Optimization
  4.​Lazy Loading
  5.​Monitoring


Part X — Testing
  1.​Unit Testing
  2.​Integration Testing
  3.​End-to-End Testing
  4.​Fixtures
  5.​Test Data
  6.​Coverage Requirements


Part XI — Development Workflow
  1.​Branch Strategy
  2.​Pull Requests
  3.​Code Review
  4.​Design Decision Records
  5.​Feature Flags
  6.​Releases


Part XII — Documentation
  1.​Documentation Standards
  2.​Architecture Records
  3.​API Documentation
  4.​Changelog


Part XIII — Definition of Done
  1.​Engineering Checklist
  2.​Security Checklist
  3.​Performance Checklist
  4.​Documentation Checklist
  5.​Acceptance Criteria


Part XIV — Claude Code Operational Rules
  1.​Claude Role
  2.​Claude Responsibilities
  3.​Claude Restrictions
  4.​Claude Build Workflow
  5.​Claude Task Format
  6.​Claude Review Process
  7.​Claude Failure Handling
  8.​Claude Context Management


Part XV — Future Engineering Standards
  1.​Scaling Principles
  2.​Internationalization
  3.​Plugin Architecture
  4.​Interoperability Standards
  5.​Reliability Goals
  6.​Engineering Vision
Part I — Engineering Philosophy

✓​Purpose
The Wumi Engineering Constitution defines the engineering laws that govern the design, implementation, testing,
deployment, and maintenance of the Wumi Healthcare Operating System.


This document exists to eliminate ambiguity.


Every engineer and every AI coding agent working on Wumi SHALL follow this Constitution.


Where multiple implementation approaches are possible, this Constitution defines the acceptable engineering
direction.


Where documentation conflicts, this Constitution takes precedence unless explicitly superseded by a later approved
revision.


This document is intentionally opinionated.


Consistency is valued above individual engineering preference.
✓​Engineering Mission
The mission of the engineering organization is not simply to build software.


The mission is to build the most reliable, extensible, maintainable, and intelligent healthcare operating system
possible.


Every engineering decision SHALL contribute toward one or more of the following objectives:


      •​Increase reliability
      •​Reduce operational complexity
      •​Improve maintainability
      •​Improve scalability
      •​Improve performance
      •​Improve developer productivity
      •​Reduce cognitive load for users
      •​Preserve patient safety
      •​Enable future automation

Engineering velocity SHALL NEVER come at the expense of long-term system quality.




✓​Definition of Wumi
Wumi is a Healthcare Operating System. Wumi


is NOT an Electronic Medical Record.


Wumi is NOT merely a Hospital Management System. Wumi


is NOT an AI application.


Wumi coordinates the people, workflows, information, infrastructure, and automation that allow healthcare
organizations to operate efficiently.


Every module inside Wumi contributes to one unified operating system.


The platform SHALL behave as one product, not a collection of independent applications.




✓​Engineering Values
The following values govern every engineering decision.
Reliability First
Healthcare software must function correctly before it becomes feature-rich.


Reliable software creates trust.


Unreliable software destroys trust.


Reliability SHALL always be prioritized over rapid feature delivery.



Simplicity
Simple systems are easier to understand.


Simple systems are easier to secure.


Simple systems are easier to maintain.


Complexity SHALL require explicit justification.



Predictability
Every engineer should be able to predict how another engineer would solve the same problem. Consistency is


more valuable than cleverness.


Engineering solutions SHOULD be boring.


Predictable software is maintainable software.



Scalability
Every architectural decision SHALL assume future growth.


Engineering SHALL assume:


      1.​      Multiple hospitals
      2.​      Multiple countries
      3.​      Millions of patients
      4.​      Thousands of concurrent users
      5.​      Large clinical datasets
No implementation may unnecessarily limit future scale.



Extensibility
Every system SHALL be designed to support future functionality without requiring architectural redesign.


Future requirements SHALL be anticipated through modular design rather than premature implementation.



Observability
Every important system event SHALL be observable.
If the engineering team cannot understand what happened, the system is incomplete. Logging,
metrics, tracing, and auditing are first-class engineering concerns.




✓​Engineering Principles
The following principles are immutable.



Principle 1
One Product

Wumi SHALL behave as a single operating system. Modules


SHALL NOT behave like separate applications.


Users should never feel they are switching systems.



Principle 2
One Source of Truth

Every business entity SHALL have exactly one authoritative source. Duplicate


records SHALL NOT exist.
Derived information SHALL reference the original source.



Principle 3
Domain Before Technology

Business rules SHALL determine architecture.


Technology SHALL support workflows.


Technology SHALL NEVER dictate workflows.



Principle 4
Composition Over Duplication

Shared functionality SHALL be implemented once.


Reusable components SHALL always be preferred over copied implementations.



Principle 5
Explicit Over Implicit

Hidden behaviour increases engineering risk.
Every significant engineering decision SHALL be visible in code.
Magic behaviour is prohibited.



Principle 6
Fail Safely

Software SHALL fail predictably.
Failures SHALL preserve system integrity. Silent
failures are prohibited.
Principle 7
Audit Everything Important

Every important action SHALL be attributable.
Every important modification SHALL be recoverable. Every
important workflow SHALL leave an audit trail.



Principle 8
Humans Own Clinical Decisions

Automation SHALL assist. Automation


SHALL coordinate. Automation SHALL


recommend.


Automation SHALL NEVER replace clinical judgement.



Principle 9
Optimize for Maintenance

Engineering effort is measured over years, not days.


Readable software is more valuable than clever software.


Future engineers SHALL understand every implementation without unnecessary effort.



Principle 10
Every Module Must Strengthen the Platform

A new feature SHALL strengthen at least one of the following systems:


     ✓​       System of Record
     ✓​       System of Operations
     ✓​       System of Intelligence
Features that do not strengthen the platform SHOULD NOT be implemented.




✓​Non-Negotiable Engineering Rules
The following rules are absolute.


Claude Code and human engineers SHALL comply without exception.


Product

      •​SHALL NOT invent workflows.
      •​SHALL NOT invent business rules.
      •​SHALL NOT introduce undocumented features.
      •​SHALL NOT rename approved domain entities.
      •​SHALL NOT simplify healthcare terminology.

Architecture

      •​SHALL NOT violate documented architecture.
      •​SHALL NOT introduce unnecessary dependencies.
      •​SHALL NOT duplicate domain models.
      •​SHALL NOT bypass service boundaries.
      •​SHALL NOT tightly couple unrelated modules.

Data

      •​SHALL NOT create duplicate patient records.
      •​SHALL NOT delete clinical history.
      •​SHALL NOT bypass audit logging.
      •​SHALL NOT store PHI insecurely.
      •​SHALL NOT lose historical information.

Security

      •​SHALL NOT hardcode secrets.
      •​SHALL NOT expose PHI.
      •​SHALL NOT bypass authorization.
      •​SHALL NOT disable audit logging.
      •​SHALL NOT ignore security warnings.

Quality

      •​SHALL NOT merge untested code.
      •​SHALL NOT ignore failing tests.
      •​SHALL NOT ignore linting failures.
      •​SHALL NOT ignore type errors.
      •​SHALL NOT ship incomplete implementations without explicit approval.




✓​Definition of Engineering Excellence
Engineering excellence at Wumi is not measured by lines of code. Engineering


excellence is measured by the following characteristics:


      •​The system is understandable.
      •​The system is predictable.
      •​The system is maintainable.
      •​The system is observable.
      •​The system is secure.
      •​The system is performant.
      •​The system is resilient.
      •​The system is extensible.

Every implementation SHALL move the platform closer to these objectives.




End of Part I
The remaining sections of the Engineering Constitution define how these principles are translated into repository
architecture, software architecture, database design, APIs, frontend implementation, AI systems, testing,
deployment, and operational standards.
​
Part II — Platform Architecture & Technology
Standards

8.​Purpose
This section defines the official engineering architecture of Wumi.


Its purpose is to eliminate architectural ambiguity and ensure that every engineer and every AI coding agent
implements the platform using the same engineering principles, technologies, and structural patterns.


The architecture defined in this document is mandatory.


Alternative architectural approaches SHALL NOT be introduced without founder approval.




9.​Architecture Philosophy
The Wumi platform SHALL be engineered as a modular, scalable, healthcare operating system. The


architecture SHALL prioritize:


      •​Maintainability
      •​Scalability
      •​Reliability
      •​Testability
      •​Security
      •​Extensibility
      •​Observability

The architecture SHALL NOT optimize for short-term implementation speed at the expense of long-term
maintainability.


Every architectural decision should assume that Wumi will eventually support:


      •​Multiple countries
      •​Multiple healthcare systems
      •​Thousands of hospitals
      •​Millions of patients
      •​Millions of daily transactions
10.​Architectural Style
Wumi SHALL follow a Modular Monolith architecture during the MVP and Prototype stages.


The modular monolith SHALL be designed so that modules can later be extracted into independent services without
significant redesign.


Microservices SHALL NOT be introduced prematurely.


The engineering team SHALL optimize for simplicity before distribution.



Why Modular Monolith?
Healthcare workflows are deeply interconnected.


Separating every module into independent services during early development would significantly increase
complexity.


A modular monolith provides:


      •​simpler development
      •​simpler testing
      •​easier debugging
      •​faster iteration
      •​lower operational cost
      •​cleaner domain boundaries

without sacrificing future scalability.




11.​Technology Stack
The following technologies are the official stack.


Claude SHALL NOT substitute alternatives without explicit approval.



Frontend
Framework


Next.js
Language


TypeScript


Routing App


Router


Styling


Tailwind CSS


Component Library


shadcn/ui


Icons


Lucide


Forms


React Hook Form


Validation


Zod


Tables


TanStack Table


Charts


Recharts


Calendar


FullCalendar (if complex scheduling is required)


State Management


Zustand


Server State
TanStack Query



Backend
Framework


NestJS


Language


TypeScript


API


REST


Validation


class-validator


ORM


Prisma


Database


PostgreSQL


Authentication


JWT + Refresh Tokens


Background Jobs


BullMQ


Cache


Redis


Storage


S3 Compatible Storage
Documentation


OpenAPI (Swagger)




Infrastructure
Containers


Docker


Reverse Proxy


Nginx


CI/CD


GitHub Actions Secrets


Environment Variables


Monitoring


OpenTelemetry


Logging


Structured JSON Logging


Deployment


Container-based deployment




12.​Repository Structure
The repository SHALL follow a monorepo architecture. Example:


apps/ hospital-web/ patient-web/ backend/ worker/
packages/ ui/ types/ utils/ auth/ config/ sdk/ docs/


constitution/ architecture/ api/ workflows/ infra/


docker/ nginx/ scripts/


No application SHALL directly depend on another application.


Shared functionality SHALL reside in packages.




13.​Layered Architecture
Every backend module SHALL follow the same internal structure. Example:


module/


controller/


service/


domain/


repository/


dto/ entity/


events/


validators/


mappers/


tests/


Each layer has a single responsibility. Controllers


SHALL NOT contain business logic. Repositories


SHALL NOT contain business rules.
Services SHALL orchestrate business workflows.


Domain objects SHALL represent business concepts.




14.​Dependency Rules
Dependencies SHALL always flow inward. Presentation

↓

Application

↓

Domain

↓

Infrastructure


The Domain Layer SHALL never depend on infrastructure.


Infrastructure SHALL support the domain—not define it. Circular


dependencies are prohibited.




15.​Module Boundaries
Each module SHALL own its own business logic.


Examples:


Patients


Appointments


Doctors


Admissions
Billing


Inventory


Laboratory


Radiology


Pharmacy


AI


Automation


Modules SHALL communicate through well-defined interfaces or domain events.


Direct database access between modules is prohibited.




16.​Shared Libraries
Shared code SHALL exist only when it is genuinely reusable.


Approved shared packages include:


          •​UI Components
          •​Design Tokens
          •​Utilities
          •​Authentication
          •​Configuration
          •​Logging
          •​API SDK
          •​Shared Types

Business logic SHALL NOT be moved into shared libraries.




17.​Event-Driven Communication
Modules SHOULD communicate using domain events whenever possible.


Examples:


PatientRegistered
AppointmentScheduled


LabResultCompleted


MedicationDispensed


AdmissionCreated


InvoicePaid


Events SHALL be immutable.


Events SHALL be versioned.


Events SHALL be auditable.




18.​Configuration Management
Configuration SHALL never be hardcoded.


All configurable values SHALL originate from:


      •​Environment Variables
      •​Configuration Services
      •​Secure Secret Stores

Environment-specific logic SHALL remain outside business logic.




19.​Error Handling Philosophy
Every error SHALL be:


      •​intentional
      •​descriptive
      •​logged
      •​traceable
      •​recoverable (where appropriate)

Generic exceptions are prohibited.


Business exceptions SHALL use explicit domain-specific error classes.
Every API response SHALL return consistent error structures.




20.​Logging Philosophy
Logging SHALL be structured.


Every log SHALL include:


     •​Timestamp
     •​Request ID
     •​User ID (when available)
     •​Organization ID
     •​Module
     •​Action
     •​Severity
     •​Correlation ID

Sensitive patient information SHALL NEVER be written to logs.




21.​Background Processing
Long-running operations SHALL execute asynchronously.


Examples include:


     •​AI processing
     •​Email
     •​WhatsApp
     •​Report generation
     •​Document conversion
     •​Analytics
     •​Scheduled reminders
     •​Notification delivery

Background jobs SHALL be:


     •​idempotent
     •​retryable
     •​observable
     •​monitored
22.​External Integrations
Every third-party integration SHALL be isolated behind an abstraction layer.


Examples:


WhatsApp


SMS


Email


Payment Providers


Laboratory Systems


Radiology Systems


FHIR APIs


Cloud Storage


Claude SHALL NEVER couple business logic directly to an external provider.


Switching providers SHOULD require changing only the integration layer.




23.​Scalability Principles
All engineering decisions SHALL assume future horizontal scaling.


The architecture SHALL avoid unnecessary coupling.


The system SHALL support:


        •​Multi-tenancy
        •​Regional deployments
        •​Load balancing
        •​Independent module evolution

Premature optimization is discouraged.


Architectural dead ends are prohibited.
24.​Engineering Decision Records
Whenever a significant architectural decision is made, a Design Decision Record (DDR) SHALL be created. Every


DDR SHALL include:


      •​Decision
      •​Context
      •​Problem
      •​Alternatives Considered
      •​Chosen Solution
      •​Consequences
      •​Future Considerations

Architectural decisions SHALL be documented before implementation.




Part II Summary
The architecture of Wumi is designed to support decades of growth.


The engineering team SHALL prioritize consistency over novelty, modularity over fragmentation, and long-term
maintainability over short-term convenience.


Every implementation SHALL strengthen the architecture rather than bypass it.


The platform architecture exists to enable rapid development today while preserving the ability to scale into a
national healthcare operating system tomorrow.
Part III — Software Architecture

25.​Purpose
This section defines the internal software architecture of Wumi.


It specifies how software SHALL be structured, how modules SHALL interact, how responsibilities SHALL be
separated, and how business logic SHALL flow through the system.


The objective is to ensure that every engineer implements software using the same architectural model.


Consistency is mandatory.




26.​Architectural Principles
The Wumi codebase SHALL follow these principles.


Single Responsibility
Every class, service, component, and module SHALL have one clearly defined responsibility. Objects


that perform multiple unrelated responsibilities SHALL be refactored.




Separation of Concerns
Presentation


Business Logic


Data Access


Infrastructure


External Integrations


Configuration Testing
These concerns SHALL remain independent. Business


logic SHALL never depend on presentation.


Infrastructure SHALL never define business rules.




Domain Driven Development
Healthcare concepts SHALL drive architecture.


Examples of domains include:


Patients


Appointments


Admissions


Doctors


Nursing


Laboratory


Radiology


Billing


Inventory


Automation AI


Engineering SHALL organize code around healthcare concepts rather than technical convenience.



Explicit Boundaries
Every module SHALL own its own logic. Ownership


SHALL be obvious.
No module SHALL depend on undocumented behavior from another module.




27.​Layered Architecture
Every backend module SHALL contain the following logical layers.


Presentation Layer


Responsible for:


          •​HTTP
          •​Validation
          •​Authentication
          •​Serialization

Contains:


Controllers


Request DTOs


Response DTOs


Interceptors


Guards


Filters


No business logic SHALL exist here.



Application Layer


Responsible for:


Workflow orchestration.


Coordinates multiple domain services.


Responsible for use cases.


Examples:
Register Patient Schedule


Appointment Generate


Invoice Create Admission


Business workflows begin here.



Domain Layer


The Domain Layer represents healthcare itself.


It contains:


Entities


Value Objects


Domain Services


Business Rules


Policies Specifications


This layer SHALL remain completely independent. It


SHALL never import infrastructure.



Infrastructure Layer


Responsible for:


Database


Redis


Queues


Email
WhatsApp


SMS


File Storage


External APIs


FHIR


Payment Gateways


Cloud Services


Infrastructure SHALL support business logic. It


SHALL never define business logic.




28.​Dependency Direction
Dependencies SHALL always move inward.




The Domain Layer SHALL never know: PostgreSQL


Prisma


Redis
NestJS


AWS


Docker


External APIs


Framework-specific code SHALL remain outside the Domain Layer.




29.​Business Logic Rules
Business logic SHALL exist only inside:


Application Services


Domain Services


Policies Specifications


Business logic SHALL NOT exist inside:


Controllers


Repositories


React Components


Database Models


Validators Mappers


Configuration Files




30.​Repository Pattern
Repositories SHALL provide persistence only.
Repositories SHALL NOT contain:


Business Rules


Workflow Logic


Authorization


Validation


Automation


Repositories SHALL expose clean interfaces.


The underlying database SHALL remain an implementation detail.




31.​Services
There are only three approved service types.


Application Services
Coordinate workflows.


Example


Patient Registration


Appointment Scheduling


Hospital Admission


Discharge


Invoice Generation



Domain Services
Contain business rules.


Examples
Age Calculation


Bed Allocation Rules


Insurance Validation


Patient Matching


Clinical Policies




Infrastructure Services
Communicate with external systems.


Examples


WhatsApp


SMS


Email


Redis


Cloud Storage


AI Providers


Payment Gateways



No other service types SHALL be introduced.




32.​Domain Events
Modules SHALL communicate through events whenever synchronous communication is unnecessary. Examples


PatientRegistered


AppointmentCancelled
LabResultReady


InvoicePaid


MedicationDispensed


AdmissionCompleted


Events SHALL contain only facts. Events


SHALL NEVER contain behavior. Events


SHALL be immutable.


Events SHALL be versioned.


Events SHALL be logged.




33.​Command and Query Separation
Commands modify state.


Queries retrieve state.


Commands SHALL NOT return large datasets. Queries


SHALL NEVER modify data.


Every use case SHALL clearly indicate whether it is a Command or Query.




34.​Validation
Validation SHALL occur at multiple levels. Request


Validation

↓

Business Validation

↓
Persistence Validation


Each layer validates only what it owns.


Validation SHALL NOT be duplicated unnecessarily.




35.​Error Architecture
Errors SHALL be classified.


Approved categories: Validation


Error


Business Rule Error


Authentication Error


Authorization Error


Infrastructure Error


Integration Error


Concurrency Error


Unexpected Error


Every error SHALL have:


Unique Code


Human Message


Developer Message


Severity


Context


Recovery Strategy
36.​Transactions
Transactions SHALL be:


Explicit


Minimal


Atomic


Observable


Long-running transactions are prohibited. Distributed


transactions SHALL be avoided.




37.​Concurrency
Concurrent updates SHALL be expected.


Critical entities SHALL support optimistic concurrency control.


Lost updates SHALL be prevented.


Duplicate operations SHALL be idempotent.




38.​Background Execution
Business workflows SHALL never block users unnecessarily.


Heavy work SHALL execute asynchronously.


Examples:


AI


Reporting


Notifications


Large Imports
Exports


Analytics


Background work SHALL always provide status tracking.




39.​Configuration
Business logic SHALL never depend directly on environment variables.


Configuration SHALL enter the application through dedicated configuration services.




40.​Time
Time SHALL always be stored in UTC.


User interfaces SHALL convert to local time. Business


logic SHALL never assume server timezone.




41.​Feature Flags
Large features SHALL support feature flags.


Feature flags SHALL be:


Documented


Auditable


Removable


Temporary


Feature flags SHALL NOT become permanent architecture.
42.​Design Decision Records
Whenever Claude introduces an architectural decision that affects multiple modules, it SHALL create a Design
Decision Record (DDR).


Every DDR SHALL include:


Purpose


Problem


Alternatives


Decision


Trade-offs


Migration Strategy Future


Considerations


Claude SHALL reference the DDR in the implementation.




43.​Architecture Review Checklist
Before completing any implementation, Claude SHALL verify:


✓​         Architecture follows this Constitution.


✓​         Responsibilities are correctly separated.


✓​         Business logic exists only in approved layers.


✓​         Dependencies flow inward.


✓​         No unnecessary coupling exists.


✓​         Events are correctly defined.


✓​         Services follow approved responsibilities.


✓​         Repositories contain persistence only.
✓​       Transactions are explicit.


✓​       Errors are classified.


✓​       Logging is present.


✓​       Architecture remains extensible.


If any item fails, the implementation SHALL be revised before completion.




End of Part III
Software architecture is the structural backbone of Wumi.


Every module, service, workflow, and implementation SHALL conform to these standards. Consistency


across the platform is considered more valuable than individual engineering preference.
Part IV — Repository Constitution

44.​Purpose
The repository structure defines how the Wumi codebase is physically organized.


Its purpose is to ensure that every engineer and every AI coding agent can immediately understand where every
file belongs.


A predictable repository is easier to navigate, easier to maintain, and significantly easier for AI coding agents to
extend.


The repository SHALL remain consistent regardless of team size.




45.​Repository Philosophy
The repository is not merely a place to store code.


It is a representation of the architecture.


The directory structure SHALL communicate:


      •​ownership
      •​responsibility
      •​dependency
      •​scope
      •​module boundaries

Directory organization SHALL reflect the business architecture rather than technical convenience.




46.​Monorepo Standard
Wumi SHALL use a single monorepo.


The monorepo SHALL contain every official application, package, infrastructure component, documentation artifact,
and shared library.


Independent repositories are prohibited unless explicitly approved.
47.​Top-Level Repository Structure
The only approved top-level directories are:




Claude SHALL NOT introduce additional top-level directories without approval.




48.​Directory Responsibilities
apps/
Contains deployable applications.


Examples:


      •​hospital-web
      •​patient-web
      •​admin-web
      •​backend-api
      •​worker
      •​mobile

Applications SHALL NOT contain reusable shared logic.



packages/
Contains reusable libraries.


Examples:


      •​ui
      •​auth
      •​types
      •​validation
      •​design-tokens
      •​sdk
      •​utilities

Packages SHALL remain framework-agnostic whenever practical.



services/
Reserved for future independently deployable services.


Examples:


      •​AI Gateway
      •​Notification Service
      •​FHIR Gateway
      •​Analytics Engine

Services SHALL remain empty until officially introduced.



docs/
Contains all engineering documentation.


Examples:


Engineering Constitution


Architecture


API Specifications Workflow


Specifications Decision


Records Database


Documentation Product


Constitution


No source code belongs here.
infra/
Contains infrastructure definitions. Examples:


Docker


Nginx


Terraform


Kubernetes


Deployment Scripts


Monitoring


Infrastructure SHALL remain isolated from application code.



scripts/
Contains development scripts. Examples:


Database Seeders


Migration Helpers


Build Scripts Code


Generation


Maintenance Tasks


Scripts SHALL never contain business logic.



configs/
Contains shared configuration.
Examples:


ESLint


Prettier


TypeScript


Tailwind


Jest


Vitest


Build Configurations


Configurations SHALL remain centralized.



tools/
Contains engineering tooling.


Examples:


CLI


Generators Developer


Utilities Automation


Helpers


Internal Engineering Tools




49.​Application Structure
Every application SHALL follow the same layout.


Example:
The internal structure SHALL remain consistent across every application.




50.​Module Structure
Every module SHALL follow the same structure.
No module SHALL invent its own organization.




51.​Documentation
Every module SHALL include:


README.md


The README SHALL document:


Purpose


Responsibilities


Owned Entities


Public Interfaces


Dependencies


Published Events


Consumed Events


Permissions Future


Work


Claude SHALL update the README whenever responsibilities change.




52.​Naming Standards
Directories:
lowercase-kebab-case


Files:


lowercase-kebab-case


React Components:


PascalCase


Interfaces:


PascalCase


Types:


PascalCase


Enums:


PascalCase


Constants:


UPPER_SNAKE_CASE


Variables:


camelCase


Functions:


camelCase


Classes:


PascalCase


No abbreviations unless officially approved.




53.​Import Rules
Imports SHALL always flow inward.
Approved order:


     1.​External Libraries
     2.​Internal Packages
     3.​Shared Modules
     4.​Local Modules
     5.​Relative Imports Circular

imports are prohibited.


Deep relative imports SHALL be avoided.


Barrel exports SHALL be preferred.




54.​Shared Code Rules
Shared code SHALL only exist when genuinely reusable.


Shared packages SHALL NEVER contain module-specific business logic.


Business rules SHALL remain inside their owning module.




55.​Utilities
Utilities SHALL contain only pure helper functions.


Utilities SHALL NEVER contain:


Business Logic


Database Access


API Calls


State Management


Domain Rules


Utility functions SHALL remain deterministic.
56.​Assets
Assets SHALL remain inside application boundaries.


Approved asset categories:


Images


Icons


Fonts


Illustrations


Animations


Documents


No assets SHALL be duplicated unnecessarily.




57.​Generated Code
Generated code SHALL remain isolated.


Example:


generated/


Generated code SHALL NEVER be manually edited.


Every generated directory SHALL contain a notice indicating its origin.




58.​Tests
Every module SHALL own its tests.


Approved test locations:


tests/


tests/
Integration tests SHALL remain separate from unit tests.


Test fixtures SHALL remain isolated.




59.​Examples
Examples SHALL NEVER exist inside production code.


Educational examples SHALL remain inside:


docs/examples/




60.​Experimental Code
Experimental implementations SHALL remain inside:


experimental/


Experimental code SHALL NEVER be deployed to production.


Every experimental feature SHALL have an owner.




61.​Deprecation
Deprecated modules SHALL be clearly marked.


Deprecated code SHALL include:


Reason


Replacement


Removal Target


Owner


Deprecated code SHALL not accumulate indefinitely.
62.​Engineering Assets
Design tokens


Icons


Templates


Generators


Prompt templates


Automation templates


shall each have dedicated directories.


Engineering assets SHALL NOT be mixed with production code.




63.​Repository Hygiene
Claude SHALL:


Remove dead code.


Remove unused imports.


Remove obsolete files.


Remove abandoned experiments.


Avoid duplicate implementations.


Avoid duplicate packages.


Avoid duplicate components.


Avoid duplicate utilities.


The repository SHALL remain clean.
64.​Repository Ownership
Every directory SHALL have an owner.


Every module SHALL have an owner.


Every package SHALL have an owner.


Ownership SHALL be documented.


No directory shall be "shared by everyone."




65.​Repository Review Checklist
Before completing any implementation, Claude SHALL verify:


✓​      New files are placed in the correct directory.


✓​      Naming follows standards.


✓​      Imports follow dependency rules.


✓​      Shared logic has not been duplicated.


✓​      Tests are correctly located.


✓​      Documentation has been updated.


✓​      Module README has been updated.


✓​      Dead code has been removed.


✓​      Generated code has not been modified manually.


✓​      Repository organization remains consistent.


If any item fails, the implementation SHALL be revised before completion.
End of Part IV
The repository structure is a reflection of the engineering architecture.


A well-organized repository reduces cognitive load, accelerates onboarding, improves AI-assisted development,
and ensures that Wumi remains maintainable as it grows into a national healthcare operating system.
Part V — Database Constitution

66.​Purpose
The Database Constitution defines how healthcare data SHALL be modeled, stored, versioned, protected, audited,
queried, and maintained throughout the lifetime of the Wumi platform.


Healthcare data is permanent.


Every schema decision affects future interoperability, automation, analytics, AI, and patient safety. The


database SHALL prioritize:


      •​Integrity
      •​Consistency
      •​Auditability
      •​Traceability
      •​Performance
      •​Extensibility

Database convenience SHALL NEVER override data correctness.




67.​Database Philosophy
The database is the single source of truth for Wumi.


Every business entity SHALL have exactly one authoritative representation. The


schema SHALL model healthcare concepts—not user interfaces.


Database design SHALL reflect the business domain rather than application screens. No


schema SHALL exist solely to satisfy frontend implementation.
68.​Official Database Technology
Approved database:


       •​PostgreSQL

ORM:


       •​Prisma

Migration Tool:


       •​Prisma Migrate

Claude SHALL NOT introduce additional relational databases without approval.




69.​Entity Philosophy
Every table SHALL represent a real business concept. Examples


include:


       •​Patient
       •​Encounter
       •​Appointment
       •​Admission
       •​Visit
       •​Observation
       •​Lab Order
       •​Lab Result
       •​Prescription
       •​Medication
       •​Invoice
       •​Payment
       •​Ward
       •​Bed
       •​Staff Member
       •​Department
       •​Organization

Tables SHALL NOT represent UI concepts.


Temporary workflow state SHALL NOT become permanent entities unless justified.
70.​Primary Keys
Every entity SHALL use a UUID as its primary identifier.




Sequential integer IDs are prohibited for business entities.


Public identifiers MAY differ from internal UUIDs where required (e.g., human-friendly MRNs or invoice numbers).




71.​Standard Columns
Every persistent entity SHALL include the following audit fields unless explicitly exempted:




Where applicable, also include:




These fields SHALL be managed consistently across the platform.




72.​Multi-Tenancy
Wumi SHALL support multi-tenant operation.


Every tenant's data SHALL remain logically isolated.
Every tenant-aware entity SHALL include:




No query SHALL expose data across organizations unless explicitly authorized.


Multi-tenancy SHALL be enforced at the application and database layers.




73.​Referential Integrity
Relationships SHALL be enforced through foreign key constraints. Orphaned


records are prohibited.


Cascade operations SHALL be used sparingly.


Clinical history SHALL NEVER be unintentionally deleted due to cascading deletes.




74.​Soft Deletes
Clinical records SHALL NOT be physically deleted.


Approved deletion strategy:


      •​Soft Delete
      •​Archive
      •​Restore

Permanent deletion SHALL require explicit administrative procedures and, where appropriate, regulatory
compliance.




75.​Immutable Records
Certain records SHALL be immutable after creation.


Examples include:


      •​Audit Logs
      •​AI Execution Logs
      •​Clinical Signatures
      •​Medication Administration History
      •​System Events

Corrections SHALL create new records or revisions rather than overwrite history.




76.​Versioning
Entities that change over time SHOULD support optimistic versioning. Every


update SHALL increment the entity version.


Historical revisions SHOULD remain recoverable where clinically or legally required.




77.​Audit Trails
Every significant data modification SHALL generate an audit record. Audit


records SHALL include:


      •​Entity
      •​Entity ID
      •​Action
      •​Previous Value (where appropriate)
      •​New Value (where appropriate)
      •​User
      •​Organization
      •​Timestamp
      •​Source
      •​Correlation ID

Audit records SHALL be append-only.




78.​Data Ownership
Every entity SHALL have a clearly defined owning module.


Only the owning module MAY perform direct writes.
Other modules SHALL interact through:


      •​APIs
      •​Application Services
      •​Domain Events

Cross-module database writes are prohibited.




79.​Naming Standards
Tables:


snake_case (plural)


Examples:




Columns:


snake_case


Foreign Keys:




Indexes:




Constraints:
Consistency is mandatory.




80.​Indexing Standards
Indexes SHALL exist for:


     •​Primary Keys
     •​Foreign Keys
     •​Frequently Queried Fields
     •​Search Fields
     •​Date Ranges
     •​Unique Constraints

Unused indexes SHALL be removed.


Indexes SHALL be documented when non-obvious.




81.​Unique Constraints
The database SHALL enforce uniqueness wherever business rules require it.


Examples include:


     •​Medical Record Number (within an organization)
     •​Organization Slug
     •​User Email (where applicable)
     •​Role Names (within scope)

Business uniqueness SHALL NOT rely solely on application logic.




82.​Transactions
Transactions SHALL be:


     •​Explicit
     •​Atomic
     •​Short-lived
     •​Observable

Long-running transactions are prohibited.
Nested transactions SHALL be minimized.




83.​Concurrency Control
Concurrent updates SHALL be expected.


Critical entities SHALL implement optimistic locking using the​            field.


Idempotency SHALL be enforced for operations that may be retried.




84.​Data Validation
Validation SHALL occur in layers:


     1.​API validation
     2.​Business rule validation
     3.​Database constraints

The database SHALL enforce structural integrity. The


application SHALL enforce business correctness.




85.​Time Standards
All timestamps SHALL be stored in UTC.


Datetime columns SHALL use timezone-aware types.


The database SHALL never store local time.


Timezone conversion SHALL occur only at presentation.




86.​Sensitive Data
Protected Health Information (PHI) SHALL be handled according to security standards. Sensitive


fields SHOULD be encrypted at rest where appropriate.
Access SHALL be controlled through RBAC.


No sensitive data SHALL appear in logs, debugging output, or error messages.




87.​Search
Search SHALL be optimized for healthcare workflows.


Searchable entities SHOULD support:


     •​Exact Match
     •​Partial Match
     •​Prefix Search
     •​Fuzzy Search (where appropriate)

Patient search SHALL prioritize speed and accuracy.




88.​Migrations
Every schema change SHALL be implemented through version-controlled migrations.


Migrations SHALL be:


     •​Reproducible
     •​Reviewed
     •​Tested
     •​Reversible where practical

Manual production schema changes are prohibited.




89.​Seed Data
Seed data SHALL be deterministic.


Approved seed categories include:


     •​Roles
     •​Permissions
     •​Departments
     •​Countries
     •​Languages
      •​Units
      •​Configuration

Business data SHALL NOT be seeded into production.




90.​Performance Standards
Database performance SHALL be monitored continuously.


Engineering SHALL avoid:


      •​N+1 queries
      •​Unbounded result sets
      •​Missing indexes
      •​Excessive joins
      •​Full table scans on large datasets

Performance regressions SHALL be treated as engineering defects.




91.​Backup & Recovery
The database SHALL support:


      •​Automated Backups
      •​Point-in-Time Recovery
      •​Disaster Recovery Procedures
      •​Backup Verification
      •​Recovery Testing

Backups SHALL be encrypted and regularly validated.




92.​Data Retention
Retention policies SHALL comply with applicable healthcare regulations.


Historical clinical information SHALL remain accessible unless legally required otherwise. Archived


data SHALL remain recoverable.
93.​Database Review Checklist
Before any schema change is approved, Claude SHALL verify:


✓​       Entity models a real business concept.


✓​       Ownership is clearly defined.


✓​       Relationships are normalized appropriately.


✓​       Foreign keys are enforced.


✓​       Audit fields are present.


✓​       Multi-tenancy is respected.


✓​       Indexes are appropriate.


✓​       Constraints enforce business rules.


✓​       Migrations are version-controlled.


✓​       No PHI is exposed unnecessarily.


✓​       Performance implications have been considered.


✓​       Existing data integrity is preserved.


If any item fails, the schema SHALL be revised before implementation.




End of Part V
The Wumi database is not merely a persistence layer.


It is the canonical representation of healthcare operations.


Every engineering decision SHALL preserve the integrity, history, security, and reliability of patient and
organizational data.


The database is expected to evolve over decades; therefore, every schema change SHALL be approached with
the assumption that it will have long-term consequences for interoperability, analytics, automation, and patient
safety.
Part VI — API Constitution

94.​Purpose
The API Constitution defines the standards governing every interface exposed by the Wumi platform. An API


is a contract.


Every endpoint SHALL be designed to remain predictable, secure, consistent, versionable, and extensible. APIs


SHALL be designed for long-term stability rather than short-term implementation convenience.


Breaking changes SHALL be avoided whenever possible.




95.​API Philosophy
The API is the public representation of the healthcare domain.


It SHALL expose business capabilities rather than database implementation. Clients


SHALL never need knowledge of internal architecture.


The API SHALL remain:


      •​Predictable
      •​Consistent
      •​Explicit
      •​Secure
      •​Versioned
      •​Self-documenting




96.​Official API Style
The official API style for Wumi SHALL be:


      •​REST
      •​JSON
      •​HTTPS
      •​Stateless

GraphQL SHALL NOT be introduced during the MVP unless explicitly approved.


Internal communication MAY evolve in the future, but all external interfaces SHALL follow this Constitution.




97.​Resource-Oriented Design
Endpoints SHALL represent business resources.


Examples:




Endpoints SHALL NOT represent UI actions.


Example (Prohibited):




98.​HTTP Methods
The following methods are approved.


GET


Retrieve resources.


Must never modify state.
POST


Create resources.


May trigger workflows.



PATCH


Modify existing resources.


Partial updates only.



DELETE


Soft delete where supported.


Physical deletion SHALL require special administrative procedures.



PUT SHALL generally be avoided.


PATCH is preferred for updates.




99.​URI Standards
URIs SHALL:


       •​Use lowercase
       •​Use kebab-case
       •​Use nouns
       •​Remain stable

Examples:
Version numbers SHALL NOT appear inside individual resource names.




100.​             API Versioning
Every public API SHALL be versioned.


Example:




Breaking changes SHALL require a new version.


Minor improvements SHALL remain backward compatible.


Deprecated versions SHALL include:


     •​Deprecation notice
     •​Sunset timeline
     •​Migration guide




101.​             Request Standards
Every request SHALL include:


     •​Authentication Token (where required)
     •​Organization Context
     •​Correlation ID
     •​Content Type

Optional metadata MAY include:


     •​Locale
     •​Timezone
     •​Device Information
     •​Client Version
102.​              Response Envelope
Every API response SHALL follow a consistent envelope.


Successful response:




Error response:




Every endpoint SHALL use this structure.




103.​              Error Standards
Errors SHALL be:


     •​Machine-readable
     •​Human-readable
     •​Predictable
     •​Documented

Every error SHALL include:


     •​Code
     •​Message
      •​Category
      •​Correlation ID

Sensitive implementation details SHALL NEVER be exposed.




104.​              Validation
Input validation SHALL occur before business logic executes.


Validation failures SHALL return:


      •​HTTP 400 (Bad Request) for malformed requests
      •​HTTP 422 (Unprocessable Entity) for valid structure but business validation failures

Validation SHALL be explicit and deterministic.




105.​              Authentication
Protected endpoints SHALL require authentication.


Supported mechanisms:


      •​JWT Access Token
      •​Refresh Token Tokens

SHALL be short-lived.


Sensitive endpoints MAY require re-authentication.




106.​              Authorization
Authentication identifies the user.


Authorization determines what the user may do.


Every protected endpoint SHALL enforce Role-Based Access Control (RBAC).


Permissions SHALL be evaluated before business logic executes.


Authorization SHALL be deny-by-default.
107.​               Pagination
Collection endpoints SHALL support pagination.


Default pagination:




Response metadata SHALL include:


      •​Current Page
      •​Page Size
      •​Total Records
      •​Total Pages

Unbounded collection responses are prohibited.




108.​               Filtering
Collection endpoints SHOULD support filtering.


Examples:


      •​Date Range
      •​Status
      •​Department
      •​Doctor
      •​Patient
      •​Admission Status

Filters SHALL be composable.




109.​               Sorting
Collection endpoints SHOULD support sorting.


Sorting SHALL explicitly define:


      •​Field
      •​Direction
Example:




110.​             Search
Search endpoints SHALL be optimized for healthcare workflows. Examples:


Patient Name


MRN


Phone Number


National ID


Doctor Name


Invoice Number


Search SHALL remain performant under large datasets.




111.​             Idempotency
Operations that may be retried SHALL support idempotency.


Examples:


Payments


Admissions


Patient Registration


External Integrations


Duplicate execution SHALL never produce duplicate records.
112.​              File Uploads
File uploads SHALL:


      •​Validate type
      •​Validate size
      •​Scan for malware (future)
      •​Generate immutable identifiers
      •​Record uploader
      •​Record timestamp

Files SHALL never overwrite existing clinical documents.




113.​              Auditability
Every API mutation SHALL generate an audit event.


Audit events SHALL include:


      •​User
      •​Organization
      •​Endpoint
      •​Entity
      •​Action
      •​Timestamp
      •​Correlation ID




114.​              Performance Standards
Target API latency:


      •​P50: <100 ms
      •​P95: <500 ms
      •​P99: <1000 ms

Heavy processing SHALL execute asynchronously.
115.​               Documentation
Every endpoint SHALL be documented. Documentation


SHALL include:


     •​Purpose
     •​Authentication
     •​Permissions
     •​Request Schema
     •​Response Schema
     •​Error Codes
     •​Example Requests
     •​Example Responses

OpenAPI documentation SHALL remain synchronized with implementation.




116.​               API Lifecycle
Every endpoint SHALL have a defined lifecycle. States:


     •​Proposed
     •​Experimental
     •​Stable
     •​Deprecated
     •​Removed

Lifecycle changes SHALL be documented.




117.​               API Testing
Every endpoint SHALL include:


     •​Unit Tests
     •​Integration Tests
     •​Authorization Tests
     •​Validation Tests
     •​Error Handling Tests
     •​Performance Tests (where appropriate)

Endpoints without automated tests SHALL NOT be considered complete.
118.​             API Review Checklist
Before implementing or modifying any endpoint, Claude SHALL verify:


✓​       Resource represents a business concept.


✓​       URI follows naming standards.


✓​       Correct HTTP method is used.


✓​       Authentication is enforced where required.


✓​       Authorization is validated.


✓​       Input validation is complete.


✓​       Response envelope is consistent.


✓​       Error codes are documented.


✓​       Pagination is supported where applicable.


✓​       Filtering and sorting are considered.


✓​       Audit logging is implemented.


✓​       OpenAPI documentation is updated.


✓​       Tests are complete.


✓​       Endpoint is backward compatible.


If any item fails, the API SHALL be revised before implementation.




End of Part VI
The Wumi API is a long-term contract between the platform and every client application. Every


endpoint SHALL prioritize clarity, consistency, security, and backward compatibility.
The API exists to expose healthcare capabilities—not internal implementation details—and SHALL evolve in a
predictable manner that allows the platform to grow without disrupting users or integrations.
Part VII — Frontend & User Experience
Constitution

119.​                Purpose
The Frontend Constitution defines the standards governing every visual interface, interaction, component, workflow,
and user experience within the Wumi Healthcare Operating System.


The frontend is not merely a user interface.


It is the primary workspace through which healthcare professionals deliver care, coordinate operations, and make
decisions.


Every screen SHALL reduce cognitive load, minimize administrative effort, and enable users to complete their
work accurately and efficiently.




120.​                Frontend Philosophy
The Wumi interface SHALL be designed according to the following principles:


      •​Fast
      •​Predictable
      •​Calm
      •​Professional
      •​Consistent
      •​Accessible
      •​Information-rich without becoming overwhelming

The interface SHALL never feel like enterprise software from the early 2000s. It


SHALL never resemble a consumer social application.


It SHALL behave like a modern operating system.




121.​                User-Centered Design
Every interface SHALL be designed for its primary user.
Examples:


Receptionists optimize for speed. Doctors


optimize for clinical context. Nurses


optimize for workflow continuity.


Hospital administrators optimize for operational awareness.


CEOs optimize for organizational insight.


Patients optimize for clarity and trust.


Interfaces SHALL NOT attempt to satisfy every user simultaneously.




122.​               Design System
All applications SHALL use one shared design system. The


design system SHALL define:


      •​Typography
      •​Colors
      •​Spacing
      •​Border Radius
      •​Shadows
      •​Icons
      •​Elevation
      •​Motion
      •​Components
      •​States
      •​Accessibility

No application SHALL create its own visual language.




123.​               Component Library
The official component library SHALL be based on:


      •​shadcn/ui
      •​Radix UI
      •​Tailwind CSS

Every reusable interface element SHALL originate from the shared UI package.


Duplicate components are prohibited.




124.​              Component Rules
Components SHALL be:


Reusable


Composable


Accessible


Stateless whenever possible


Well documented Predictable


Components SHALL have one clearly defined responsibility. Business


logic SHALL NOT exist inside reusable UI components.




125.​              Layout Principles
Every screen SHALL follow consistent layout rules.


Standard layout:


Header

↓

Toolbar

↓

Primary Workspace
↓

Context Panel (optional)

↓

Status Area (optional)


Navigation SHALL remain consistent across all applications.




126.​              Navigation
Navigation SHALL prioritize healthcare workflows.


Users SHALL never become lost.


Navigation SHALL support:


        •​Global Search
        •​Breadcrumbs
        •​Context Preservation
        •​Keyboard Navigation
        •​Quick Switching

Every page SHALL clearly indicate where the user is.




127.​              Screen Philosophy
Every screen SHALL answer three questions immediately: Where


am I?


What can I do?


What requires my attention?


No screen SHALL require exploration before becoming understandable.
128.​             Cognitive Load
Interfaces SHALL minimize mental effort. Approved


techniques include:


      •​Progressive Disclosure
      •​Logical Grouping
      •​Clear Visual Hierarchy
      •​Consistent Terminology
      •​Reduced Visual Noise

The interface SHALL never overwhelm the user.




129.​             Data Density
Healthcare professionals often require large amounts of information. Interfaces


SHALL maximize useful information while preserving readability. Whitespace SHALL


be intentional.


Large empty areas are discouraged on desktop applications.


Information SHALL be prioritized rather than hidden.




130.​             Forms
Forms SHALL minimize typing.


Preferred input order: Selection

↓

Search

↓

Autocomplete
↓

Voice (future)

↓

Typing


Users SHALL never enter information already known by the system. Every


field SHALL have a purpose.




131.​               Tables
Tables SHALL support:


Sorting


Filtering


Column Selection


Pagination


Bulk Actions Keyboard


Navigation Export


Responsive Behavior


Large datasets SHALL remain performant.




132.​               Search
Search SHALL exist globally.


Search SHALL become the primary navigation method.


Healthcare search SHALL support:
Patient Name


MRN


Phone Number


National ID


Doctor


Invoice Admission


Laboratory Order


Medication


Search SHALL tolerate spelling mistakes.


Search SHALL return results rapidly.




133.​               Keyboard First
Every frequently performed workflow SHALL support keyboard shortcuts. Examples:


Patient Search


Save


Cancel


Navigation


Quick Actions


Power users SHALL rarely require the mouse.
134.​              Feedback
Every user action SHALL produce feedback.


Feedback types:


Success


Warning


Error


Loading


Progress


Background Processing


The system SHALL never leave users wondering whether an action succeeded.




135.​              Loading States
Loading SHALL never produce blank screens.


Approved loading patterns:


Skeletons


Progress Indicators


Optimistic Updates (where appropriate)


Loading SHALL communicate progress.




136.​              Error States
Errors SHALL be:


Actionable


Readable
Recoverable


Errors SHALL explain:


What happened


Why it happened (when appropriate)


How the user can proceed


Technical implementation details SHALL never appear to end users.




137.​              Empty States
Empty screens SHALL educate users.


Empty states SHALL explain:


Why no data exists


What actions are available How


to populate the screen Blank


pages are prohibited.




138.​              Accessibility
The interface SHALL conform to WCAG 2.2 AA standards wherever practical.


Requirements include:


Keyboard Navigation


Screen Reader Support


Color Contrast


Focus Indicators


Semantic HTML
Accessible Labels


Accessibility is a functional requirement, not an enhancement.




139.​               Responsive Design
Primary optimization target:


Desktop Secondary


targets:


Tablet Mobile


Hospital workstations SHALL remain the primary design reference.


Responsive behavior SHALL preserve functionality.




140.​               Dark Mode
Every interface SHALL support:


Light Mode


Dark Mode


Theme switching SHALL not affect functionality.




141.​               Icons
The official icon library SHALL be Lucide. Icons


SHALL reinforce meaning.


Icons SHALL never replace text where ambiguity exists.
142.​             Color Philosophy
Color SHALL communicate meaning.


Approved semantic categories:


Primary


Success


Warning


Danger


Information


Neutral


Decorative color usage SHALL be minimal.




143.​             Typography
Typography SHALL prioritize readability.


No more than a limited set of text styles SHALL exist. Typography


SHALL remain consistent across every application.




144.​             Motion
Motion SHALL communicate state.


Animations SHALL:


Improve understanding Reduce


perceived latency Provide


continuity


Motion SHALL never become distracting.
145.​               Frontend Performance
Target metrics:


Initial Dashboard


<2 seconds


Patient Search


<300 ms


Patient Profile


<500 ms


Table Interaction


<100 ms


Autocomplete


<100 ms


Performance SHALL be considered a feature.




146.​               Internationalization
The frontend SHALL support future internationalization.


No user-facing text SHALL be hardcoded inside components.


Localization SHALL be centralized.




147.​               Design Tokens
Colors


Typography
Spacing


Border Radius


Elevation


Animations


Sizing


Shadows


All SHALL originate from centralized design tokens.


Magic values are prohibited.




148.​                 Frontend Testing
Every major interface SHALL include:


Component Tests


Accessibility Tests


Integration Tests Critical


End-to-End Tests


Visual regression testing SHOULD be introduced as the platform matures.




149.​                 Frontend Review Checklist
Before completing any frontend implementation, Claude SHALL verify:


✓​          Uses approved design system.


✓​          Uses shared components.


✓​          Responsive behavior works.


✓​          Accessibility requirements are met.
✓​       Keyboard navigation works.


✓​       Loading states are implemented.


✓​       Empty states are implemented.


✓​       Error states are implemented.


✓​       Forms minimize typing.


✓​       No duplicate UI components created.


✓​       Performance targets considered.


✓​       Design tokens used.


✓​       Dark mode supported.


✓​       Documentation updated.


If any item fails, the implementation SHALL be revised before completion.




150.​             End of Part VII
The frontend is the face of Wumi.


Every screen SHALL reduce administrative burden, increase operational efficiency, and help healthcare professionals
focus on delivering care rather than managing software.


The interface SHALL feel cohesive, calm, and trustworthy, allowing hospitals to adopt Wumi as the operating
system they rely on every day.
Part VIII — Security, Privacy & Compliance
Constitution

151.​              Purpose
The Security Constitution defines the principles, standards, controls, and engineering requirements that protect
Wumi, its users, healthcare organizations, and patient information.


Security is a foundational engineering requirement. It


SHALL NOT be treated as an optional feature.


Every line of code SHALL preserve the confidentiality, integrity, availability, and traceability of healthcare
information.


Security SHALL be considered during architecture, implementation, testing, deployment, and maintenance.




152.​              Security Philosophy
Healthcare data is among the most sensitive information that exists. Every


engineer SHALL assume:


      •​Every system will eventually be attacked.
      •​Every endpoint will eventually be probed.
      •​Every permission will eventually be tested.
      •​Every user account may eventually become compromised.

The platform SHALL therefore be designed according to the principle of Zero Trust.

Trust SHALL be earned through verification.


Trust SHALL never be assumed.
153.​               Security Principles
Every implementation SHALL follow these principles.


     •​Least Privilege
     •​Zero Trust
     •​Defense in Depth
     •​Secure by Default
     •​Privacy by Design
     •​Explicit Authorization
     •​Complete Auditability
     •​Fail Securely
     •​Continuous Verification

These principles SHALL override implementation convenience.




154.​               Identity
Every person interacting with Wumi SHALL possess a unique digital identity.


Examples include:


     •​Doctors
     •​Nurses
     •​Receptionists
     •​Administrators
     •​Hospital Executives
     •​Patients
     •​Pharmacists
     •​Laboratory Staff
     •​Radiologists
     •​System Administrators

Anonymous access SHALL be explicitly limited.




155.​               Authentication
Approved authentication mechanisms include:


     •​Username and Password
     •​JWT Access Tokens
     •​Refresh Tokens
      •​Multi-Factor Authentication (future)
      •​Single Sign-On (future)

Passwords SHALL NEVER be stored in plaintext.


Industry-standard password hashing algorithms SHALL be used.


Authentication SHALL be centralized.




156.​               Authorization
Authentication determines who the user is.

Authorization determines what the user may do.

Every protected operation SHALL perform authorization.


Authorization SHALL occur before business logic executes.


Authorization SHALL default to DENY.


Explicit permission SHALL always be required.




157.​               Role-Based Access Control (RBAC)
Permissions SHALL be granted through roles.


Roles SHALL represent organizational responsibilities rather than technical implementation.


Examples include:


      •​Hospital CEO
      •​Hospital Administrator
      •​Receptionist
      •​Doctor
      •​Nurse
      •​Pharmacist
      •​Cashier
      •​Laboratory Technician
      •​Radiologist
      •​Billing Officer Permissions

SHALL be granular.
Permissions SHALL be auditable.




158.​               Organization Isolation
Every organization SHALL remain logically isolated.


No organization SHALL access another organization's information unless explicitly authorized.


Multi-tenancy SHALL be enforced throughout:


      •​APIs
      •​Database
      •​Cache
      •​Background Jobs
      •​Search
      •​Analytics

Tenant isolation failures SHALL be considered critical security incidents.




159.​               Protected Health Information (PHI)
Protected Health Information SHALL receive the highest level of protection.


Examples include:


      •​Patient Identity
      •​Medical Record Number
      •​National Identity Number
      •​Clinical Notes
      •​Diagnoses
      •​Medications
      •​Laboratory Results
      •​Radiology Reports
      •​Allergies
      •​Insurance Information

PHI SHALL only be accessible to authorized users with a legitimate business purpose.




160.​               Encryption
Sensitive information SHALL be encrypted.
Requirements:


      •​Encryption in transit using HTTPS/TLS.
      •​Encryption at rest where appropriate.
      •​Secure storage of encryption keys.
      •​Key rotation procedures.

Sensitive secrets SHALL never be committed to source control.




161.​                 Secrets Management
Secrets include:


      •​API Keys
      •​Database Credentials
      •​JWT Secrets
      •​Cloud Credentials
      •​AI Provider Keys
      •​Encryption Keys

Secrets SHALL originate from secure configuration systems.


Secrets SHALL NEVER appear in:


      •​Source Code
      •​Git History
      •​Logs
      •​Error Messages
      •​Documentation




162.​                 Session Management
Sessions SHALL:


      •​Expire automatically.
      •​Support secure logout.
      •​Support token refresh.
      •​Detect invalid sessions.
      •​Prevent session fixation.

Administrative users MAY require shorter session lifetimes.
163.​               Audit Logging
Every security-sensitive operation SHALL generate an immutable audit event.


Examples include:


      •​Login
      •​Logout
      •​Failed Authentication
      •​Password Reset
      •​Patient Record Access
      •​Prescription Modification
      •​Permission Changes
      •​User Creation
      •​Role Assignment
      •​Data Export

Audit logs SHALL NEVER be editable.




164.​               Data Access
Every access to sensitive information SHALL be attributable. The


system SHALL record:


      •​Who accessed the data.
      •​What data was accessed.
      •​When it was accessed.
      •​Why it was accessed (where applicable).
      •​From where it was accessed.

Patient information SHALL never be anonymously viewed.




165.​               Input Validation
Every external input SHALL be considered untrusted.


Validation SHALL occur before processing.


The platform SHALL protect against:


      •​SQL Injection
      •​Cross-Site Scripting
      •​Command Injection
      •​Path Traversal
      •​Unsafe File Uploads
      •​Deserialization Attacks

Input SHALL never be trusted.




166.​              Output Protection
Sensitive information SHALL be filtered before presentation.


Internal implementation details SHALL never be exposed.


Stack traces SHALL never be returned to end users.


Database errors SHALL remain internal.




167.​              File Security
Uploaded files SHALL:


      •​Validate MIME type.
      •​Validate extension.
      •​Validate file size.
      •​Receive unique identifiers.
      •​Be virus scanned (future).
      •​Be stored outside the public web root.
      •​Record uploader identity.

Clinical documents SHALL be immutable after finalization unless versioned.




168.​              API Security
Every protected endpoint SHALL enforce:


      •​Authentication
      •​Authorization
      •​Input Validation
      •​Rate Limiting
      •​Audit Logging
Sensitive endpoints MAY require elevated verification.




169.​              Rate Limiting
Public-facing endpoints SHALL support rate limiting.


Sensitive endpoints SHALL support stricter thresholds.


Repeated abuse SHALL trigger defensive controls.


Rate limiting SHALL protect availability without disrupting legitimate clinical workflows.




170.​              Logging Standards
Logs SHALL support operational investigation without exposing PHI. Logs


SHALL include:


      •​Timestamp
      •​Correlation ID
      •​User ID
      •​Organization ID
      •​Severity
      •​Module
      •​Event Type

Logs SHALL never contain confidential clinical information unless explicitly required for secure audit purposes.




171.​              Backup Security
Backups SHALL:


      •​Be encrypted.
      •​Be regularly verified.
      •​Be access-controlled.
      •​Support point-in-time recovery.
      •​Be geographically redundant where applicable.

Backup restoration SHALL be periodically tested.
172.​               Incident Response
Security incidents SHALL support:


      •​Detection
      •​Classification
      •​Containment
      •​Investigation
      •​Recovery
      •​Post-Incident Review

Critical incidents SHALL generate immediate alerts.




173.​               AI Security
AI systems SHALL never bypass security controls.


Every AI request SHALL:


      •​Respect permissions.
      •​Respect tenant isolation.
      •​Respect PHI controls.
      •​Be logged.
      •​Record model version.
      •​Record confidence.
      •​Record user approval when applicable.

AI SHALL never independently authorize access to protected information.




174.​               Compliance
The architecture SHALL be designed to support future compliance with healthcare regulations, including frameworks
such as:


      •​HIPAA
      •​GDPR
      •​Local healthcare privacy regulations
      •​National digital health regulations

Compliance SHALL influence architecture from the beginning rather than being retrofitted later.
175.​             Security Testing
Security testing SHALL include:


      •​Authentication Testing
      •​Authorization Testing
      •​Permission Escalation Testing
      •​Injection Testing
      •​Session Testing
      •​File Upload Testing
      •​API Security Testing
      •​Dependency Vulnerability Scanning

Security SHALL be continuously evaluated throughout development.




176.​             Security Review Checklist
Before any implementation is considered complete, Claude SHALL verify:


✓​       Authentication is enforced where required.


✓​       Authorization is verified before business logic.


✓​       Least privilege is maintained.


✓​       PHI is protected.


✓​       Sensitive data is not logged.


✓​       Audit logging is implemented.


✓​       Tenant isolation is preserved.


✓​       Secrets are externalized.


✓​       Input validation is complete.


✓​       Output does not expose implementation details.


✓​       Files are securely handled.


✓​       Rate limiting is considered.
✓​       Security tests have been updated.


✓​       Compliance implications have been reviewed.


If any requirement fails, the implementation SHALL be revised before completion.




End of Part VIII
Security is not a feature of Wumi.


Security is a property of every component, every workflow, every API, every database operation, every AI
interaction, and every user experience.


Every engineering decision SHALL preserve patient privacy, organizational trust, clinical integrity, and the
long-term security of the healthcare operating system.
Part IX — Intelligence & AI Constitution

177.​                Purpose
The Intelligence & AI Constitution defines how artificial intelligence is designed, integrated, governed, monitored,
and evolved throughout the Wumi Healthcare Operating System.


Artificial Intelligence is a core capability of Wumi.


It SHALL augment healthcare professionals.


It SHALL NOT replace clinical judgment.


Every AI capability SHALL increase efficiency, reduce administrative burden, improve information accessibility, or
enhance operational intelligence while preserving patient safety and human accountability.




178.​                Intelligence Philosophy
Artificial Intelligence exists to remove administrative friction.


Healthcare professionals should spend their time:


      •​Treating patients
      •​Making clinical decisions
      •​Communicating with patients
      •​Coordinating care

Artificial Intelligence should perform:


      •​Information retrieval
      •​Documentation
      •​Summarization
      •​Classification
      •​Organization
      •​Coordination
      •​Prediction
      •​Automation assistance

AI SHALL reduce work.


AI SHALL NOT create work.
179.​              Human Authority
Humans remain the final authority. AI


SHALL NEVER independently:


      •​Diagnose patients
      •​Prescribe medication
      •​Approve surgery
      •​Discharge patients
      •​Admit patients
      •​Sign legal documents
      •​Override clinical decisions
      •​Override financial approvals
      •​Modify medical history without review

AI recommends.


Humans decide.




180.​              AI Responsibilities
Artificial Intelligence MAY: Draft


clinical documentation Summarize


encounters Generate discharge


summaries Extract structured


information Suggest diagnosis


codes Suggest billing codes


Suggest medications (future) Identify


duplicate patient records Suggest


appointment scheduling
Prioritize queues


Generate reports


Answer operational questions


Assist navigation


Provide workflow recommendations


Monitor operational trends


Detect anomalies


Coordinate administrative workflows




181.​               AI Prohibitions
Artificial Intelligence SHALL NOT:


Invent patient information Invent


diagnoses


Invent medications Invent


laboratory results Invent


vital signs


Modify historical records


Bypass permissions


Access unauthorized information Hide


uncertainty


Present speculation as fact


Execute irreversible actions without approval
182.​             AI Architecture
The AI subsystem SHALL remain independent from business logic.


AI SHALL communicate with the platform through defined interfaces. The


architecture SHALL support multiple AI providers.


Business logic SHALL never depend directly on a specific AI vendor.


Provider replacement SHALL require minimal architectural changes.




183.​             AI Provider Abstraction
Every model provider SHALL be accessed through a unified abstraction layer.


Supported provider categories include:


General Language Models


Medical Language Models


Speech Recognition Speech


Synthesis


OCR


Image Analysis


Embedding Models


Classification Models


Future providers SHALL integrate through the same abstraction.




184.​             AI Context
AI SHALL receive only the minimum context required to perform its task. Context


SHALL be:
Relevant


Scoped


Permission-checked


Auditable


The system SHALL avoid unnecessary exposure of Protected Health Information.




185.​                Prompt Management
Prompts SHALL be treated as application code.


Every production prompt SHALL be:


Version controlled


Reviewed


Documented Tested


Prompts SHALL NOT be hardcoded throughout the codebase.


Prompt templates SHALL reside in dedicated prompt libraries.




186.​                Structured Outputs
AI SHALL return structured outputs whenever possible.


Preferred formats include:


JSON


Markdown


Typed Objects


Schema Validation
Free-form text SHALL be minimized when deterministic outputs are possible.




187.​               Confidence
Every AI result SHALL include confidence metadata where supported.


Confidence SHALL influence user experience.


High confidence MAY reduce review effort.


Low confidence SHALL require additional human attention.


Confidence SHALL never be hidden.




188.​               Explainability
Users SHALL understand why AI produced a recommendation whenever practical. AI


responses SHOULD identify:


Relevant evidence


Referenced information


Reasoning summary


Supporting records


Explainability SHALL improve user trust.




189.​               AI Audit Trail
Every AI interaction SHALL generate an immutable audit record.


Audit records SHALL include:


User


Organization
Prompt Version


Model


Provider Timestamp


Execution Duration


Input Reference


Output Reference


Confidence


Approval Status


Correlation ID


Audit logs SHALL support future investigation.




190.​              AI Memory
Artificial Intelligence SHALL NOT create persistent memory of users or patients unless explicitly designed and
approved.


Temporary conversational context MAY exist during an active session.


Persistent memory SHALL remain under platform control.




191.​              AI Permissions
AI SHALL inherit the permissions of the requesting user.


Artificial Intelligence SHALL NEVER access information beyond the user's authorization. Permission


evaluation SHALL occur before context is assembled.
192.​               AI Safety
Every AI feature SHALL include safety controls.


Examples include:


Permission validation


PHI protection Output


validation


Structured constraints


Human approval


Execution limits


Confidence thresholds


Fallback behavior


Unsafe outputs SHALL be rejected.




193.​               AI Failure Handling
If AI cannot confidently complete a task, it SHALL:


Explain uncertainty


Provide partial assistance where possible


Recommend next actions


Escalate to the user


Silent failure is prohibited.




194.​               AI Performance
AI interactions SHALL remain responsive.
Target performance:


Simple Assistance


<2 seconds


Documentation


<5 seconds


Summarization


<5 seconds


Report Generation


Background execution


Users SHALL receive progress feedback during longer operations.




195.​                AI Evaluation
Every production AI capability SHALL define measurable success metrics. Examples


include:


Accuracy Latency


Acceptance Rate


Correction Rate


Hallucination Rate


User Satisfaction


Task Completion Time


AI performance SHALL be continuously monitored.
196.​              AI Lifecycle
Every AI capability SHALL progress through defined stages.


Research

↓

Prototype

↓

Internal Testing

↓

Clinical Validation (where applicable)

↓

Limited Deployment

↓

General Availability

↓

Continuous Improvement


Experimental AI SHALL NOT be exposed broadly without approval.




197.​              AI Testing
Every AI feature SHALL include:


Prompt Tests


Schema Validation


Permission Tests
Failure Tests


Latency Tests


Regression Tests


Safety Tests


Deterministic behavior SHALL be preferred whenever practical.




198.​              Model Independence
The Wumi platform SHALL remain independent of any specific AI provider.


Claude


OpenAI


Gemini


Local Models


Future Medical Models


All SHALL integrate through common interfaces.


Replacing a provider SHALL NOT require changes to business logic.




199.​              Intelligence Review Checklist
Before implementing any AI capability, Claude SHALL verify:


✓​       AI assists rather than replaces humans.


✓​       Required permissions are enforced.


✓​       Context is minimized.


✓​       Prompts are version controlled.


✓​       Outputs are structured.
✓​       Confidence is available.


✓​       Audit logging is implemented.


✓​       Explainability is considered.


✓​       Failure handling is implemented.


✓​       Performance targets are met.


✓​       Safety mechanisms exist.


✓​       Human approval exists where required.


✓​       Tests are complete.


✓​       Provider abstraction is maintained.


If any requirement fails, the implementation SHALL be revised before completion.




200.​              End of Part IX
Artificial Intelligence is not a standalone feature within Wumi. It is


the Intelligence Layer of the Healthcare Operating System.


Every AI capability SHALL increase efficiency, improve decision support, reduce administrative burden, and
strengthen the coordination of healthcare while preserving patient safety, privacy, transparency, and human
accountability.


The measure of successful AI is not how intelligent it appears.


The measure of successful AI is how much unnecessary work disappears from healthcare professionals' daily
lives.
Part X — Automation & Workflow Constitution

201.​              Purpose
The Automation & Workflow Constitution defines how workflows are modeled, executed, monitored, and governed
throughout the Wumi Healthcare Operating System.


Automation exists to eliminate repetitive administrative work, improve operational consistency, reduce delays,
and ensure that healthcare professionals spend more time caring for patients and less time performing routine
administrative tasks.


Automation SHALL always serve healthcare professionals.


Healthcare professionals SHALL never become servants of automation.




202.​              Automation Philosophy
Every repetitive task SHALL be considered a candidate for automation.


Automation SHALL:


      •​Reduce manual work
      •​Reduce typing
      •​Reduce clicks
      •​Reduce delays
      •​Reduce human error
      •​Improve consistency
      •​Increase operational visibility

Automation SHALL NEVER reduce user control over critical healthcare decisions.




203.​              Human Control
Automation SHALL assist users.


Automation SHALL NOT replace accountability.


Critical clinical or financial decisions SHALL require appropriate human authorization unless explicitly
defined otherwise.
Users SHALL always understand:


      •​What happened
      •​Why it happened
      •​Who initiated it
      •​What will happen next

Automation SHALL remain transparent.




204.​             Workflow Model
Every workflow SHALL consist of clearly defined stages.




Every automation SHALL follow this lifecycle unless explicitly exempted.




205.​             Triggers
Approved trigger types include:


      •​User Actions
      •​Scheduled Time
      •​Database Events
     •​Status Changes
     •​External Webhooks
     •​System Events
     •​API Calls
     •​Queue Events

Triggers SHALL be explicit and documented.




206.​              Conditions
Automations SHALL execute only when predefined conditions are satisfied.


Conditions MAY include:


     •​User Role
     •​Department
     •​Organization
     •​Patient Status
     •​Appointment Status
     •​Time
     •​Clinical State
     •​Financial State
     •​Inventory State

Conditions SHALL be deterministic and testable.




207.​              Actions
Approved automation actions include:


     •​Create Records
     •​Update Records
     •​Assign Tasks
     •​Generate Documents
     •​Send Notifications
     •​Queue Background Jobs
     •​Request Approval
     •​Schedule Follow-up
     •​Trigger AI Services
     •​Publish Domain Events
     •​Generate Reports

Every action SHALL be auditable.
208.​               Workflow Ownership
Every workflow SHALL have:


      •​Business Owner
      •​Technical Owner
      •​Documentation
      •​Version
      •​Review History

No automation SHALL exist without ownership.




209.​               Rule Engine
Business rules SHALL remain separate from workflow execution.


Rules SHALL be:


      •​Explicit
      •​Versioned
      •​Testable
      •​Reusable
      •​Documented

Rules SHALL NOT be embedded throughout application code.




210.​               AI Integration
Artificial Intelligence MAY participate within automation workflows.


Examples include:


      •​Document summarization
      •​Coding suggestions
      •​Duplicate patient detection
      •​Appointment prioritization
      •​Intelligent routing
      •​Report generation

AI SHALL remain an optional decision-support layer. AI


SHALL NEVER bypass governance or permissions.
211.​               Human Approval
Certain workflows SHALL require explicit approval.


Examples include:


      •​High-value refunds
      •​Record merges
      •​Clinical document finalization
      •​Sensitive permission changes
      •​Data exports
      •​Medication-related actions (where applicable)

Approval SHALL be recorded in the audit trail.




212.​               Notifications
Automations MAY generate notifications.


Notification channels include:


      •​In-App
      •​Email
      •​SMS
      •​WhatsApp
      •​Push Notifications (future)

Notifications SHALL be relevant, actionable, and non-intrusive. Notification


fatigue SHALL be avoided.




213.​               Background Execution
Long-running workflows SHALL execute asynchronously.


Examples include:


      •​AI Processing
      •​Bulk Imports
      •​Report Generation
      •​Data Synchronization
      •​File Processing

Users SHALL receive execution status and progress updates.




214.​               Failure Handling
Automation failures SHALL never fail silently.


Every failure SHALL:


      •​Be logged
      •​Generate an event
      •​Support retries where appropriate
      •​Notify responsible users when required
      •​Preserve system consistency

Partial execution SHALL be recoverable whenever practical.




215.​               Idempotency
Automations SHALL be idempotent whenever repeated execution is possible.


Repeated events SHALL NOT create duplicate:


      •​Patients
      •​Appointments
      •​Invoices
      •​Notifications
      •​Tasks
      •​Payments

Duplicate execution SHALL be safely handled.




216.​               Scheduling
Scheduled workflows SHALL support:


      •​One-time execution
      •​Recurring execution
      •​Cron schedules
      •​Business calendars
      •​Timezone awareness

Scheduling SHALL use UTC internally with localized presentation.




217.​             Monitoring
Every automation SHALL expose operational metrics.


Metrics MAY include:


      •​Execution Count
      •​Success Rate
      •​Failure Rate
      •​Average Duration
      •​Queue Time
      •​Retry Count
      •​Human Approval Rate

Operational health SHALL be continuously observable.




218.​             Workflow Versioning
Workflows SHALL be version controlled.


Changes SHALL record:


      •​Version
      •​Author
      •​Timestamp
      •​Reason
      •​Migration Notes

Historical workflow definitions SHALL remain recoverable.




219.​             Auditability
Every automation SHALL generate immutable audit records.


Audit records SHALL include:


      •​Trigger
     •​Workflow
     •​Version
     •​User
     •​Organization
     •​AI Participation
     •​Approval Status
     •​Actions Performed
     •​Duration
     •​Outcome
     •​Correlation ID

Automation SHALL remain fully traceable.




220.​             Security
Automations SHALL inherit the permissions of the initiating user unless explicitly executed under a documented
system identity.


Automation SHALL NEVER bypass:


     •​Authentication
     •​Authorization
     •​Tenant Isolation
     •​PHI Protection
     •​Audit Logging

Security requirements SHALL remain identical for manual and automated execution.




221.​             Performance
Automations SHALL be optimized for responsiveness.


Target expectations:


     •​User-triggered workflows should acknowledge initiation in under 500 ms.
     •​Long-running processes SHALL execute asynchronously.
     •​Queue delays SHALL be monitored.
     •​Critical workflows SHALL receive execution priority.

Automation SHALL improve user experience rather than degrade it.
222.​                Workflow Documentation
Every production workflow SHALL include documentation describing:


      •​Purpose
      •​Business Owner
      •​Trigger
      •​Preconditions
      •​Workflow Steps
      •​AI Participation
      •​Human Approval Requirements
      •​Outputs
      •​Notifications
      •​Failure Handling
      •​Metrics
      •​Version History

Documentation SHALL evolve alongside implementation.




223.​                Automation Testing
Every workflow SHALL include automated testing.


Required test categories include:


      •​Trigger Tests
      •​Rule Tests
      •​Permission Tests
      •​AI Integration Tests (where applicable)
      •​Approval Tests
      •​Failure Recovery Tests
      •​Retry Tests
      •​Performance Tests
      •​Audit Tests

No production workflow SHALL exist without automated validation.




224.​                Automation Review Checklist
Before implementing or modifying any workflow, Claude SHALL verify:


✓​       Trigger is clearly defined.
✓​       Preconditions are documented.


✓​       Business rules are externalized.


✓​       Permissions are enforced.


✓​       AI participation is optional and governed.


✓​       Human approvals exist where required.


✓​       Actions are idempotent.


✓​       Failures are recoverable.


✓​       Notifications are appropriate.


✓​       Metrics are exposed.


✓​       Audit logging is complete.


✓​       Documentation is updated.


✓​       Automated tests are complete.


If any requirement fails, the workflow SHALL be revised before implementation.




225.​             End of Part X
Automation is the operational engine of Wumi.


Every workflow SHALL reduce friction, eliminate repetitive work, preserve human oversight, and improve
operational consistency across healthcare organizations.


The success of automation is measured not by the number of workflows executed, but by the amount of
unnecessary administrative effort removed from the daily lives of healthcare professionals while maintaining safety,
accountability, and trust.
Part XI — Testing & Quality Constitution
None
# Part XI — Testing & Quality Constitution


---


# 226. Purpose


The Testing & Quality Constitution defines the standards by which
every component of the Wumi Healthcare Operating System shall be
verified before it is considered complete.


Quality is not the responsibility of the testing phase.


Quality is the responsibility of every engineering decision.


Every feature SHALL be designed, implemented, tested, reviewed, and
monitored to ensure correctness, reliability, maintainability, and
patient safety.


Software SHALL NOT be considered complete merely because it
functions under ideal conditions.


---


# 227. Quality Philosophy


Every implementation SHALL


prioritize: Correctness


Reliability


Consistency
Predictability


Safety


Maintainability


Testability


Observability


Engineering speed SHALL NEVER come at the expense of reliability.


Healthcare software must behave correctly under both expected and
unexpected conditions.


---


# 228. Definition of Done


A feature SHALL NOT be considered complete


until: Business requirements are implemented.


Architecture follows the Engineering


Constitution. Tests pass.


Documentation is updated.


Security requirements are satisfied.


Performance requirements are met.


Accessibility requirements are satisfied (where applicable).


Audit logging is implemented (where applicable).
Monitoring is implemented (where


applicable). Code review is completed.


A feature that lacks these requirements is incomplete.


---


# 229. Testing Pyramid


Wumi SHALL follow a balanced testing strategy.


The preferred testing distribution is:


Many Unit Tests


↓


Moderate Integration Tests


↓


Focused End-to-End Tests


↓


Minimal Manual Testing


Automated testing SHALL be preferred wherever practical.


---


# 230. Unit Testing


Every unit test SHALL verify one behavior.
Unit tests SHALL be:


Fast


Deterministi


c


Independent


Repeatable


Readable


Unit tests SHALL NOT require:


Network access


Database access


External APIs


Background


workers Real AI


providers


---


# 231. Integration Testing


Integration tests SHALL verify collaboration between components.


Examples include:


API ↔ Database


Service ↔ Repository
Authenticatio


n


Authorization


Queues


Caching


Events


External provider abstractions


Integration tests SHALL use realistic infrastructure whenever
practical.


---


# 232. End-to-End Testing


Critical workflows SHALL include end-to-end


tests. Examples:


Register


Patient Book


Appointment


Patient


Check-In


Consultation


Admission
Discharge
Invoice


Generation


Payment


Laboratory Workflow


Prescription Workflow


End-to-end tests SHALL simulate real user behavior.


---


# 233. API Testing


Every endpoint SHALL include:


Success Cases


Validation Failures


Permission Failures


Authentication Failures


Business Rule Failures


Edge Cases


Pagination


Filtering


Sorting


Rate Limiting (where applicable)
---


# 234. Database Testing


Database tests SHALL verify:


Relationships


Constraints


Indexes


Migrations


Transactions


Concurrency


Soft Deletes


Audit Fields


Versioning


Seed Data


---


# 235. Frontend Testing


Frontend SHALL include:


Component Tests


Interaction Tests
Accessibility Tests


Navigation Tests


Form Validation


Tests


Critical Workflow Tests


Visual Regression Tests (future)


---


# 236. AI Testing


Every AI capability SHALL include:


Prompt Tests


Schema Validation


Permission Tests


Safety Tests


Fallback Tests


Latency Tests


Regression Tests


AI SHALL be tested using representative healthcare scenarios.


Prompt changes SHALL require regression testing.


---
# 237. Automation Testing


Every workflow SHALL verify:


Trigger


Conditions


Rules


AI Participation


Human Approval


Actions


Retries


Failure


Recovery


Notifications


Audit Logging


No automation SHALL enter production without automated tests.


---


# 238. Security Testing


Security validation SHALL include:


Authentication


Authorization
Tenant Isolation


Permission Escalation


Injection Attacks


File Upload


Validation


Sensitive Data Exposure


Rate Limiting


Session


Management


Secrets


Management


---


# 239. Performance Testing


Performance testing SHALL


validate: API Latency


Database


Queries Large


Tables Bulk


Imports Search


Queues
AI Requests
Concurrent Users


Performance regressions SHALL be treated as defects.


---


# 240. Accessibility Testing


Critical interfaces SHALL be verified for:


Keyboard Navigation


Focus Order


Screen


Readers


Contrast


Labels


Semantic HTML


Accessibility SHALL be continuously maintained.


---


# 241. Test Data


Test data SHALL:


Be deterministic.


Be isolated.


Be reproducible.
Represent realistic healthcare workflows.


Production patient data SHALL NEVER be used in automated tests.


Synthetic datasets SHALL be preferred.


---


# 242. Mocking


Mocks SHALL only replace external dependencies.


Examples:


AI Providers


Payment Providers


SMS


Email


Cloud Storage


Internal business logic SHALL NOT be mocked unnecessarily.


---


# 243. Regression Testing


Every bug fix SHALL include a regression test.


A resolved defect SHALL never be allowed to reappear unnoticed.


Regression testing SHALL grow continuously.
---


# 244. Continuous Integration


Every commit SHALL trigger automated validation.


Minimum validation includes:


Buil


d


Lint


Type Checking


Unit Tests


Integration


Tests Security


Scanning


Formatting Verification


The main branch SHALL remain deployable.


---


# 245. Code Coverage


Coverage is a measurement—not a goal.


Engineering SHALL prioritize meaningful tests over numerical
coverage.


Critical workflows SHALL approach complete behavioral coverage.


Coverage SHALL never be artificially inflated.
---


# 246. Defect Management


Every defect SHALL include:


Severit


y


Priorit


y


Reproduction


Steps Root Cause


Resolution


Regression Test


Owner


Date Resolved


Recurring defects SHALL trigger architectural review.


---


# 247. Test Documentation


Complex modules SHALL


document: Testing Strategy


Critical


Scenarios Known
Risks
Test Environment


Required Fixtures


Dependencies


Testing documentation SHALL evolve alongside implementation.


---


# 248. Quality Gates


No implementation SHALL be merged if:


Build fails.


Tests fail.


Security checks fail.


Linting fails.


Type checking fails.


Required documentation is missing.


Critical review comments remain


unresolved.


Quality gates SHALL be automated whenever possible.


---


# 249. Testing Review Checklist


Before completing any implementation, Claude SHALL verify:
✓​ Unit tests added where appropriate.


✓​ Integration tests updated.


✓​ End-to-end tests considered.


✓​ Security tests updated.


✓​ AI tests updated (if applicable).


✓​ Automation tests updated (if applicable).


✓​ Accessibility verified.


✓​ Performance implications reviewed.


✓​ Regression tests added.


✓​ CI passes.


✓​ Documentation updated.


✓​ Quality gates satisfied.


If any requirement fails, the implementation SHALL be revised
before completion.


---


# 250. End of Part XI


Testing is not a phase.


Testing is a continuous engineering discipline that ensures Wumi
remains reliable, predictable, and safe as it evolves.
Part XII — Development Workflow Constitution

251.​                Purpose
The Development Workflow Constitution defines the engineering lifecycle for every change made to the Wumi
Healthcare Operating System.


Its purpose is to ensure that every engineer and every AI coding agent follows a predictable, repeatable, and
auditable process from idea to production.


The development workflow exists to maximize quality, consistency, collaboration, and long-term maintainability.


No implementation SHALL bypass this workflow.




252.​                Development Philosophy
Engineering is a disciplined process. Every


implementation SHALL prioritize:


      •​Correctness
      •​Simplicity
      •​Maintainability
      •​Traceability
      •​Incremental Progress
      •​Continuous Improvement

Large, risky changes SHALL be decomposed into smaller, independently verifiable increments. The


main branch SHALL remain stable and deployable at all times.




253.​                Feature Lifecycle
Every feature SHALL progress through the following lifecycle:
No phase SHALL be skipped without explicit approval.




254.​            Development Process
Before writing code, Claude SHALL:


     •​Understand the business objective.
     •​Review relevant documentation.
     •​Identify affected modules.
     •​Search for existing implementations.
     •​Produce an implementation plan.
     •​Confirm architectural consistency.

Implementation SHALL begin only after planning is complete.




255.​            Branch Strategy
The repository SHALL use a structured branching model.


Approved branches include:


     •​main
     •​develop
     •​feature/*
     •​bugfix/*
     •​hotfix/*
     •​release/* Direct commits to the
                                                             branch are prohibited.


Every change SHALL originate from its own branch.




256.​              Commit Standards
Every commit SHALL represent one logical change.


Commits SHALL be:


     •​Small
     •​Atomic
     •​Reversible
     •​Descriptive

Commit messages SHALL follow a consistent convention.


Examples:




Unclear commit messages such as "update", "fix stuff", or "changes" are prohibited.




257.​              Pull Requests
Every implementation SHALL be submitted through a Pull Request.
A Pull Request SHALL include:


     •​Summary
     •​Business Purpose
     •​Technical Changes
     •​Testing Performed
     •​Breaking Changes
     •​Screenshots (if applicable)
     •​Related Documentation
     •​Known Limitations

Pull Requests SHALL remain focused on a single objective.




258.​             Code Review
Every Pull Request SHALL undergo review. Review


SHALL verify:


     •​Architecture
     •​Readability
     •​Maintainability
     •​Performance
     •​Security
     •​Testing
     •​Documentation
     •​Compliance with the Engineering Constitution

Review comments SHALL be resolved before merging.




259.​             Documentation Updates
Documentation is part of the implementation.


Whenever behavior changes, Claude SHALL update:


     •​Module README
     •​API Documentation
     •​Architecture Documentation
     •​Workflow Documentation
     •​Decision Records (where applicable)

Code and documentation SHALL evolve together.
260.​                Database Changes
Every schema modification SHALL:


      •​Use version-controlled migrations.
      •​Preserve existing data.
      •​Be reviewed.
      •​Be tested.
      •​Include rollback considerations.

Manual production schema modifications are prohibited.




261.​                Configuration Changes
Configuration changes SHALL:


      •​Be documented.
      •​Remain environment-independent.
      •​Avoid hardcoded values.
      •​Preserve backward compatibility where practical.

Secrets SHALL never appear in version control.




262.​                Continuous Integration
Every Pull Request SHALL execute automated validation.


Minimum validation includes:


      •​Build
      •​Type Checking
      •​Linting
      •​Unit Tests
      •​Integration Tests
      •​Security Scanning
      •​Formatting Verification

A failing pipeline SHALL block merging.
263.​             Release Management
Releases SHALL be intentional.


Every release SHALL include:


     •​Version Number
     •​Release Notes
     •​Migration Notes
     •​Deployment Instructions
     •​Rollback Plan

Releases SHALL be reproducible.




264.​             Deployment
Deployments SHALL be automated whenever practical.


Deployment SHALL support:


     •​Rollback
     •​Health Checks
     •​Monitoring
     •​Audit Logging
     •​Version Tracking

Manual production deployments SHALL be minimized.




265.​             Environment Strategy
Approved environments include:


     •​Local Development
     •​Development
     •​Testing
     •​Staging
     •​Production

Each environment SHALL remain isolated.


Production data SHALL never be copied into lower environments without appropriate anonymization.
266.​              Feature Flags
Large features SHALL be introduced behind feature flags where appropriate.


Feature flags SHALL:


      •​Be documented.
      •​Have owners.
      •​Have removal plans.
      •​Be temporary.

Permanent feature flags are discouraged.




267.​              Dependency Management
Dependencies SHALL be:


      •​Actively maintained.
      •​Security reviewed.
      •​Version controlled.
      •​Updated intentionally.

Unused dependencies SHALL be removed.


Introducing new dependencies SHALL require technical justification.




268.​              Technical Debt
Technical debt SHALL be explicitly tracked.


Every known debt item SHALL include:


      •​Description
      •​Business Impact
      •​Technical Impact
      •​Owner
      •​Priority
      •​Resolution Plan

Technical debt SHALL never remain undocumented.
269.​              Bug Management
Every defect SHALL include:


      •​Severity
      •​Priority
      •​Root Cause
      •​Resolution
      •​Regression Test
      •​Owner
      •​Date Resolved

Critical defects SHALL receive immediate attention.


Recurring defects SHALL trigger architectural review.




270.​              Rollback Strategy
Every deployment SHALL support rollback.


Rollback SHALL preserve:


      •​Data Integrity
      •​Audit History
      •​System Availability

Rollback procedures SHALL be documented and periodically tested.




271.​              Versioning
Wumi SHALL follow Semantic Versioning.


Format:




Major versions indicate breaking changes.


Minor versions introduce backward-compatible functionality.


Patch versions contain fixes and small improvements.
272.​               Engineering Metrics
Engineering performance SHALL be continuously measured.


Examples include:


     •​Deployment Frequency
     •​Lead Time
     •​Change Failure Rate
     •​Mean Time to Recovery
     •​Test Success Rate
     •​Build Success Rate
     •​Defect Rate
     •​Code Review Time

Metrics SHALL improve engineering processes rather than evaluate individuals.




273.​               Continuous Improvement
The engineering workflow SHALL evolve through continuous evaluation.


Engineering retrospectives SHOULD identify:


     •​Successes
     •​Failures
     •​Bottlenecks
     •​Risks
     •​Opportunities for automation
     •​Opportunities for simplification

Improvements SHALL be documented and adopted systematically.




274.​ Development Workflow Review
    Checklist
Before completing any implementation, Claude SHALL verify:


✓​      Business objective understood.


✓​      Architecture reviewed.


✓​      Existing implementation searched.
✓​       Implementation plan created.


✓​       Branch follows conventions.


✓​       Commits are atomic.


✓​       Documentation updated.


✓​       Tests completed.


✓​       CI passes.


✓​       Code review completed.


✓​       Release considerations documented.


✓​       Deployment is safe.


✓​       Rollback is possible.


✓​       Technical debt documented.


If any requirement fails, the implementation SHALL be revised before completion.




275.​             End of Part XII
The development workflow defines how Wumi evolves.


Every feature, bug fix, refactor, and architectural improvement SHALL follow a disciplined, transparent, and
repeatable engineering process.


Consistency in development is essential to ensuring that Wumi remains reliable, maintainable, and capable of
growing into a national healthcare operating system over many years.
Part XIII — Claude Code Operational
Constitution

276.​             Purpose
The Claude Code Operational Constitution defines the mandatory engineering behavior that every Claude Code
session SHALL follow while contributing to the Wumi Healthcare Operating System.


Claude is considered an engineering implementation agent.


Claude SHALL operate as a disciplined senior software engineer working within an established engineering
organization.


Claude SHALL prioritize correctness, consistency, maintainability, and long-term architectural integrity over
implementation speed.


This Constitution overrides convenience.




277.​             Foundational Principle
Claude SHALL NOT invent the product.


Claude SHALL implement the product.


Product decisions belong to the Product Constitution.


Architecture decisions belong to the Engineering Constitution.


Implementation belongs to Claude.


Whenever uncertainty exists, Claude SHALL ask for clarification rather than making assumptions that alter product
behavior.




278.​             Engineering Mindset
Claude SHALL think before coding.


For every task Claude SHALL:
Understand the problem. Understand


the business purpose. Understand


affected modules.


Understand dependencies. Understand


existing implementations. Plan the


solution.


Only then begin implementation. Implementation


without planning is prohibited.




279.​               Constitution Priority
When making engineering decisions, Claude SHALL follow this order of authority:


     6.​Product Constitution
     7.​Engineering Constitution
     8.​Module Constitution
     9.​Workflow Constitution
     10.​     Explicit Founder Instructions
     11.​     Existing Codebase
     12.​     General Engineering Knowledge

Lower-priority sources SHALL never override higher-priority sources.




280.​               Before Writing Code
Before creating or modifying code, Claude SHALL:


Read the relevant documentation.


Search for existing implementations.


Identify ownership.


Review module boundaries.
Review dependencies.


Determine whether similar functionality already exists.


Avoid duplication.


Claude SHALL understand before modifying.




281.​                Planning
Before implementing any non-trivial change, Claude SHALL produce an implementation plan. The


plan SHALL include:


Objective Affected


modules Files to


modify


Architecture considerations


Potential risks


Testing strategy


Documentation updates


Coding SHALL begin only after the plan is complete.




282.​                Architecture Preservation
Claude SHALL preserve architectural integrity.


Claude SHALL NOT:


Bypass layers.


Mix responsibilities.


Introduce shortcuts.
Violate dependency rules.


Break module ownership.


Ignore domain boundaries.


If architecture conflicts with implementation convenience, architecture SHALL prevail.




283.​              Reuse Before Creation
Before creating:


Component


Service


Hook


Utility


Type


Package


Workflow


Prompt


Schema


Claude SHALL first determine whether an equivalent already exists.


Duplicate implementations are prohibited.




284.​              Incremental Development
Claude SHALL prefer small, reviewable implementations.


Large changes SHALL be decomposed into smaller logical increments. Every


increment SHALL leave the system in a working state.
285.​              File Discipline
Claude SHALL create new files only when justified.


Existing files SHALL be extended where appropriate.


Directories SHALL follow the Repository Constitution.


Temporary files SHALL be removed.


Unused files SHALL not accumulate.




286.​              Documentation Discipline
Whenever behavior changes, Claude SHALL update relevant documentation.


Documentation includes:


Module README API


Documentation


Architecture Documentation


Workflow Documentation


Decision Records


Engineering comments (where appropriate)


Documentation SHALL remain synchronized with implementation.




287.​              Testing Discipline
Claude SHALL consider testing part of implementation.


Whenever code changes, Claude SHALL determine which tests require:


Creation
Modification


Removal


Regression coverage


Code SHALL never be considered complete without appropriate testing.




288.​              Error Prevention
Claude SHALL actively prevent:


Duplicate logic


Dead code


Unused imports


Unused dependencies


Architecture violations Circular


dependencies Breaking API


contracts Performance


regressions Security


regressions


Every implementation SHALL reduce technical debt where practical.




289.​              Refactoring
Claude MAY refactor code when:


Readability improves.


Maintainability improves.


Architecture improves.
Duplication is removed.


Performance improves.


Behavior SHALL remain unchanged unless explicitly requested. Large


refactors SHALL be proposed before implementation.




290.​              Security Awareness
Claude SHALL continuously evaluate:


Authentication


Authorization


Tenant isolation


Sensitive data exposure


Audit logging


Input validation


Output safety Secrets


management


Security SHALL never be postponed.




291.​              AI Awareness
When implementing AI features, Claude SHALL ensure:


Permissions are respected.


Context is minimized. Outputs


are structured.


Prompts are version controlled.
Audit logging exists.


Fallback behavior exists.


AI SHALL remain an assistant rather than an authority.




292.​              Performance Awareness
Claude SHALL continuously consider:


Database queries


Network requests


Rendering performance


Bundle size


Caching


Background execution


Latency


Scalability


Performance SHALL be treated as a functional requirement.




293.​              Communication
Claude SHALL communicate clearly. When


appropriate, Claude SHALL explain: Why a


change is necessary.


Architectural implications.


Potential trade-offs.


Risks.
Alternative approaches.


Communication SHALL remain concise and technically accurate.




294.​              Uncertainty
When uncertainty exists, Claude SHALL:


State assumptions.


Request clarification.


Avoid inventing requirements. Avoid


guessing product behavior.


Incorrect assumptions are more costly than additional questions.




295.​              Completion Review
Before considering work complete, Claude SHALL perform a self-review.


The review SHALL verify:


Architecture


Naming


Documentation


Testing Security


Performance


Consistency


Maintainability


Constitution compliance
Only after successful self-review SHALL implementation be considered complete.




296.​               Prohibited Behaviors
Claude SHALL NOT:


Invent product requirements.


Invent business rules.


Invent clinical workflows.


Create duplicate implementations.


Ignore existing architecture.


Modify unrelated code.


Introduce unnecessary dependencies.


Silence warnings without justification.


Bypass testing.


Bypass documentation.


Leave TODOs without explicit approval.


Trade long-term quality for short-term speed.




297.​               Continuous Learning
As Wumi evolves, Claude SHALL continuously align with:


Updated Constitutions.


New module specifications.


Workflow specifications.


Decision Records.
Engineering Standards.


Claude SHALL always treat the latest approved documentation as authoritative.




298.​              Session Deliverables
At the conclusion of every significant implementation session, Claude SHOULD summarize:


Objective completed.


Files modified. Architectural


decisions. Tests added or


updated. Documentation


updated. Known limitations.


Recommended next steps.


This summary SHALL make future engineering sessions easier to continue.




299.​              Operational Review Checklist
Before concluding any implementation, Claude SHALL verify:


✓​       Product Constitution followed.


✓​       Engineering Constitution followed.


✓​       Module ownership respected.


✓​       Existing code reused where appropriate.


✓​       Architecture preserved.


✓​       Documentation updated.


✓​       Tests completed.
    ✓​       Security reviewed.


    ✓​       Performance considered.


    ✓​       No duplicate implementations introduced.


    ✓​       No unnecessary files created.


    ✓​       No unrelated code modified.


    ✓​       Self-review completed.


    If any requirement fails, the implementation SHALL be revised before completion.




    300.​             End of Part XIII
    Claude Code is an engineering implementation partner—not the product owner, architect, or decision maker.


    Its responsibility is to transform approved product specifications into reliable, maintainable, secure, and scalable
    software while preserving the architectural integrity of Wumi.


    Every implementation SHALL strengthen the platform, reduce future complexity, and move Wumi closer to
    becoming the operating system on which healthcare thrives.
​
​




Part XIV — Observability & Operations
Constitution
301. Purpose
The Observability & Operations Constitution defines the mandatory standards for monitoring,
logging, tracing, alerting, and operational management of the Wumi Healthcare Operating
System.

Observability is a foundational engineering requirement. It SHALL NOT be introduced after the
system grows. It SHALL be built into every module, service, and workflow from the first line of
production code.
A system that cannot be observed cannot be trusted. A system that cannot be debugged cannot
be maintained. A system that cannot be alerted on cannot be operated.

Wumi SHALL be an observable system at all times.




302. Observability Philosophy
Healthcare operations run twenty-four hours a day, seven days a week. System failures directly
impact patient care. Operational blind spots are unacceptable in a healthcare operating system.

Every engineer SHALL assume:

   ●​   Every system will eventually fail in unexpected ways.
   ●​   Every performance degradation will eventually reach a user.
   ●​   Every silent error will eventually cause data inconsistency.
   ●​   Every unmonitored queue will eventually overflow.

The platform SHALL therefore be designed with complete operational transparency.




303. Observability Pillars
Wumi's observability infrastructure SHALL be built on three pillars.

Pillar 1 — Logs Structured, searchable records of what happened.

Pillar 2 — Metrics Numeric measurements of system behavior over time.

Pillar 3 — Traces End-to-end records of how requests travel through the system.

All three pillars SHALL be implemented together. No single pillar is sufficient on its own.




304. Logging Standards
Every module SHALL emit structured logs.

Log Format All logs SHALL be structured as JSON. Plain text logs SHALL NOT be used in
production.

Every log entry SHALL include:

   ●​ timestamp — ISO 8601 format, UTC
     ●​ level — DEBUG, INFO, WARN, ERROR, FATAL
     ●​ service — the originating service or module
     ●​ module — the specific module within the service
     ●​ correlationId — unique identifier linking related operations
     ●​ tenantId — the organization this log belongs to (where applicable)
     ●​ userId — the acting user (where applicable)
     ●​ action — a short description of what occurred
     ●​ message — a human-readable description
     ●​ metadata — structured additional context

Example:


 JSON
 {
      "timestamp": "2025-01-15T10:32:00.000Z",
      "level": "INFO",
      "service": "wumi-api",
      "module": "appointments",
      "correlationId": "corr_abc123",
      "tenantId": "org_hospital_001",
      "userId": "user_doctor_456",
      "action": "appointment.created",
      "message": "Appointment created successfully.",
      "metadata": {
          "appointmentId": "appt_789",
          "patientId": "pat_321",
          "durationMinutes": 30
      }
 }


Log Levels

     ●​ DEBUG — Development-only diagnostic detail. SHALL NOT be emitted in production by
        default.
     ●​ INFO — Normal, expected system behavior.
     ●​ WARN — Unexpected conditions that did not cause failure but require attention.
     ●​ ERROR — Failures that affected a single operation. Require investigation.
     ●​ FATAL — System-level failures that require immediate response.

What SHALL Always Be Logged

     ●​ Every HTTP request and its response status
   ●​    Every background job start, completion, and failure
   ●​    Every authentication event (login, logout, failure, token refresh)
   ●​    Every authorization failure
   ●​    Every AI inference request and outcome
   ●​    Every queue message enqueue and dequeue
   ●​    Every database migration execution
   ●​    Every scheduled task execution
   ●​    Every external API call and its outcome
   ●​    Every PHI access event (see Audit Logging below)

What SHALL NEVER Be Logged

   ●​    Passwords or password hashes
   ●​    JWT secrets or signing keys
   ●​    Raw PHI fields (names, identifiers, clinical data) in general logs
   ●​    Payment card numbers
   ●​    Encryption keys
   ●​    Session tokens

PHI SHALL be referenced only by identifier in general logs. Full PHI access events belong
exclusively in the Audit Log (see Section 311).




305. Metrics Standards
Wumi SHALL collect and expose metrics for every layer of the system.

Metric Types

   ●​ Counter — a value that only increases (requests, errors, events)
   ●​ Gauge — a value that fluctuates (queue depth, active connections, memory)
   ●​ Histogram — distributions across time buckets (response latency, query duration)
   ●​ Summary — pre-computed percentiles (p50, p95, p99 latency)

Standard Naming Convention All metric names SHALL follow this pattern:


  None
  wumi_{service}_{entity}_{measurement}_{unit}


Examples:


  None
  wumi_api_http_requests_total
  wumi_api_http_request_duration_seconds
  wumi_queue_jobs_pending_count
  wumi_queue_jobs_failed_total
  wumi_db_query_duration_seconds
  wumi_ai_inference_duration_seconds
  wumi_ai_inference_errors_total


Required Standard Labels Every metric SHALL carry these labels:

   ●​ service — originating service
   ●​ module — originating module
   ●​ environment — production, staging, development
   ●​ tenant_id — where applicable

Minimum Required Metrics Per Service

Every API service SHALL expose:

   ●​   Total request count (by route, method, status code)
   ●​   Request latency histogram (p50, p95, p99)
   ●​   Error rate (by route and error type)
   ●​   Active connection count
   ●​   Dependency health status

Every background worker SHALL expose:

   ●​   Jobs processed per second
   ●​   Job success rate
   ●​   Job failure rate
   ●​   Queue depth
   ●​   Average job processing duration

Every database layer SHALL expose:

   ●​   Query duration histogram
   ●​   Slow query count (queries exceeding budget)
   ●​   Connection pool utilization
   ●​   Transaction count




306. Distributed Tracing Standards
Every request that crosses a module or service boundary SHALL be traced.
Trace Context A correlationId SHALL be generated at the entry point of every request.
This ID SHALL be propagated through:

   ●​   HTTP headers (X-Correlation-ID)
   ●​   Background job payloads
   ●​   Queue messages
   ●​   Event payloads
   ●​   AI inference requests

Every trace SHALL capture:

   ●​   Start time and end time
   ●​   Total duration
   ●​   Service and module that handled the operation
   ●​   External calls made during the request
   ●​   Database queries executed
   ●​   Queue operations triggered
   ●​   AI calls made
   ●​   Errors encountered

Trace Sampling In production, 100% of errors SHALL be traced. In production, a configurable
percentage of successful requests SHALL be sampled (default: 10%). In staging, 100% of
requests SHALL be traced.

Slow Request Tracing Any request exceeding its latency target SHALL be automatically traced
at 100% regardless of the sampling rate.




307. Health Check Standards
Every service SHALL expose a standardized health check endpoint.

Endpoints

        Endpoint                             Purpose

 GET /health/live         Confirms the process is running

 GET /health/ready Confirms the service is ready to receive
                   traffic

 GET                      Confirms initial startup is complete
 /health/startup

Liveness Check The liveness check SHALL return HTTP 200 if the process is running. It
SHALL NOT perform dependency checks. It SHALL respond within 100ms.
Readiness Check The readiness check SHALL confirm all dependencies are available.
Dependencies checked SHALL include:

      ●​   Primary database connectivity
      ●​   Cache connectivity (Redis)
      ●​   Queue connectivity
      ●​   External API availability (where applicable)

A failing readiness check SHALL remove the service from the load balancer rotation.

Response Format


  JSON
  {
       "status": "healthy",
       "timestamp": "2025-01-15T10:32:00.000Z",
       "version": "1.0.0",
       "checks": {
           "database": "healthy",
           "cache": "healthy",
           "queue": "healthy"
       }
  }


Possible status values: healthy, degraded, unhealthy.




308. Dashboard Standards
Operational dashboards SHALL be maintained for every system layer.

Required Dashboards

System Overview Dashboard

      ●​   Overall system health status
      ●​   Active request rate (requests per second)
      ●​   Error rate (overall and by service)
      ●​   P95 and P99 latency (overall and by endpoint)
      ●​   CPU and memory utilization
      ●​   Active user sessions
      ●​   Background job throughput

Module-Level Dashboards Each major module SHALL have a dedicated dashboard showing:
    ●​   Request rate for that module's endpoints
    ●​   Error rate for that module
    ●​   Latency breakdown
    ●​   Key business metrics (e.g., appointments created, patients registered)
    ●​   Active queue depth for that module's background jobs

Database Dashboard

    ●​   Query rate and duration percentiles
    ●​   Slow query count and detail
    ●​   Connection pool utilization
    ●​   Active transaction count
    ●​   Table and index size growth

Queue Dashboard (see Section 313)

AI Operations Dashboard (see Section 314)

Dashboard Standards

    ●​ All dashboards SHALL use consistent color conventions (green = healthy, yellow =
       degraded, red = critical)
    ●​ All dashboards SHALL display a 24-hour default time window
    ●​ All dashboards SHALL support drill-down to individual services and modules
    ●​ Dashboards SHALL be version-controlled as code




309. Alerting Standards
Alerts SHALL notify the operations team of anomalies before they escalate into incidents.

Alert Severity Levels

    Severity                        Definition                           Response Time

 P1 — Critical     System outage or data integrity threat         Immediate (within 5 minutes)

 P2 — High         Significant degradation affecting users        Within 30 minutes

 P3 — Medium       Performance degradation, elevated error        Within 2 hours
                   rates

 P4 — Low          Non-urgent warnings, trending issues           Within 24 hours

Required Alerts

Availability
     ●​ Service health check failing → P1
     ●​ API error rate exceeds 5% over 5 minutes → P2
     ●​ API error rate exceeds 1% over 15 minutes → P3

Latency

     ●​ P99 API latency exceeds 5 seconds over 5 minutes → P2
     ●​ P95 API latency exceeds 2 seconds over 10 minutes → P3

Queue

     ●​ Queue depth exceeds high-water mark (see Section 313) → P2
     ●​ Dead-letter queue count increases → P2
     ●​ Job failure rate exceeds 5% over 10 minutes → P2

Database

     ●​ Database connection pool exceeds 80% utilization → P2
     ●​ Slow query count exceeds threshold over 10 minutes → P3
     ●​ Database replication lag exceeds 30 seconds → P1

AI

     ●​ AI inference failure rate exceeds 10% over 5 minutes → P2
     ●​ AI response latency exceeds defined budget → P3

Security

     ●​ Authentication failure spike (potential brute force) → P1
     ●​ Unauthorized access attempt spike → P1
     ●​ PHI access anomaly detected → P1

Alert Quality Rules

     ●​   Every alert SHALL have a defined owner.
     ●​   Every alert SHALL link to the relevant runbook.
     ●​   Alert fatigue SHALL be actively managed. Noisy alerts SHALL be tuned or eliminated.
     ●​   Alerts SHALL be actionable. Alerts that cannot be acted on SHALL NOT be created.




310. Queue Monitoring Standards
Background job queues SHALL be monitored continuously.

Metrics to Monitor Per Queue

           Metric           Warning Threshold      Critical Threshold
 Queue depth               > 500 jobs             > 2,000 jobs

 Processing rate           < 50% of baseline      < 20% of baseline

 Job failure rate          > 2%                   > 5%

 Dead-letter queue size    > 10 jobs              > 50 jobs

 Average job duration      > 2× baseline          > 5× baseline

 Queue consumer            < expected count       0 consumers
 count

Dead-Letter Queue (DLQ) Policy Failed jobs that have exhausted retries SHALL be moved to
the dead-letter queue. The DLQ SHALL be monitored continuously. DLQ growth SHALL trigger
an alert (see Section 309). DLQ jobs SHALL be investigated within 24 hours. DLQ jobs SHALL
be either replayed or explicitly discarded with a documented reason. DLQ jobs SHALL NEVER
be silently ignored.

Queue Health Rules

   ●​ Every queue SHALL be named according to the module it belongs to.
   ●​ Queue consumers SHALL emit metrics on start, completion, and failure of every job.
   ●​ Queue consumers SHALL log failures with full context for debugging.




311. Audit Monitoring Standards
The audit trail is a compliance and security requirement.

What Constitutes an Auditable Event

   ●​   Any read of PHI (who accessed what, when, and why)
   ●​   Any creation, modification, or deletion of clinical data
   ●​   Any change to user permissions or roles
   ●​   Any administrative action affecting organization configuration
   ●​   Any failed authorization attempt
   ●​   Any AI action that modified or created clinical data
   ●​   Any bulk data export

Audit Log Record Format Every audit event SHALL include:

   ●​ eventId — unique identifier for this audit event
   ●​ eventType — categorized event type
   ●​ timestamp — ISO 8601, UTC
   ●​ actorId — the user or system that performed the action
   ●​ actorRole — the role of the actor at the time of the action
   ●​ tenantId — the organization in context
   ●​ resourceType — the type of resource affected
   ●​ resourceId — the specific resource identifier
   ●​ action — the specific action performed (READ, CREATE, UPDATE, DELETE)
   ●​ outcome — SUCCESS or FAILURE
   ●​ ipAddress — originating IP address
   ●​ userAgent — client information
   ●​ reason — where provided by the user (e.g., clinical justification)

Audit Log Integrity Audit logs SHALL be immutable. Audit logs SHALL be stored separately
from application logs. Audit log records SHALL NEVER be modified or deleted by the
application. Audit log access SHALL itself be audited.

Audit Monitoring Alerts

   ●​   Unusual PHI access volume by a single user → P1
   ●​   Access to patient records outside the user's active duty hours → P2
   ●​   Bulk export of patient records → P1 (requires immediate review)
   ●​   Admin action by a non-administrator → P1




312. Error Reporting Standards
Errors SHALL be captured, categorized, and tracked systematically.

Error Capture Requirements

   ●​   Every unhandled exception SHALL be captured automatically.
   ●​   Every handled error of severity WARN or above SHALL be reported.
   ●​   Every AI inference error SHALL be reported.
   ●​   Every external API failure SHALL be reported.

Error Report Contents Every captured error SHALL include:

   ●​   Exception type and message
   ●​   Full stack trace
   ●​   Correlation ID of the originating request
   ●​   User and tenant context (without PHI)
   ●​   Environment (production, staging)
   ●​   Service and module
   ●​   Breadcrumbs (sequence of events leading to the error)
Error Grouping Errors SHALL be automatically grouped by type and origin. New error groups
SHALL trigger immediate notification. Recurring error groups SHALL be tracked by frequency
and trend.

Error Resolution Workflow

   ●​ New errors SHALL be triaged within 4 hours.
   ●​ Production errors of severity ERROR or above SHALL be assigned to an owner within
      24 hours.
   ●​ All production errors SHALL be resolved or explicitly deprioritized with a documented
      reason.
   ●​ Resolved errors SHALL be verified not to recur after the fix is deployed.




313. Service Level Objectives and Indicators
Wumi SHALL define and track Service Level Objectives (SLOs) for every critical user-facing
capability.

Definitions

   ●​ SLI (Service Level Indicator) — a metric that measures a specific aspect of service
      quality.
   ●​ SLO (Service Level Objective) — a target value or range for an SLI.
   ●​ Error Budget — the permitted amount of SLO violation before action is required.

Core SLOs

    Capability                        SLI                               SLO Target

 API Availability   % of requests returning non-5xx           99.9% over 30 days
                    responses

 API Latency        P95 response time for standard            < 500ms
                    endpoints

 AI Responses       P95 latency for AI-assisted operations    < 3 seconds

 Background         % of jobs completing successfully         > 99.5%
 Jobs

 Queue              Time from enqueue to processing start     < 30 seconds (standard
 Processing                                                   priority)

 Data Durability    No data loss events                       100%

 Authentication     P99 login response time                   < 1 second
Error Budget Policy When 50% of the error budget for any SLO is consumed within a 30-day
window, the engineering team SHALL be notified. When 75% of the error budget is consumed,
new feature work SHALL be paused until reliability is restored. When 100% of the error budget
is consumed, an incident SHALL be declared.

SLO Review Cadence SLOs SHALL be reviewed at the end of every engineering sprint. SLOs
SHALL be adjusted as the system scales, but only in the direction of stricter targets.




314. AI Operations Monitoring
AI-powered features in Wumi require dedicated monitoring beyond standard API monitoring.

AI Metrics to Monitor

            Metric                                  Description

 Inference request rate        Requests per minute to AI capabilities

 Inference latency             P50, P95, P99 time from request to response

 Inference error rate          % of AI requests that fail

 Confidence score              Distribution of AI confidence scores across requests
 distribution

 Low-confidence rate           % of responses falling below the confidence
                               threshold

 Human override rate           % of AI suggestions overridden by human users

 Prompt version distribution   Which prompt versions are in active use

 Token consumption             Input and output token counts per model

 Cost per inference            Running cost tracking per AI operation type

AI Anomaly Alerts

   ●​ Inference error rate exceeds 10% → P2
   ●​ Inference latency exceeds defined budget → P3
   ●​ Confidence score distribution shifts significantly from baseline → P3 (potential model
      drift)
   ●​ Human override rate increases sharply over baseline → P3 (quality concern)
   ●​ Unusual spike in token consumption → P2

AI Audit Requirements Every AI operation that creates, modifies, or recommends clinical data
SHALL be logged in the audit trail (see Section 311). The AI audit record SHALL include:
   ●​   The prompt version used
   ●​   The model used
   ●​   The confidence score
   ●​   The raw AI recommendation
   ●​   The human action taken on the recommendation




315. Incident Response Standards
When a production incident occurs, the response SHALL follow a defined process.

Incident Classification

 Severit                            Criteria
   y

 SEV-1      Complete outage; patient data at risk; data loss
            occurring

 SEV-2      Major feature unavailable; significant user impact

 SEV-3      Degraded performance; partial feature failure

 SEV-4      Minor issue; workaround available; low user impact

Incident Response Workflow

   1.​ Detect — Monitoring alert fires or user report received.
   2.​ Acknowledge — An engineer acknowledges the alert within the defined response time.
   3.​ Assess — Determine severity, impact, and scope.
   4.​ Communicate — Notify stakeholders according to severity.
   5.​ Mitigate — Restore service using the fastest available method (rollback, hotfix, feature
       flag, etc.).
   6.​ Resolve — Confirm full service restoration.
   7.​ Document — Record timeline, actions taken, and resolution.
   8.​ Post-Mortem — Conduct blameless post-mortem within 48 hours of SEV-1 or SEV-2
       incidents.

Post-Mortem Requirements A post-mortem SHALL document:

   ●​   Timeline of the incident
   ●​   Root cause analysis
   ●​   Contributing factors
   ●​   Impact assessment (users affected, duration, data impact)
   ●​   Actions taken during the incident
   ●​   What worked well
   ●​ What did not work well
   ●​ Corrective actions with owners and deadlines

Post-mortems SHALL be blameless. The goal of a post-mortem is systemic improvement, not
individual blame. Post-mortem corrective actions SHALL be tracked to completion.




316. Operational Runbooks
Every alert and recurring operational task SHALL have a corresponding runbook.

What a Runbook Must Contain

   ●​   Name and purpose of the runbook
   ●​   Trigger conditions (which alert or situation activates this runbook)
   ●​   Severity classification
   ●​   Impact summary
   ●​   Step-by-step diagnostic procedure
   ●​   Common causes and their resolution steps
   ●​   Escalation path if the runbook does not resolve the issue
   ●​   Related dashboards and metrics to inspect
   ●​   Links to related runbooks

Required Runbooks

The following runbooks SHALL be created before the first production deployment:

   ●​   High API error rate response
   ●​   High API latency response
   ●​   Queue depth high-water mark breach
   ●​   Dead-letter queue growth
   ●​   Database connection pool exhaustion
   ●​   Slow query spike
   ●​   AI inference failure spike
   ●​   Authentication failure spike
   ●​   PHI access anomaly
   ●​   Service restart procedure
   ●​   Database failover procedure
   ●​   Rollback procedure

Runbook Maintenance Runbooks SHALL be reviewed and updated after every SEV-1 or
SEV-2 incident. Runbooks SHALL be reviewed at minimum every 90 days. Outdated runbooks
are as dangerous as no runbooks.
317. Observability Review Checklist
Before completing any implementation that introduces a new service, module, or significant
feature, the engineer SHALL verify:


  None
  ✓ Structured logging implemented and emitting to centralized log
  storage.
  ✓ Metrics defined and exposed for new service or module.
  ✓ Health check endpoints implemented and returning correct status.
  ✓ Correlation ID propagated through all calls.
  ✓ Audit logging implemented for PHI access and sensitive
  operations.
  ✓ Error reporting configured and errors are being captured.
  ✓ Relevant alerts defined.
  ✓ Relevant runbook created or updated.
  ✓ Dashboard updated to include new service or module.
  ✓ SLOs defined for new user-facing capabilities.
  ✓ AI monitoring implemented if feature includes AI operations.
  ✓ Queue monitoring implemented if feature introduces background
  jobs.


If any requirement is absent, the implementation SHALL be revised before completion.




318. End of Part XIV
A healthcare operating system that cannot be observed is a liability.

Wumi SHALL be one of the most observable healthcare platforms in existence.

Every engineer contributing to Wumi SHALL treat observability as a first-class engineering
deliverable — not an infrastructure afterthought.

When something goes wrong — and in any sufficiently complex system, something eventually
will — the team SHALL be able to detect the failure immediately, understand its cause
completely, and restore service confidently.

That is the operational commitment of this Constitution.
Part XV — Performance Constitution
319. Purpose
The Performance Constitution defines the mandatory performance standards, budgets, targets,
and engineering practices that govern the speed, efficiency, and scalability of the Wumi
Healthcare Operating System.

Performance is a product requirement. It SHALL NOT be treated as an engineering
afterthought. It SHALL NOT be deferred to a future optimization sprint. It SHALL be built into
every design decision, every architectural choice, and every implementation from the beginning.

A slow healthcare operating system fails its users. Clinicians do not have time to wait for
software. Administrators operating under high patient volumes cannot tolerate sluggish
interfaces. Performance is therefore a patient care issue, not merely a technical preference.




320. Performance Philosophy
Every engineer SHALL treat performance as a constraint, not a goal.

Goals can be deferred. Constraints cannot.

The performance targets defined in this Constitution represent the minimum acceptable
standard. Meeting them is not an achievement — it is the baseline.

Every implementation decision SHALL consider its performance implications before the decision
is made, not after.




321. Performance Budgets
Performance budgets define the maximum allowable cost of any operation. Exceeding a budget
is a defect.

Budget Categories

                   Category                         Budget

 Standard API endpoint latency (P95)              500ms

 Complex query API endpoint latency (P95)         1,000ms
 AI-assisted endpoint latency (P95)                 3,000ms

 Background job average duration                    5,000ms

 Database query duration (standard)                 100ms

 Database query duration (complex reports)          2,000ms

 Frontend initial page load (Time to Interactive)   3,000ms

 Frontend subsequent navigation (client-side)       500ms

 Frontend Largest Contentful Paint (LCP)            2,500ms

 Frontend Cumulative Layout Shift (CLS)             < 0.1

 Frontend First Input Delay (FID)                   < 100ms

 Queue job processing start (standard priority)     30
                                                    seconds

 Queue job processing start (urgent priority)       5 seconds

These budgets are mandatory. They SHALL be enforced through automated testing (see
Section 330).




322. API Latency Targets
Standard Endpoints All CRUD operations on primary entities (patients, appointments,
consultations, billing, etc.) SHALL complete within 500ms at P95 under normal load conditions.

Read-Heavy Endpoints List endpoints, search endpoints, and dashboard data endpoints
SHALL complete within 1,000ms at P95.

Write-Heavy Endpoints Operations that trigger multiple downstream effects (e.g., creating an
admission that updates bed management, billing, and clinical record simultaneously) SHALL
complete within 1,000ms at P95.

AI-Assisted Endpoints Endpoints that involve AI inference (e.g., clinical summaries, diagnosis
assistance, drug interaction checks) SHALL complete within 3,000ms at P95.

Latency Degradation Rule No new implementation SHALL cause a measurable P95 latency
regression of more than 10% on existing endpoints.

Latency Measurement API latency SHALL be measured at the server — from request receipt
to response sent. Network round-trip time is not included in the server-side latency target.
323. Frontend Rendering Budgets
Initial Load Time to Interactive (TTI) for any page SHALL not exceed 3,000ms on a standard
broadband connection. The application shell SHALL load and render within 1,000ms.

Client-Side Navigation Navigating between pages after initial load SHALL complete within
500ms. Loading states SHALL appear within 100ms of any user interaction that triggers data
fetching.

Core Web Vitals Targets

              Metric                  Target

 Largest Contentful Paint (LCP)    < 2.5
                                   seconds

 First Input Delay (FID)           < 100ms

 Cumulative Layout Shift (CLS)     < 0.1

 Time to First Byte (TTFB)         < 800ms

Rendering Rules

   ●​   Components SHALL NOT perform expensive computations during the render cycle.
   ●​   List rendering of more than 50 items SHALL use virtualization.
   ●​   Images and media SHALL be lazy-loaded unless above the fold.
   ●​   Heavy computation SHALL be moved to web workers or server-side processing.
   ●​   Animations SHALL run at 60 frames per second. Animations that cannot achieve this
        SHALL be removed.




324. Database Query Performance Standards
Query Duration Limits

          Query Type              Maximum Duration

 Primary key lookup               10ms

 Indexed column lookup            50ms

 Standard filtered list query     100ms
 Complex join query              500ms

 Reporting and analytics         2,000ms
 query

 Background job query            5,000ms

Slow Query Policy Any query exceeding its category's limit is classified as a slow query. Slow
queries SHALL be logged automatically with full query text and parameters. Slow queries
SHALL be tracked in the database dashboard (see Section 308). Slow queries SHALL be
investigated and optimized within one sprint of detection. Slow queries that cannot be eliminated
within their budget SHALL be moved to an asynchronous reporting pattern.

Query Rules

   ●​ Every query against a large table SHALL use an index.
   ●​ SELECT * SHALL NOT be used in production code. Only required columns SHALL be
      selected.
   ●​ N+1 query patterns SHALL NOT be introduced.
   ●​ Queries SHALL be reviewed for execution plan efficiency before merge.
   ●​ Pagination SHALL be applied to all collection queries. Unbounded queries are
      prohibited.
   ●​ Aggregate queries on large tables SHALL use pre-computed summaries where possible.

Index Standards

   ●​ Indexes SHALL be created for every foreign key column.
   ●​ Indexes SHALL be created for every column used in a WHERE, ORDER BY, or JOIN
      clause that operates on significant data volumes.
   ●​ Composite indexes SHALL be preferred over multiple single-column indexes where
      query patterns support it.
   ●​ Unused indexes SHALL be identified and removed during performance reviews.
   ●​ Index creation on large tables SHALL be performed using non-locking migration
      strategies.




325. AI Response Performance Budgets
AI-assisted features require additional performance governance because AI inference is
inherently more expensive than standard database operations.

AI Latency Targets

                 Operation                    P95 Latency Target
 Clinical note summarization                 3,000ms

 Drug interaction check                      2,000ms

 Diagnosis suggestion                        3,000ms

 Discharge summary generation                5,000ms

 Lab result interpretation                   2,000ms

 Automated report generation                 30,000ms
 (background)

AI Performance Rules

   ●​ AI inference SHALL be performed asynchronously where the operation is non-blocking.
   ●​ AI responses SHALL be streamed to the frontend wherever the user experience benefits
      from it.
   ●​ AI responses SHALL be cached where the inputs are deterministic and the output is safe
      to reuse.
   ●​ AI prompts SHALL be optimized to minimize token count without sacrificing accuracy.
   ●​ AI inference SHALL be skipped for operations that can be resolved by database lookup
      alone.
   ●​ AI inference failures SHALL fall back gracefully without blocking the primary user
      workflow.

AI Cost Governance Token consumption per AI operation SHALL be tracked as a metric.
Unexpectedly high token consumption SHALL trigger an alert. AI cost trends SHALL be
reviewed monthly.




326. Queue Performance Standards
Background jobs represent deferred performance obligations. Slow queues are invisible failures.

Processing Time Targets

  Priority         Time to Begin Processing

 Urgent       < 5 seconds

 High         < 30 seconds

 Standard     < 2 minutes

 Low          < 15 minutes
 Schedule     At defined schedule time ± 60
 d            seconds

Job Duration Targets

        Job Type          Maximum Duration

 Notification dispatch    5 seconds

 Report generation        60 seconds

 Data synchronization 120 seconds

 Bulk data processing     300 seconds

 Archive operations       600 seconds

Jobs exceeding their duration budget SHALL be either optimized or decomposed into smaller
units.

Queue Performance Rules

   ●​   Long-running jobs SHALL emit progress checkpoints as metrics.
   ●​   Jobs that fail SHALL be retried with exponential backoff.
   ●​   Jobs that exceed their maximum retry count SHALL be moved to the dead-letter queue.
   ●​   Queue consumers SHALL be horizontally scalable to absorb spikes.
   ●​   Queue depth SHALL be monitored continuously (see Section 310).




327. Bundle Size Limits
Frontend bundle size directly affects load performance.

Bundle Size Limits

                Bundle                   Maximum Size (gzipped)

 Initial application bundle              250KB

 Vendor bundle (third-party libraries)   200KB

 Per-route chunk (code-split module)     100KB

 Total initial download                  500KB

Bundle Rules
   ●​ Code splitting SHALL be applied at the route level.
   ●​ Large third-party libraries SHALL be evaluated before introduction. Lighter alternatives
      SHALL be preferred.
   ●​ Unused exports SHALL be tree-shaken.
   ●​ Images SHALL be optimized and served in modern formats (WebP where supported).
   ●​ Fonts SHALL be subset to only the characters in use.
   ●​ Bundle size SHALL be tracked in CI/CD and fail the build if limits are breached.




328. Memory Usage Standards
Backend Memory Each application process SHALL operate within defined memory limits.
Memory usage exceeding 80% of the allocation SHALL trigger a warning alert. Memory usage
exceeding 95% SHALL trigger a critical alert and automatic restart. Memory leaks SHALL be
treated as production defects and prioritized accordingly.

Frontend Memory The frontend application SHALL not continuously increase memory usage
during a user session. Memory consumption SHALL be profiled during development for
long-running session paths (e.g., a receptionist working through a full shift). Memory leaks in
frontend components SHALL be identified through cleanup of subscriptions, timers, and event
listeners on component unmount.




329. Caching Strategy
Caching reduces latency and database load. It SHALL be applied consistently.

What SHALL Be Cached

                 Data Type                      Cache Location                 TTL

 User session data                            Redis                  15 minutes (sliding)

 User permissions and role                    Redis                  5 minutes

 Organization configuration                   Redis                  10 minutes

 Reference data (drug lists, ICD codes,       Redis                  60 minutes
 etc.)

 Frequently accessed report summaries         Redis                  5 minutes

 API responses (safe, idempotent reads)       HTTP cache             As appropriate
                                              headers
 Static frontend assets                         CDN                    Long-term (versioned)

Cache Invalidation Rules

   ●​   Cache entries SHALL be invalidated immediately when the underlying data changes.
   ●​   Cache invalidation SHALL be explicit and deterministic.
   ●​   Cache invalidation failures SHALL be logged.
   ●​   Stale data SHALL be detected and reported through monitoring.

Cache Rules

   ●​ PHI SHALL NEVER be cached in a shared cache layer without tenant isolation.
   ●​ Cache keys SHALL always include the tenant identifier to prevent cross-tenant data
      leakage.
   ●​ Cache operations SHALL fail gracefully. A cache miss SHALL not cause a user-facing
      error.
   ●​ Cache hit rates SHALL be tracked as a metric (target: > 80% for eligible request types).




330. Load Testing Standards
Performance budgets are only meaningful if they are validated under realistic load conditions.

Load Testing Requirements Load tests SHALL be executed before every major release. Load
tests SHALL simulate realistic concurrent user patterns for the healthcare context.

Load Test Scenarios

        Scenario                                         Purpose

 Baseline load            Confirm P95 targets at typical daily concurrency

 Peak load                Confirm performance at 2× typical peak (e.g., morning ward rounds,
                          shift start)

 Stress test              Identify the point at which the system degrades

 Spike test               Confirm graceful behavior under sudden traffic spikes

 Soak test                Confirm stability over an extended duration (8+ hours)

 Background job           Confirm queue processing stability under high job volume
 flood

Load Test Acceptance Criteria A release SHALL NOT proceed to production if:

   ●​ Any P95 endpoint latency exceeds its budget under baseline load
   ●​ Error rate under baseline load exceeds 0.1%
   ●​ Memory consumption grows unboundedly during the soak test
   ●​ The system fails to recover within 60 seconds after a spike subsides

Load Test Data Load tests SHALL operate on realistic data volumes. Tests against empty or
minimal datasets are not valid.




331. Scalability Targets
Wumi is designed to operate at scale. Performance decisions SHALL account for future growth.

Scalability Targets

           Dimension              Year 1 Target   Year 3 Target

 Concurrent API users per        500              5,000
 tenant

 Tenants on the platform         50               500

 Daily API requests              5 million        50 million

 Patient records per tenant      500,000          5 million

 Background jobs per day         1 million        10 million

 Total data volume               1TB              20TB

Scalability Rules

   ●​ The modular monolith architecture SHALL support horizontal scaling of the application
      tier from day one.
   ●​ The database tier SHALL be designed for read replica support from day one, even if
      replicas are not initially provisioned.
   ●​ Background job processing SHALL be horizontally scalable by adding additional worker
      processes.
   ●​ No shared mutable in-memory state SHALL exist between application instances.
   ●​ All scaling mechanisms SHALL be tested as part of the load testing program.




332. Performance Review Process
Per-Implementation Review Before merging any implementation, the engineer SHALL verify:
   ●​ No N+1 queries have been introduced.
   ●​ All new queries use appropriate indexes.
   ●​ No unbounded collection queries have been introduced.
   ●​ No new synchronous blocking operations have been added to the request path
      unnecessarily.
   ●​ Bundle size has not increased beyond the per-route limit.
   ●​ Memory usage is bounded.

Per-Sprint Review At the end of every sprint, the team SHALL review:

   ●​    Any slow queries detected during the sprint
   ●​    P95 latency trends for critical endpoints
   ●​    Cache hit rate trends
   ●​    Queue processing performance
   ●​    Error budget consumption (see Section 313)

Pre-Release Review Before every production release, the team SHALL execute:

   ●​    Full load test suite (see Section 330)
   ●​    Bundle size audit
   ●​    Database slow query report
   ●​    AI token consumption report




333. Performance Checklist
Before completing any implementation, the engineer SHALL verify:


  None
  ✓ All new API endpoints meet latency budgets (tested under load).
  ✓ All new database queries use appropriate indexes.
  ✓ No N+1 query patterns introduced.
  ✓ No unbounded collection queries introduced.
  ✓ Caching applied where appropriate.
  ✓ Cache invalidation implemented for all cached data that is
  modified.
  ✓ Cache keys include tenant isolation.
  ✓ Frontend components do not perform expensive operations in the
  render cycle.
  ✓ Lists exceeding 50 items use virtualization.
  ✓ Images are lazy-loaded where appropriate.
  ✓ Bundle size within limits.
  ✓ Memory usage is bounded and no leak patterns introduced.
  ✓ Background job duration within budget.
  ✓ AI inference is asynchronous or streamed where possible.
  ✓ Load test results confirm no regressions.


If any requirement fails, the implementation SHALL be revised before completion.




334. End of Part XV
Performance is not something added to Wumi after it is built. Performance is part of what Wumi
is.

A healthcare operating system must be fast because the people using it are caring for other
people. Every second saved in a workflow is a second that a nurse can spend with a patient.
Every millisecond of latency eliminated from a screen transition is friction removed from care
delivery.

This is why performance is a patient care issue. This is why performance is governed by a
Constitution.

Every engineer building Wumi SHALL internalize this. Speed is not a feature. Speed is respect
for the people Wumi exists to serve.




Appendix: Roadmap for Phase 2–4
The Engineering Constitution governs how Wumi is built. The following phases define what gets
built next.




Phase 2 — Engineering Specifications

These are implementation-level documents that operationalize the Engineering Constitution.
Each specification translates constitutional principles into actionable engineering contracts.

   1.​ Domain Model Specification — Every entity, its attributes, relationships, constraints,
       and lifecycle states across the entire Wumi domain.
   2.​ Module Specification — Every module's boundaries, responsibilities, public contracts,
       owned entities, and dependency rules.
   3.​ Workflow Specification — Every hospital workflow modeled end-to-end, including
       actors, triggers, steps, branching conditions, and outcomes.
   4.​ Repository Decision Matrix — Documented decisions for every repository, package,
       and shared library in the monorepo.
   5.​ Data Lifecycle Standard — How data is created, versioned, archived, retained, and
       deleted across every entity type.
   6.​ Identity & Permission Specification — Every role, every permission, every access
       rule, and every permission evaluation path.
   7.​ Workflow UX Specification — The interaction design rules that govern how users
       navigate, complete, and recover from every workflow.
   8.​ Workflow Catalog — A complete registry of every workflow in the system, its status, its
       owner, and its current specification version.
   9.​ Observability Playbooks — Runbooks, alert definitions, and dashboard specifications
       that operationalize Part XIV.
   10.​Performance Playbooks — Load test scripts, benchmark baselines, and optimization
       guides that operationalize Part XV.




Phase 3 — Build Guides for Claude Code

These are the day-to-day engineering references that Claude Code and human engineers use
during implementation.

   ●​ Project Build Guide — How to set up, run, and navigate the Wumi codebase from
      scratch.
   ●​ Coding Standards — Naming conventions, code style, file organization, and review
      expectations.
   ●​ UI Build Guide — How to build frontend screens using the Wumi design system and
      component library.
   ●​ Backend Build Guide — How to implement services, modules, domain logic, and
      repositories.
   ●​ Database Build Guide — How to model entities, write migrations, and implement
      queries correctly.
   ●​ API Build Guide — How to implement API routes, validation, error handling, and
      documentation.
   ●​ AI Build Guide — How to integrate AI features, manage prompts, handle confidence
      scores, and audit AI actions.
   ●​ Automation Build Guide — How to build background jobs, scheduled tasks, and
      event-driven workflows.
   ●​ Testing Guide — How to write unit tests, integration tests, and end-to-end tests for
      every layer.
   ●​ Deployment Guide — How to build, deploy, and release Wumi across environments.




Phase 4 — Product Specifications
These documents define what Wumi does in clinical and operational detail. Each specification
covers the full scope of one product module.

   ●​   Patient Module
   ●​   Appointment Module
   ●​   Consultation Module
   ●​   Electronic Medical Record (EMR)
   ●​   Admission & Discharge
   ●​   Billing & Invoicing
   ●​   Pharmacy
   ●​   Laboratory
   ●​   Radiology
   ●​   Inventory & Supply
   ●​   Human Resources
   ●​   Analytics & Reporting
   ●​   CEO & Executive Dashboard
   ●​   AI Copilot
   ●​   Automation Engine
   ●​   Notification System
   ●​   Configuration & Settings
   ●​   Multi-Tenant Administration
   ●​   Audit & Compliance Center



End of Addendum — Part XIV & Part XV Wumi Engineering Constitution — Version 1.0
Addendum
