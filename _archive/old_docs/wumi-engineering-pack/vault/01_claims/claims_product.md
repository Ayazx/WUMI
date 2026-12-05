# Product Capability Claims

Extracted from product/investor-list documents. Status reflects what each source doc says about itself. Sources abbreviated: PES = Wumi Product Experience Specification v1; PC = Wumi Product Constitution; EC = Wumi Engineering Constitution v1.01; DEP = WUMI Domain Event Platform Specification v1.01; P234 = Domain Model Specification / Phase 2,3,4 (incl. 19 module specs + build guides).

## What is built today (per docs)

| # | Claim | Source Doc | Status in doc (built/planned) |
|---|-------|-----------|-------------------------------|
| 1 | Three Layer 1 features live in front of "a handful of friend-clinics" (missed-call recovery, cancellation/slot refill, intake links) | PES §scope note | Built (MVP, small pilot) |
| 2 | Missed-call flow: automated callback/booking-link message sent within seconds of an unanswered call; escalates to receptionist only if patient doesn't respond within a window | PES Part 4; PC §10 | Built |
| 3 | Cancellation flow: freed slot auto-offered to next waitlist person; falls back to visible gap for receptionist if unaccepted ("never worse than status quo") | PES Part 4 | Built |
| 4 | Intake flow: pre-visit link sent; incomplete intake near visit becomes reminder item for receptionist | PES Part 4 | Built |
| 5 | Owner sees weekly outcome totals (calls recovered, slots refilled); receptionist sees only unresolved "residue queue"; resolved history hidden by default but retained/queryable for pilot tracking | PES Parts 3, 9 | Built |
| 6 | Roles live today: Clinic owner + Receptionist (real); Doctor present only as passive bystander at MVP stage | PES Part 2 | Built (owner/recep), Doctor = bystander |
| 7 | AI invisible-on-success design: automated messages read as clinic's own; human-fallback items framed honestly as "what system couldn't resolve" | PES Part 5 | Built (design principle governing live features) |
| 8 | Value-before-implementation promise: ROI numbers appear without traditional HMIS weeks-long configuration onboarding | PES Part 6 | Built (claimed as experiential bet) |
| 9 | Company infrastructure exists: Google Workspace org wumihealth.com with user provisioning (bhatti@wumihealth.com) — note: doc contains a plaintext password, should be rotated/redacted before sharing | Users GW / Add new users.extract.md | Built (ops artifact) |

## Planned / specified but not built

| # | Claim | Source Doc | Status in doc (built/planned) |
|---|-------|-----------|-------------------------------|
| 10 | Layer roadmap: L1 coordination → L2 schedule/EMR view → L3 ambient documentation + clinical records → L4 billing/claims scrubbing → L5 analytics/network/hospital leadership | PES; EC appendix | Planned (Phases 2–5) |
| 11 | Administrator/practice-manager role becomes natural owner of schedule/EMR view from Phase 2+ | PES Part 2 | Planned |
| 12 | Ambient documentation (Phase 3): AI drafts clinical notes requiring human approval; doctor becomes most demanding daily user | PES Parts 2, 5 | Planned, "doesn't exist yet and shouldn't be designed prematurely" |
| 13 | Claims scrubbing (Phase 4): flagged claims surface like residue queue, same resolution pattern as scheduling | PES Part 8 | Planned |
| 14 | Approval boundary: AI acts autonomously only on coordination tasks w/o clinical/financial consequence (L1); AI drafts + human approves anything clinical/financial (L3+) | PES Part 5; PC Principle 6; P234 Spec 14 | Governing principle; L3+ portion planned |
| 15 | Timeline/case-history view becomes necessary at Layer 3 clinical continuity; queue model correct only for L1–L2 | PES Part 10 | Planned |
| 16 | Hospital Platform (Stage 2) & cross-party Healthcare OS trust layer (Stage 3): same resolution logic settling transactions between parties who never touch the product directly | PES Part 11 | Visionary / anticipated |
| 17 | Positioning: "Wumi is the operating system healthcare runs on" — explicitly NOT an EMR, HMIS, scheduling app, billing platform, or AI scribe (those are modules) | PC §1; EC Definition of Wumi | Positioning claim |
| 18 | Three Core Systems architecture: System of Record (patients/doctors/orders/results), System of Operations (appointments/queues/scheduling/tasks/notifications), System of Intelligence (AI/automation/predictions/decision support) | PC §14 | Architectural framework |
| 19 | Non-negotiables: no duplicate patient records ever; doctors never do repetitive admin work; AI never replaces clinical judgment; every workflow auditable; every action has an owner | PC §15 | Governing rules |
| 20 | Automation lifecycle standard: event → context → automatic resolution attempt → success or human escalation → audit | PC §10 | Standard |
| 21 | Modular Monolith architecture mandated during MVP and Prototype stages (no microservices yet) | EC §III | Mandated current architecture |
| 22 | Scale assumptions baked into architecture: multiple hospitals, multiple countries, millions of patients, thousands of concurrent users | EC Engineering Values | Design assumption |
| 23 | Domain Event Platform: canonical communication between bounded contexts; Draft RFC status; in-process dispatcher for MVP (no Kafka/NATS/RabbitMQ); Domain Events not full Event Sourcing; replayable, immutable, tenant-aware events | DEP §§1–6 | Draft RFC / planned |
| 24 | Event taxonomy across 10 domains defined (Patient, Appointment, Consultation, Lab, Radiology, Billing/Invoice, Pharmacy/MedicationOrder, Inventory, Hospital, Document) with named canonical events per aggregate | DEP §9 | Specified (planned) |
| 25 | 16 future subsystems listed that SHALL communicate via domain events (Patient Mgmt … AI Copilot, Notification Services, Executive Dashboards, Workflow Automation) | DEP §1.1 | Planned subsystem list |
| 26 | Full domain model spec: 14 domains, UUID PKs, audit columns, soft delete, multi-tenancy via organization_id; ER summary incl. AuditLog and AIExecutionLog entities | P234 (Domain Model Spec) | Specification (planned build) |
| 27 | 14 immutable system roles seeded: SUPER_ADMIN, HOSPITAL_ADMIN, DOCTOR, NURSE, RECEPTIONIST, PHARMACIST, LAB_TECHNICIAN, RADIOLOGIST, BILLING_OFFICER, CASHIER, INVENTORY_MANAGER, HR_MANAGER, DEPARTMENT_HEAD, CEO; granular permissions model | P234 Domain 1 | Specified (planned) |
| 28 | Subscription tiers defined: STARTER / PROFESSIONAL / ENTERPRISE with expiry tracking on Organization entity | P234 Domain 1 | Specified (pricing model implied) |
| 29 | 19 module product specs fully written out (Patient, Appointment, Consultation, EMR, Admission & Discharge, Billing & Invoicing, Pharmacy, Laboratory, Radiology, Inventory & Supply, HR, Analytics & Reporting, CEO & Executive Dashboard, AI Copilot, Automation Engine, Notification System, Configuration & Settings, Multi-Tenant Administration, Audit & Compliance Center) | P234 Phase 4 | Specifications complete; software NOT built |
| 30 | Patient module claims: deterministic auto-generated immutable MRN; automatic duplicate detection (score >0.8 flags potential duplicate + merge suggestion); single active primary insurance rule; LIFE_THREATENING allergy triggers UI banner | P234 Spec 1 | Specified (planned) |
| 31 | EMR module: longitudinal read-only view of complete clinical history; finalized documents immutable; critical labs always highlighted; PDF export; target document retrieval <400 ms P95 | P234 Spec 4 | Specified (performance targets, not measured) |
| 32 | AI Copilot module: sidebar assistant for summarization/Q&A/discharge-summary drafts/diagnosis-code suggestion/drug-interaction check; suggest-only (never writes without explicit human confirmation); confidence score required, banner if <70%; all interactions immutable audit records; target latency <3 s P95 | P234 Spec 14 | Specified (planned); RAG + multimodal listed as open questions |
| 33 | Tech stack chosen in build guide: Node.js v22 LTS, pnpm monorepo, Docker, PostgreSQL/Prisma-style schema, Redis, MQTT, JWT auth, AWS S3, Anthropic API key (Claude), SendGrid SMTP, WhatsApp API, Sentry | P234 Phase 3 Guide 1 | Build guide written (implementation-level plan) |
| 34 | Roadmap documents enumerated as the plan of record: Phase 2 engineering specs (10 docs), Phase 3 build guides (10 guides), Phase 4 product specs (19 modules) | EC Appendix | Documentation roadmap |

## Deck-risk flags

- Docs are unusually explicit that the multi-role, multi-module platform does NOT exist yet (PES scope note). Any deck claim beyond "3 automation features piloting with friend-clinics" contradicts source docs.
- All performance numbers (<400ms, <3s) and duplicate-detection thresholds are spec targets, never measured results.
- "Government partnerships secured" appears only inside investor-outreach email templates (Target Angel DB), not in any product doc — verify traction claims separately.
- Market framing in angel DB: Pakistan = 240M people, $12B health expenditure, "0% digitization" — sourced to outreach copy, needs citation before deck use.
