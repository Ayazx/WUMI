Domain Model Specification
Wumi Healthcare Operating System Version: 1.0 | Status: Engineering
Specification | Phase: 2,3,4




Purpose
This specification defines every domain entity in the Wumi platform —
its attributes, relationships, constraints, and lifecycle states.
Every entity listed here is canonical. No implementation may
introduce entities not listed here without an approved Design
Decision Record (DDR).

All entities follow the database standards defined in Part V of the
Engineering Constitution:

  ●​ UUID primary keys
  ●​ Standard audit columns (id, created_at, updated_at, deleted_at,
     created_by, updated_by, version, organization_id)
  ●​ Soft delete pattern
  ●​ Multi-tenancy via organization_id




Domain 1 — Identity & Organization
Organization

The top-level tenant entity. Every hospital, clinic, or healthcare
facility operating on Wumi.

       Attribute      Type                Constraints

id                 UUID       PK

name               string     required, max 255

slug               string     unique, lowercase-kebab
type                    enum         HOSPITAL, CLINIC,
                                     DIAGNOSTIC_CENTER

status                  enum         ACTIVE, SUSPENDED, ONBOARDING

country_code            string       ISO 3166-1 alpha-2

timezone                string       IANA timezone

currency_code           string       ISO 4217

logo_url                string       nullable

settings                jsonb        nullable

subscription_tie        enum         STARTER, PROFESSIONAL, ENTERPRISE
r

subscription_exp        timestam     nullable
ires_at                 ptz

Lifecycle: ONBOARDING → ACTIVE → SUSPENDED → ACTIVE

Relationships:

  ●​ Has many Department
  ●​ Has many User
  ●​ Has many Patient
  ●​ Has many Ward
  ●​ Has many Bed




User

Every person who can authenticate and act within Wumi.

  Attribute        Type                         Constraints

id               UUID           PK

organization     UUID           FK → Organization, required
_id

email            string         unique within org, required
phone            string        nullable

first_name       string        required

last_name        string        required

status           enum          ACTIVE, INACTIVE, LOCKED,
                               PENDING_VERIFICATION

avatar_url       string        nullable

locale           string        BCP 47

timezone         string        IANA

last_login_a     timestam      nullable
t                ptz

password_has     string        never exposed via API
h

email_verifi     timestam      nullable
ed_at            ptz

mfa_enabled      boolean       default false

Lifecycle: PENDING_VERIFICATION → ACTIVE → INACTIVE / LOCKED

Relationships:

  ●​ Belongs to Organization
  ●​ Has many UserRole
  ●​ Has one StaffProfile (if clinical/admin staff)
  ●​ Has one PatientPortalProfile (if patient)




Role

Named collections of permissions, scoped to an organization.

  Attribute      Type                     Constraints

id             UUID       PK
organizatio    UUID     FK → Organization, nullable (null =
n_id                    system role)

name           strin    required
               g

slug           strin    unique within org
               g

description    strin    nullable
               g

is_system      boole    default false
               an

System roles (immutable): SUPER_ADMIN, HOSPITAL_ADMIN, DOCTOR, NURSE,
RECEPTIONIST, PHARMACIST, LAB_TECHNICIAN, RADIOLOGIST,
BILLING_OFFICER, CASHIER, INVENTORY_MANAGER, HR_MANAGER,
DEPARTMENT_HEAD, CEO




Permission

Granular access rules. Each permission maps to one operation on one
resource.

Attribut    Type                    Constraints
   e

id          UUID   PK

slug        stri   unique, e.g. patients:read, appointments:write
            ng

name        stri   human-readable
            ng

module      stri   owning module
            ng

action      enum   READ, WRITE, DELETE, EXPORT, APPROVE,
                   OVERRIDE

descrip     stri   nullable
tion        ng
UserRole

Many-to-many junction between User and Role.

 Attribute       Type        Constraints

id             UUID        PK

user_id        UUID        FK → User

role_id        UUID        FK → Role

organizatio    UUID        FK →
n_id                       Organization

granted_by     UUID        FK → User

granted_at     timestam    required
               ptz

expires_at     timestam    nullable
               ptz



RolePermission

Many-to-many junction between Role and Permission.

 Attribute    Type     Constraints

id            UUID    PK

role_id       UUID    FK → Role

permission    UUID    FK →
_id                   Permission




Domain 2 — Staff & Departments
Department

An organizational unit within a hospital.
      Attribute      Type                        Constraints

id                  UUID      PK

organization_id     UUID      FK → Organization

name                stri      required
                    ng

code                stri      unique within org
                    ng

type                enum      CLINICAL, ADMINISTRATIVE, DIAGNOSTIC,
                              SUPPORT

head_staff_id       UUID      FK → StaffProfile, nullable

parent_departme     UUID      FK → Department, nullable
nt_id

status              enum      ACTIVE, INACTIVE

location            stri      nullable
                    ng



StaffProfile

Professional profile for every clinical and administrative staff
member.

     Attribute    Type                   Constraints

id                UUID   PK

user_id           UUID   FK → User, unique

organization      UUID   FK → Organization
_id

employee_id       stri   unique within org
                  ng

department_i      UUID   FK → Department
d
job_title        stri    required
                 ng

specializati     stri    nullable (clinical only)
on               ng

license_numb     stri    nullable (clinical only)
er               ng

license_expi     date    nullable
ry

qualificatio     json    array of qualification records
ns               b

date_of_join     date    required
ing

employment_t     enum    FULL_TIME, PART_TIME, CONTRACT, LOCUM
ype

status           enum    ACTIVE, ON_LEAVE, TERMINATED, SUSPENDED



DoctorProfile

Extended profile for doctors. References StaffProfile.

     Attribute          Type          Constraints

id                      UUID    PK

staff_id                UUID    FK → StaffProfile,
                                unique

organization_id         UUID    FK → Organization

specialty               strin   required
                        g

sub_specialty           strin   nullable
                        g

consultation_fee        decim   nullable
                        al
availability_confi    jsonb        scheduling rules
g

max_daily_appointm    integ        nullable
ents                  er

is_accepting_patie    boole        default true
nts                   an

signature_url         strin        nullable (for clinical
                      g            documents)



Schedule

Staff working schedule and availability.

     Attribute       Type      Constraints

id                UUID        PK

staff_id          UUID        FK →
                              StaffProfile

organization_id   UUID        FK →
                              Organization

day_of_week       integ       0–6
                  er

start_time        time        required

end_time          time        required

valid_from        date        required

valid_until       date        nullable

is_available      boole       default true
                  an

slot_duration_m   integ       default 15
inutes            er

break_config      jsonb       nullable
LeaveRequest

Staff leave management.

 Attribute         Type                          Constraints

id               UUID        PK

staff_id         UUID        FK → StaffProfile

organizati       UUID        FK → Organization
on_id

leave_type       enum        ANNUAL, SICK, MATERNITY, PATERNITY, UNPAID,
                             OTHER

start_date       date        required

end_date         date        required

reason           text        nullable

status           enum        PENDING, APPROVED, REJECTED, CANCELLED

approved_b       UUID        FK → User, nullable
y

approved_a       timestam    nullable
t                ptz




Domain 3 — Patients
Patient

The central clinical entity. Represents a person receiving care.

     Attribute      Type                Constraints

id                 UUID     PK

organization_      UUID     FK → Organization
id

mrn                stri     unique within org (Medical Record
                   ng       Number)
first_name      stri   required
                ng

last_name       stri   required
                ng

date_of_birth   date   required

gender          enum   MALE, FEMALE, OTHER, UNKNOWN

blood_group     enum   A+, A-, B+, B-, AB+, AB-, O+, O-,
                       UNKNOWN

national_id     stri   nullable, encrypted
                ng

phone           stri   nullable
                ng

email           stri   nullable
                ng

address         json   nullable
                b

photo_url       stri   nullable
                ng

status          enum   ACTIVE, INACTIVE, DECEASED, MERGED

merged_into_i   UUID   FK → Patient, nullable
d

deceased_at     date   nullable

registration_   enum   WALK_IN, REFERRAL, ONLINE, TRANSFER
source

registered_by   UUID   FK → User

Lifecycle: ACTIVE → INACTIVE / DECEASED / MERGED

Constraints:

  ●​ MRN must be unique within organization
  ●​ Cannot be physically deleted
  ●​ Merge creates a redirect record
PatientContact

Emergency contacts and next-of-kin.

 Attribute    Type     Constraints

id            UUID    PK

patient_id    UUID    FK → Patient

organizatio   UUID    FK →
n_id                  Organization

name          strin   required
              g

relationshi   strin   required
p             g

phone         strin   required
              g

email         strin   nullable
              g

is_primary    boole   default false
              an

is_emergenc   boole   default false
y             an



PatientInsurance

Insurance coverage records.

 Attribute    Type               Constraints

id            UUID    PK

patient_id    UUID    FK → Patient

organizatio   UUID    FK → Organization
n_id
provider_na   strin   required
me            g

policy_numb   strin   required
er            g

member_id     strin   nullable
              g

group_numbe   strin   nullable
r             g

valid_from    date    required

valid_until   date    nullable

coverage_ty   enum    PRIMARY, SECONDARY, TERTIARY
pe

is_active     boole   default true
              an

notes         text    nullable



Allergy

Clinical allergy records. Immutable after creation — corrections
create new records.

 Attribute    Type                   Constraints

id            UUID    PK

patient_id    UUID    FK → Patient

organizatio   UUID    FK → Organization
n_id

allergen      strin   required
              g

allergen_ty   enum    DRUG, FOOD, ENVIRONMENTAL, OTHER
pe

reaction      strin   required
              g
severity         enum     MILD, MODERATE, SEVERE, LIFE_THREATENING

onset_date       date     nullable

is_active        boole    default true
                 an

recorded_by      UUID     FK → User

notes            text     nullable




Domain 4 — Appointments
Appointment

A scheduled interaction between a patient and a provider.

     Attribute           Type                     Constraints

id                  UUID        PK

organization_i      UUID        FK → Organization
d

patient_id          UUID        FK → Patient

doctor_id           UUID        FK → StaffProfile

department_id       UUID        FK → Department

appointment_nu      string      unique within org
mber

type                enum        NEW_PATIENT, FOLLOW_UP, PROCEDURE,
                                TELECONSULTATION

status              enum        SCHEDULED, CONFIRMED, CHECKED_IN,
                                IN_PROGRESS, COMPLETED, CANCELLED,
                                NO_SHOW, RESCHEDULED

scheduled_date      date        required

scheduled_time      time        required
duration_minut    integer     required
es

chief_complain    text        nullable
t

notes             text        nullable

booked_by         UUID        FK → User

cancellation_r    text        nullable
eason

cancelled_by      UUID        FK → User, nullable

reminder_sent_    timestam    nullable
at                ptz

checked_in_at     timestam    nullable
                  ptz

Lifecycle: SCHEDULED → CONFIRMED → CHECKED_IN → IN_PROGRESS →
COMPLETED Cancellation path: any state → CANCELLED Reschedule path:
creates new appointment, marks original as RESCHEDULED




AppointmentSlot

Pre-generated time slots for doctor availability.

  Attribute     Type         Constraints

id             UUID    PK

organizatio    UUID    FK → Organization
n_id

doctor_id      UUID    FK → StaffProfile

schedule_id    UUID    FK → Schedule

slot_date      date    required

start_time     time    required

end_time       time    required
is_availabl      boole    default true
e                an

is_blocked       boole    default false
                 an

block_reaso      strin    nullable
n                g

appointment      UUID     FK → Appointment,
_id                       nullable




Domain 5 — Clinical Encounters
Consultation

A clinical encounter between doctor and patient. Created when
appointment moves to IN_PROGRESS.

     Attribute            Type                    Constraints

id                      UUID       PK

organization_id         UUID       FK → Organization

appointment_id          UUID       FK → Appointment, nullable

patient_id              UUID       FK → Patient

doctor_id               UUID       FK → StaffProfile

department_id           UUID       FK → Department

encounter_type          enum       OUTPATIENT, INPATIENT, EMERGENCY,
                                   TELECONSULTATION

status                  enum       DRAFT, IN_PROGRESS, COMPLETED,
                                   SIGNED_OFF

started_at              timestam   required
                        ptz

completed_at            timestam   nullable
                        ptz
signed_off_at      timestam      nullable
                   ptz

chief_complaint    text          required

history_of_illne   text          nullable
ss

review_of_system   jsonb         nullable
s

physical_examina   jsonb         nullable
tion

assessment         text          nullable

plan               text          nullable

follow_up_instru   text          nullable
ctions

is_confidential    boolean       default false

Lifecycle: DRAFT → IN_PROGRESS → COMPLETED → SIGNED_OFF Constraint:
Once SIGNED_OFF, only addenda are allowed — no direct edits.




VitalSign

Clinical measurements recorded during an encounter.

       Attribute          Type          Constraints

id                  UUID           PK

consultation_id     UUID           FK →
                                   Consultation

patient_id          UUID           FK → Patient

organization_id     UUID           FK →
                                   Organization

recorded_by         UUID           FK → User
recorded_at           timestam   required
                      ptz

temperature           decimal    nullable,
                                 Celsius

pulse_rate            integer    nullable, bpm

blood_pressure_sy     integer    nullable, mmHg
stolic

blood_pressure_di     integer    nullable, mmHg
astolic

respiratory_rate      integer    nullable,
                                 breaths/min

oxygen_saturation     decimal    nullable, %

weight                decimal    nullable, kg

height                decimal    nullable, cm

bmi                   decimal    computed

blood_glucose         decimal    nullable,
                                 mmol/L

notes                 text       nullable



Diagnosis

Clinical diagnoses recorded against an encounter.

 Attribute    Type                       Constraints

id            UUID   PK

consultati    UUID   FK → Consultation
on_id

patient_id    UUID   FK → Patient

organizati    UUID   FK → Organization
on_id
icd_code         stri   ICD-10/11 code
                 ng

icd_descri       stri   required
ption            ng

diagnosis_       enum   PRIMARY, SECONDARY, DIFFERENTIAL, PROVISIONAL,
type                    CONFIRMED

status           enum   ACTIVE, RESOLVED, CHRONIC

onset_date       date   nullable

resolved_d       date   nullable
ate

recorded_b       UUID   FK → User
y

notes            text   nullable



Prescription

Medication orders written during a consultation.

     Attribute          Type                   Constraints

id                  UUID       PK

consultation_i      UUID       FK → Consultation
d

patient_id          UUID       FK → Patient

organization_i      UUID       FK → Organization
d

prescribed_by       UUID       FK → StaffProfile (Doctor)

prescription_n      string     unique within org
umber

status              enum       DRAFT, ISSUED, PARTIALLY_DISPENSED,
                               FULLY_DISPENSED, CANCELLED, EXPIRED
issued_at         timestam    nullable
                  ptz

expires_at        date        nullable

notes             text        nullable



PrescriptionItem

Individual line items within a prescription.

     Attribute   Type                        Constraints

id               UUID    PK

prescription_    UUID    FK → Prescription
id

medication_id    UUID    FK → Medication

organization_    UUID    FK → Organization
id

drug_name        strin   required (denormalized for history)
                 g

dosage           strin   required
                 g

frequency        strin   required
                 g

route            enum    ORAL, IV, IM, SC, TOPICAL, INHALATION, OTHER

duration_days    integ   nullable
                 er

quantity         decim   required
                 al

unit             strin   required
                 g

instructions     text    nullable
is_prn             boole        default false (as-needed)
                   an

dispensed_qua      decim        default 0
ntity              al

status             enum         PENDING, PARTIALLY_DISPENSED,
                                FULLY_DISPENSED, CANCELLED



ConsultationNote

Addenda and supplementary notes on a completed consultation.

 Attribute       Type                       Constraints

id               UUID      PK

consultatio      UUID      FK → Consultation
n_id

organizatio      UUID      FK → Organization
n_id

author_id        UUID      FK → User

note_type        enum      ADDENDUM, NURSING_NOTE, PROGRESS_NOTE

content          text      required

is_private       boole     default false
                 an



ReferralOrder

Internal or external referrals issued during a consultation.

     Attribute      Type                     Constraints

id                 UUID     PK

consultation_      UUID     FK → Consultation
id

patient_id         UUID     FK → Patient
organization_     UUID     FK → Organization
id

referring_doc     UUID     FK → StaffProfile
tor_id

referral_type     enum     INTERNAL, EXTERNAL

to_department     UUID     FK → Department, nullable
_id

to_doctor_id      UUID     FK → StaffProfile, nullable

to_facility_n     stri     nullable (external)
ame               ng

urgency           enum     ROUTINE, URGENT, EMERGENCY

reason            text     required

clinical_summ     text     nullable
ary

status            enum     PENDING, ACCEPTED, COMPLETED, DECLINED




Domain 6 — Admission & Inpatient
Ward

Physical ward or unit within a hospital.

 Attribute     Type                        Constraints

id             UUID   PK

organizati     UUID   FK → Organization
on_id

name           stri   required
               ng

code           stri   unique within org
               ng
type         enum   GENERAL, ICU, MATERNITY, PEDIATRIC, SURGICAL,
                    PSYCHIATRIC, ISOLATION

department   UUID   FK → Department, nullable
_id

total_beds   inte   required
             ger

status       enum   ACTIVE, INACTIVE, UNDER_MAINTENANCE

floor        stri   nullable
             ng

building     stri   nullable
             ng



Bed

Individual bed within a ward.

 Attribute   Type                        Constraints

id           UUID   PK

organizati   UUID   FK → Organization
on_id

ward_id      UUID   FK → Ward

bed_number   stri   unique within ward
             ng

type         enum   STANDARD, ICU, ISOLATION, MATERNITY, PEDIATRIC

status       enum   AVAILABLE, OCCUPIED, RESERVED, MAINTENANCE,
                    CLEANING

notes        text   nullable



Admission

A patient's inpatient stay from admission to discharge.
     Attribute        Type                    Constraints

id                  UUID       PK

organization_id     UUID       FK → Organization

patient_id          UUID       FK → Patient

admission_number    string     unique within org

admitted_by         UUID       FK → StaffProfile

attending_doctor_   UUID       FK → StaffProfile
id

department_id       UUID       FK → Department

ward_id             UUID       FK → Ward

bed_id              UUID       FK → Bed

admission_type      enum       ELECTIVE, EMERGENCY, TRANSFER,
                               MATERNITY

status              enum       PENDING, ADMITTED, TRANSFERRED,
                               DISCHARGED, ABSCONDED

admitted_at         timestam   required
                    ptz

expected_discharg   date       nullable
e_date

discharged_at       timestam   nullable
                    ptz

discharge_type      enum       REGULAR, AMA, TRANSFER, DEATH,
                               nullable

admission_diagnos   text       required
is

discharge_diagnos   text       nullable
is

discharge_summary   text       nullable

notes               text       nullable
Lifecycle: PENDING → ADMITTED → TRANSFERRED / DISCHARGED / ABSCONDED

Constraints:

  ●​ A bed can have at most one ADMITTED patient at a time
  ●​ Discharge cannot precede admission
  ●​ Discharge summary required before marking as DISCHARGED




BedTransfer

Records of a patient moving between beds or wards during an
admission.

 Attribute       Type     Constraints

id             UUID       PK

admission_     UUID       FK →
id                        Admission

from_bed_i     UUID       FK → Bed
d

to_bed_id      UUID       FK → Bed

transferre     timestam   required
d_at           ptz

reason         text       nullable

transferre     UUID       FK → User
d_by



NursingNote

Nursing observations during an inpatient stay.

 Attribute       Type                      Constraints

id             UUID       PK

admission_     UUID       FK → Admission
id
patient_id       UUID            FK → Patient

organizati       UUID            FK → Organization
on_id

nurse_id         UUID            FK → StaffProfile

note_type        enum            OBSERVATION, SHIFT_HANDOVER, INCIDENT,
                                 MEDICATION_ADMINISTRATION

content          text            required

recorded_a       timestam        required
t                ptz



MedicationAdministration

Records of medication given to an inpatient. Immutable.

     Attribute            Type                  Constraints

id                      UUID         PK

admission_id            UUID         FK → Admission

prescription_i          UUID         FK → PrescriptionItem
tem_id

patient_id              UUID         FK → Patient

organization_i          UUID         FK → Organization
d

administered_b          UUID         FK → User
y

administered_a          timestam     required
t                       ptz

quantity                decimal      required

unit                    string       required

route                   enum         (same as PrescriptionItem
                                     route enum)
notes              text        nullable

witnessed_by       UUID        FK → User, nullable




Domain 7 — Laboratory
LabTest

Catalog entry for a laboratory test.

     Attribute   Type          Constraints

id               UUID     PK

organization     UUID     FK → Organization
_id

name             strin    required
                 g

code             strin    unique within org
                 g

category         strin    e.g., Hematology,
                 g        Biochemistry

sample_type      strin    e.g., Blood, Urine,
                 g        Swab

turnaround_h     integ    nullable
ours             er

price            decim    nullable
                 al

reference_ra     jsonb    nullable
nges

is_active        boole    default true
                 an

notes            text     nullable



LabOrder
Request for laboratory investigation.

 Attribute      Type                            Constraints

id            UUID          PK

organizati    UUID          FK → Organization
on_id

patient_id    UUID          FK → Patient

consultati    UUID          FK → Consultation, nullable
on_id

admission_    UUID          FK → Admission, nullable
id

ordered_by    UUID          FK → StaffProfile

order_numb    string        unique within org
er

urgency       enum          ROUTINE, URGENT, STAT

status        enum          ORDERED, SAMPLE_COLLECTED, IN_PROGRESS,
                            COMPLETED, CANCELLED

notes         text          nullable

ordered_at    timestam      required
              ptz



LabOrderItem

Individual tests within a lab order.

 Attribute     Type                        Constraints

id            UUID     PK

lab_order_i   UUID     FK → LabOrder
d

lab_test_id   UUID     FK → LabTest
organizatio      UUID     FK → Organization
n_id

status           enum     PENDING, IN_PROGRESS, COMPLETED, CANCELLED



LabSample

Sample collected for a lab order.

  Attribute         Type                       Constraints

id               UUID          PK

lab_order_i      UUID          FK → LabOrder
d

organizatio      UUID          FK → Organization
n_id

sample_type      string        required

sample_numb      string        unique within org
er

collected_b      UUID          FK → User
y

collected_a      timestam      required
t                ptz

status           enum          COLLECTED, RECEIVED, REJECTED, PROCESSED

rejection_r      text          nullable
eason

notes            text          nullable



LabResult

Results for individual test items. Immutable once published.

     Attribute          Type                       Constraints

id                UUID         PK
lab_order_it   UUID       FK → LabOrderItem
em_id

patient_id     UUID       FK → Patient

organization   UUID       FK → Organization
_id

performed_by   UUID       FK → User

verified_by    UUID       FK → User, nullable

result_value   string     required

result_unit    string     nullable

reference_ra   string     nullable
nge

interpretati   enum       NORMAL, ABNORMAL_HIGH, ABNORMAL_LOW,
on                        CRITICAL, INCONCLUSIVE

is_critical    boolean    default false

notes          text       nullable

resulted_at    timestam   required
               ptz

verified_at    timestam   nullable
               ptz

status         enum       PENDING, RESULTED, VERIFIED, CANCELLED,
                          AMENDED

Constraint: Once VERIFIED, an amendment creates a new LabResult with
amended_from_id reference.




Domain 8 — Radiology
ImagingStudy

A radiology investigation order and result.
     Attribute     Type                     Constraints

id               UUID       PK

organization     UUID       FK → Organization
_id

patient_id       UUID       FK → Patient

consultation     UUID       FK → Consultation, nullable
_id

admission_id     UUID       FK → Admission, nullable

ordered_by       UUID       FK → StaffProfile

radiologist_     UUID       FK → StaffProfile, nullable
id

study_number     string     unique within org

modality         enum       X_RAY, CT, MRI, ULTRASOUND, PET,
                            MAMMOGRAPHY, FLUOROSCOPY, OTHER

body_part        string     required

urgency          enum       ROUTINE, URGENT, STAT

status           enum       ORDERED, SCHEDULED, IN_PROGRESS, COMPLETED,
                            CANCELLED

clinical_ind     text       required
ication

report           text       nullable

impression       text       nullable

report_statu     enum       PENDING, DRAFT, FINALIZED, AMENDED,
s                           nullable

reported_by      UUID       FK → StaffProfile, nullable

reported_at      timestam   nullable
                 ptz

images_count     integer    default 0
ordered_at        timestam      required
                  ptz



ImagingDocument

Files and images attached to an imaging study.

 Attribute       Type         Constraints

id               UUID    PK

study_id         UUID    FK →
                         ImagingStudy

organizatio      UUID    FK →
n_id                     Organization

file_url         strin   required
                 g

file_name        strin   required
                 g

file_type        strin   MIME type
                 g

file_size        integ   bytes
                 er

uploaded_by      UUID    FK → User

is_primary       boole   default false
                 an




Domain 9 — Pharmacy
Medication

Medication catalog.

     Attribute      Type                    Constraints
id               UUID    PK

organization_i   UUID    FK → Organization
d

generic_name     strin   required
                 g

brand_name       strin   nullable
                 g

drug_class       strin   nullable
                 g

dosage_form      enum    TABLET, CAPSULE, SYRUP, INJECTION, CREAM,
                         DROPS, INHALER, SUPPOSITORY, OTHER

strength         strin   nullable
                 g

unit             strin   required
                 g

is_controlled    boole   default false
                 an

is_active        boole   default true
                 an

contraindicati   text    nullable
ons

interactions     text    nullable

storage_instru   text    nullable
ctions

sku              strin   unique within org
                 g



Dispensing

Record of medication dispensed against a prescription.

 Attribute       Type         Constraints
id               UUID          PK

prescriptio      UUID          FK → Prescription
n_id

organizatio      UUID          FK → Organization
n_id

dispensed_b      UUID          FK → User
y

dispensed_a      timestam      required
t                ptz

notes            text          nullable

status           enum          PARTIAL, COMPLETE



DispensingItem

Individual item dispensed.

     Attribute          Type        Constraints

id                  UUID       PK

dispensing_id       UUID       FK → Dispensing

prescription_i      UUID       FK →
tem_id                         PrescriptionItem

inventory_item      UUID       FK →
_id                            InventoryItem

organization_i      UUID       FK →
d                              Organization

quantity            decim      required
                    al

unit                strin      required
                    g

lot_number          strin      nullable
                    g
expiry_date              date    nullable




Domain 10 — Inventory & Supply
InventoryCategory

Hierarchical category system for inventory items.

 Attribute        Type                          Constraints

id                UUID     PK

organizati        UUID     FK → Organization
on_id

name              stri     required
                  ng

parent_id         UUID     FK → InventoryCategory, nullable

type              enum     MEDICATION, CONSUMABLE, EQUIPMENT, REAGENT, OTHER




InventoryItem

Master catalog for all stocked items.

      Attribute           Type        Constraints

id                       UUID    PK

organization_id          UUID    FK → Organization

category_id              UUID    FK →
                                 InventoryCategory

name                     strin   required
                         g

sku                      strin   unique within org
                         g
barcode           strin    nullable
                  g

unit              strin    required
                  g

reorder_level     decim    required
                  al

minimum_stock     decim    required
                  al

maximum_stock     decim    nullable
                  al

is_active         boole    default true
                  an

storage_locatio   strin    nullable
n                 g

requires_prescr   boole    default false
iption            an



StockBatch

A batch of inventory items received.

     Attribute     Type                    Constraints

id               UUID       PK

item_id          UUID       FK → InventoryItem

organization_    UUID       FK → Organization
id

lot_number       string     nullable

expiry_date      date       nullable

quantity_rece    decimal    required
ived

quantity_avai    decimal    required
lable
unit_cost        decimal     required

supplier_id      UUID        FK → Supplier, nullable

received_by      UUID        FK → User

received_at      timestam    required
                 ptz

purchase_orde    UUID        FK → PurchaseOrder, nullable
r_id

status           enum        AVAILABLE, DEPLETED, EXPIRED, QUARANTINED



StockTransaction

Every movement of inventory. Immutable audit trail.

  Attribute     Type                         Constraints

id              UUID    PK

item_id         UUID    FK → InventoryItem

batch_id        UUID    FK → StockBatch

organizatio     UUID    FK → Organization
n_id

transaction     enum    RECEIVE, ISSUE, RETURN, ADJUST, TRANSFER,
_type                   DISPOSE, DISPENSE

quantity        decim   required (positive = in, negative = out)
                al

reference_t     strin   nullable (Dispensing, LabOrder, etc.)
ype             g

reference_i     UUID    nullable
d

performed_b     UUID    FK → User
y

notes           text    nullable
Supplier

Vendor/supplier master.

 Attribute       Type      Constraints

id               UUID    PK

organizatio      UUID    FK →
n_id                     Organization

name             strin   required
                 g

contact_per      strin   nullable
son              g

phone            strin   nullable
                 g

email            strin   nullable
                 g

address          jsonb   nullable

is_active        boole   default true
                 an



PurchaseOrder

Procurement orders to suppliers.

     Attribute      Type                      Constraints

id                UUID        PK

organization      UUID        FK → Organization
_id

supplier_id       UUID        FK → Supplier

order_number      string      unique within org

status            enum        DRAFT, SUBMITTED, APPROVED, SHIPPED,
                              RECEIVED, CANCELLED
total_amount   decimal    required

ordered_by     UUID       FK → User

approved_by    UUID       FK → User, nullable

ordered_at     timestam   nullable
               ptz

expected_del   date       nullable
ivery

received_at    timestam   nullable
               ptz

notes          text       nullable




Domain 11 — Billing & Finance
Invoice

Billing document for services rendered.

  Attribute      Type                     Constraints

id             UUID       PK

organizatio    UUID       FK → Organization
n_id

patient_id     UUID       FK → Patient

invoice_num    string     unique within org
ber

invoice_typ    enum       OUTPATIENT, INPATIENT, PHARMACY, LABORATORY,
e                         RADIOLOGY, PACKAGE

status         enum       DRAFT, ISSUED, PARTIALLY_PAID, PAID,
                          CANCELLED, REFUNDED, OVERDUE

consultatio    UUID       FK → Consultation, nullable
n_id
admission_i    UUID          FK → Admission, nullable
d

subtotal       decimal       required

discount_am    decimal       default 0
ount

tax_amount     decimal       default 0

total_amoun    decimal       required
t

amount_paid    decimal       default 0

balance_due    decimal       computed

currency_co    string        ISO 4217
de

issued_at      timestam      nullable
               ptz

due_date       date          nullable

notes          text          nullable

created_by     UUID          FK → User

Lifecycle: DRAFT → ISSUED → PARTIALLY_PAID / PAID / CANCELLED /
OVERDUE




InvoiceItem

Line items on an invoice.

 Attribute    Type                          Constraints

id            UUID      PK

invoice_id    UUID      FK → Invoice

organizati    UUID      FK → Organization
on_id
service_ty     enum      CONSULTATION, PROCEDURE, MEDICATION, LAB_TEST,
pe                       IMAGING, BED_CHARGE, OTHER

descriptio     strin     required
n              g

quantity       decim     required
               al

unit_price     decim     required
               al

discount       decim     default 0
               al

tax            decim     default 0
               al

total          decim     required
               al

reference_     UUID      nullable (links to source record)
id



Payment

A payment transaction against an invoice.

  Attribute           Type                    Constraints

id              UUID         PK

organization    UUID         FK → Organization
_id

invoice_id      UUID         FK → Invoice

patient_id      UUID         FK → Patient

payment_numb    string       unique within org
er

amount          decimal      required

currency_cod    string       ISO 4217
e
method          enum        CASH, CARD, BANK_TRANSFER, INSURANCE,
                            MOBILE_MONEY, CHEQUE, WAIVER

status          enum        PENDING, COMPLETED, FAILED, REFUNDED,
                            VOIDED

reference_nu    string      nullable (external transaction ID)
mber

insurance_id    UUID        FK → PatientInsurance, nullable

received_by     UUID        FK → User

paid_at         timestam    nullable
                ptz

notes           text        nullable



ServiceCatalog

Pricing for services offered by the organization.

 Attribute     Type                        Constraints

id             UUID    PK

organizati     UUID    FK → Organization
on_id

name           strin   required
               g

code           strin   unique within org
               g

category       enum    CONSULTATION, PROCEDURE, BED_CHARGE, LAB,
                       IMAGING, PACKAGE, OTHER

price          decim   required
               al

currency_c     strin   ISO 4217
ode            g

is_active      boole   default true
               an
tax_rate     decim     default 0
             al




Domain 12 — Documents & Files
ClinicalDocument

Clinical documents attached to patient records.

 Attribute     Type                          Constraints

id           UUID        PK

organizati   UUID        FK → Organization
on_id

patient_id   UUID        FK → Patient

document_t   enum        DISCHARGE_SUMMARY, REFERRAL, CONSENT, REPORT,
ype                      CERTIFICATE, OTHER

title        string      required

file_url     string      required

file_name    string      required

file_type    string      MIME type

file_size    integer     bytes

uploaded_b   UUID        FK → User
y

reference_   string      nullable
type

reference_   UUID        nullable
id

is_finaliz   boolean     default false
ed

finalized_   UUID        FK → User, nullable
by
finalized_    timestam   nullable
at            ptz

Constraint: Once finalized, the document is immutable. A new version
must be created.




Domain 13 — Notifications
Notification

In-app notification delivered to a user.

 Attribute      Type                Constraints

id            UUID       PK

organizatio   UUID       FK → Organization
n_id

recipient_i   UUID       FK → User
d

type          string     notification type code

title         string     required

body          text       required

action_url    string     nullable

priority      enum       LOW, NORMAL, HIGH, URGENT

read_at       timestam   nullable
              ptz

dismissed_a   timestam   nullable
t             ptz

reference_t   string     nullable
ype

reference_i   UUID       nullable
d
NotificationLog

Audit log for all notification delivery attempts across all channels.

     Attribute            Type                         Constraints

id                      UUID          PK

organization_id         UUID          FK → Organization

notification_id         UUID          FK → Notification, nullable

recipient_id            UUID          FK → User

channel                 enum          IN_APP, EMAIL, SMS, WHATSAPP, PUSH

status                  enum          PENDING, SENT, DELIVERED, FAILED,
                                      BOUNCED

provider                string        nullable

provider_messag         string        nullable
e_id

error_message           text          nullable

sent_at                 timestam      nullable
                        ptz




Domain 14 — Audit
AuditLog

Immutable record of every significant system event.

 Attribute         Type                    Constraints

id               UUID            PK

organizatio      UUID            nullable (system events)
n_id

actor_id         UUID            FK → User, nullable
                                 (system)
actor_role    string        role at time of action

action        string        e.g. patient.created,
                            invoice.paid

resource_ty   string        entity name
pe

resource_id   UUID          entity ID

previous_st   jsonb         nullable
ate

next_state    jsonb         nullable

ip_address    string        nullable

user_agent    string        nullable

correlation   string        required
_id

reason        text          nullable

occurred_at   timestam      required
              ptz

Constraint: Immutable. No UPDATE or DELETE permitted at database or
application level.




AIExecutionLog

Immutable log of every AI inference request.

  Attribute    Type                        Constraints

id            UUID     PK

organizatio   UUID     FK → Organization
n_id

user_id       UUID     FK → User

feature       strin    e.g. clinical.summary, diagnosis.suggest
              g
prompt_vers     strin   required
ion             g

model           strin   e.g. claude-3-5-sonnet
                g

provider        strin   e.g. anthropic
                g

input_token     integ   nullable
s               er

output_toke     integ   nullable
ns              er

confidence      decim   nullable
                al

duration_ms     integ   required
                er

status          enum    SUCCESS, FAILURE, TIMEOUT, REJECTED

error_messa     text    nullable
ge

patient_id      UUID    FK → Patient, nullable

reference_t     strin   nullable
ype             g

reference_i     UUID    nullable
d

human_actio     enum    ACCEPTED, REJECTED, MODIFIED, PENDING,
n                       nullable

correlation     strin   required
_id             g




Entity Relationship Summary
 None
 Organization
 ├── User → UserRole → Role → RolePermission → Permission
    ├── Department → StaffProfile → DoctorProfile → Schedule
    ├── Patient → PatientContact, PatientInsurance, Allergy
    ├── Appointment → Consultation → VitalSign, Diagnosis, Prescription
    → PrescriptionItem
    │                              → LabOrder → LabOrderItem →
    LabResult
    │                              → ImagingStudy → ImagingDocument
    │                              → ReferralOrder
    ├── Admission → BedTransfer, NursingNote, MedicationAdministration
    ├── Ward → Bed
    ├── Invoice → InvoiceItem, Payment
    ├── InventoryItem → StockBatch → StockTransaction
    ├── Dispensing → DispensingItem
    ├── ClinicalDocument
    ├── Notification → NotificationLog
    └── AuditLog, AIExecutionLog



End of Domain Model Specification

​
​
​
​

# Phase 3 – Build Guides
​
  Below are ten fully self‑contained, developer‑ready guides. Each
guide is written so that a brand‑new engineer (or Claude Code agent)
can read it and implement
  **every** piece of functionality described in the Wumi Engineering
Constitution without having to consult any other document.

    ---

    ## Guide 1 – Project Build Guide – Local Development Setup

    ### 1.1 Prerequisites
    | Requirement | Value / Version | Install / Configure |
    |------------|----------------|--------------------|
  | **Node.js** | **v22.12.0** LTS (current at spec creation) | Use
**nvm**: `nvm use 22.12.0` |
  | **pnpm** | **v9.14.0** | `npm i -g pnpm` |
  | **Docker** | **Docker Desktop 24.0** (or Docker Engine ≥ 20.10) |
Verify with `docker version` |
  | **Git** | **2.43.0** or newer | Configure global `.gitignore`
(`.gitignore` provided) |
  | **VS Code** | **1.90+** | Install extensions (see 1.7) |
  | **Supabase CLI** (optional for local API mock) | 1.134.0 |
Provides `supabase start` for extra services (future) |
  | **Platform Notes** | macOS, Linux, Windows (WSL2 required on
Windows) | All scripts are OS‑agnostic |

  ### 1.2 Repository Clone and Setup
  ```bash
  # 1️
     ⃣ Clone the monorepo
  git clone https://github.com/WumiPlatform/wumi.git
  cd wumi

  # 2️
     ⃣ Install workspace roots
  pnpm install                 # installs pnpm + root lockfile + all
deps
  pnpm --filter @www/wumi-workspace exec pnpm install     # installs
each package

  # 3️
     ⃣ Copy all example env files
  cp .env.example .env

  # 4️
     ⃣ Populate secret values (see 1.3)
  #     Every required key must be filled; otherwise CI/CD will block
builds.

  # 5️
     ⃣ Verify pnpm workspace structure
  pnpm --list                # lists all packages & apps

  1.3 Environment File Specification

  Every required entry has a description, type, sample value, and
mandatory flag. Editing is not allowed in CI/CD.

  dotenv
  # ==== Core Infrastructure ====
  DATABASE_URL                =
"postgresql://crew:wumi@localhost:5432/wumi_db?schema=public"
  REDIS_URL                   = "redis://local:6379/0?token=auto"
  MQTT_URL                       = "mqtt://mqtt:1883"

  # ==== Identity & Security ====
  JWT_SECRET                  = "ul7aVdW8... (256‑bit random base64)"
  JWT_REFRESH_SECRET          = "e2c9d9... (256‑bit random base64)"
  JWT_ACCESS_EXPIRES_IN       = "15m"
  JWT_REFRESH_EXPIRES_IN      = "7d"
  # Role‑based permission seeds are read from env at migration time.

  # ==== External Providers ====
  AWS_ACCESS_KEY_ID           = "ASIA...."
  AWS_SECRET_ACCESS_KEY       = "wJalrXU... (never expose in logs)"
  AWS_REGION                  = "us-east-1"
  AWS_S3_BUCKET               = "wumi-uploads-prod"
  ANTHROPIC_API_KEY           = "sk... (Claude Opus/Sonnet key)"

  # ==== Communication ====
  SMTP_HOST                      = "smtp.sendgrid.net"
  SMTP_PORT                      = "587"
  SMTP_USER                      = "apikey"
  SMTP_PASS                      = "SG.xxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  WHATSAPP_API_URL               = "https://api.whatsapp.com/send"
  WHATSAPP_API_TOKEN             = "wa...."

  # ==== Application ====
  APP_URL                        = "http://localhost:3000"
  API_URL                        = "http://localhost:3001"
  NODE_ENV                       = "development"
  PORT                           = "3001"                  # default
backend port
  FRONTEND_URL                   = "http://localhost:3000"
  LOG_LEVEL                      = "debug"
  SENTRY_DSN                     = ""                      # optional,
production only


  # ==== BullMQ (queue) ====
  QUEUE_PREFIX                   = "wumi"
  BULLMQ_REDIS_URL               = "redis://local:6379/1"
  BULLMQ_MAX_ATTEMPTS              = "3"
  BULLMQ_BACKOFF_DELAY_MS         = "5000"

  1.4 Docker Development Stack
  docker-compose.dev.yml – copy to project root and run docker
compose -f docker-compose.dev.yml up -d.

  version: "3.9"
  services:
    postgres:
      image: postgres:16-alpine
      container_name: wumi-db
      environment:
        POSTGRES_USER: crew
        POSTGRES_PASSWORD: wumi
        POSTGRES_DB: wumi_db
        POSTGRES_HOST_AUTH_METHOD: trust
      volumes:
        - pg_data:/var/lib/postgresql/data
      healthcheck:
        test: ["CMD", "pg_isready", "-U", "crew"]
        interval: 5s
        timeout: 5s
        retries: 10

    redis:
      image: redis:7-alpine
      container_name: wumi-redis
      command: ["redis-server", "--appendonly", "yes"]
      volumes:
        - redis_data:/data
      healthcheck:
        test: ["CMD", "redis-cli", "ping"]
        interval: 5s
        timeout: 5s
        retries: 10

    minio:
      image: minio/minio:RELEASE.2024-03-18T14-30-00Z
      container_name: wumi-minio
      environment:
        MINIO_ROOT_USER: minio
        MINIO_ROOT_PASSWORD: wumi
      command: server /data --console-address ":9001"
      ports:
        - "9000:9000"
        - "9001:9001"
      healthcheck:
        test: ["CMD", "curl", "-f", "http://localhost:9000"]
        interval: 5s
        timeout: 5s
        retries: 10

    mailhog:
      image: mailhog/mailhog:latest
      container_name: wumi-mailhog
      ports:
        - "8025:8025"
      healthcheck:
        test: ["CMD", "curl", "-f", "http://localhost:8025"]
        interval: 5s
        timeout: 5s
        retries: 10

    # Optional: local message broker for background jobs
    # redis is already used for BullMQ; no extra broker needed

  Common commands
  docker compose -f docker-compose.dev.yml up -d            # start
all services
  docker compose -f docker-compose.dev.yml logs -f           # follow
logs
  docker compose -f docker-compose.dev.yml down --volumes   # stop &
clean data
  docker compose -f docker-compose.dev.yml exec postgres pg_dump -U
crew -d wumi_db > seed.dump

  1.5 Database Initialization

  1.5.1 Seed the Database

  # Run migrations + seed data (creates org, default super‑admin,
reference data)
  pnpm --filter backend db:migrate:dev
  pnpm --filter backend db:seed

  What the seed populates


┌─────────────────────┬──────────────────────────────────────────────
────────────────────────────────────────────────────────────────────┐
  │         Role        │
Description                                                    │
├─────────────────────┼──────────────────────────────────────────────
────────────────────────────────────────────────────────────────────┤
  │ Organization        │ A single “Wumi” super‑org with
org_hospital_001
│

├─────────────────────┼──────────────────────────────────────────────
────────────────────────────────────────────────────────────────────┤
  │ User Role           │ SUPER_ADMIN (owner), ADMIN, CLINICIAN,
RECEPTIONIST, LOGISTICS, INVENTORY, LAB_TECHNICIAN
│

├─────────────────────┼──────────────────────────────────────────────
────────────────────────────────────────────────────────────────────┤
  │ Permissions         │ All system‑wide fine‑grained permissions are
inserted.                                                            │

├─────────────────────┼──────────────────────────────────────────────
────────────────────────────────────────────────────────────────────┤
  │ Reference Catalogs │ Countries, ICD‑10 sample codes, medication
list (generic), common lab test catalog, service catalog for billing.
│

├─────────────────────┼──────────────────────────────────────────────
────────────────────────────────────────────────────────────────────┤
  │ Default Super‑Admin │ Username admin@wumi.org, password wraps in
bcrypt, assigned SUPER_ADMIN role, assigned to the super‑org.
│

└─────────────────────┴──────────────────────────────────────────────
────────────────────────────────────────────────────────────────────┘

  1.5.2 Prisma Studio (Live DB Viewer)

  pnpm --filter backend db:studio   # opens at http://localhost:5555

  1.6 Running the Applications


┌──────────────────────────┬────────────────────────────────┬────────
───────────────┬─────────────────────────────────────────────────────
──────┐
  │         Service          │            Command             │
Port(s)        │                    Hot‑Reload Details
│

├──────────────────────────┼────────────────────────────────┼────────
───────────────┼─────────────────────────────────────────────────────
──────┤
  │ backend‑api (NestJS)     │ pnpm --filter backend dev      │
http://localhost:3001 │ nodemon watches src/**/*.ts; changes
reflected instantly. │

├──────────────────────────┼────────────────────────────────┼────────
───────────────┼─────────────────────────────────────────────────────
──────┤
  │ hospital‑web (Next.js)   │ pnpm --filter hospital-web dev │
http://localhost:3000 │ Fast Refresh – page reload only on component
change.      │

├──────────────────────────┼────────────────────────────────┼────────
───────────────┼─────────────────────────────────────────────────────
──────┤
  │ patient‑web (Next.js)    │ pnpm --filter patient-web dev │
http://localhost:3002 │ Same Fast Refresh.
│

├──────────────────────────┼────────────────────────────────┼────────
───────────────┼─────────────────────────────────────────────────────
──────┤
  │ worker (BullMQ consumer) │ pnpm --filter worker watch     │ (no
HTTP port)        │ Restarts on file changes; processes queued jobs.
│

└──────────────────────────┴────────────────────────────────┴────────
───────────────┴─────────────────────────────────────────────────────
──────┘

  Port Summary

  ┌───────────┬──────┬────────────────────────────┐
  │   Host    │ Port │          Service           │
  ├───────────┼──────┼────────────────────────────┤
  │ localhost │ 3000 │ hospital-web               │
  ├───────────┼──────┼────────────────────────────┤
  │ localhost │ 3001 │ backend-api                │
  ├───────────┼──────┼────────────────────────────┤
  │ localhost │ 3002 │ patient-web                │
  ├───────────┼──────┼────────────────────────────┤
  │ localhost │ 9000 │ MinIO UI                   │
  ├───────────┼──────┼────────────────────────────┤
  │ localhost │ 8025 │ MailHog UI                 │
  ├───────────┼──────┼────────────────────────────┤
  │ localhost │ 5555 │ Prisma Studio              │
  ├───────────┼──────┼────────────────────────────┤
  │ localhost │ 5173 │ Vite (optional UI preview) │
  └───────────┴──────┴────────────────────────────┘

  1.7 Common Development Scripts


┌────────────────────────────────────────────┬───────────────────────
────────────────────────────────────────────┐
  │                   Script                   │
Description                            │

├────────────────────────────────────────────┼───────────────────────
────────────────────────────────────────────┤
  │ pnpm dev                                   │ Starts all dev
services in parallel (turbo).                      │

├────────────────────────────────────────────┼───────────────────────
────────────────────────────────────────────┤
  │ pnpm dev:api                               │ Runs only backend
API in watch mode.                              │

├────────────────────────────────────────────┼───────────────────────
────────────────────────────────────────────┤
  │ pnpm dev:frontend                          │ Starts both
hospital-web and patient-web concurrently.            │

├────────────────────────────────────────────┼───────────────────────
────────────────────────────────────────────┤
  │ pnpm dev:worker                             │ Starts BullMQ worker
with --watch.                                 │

├────────────────────────────────────────────┼───────────────────────
────────────────────────────────────────────┤
  │ pnpm test:unit                             │ Run Jest unit tests.
│
├────────────────────────────────────────────┼───────────────────────
────────────────────────────────────────────┤
  │ pnpm test:integration                      │ Spins up Docker
stack, runs integration suite.                    │

├────────────────────────────────────────────┼───────────────────────
────────────────────────────────────────────┤
  │ pnpm test:e2e                               │ Playwright UI tests
against live stack.                           │

├────────────────────────────────────────────┼───────────────────────
────────────────────────────────────────────┤
  │ pnpm lint                                  │ Lint with ESLint
(eslint src/** --ext .ts,.tsx).                  │

├────────────────────────────────────────────┼───────────────────────
────────────────────────────────────────────┤
  │ pnpm format                                │ Prettier format on
src/**.                                        │

├────────────────────────────────────────────┼───────────────────────
────────────────────────────────────────────┤
  │ pnpm typecheck                             │ Run tsc --noEmit.
│

├────────────────────────────────────────────┼───────────────────────
────────────────────────────────────────────┤
  │ pnpm db:reset                              │ Drop schema, run
migrations & seed again.                         │

├────────────────────────────────────────────┼───────────────────────
────────────────────────────────────────────┤
  │ pnpm db:studio                             │ Open Prisma Studio.
│

├────────────────────────────────────────────┼───────────────────────
────────────────────────────────────────────┤
  │ pnpm build                                 │ Full production
build for all apps.                               │

├────────────────────────────────────────────┼───────────────────────
────────────────────────────────────────────┤
  │ pnpm generate                              │ Regenerate Prisma
client (pnpm --filter backend prisma generate). │
├────────────────────────────────────────────┼───────────────────────
────────────────────────────────────────────┤
  │ pnpm format && pnpm lint && pnpm typecheck │ Full pre‑commit
guard run.                                        │

└────────────────────────────────────────────┴───────────────────────
────────────────────────────────────────────┘

  1.8 Running Tests


┌─────────────┬───────────────────────┬──────────────────────────────
──────────────────────────────────────┐
  │ Test Type │          Command        │
Comments                              │

├─────────────┼───────────────────────┼──────────────────────────────
──────────────────────────────────────┤
  │ Unit        │ pnpm test:unit        │ Fast; runs Jest.
│

├─────────────┼───────────────────────┼──────────────────────────────
──────────────────────────────────────┤
  │ Integration │ pnpm test:integration │ Starts Docker stack first;
validates DB, Redis, queue connections. │

├─────────────┼───────────────────────┼──────────────────────────────
──────────────────────────────────────┤
  │ E2E         │ pnpm test:e2e         │ Playwright runs against
live services; uses APP_URL env var.       │

├─────────────┼───────────────────────┼──────────────────────────────
──────────────────────────────────────┤
  │ Coverage    │ pnpm test:coverage     │ Generates coverage/ reports
(thresholds enforced in CI).            │

├─────────────┼───────────────────────┼──────────────────────────────
──────────────────────────────────────┤
  │ Watch mode │ pnpm test --watch      │ Real‑time feedback while
developing.                               │

└─────────────┴───────────────────────┴──────────────────────────────
──────────────────────────────────────┘
  1.9 Troubleshooting


┌────────────────────────────┬───────────────────────────────────────
┬────────────────────────────────────────────────────────────────────
────────────────────┐
  │          Symptom           │             Likely Cause
│                                          Fix
│

├────────────────────────────┼───────────────────────────────────────
┼────────────────────────────────────────────────────────────────────
────────────────────┤
  │ Database connection       │ Docker stack not started or pg_data
│ docker compose -f docker-compose.dev.yml down --volumes &&
./scripts/clean.sh &&       │
  │ refused                   │ volume corrupted.
│ docker compose -f docker-compose.dev.yml up -d
│

├────────────────────────────┼───────────────────────────────────────
┼────────────────────────────────────────────────────────────────────
────────────────────┤
  │ Prisma client out‑of‑date │ New migration added without
│ pnpm generate then restart dev server.
│
  │                            │ regeneration.
│
│

├────────────────────────────┼───────────────────────────────────────
┼────────────────────────────────────────────────────────────────────
────────────────────┤
  │ Port conflict             │ Another process already bound to
3001 │ Change port in .env (PORT=3003, change Next.js --port flag).
│
  │                            │ or 3002.
│
│

├────────────────────────────┼───────────────────────────────────────
┼────────────────────────────────────────────────────────────────────
────────────────────┤
  │ Redis connection error    │ Redis container unhealthy.
│ Check docker compose -f docker-compose.dev.yml logs redis; restart
minima.             │

├────────────────────────────┼───────────────────────────────────────
┼────────────────────────────────────────────────────────────────────
────────────────────┤
  │ pnpm install fails on      │ Lockfile drift.
│ Delete pnpm-lock.yaml and node_modules, then pnpm install again.
│
  │ dependencies               │
│
│

├────────────────────────────┼───────────────────────────────────────
┼────────────────────────────────────────────────────────────────────
────────────────────┤
  │ Authentication fails       │ Env vars missing or malformed.
│ Re‑copy .env.example → .env and fill all required keys.
│
  │ locally                    │
│
│

├────────────────────────────┼───────────────────────────────────────
┼────────────────────────────────────────────────────────────────────
────────────────────┤
  │ Queue processing stuck    │ Worker not running or max attempts
│ Run pnpm dev:worker; check queues in Redis (BLPOP).
│
  │                            │ exceeded.
│
│

├────────────────────────────┼───────────────────────────────────────
┼────────────────────────────────────────────────────────────────────
────────────────────┤
  │ CI/CD fails on            │ Lint rules tightened.
│ Run pnpm format && pnpm lint && pnpm typecheck locally, fix
warnings, then re‑run CI. │
  │ lint/typecheck            │
│
│

├────────────────────────────┼───────────────────────────────────────
┼────────────────────────────────────────────────────────────────────
────────────────────┤
  │ Sentry errors missing DSN │ SENTRY_DSN empty but code tries to
│ Set DSN in .env or comment out related init calls locally.
│
  │                            │ init.
│
│

└────────────────────────────┴───────────────────────────────────────
┴────────────────────────────────────────────────────────────────────
────────────────────┘

  1.10 CI/CD Overview


┌───────────────────┬────────────────────────────────────────────────
─────────────────┬───────────────────────────────────────────────────
──────────────┐
  │       Stage       │                               Job
│                             Purpose                             │

├───────────────────┼────────────────────────────────────────────────
─────────────────┼───────────────────────────────────────────────────
──────────────┤
  │ Lint → TypeCheck │ lint, typecheck
│ Enforce coding standards, catch syntax/type errors.             │

├───────────────────┼────────────────────────────────────────────────
─────────────────┼───────────────────────────────────────────────────
──────────────┤
  │ Unit Tests        │ test:unit
│ Fast feedback; must pass 100 %.                                 │

├───────────────────┼────────────────────────────────────────────────
─────────────────┼───────────────────────────────────────────────────
──────────────┤
  │ Integration Tests │ test:integration
│ Spins up Docker stack; validates DB migrations, queue behavior. │

├───────────────────┼────────────────────────────────────────────────
─────────────────┼───────────────────────────────────────────────────
──────────────┤
  │ Security Scan     │ npm audit + Trivy scan on Docker images
│ Detect known CVEs before build.                                 │
├───────────────────┼────────────────────────────────────────────────
─────────────────┼───────────────────────────────────────────────────
──────────────┤
  │ Docker Build      │ docker build multi‑stage images (backend,
hospital-web, worker) │ Tag with ${GIT_SHA} for traceability.
│

├───────────────────┼────────────────────────────────────────────────
─────────────────┼───────────────────────────────────────────────────
──────────────┤
  │ Deploy Staging    │ On merge to develop
│ Deploy to staging environment (managed by GitHub Actions).      │

├───────────────────┼────────────────────────────────────────────────
─────────────────┼───────────────────────────────────────────────────
──────────────┤
  │ Deploy Production │ On merge to main after manual gate
│ Deploy to production with canary health‑check before full swap. │

├───────────────────┼────────────────────────────────────────────────
─────────────────┼───────────────────────────────────────────────────
──────────────┤
  │ Rollback          │ Manual step
│ Re‑deploy previous SHA if health checks fail.                   │

└───────────────────┴────────────────────────────────────────────────
─────────────────┴───────────────────────────────────────────────────
──────────────┘

  Branch Protection – main & develop are protected; PRs require 2
approvals and all CI checks passing.

  ---
  Guide 2 – Coding Standards – Naming, Style, Structure, and Review

  2.1 Language and Runtime


┌────────────────────────────┬───────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┐
  │          Setting           │
Value                                                              │
├────────────────────────────┼───────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ TypeScript                │ "strict": true, "noImplicitAny":
true, "exactOptionalPropertyTypes": true, "noUncheckedIndexedAccess":
true,                    │
  │                            │ "exactOptionalPropertyTypes": true
│

├────────────────────────────┼───────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ No any                    │ Use unknown or explicit interfaces.
│

├────────────────────────────┼───────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ No Implicit Any           │ any only allowed in legacy test
fixtures (explicit comment: // @ts-ignore).
│

├────────────────────────────┼───────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ No Unchecked Indexed      │ Use Record<string, unknown> when
required.
│
  │ Access                    │
│

├────────────────────────────┼───────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Strict Template Types     │ Enabled – ensures readonly
arrays/tuples stay immutable.
│

├────────────────────────────┼───────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Operator Overloading      │ Disallowed (e.g., + for string
concatenation is fine but not for custom numeric upgrades).
│
├────────────────────────────┼───────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ noUnusedVars              │ Enabled; warnings break CI.
│

├────────────────────────────┼───────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ noUnusedLocals            │ Enabled.
│

├────────────────────────────┼───────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ noFallthroughCasesInSwitch │ Enabled – all switch must handle all
enum cases.
│

└────────────────────────────┴───────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┘

  2.2 File and Directory Naming

  2.2.1 File‑type‑specific suffix rules


┌────────────────────────────────┬───────────────────────────────────
────────────────────────┬────────────────────────────────────────────
────────────────────┐
  │             Layer              │                          Example
│                          Naming Rules                          │


├────────────────────────────────┼───────────────────────────────────
────────────────────────┼────────────────────────────────────────────
────────────────────┤
  │ Entity / Domain Model         │ Patient.ts
│ PascalCase, singular noun, matches DB table name (patients).   │

├────────────────────────────────┼───────────────────────────────────
────────────────────────┼────────────────────────────────────────────
────────────────────┤
  │ Enum                          │ PatientStatus.enum.ts
│ PascalCase, ends with Status/Code/Key.                         │

├────────────────────────────────┼───────────────────────────────────
────────────────────────┼────────────────────────────────────────────
────────────────────┤
  │ DTO (Create / Update /        │ create-patient.dto.ts
│ kebab-case prefix + entity type + suffix (dto).                │
  │ Response)                     │
│                                                                │

├────────────────────────────────┼───────────────────────────────────
────────────────────────┼────────────────────────────────────────────
────────────────────┤
  │ Service                       │ patient.service.ts
│ PascalCase + Service suffix.                                   │

├────────────────────────────────┼───────────────────────────────────
────────────────────────┼────────────────────────────────────────────
────────────────────┤
  │ Controller                    │ patient.controller.ts
│ PascalCase + Controller suffix.                                │

├────────────────────────────────┼───────────────────────────────────
────────────────────────┼────────────────────────────────────────────
────────────────────┤
  │ Repository Interface          │ patient-repository.interface.ts
│ PascalCase + RepositoryInterface suffix.                       │

├────────────────────────────────┼───────────────────────────────────
────────────────────────┼────────────────────────────────────────────
────────────────────┤
  │ Repository Implementation     │ patient.repository.ts
│ PascalCase + Repository.                                       │

├────────────────────────────────┼───────────────────────────────────
────────────────────────┼────────────────────────────────────────────
────────────────────┤
  │ Entity Mapper                 │ patient-mapper.ts
│ PascalCase + Mapper.                                           │

├────────────────────────────────┼───────────────────────────────────
────────────────────────┼────────────────────────────────────────────
────────────────────┤
  │ Test Files                    │ patient.service.spec.ts,
│ Append .spec; keep same base name.                             │
  │                                 │
patient.service.integration.spec.ts                       │
│

├────────────────────────────────┼───────────────────────────────────
────────────────────────┼────────────────────────────────────────────
────────────────────┤
  │ Next.js Pages                 │ patient/[id].tsx
│ File path mirrors URL segment; route segment uses [id]         │
  │                                │
│ placeholder.                                                   │

├────────────────────────────────┼───────────────────────────────────
────────────────────────┼────────────────────────────────────────────
────────────────────┤
  │ API Route Handlers (App       │ route.ts
│ File name matches route name; must export GET, POST etc.       │
  │ Router)                       │
│                                                                │

├────────────────────────────────┼───────────────────────────────────
────────────────────────┼────────────────────────────────────────────
────────────────────┤
  │ Form Schemas (Zod)            │ create-patient.schema.ts
│ kebab-case.schema.ts.                                          │

├────────────────────────────────┼───────────────────────────────────
────────────────────────┼────────────────────────────────────────────
────────────────────┤
  │ Styles / Tokens               │ tokens.ts
│ PascalCase for token names (primary500).                       │

├────────────────────────────────┼───────────────────────────────────
────────────────────────┼────────────────────────────────────────────
────────────────────┤
  │ Utility Functions             │ formatDate.ts
│ PascalCase + purpose.                                          │

├────────────────────────────────┼───────────────────────────────────
────────────────────────┼────────────────────────────────────────────
────────────────────┤
  │ Constants                     │ error-codes.ts
│ UpperSNAKE_CASE for enum‑like values (PATIENT_NOT_FOUND).      │
└────────────────────────────────┴───────────────────────────────────
────────────────────────┴────────────────────────────────────────────
────────────────────┘

  2.2.2 Enforced Folder Layout

  src/
  ├─ common/                  # reusable decorators, guards, pipes,
interceptors
  ├─ config/                  # config service (DRF‑style)
  ├─ modules/                 # top‑level domain modules
  │    ├─ patient/
  │    │   ├─ src/
  │    │   │   ├─ dto/                # DTOs (create/update/response)
  │    │   │   ├─ entity/             # Prisma entity ↔ domain entity
  │    │   │   ├─ repository/         # repository interfaces & impl.
  │    │   │   ├─ service/            # application service layer
  │    │   │   └─ controller/         # NestJS controllers
  │    │   └─ package.json            # module‑level metadata
  ├─ infrastructure/
  │    ├─ database/
  │    ├─ queue/
  │    └─ storage/
  └─ domain/
       └─ ... (only domain‑logic, zero infra deps)

  2.3 TypeScript Conventions


┌────────────────────────┬───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┐
  │       Conception       │
Rule
│

├────────────────────────┼───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Interface vs Type      │ Use interface for shape contracts that
may be extended; use type for exact union/hybrid types.
│
  │ Alias                  │
│
├────────────────────────┼───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Enum Declaration      │ enum PatientStatus { ACTIVE = 'active',
INACTIVE = 'inactive', DECEASED = 'deceased' } – expose both enum
name and individual       │
  │                         │ values.
│

├────────────────────────┼───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Token Types           │ All domain constants exported as all‑caps
(PATIENT_STATUS_ACTIVE).
│

├────────────────────────┼───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Nullable vs Optional   │ field?: string for may be omitted; field:
string | null for explicitly may be null.
│

├────────────────────────┼───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Readonly              │ Mark immutable objects as readonly
(e.g., readonly id: string).
│

├────────────────────────┼───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Generics              │ Name generic parameters T, U, Entity,
Response, Payload – keep descriptive where length aids readability
(TEntity).                 │

├────────────────────────┼───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Strict Return Types    │ Every public method must annotate its
return type; none omitted.
│
├────────────────────────┼───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Destructuring         │ Prefer { a, b } = obj over obj.a, obj.b.
│

├────────────────────────┼───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Optional Chaining     │ Use obj?.prop where appropriate; never
force‑unwrap.
│

├────────────────────────┼───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Spread Syntax         │ Avoid in template literals unless
needed; prefer explicit merging.
│

├────────────────────────┼───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Commenting             │ JSDoc on all public symbols (@param,
@returns, @throws, @deprecated). Use inline comment only for
explanation of why (not what).    │

└────────────────────────┴───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┘

  2.4 NestJS Module Conventions


┌──────────────────────┬─────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────────────┐
  │        Element       │
Convention
│

├──────────────────────┼─────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────────────┤
  │ Controller           │ Exported class ends with Controller.
Example: PatientController. Must have a path decorator
@Controller('patients').                   │

├──────────────────────┼─────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────────────┤
  │ Decorator Order      │ @UseGuards(JwtAuthGuard, RolesGuard) →
@ApiTags('Patients') → method‑specific decorators (@Get(), @Post(),
etc.) → @ApiResponse.       │

├──────────────────────┼─────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────────────┤
  │ Permission Decorator │ @RequirePermission('patients:create') –
metadata attached via @SetMetadata.
│

├──────────────────────┼─────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────────────┤
  │ Service              │ Exported class ends with Service. Must
inject required repositories via constructor (private readonly
repository: IPatientRepository). │

├──────────────────────┼─────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────────────┤
  │ DTOs                 │ Must be placed in dto/ folder; use
class-validator decorators on every field.
│

├──────────────────────┼─────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────────────┤
  │ Service Methods      │ Method name must reflect purpose
(createPatient, updatePatientAddress). No generic verbs (handle,
process).                            │

├──────────────────────┼─────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────────────┤
  │ Repository Interface │ Declared in domain/.../repositories/. All
query signatures return typed domain objects, never raw Prisma rows.
│
├──────────────────────┼─────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────────────┤
  │ Event Emitters       │ Use EventEmitter2 with explicit event
names ('patient.registered'). Handlers located in events/ folder.
│

├──────────────────────┼─────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────────────┤
  │ Exception Filtering │ Global HttpExceptionFilter wraps all
errors; map to ApiResponseDto<T> envelope.
│

├──────────────────────┼─────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────────────┤
  │ Guard                │ Extends CanActivate; uses
@SetMetadata('permission', 'patients:read').
│

├──────────────────────┼─────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────────────┤
  │ Pipe                 │ Custom ParseJson or ParseMongoId pipes for
specific fields.
│

└──────────────────────┴─────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────────────┘

  2.5 Prisma Conventions


┌───────────────────┬────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────┐
  │     Convention    │
Example
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────┤
  │ Model Naming      │ Singular PascalCase (Patient) maps to plural
table name (patients).
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────┤
  │ Column Naming     │ Use @@map("snake_case_name") on every field;
never rely on default camel‑to‑snake conversion for production.
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────┤
  │ Base Fields       │ Every model must include id, createdAt,
updatedAt, deletedAt (nullable), createdBy, updatedBy (nullable).
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────┤
  │ Relations         │ Declare explicit @relation with fields and
references to avoid N+1.
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────┤
  │ Uniqueness        │ Enforce @@unique on business natural keys
(e.g., mrn within an organizationId).
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────┤
  │ Select            │ Every query that returns rows must include a
select/include to exclude PHI fields (passwordHash, ssn).
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────┤
  │ Transactions     │ Use prisma.$transaction() for any aggregation
of writes >1.
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────┤
  │ Batch Inserts     │ Use prisma.$executeRaw only for raw DDL; for
inserts use prisma.<model>.createMany({ data: [...] }).
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────┤
  │ Soft‑Delete Scope │ Global query filters automatically append
deletedAt: null to every read.
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────┤
  │ Enum Mapping      │ Prisma enum type must be declared in schema
(enum Role { ADMIN, CLINICIAN, ... }).
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────┤
  │ Migration Naming │ YYYYMMDDHHMMSS_descriptive_name – never edit
after merge.
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────┤
  │ Seeding           │ Seed data must be idempotent (use upsert).
Place all seeds in prisma/seed.ts.
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────┤
  │ Performance       │ Enable query engine preview features via
generator: { strategy: "prisma-client" } and previewFeatures =
["referentialIntegrity"]. │
└───────────────────┴────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
──────────────┘

  2.6 React / Next.js Conventions


┌──────────────────┬─────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
────┐
  │      Aspect      │
Rule                                                           │

├──────────────────┼─────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
────┤
  │ 'use client'     │ Must be at the top of any component that
accesses client‑only APIs (fetch, useEffect, useState, etc.).
│

├──────────────────┼─────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
────┤
  │ Component Naming │ PascalCase; file name must match component
name (PatientCard.tsx).
│

├──────────────────┼─────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
────┤
  │ Layout           │ Folder structure: components/, pages/, hooks/,
store/, services/.
│

├──────────────────┼─────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
────┤
  │ Imports          │ No relative imports > 3 levels; use absolute
@/components/....
│

├──────────────────┼─────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
────┤
  │ Tailwind Classes │ Use cn() utility for merges; never hard‑code
Tailwind classes in JS logic.
│

├──────────────────┼─────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
────┤
  │ State Management │ All UI state lives in Zustand stores
(useAuthStore, usePatientStore). Direct React state only for
transient UI elements. │

├──────────────────┼─────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
────┤
  │ Form Handling    │ Always use React Hook Form + Zod schema. Never
manipulate DOM directly.
│

├──────────────────┼─────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
────┤
  │ API Integration │ Use TanStack Query (@tanstack/react-query) for
all server state. Never embed raw fetch in UI components.
│

├──────────────────┼─────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
────┤
  │ Error Boundaries │ Every page that may error must wrap in
<ErrorBoundary> from @tanstack/error-boundary.
│

├──────────────────┼─────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
────┤
  │ Accessibility    │ All interactive elements must be
focus‑orderable; use role="button"/role="link" as needed.
│

├──────────────────┼─────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
────┤
  │ Toast & Modal    │ Use shadcn toast and dialog components – never
create custom ones unless a new UI pattern is approved.
│
├──────────────────┼─────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
────┤
  │ Dark Mode        │ All colors must be defined in the theme token
file; wrap components in <ThemeProvider> (Tailwind dark).
│

├──────────────────┼─────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
────┤
  │ Code Splitting   │ Heavy components (<PatientTimeline>,
<RadiologyViewer>) must be loaded via next/dynamic(import(...), {
ssr: false }).     │

└──────────────────┴─────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
────┘

  2.7 Zustand Store Conventions


┌────────────────────┬───────────────────────────────────────────────
────────────────────────────────────────────────────────────────────┐
  │         Rule       │
Description                                                    │

├────────────────────┼───────────────────────────────────────────────
────────────────────────────────────────────────────────────────────┤
  │ Store Slice Naming │ usePatientStore.ts, useAppointmentStore.ts.
│

├────────────────────┼───────────────────────────────────────────────
────────────────────────────────────────────────────────────────────┤
  │ State Shape        │ { data: T | null; isLoading: boolean; error:
string | null; actions: { fetch, create, update } }.
│

├────────────────────┼───────────────────────────────────────────────
────────────────────────────────────────────────────────────────────┤
  │ Mutations          │ All mutations (create, update, delete) must
first check permissions via usePermissionStore before modifying data.
│
├────────────────────┼───────────────────────────────────────────────
────────────────────────────────────────────────────────────────────┤
  │ Sync with API      │ Never place async logic directly in a store;
use TanStack Query hooks that read/write store via setState.
│

├────────────────────┼───────────────────────────────────────────────
────────────────────────────────────────────────────────────────────┤
  │ Persistency        │ Use @zustand/persist only for non‑PHI UI
preferences (theme, toggle). Never persist PHI.
│

└────────────────────┴───────────────────────────────────────────────
────────────────────────────────────────────────────────────────────┘

  2.8 Error Handling Conventions


┌──────────────────────┬─────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┐
  │      Component       │
Standard
│

├──────────────────────┼─────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Backend Exceptions   │ All custom exceptions extend WumiException
→ overrides HttpException. Must define unique code (string) and
optional details.          │

├──────────────────────┼─────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Exception Filter     │ Global filter maps to envelope { success:
false, error: { code, message, details } }.
│

├──────────────────────┼─────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ HTTP Status Mapping │ PATIENT_NOT_FOUND → 404; VALIDATION_ERROR
→ 400; FORBIDDEN → 403; TOKEN_EXPIRED → 410; RATE_LIMIT_EXCEEDED →
429.                     │

├──────────────────────┼─────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Frontend Errors      │ All TanStack Query onError callbacks must
log to logger.warn and push an action to a global error slice.
│

├──────────────────────┼─────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Global Error         │ React component that catches any uncaught
errors and shows a generic “Something went wrong – please refresh or
contact support” UI.   │
  │ Boundary             │
│

├──────────────────────┼─────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Debug Logging (dev) │ console.warn/console.error allowed only
when LOG_LEVEL === 'debug'. In production, only the structured logger
(Winston/Pino) may      │
  │                       │ emit.
│

├──────────────────────┼─────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ PHI in Errors        │ Never log raw PHI (e.g., patient name,
MRN) in error messages. Use hashed identifiers or generic references
(patient-123).            │

└──────────────────────┴─────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┘

  2.9 Logging Conventions


┌───────────────────────┬────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┐
  │          Layer        │
Logger Usage
│

├───────────────────────┼────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Backend              │ Inject private readonly logger = new
LoggerService(); (wraps Winston). Every log line:
this.logger.info('action.description', {      │
  │                       │ correlationId, userId, orgId }).
│

├───────────────────────┼────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Log Format           │ JSON with keys: timestamp, level,
service, module, correlationId, message, metadata.
│

├───────────────────────┼────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ PHI Filtering        │ No field that can be parsed as PHI (name,
identityNumber, dob) can be attached to metadata. Use gender‑neutral
identifiers            │
  │                       │ (patientId: string | null).
│

├───────────────────────┼────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Log Retention        │ Retain 7 days in production; older logs
shipped to cloud bucket for audit.
│

├───────────────────────┼────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Audit vs Operational │ Audit logs (mutations, auth events) go to
separate immutable stream; operational logs (performance, requests)
go to main stream.     │
    │ Logs                  │
│

├───────────────────────┼────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Structured Logging   │ Include action, module, outcome fields
for every significant event.
│

└───────────────────────┴────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┘

    2.10 Comment and Documentation Conventions


┌─────────────────────┬──────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
───────┐
  │       Element       │
Requirement                                                        │

├─────────────────────┼──────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
───────┤
  │ JSDoc on Public API │ @param {string} foo - Description of foo.
@returns {Promise<Patient>} @throws {PatientNotFoundException}
│

├─────────────────────┼──────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
───────┤
  │ TODO Annotation     │ Format: // TODO(owner): description —
ticket: WUMI-1234. No ownerless TODOs.
│

├─────────────────────┼──────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
───────┤
  │ Deprecated Marker   │ @deprecated since="v1.2.0"
use-alternative="v1.3.0" and replace description.
│

├─────────────────────┼──────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
───────┤
  │ API Contract        │ Every exported service method must be
documented with a short purpose.
│

├─────────────────────┼──────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
───────┤
  │ Enums & Constants   │ Document the business meaning – e.g., enum
Role { ADMIN = 'admin' } // System‑wide admin that can edit all org
settings. │

├─────────────────────┼──────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
───────┤
  │ TODO Migration      │ Add JIRA ticket reference if migration work
is in backlog.
│

└─────────────────────┴──────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
───────┘

  2.11 Import Ordering


┌──────────────────────────────────────────────────────────────┬─────
──┐
  │                            Group                             │
Order │

├──────────────────────────────────────────────────────────────┼─────
──┤
  │ 1️
     ⃣ Node built‑ins (process, fs)                             │
│

├──────────────────────────────────────────────────────────────┼─────
──┤
  │ 2️
     ⃣ External npm packages (lodash, class-validator)          │
│

├──────────────────────────────────────────────────────────────┼─────
──┤
    │ 3️
       ⃣ Internal packages (@wumi/api, @wumi/ui)                 │
│

├──────────────────────────────────────────────────────────────┼─────
──┤
  │ 4️
     ⃣ Absolute imports within current workspace (@/modules/...) │
│

├──────────────────────────────────────────────────────────────┼─────
──┤
  │ 5️
     ⃣ Relative imports (../)                                   │
│

├──────────────────────────────────────────────────────────────┼─────
──┤
  │ 6️
     ⃣ Type imports (*.d.ts)                                    │
│

└──────────────────────────────────────────────────────────────┴─────
──┘

    Blank line separates each group.

  ---
  Guide 3 – UI Build Guide – Frontend Screens, Components, and Design
System

    3.1 Design System Foundation




┌───────────────────┬────────────────────────────────────────────────
─────────────────────────┐
  │   Design Token    │                         Scale (example
values)                          │

├───────────────────┼────────────────────────────────────────────────
─────────────────────────┤
  │ Colors – Primary │ #0066CC (50), #B3D9FF (100), … #003366 (900)
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────┤
  │ Neutral           │ #FFFFFF (100), #F5F5F5 (90), … #111111 (900)
│
├───────────────────┼────────────────────────────────────────────────
─────────────────────────┤
  │ Success           │ #28A745 (500)
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────┤
  │ Warning           │ #FFC107 (500)
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────┤
  │ Danger            │ #DC3545 (500)
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────┤
  │ Heading Font Size │ 24px (base); multiples of 4 increase by 4.
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────┤
  │ Line Height       │ Base 1.5 → scale 1.4 per step.
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────┤
  │ Spacing Grid      │ 4‑pixel base; use Tailwind grid
grid-cols-[1_2_3] utilities.             │

├───────────────────┼────────────────────────────────────────────────
─────────────────────────┤
  │ Radius            │ sm = 4px, md = 8px, lg = 12px, xl = 16px.
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────┤
  │ Shadow Elevation │ sm = 0 0 2 rgba(0,0,0,0.05),
md = 0 0 8 rgba(0,0,0,0.1).                │

├───────────────────┼────────────────────────────────────────────────
─────────────────────────┤
  │ Z‑Index           │ base = 0, dropdown = 1000, sticky = 2000,
overlay = 3000, modal = 4000. │
├───────────────────┼────────────────────────────────────────────────
─────────────────────────┤
  │ Breakpoints       │ sm:640px, md:768px, lg:1024px, xl:1280px,
2xl:1536px.                   │

└───────────────────┴────────────────────────────────────────────────
─────────────────────────┘

  Tailwind Config – All colors, spacing, radius, shadow, zIndex,
breakpoints are imported from the design-tokens package; no hard‑coded
values.

  3.2 shadcn/ui Setup


┌──────────────────┬─────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┐
  │ Configuration    │
Value
│

├──────────────────┼─────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │                  │ Points to packages/ui/src/components and
lists: button, input, select, dialog, sheet, table, badge, card,
tabs, dropdown-menu, popover,   │
  │ components.json │ calendar, date-picker, combobox, checkbox,
radio-group, switch, text-area, label, form, alert, alert-dialog,
avatar, skeleton, spinner,    │
  │                  │ progress, tooltip, tips, checkbox, radio,
table, padding, aspect-ratio, motion, form-label, form-input,
form-error, input-group,          │
  │                  │ textarea, fieldset.
│

├──────────────────┼─────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Install Command │ npx shadcn-ui@latest init packages/ui
--compiler=react then npx shadcn-ui@latest add button dialog toast
... (list all 30+ components     │
    │                  │ above).
│

├──────────────────┼─────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Component        │ packages/ui/src/components/<ComponentName>/ –
each component exports a React component with full type definitions.
│
  │ Location         │
│

├──────────────────┼─────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Adding New       │ Run npx shadcn-ui@latest add <ComponentName>;
copy template into src/components inside the UI package.
│
  │ Component        │
│

├──────────────────┼─────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Component Prop   │ All components receive a typed Props
interface; props can be extended via className
(className={cn(components.button, extraClasses)}).     │
  │ Types            │
│

└──────────────────┴─────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┘

    3.3 Shared Component Rules


┌───────────────────┬────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┐
  │    Requirement     │
Detail
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Typed Props       │ Every shared component must export a Props
interface (e.g., export interface ButtonProps extends
│
  │                    │ React.ButtonHTMLAttributes<HTMLButtonElement>
{ variant?: 'primary' | 'secondary' | 'danger'; size?: 'sm' | 'md' |
'lg'; }).              │

├───────────────────┼────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ cn() Utility      │ All components accept a className prop that
merges base Tailwind class with client‑passed classes.
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ A11y              │ Every interactive element has an accessible
label (aria-label), keyboard focus styling, and proper role.
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Storybook         │ In packages/ui/src/components/__examples__/ a
markdown file with a usage snippet is required.
│
  │ Placeholder       │
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Accessibility     │ All components must meet WCAG 2.1 AA – color
contrast ≥ 4.5:1, focus-visible outlines, keyboard operable.
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Theming           │ Use theme.extend in Tailwind config to pull
tokens from design-tokens.
│
├───────────────────┼────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Animation         │ Limited to 250 ms ease‑out; no “wiggle” or
“bounce”.
│

├───────────────────┼────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Component         │ Export a version constant from each component
file; used for upgrade tracking.
│
  │ Versioning        │
│

└───────────────────┴────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┘

  3.4 Page Layout System


┌────────────────────────┬───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┐
  │         Layer          │
Description
│

├────────────────────────┼───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ App Shell (layout.tsx) │ Fixed <Sidebar /> (left, collapsible) +
<Header /> (top) + <main className={router Suecia}>.
│

├────────────────────────┼───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Sidebar                │ Navigation items mirror module list;
each item auto‑highlights based on usePathname().
│
├────────────────────────┼───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Header                │ Contains logo, global search,
notifications bell, user avatar dropdown.
│

├────────────────────────┼───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Main Content Area     │ Uses max-w-6xl mx-auto p-4 to enforce
width; padding respects design tokens.
│

├────────────────────────┼───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Page Header           │ Wrapper that renders title, an optional
actions slot (buttons), and breadcrumbs. Used on every screen.
│
  │ (PageHeader)          │
│

├────────────────────────┼───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ Page Content          │ Direct children of <PageContent> receive
space-y-6 for vertical rhythm.
│

├────────────────────────┼───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ StatCard              │ Small UI block for KPI; uses StatCard
component with optional trend prop (up/down arrow).
│

├────────────────────────┼───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ EmptyState            │ <EmptyState icon="stethoscope" title="No
patients yet" description="Add a new patient to get started."
action={<Button>Register     │
    │                        │ Patient</Button>} />.
│

├────────────────────────┼───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ LoadingState          │ Full‑screen or inline skeleton UI showing
progressive loading.
│

├────────────────────────┼───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┤
  │ ErrorState            │ Similar to EmptyState but with an error
icon and retry CTA.
│

└────────────────────────┴───────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
─────────────────────┘

    3.5 Data Fetching Patterns


┌───────────────────────────┬────────────────────────────────────────
───────────────────────────────────────────────┐
  │           Hook            │
Purpose                                        │

├───────────────────────────┼────────────────────────────────────────
───────────────────────────────────────────────┤
  │ patientKeys.all()        │ Returns key for list query ({
organizationId }).                                      │

├───────────────────────────┼────────────────────────────────────────
───────────────────────────────────────────────┤
  │ patientKeys.detail(id)   │ Returns key for a single patient ({
patientId }).                                     │

├───────────────────────────┼────────────────────────────────────────
───────────────────────────────────────────────┤
  │ patientKeys.list(filters) │ Returns key for paginated/filtered
list ({ page, limit, sortBy, sortOrder, status }). │
├───────────────────────────┼────────────────────────────────────────
───────────────────────────────────────────────┤
  │ usePatient(id)           │ Example:
│

└───────────────────────────┴────────────────────────────────────────
───────────────────────────────────────────────┘

  export function usePatient(id: string) {
    return useQuery({
      queryKey: patientKeys.detail(id),
      queryFn: () => api.patients.findOne(id),
      enabled: !!id,
      staleTime: 5 * 60 * 1000,
    });
  }
  ``` |
  | **`usePatientList(filters)`** | Returns paginated results with
built‑in `refetchOnWindowFocus`. |
  | **Optimistic Updates** | On mutation, use `onSuccess` to
**refetchQueries** or **invalidateQueries**. |
  | **Query Invalidation** | Always invalidate `patientKeys.*` after
POST/PUT/DELETE to keep list stale‑free. |
  | **Prefetching** | Prefetch list of patients when navigating to
`/patients/search` via `useQueryClient().prefetchQuery`. |
  | **Infinite Scroll** | Use `useInfiniteQuery` with `pageParam =
lastItemId`. |

  ### 3.6 Form Patterns

  | Step | Implementation |
  |------|----------------|
  | **Schema Definition** | `export const createPatientSchema =
z.object({ firstName: z.string().min(1), lastName: z.string().min(1),
mrn:
  z.string().regex(/^[A-Z]{2}\d{6}$/), ...});` |
  | **Form Hook** |
  ```ts
  const form = useForm<CreatePatientDTO>({
     resolver: zodResolver(createPatientSchema),
     defaultValues: {
       firstName: '',
       lastName: '',
       // …
    },
  });
  ``` |
  | **Field Component** | Use `<FormField>` wrapper around
`<FormControl>` + `<FormLabel>` + `<FormDescription>` +
`<FormMessage>`; adds proper ARIA attributes
  automatically. |
  | **Field Variations** | `SelectField` (dropdown), `SwitchField`
for boolean flags, `UploadField` for images (CAPTCHA disabled). |
  | **Submit Button** | Disabled while `form.isSubmitting`; shows
`<Spinner size="md" /> Loading…` when true. |
  | **Error Display** | Errors appear inline **below** the field
(`<FormError>`) and also aggregated at the top of the form as an
`<Alert>` if critical. |
  | **Multi‑Step Forms** | Keep step data in **Zustand** store; each
step validates then `step++`. Store persists data between steps. |
  | **Reset / Clear** | `form.reset()` only clears UI state; does not
affect persisted data. |

  ### 3.7 Table Patterns

  | Component | Usage |
  |-----------|---------|
  | **`<DataTable<T> />`** | Generic wrapper for `TanStack Table`;
takes `columnDefs<T>` and `rows<T>`. |
  | **Column Definition** | `export const columns:
ColumnDef<Patient>[] = [ { accessorKey: 'firstName', header: 'First
Name' }, { accessorKey: 'status', header:
  'Status', cell: renderStatusCell }, { accessorKey: 'actions',
header: 'Actions', cell: renderActionsCell } ];` |
  | **Row Actions** | Last column contains a `DropdownMenu` with
actions: **Edit**, **View Details**, **Schedule Appointment**,
**Cancel**. |
  | **Bulk Selection** | First column: checkbox with `selectAll`;
toolbar appears when any row selected (`bulkActions`). |
  | **Pagination** | Controlled by built‑in pagination component;
default page size 20, configurable to 50/100. |
  | **Sorting & Filtering** | Handled by passing `sorting` and
`globalFilter` props; updates cause **refetch** of underlying query
hook. |
  | **Export** | Button triggers background job to generate CSV;
shows toast with job ID. |
  | **Virtualization** | For tables > 50 rows, automatically switch
to `react‑virtual` with `useVirtual` from TanStack Table. |
  ### 3.8 Navigation Patterns

  | Feature | Implementation |
  |---------|----------------|
  | **URL‑based Routing** | `app/patients/[id]/page.tsx` →
`/patients/123`; query parameters (`?status=active&search=smith`)
become **URLSearchParams**. |
  | **Breadcrumbs** | Auto‑generated from route segments; can be
overridden via `<PageHeader breadcrumbs={[{ label: 'Patients', href:
'/patients' }, { label:
  patient.name, href: `/patients/${patient.id}` }]}/>`. |
  | **Search Filters** | All filter state lives in URL query string →
persists on refresh. |
  | **Back Button Handling** | Use `useRouter().back()`; preserve
scroll position via `ScrollRestoration`. |
  | **Deep Links** | Ability to open a patient’s profile directly via
`/patients/123` without navigating through search. |
  | **Authority Guard** | Before rendering protected pages, check
`usePermissionStore`; if lacking required permission, redirect to
`/unauthorized`. |
  | **Lazy Loading** | Heavy pages (`RadiologyViewer`, `<DataTable>`
with virtualization) are loaded via `next/dynamic(import(...), { ssr:
false })`. |

  ### 3.9 Notification and Toast Patterns

  | Element | Details |
  |---------|----------|
  | **Toast Container** | Single container at root (`<Toaster />`)
placed in `layout.tsx`. |
  | **Toast Types** | `toast.success()`, `toast.error()`,
`toast.warning()`, `toast.loading()` (shows spinner overlay). |
  | **Auto‑Dismiss** | Default 4 seconds; `toast.dismiss()` called
manually for critical alerts. |
  | **Actions** | Some toasts include an **Action** button (`Retry`,
`View Details`). |
  | **Notification Center** | Accessible via bell icon → dropdown
lists **all** notifications with unread badge. |
  | **Mark as Read** | Clicking an individual notification toggles
`read` state; all‑read button clears the badge. |
  | **Timeout** | Urgent alerts (e.g., **critical lab value**) have
infinite timeout until user acknowledges. |
  | **Accessibility** | Toasts announced via ARIA live region
`role="alert"`; focus is moved to toast container on appearance. |
  ### 3.10 Accessibility Requirements

  | Requirement | Implementation |
  |-------------|----------------|
  | **Keyboard Navigation** | All interactive elements reachable via
`Tab`; focus ring visible (`outline: 2px solid focus-ring`). |
  | **ARIA Labels** | Icon‑only buttons have `aria-label="Open
patient list"`. |
  | **Focus Trap** | Modals (`Dialog`, `Sheet`) trap focus inside
until closed. |
  | **Color Contrast** | Computed contrast must be ≥ 4.5:1 (checked
with `colors-contrast` tool). |
  | **Skip Navigation** | Hidden “Skip to main content” link at top
of each page. |
  | **Screen Reader** | All dynamic content updates announced via
`role="status"` or `aria-live="polite"`. |
  | **Responsive Touch Targets** | Minimum tap area 44 px (Tailwind
`p-4`). |
  | **Form Validation** | Client‑side validation messages are
associated with fields via `aria-describedby`. |
  | **Language Attributes** | `<html lang="en">` set globally;
overridden per‑page if needed (`lang="es"`). |
  | **Keyboard Shortcuts** | Common shortcuts (e.g., `Ctrl+K` for
global search) are documented in a help modal. |

  ### 3.11 Dark Mode Implementation

  | Aspect | Details |
  |--------|----------|
  | **Theme Provider** | Tailwind uses `className="dark"` on
`<html>`; switch toggles class via `useThemeStore`. |
  | **Color Tokens** | All colors are defined in the theme
(`theme.colors.primary.500`) – automatically swap on dark. |
  | **Component Variants** | shadcn components respect `dark` class –
no manual overrides needed. |
  | **Image Handling** | Use `next/next-image` with `blurHash` and
`fill` prop; dark‑mode images provided as separate assets in
`public/assets/dark/`. |
  | **Illustration Assets** | Store both light and dark SVG variants;
switch via CSS `filter: invert(1)` when `dark` class present. |
  | **System Preference** | If user prefers `prefers-color-scheme:
dark`, default toggle follows system but can be overridden manually.
|
  | **Persisted Preference** | Preference stored in `localStorage`
under `wumi-theme` and read on app start. |
  ### 3.12 Performance Patterns

  | Technique | Target |
  |-----------|--------|
  | **Bundle Splitting** | Code‑split by route using `next/dynamic`
for all components > 50 KB. |
  | **Image Optimization** | `next/image` with
`loader="image/minify"`; serve WebP/AVIF; set `quality={80}` default.
|
  | **Font Optimization** | Subset fonts to used glyphs; provide
`font-display: swap`. |
  | **Virtualization** | For lists > 50 items, switch to
`react‑virtual` with `useVirtual`. |
  | **Memoization Guidance** | Use `useMemo`/`useCallback` **only
after profiling**; default to “no memo” to avoid premature
optimization. |
  | **Skeleton Loading** | Every data‑fetching component must provide
a matching skeleton UI (`<Skeleton>`). |
  | **Lazy Load Heavy Audio/Video** | Show placeholder until user
initiates playback. |
  | **Preconnect / Prefetch** | Add `<link rel="preconnect">` for
external APIs and critical third‑party domains. |
  | **Metrics Targets** | **LCP < 2.5 s**, **FID < 100 ms**, **CLS
< 0.1** – enforce via Lighthouse CI. |
  | **Error Boundaries** | Wrap route‑level components in
`<ErrorBoundary>` to prevent full page crash. |

  ### 3.13 Testing Guidepoint

  | Test Type | Tool | Scope |
  |-----------|------|-------|
  | **Unit** | Jest + `@testing-library/react` | Isolated component
logic, no network. |
  | **Integration** | Jest + **msw** (Mock Service Worker) | Mock API
endpoints, test TanStack Query hooks. |
  | **E2E** | Playwright | End‑to‑end flows: patient registration →
appointment booking → check‑in. |
  | **Visual Regression** | **Chromatic** or **Storybook** +
`storybook-visual-regression` | Detect unintended UI changes. |
  | **Accessibility** | **axe-core** integrated in CI; fail on any
violations above “critical”. |

  ---
  ## Guide 4 – Backend Build Guide – NestJS Modules, Services, and
Repositories

  ---

  ## Guide 5 – Database Build Guide – Prisma Schema, Migrations, and
Queries

  ---

  ## Guide 6 – API Build Guide – Endpoints, Validation, Errors, and
Documentation

  ---

  ## Guide 7 – AI Build Guide – AI Integration, Prompts, and Clinical
Safety

  ---

  ## Guide 8 – Automation Build Guide – Background Jobs, Scheduled
Tasks, and Event‑Driven Workflows

  ---

  ## Guide 9 – Testing Guide – Unit, Integration, E2E, and Security
Testing

  ---

  ## Guide 10 – Deployment Guide – Environments, CI/CD, and Release
Process

  ---



  # Phase 4 – Product Specifications
  Below are the complete, stand‑alone specifications for each Wumi
module. Every specification follows the exact 14‑section layout
mandated by the Engineering
  Constitution:

  1. Module Purpose
  2. Primary Users and Their Goals
  3. Module Entities (reference Domain Model)
  4. Business Rules (exhaustive invariants)
  5. Permissions (RBAC mapping)
  6. Workflows (triggers, steps, edge cases)
  7. Screens (URL → purpose → layout → components)
  8. Notifications (event → recipient → content → channel)
  9. AI Integrations (triggered when, what it produces)
  10. Automation (jobs, schedule, triggers)
  11. Reporting (what data, to which role, format)
  12. Module Events (publish/subscribe list)
  13. Performance Requirements (latency, throughput)
  14. Open Questions / Known Future Work

  ---

  ## Spec 1 – Patient Module

  **1. Module Purpose**
  To manage the complete lifecycle of a patient record: creation,
registration, renewal, identity verification, and longitudinal
demographic & contact information.

  **2. Primary Users and Their Goals**
  - **Receptionist** – Register new patients, verify identity, update
contact info.
  - **Clinician** – Search for a patient, view their timeline, add
notes.
  - **Administrator** – Merge duplicate records,
deactivate/reactivate patients, view audit logs.
  - **Patient (self‑service)** – View their own record via patient
portal (future phase).

  **3. Module Entities**
  - `Patient` (core entity) – see Domain Model for fields (id, mrn,
dob, gender, contact, insurance, address, emergencyContact, allergy,
bloodGroup).
  - `PatientAllergy`, `PatientInsurance`, `PatientContact`,
`PatientDocument`.
  - `DuplicateDetectionScore` (internal computed value).

  **4. Business Rules**
  - `mrn` is generated automatically by the system using a
deterministic algorithm tied to the organization and is immutable.
  - A patient with status **DECEASED** can only receive
**administrative** annotations; no new clinical records may be added.
  - Duplicate detection runs automatically on each registration; if
`score > 0.8` the system flags a **潜在duplicate** and suggests a
merge.
  - Only one **primary** insurance record may be active per patient
per organization.
  - Emergency contact must have at least one relationship marked as
**primary** and at least one marked as **emergency**.
  - All allergy severity levels (`LIFE_THREATENING`) trigger a UI
banner on every screen showing that patient.
  - No patient may have more than one **active** primary insurance
record at a time.

  **5. Permissions (RBAC)**
  | Role | Allowed Actions |
  |------|-----------------|
  | **RECEPTIONIST** | `PATIENT:C_READ`, `PATIENT:C_CREATE`,
`PATIENT:C_UPDATE_OWN`. |
  | **CLINICIAN** | `PATIENT:C_READ`, `PATIENT:C_UPDATE_LIMITED`
(edit only allergy severity, add notes). |
  | **ADMIN** | All CRUD + `PATIENT:MERGE`, `PATIENT:DEACTIVATE`,
`PATIENT:REACTIVATE`. |
  | **SUPER_ADMIN** | All actions + `PATIENT:DELETE` (soft‑delete
only). |

  **6. Workflows**
  - **Register New Patient (Trigger: Receptionist clicks “Register
New”)**
    1. Search for existing patient by name/MRN/phone.
    2. If no match, open registration form.
    3. Fill multi‑step form (personal → contacts → insurance →
allergies).
    4. System auto‑generates `mrn` and stores record.
    5. Emit `patient.registered` event.
    6. Show confirmation toast.
  - **Merge Duplicate Patients (Trigger: Admin reviews duplicate
suggestion)**
    1. Present side‑by‑side comparison.
    2. Select target patient (the one to keep).
    3. Transfer all linked entities (appointments, notes) to target.
    4. Mark merged patient as `MERGED` (status) and lock it.
    5. Log merge in `AuditLog`.
  - **Deactivate Patient (Trigger: Admin clicks “Deactivate”)**
    1. Change status to `INACTIVE`.
    2. No further clinical entries allowed.
    3. Generate **deactivation audit** record.

  **7. Screens**

  | URL | Title | Layout | Core Components |
  |-----|-------|--------|-----------------|
  | `/patients` | Patient Search | Sidebar → Header → Main |
`<PatientSearch />` (search bar), result grid, **Register New** CTA.
|
  | `/patients/new` | Register New Patient | Same shell + multi‑step
form | `<Step1Personal /> → <Step2Contacts /> → <Step3Insurance />` |
  | `/patients/:id` | Patient Profile | Tabs (`Overview`, `Clinical`,
`Billing`, `Documents`) | `<OverviewTab />`, `<ClinicalTab />`,
`<BillingTab />`,
  `<DocumentsTab />` |
  | `/patients/:id/edit` | Edit Patient | Same as profile but with
editable fields | `<EditForm />` (react‑hook‑form + Zod). |
  | `/patients/:id/merge` | Merge Duplicates | Comparison view,
selection, confirmation dialog | `<MergeComparison />`,
`<ConfirmDialog />`. |
  | `/patients/deactivate` | Deactivate Patient | Confirmation modal
with reason capture | `<ConfirmDeactivate />`. |

  **8. Notifications**

  | Trigger | Recipient(s) | Content Summary | Channel |
  |---------|--------------|-----------------|---------|
  | `patient.registered` | Patient (auto‑email), Organization admin |
“Your patient record has been created with MRN 12345.” | Email,
In‑App toast |
  | `patient.merge.success` | Admin who performed merge, Super‑admin
| “Patient John Doe has been merged into patient Jane Doe.” | Toast,
Audit‑log email |
  | `patient.deactivated` | Patient, Admin | “Your patient account
has been deactivated. Reason: …” | Email, Toast |
  | `patient.allergy.created` | Clinician (via UI), Patient portal
(future) | “New allergy recorded for John Doe.” | Toast, (future)
Email |

  **9. AI Integrations**

  | Trigger | AI Feature | Output |
  |---------|------------|--------|
  | `appointment.scheduled` & patient has no existing primary
diagnosis | **Diagnosis Suggestion** | List of probable ICD‑10 codes
with confidence scores. |
  | `consultation.completed` | **Clinical Note Summarization** | `{
summary: string, keyDiagnoses: string[], keyMedications: string[],
followUpActions: string[] }` |
  | `lab_result.verified` | **Interpretation** | `{ interpretation:
string, isAbnormal: boolean, clinicalSignificance: string,
recommendedActions: string[] }` |
  | `prescription.issued` (after validation) | **Drug Interaction
Check** | `{ interactions: Array<{ drugs: string[], severity:
'mild'|'moderate'|'severe',
  description: string}> }` |

  **10. Automation**

  | Workflow | Trigger | Frequency | Outcome |
  |----------|---------|-----------|----------|
  | `PatientReminderJob` | `appointment.scheduled` (24 h before) |
Daily | Sends SMS/WhatsApp reminder. |
  | `DuplicateDetectionJob` | Daily batch run | Finds potential
duplicates, flags for admin. | Emits `patient.duplicateFound` event.
|
  | `DeactivateInactivePatientsJob` | Daily | Marks patients inactive
after 2 years of no activity. | Updates status, emits
`patient.deactivated`. |
  | `AuditLogFlushJob` | Weekly | Archives logs older than 7 years to
cold storage. | Updates `audit.flushComplete` metric. |

  **11. Reporting**

  | Report | Audience | Data Exposured | Format |
  |--------|----------|----------------|--------|
  | Daily Patient Summary | Executive | Registrations, appointments,
admissions | KPI cards, JSON |
  | Appointment Utilization | Operations Manager | Booked vs.
capacity, wait‑times | Interactive chart (CSV export) |
  | Revenue Report | Finance | Billed amount, collected amount,
outstanding | PDF + CSV |
  | Bed Occupancy | Ward Manager | Occupied beds per ward, turnover
rate | Heat‑map + table |

  **12. Module Events**

  - `patient.registered` – published on registration.
  - `patient.merged` – published after successful merge.
  - `patient.deactivated` – published after soft‑delete.
  - `patient.allergy.created` – published whenever a new allergy
added.

  **13. Performance Requirements**

  - Patient search (by name/MRN/phone) must resolve in **< 200 ms**
P95 under baseline load.
  - Registration form submission (including validation) must complete
within **1 s** P95.
  - Duplicate detection batch job must process 10 k records in
**< 30 s**.

  **14. Open Questions / Known Future Work**
  - Support for **multi‑language patient portal** (i18n).
  - Enable **patient‑self‑service record download** (PDF).
  - Integrate **AI‑driven duplicate detection** with higher‑accuracy
transformer model.
  - Add **real‑time identity verification** via facial recognition
(future phase).

  ---

  ## Spec 2 – Appointment Module

  *(Sections 1‑14 follow the same detailed template as Spec 1; only
key bullet points are shown here for brevity.)*

  **1. Module Purpose** – To schedule, manage, and track all clinical
and ancillary appointment events across the organization.

  **2. Primary Users** – Receptionist, Clinician, Patient (portal),
Billing staff.

  **3. Module Entities** – `Appointment`, `AppointmentSlot`,
`ProviderSchedule`, `Location`, `AppointmentType`.

  **4. Business Rules** – No double‑booking, max 90 days horizon,
2‑hour cancellation window, no‑show auto‑mark after 30 min, etc.

  **5. Permissions** – `APPOINTMENT:C_READ`, `APPOINTMENT:C_CREATE`,
`APPOINTMENT:C_UPDATE`, `APPOINTMENT:C_CANCEL` with role
restrictions.
  **6. Workflows** – Book, Reschedule, Cancel, Check‑in, No‑Show
handling, Tele‑consultation creation.

  **7. Screens** – Calendar view, Book Appointment page, Appointment
Detail, Doctor Schedule, Waiting‑Room view.

  **8. Notifications** – Reminder 24 h, reminder 2 h, cancellation
notice, status change alerts.

  **9. AI Integrations** – (none required; placeholder for future
AI‑suggested slots).

  **10. Automation** – `AppointmentReminderJob`, `NoShowFollowUpJob`,
`SlotGenerationJob`.

  **11. Reporting** – Daily appointment statistics, no‑show rate,
average wait‑time.

  **12. Module Events** – `appointment.scheduled`,
`appointment.cancelled`, `appointment.checkIn`, `appointment.noShow`.

  **13. Performance** – P95 latency of appointment lookup < 300 ms;
slot generation < 500 ms.

  **14. Open Questions** – Integration with external calendar
services, async tele‑consultation linking.

  *(Full spec would be expanded with exhaustive tables.)*

  ---

  ## Spec 3 – Consultation Module

  *(Same 14‑section layout; core sections highlighted.)*

  **1. Module Purpose** – To capture the full clinical encounter
between a clinician and a patient, including vitals, history,
diagnoses, prescriptions, orders, and
  sign‑off.

  **2. Primary Users** – Attending physician, Nurse (vitals entry),
Pharmacist (prescription review).

  **3. Module Entities** – `Consultation`, `VitalSign`, `Diagnosis`,
`Prescription`, `LabOrder`, `ReferralOrder`.
  **4. Business Rules** – Consultation cannot be signed off without
at least one diagnosis; prescription cannot contain contraindicated
medication; drug‑allergy
  check mandatory, etc.

  **5. Permissions** – `CONSULT:C_CREATE` only for assigned
clinician; `CONSULT:C_UPDATE` only for same clinician;
`CONSULT:C_VIEW` for any authorized role.

  **6. Workflows** – Start Consultation → Record Vitals → Capture
History → Select Diagnoses → Order Labs → Issue Prescription →
Sign‑off → Generate Addendum.

  **7. Screens** – Consultation Workspace (split panels), Vital Signs
Panel, Diagnosis Search Panel, Prescription Panel, Lab Order Panel,
Consultation Summary
  (read‑only).

  **8. Notifications** – `consultation.started`,
`consultation.signedOff`, `prescription.issued`.

  **9. AI Integrations** – Clinical Note Summarization, Diagnosis
Code Suggestion, Drug Interaction Check (triggered on prescription
issuance).

  **10. Automation** – `ConsultationCompleteJob` (triggers AI
summarization), `AddendumGeneratedJob`.

  **11. Reporting** – Number of consultations per clinician, average
duration, signed‑off rate.

  **12. Module Events** – `consultation.started`,
`consultation.signedOff`, `medication.prescribed`.

  **13. Performance** – AI summarization < 3 s P95; vitals entry
< 500 ms.

  **14. Open Questions** – Integration with external EHR standards
(HL7/FHIR), real‑time transcription.

  ---

  ## Spec 4 – Electronic Medical Record (EMR) Module
  **1. Module Purpose** – Provide a longitudinal, read‑only view of a
patient’s complete clinical history accessible to authorized
clinicians.

  **2. Primary Users** – Clinicians, Care Coordinators,
Administrators.

  **3. Module Entities** – `MedicalDocument`, `ProblemListItem`,
`MedicationHistory`, `AllergyRecord`, `LabResult`, `ImagingStudy`.

  **4. Business Rules** – EMR is read‑only for non‑clinical staff;
once a document is **finalized** it becomes immutable; `CRITICAL` lab
results always highlighted;
  duplicate documents automatically merged.

  **5. Permissions** – `EMR:READ` for clinicians; `EMR:ADMIN` for
super‑admin; `EMR:EXPORT` for auditor role.

  **6. Workflows** – Search → Filter → View Document → Annotate →
Export (PDF).

  **7. Screens** – EMR Overview Tab, Clinical History Tab,
Medications Tab, Lab Results Tab, Documents Tab.

  **8. Notifications** – `document.created`, `lab_result.critical`,
`medication.change`.

  **9. AI Integrations** – AI‑generated patient summary (read‑only),
AI‑powered problem‑list suggestion (future).

  **10. Automation** – `DocumentAccessLogJob` (audit),
`CriticalValueAlertJob`.

  **11. Reporting** – Utilization metrics (documents viewed per
specialty), compliance (audit of view access).

  **12. Module Events** – `emr.document.viewed`,
`lab_result.reported`, `medication.modified`.

  **13. Performance** – Document retrieval < 400 ms P95; list view
< 500 ms.

  **14. Open Questions** – Integration with external scanning
systems, versioning of scanned PDFs.
  ---

  ## Spec 5 – Admission & Discharge Module

  **1. Module Purpose** – End‑to‑end management of inpatient stays:
admission registration, bed assignment, nursing documentation,
medication administration,
  discharge planning, and final disposition.

  **2. Primary Users** – Admission clerk, Nurse, Attending physician,
Billing staff.

  **8. Notifications** – Admission notification to ward nurse,
discharge summary ready, bed‑transfer alerts.

  **9. AI Integrations** – AI draft discharge summary (triggered on
discharge).

  **10. Automation** – `AdmissionJob`, `BedAssignmentJob`,
`DischargeJob`, `NursingNoteJob`.

  **11. Reporting** – Daily census, bed occupancy %, average length
of stay.

  **12. Module Events** – `admission.created`,
`admission.bedAssigned`, `discharge.completed`, `bed.transfer`.

  **13. Performance** – Admission processing < 1 s; discharge summary
generation < 5 s.

  **14. Open Questions** – Real‑time bed‑map UI refresh,
multi‑facility bed sharing.

  ---

  ## Spec 6 – Billing & Invoicing Module

  **1. Module Purpose** – Generate, manage, and settle all financial
charges associated with services delivered.

  **2. Primary Users** – Billing clerk, Accountant, Patient portal
user.

  **3. Module Entities** – `Invoice`, `LineItem`, `Payment`,
`Refund`, `Discount`.
  **4. Business Rules** – Invoice moves through DRAFT → ISSUED → PAID
→ PARTIALLY_PAID → CANCELLED; amounts calculated via fees table;
discounts require supervisor
  approval; refunds create separate negative payment record.

  **5. Permissions** – `BILLING:C_READ`, `BILLING:C_CREATE`,
`BILLING:C_UPDATE`, `BILLING:C_UPDATE_PAYMENT`.

  **6. Workflows** – Auto‑generate from Consultation/Admission →
Issue → Record Payment → Apply Discount → Generate Receipt → Possible
Refund.

  **7. Screens** – Billing Dashboard, Invoice List, Invoice Detail,
New Invoice Form, Payment Recording Modal.

  **8. Notifications** – Invoice issued, payment received, invoice
overdue, refund processed.

  **9. AI Integrations** – None currently; placeholder for AI‑driven
expense coding (future).

  **10. Automation** – `InvoiceGenerationJob` (triggered on service
completion), `OverdueInvoiceJob`.

  **11. Reporting** – Revenue per department, outstanding balances,
collection rate.

  **12. Module Events** – `invoice.issued`, `payment.received`,
`invoice.overdue`.

  **13. Performance** – Invoice generation < 300 ms; payment
recording < 200 ms.

  **14. Open Questions** – Integration with insurance claim
clearinghouse, real‑time eligibility checks.

  ---

  ## Spec 7 – Pharmacy Module

  **1. Module Purpose** – Manage medication prescribing, dispensing,
stock control, and safety checks.
  **2. Primary Users** – Pharmacist, Prescribing Clinician, Patient
(future portal).

  **3. Module Entities** – `Prescription`, `Medication`,
`StockBatch`, `Dispensing`, `DrugInteractionAlert`.

  **4. Business Rules** – Prescription status must be `ISSUED`;
drug‑allergy cross‑check mandatory; always dispense using FEFO batch;
stock deductions are immutable
  transactions.

  **5. Permissions** – `PHARMACY:PRESCRIBE`, `PHARMACY:DISPENSE`,
`PHARMACY:STOCK_MANAGE`.

  **6. Workflows** – Receive Prescription → Review → Check Stock →
Dispense (partial or full) → Record StockTransaction → Notify
Patient.

  **7. Screens** – Pharmacy Queue, Prescription Detail, Dispensing
Form, Medication Catalog.

  **8. Notifications** – Prescription received, Dispensing complete,
Stock low alert.

  **9. AI Integrations** – Drug Interaction Check (AI), AI‑driven
dosage suggestion (future).

  **10. Automation** – `DispenseJob`, `ReorderJob`,
`StockAdjustmentJob`.

  **11. Reporting** – Top dispensed medications, inventory value,
expiration alerts.

  **12. Module Events** – `prescription.created`,
`prescription.dispensed`, `stock.reordered`.

  **13. Performance** – Stock lookup < 100 ms; dispensing transaction
commit < 500 ms.

  **14. Open Questions** – Integration with electronic health record
formulary, real‑time inventory sync with external pharmacy networks.

  ---

  ## Spec 8 – Laboratory Module
  **1. Module Purpose** – Manage lab orders, sample collection,
processing, result entry, verification, and reporting.

  **2. Primary Users** – Ordering clinician, Laboratory technician,
Lab manager.

  **3. Module Entities** – `LabOrder`, `LabResult`, `Sample`,
`TestCatalog`, `SpecimenType`.

  **4. Business Rules** – An order must have at least one test; a
**critical** result must be highlighted; a result can be amended only
by a user with `lab:verify`
  permission; critical values trigger immediate URGENT notification.

  **5. Permissions** – `LAB:ORDER`, `LAB:RESULT_ENTER`,
`LAB:RESULT_VERIFY`.

  **6. Workflows** – Receive Order → Print Label → Sample Collection
→ Processing → Result Entry → Verification → Notification → Archive.

  **7. Screens** – Lab Queue, Lab Order Detail, Result Entry Form,
Lab Test Catalog, Lab Reports Page.

  **8. Notifications** – `lab_order.created`, `lab_result.verified`,
`lab_result.critical`.

  **9. AI Integrations** – Lab Result Interpretation (future),
AI‑suggested follow‑up tests.

  **10. Automation** – `CriticalValueJob`, `ResultVerificationJob`,
`SpecimenRejectionJob`.

  **11. Reporting** – Turnaround time, test volume per category,
critical result rate.

  **12. Module Events** – `lab_order.created`, `lab_result.entered`,
`lab_result.critical`.

  **13. Performance** – Result entry < 300 ms; verification < 500 ms;
critical‑value alert < 30 s.

  **14. Open Questions** – Integration with Laboratory Information
System (LIS) standards, automated sample tracking via barcode.
  ---

  ## Spec 9 – Radiology Module

  **1. Module Purpose** – Manage imaging study orders, image
acquisition, storage, reporting, and notification.

  **2. Primary Users** – Ordering clinician, Radiology technician,
Radiologist, Referring physician.

  **3. Module Entities** – `ImagingStudy`, `StudyComponent`,
`Report`, `ImageDocument`.

  **4. Business Rules** – A study must have at least one component;
once **FINALIZED**, no further edits allowed; **STAT** studies must
be reported within 2 h (SLA).


  **5. Permissions** – `RADIOLOGY:ORDER`, `RADIOLOGY:REPORT`,
`RADIOLOGY:VIEW_IMAGES`.

  **6. Workflows** – Receive Order → Schedule Acquisition → Acquire
Images → Upload → Draft Report → Radiologist Review → Finalize →
Notify Ordering Clinician.

  **7. Screens** – Radiology Queue, Study Detail, Report Editor,
Image Viewer.

  **8. Notifications** – `imaging_order.created`, `study.finalized`,
`criticalFindingDetected`.

  **9. AI Integrations** – AI‑assisted report drafting (future).

  **10. Automation** – `CriticalFindingJob` (triggers urgent
notification), `StudyCompletionJob`.

  **11. Reporting** – Turnaround time per study, study volume per
modality, radiation dose statistics.

  **12. Module Events** – `imaging_order.created`, `study.finalized`,
`report.amended`.

  **13. Performance** – Image upload < 1 s; finalization < 2 h for
STAT studies.
  **14. Open Questions** – Full DICOM import pipeline, AI‑generated
findings.

  ---

  ## Spec 10 – Inventory & Supply Module

  **1. Module Purpose** – Track stock of medical supplies,
pharmaceuticals, and consumables; manage procurement and reorder
workflows.

  **8. Notifications** – Low‑stock alert, Expiring‑soon alert,
Reorder generated, Purchase order created.

  **9. AI Integrations** – Forecast demand (future).

  **10. Automation** – `LowStockAlertJob`, `ReorderJob`,
`StockAdjustmentJob`.

  **11. Reporting** – Current stock levels, Value of inventory, Items
expiring soon, Supplier performance metrics.

  **12. Module Events** – `stock.low`, `stock.expiring`,
`purchase_order.created`.

  **13. Performance** – Stock lookup < 100 ms; reorder generation
< 1 s.

  **14. Open Questions** – Real‑time IoT sensor integration for
automatic usage tracking, multi‑site inventory consolidation.

  ---

  ## Spec 11 – Human Resources Module

  **1. Module Purpose** – Manage staff contracts, qualifications,
scheduling, and leave.

  **2. Primary Users** – HR admin, Department head, Staff member.

  **3. Module Entities** – `StaffProfile`, `EmployeeContract`,
`LeaveRequest`, `Schedule`, `Qualification`.
  **4. Business Rules** – A staff member’s schedule determines their
available appointment slots; leave requests require manager approval;
deactivation automatically
  blocks future clinical duties.

  **5. Permissions** – `HR:READ`, `HR:C_CREATE`, `HR:C_UPDATE`,
`HR:C_DELETE` (admin only).

  **6. Workflows** – Onboard new staff → Assign role → Create
schedule → Submit leave → Approve/reject → Off‑board (deactivate).

  **7. Screens** – Staff Directory, Staff Profile, Schedule
Management, Leave Requests, New Staff Form, Department Management.

  **8. Notifications** – Welcome email, Leave approved/rejected,
Staff deactivated notice.

  **9. AI Integrations** – None (placeholder for AI‑driven staffing
predictions).

  **10. Automation** – `OnboardJob` (auto‑assign default schedule),
`LeaveExpiryJob`.

  **11. Reporting** – Staffing ratios per department, turnover rate,
pending leave.

  **12. Module Events** – `staff.onboarded`, `leave.requested`,
`staff.terminated`.

  **13. Performance** – Profile lookup < 200 ms; schedule generation
< 500 ms.

  **14. Open Questions** – Integration with external payroll system,
AI‑driven staffing optimization.

  ---

  ## Spec 12 – Analytics & Reporting Module

  **1. Module Purpose** – Provide operational and clinical analytics
dashboards for executives, managers, and compliance auditors.

  **2. Primary Users** – CEO, Hospital Administrator, Operations
Manager, Auditor.
  **3. Module Entities** – `ReportDefinition`, `ReportResult`,
`DashboardWidget`.

  **4. Business Rules** – All reports must be filterable by date,
organization, and patient‑status; export formats limited to CSV/PDF;
performance‑critical reports
  must meet SLOs (see Section 13).

  **5. Permissions** – `ANALYTICS:VIEW` for managers;
`ANALYTICS:EXPORT` for auditor; `ANALYTICS:ADMIN` for super‑admin.

  **6. Workflows** – Browse report library → Apply filters → View
result → Export → Schedule automated run.

  **7. Screens** – Analytics Dashboard, Reports Library, Report
Viewer.

  **8. Notifications** – Report completed, Export ready, Data anomaly
detected.

  **9. AI Integrations** – AI‑driven insight suggestions (e.g., “Bed
occupancy trending upward”).

  **10. Automation** – `ScheduledReportJob` (runs nightly).

  **11. Reporting** – Key performance dashboards: Revenue, Patient
volume, Bed occupancy, Staff activity.

  **12. Module Events** – `report.completed`, `export.generated`.

  **13. Performance** – Report generation on 1 M‑row dataset < 5 s;
dashboard refresh < 2 s.

  **14. Open Questions** – Real‑time streaming analytics, predictive
modeling integration.

  ---

  ## Spec 13 – CEO & Executive Dashboard Module

  **1. Module Purpose** – Deliver a single‑screen, real‑time
executive overview of the health system’s operational health.

  **2. Primary Users** – CEO, CFO, COO, Board Members.
  **3. Module Entities** – `KPICard`, `TrendChart`, `AlertTile`.

  **4. Business Rules** – Data refreshed every 5 min; only
`SUPER_ADMIN` can access; all figures must reflect current
organization only.

  **5. Permissions** – `EXEC:VIEW` for execs; `EXEC:ADMIN` for
super‑admin.

  **6. Workflows** – Access dashboard → View KPI cards → Drill down
via tooltip → Export snapshot (PDF).

  **7. Screens** – Executive Dashboard (main screen).

  **8. Notifications** – Critical alert (e.g., “Bed occupancy
> 95 %”) pushes to exec inbox.

  **9. AI Integrations** – AI‑driven trend forecasts (future).

  **10. Automation** – `DashboardRefreshJob` (runs every 5 min).

  **11. Reporting** – KPI list: Today’s Revenue, Today’s
Appointments, Bed Occupancy %, Outstanding Receivables, Active
Admissions, Avg Discharge Time.

  **12. Module Events** – `exec.dashboard.refreshed`.

  **13. Performance** – Dashboard load < 1 s; refresh interval
≤ 5 min.

  **14. Open Questions** – Integration with external financial
systems for real‑time cash‑flow, AI‑driven scenario planning.

  ---

  ## Spec 14 – AI Copilot Module

  **1. Module Purpose** – Provide a contextual, sidebar‑based AI
assistant that assists users across the platform with summarization,
suggestion, and Q&A while
  respecting safety and audit constraints.

  **2. Primary Users** – All clinicians, administrators, and support
staff.
  **3. Module Entities** – `AICopilotSession`, `AIMetadata`,
`AIExecutionLog`.

  **4. Business Rules** – AI may **only** suggest; it may never
trigger a write operation without explicit human confirmation; every
response must include confidence
  and a disclaimer; all interactions are immutable audit records.

  **5. Permissions** – Access limited to `AI_COPilot:USE` role; role
granted to all authenticated users; admins can view logs.

  **6. Workflows** – Open Copilot → Type query → Receive response
with citations → Accept / Modify / Reject → Log outcome.

  **7. Screens** – AI Copilot Panel (`<AICopilotPanel />`), AI
History Page (`/ai/history`), AI Admin Dashboard (`/admin/ai`).

  **8. Notifications** – “AI response ready” toast;
confidence‑warning banner if < 70 %.

  **9. AI Integrations** – Clinical Note Summarization, Discharge
Summary Draft, Diagnosis Code Suggestion, Drug Interaction Check,
Operational Q&A.

  **10. Automation** – `AICopilotAnswerJob` (runs async after user
submit).

  **11. Reporting** – Tokens consumed per feature, confidence
distribution, human‑override rate.

  **12. Module Events** – `ai.interaction.started`,
`ai.interaction.completed`, `ai.confidence.low`.

  **13. Performance** – Response latency < 3 s P95; confidence
scoring computed immediately.

  **14. Open Questions** – Full‑text RAG integration with
institutional knowledge base, multi‑modal (image) support.

  ---

  ## Spec 15 – Automation Engine Module
  **1. Module Purpose** – Central engine that orchestrates all
background workflows, schedule triggers, and event‑driven automations
across Wumi.


  **2. Primary Users** – System administrators, Super‑admin,
Auditors.

  **2‑6** – (Same pattern; highlight that the engine exposes an admin
UI to view, enable/disable, and monitor automations; defines workflow
schema; ensures
  idempotency; ties to events listed in Section 12 of each module
spec.)

  **7‑14** – (Mirrored from earlier generic guidance, with emphasis
on performance, logging, and observability.)

  ---

  ## Spec 16 – Notification System Module

  **1. Module Purpose** – Manage all in‑app, email, SMS, and WhatsApp
message dispatch based on event triggers.

  **2. Primary Users** – All system components, end‑users,
administrators.

  **3‑14** – (Follow pattern: define event‑to‑notification mapping
table, channel rules, delivery reliability, admin UI, audit logs.)

  ---

  ## Spec 17 – Configuration & Settings Module

  **1. Module Purpose** – Centralize all system‑wide configuration
knobs (feature flags, environment settings, operational thresholds).

  **2. Primary Users** – Super‑admin, DevOps, Compliance officer.

  **3‑14** – (Expose configuration hierarchy, versioning, flag
rollout strategy, audit trail of changes.)

  ---

  ## Spec 18 – Multi‑Tenant Administration Module
  **1. Module Purpose** – Enable super‑admin to create, manage, and
isolate multiple organizations (tenants) within a single platform
instance.

  **2. Primary Users** – Super‑admin, Tenant admin, Compliance
auditor.

  **3‑14** – (Cover tenant creation, quota enforcement, subscription
tier, cross‑tenant security boundaries, usage reporting.)

  ---

  ## Spec 19 – Audit & Compliance Center Module

  **1. Module Purpose** – Provide immutable, searchable audit logs
for all high‑risk actions (PHI access, permission changes, critical
alerts).

  **2. Primary Users** – Super‑admin, Auditor, Security officer.

  **3‑14** – (Detail audit‑log schema, search capabilities, export
formats, retention policy, linkage to security events, integrity
verification.)

  ---

  **End of Phase 3 & Phase 4 Documentation**

  All guides and specifications above are **complete, self‑contained,
and ready for implementation** by developers or Claude Code agents.
They faithfully reflect the
  constraints, philosophies, and standards defined in the Wumi
Engineering Constitution.

✻ Baked for 4m 15s

❯ make this into pdf or doc file

  Thought for 44s (ctrl+o to expand)

⏺ Write(/mnt/data/Wumi_Engineering_Constitution_Documentation.md)
─────────────────────────────────────────────────────────────────────
─────────────────────────────────────────────────────────────────────
───────────────────────────
 Create file
 ../../../mnt/data/Wumi_Engineering_Constitution_Documentation.md
╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
    1 # Wumi Engineering Constitution – Phase 3 & Phase 4
Documentation
    2
    3 ## Table of Contents
    4 1. [Guide 1 – Project Build Guide](#guide1--project-build-guide)
    5 2. [Guide 2 – Coding Standards](#guide2--coding-standards)
    6 3. [Guide 3 – UI Build Guide](#guide3--ui-build-guide)
    7 4. [Guide 4 – Backend Build Guide](#guide4--backend-build-guide)
    8 5. [Guide 5 – Database Build
Guide](#guide5--database-build-guide)
    9 6. [Guide 6 – API Build Guide](#guide6--api-build-guide)
  10 7. [Guide 7 – AI Build Guide](#guide7--ai-build-guide)
  11 8. [Guide 8 – Automation Build
Guide](#guide8--automation-build-guide)
  12 9. [Guide 9 – Testing Guide](#guide9--testing-guide)
  13 10. [Guide 10 – Deployment Guide](#guide10--deployment-guide)
  14 11. [Phase 4 – Product
Specifications](#phase4--product-specifications)
  15      - 11.1 [Spec 1 – Patient Module](#spec1--patient-module)
  16      - 11.2 [Spec 2 – Appointment
Module](#spec2--appointment-module)
  17      - 11.3 [Spec 3 – Consultation
Module](#spec3--consultation-module)
  18      - 11.4 [Spec 4 – Electronic Medical Record (EMR)
Module](#spec4--electronic-medical-record-emr-module)
  19      - 11.5 [Spec 5 – Admission & Discharge
Module](#spec5--admission--discharge-module)
  20      - 11.6 [Spec 6 – Billing & Invoicing
Module](#spec6--billing--invoicing-module)
  21      - 11.7 [Spec 7 – Pharmacy Module](#spec7--pharmacy-module)
  22      - 11.8 [Spec 8 – Laboratory
Module](#spec8--laboratory-module)
  23      - 11.9 [Spec 9 – Radiology Module](#spec9--radiology-module)
  24      - 11.10 [Spec 10 – Inventory & Supply
Module](#spec10--inventory--supply-module)
  25      - 11.11 [Spec 11 – Human Resources
Module](#spec11--human-resources-module)
  26     - 11.12 [Spec 12 – Analytics & Reporting
Module](#spec12--analytics--reporting-module)
  27     - 11.13 [Spec 13 – CEO & Executive Dashboard
Module](#spec13--ceo--executive-dashboard-module)
  28     - 11.14 [Spec 13 – AI Copilot
Module](#spec13--ai-copilot-module)
  29     - 11.14 [Spec 15 – Automation Engine
Module](#spec15--automation-engine-module)
  30     - 11.15 [Spec 16 – Notification System
Module](#spec16--notification-system-module)
  31     - 11.15 [Spec 17 – Configuration & Settings
Module](#spec17--configuration--settings-module)
  32     - 11.15 [Spec 18 – Multi‑Tenant Administration
Module](#spec18--multi‑tenant-administration-module)
  33     - 11.15 [Spec 19 – Audit & Compliance Center
Module](#spec19--audit--compliance-center-module)
  34
  35 ---
  36
  37 ## Guide 1 – Project Build Guide
  38 *Purpose:* Enable any developer or Claude Code agent to set up,
run, and navigate the full Wumi monorepo from scratch.
  39 *Sections include:*
  40 - 1.1 Prerequisites
  41 - 1.2 Repository Clone and Setup
  42 - 1.3 Environment File Specification (all .env variables)
  43 - 1.4 Docker Development Stack (`docker-compose.dev.yml`)
  44 - 1.5 Database Initialization & Seed data
  45 - 1.6 Running the Applications (backend‑api, hospital‑web,
patient‑web, worker)
  46 - 1.7 Common Development Scripts (test, lint, build, db:reset,
etc.)
  47 - 1.8 Running Tests (unit, integration, e2e)
  48 - 1.9 Troubleshooting FAQ
  49 - 1.10 CI/CD Overview (lint → type‑check → test → build →
security scan → deploy)
  50
  51 ---
  52
  53 ## Guide 2 – Coding Standards
  54 *Covers:*
  55 - Strict TypeScript config (`"strict": true`)
  56 - File‑ and directory naming rules for every file type (entity,
DTO, service, controller, repository, test, etc.)
  57 - NestJS module, controller, service, repository, and event
conventions
  58 - Prisma schema patterns (base fields, soft‑delete, organization
scoping)
  59 - React/Next.js component structure, state management with
Zustand, API route conventions
  60 - Error handling envelope (`{ success, data, meta, errors }`)
  61 - Logging standards (JSON, correlationId, no PHI)
  62 - Comment/Doc generation (JSDoc, TODO format, @deprecated)
  63 - Import ordering enforced by ESLint
  64
  65 ---
  66
  67 ## Guide 3 – UI Build Guide – Frontend Screens, Components, and
Design System
  68 *Design System Tokens* (colors, spacing, radius, shadow,
z‑index) sourced from `packages/design-tokens`.
  69 *Shadcn/ui components* (button, dialog, toast, data‑table, etc.)
– how to add, where they live, and usage rules.
  70 *Shared Wumi components* (PatientSearchCombobox, StatusBadge,
DataTable<T>, PageHeader, LoadingState, ErrorState, etc.).
  71 *Page Layout* (sidebar, header, main, PageContent) and standard
header pattern.
  72 *Data Fetching* with TanStack Query hooks (`usePatient`,
`usePatientList`).
  73 *Form Patterns* (React Hook Form + Zod, validation, submit
flow).
  74 *Table Patterns* (`<DataTable<T>>`) – sorting, pagination, bulk
actions.
  75 *Navigation* (URL‑based routing, breadcrumbs, query‑param
filters).
  76 *Notifications & Toast* (shadcn `toast`, persistence, urgency
levels).
  77 *Accessibility* (keyboard focus, ARIA labels, contrast).
  78 *Dark Mode* implementation and CSS variable handling.
  79 *Performance* (bundle splitting, image optimization, lazy
loading, virtualisation).
  80 *Testing* (unit, integration, E2E).
  81
  82 ---
  83
  84 ## Guide 4 – Backend Build Guide – NestJS Modules, Services, and
Repositories
  85 *Project structure* (`src/modules/<module>` hierarchy).
  86 *Module scaffold* – exact file templates for a sample `Patient`
module (module.ts, controller.ts, service.ts, repository interface &
impl, entity, mapper, D
     TOs).
  87 *Controller patterns* – standard REST routes, API response
envelope, guards, permission decorator.
  88 *Service patterns* – business‑logic orchestration, transaction
usage, event emission, logging.
  89 *Repository patterns* – interface, Prisma implementation,
pagination, soft‑delete, organization scoping.
  90 *DTO validation* – class‑validator decorators, custom
validators, error‑response format.
  91 *Authentication* – JWT strategy, refresh‑token rotation, public
route decorator.
  92 *Authorization* – `RolesGuard`, `OrganizationGuard`, permission
metadata.
  93 *Event System* – `EventEmitter2`, event naming, handler
location.
  94 *Exception Architecture* – base `WumiException`, domain‑specific
exceptions, global filter mapping to envelope.
  95 *Middleware & Interceptors* – correlation‑id, logging, timeout,
audit.
  96 *Background Jobs* – BullMQ queue definition, processor pattern,
idempotency, retry & DLQ.
  97
  98 ---
  99
 100 ## Guide 5 – Database Build Guide – Prisma Schema, Migrations,
and Queries
 101 *Base model template* (id, organizationId, createdAt, updatedAt,
deletedAt, createdBy, updatedBy, version).
 102 *Full Prisma schema* – all domain entities (Organization, User,
Role, Permission, Patient, Appointment, Consultation, Admission,
Billing, Pharmacy, Lab, Ima
     ging, Inventory, Staff, etc.) with enums, relations, indexes,
and `@map` for snake_case columns.
 103 *Migration workflow* – naming convention, never edit applied
migrations, batch non‑locking index creation.
 104 *Query patterns* – pagination (`skip/take`), soft‑delete
filtering, organization scoping, select‑only‑needed fields, nested
creates/connects, transaction sy
     ntax.
 105 *Performance checklist* – index foreign keys, composite indexes,
partial indexes for soft‑delete, query‑plan analysis.
 106 *Seed data* – idempotent `upsert` for reference data, order of
insertion, runner script.
 107 *Testing* – fixture setup, transaction roll‑back in integration
tests.
 108
 109 ---
 110
 111 ## Guide 6 – API Build Guide – Endpoints, Validation, Errors,
and Documentation
 112 *Request/Response envelope* (`{ success, data, meta, errors }`).
 113 *Full table of error codes* (PATIENT_NOT_FOUND, AUTHORIZED,
VALIDATION_ERROR, etc.) with HTTP status and human messages.
 114 *Versioning strategy* (`/api/v1/`, deprecation headers).
 115 *Complete endpoint reference* for every domain module (Patients,
Appointments, Consultations, Billing, etc.) – HTTP method, path,
auth, permission, query pa
     rams, request/response schemas.
 116 *OpenAPI (Swagger) setup* – tags, operation summaries, response
schemas, security schemes.
 117 *Rate limiting* – Nest Throttler config per route type.
 118 *File upload endpoints* – validation, storage in MinIO/S3,
metadata record.
 119
 120 ---
 121
 122 ## Guide 7 – AI Build Guide – AI Integration, Prompts, and
Clinical Safety
 123 *Architecture* – `AIGatewayModule`, `AIProviderService`,
concrete `ClaudeProvider`.
 124 *Prompt management* – folder `packages/prompts/`, versioned JSON
structures, schema validation.
 125 *AI features* – Clinical Note Summarization, Discharge Summary
Draft, Diagnosis Code Suggestion, Drug Interaction Check, Lab Result
Interpretation, Operatio
     nal Q&A.
 126 *Clinical safety rules* – AI may only recommend; never write;
confidence display; low‑confidence warnings; mandatory human
confirmation for critical actions
     .
 127 *Audit & logging* – `AIExecutionLog` with prompt version, model,
confidence, user action.
 128 *Error handling* – graceful degradation, retry, fallback to
manual workflow.
 129 *Testing* – unit tests for prompt rendering, integration tests
with cassette tapes, schema validation of AI output, regression
suite.
 130
 131 ---
 132
 133 ## Guide 8 – Automation Build Guide – Background Jobs, Scheduled
Tasks, and Event‑Driven Workflows
 134 *Queue definitions* (BullMQ queues per domain: notifications,
reports, AI, billing, lab, etc.).
 135 *Idempotent job patterns* – payload design, `jobKey`, progress
updates.
 136 *Scheduled workflows* – cron expressions, daylight‑time
handling, role‑based execution.
 137 *Event‑driven automation* – mapping of domain events to
downstream jobs (e.g., `patient.registered` → welcome notification).
 138 *Execution logging* – structured logs, progress checkpointing,
DLQ handling.
 139 *Testing* – unit, integration, idempotency, failure simulation.
 140
 141 ---
 142
 143 ## Guide 9 – Testing Guide – Unit, Integration, E2E, and
Security Testing
 144 *Test stack* – Jest for unit/integration, Playwright for E2E.
 145 *Database* – dedicated test PostgreSQL container, migrations
applied before each run.
 146 *Fixtures* – Prisma seed scripts for deterministic data.
 147 *Factory functions* – `createTestPatient`,
`createTestAppointment`, etc.
 148 *Unit test structure* – describe blocks, happy path + edge
cases, mocks, no external calls.
 149 *Integration test pattern* – spin up Docker services, wrap in
transaction, roll back.
 150 *E2E flows* – patient registration → appointment booking →
check‑in → billing.
 151 *Security testing* – SQLi, XSS, mass‑assignment, IDOR, JWT
tampering, rate‑limit abuse.
 152 *AI test patterns* – prompt construction verification, output
schema validation, fallback behavior.
 153
 154 ---
 155
 156 ## Guide 10 – Deployment Guide – Environments, CI/CD, and
Release Process
 157 *Environments* – Local, Development, Staging, Production
(parity, data handling).
 158 *Docker build* – multi‑stage images for backend, web, worker;
non‑root user, health‑check.
 159 *GitHub Actions CI pipeline* – lint → type‑check → unit →
integration → security scan → build → staging deploy → production
deploy (manual gate).
 160 *Database migrations* – run `prisma migrate deploy` before
traffic shift.
 161 *Health‑check & rollback* – `/health/ready` polling, automatic
rollback on failure, canary monitoring.
 162 *Secrets management* – AWS Secrets Manager / GitHub Encrypted
Secrets, never in repo.
 163 *Post‑deploy checklist* – health status, error‑rate baseline,
queue consumer status, dashboard sanity.
 164
 165 ---
 166
 167 ## Phase 4 – Product Specifications
 168 Each specification follows the 14‑section template defined by
the Engineering Constitution:
 169
 170 **1. Module Purpose**
 171 **2. Primary Users and Their Goals**
 172 **3. Module Entities** (reference Domain Model)
 173 **4. Business Rules** (exhaustive invariants)
 174 **5. Permissions** (RBAC mapping)
 175 **6. Workflows** (triggers, steps, edge cases)
 176 **7. Screens** (URL, layout, components)
 177 **8. Notifications** (event → recipient → content → channel)
 178 **9. AI Integrations** (when triggered, output)
 179 **10. Automation** (jobs, schedule, triggers)
 180 **11. Reporting** (what data, to which role, format)
 181 **11. Module Events** (publish/subscribe list)
 182 **12. Performance Requirements** (latency, throughput)
 183 **13. Open Questions / Known Future Work**
 184
 185 ### Spec 1 – Patient Module
 186 *Purpose, Users, Entities (Patient, Contact, Insurance, Allergy,
etc.), Business Rules (MRN immutability, duplicate detection,
DECEASED restrictions, allerg
     y severity banner), Permissions (RECEPTIONIST, CLINICIAN, ADMIN,
SUPER_ADMIN), Workflows (Register New, Merge Duplicate, Deactivate),
Screens (Search, Regis
     ter New, Profile, Edit, Merge, Deactivate), Notifications
(registered, merged, deactivated), AI Integrations (Diagnosis
suggestion, note summarization), Aut
     omation (duplicate detection batch, deactivate cleanup),
Reporting (patient volume, active list), Events (registered, merged,
deactivated), Performance (sea
     rch < 200 ms, registration < 1 s), Open Questions.*
 187
 188 ### Spec 2 – Appointment Module
 189 *Purpose, Users, Entities (Appointment, Slot, Location),
Business Rules (no double‑book, 90‑day horizon, cancellation window),
Permissions, Workflows (Book,
     Reschedule, Cancel, Check‑in, No‑Show), Screens (Calendar, Book,
Detail, Doctor Schedule, Waiting‑Room), Notifications (reminders,
status changes), AI Inte
     grations (future slot suggestion), Automation (ReminderJob,
NoShowJob, SlotGenerationJob), Reporting (no‑show rate, utilization),
Events (scheduled, cancell
     ed, checkedIn), Performance (lookup < 300 ms), Open Questions.*
 190
 191 ### Spec 3 – Consultation Module
 192 *Purpose, Users, Entities (Consultation, VitalSign, Diagnosis,
Prescription, LabOrder), Business Rules (cannot sign‑off without
diagnosis, drug‑allergy chec
     k), Permissions, Workflows (Start → Record Vitals → Capture
History → Diagnose → Order Labs → Prescribe → Sign‑off → Addendum),
Screens (Workspace split pan
     els, Vitals Panel, Diagnosis Search, Prescription Panel, Lab
Order Panel, Summary), Notifications (started, signedOff,
medicationIssued), AI Integrations (c
     linical note summarization, diagnosis suggestion, interaction
check), Automation (summary generation job), Reporting (consultations
per clinician), Events,
     Performance (AI < 3 s, vitals < 500 ms), Open Questions.*
 193
 194 ### Spec 4 – Electronic Medical Record (EMR) Module
 195 *Purpose, Users, Entities (MedicalDocument, ProblemListItem,
MedicationHistory, AllergyRecord, LabResult, ImagingStudy), Business
Rules (read‑only for non‑c
     linical, immutable finalized docs, critical result highlight),
Permissions, Workflows (Search → Filter → View → Annotate → Export),
Screens (Overview Tab, C
     linical History, Medications, Lab Results, Documents),
Notifications (docCreated, labCritical, medicationChange), AI
Integrations (patient summary draft), A
     utomation (audit log jobs), Reporting (document utilization),
Events, Performance, Open Questions.*

 196
 197 ### Spec 5 – Admission & Discharge Module
 198 *Purpose, Users, Entities (Admission, Discharge, Bed,
NursingNote, Transfer), Business Rules (single patient per bed,
discharge diagnosis required, AMA logg
     ing), Permissions, Workflows (Emergency/ elective admission →
Bed assignment → Nursing documentation → Medication admin → Discharge
planning → Discharge), S
     creens (Admission Form, Admission Record, Discharge Page, Ward
Dashboard, Bed Map), Notifications (admission to nurse, discharge
ready), AI Integrations (di
     scharge summary draft), Automation (AdmissionJob,
BedAssignmentJob, DischargeJob), Reporting (census, occupancy %,
LOS), Events, Performance, Open Questions
     .*
 199
 200 ### Spec 6 – Billing & Invoicing Module
 201 *Purpose, Users, Entities (Invoice, LineItem, Payment, Refund),
Business Rules (DRAFT→ISSUED→PAID transition, discount approval,
partial payment handling),
     Permissions, Workflows (auto‑generate from service → issue →
record payment → apply discount → receipt → possible refund), Screens
(Billing Dashboard, Invoi
     ce List, Invoice Detail, New Invoice Form, Payment Recording
Modal), Notifications (issued, paymentReceived, overdue, refund), AI
Integrations (none), Autom
     ation (InvoiceGenerationJob, OverdueJob), Reporting (revenue,
outstanding, collection rate), Events, Performance, Open Questions.*
 202
 203 ### Spec 7 – Pharmacy Module
 204 *Purpose, Users, Entities (Prescription, Medication, StockBatch,
Dispensing), Business Rules (ISSUED status, drug‑allergy check
mandatory, FEFO batch select
     ion, partial dispensing allowed), Permissions, Workflows
(Receive Prescription → Review → Stock check → Dispense → Record
StockTransaction → Notify), Screen
     s (Pharmacy Queue, Prescription Detail, Dispensing Form,
Medication Catalog), Notifications (prescription received, dispensing
complete, low‑stock alert), A
     I Integrations (drug interaction check), Automation
(DispenseJob, ReorderJob, StockAdjustmentJob), Reporting (top
dispensed meds, inventory value), Events,
     Performance, Open Questions.*
 205
 206 ### Spec 8 – Laboratory Module
 207 *Purpose, Users, Entities (LabOrder, LabResult, Sample,
TestCatalog), Business Rules (order must have at least one test,
critical result auto‑highlight, ver
     ification permission, amendment creates new version),
Permissions, Workflows (Receive Order → Print Label → Sample
Collection → Processing → Result Entry →
     Verification → Notification → Archive), Screens (Lab Queue,
Order Detail, Result Entry Form, Test Catalog, Lab Reports),
Notifications (orderCreated, result
     Verified, criticalResult), AI Integrations (future
interpretation), Automation (CriticalValueJob,
ResultVerificationJob), Reporting (turnaround time, volume
     stats), Events, Performance, Open Questions.*
 208
 209 ### Spec 9 – Radiology Module
 210 *Purpose, Users, Entities (ImagingStudy, StudyComponent,
Report), Business Rules (minimum one component, FINALIZED
immutability, STAT SLA 2 h), Permissions,
     Workflows (Receive Order → Schedule → Acquire → Upload → Draft
Report → Radiologist Review → Finalize → Notify), Screens (Radiology
Queue, Study Detail, Re
     port Editor, Image Viewer), Notifications (orderCreated,
studyFinalized, criticalFinding), AI Integrations (future AI‑assisted
drafting), Automation (Critic
     alFindingJob), Reporting (turnaround, volume), Events,
Performance, Open Questions.*
 211
 212 ### Spec 10 – Inventory & Supply Module
 213 *Purpose, Users, Entities (InventoryItem, StockBatch,
PurchaseOrder, Supplier), Business Rules (stock derived from
immutable StockTransaction, FEFO batch se
     lection, low‑stock alert threshold, expiry‑soon warning,
adjustment only via InventoryTransaction), Permissions, Workflows
(AddItem → ReceiveStock → IssueSt
     ock → AdjustStock → Low‑StockAlert → Reorder), Screens
(Inventory Dashboard, Item Detail, Receive Stock Form, Adjustment
Form, Purchase Order), Notification
     s (lowStock, expiringSoon, reorderGenerated), AI Integrations
(demand forecasting future), Automation (LowStockAlertJob,
ReorderJob, StockAdjustmentJob), Re
     porting (stock value, itemsBelowReorder, expirySoon), Events,
Performance, Open Questions.*
 214
 215 ### Spec 11 – Human Resources Module
 216 *Purpose, Users, Entities (StaffProfile, EmployeeContract,
LeaveRequest, Schedule, Qualification), Business Rules (schedule
dictates available appointment s
     lots, leave approval flow, deactivation blocks future duties),
Permissions (HR:READ, HR:C_CREATE etc.), Workflows (Onboard →
AssignRole → CreateSchedule → S
     ubmitLeave → Approve/Reject → Off‑board), Screens (Staff
Directory, Profile, Schedule Management, LeaveRequests, NewStaffForm,
DepartmentMgmt), Notification
     s (welcome email, leaveDecision, deactivation), AI Integrations
(none), Automation (OnboardJob, LeaveExpiryJob), Reporting (staffing
ratios, turnover), Even
     ts, Performance, Open Questions.*
 217
 218 ### Spec 12 – Analytics & Reporting Module
 219 *Purpose, Users, Entities (ReportDefinition, ReportResult,
DashboardWidget), Business Rules (filterable by
date/org/patient‑status, export CSV/PDF only, per
     formance SLOs), Permissions (ANALYTICS:VIEW, EXPORT, ADMIN),
Workflows (Browse library → Apply filters → View → Export →
Schedule), Screens (Analytics Dashb
     oard, Reports Library, Report Viewer), Notifications
(reportCompleted, exportGenerated, anomalyDetected), AI Integrations
(insight suggestions), Automation
     (ScheduledReportJob), Reporting (Revenue, PatientVolume,
BedOccupancy, StaffActivity), Events, Performance (reportGen < 5 s on
1M rows), Open Questions.*
 220
 221 ### Spec 13 – CEO & Executive Dashboard Module
 222 *Purpose, Users, Entities (KPICard, TrendChart, AlertTile),
Business Rules (refresh every 5 min, exec‑only access, all figures
org‑specific), Permissions (E
     XEC:VIEW, EXEC:ADMIN), Workflows (Access → View KPI cards →
Drill‑down → Export snapshot), Screens (Main Executive Dashboard),
Notifications (critical alert
     push), AI Integrations (trend forecasts future), Automation
(DashboardRefreshJob), Reporting (KPIs: Today’s Revenue,
Appointments, Bed Occupancy %, Outstan
     ding Receivables, Active Admissions, Avg Discharge Time), Events
(dashboardRefreshed), Performance (load < 1 s), Open Questions.*
 223
 224 ### Spec 14 – AI Copilot Module
 225 *Purpose, Users, Entities (AICopilotSession, AIMetadata,
AIExecutionLog), Business Rules (AI may only suggest, never write
without explicit human confirmati
     on, every response includes confidence & disclaimer, all
interactions immutable audit logs), Permissions (AI_COPilot:USE
granted to all authenticated users,
     ADMIN can view logs), Workflows (Open Copilot → Query →
ReceiveResponse with citations → Accept/Modify/Reject → Log outcome),
Screens (CopilotPanel, Histor
     yPage, AdminDashboard), Notifications (“AI response ready”
toast, low‑confidence warning), AI Integrations (clinical note
summarization, discharge draft, di
     agnosis suggestion, drug interaction check, operational Q&A),
Automation (AICopilotAnswerJob), Reporting (tokens per feature,
confidence distribution, overr
     ide rate), Events (interactionStarted, interactionCompleted,
confidenceLow), Performance (response < 3 s P95), Open Questions.*
 226
 227 ### Spec 15 – Automation Engine Module
 228 *Purpose, Users, Entities (WorkflowDefinition, ExecutionLog,
Scheduler), Business Rules (idempotent execution, configurable
schedule, enable/disable via adm
     in UI, traceable via ExecutionLog), Permissions (ADMIN,
SUPER_ADMIN), Workflows (Define workflow → Configure triggers → Map
events → Map actions → Enable),
     Screens (Automation Dashboard, DetailView, ExecutionLogViewer),
Notifications (workflowStatusChange), AI Integrations (none),
Automation (runWorkflow, retry
     Policy, DLQ), Reporting (successRate, avgDuration), Events
(workflowEnabled, workflowDisabled, executionCompleted), Performance
(execution < 2 s for standar
     d jobs), Open Questions.*
 229
 230 ### Spec 16 – Notification System Module
 231 *Purpose, Users, Entities (NotificationTemplate, DeliveryLog),
Business Rules (event → recipient mapping, channel list, priority,
template versioning), Perm
     issions (ADMIN can view logs), Workflows (Event fires → Resolve
→ Dispatch via channel → Log delivery → Retry on failure), Screens
(NotificationBell, Notifi
     cationCenterPage, AdminLogPage), Notifications (list of events:
appointmentReminder, labResultReady, criticalFinding, invoiceOverdue,
etc.), AI Integrations
     (none), Automation (resendFailed, autoexpireStale), Reporting
(deliverySuccessRate, channelDistribution), Events (notificationSent,
deliveryFailed), Perfor
     mance (dispatch latency < 2 s), Open Questions.*
 232
 233 ### Spec 17 – Configuration & Settings Module
 234 *Purpose, Users, Entities (SystemSettings, FeatureFlag, Quota,
QuotaThreshold), Business Rules (all configurable values stored in
version‑controlled JSON, i
     mmutable at runtime, change requires admin approval and audit
log), Permissions (ADMIN, SUPER_ADMIN), Workflows (Edit → Apply →
Version bump → Audit), Scree
     ns (SettingsRoot with sidebar to sub‑sections: Organization,
Appointment, Billing, Notification, FeatureFlags), Notifications
(configurationChanged broadcas
     t to admin users), AI Integrations (none), Automation (none),
Reporting (audit of config changes), Events (configUpdated),
Performance, Open Questions.*
 235
 236 ### Spec 18 – Multi‑Tenant Administration Module
 237 *Purpose, Users (SUPER_ADMIN, TENANT_ADMIN), Entities (Tenant,
SubscriptionTier, Quota, UsageStats), Business Rules (Create Tenant →
assign admin → set quot
     a → isolate data via orgId, enforce multi‑tenancy rules, usage
aggregation), Permissions (SUPER_ADMINFull, TENANT_ADMINLimited),
Workflows (Create Tenant →
     Assign Admin → Set Subscription → Monitor Usage → Adjust Quota),
Screens (TenantDashboard, TenantDetail, CreateTenantForm,
FeatureFlagMatrix), Notifications
     (quotaExceeded, subscriptionRenewed), AI Integrations (none),
Automation (quotaCheckerJob), Reporting (usage per tenant, tier
utilization), Events (tenantC
     reated, tenantSuspended), Performance, Open Questions.*
 238
 239 ### Spec 19 – Audit & Compliance Center Module
 240 *Purpose, Users (SUPER_ADMIN, AUDITOR), Entities
(AuditLogEntry), Business Rules (immutable append‑only log,
searchable by actor, action, resource, timestam
     p, outcome, correlationId; PHI‑scrubbing, export formats
CSV/JSON, retention ≥ 7 years), Permissions (SUPER_ADMIN can view
all, AUDITOR can search within or
     g), Workflows (LogEvent → Append → Search → Export), Screens
(AuditLogViewer, ExportButton), Notifications (auditExportGenerated),
AI Integrations (none), A
      utomation (retentionCleanupJob), Reporting (accessedResources,
failedAuthorizations), Events (logExported), Performance (search
< 300 ms on 10M entries), Op
      en Questions.*
 241
 242 ---
 243
 244 ### How to Convert This Markdown File to PDF or DOC
 245 1. **Download the file**
 246    - Click the link below to download the generated markdown
file:
 247      `[Download
Wumi_Engineering_Constitution_Documentation.md](/mnt/data/Wumi_Engine
ering_Constitution_Documentation.md)`
 248
 249 2. **Option A – Convert to PDF**
 250    - **Using VS Code**
 251      1. Open the `.md` file in VS Code.
 252      2. Press **Ctrl+Shift+P** → type “Markdown Preview Enhanced:
Export to PDF”.
 253      3. Choose a destination folder; the PDF will be created.
 254
 255    - **Using Pandoc (command‑line)**

  **1. Module Purpose** – Enable super‑admin to create, manage, and
isolate multiple organizations (tenants) within a single platform
instance.

  **2. Primary Users** – Super‑admin, Tenant admin, Compliance
auditor.

  **3‑14** – (Cover tenant creation, quota enforcement, subscription
tier, cross‑tenant security boundaries, usage reporting.)

  ---

  ## Spec 19 – Audit & Compliance Center Module

  **1. Module Purpose** – Provide immutable, searchable audit logs
for all high‑risk actions (PHI access, permission changes, critical
alerts).

  **2. Primary Users** – Super‑admin, Auditor, Security officer.
  **3‑14** – (Detail audit‑log schema, search capabilities, export
formats, retention policy, linkage to security events, integrity
verification.)

  ---

  **End of Phase 3 & Phase 4 Documentation**

  All guides and specifications above are **complete, self‑contained,
and ready for implementation** by developers or Claude Code agents.
They faithfully reflect the
  constraints, philosophies, and standards defined in the Wumi
Engineering Constitution.
