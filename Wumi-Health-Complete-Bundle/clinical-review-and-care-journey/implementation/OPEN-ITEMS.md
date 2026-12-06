# Open requirements and external dependencies

The traceability matrix records what shipped, what was exercised and what still requires implementation or external approval.

| Area | What remains |
|---|---|
| Symptom routing and urgent care | Approved localized routing and emergency protocols, verified clinical coverage, urgent escalation simulation across patient/provider devices, validated ED acuity workflow and emergency external handoff. |
| Patient onboarding and coordination | Complete integrated account recovery, consent revocation and proxy transitions across organizations, at-home intake matching, cross-client scheduling parity, downtime identity reconciliation, and patient-facing guidance and comprehension checks. |
| Clinical documentation | Field wording and conditional scope review by specialty owners, fuller pediatric and telehealth-specific flows, approved local terminology and coverage for nurse/admin completion, broader safe copy-forward and cold-tier structured archival support. |
| Lab | Performing-lab approved analyzer, method/specimen, reference intervals, decision limits and critical limits. Partner interfaces, corrected/re-release parity and bounded patient/provider/native printing and exchange checks. Legacy reports still need explicit validation by the originating lab. |
| Pharmacy | Authorized, maintained DRAP and other product snapshots, local rules for restricted orders and substitution, verified stock/lot/expiry feeds and full partial fill, return, substitution and reconciliation workflows. |
| Dentistry | Comprehensive adult/pediatric exam protocol and native parity, validated external imaging and scribe flows, and full operational follow-up/recall outcomes. |
| Hospital and ED | Inpatient bed/episode operations establish a core workflow. ED acuity, external transfer, shift handoff, medication administration, discharge medication reconciliation, and downtime and partner synchronization remain open. |
| Allied care | Credentialed discipline templates and instruments, referral coordination, advanced progress/outcome measures, authorization and billing, and native editing parity. |
| WhatsApp and voice | Production Meta sender/consent configuration, mandatory integration credentials and Calling API entitlement, real voice runtime, reliable staffed handoff and signed-in action coverage. Synthetic HTTP adapter tests are not call or delivery verification. |
| Clinical and operational automation | Remaining contracts include narrower and open-loop workflows. Closed operational assignments from note fields, external partner event reconciliation, and schedules for lost handoffs still need coverage. |
| Quality, performance and exchange | Private clinical outcome and patient-experience measures with approved denominators, sample rules and audit. Device and network performance, WCAG across every role, verified FHIR partner profiles and protocol compatibility. Existing output represents measured local cases only. |
| Deployment policy | Regulatory and clinical protocol review for the intended facility and patient population, data licensing, professional scope, local permissions and named clinical and operations owners. |
