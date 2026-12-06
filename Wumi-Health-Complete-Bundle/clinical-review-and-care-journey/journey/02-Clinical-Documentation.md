# Clinical documentation design pack

Proposed for review by practising clinicians, nurses, dentists and clinical informaticians. The notes and people are synthetic. The field lists describe documentation design. Clinical examination and treatment protocols remain under specialty and facility governance.

## Read the field tables

Every field inherits an encounter and organization ID, actor and role, source, effective and recorded time, and template version. Measurements also carry method/device context when material. Imported or patient-entered data retain original provenance. The verifying person and time are appended. Prior values have a date and are visibly separate from current observations. Editing a signed record produces a linked amendment. Draft autosave preserves version and ownership and must visibly resolve concurrency conflicts.

**States.** No entry means no data was entered. Use **unknown**, **declined**, **unavailable**, **deferred** or **not indicated** where meaningful. Use **not examined** and **limited** for examination scope. Explicit negative and normal statements require intentional entry and provenance. Fields must not turn an entire section normal. For relevant deferred items record a reason, owner and conditional follow-up. “No known allergy” is a separately confirmed state. Staff may record their own attributable observations. A patient or staff contribution does not acquire clinician verification simply because it appears in the note.

**Rules.** R = required for the applicable workflow or selected task, C = conditional, S = suggested, O = optional. Hiding a field does not generate a default value. Requirements are approved per setting. In an emergency, allow the local provisional identity or downtime pathway. P = patient or proxy, D = desk, N = nurse or authorized intake, Cn = authorized clinician, Dt = dentist or authorized dental role as applicable. Signing remains role-controlled. Output destinations below are design mappings to review with the FHIR implementation lead, rather than a conformance claim.

**Source keys.** E/M = CMS office documentation, ID = ASTP/ONC patient identification, MATCH = AHRQ medication reconciliation, ADA-D = American Diabetes Association evaluation, BF = AAP Bright Futures preventive visits, TH = HHS telehealth preparation, EX = Stanford Medicine physical exam teaching, SDM = NICE shared decision-making, DENT = AAPD recordkeeping with pediatric scope, PER = American Academy of Periodontology. The evidence register records links, context, and validation owners.

## 1 · First visit and patient profile

**Screen**
```text
Nadia A. • verified at reception • First visit • Urdu preferred
PROFILE REVIEW           Source and age              Action
Contact / communication  Patient, today             Verify
Medicines                 Patient report, today      Reconcile
Allergies                 Unknown                    Ask and document
Prior visits              No records in this scope   Open permitted chart
Health history            Patient entry incomplete   Continue visit / review
```

| Label · type and example | Why and source | When and decision | Actor and verification | Absence, source and record output |
|---|---|---|---|---|
| Legal / registered name · text, Nadia A. | Avoid wrong record · ID | R for verified registration | P/D supply and D verifies | Provisional ID during urgent fallback; Patient identity |
| Date of birth / estimated age · date or qualified estimate | Identity and applicable template · ID/BF | R under local identity policy or documented provisional reason | P/D then D verifies | Unknown/estimated differentiated; Patient |
| Contact method / verified destination · list + contact | Safe communication · ID | C for communication and account recovery | P supplies, verification service confirms | Unverified stays separate from outreach consent; Patient ContactPoint |
| Preferred name / language / interpreter · repeatable text/code | Understanding and access · SDM | S unless communication barrier demands an action | P/D/N capture, Cn reconfirms clinically | Declined or unknown. Display preference and interpreter use separately |
| Caregiver or proxy · relationship, authority, scope, expiry | Route decisions to the right person · ID/BF | C when acting for another person | D and authorized verifier, Cn rechecks when needed | Pending/denied authority; RelatedPerson plus verification record |
| Consent to share · scope, party, purpose, start/end | Safe access · ID | R where consent is the lawful basis for scoped exchange | P or authorized proxy, policy rules | No grant, limited grant or revoke. Document basis and scope per policy; Consent |
| Current conditions and prior surgery · repeatable coded + narrative, source year | Context and risk · E/M/ADA-D | S at first clinically relevant review; C for decision relevance | P/N capture, Cn reconciles | Uncertain or externally reported; Condition/Procedure or attributed history |
| Relevant family history · relative, issue, age band if useful | Inherited/contextual risk · ADA-D/BF | C on relevant assessment | P → Cn | Unknown or not pertinent; family history |
| Relevant social and functional context · text/code | Care feasibility · BF/SDM | C by clinical need and privacy | P/N → Cn | Declined or deferred; scoped observation/social history |
| Medication taken · ingredient/product, strength, form, actual regimen, last use if relevant | Detect discrepancy · MATCH | S initially, R review for specific medication decisions under local policy | P/N collect, Cn or pharmacist reconciles | Unknown, stopped or discrepancy documented; medication statement |
| Allergy and reaction · substance/class, reaction, certainty, severity if known | Decide safely · MATCH | R review state for prescribing per policy | P/N collect, Cn verifies/reconciles | Explicit no known vs unknown distinct; AllergyIntolerance |
| Relevant baseline measure · numeric/type/unit, date and source | Trend comparison · ADA-D | C where appropriate | P/N collect, Cn reviews | Missing or outdated; observation, visibly not today's reading |

**Filled example.** Nadia reports no regular prescription medicine, recalls a prior medication but cannot provide the name, and prefers Urdu explanation. Reception verifies identity and communication channel. Nurse checks preferred communication. Clinician records medication identity unresolved and clarifies the allergy state directly. The portal and clinician chart both distinguish what the patient entered and what staff confirmed. **Do not require** a full family history to open an acute visit. **Sign-off** with privacy, nursing and medical leads on identifier alternatives, provisional identities, age/proxy rules and the reconciliation owner.

## 2 · History-taking templates

**Screen**
```text
Visit reason   [ Cough for 5 days                    ]
History       [ Onset and course ][ Impact and goals ]
Pertinent positives / negatives  [ add assessed item ]
Targeted review of systems       [ Respiratory ] [ + ]
Relevant context                 [ Medicines ][ Exposure and risk ]
Patient narrative [show]      Prior copied information [review]
```

| Label · type and example | Why and source | When and decision | Actor and verification | Absence, source and record output |
|---|---|---|---|---|
| “What brought you in today?” · narrative, “cough for five days” | Preserve patient goal · E/M/SDM | R for ordinary clinical encounter, provisional when unavailable | P or proxy reports, Cn confirms | Preserve original wording and edited clinical summary; reason and history narrative |
| Onset · date/relative duration; course · improving/stable/worsening/fluctuating | Clarify timeline · E/M | S for symptoms, C as clinically relevant | P → Cn | Approximate, unknown or variable; HPI narrative and timeline |
| Location/laterality and character · coded/text, right posterior tooth pain | Target evaluation · E/M/DENT | C for concern | P reports, Cn or Dt confirms description | Unknown site distinct from bilateral; HPI |
| Severity or impact · optional scale and functional narrative, disturbed sleep | Assess relevance and response · SDM | C when useful | P → Cn | Declined or unable; HPI with scale source |
| Pattern, triggers and relieving factors · narrative/list | Compare plausible causes and response · E/M | C by complaint | P → Cn | No factor identified only after asking; HPI |
| Associated symptoms · item with present/denied/uncertain/not asked | Capture pertinent evidence · E/M | C by approved pathway | P reports, Cn confirms | Each answer scoped to question and encounter; HPI/ROS |
| Targeted review of systems · system, prompted item and response | Higher specificity and fewer blanket claims · E/M | C for differential or protocol | Cn asks/records or reviews patient input | No blanket all-negative entry; ROS |
| Prior episodes and actions · dates, treatments and response if known | Protect against duplicate work · E/M/MATCH | C if material | P + prior chart, Cn reconciles | External or inconclusive explicitly labeled; HPI |
| Pertinent context · patient medications, exposures, travel or risk factors as appropriate | Clinical context · E/M | C by concern and applicable pathway | P/N collect, Cn reviews | Declined, unknown or scope limited; scoped history |
| Patient's priority · narrative, “need to sleep comfortably” | Shared plan · SDM | S for consultation | P → Cn | Can decline or defer; goal and care plan |
| Relevant prior result · link, method/time, why suitable or not | Interpret longitudinal evidence · ADA-D/SAFER-LAB | C when informing decision | Cn selects and evaluates | Unavailable or incompatible clearly stated; linked evidence and note |

### Specialty and modality examples

| Template | Example filled content | Conditional controls and clinical approval |
|---|---|---|
| Acute GP | “Five days of cough, more frequent at night, disrupted sleep. Patient denied shortness of breath when asked. Trigger uncertain.” | Focused ROS and relevant exam; no blanket neurologic review. GP lead validates complaint triggers, safety constraints and wording. |
| Chronic follow-up | “Here to review diabetes care. Recent medicines reviewed with patient; one outside item remains unidentified. Discussed home readings and patient's stated difficulty with evening schedule. Prior HbA1c date and source visible.” | ADA-D supports comprehensive evaluation and periodic review applicable to diabetes. Approve frequency and context per population. Outside data retain dates. |
| Pediatric | “Parent reports two days of ear discomfort, child indicates right side. School attendance and oral intake discussed; caregiver relationship verified. Child's account recorded separately from caregiver report.” | BF preventive schedule only for appropriate preventive visit and age. Do not expose sensitive adolescent fields to the wrong proxy. Pediatric lead approves caregiver, developmental and privacy prompts. |
| Telehealth | “Patient confirms current location and callback contact. Remote account of symptoms captured. Connection interrupted during video. Examination limitations recorded and next assessment route agreed.” | C for location, modality, privacy, alternate contact and escalation per policy. No hands-on findings derived from video. Telehealth lead approves disconnection protocol. |
| Dental focused | “Patient localizes discomfort to lower right; worse when biting. Date of onset approximate. Dental and relevant medical history and allergies reviewed.” | Tooth identification confirmed by assessment, not inferred from patient location. Dental lead approves imaging, consent and examination prompts. |

**Do not require** a travel history or full ROS in every visit. **Sign-off** with general practice and specialty leads on triggered questions, red flags, field suppression, uncertainty and accessibility, and test that symptoms and denials cannot become diagnoses through autocomplete.

## 3 · General and system-specific examination

**Screen**
```text
Examination    [ In person ▼ ]   Performed by Dr. S.
[ General ] [ Respiratory ● ] [ Cardiovascular ] [ + system ]
General       [ Appearance ] [ Observed distress / limitations ]
Vitals        98% SpO2, room air • measured 09:24 • Nurse Q. [Review]
Respiratory   [ Work of breathing ] [ Auscultation ] [ Site / side ]
Scope         [ Performed ▼ ]   [ Limitations / deferred items ]
```

When a module opens, show empty inputs. Mark only selected findings. A clinician can report a limited exam at system or maneuver level. Report measured, observed, palpated, auscultated, patient-assisted and physically not examined separately where relevant. For children, select age-appropriate fields and measurement context. A validated device or reference protocol determines data quality and interpretation.

| Label · exact input and example | Why and source | When and decision | Actor and verification | Absence, provenance and record output |
|---|---|---|---|---|
| Examination scope and modality · in person/video/phone, focused/limited | Prevent false attribution · EX/TH | R when documenting an exam | Cn | Select not performed with reason if relevant; exam header |
| General appearance · narrative/coded observed finding, alert and speaking comfortably | Record actual observation · EX | S in relevant encounters | Cn/N observe as authorized, Cn signs encounter | Unavailable or not examined; general exam narrative |
| Work of breathing / acute distress · selected observed feature and scope | Inform acuity · EX | C for relevant exam | Cn/N within scope | No inferred finding from audio alone; general exam and observation |
| Hydration, perfusion and colour · exact observed sign, site and method | Preserve observation and contextualize acuity · EX | C when relevant, e.g. hydration or peripheral circulation assessed | Cn/N within scope | Observed pallor, cyanosis or delayed refill only if assessed. Describe site and measurement if taken; general exam |
| Peripheral swelling / lymph nodes · assessed location, side and characteristics | Localize a general or focused finding · EX | C for relevant concern, e.g. edema or cervical nodes | Cn | Not assessed, unknown location or limited examination explicit; general or system exam |
| BP · systolic/diastolic mmHg, arm, position, cuff/context, repeat link | Interpret comparable readings · ADA-D/USPSTF screening | C when indicated; require both for a complete reading | N/Cn capture; Cn reviews | Unable or artifact reason; Observation component pair |
| Pulse · beats/min, method and rhythm when examined | Interpret vitals · EX | C | N/Cn | Record measured versus assessed rhythm separately; Observation |
| Respiratory rate · breaths/min, counting context | Record measurement · EX | C | N/Cn | Unknown/unavailable; Observation |
| Temperature · °C (or approved source unit), route/site | Compare measured results · EX | C | N/Cn | Unavailable or device issue; Observation |
| Oxygen saturation · %, room air or device and oxygen support context | Interpret oxygenation · EX | C | N/Cn | Poor signal or not measured; Observation |
| Height, weight and calculated BMI · cm, kg, kg/m²; measured/reported; linked inputs | Track where useful · ADA-D/BF | C by setting, age and care purpose | N/Cn, calculation only from reviewed compatible data | Never fill from stale or missing input; Observations with derived provenance |
| Respiratory · effort; symmetric expansion if assessed; sounds, side and zone, e.g. right base finding | Localize and communicate findings · EX pulmonary | C for relevant exam | Cn | Document limitations by maneuver and zone; exam findings/narrative |
| Cardiovascular · rate/rhythm, sounds, murmur site/timing if examined, pulses/edema with site and laterality | Direct follow-up and comparisons · EX | C | Cn | “Not auscultated” distinct from absent murmur; exam findings |
| Abdominal · appearance, quadrant tenderness, guarding and relevant assessed maneuvers | Localize findings · EX | C | Cn | Explicitly limited or not examined; exam findings |
| Neurological · mental status, selected cranial, motor, sensory, gait or coordination items with side/region and scale where used | Preserve scope and findings · EX | C, focused by concern | Cn | “Gait not tested” remains visible; exam findings |
| Musculoskeletal · joint/site, side, tenderness, swelling, movement active/passive, range in degrees if measured | Document site and change · EX | C | Cn | Limited by pain or not assessed; exam findings |
| Skin · site, size with units, morphology, distribution, and linked approved image if relevant | Track an observed lesion · EX | C | Cn | Attachment consent and visibility; exam findings and protected media |
| Head and neck / HEENT · relevant organ, side, examined structure and actual finding | Capture focused result without asserting exam of the entire system · EX | C | Cn/Dt within scope | Unable to visualize or limited, explicitly; exam findings |
| Specialty module · defined name, selected finding and local approved scales | Discipline-specific work · BF/PER/EX | C for applicable specialty | Authorized practitioner | No extra module populated by default; appropriate specialty observation |
| Sensitive exam consent and chaperone · decision, offer/accept/decline, presence and role, scope | Respect and provenance · local policy / SDM | C according to procedure and local rules | Cn confirms, record staff role | Deferred or declined with outcome if relevant; protected note |
| Exam limitations · narrative or coded reason, item affected | Reliable interpretation · TH/EX | C when a material limit exists | Cn | Label person, modality, time and reason; exam and plan |

**Filled example.** General appearance observed in person. Nurse recorded oxygen saturation 98% on room air at 09:24 in the fictitious encounter. Clinician documented comfortable speech and no visible increased work of breathing on exam. Auscultation was performed over the assessed posterior fields and recorded as clear. The clinician did not infer anything about the unassessed fields. Gait and abdominal exam were not performed. **Do not require** BMI or a full neurological exam for the sample visit absent an indication. **Sign-off** with nursing, GP and specialty leads on measurement technique, reference sources, required safety-readiness checks and per-module wording.

## 4 · General practice note and plan

**Screen**
```text
Consult • A-E1     Draft v3     [ Compare changes ] [ Review to sign ]
History | Exam | Assessment | Advice | Orders | Follow-up
Orders  [ prescription ] [ lab ] [ referral ]     # each has own status
Plan owner [ Dr. S. ]   Review by [ selected date ]   Patient copy [ preview ]
```

| Label · input | Why and source | When and decision | Actor and verification | Absence and output |
|---|---|---|---|---|
| Clinical assessment · condition or symptom, certainty, narrative rationale | Explain care decisions · E/M | R for signed clinical encounter, allow reason when incomplete | Cn signs | Provisional remains provisional; assessment and Condition where supported |
| Advice discussed · diet/activity, self-care or other advice and patient preference | Communicate agreed actions · SDM | C when advice given | Cn confirms | Record declined or deferred if relevant; note and patient-facing summary |
| Medication order · precise product or generic intent, dose and unit, route, timing, duration, quantity and substitution conditions | Safe documented order · MATCH/ISMP | C when prescribing; fields required as applicable to order type | Authorized prescriber | Order absent when none indicated, unavailable catalogs clearly flagged; MedicationRequest |
| Lab or diagnostic order · verified local orderable, indication, priority and relevant collection context | Correct test and handoff · SAFER-LAB/LOINC | C when ordered | Cn signs; lab accepts under policy | Pending/declined distinct; ServiceRequest |
| Referral · purpose, priority, target, shared evidence, response owner | Continuity · SAFER-COMM | C when required | Cn signs, coordinator manages | Unassigned tasks visible; ServiceRequest and tracked task |
| Return precautions and understanding · plain-language instructions, modality, comprehension as appropriate | Support action and escalation · SDM | C when relevant | Cn can delegate explanation, records responsible party | Delivery and comprehension distinct; instructions and follow-up |
| Follow-up owner and timeframe · named role/team, dated or conditional action | Prevent missed closure · SAFER-LAB/COMM | R for outstanding actionable work | Cn assigns, receiving role acknowledges | Open, overdue, completed or explicit closed disposition; Task/CarePlan |
| Sign and amend · actor/time, facility, version, rationale for later correction | Record integrity · SAFER | R on signature or amendment | Cn signs exact version | Failed signature status remains draft; signed document and Provenance |

**Annotated blank note**

- **Reason and history** — patient wording, relevant timeline and ROS, labelled source and reconciliation.
- **Objective** — current measurements with context and systems actually examined, plus material limitations.
- **Assessment** — the indication and clinical impression with certainty and supporting findings.
- **Plan** — relevant advice, patient preferences, signed orders or documented deferral, and time-bounded follow-up.
- **Signature** — author, facility, encounter and time, committed version, patient instruction version and actionable tasks.

**Signed synthetic GP note A-E1, version 1.** Nadia A., verified at reception, first visit. Patient reports cough for five days, more noticeable at night and affecting sleep. Denied shortness of breath on focused history. No regular prescription medicines reported. One historical medicine could not be identified. Reviewed allergy history with patient, prior record unavailable. In-person general and respiratory exam. Patient speaking comfortably with no observed increased work of breathing. Clinician documented clear breath sounds over assessed posterior fields. Nurse recorded SpO₂ 98% on room air. Assessment documented as cough with etiology uncertain. Clinician discussed symptom monitoring, agreed follow-up and reviewed return precautions. No lab, referral or prescription issued at this encounter. Follow-up assigned to clinic nursing desk if symptoms persist by the agreed review date, with a named covering clinician. Synthetic electronic signature — Dr. S., A-Clinic, 09:45 local, v1.

**Signed synthetic cross-facility note C-E1, version 1.** Mariam S., chronic follow-up. Patient's goal is to simplify a regimen that is difficult to follow after a shift change. Reports variable adherence, with no adverse effects volunteered on targeted review. Reconciled active list with the patient, one outside item remains unidentified. No known medication allergy reported after direct review in the synthetic visit. Nurse recorded sitting BP 128/78 mmHg with documented cuff context. Clinician assessed general appearance and discussed home records. Foot exam deferred by agreement to the arranged review, with the reason and owner recorded. Prior HbA1c dated 12 May appears from C-Outside Lab; the clinic cannot verify the original method and does not compare it as a reliable trend. Assessment documents established type 2 diabetes, with current control to be reassessed and medication reconciliation pending. Discussed routine, barriers, agreed follow-up and return precautions. Ordered HbA1c using the receiving lab's approved catalog and sent an authorized pharmacy renewal C-RX1 through its linked structured prescription record. Confirm unresolved medicine identity before interpreting medication discrepancies. Follow-up owner is Dr. H. or covering clinician within the clinic-approved window after release. Referral C-REF1 requests a written response, with the referral coordinator assigned to chase any overdue response. Patient explained the follow-up plan back in their own words. Synthetic electronic signature — Dr. H., C-Clinic, v1. **Amendment v2** — recorded at later time with reason, identifies correction to provenance of an outside report and retains the prior signed wording. Example review note explicitly disagrees with a prior working assumption and documents new evidence. Copy-forward of an existing medication lists the original date and labels whether Dr. H. reconfirmed it today.

**Do not require** an order simply because a plan contains an orders section. **Sign-off** with clinical governance on hard stops, signed correction workflows, distinct clinical/staff and patient-facing versions, and whether recipients can find the latest authorized report and active plan reliably.

## 5 · Dental note and treatment workflow

**Screen**
```text
Dental visit    [ Focused ▼ ]       [ Adult dentition ]
Tooth 46 (FDI)  [ Surfaces ][ Existing work ][ Findings ]
[ Periodontal chart ]   [ Attach approved image / interpretation ]
Options  →  Consent  →  Treatment stage  →  Chair and lab case  →  Recall
Clinical plan approval and financial estimate acceptance appear separately.
```

| Label · input and example | Why and source | When and decision | Actor and verification | Absence and record output |
|---|---|---|---|---|
| Dental reason and pain history · narrative, site and provenance | Focus the exam · DENT | R reason, C remainder per concern | P → Dt | Uncertain localization retained; history |
| Relevant medical conditions, medicines and reactions · reconciled summary | Assess care safety · DENT/MATCH | R review where indicated before procedure | Dental team collects, Dt verifies | Explicit unknown/needs clarification; linked history |
| Dentition, tooth ID and display notation · primary/permanent/mixed, stable identity, FDI/user locale | Prevent wrong tooth · DENT | R when tooth-specific | Dt verifies | Uncertain or unexamined distinct from missing/unerupted; odontogram |
| Tooth surface and observation · coded/narrative, e.g. 46 occlusal restoration | Document affected site precisely · DENT | C per assessed tooth | Dt/authorized dental team | Preserve observation time and source; tooth finding |
| Periodontal measurements · site, depth/recession in mm, bleeding and relevant additional tests | Assess periodontal status · PER | C for applicable exam; defined site set approved by lead | Authorized examiner; Dt clinical sign-off | Site-level not examined, not applicable or limited; periodontal chart |
| Imaging indication and interpretation · study link and assessment | Retain reason and authorized interpretation · DENT | C where indicated | Dt | Not taken or inaccessible explicit; linked external artifact |
| Assessment and treatment options · site, diagnosis certainty, options/alternatives, decision | Shared clinical decision · DENT/SDM | R for relevant signed plan | Dt | Deferred choice and reason; signed plan |
| Informed consent · scope, authority, status and date, version referenced | Establish agreement · DENT | R before procedures requiring it | Dt with authorized patient/proxy | Refusal or defer preserved; secure consent artifact |
| Estimate acceptance and stage · separate financial and clinical state, chair, responsible provider | Coordinate work · DENT | C for multi-stage or financial agreement | Billing/desk manage operational state, Dt clinical decision | Approved estimate does not mark procedure completed; plan and invoice |
| Lab case · stage, receiving lab, due date, dispatch/receipt and remake state | Close handoff | C for external fabrication | Dental liaison/tech, Dt verifies clinical fit | Delayed or remake remains open; linked lab case and appointment |
| Recall · interval or date, owner, outreach preference and outcome | Retain follow-up · DENT | C for indicated recall | Dt sets, coordinator acts | No response is a state with next step; task and patient schedule |

**Signed synthetic focused note.** Adult reports lower-right discomfort when biting. Dental and medical history, medicines and allergies reviewed with patient. Dentist confirmed permanent tooth 46 in FDI notation. Observed an existing occlusal restoration and recorded the patient’s localized response during the assessed biting test. Recorded the limits of that test and the examination. Comprehensive periodontal exam was outside today's focused scope. Discussed options and patient chose to plan a later appointment. No treatment marked complete. Signed Dt. R., focused examination v1.

**Signed synthetic comprehensive/staged note.** Adult comprehensive exam records dentition, current restorations, assessed surfaces and site-level periodontal chart. Fixture includes one explicitly unassessed site with reason and designated reassessment. Synthetic tooth 46 staged plan records discussion and separate estimate acknowledgement. Chair appointment matched to lab dispatch and confirmed receipt. If restoration arrives late, reschedule chair and assign callback. Sign-off on received lab work and actual procedure precedes recall closure. Signed Dt. R., plan v1.

**Pediatric variant.** Caregiver and child account preserved separately. Verify authority and age-appropriate assent under policy. Use mixed dentition chart with stable primary and permanent identifiers. Mark an unerupted successor and an unexamined primary tooth differently. A comprehensive periodontal probing requirement is not assumed. Document age-appropriate exam, preventive advice and recall. **Do not require** imaging or comprehensive charting for every focused visit. **Sign-off** with adult and pediatric dental leads on exam schedule, surfaces and notation crosswalk, periodontal fields, consent and lab tracking.
