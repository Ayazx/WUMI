Wumi Health: A Comprehensive Analysis of Platform Use
Cases and Strategic Roadmap




Part 1: Master Use Case Catalogue


This section serves as the definitive system-of-record for every functional and
cross-cutting use case for the Wumi Health platform. It is designed to be the
foundational document guiding product development, engineering sprints, and
strategic planning. The catalogue breaks down the platform's ambitious vision of
becoming the "financial and commercial operating system for healthcare" 1 into
granular, actionable components.

Each use case is defined in a standardized format, ensuring clarity for both technical
and non-technical stakeholders. This format includes the primary actor, a
step-by-step interaction flow, alternate scenarios, and error handling protocols.
Critically, each use case is appended with a metadata block that provides a
multi-dimensional analysis across key strategic filters, allowing for rapid prioritization
and planning.



Master Use Case Summary



The following table provides a high-level, scannable overview of the entire use case
catalogue, summarizing the core functionality of the Wumi Health platform.

 Use Case     Use Case     Primary      MVP          Usage         Workflow     Technical
 ID           Title        Actor        Priority     Frequency     Stage        Complexit
                                                                                y


 Patient
Domain


UC-P-01   Sign Up       Patient   MVP-Criti   Rare Use    Patient      Medium
          New                     cal                     Onboardin
          Patient via                                     g
          CNIC


UC-P-02   Patient       Patient   MVP-Criti   Daily Use   Patient      Low
          Login                   cal                     Onboardin
                                                          g


UC-P-03   View          Patient   MVP-Criti   Daily Use   Follow-up    Medium
          Personal                cal                     & Records
          Health
          Record
          (PHR)


UC-P-04   Edit          Patient   MVP-Criti   Rare Use    Patient      Low
          Personal                cal                     Onboardin
          Informatio                                      g
          n


UC-P-05   Book          Patient   MVP-Criti   Weekly      Consultati   Medium
          Doctor                  cal         Use         on &
          Appointm                                        Diagnosis
          ent


UC-P-06   Cancel/Re     Patient   MVP-Opti    Rare Use    Consultati   Low
          schedule                onal                    on &
          Appointm                                        Diagnosis
          ent


UC-P-07   Conduct       Patient   MVP-Opti    Weekly      Consultati   High
          Telemedici              onal        Use         on &
          ne                                              Diagnosis
          Consultati
          on


UC-P-08   View/Dow      Patient   MVP-Criti   Daily Use   Treatment    Low
          nload                   cal                     &
          Prescripti                                      Prescripti
          on                                              ons
UC-P-09   View Lab     Patient   MVP-Criti   Weekly     Treatment    Low
          Orders &               cal         Use        &
          Results                                       Prescripti
                                                        ons


UC-P-10   Upload       Patient   MVP-Opti    Rare Use   Follow-up    Low
          External               onal                   & Records
          Medical
          Document
          s


UC-P-11   Manage       Patient   MVP-Criti   Rare Use   Patient      Medium
          Data                   cal                    Onboardin
          Sharing &                                     g
          Consent


UC-P-12   View &       Patient   MVP-Criti   Weekly     Billing &    Medium
          Pay                    cal         Use        Payments
          Medical
          Bills


UC-P-13   Submit       Patient   MVP-Opti    Rare Use   Follow-up    Low
          Feedback               onal                   & Records
          on Service


UC-P-14   Manage       Patient   Post-MVP    Weekly     Billing &    High
          Wumi                               Use        Payments
          Patient
          Wallet


UC-P-15   Add and      Patient   Post-MVP    Weekly     Patient      Medium
          Manage                             Use        Onboardin
          Dependen                                      g
          ts


UC-P-16   Order        Patient   Post-MVP    Weekly     Treatment    High
          Medicines                          Use        &
          from                                          Prescripti
          ePharmac                                      ons
          y


UC-P-17   View         Patient   MVP-Opti    Weekly     Insurance    Medium
          Insurance              onal        Use        Claim
            Policy and
            Coverage


UC-P-18     Initiate      Patient   Post-MVP    Rare Use    Insurance    High
            Insurance                                       Claim
            Claim


UC-P-19     Participat    Patient   Post-MVP    Weekly      Follow-up    Medium
            e in                                Use         & Records
            Sponsore
            d Health
            Program


Doctor/Cl
inician
Domain


UC-D-01     Doctor        Doctor    MVP-Criti   Rare Use    Patient      Medium
            Registrati              cal                     Onboardin
            on &                                            g
            Verificatio
            n


UC-D-02     Doctor        Doctor    MVP-Criti   Daily Use   Patient      Low
            Login                   cal                     Onboardin
                                                            g


UC-D-03     View          Doctor    MVP-Criti   Daily Use   Consultati   Medium
            Patient                 cal                     on &
            Clinical                                        Diagnosis
            Dashboar
            d


UC-D-04     Create        Doctor    MVP-Criti   Daily Use   Consultati   Medium
            New                     cal                     on &
            Encounter                                       Diagnosis
            Note


UC-D-05     Order         Doctor    MVP-Criti   Daily Use   Consultati   Low
            Diagnostic              cal                     on &
            Tests                                           Diagnosis


UC-D-06     Review &      Doctor    MVP-Criti   Daily Use   Follow-up    Low
          Sign Off               cal                     & Records
          Lab/Imagi
          ng Results


UC-D-07   Generate      Doctor   MVP-Criti   Daily Use   Treatment    Medium
          e-Prescrip             cal                     &
          tion                                           Prescripti
                                                         ons


UC-D-08   Refer         Doctor   MVP-Opti    Weekly      Consultati   Medium
          Patient to             onal        Use         on &
          Specialist/                                    Diagnosis
          Facility


UC-D-09   Manage        Doctor   MVP-Criti   Daily Use   Consultati   Low
          Clinic                 cal                     on &
          Schedule/                                      Diagnosis
          Appointm
          ents


UC-D-10   Conduct       Doctor   MVP-Opti    Weekly      Consultati   High
          Telemedici             onal        Use         on &
          ne                                             Diagnosis
          Consultati
          on


UC-D-11   Secure        Doctor   MVP-Opti    Weekly      Follow-up    Medium
          Messagin               onal        Use         & Records
          g with
          Patient


UC-D-12   Create        Doctor   Post-MVP    Weekly      Treatment    High
          Chronic                            Use         &
          Disease                                        Prescripti
          Managem                                        ons
          ent Plan


UC-D-13   Create        Doctor   MVP-Opti    Daily Use   Follow-up    Low
          Follow-up              onal                    & Records
          Task


UC-D-19   View          Doctor   Post-MVP    Weekly      Data         Medium
          Personal                           Use         Reporting
            Clinical                                         &
            Analytics                                        Analytics


UC-D-20     Generate      Doctor     MVP-Opti    Weekly      Insurance    Medium
            Digitized                onal        Use         Claim
            Insurance
            Claim
            Form


UC-D-21     Dictate       Doctor     Post-MVP    Daily Use   Consultati   High
            Clinical                                         on &
            Notes via                                        Diagnosis
            Voice


Hospital/
Clinic
Admin
Domain


UC-A-01     Manage        Hospital   MVP-Criti   Rare Use    Patient      Low
            Facility      Admin      cal                     Onboardin
            Profile and                                      g
            Services


UC-A-02     Manage        Hospital   MVP-Criti   Weekly      Admin        Medium
            Staff         Admin      cal         Use
            Roster
            and
            Permissio
            ns


UC-A-03     Manage        Hospital   MVP-Criti   Daily Use   Consultati   Low
            Doctor        Admin      cal                     on &
            Schedules                                        Diagnosis


UC-A-04     View          Hospital   MVP-Criti   Daily Use   Data         Medium
            Financial     Admin      cal                     Reporting
            Dashboar                                         &
            d                                                Analytics


UC-A-05     Manage        Hospital   MVP-Criti   Daily Use   Billing &    Medium
            Billing,      Admin      cal                     Payments
            Invoicing,
            and Tariffs


UC-A-06     Manage        Hospital    MVP-Opti    Weekly      Insurance    High
            Insurance     Admin       onal        Use         Claim
            Claims &
            Reconcilia
            tions


UC-A-07     Generate      Hospital    MVP-Criti   Weekly      Data         Medium
            Operation     Admin       cal         Use         Reporting
            al &                                              &
            Financial                                         Analytics
            Reports


UC-A-08     Manage        Hospital    Post-MVP    Weekly      Inventory    Medium
            Inventory     Admin                   Use         & Vendor
                                                              Managem
                                                              ent


UC-A-09     Procure       Hospital    Post-MVP    Weekly      Inventory    High
            Supplies      Admin                   Use         & Vendor
            from                                              Managem
            Marketpla                                         ent
            ce


Third-Par
ty Vendor
Domain


UC-3PV-0    (Lab)         3rd Party   MVP-Opti    Daily Use   Treatment    Medium
1           Receive       Vendor      onal                    &
            Diagnostic                                        Prescripti
            Order                                             ons


UC-3PV-0    (Lab)         3rd Party   MVP-Opti    Daily Use   Treatment    Medium
2           Upload        Vendor      onal                    &
            Test                                              Prescripti
            Result to                                         ons
            PHR


UC-3PV-0    (Pharma)      3rd Party   Post-MVP    Daily Use   Inventory    High
3           Manage        Vendor                              & Vendor
            ePharmac                                          Managem
            y                                               ent
            Storefront


UC-3PV-0    (Pharma)     3rd Party   Post-MVP   Daily Use   Treatment    High
4           Fulfill      Vendor                             &
            Medicine                                        Prescripti
            Order                                           ons


UC-3PV-0    Access       3rd Party   Post-MVP   Weekly      Data         High
5           Anonymiz     Vendor                 Use         Reporting
            ed Market                                       &
            Insights                                        Analytics


UC-3PV-0    Manage       3rd Party   Post-MVP   Weekly      Inventory    Medium
6           Sponsore     Vendor                 Use         & Vendor
            d                                               Managem
            Promotion                                       ent
            s


UC-3PV-0    (Insurance   3rd Party   MVP-Opti   Daily Use   Insurance    High
7           ) Receive    Vendor      onal                   Claim
            Digital
            Claim


UC-3PV-0    (Insurance   3rd Party   MVP-Opti   Daily Use   Insurance    Medium
8           ) Update     Vendor      onal                   Claim
            Claim
            Status


Governm
ent/Publi
c Health
Domain


UC-PHA-0    View         Governme    Post-MVP   Weekly      Governme     High
1           Epidemiol    nt                     Use         nt
            ogical                                          Surveillan
            Dashboar                                        ce
            d


UC-PHA-0    Issue        Governme    Post-MVP   Rare Use    Governme     Medium
2           Public       nt                                 nt
            Health                                          Surveillan
           Alerts                                          ce


UC-PHA-0   Access       Governme   Post-MVP    Rare Use    Governme     High
3          Anonymiz     nt                                 nt
           ed Data                                         Surveillan
           for                                             ce
           Research


Super
Admin
Domain


UC-S-01    Onboard      Super      MVP-Criti   Weekly      Admin        Low
           & Verify     Admin      cal         Use
           New
           Facilities


UC-S-02    Manage       Super      MVP-Criti   Rare Use    Admin        Low
           Platform-    Admin      cal
           wide
           Tariffs &
           Fees


UC-S-03    Monitor      Super      MVP-Criti   Daily Use   Admin        Medium
           System       Admin      cal
           Health &
           Performan
           ce


UC-S-04    Manage       Super      MVP-Criti   Daily Use   Admin        Low
           User         Admin      cal
           Accounts
           &
           Escalation
           s


UC-S-05    Access       Super      MVP-Criti   Weekly      Admin        Medium
           Comprehe     Admin      cal         Use
           nsive
           Audit Logs


AI
Engine/S
 ystem
 Domain


 UC-AI-01    Check for     AI Engine   MVP-Opti   Daily Use   Treatment    High
             Drug                      onal                   &
             Interaction                                      Prescripti
             s                                                ons


 UC-AI-02    Analyze       AI Engine   Post-MVP   Daily Use   Billing &    High
             Notes for                                        Payments
             Billing
             Codes


 UC-AI-03    Triage        AI Engine   Post-MVP   Daily Use   Consultati   High
             Imaging                                          on &
             Studies                                          Diagnosis


 UC-AI-04    Generate      AI Engine   Post-MVP   Daily Use   Inventory    High
             Predictive                                       & Vendor
             Inventory                                        Managem
             Alerts                                           ent


 UC-AI-05    Risk-Strati   AI Engine   Post-MVP   Weekly      Follow-up    High
             fy Patients                          Use         & Records




1.1 Patient (PAT) Domain Use Cases



This domain encompasses all interactions a patient has with the Wumi Health
platform. The central design principle is to provide a single, portable health and
payment record, fostering convenience, data ownership, and transparency.1 These use
cases are foundational to creating the patient-side network effect.

UC-P-01: Sign Up New Patient via CNIC
●​ Metadata Block:
   ○​ MVP Priority: MVP-Critical
   ○​ Usage Frequency: Rare Use
   ○​ Target Persona: Patient
   ○​ Workflow Stage: Patient Onboarding
   ○​ Technical Complexity: Medium
    ○​ Potential Impact: Patient Satisfaction, Public Health Value
●​ Use Case Flow:
   1.​ PAT selects Sign Up on the application's home screen.
   2.​ System prompts PAT to enter their 13-digit Computerized National Identity
         Card (CNIC) number.
    3.​ PAT enters their CNIC number.
    4.​ System initiates a real-time verification call to the integrated NADRA Nishan
         Pakistan API gateway.1
    5.​ NADRA API validates the CNIC and returns basic demographic data (Full
         Name, DoB, Gender).
    6.​ System pre-fills the registration form with the verified data from NADRA.
    7.​ System prompts PAT to enter their mobile number and create a password.
    8.​ PAT enters mobile number and password, then accepts the Terms of Service
         and Privacy Policy.
    9.​ System sends a one-time password (OTP) to the provided mobile number for
         verification.
    10.​PAT enters the received OTP.
    11.​ System verifies the OTP, creates the patient record, and generates a unique
         Wumi Health ID linked to the CNIC. The Wumi Patient Wallet is provisioned in
         the background.1
    12.​System logs the PAT in and displays the main dashboard.
    13.​Notification push sent to PAT: "Welcome to Wumi Health! Your secure health
         profile is ready."
    ○​ [Alt 4A] NADRA API is unavailable or slow to respond.
         ■​ System informs PAT of a temporary issue with identity verification and
             offers to proceed with manual registration (with a "pending verification"
             status) or to try again later.
    ○​ `` PAT does not have a smartphone or wishes to register at a clinic.
         ■​ HADM initiates the registration on behalf of the patient using the facility's
             terminal, following the same CNIC verification flow.
    ○​ <ERR 5> NADRA API returns an "Invalid CNIC" error.
         ■​ System prompts PAT to re-check and re-enter the CNIC number. After 3
             failed attempts, the process is locked for a short period.
    ○​ <ERR 8> Mobile number is already associated with an existing account.
         ■​ System prompts PAT that an account already exists and directs them to
             the Login or Account Recovery flow.

UC-P-02: Patient Login
●​ Metadata Block:
    ○​ MVP Priority: MVP-Critical
    ○​ Usage Frequency: Daily Use
    ○​ Target Persona: Patient
    ○​ Workflow Stage: Patient Onboarding
    ○​ Technical Complexity: Low
    ○​ Potential Impact: Patient Satisfaction
●​ Use Case Flow:
   1.​ PAT selects Login.
   2.​ PAT enters mobile number/email and password or chooses OTP login.
   3.​ System validates credentials against the stored user record.
   4.​ If valid, system authenticates the session and loads the patient's main
       dashboard with a summary of upcoming appointments, recent activity, and
       alerts.
   5.​ If invalid, system increments a failed login counter and displays an error
       message: "Invalid credentials. Please try again."
   ○​ [Alt 2A] PAT selects Login with Biometrics (Face ID/Fingerprint).
       ■​ System uses the device's native biometric authentication service to
            validate the user and log them in.
   ○​ [Alt 5A] PAT uses Forgot Password.
       ■​ System prompts for the registered mobile number/email.
       ■​ System sends a password reset link or OTP to the verified contact method.
       ■​ PAT follows the link/enters the OTP to set a new password.
   ○​ <ERR 5> Account is locked after multiple failed login attempts.
       ■​ System displays a message: "Your account has been temporarily locked
            for security reasons. Please use 'Forgot Password' to reset your access or
            try again in 15 minutes."

UC-P-03: View Personal Health Record (PHR)
●​ Metadata Block:
   ○​ MVP Priority: MVP-Critical
   ○​ Usage Frequency: Daily Use
   ○​ Target Persona: Patient
   ○​ Workflow Stage: Follow-up & Records
   ○​ Technical Complexity: Medium
   ○​ Potential Impact: Patient Satisfaction, Clinical Outcome Impact
●​ Use Case Flow:
   1.​ PAT selects My Health Record from the dashboard or main menu.
   2.​ System retrieves all health data linked to the patient's Wumi Health ID from all
         participating providers. This includes past encounters, diagnoses,
       prescriptions, lab results, imaging reports, and uploaded documents.3
   3.​ Data is displayed in a reverse chronological timeline view, with clear headings
       for each event (e.g., "Consultation with Dr. Ahmed," "Lab Results from City
       Labs").
   4.​ System provides options to filter the view by data type (e.g., Prescriptions,
       Lab Reports), date range, or provider.
   5.​ PAT can select any entry to view its detailed contents, including any attached
       PDF or image files.
   ○​ [Alt 3A] PAT selects a specific data category, e.g., My Prescriptions.
       ■​ System displays a dedicated list view of only prescription records, showing
           medication name, date, and prescribing doctor.
   ○​ <ERR 2> Data retrieval fails or is incomplete due to a network issue.
       ■​ System displays locally cached data (if available) with a "Last updated"
           timestamp and an icon indicating a sync error. An option to Retry is
           provided.

UC-P-05: Book Doctor Appointment
●​ Metadata Block:
   ○​ MVP Priority: MVP-Critical
   ○​ Usage Frequency: Weekly Use
   ○​ Target Persona: Patient
   ○​ Workflow Stage: Consultation & Diagnosis
   ○​ Technical Complexity: Medium
   ○​ Potential Impact: Patient Satisfaction, Time Saved / Efficiency
●​ Use Case Flow:
   1.​ PAT selects Book Appointment from the dashboard.
   2.​ System prompts PAT to search by doctor name, specialty, clinic name, or
       location.
   3.​ PAT enters search criteria and initiates the search.
   4.​ System displays a list of matching doctors/clinics, showing their profile, fees,
       and next available slot.
   5.​ PAT selects a doctor and views their calendar of available time slots.
   6.​ PAT chooses a desired time slot.
   7.​ System temporarily changes the slot status from Available to Reserved in the
       provider's schedule.
   8.​ System presents a confirmation screen with appointment details and total fee,
       prompting for payment.
   9.​ PAT confirms and proceeds to payment (via integrated payment gateway or
       Wumi Wallet).
    10.​Upon successful payment, system converts the slot status from Reserved to
        Booked and marks the appointment as Paid.
   11.​ Notification push sent to PAT, DOC, and HADM confirming the new
        appointment.
   ○​ [Alt 6A] The selected time slot is no longer available (booked by another user
       simultaneously).
        ■​ System displays a message "This slot is no longer available" and refreshes
           the calendar to show the latest availability.
   ○​ <ERR 9> Payment fails.
        ■​ System releases the reservation, changing the slot status back to
           Available.
        ■​ System displays a "Payment Failed" message to the PAT with an option to
           try another payment method or return to the calendar.

UC-P-11: Manage Data Sharing & Consent
●​ Metadata Block:
   ○​ MVP Priority: MVP-Critical
   ○​ Usage Frequency: Rare Use
   ○​ Target Persona: Patient
   ○​ Workflow Stage: Patient Onboarding
   ○​ Technical Complexity: Medium
   ○​ Potential Impact: Patient Satisfaction, Public Health Value
●​ Use Case Flow:
   1.​ PAT navigates to Profile Settings and selects Data Sharing & Consent.
   2.​ System displays a list of all providers/facilities that currently have access to
       the patient's health record, showing the date access was granted.
   3.​ PAT can select any provider from the list and choose to Revoke Access.
   4.​ System prompts for confirmation. Upon confirmation, the access control link
       for that provider is severed, and the action is logged in an immutable audit
       trail for compliance with data protection laws like PDPB.1
   5.​ To grant access to a new provider, PAT selects Grant New Access.
   6.​ System provides two options: enter the provider's unique Wumi Health ID or
       scan a QR code presented by the provider at the clinic.
   7.​ Upon successful identification of the provider, PAT confirms granting access.
   8.​ System establishes the link in the access control list and logs the event.
   ○​ [Alt 7A] PAT grants time-limited access.
       ■​ System presents options for access duration (e.g., 24 hours, 1 week, until
            revoked). The access will automatically expire after the selected period.
   ○​ <ERR 6> Invalid provider ID is entered.
        ■​ System displays an error: "Provider not found. Please check the ID and try
           again."

UC-P-12: View & Pay Medical Bills
●​ Metadata Block:
   ○​ MVP Priority: MVP-Critical
   ○​ Usage Frequency: Weekly Use
   ○​ Target Persona: Patient
   ○​ Workflow Stage: Billing & Payments
   ○​ Technical Complexity: Medium
   ○​ Potential Impact: Patient Satisfaction, Monetization Potential
●​ Use Case Flow:
   1.​ PAT selects Billing & Payments from the main menu or receives a notification
        for a new bill.
    2.​ System displays a list of all outstanding and paid invoices from all providers on
        the Wumi platform.
    3.​ PAT selects an outstanding invoice to view its details.
    4.​ System displays an itemized bill showing each service/procedure and its cost.
    5.​ PAT selects Pay Now.
    6.​ System presents payment options: integrated payment gateway (credit/debit
        card, bank transfer) or Pay with Wumi Wallet.
    7.​ PAT completes the payment process.
    8.​ Upon successful payment, the system updates the invoice status to Paid in
        both the patient's and the provider's ledgers.
    9.​ A digital receipt is generated and stored in the patient's record, and a
        confirmation notification is sent.
    ○​ [Alt 6A] PAT chooses to pay a partial amount (if allowed by the provider's
        policy).
        ■​ System accepts the partial payment and updates the outstanding balance
            on the invoice.
    ○​ <ERR 7> Payment processing fails.
        ■​ System displays a "Payment Failed" message and allows the PAT to retry
            or choose a different method. The invoice status remains Outstanding.



1.2 Doctor / Clinician (DOC) Domain Use Cases



This domain is the core of Wumi Health's value proposition for providers. The use
cases are designed to be intuitive, save significant time, and integrate seamlessly into
the clinical workflow, directly addressing the "Provider's Crisis" of inefficiency.1 The
"Urdu-first" and "offline-first" architectural principles are critical considerations in
these flows.1

UC-D-03: View Patient Clinical Dashboard
●​ Metadata Block:
   ○​ MVP Priority: MVP-Critical
   ○​ Usage Frequency: Daily Use
   ○​ Target Persona: Doctor / Clinician
   ○​ Workflow Stage: Consultation & Diagnosis
   ○​ Technical Complexity: Medium
   ○​ Potential Impact: Clinical Outcome Impact, Time Saved / Efficiency
●​ Use Case Flow:
   1.​ DOC selects a patient from their daily schedule or searches for a patient by
        name or Wumi Health ID.
    2.​ System checks if the DOC has been granted consent by the PAT to view their
        record.
    3.​ If consent is present, the system retrieves and displays the Patient Clinical
        Dashboard.
    4.​ The dashboard presents a 360-degree summary view, similar to those in
        advanced EHRs like Epic 5, including:
         ■​ Demographics (Name, Age, Gender, CNIC).
         ■​ Active problem list and chronic conditions.
         ■​ Known allergies.
         ■​ Current medications.
         ■​ Recent vital signs with trend graphs.
         ■​ A timeline of recent encounters, lab results, and imaging reports.
    5.​ DOC can expand any section to view detailed information.
    ○​ [Alt 2A] DOC does not have consent.
        ■​ System displays a message: "Access denied. Please request consent from
            the patient." The system can generate a QR code for the patient to scan
            (UC-P-11) to grant access.
    ○​ <ERR 3> The platform is operating in offline mode.
        ■​ System loads the patient's data from the local cache, which was synced
            during the last online session. A prominent banner indicates "Offline Mode
            - Data may not be current."

UC-D-04: Create New Encounter Note
●​ Metadata Block:
   ○​ MVP Priority: MVP-Critical
   ○​ Usage Frequency: Daily Use
   ○​ Target Persona: Doctor / Clinician
   ○​ Workflow Stage: Consultation & Diagnosis
   ○​ Technical Complexity: Medium
   ○​ Potential Impact: Clinical Outcome Impact, Time Saved / Efficiency
●​ Use Case Flow:
   1.​ Within a patient's record, DOC selects New Encounter or Start Consultation.
   2.​ System opens a structured note-taking interface, potentially using a SOAP
        (Subjective, Objective, Assessment, Plan) format.
    3.​ DOC enters information into the relevant fields: Chief Complaint, History of
        Present Illness, Examination Findings, etc., using free text or pre-defined
        templates.
    4.​ System provides options to quickly add a Diagnosis (from an ICD-10 search)
        and create a Plan (orders, prescriptions, referrals).
    5.​ DOC saves the encounter note.
    6.​ System timestamps the note, logs the author (DOC), and adds it to the
        patient's longitudinal health record.
    ○​ [Alt 3A] DOC uses a custom template for a common condition (e.g., "Diabetes
        Follow-up").
         ■​ System loads a pre-configured template with relevant fields and common
             options, speeding up documentation.6
    ○​ `` DOC uses voice-to-text dictation, leveraging the "Urdu-first" design.1
         ■​ DOC activates the microphone and dictates notes in Urdu or English. The
             system transcribes the speech into the active text field.7
    ○​ <ERR 5> DOC attempts to save an incomplete note with missing mandatory
        fields.
         ■​ System highlights the required fields and prompts the DOC to complete
             them before saving.

UC-D-07: Generate e-Prescription
●​ Metadata Block:
   ○​ MVP Priority: MVP-Critical
   ○​ Usage Frequency: Daily Use
   ○​ Target Persona: Doctor / Clinician
   ○​ Workflow Stage: Treatment & Prescriptions
   ○​ Technical Complexity: Medium
   ○​ Potential Impact: Clinical Outcome Impact, Patient Satisfaction
●​ Use Case Flow:
   1.​ Within an encounter, DOC selects Prescribe Medication.
   2.​ System opens the prescription interface. DOC searches for a drug by brand or
       generic name from a national drug formulary.
   3.​ DOC selects the drug, strength, dosage form, frequency, and duration.
   4.​ The AI-ENG internal system automatically checks the patient's record for
       known allergies and potential drug-drug interactions with their current
       medications.9
   5.​ If a potential conflict is found, the system displays a high-visibility alert with
       details of the interaction.
   6.​ DOC reviews the prescription summary and digitally signs it (e.g., with a PIN
       or password).
   7.​ System saves the signed, legally valid e-prescription to the patient's PHR,
       marks it as Active, and makes it available in the patient's app (UC-P-08).
   8.​ Notification push sent to PAT: "You have a new prescription from Dr. [Name]."
   ○​ [Alt 5A] DOC decides to override a non-critical interaction alert.
       ■​ System requires the DOC to enter a mandatory clinical justification for the
            override, which is logged for audit purposes.
   ○​ <ERR 4> A critical, life-threatening allergy or interaction is detected.
       ■​ System blocks the prescription from being signed and displays a
            hard-stop warning that cannot be overridden without exceptional
            authorization.
   ○​ <ERR 7> The platform is in offline mode.
       ■​ The prescription is generated and signed using a locally stored credential.
            It is queued for synchronization and transmission once connectivity is
            restored. The system can generate a temporary, watermarked printout for
            the patient if needed.

UC-D-09: Manage Clinic Schedule/Appointments
●​ Metadata Block:
   ○​ MVP Priority: MVP-Critical
   ○​ Usage Frequency: Daily Use
   ○​ Target Persona: Doctor / Clinician
   ○​ Workflow Stage: Consultation & Diagnosis
   ○​ Technical Complexity: Low
   ○​ Potential Impact: Time Saved / Efficiency
●​ Use Case Flow:
   1.​ DOC selects My Schedule or Calendar from their dashboard.
   2.​ System displays a daily, weekly, or monthly view of their appointment
        calendar.
    3.​ The calendar shows booked appointments, available slots, and any personal
        blocked-off times.
    4.​ DOC can select a future time block and mark it as Unavailable, which removes
        those slots from the patient-facing booking interface.
    5.​ DOC can click on a booked appointment to view patient details or mark the
        patient as a No-Show or Arrived.
    ○​ [Alt 5A] DOC or HADM marks a patient as a No-Show.
        ■​ System logs the no-show status, and if configured, automatically applies a
            no-show fee or sends a follow-up notification to the patient to reschedule.
    ○​ <ERR> DOC attempts to modify an appointment that is already in progress or
        has been completed.
        ■​ System disallows the change and shows a message indicating the
            appointment status is locked.



1.3 Hospital / Clinic Admin (HADM) Domain Use Cases



This domain is focused on the business and operational management of a healthcare
facility. These use cases are central to delivering on Wumi's promise to be a "financial
and commercial operating system" by providing tools to increase revenue capture,
improve cash flow, and enhance compliance.1

UC-A-02: Manage Staff Roster and Permissions
●​ Metadata Block:
   ○​ MVP Priority: MVP-Critical
   ○​ Usage Frequency: Weekly Use
   ○​ Target Persona: Hospital Admin / MIS Operator
   ○​ Workflow Stage: Admin
   ○​ Technical Complexity: Medium
   ○​ Potential Impact: Time Saved / Efficiency
●​ Use Case Flow:
   1.​ HADM logs into the Wumi Admin Portal and navigates to Staff Management.
   2.​ System displays a list of all staff members with accounts at the facility.
   3.​ HADM selects Add New Staff.
   4.​ HADM enters the new staff member's details (Name, Contact, Wumi ID if they
        are a clinician) and assigns a role (e.g., Doctor, Nurse, Receptionist, Biller).
    5.​ The system applies a pre-defined set of permissions based on the assigned
        role (Role-Based Access Control - RBAC).10 For example, a​
        Biller can access financial modules but not clinical notes.
    6.​ HADM can further customize permissions for an individual user if required.
    7.​ HADM saves the new user, who then receives an invitation to activate their
        account.
    8.​ HADM can also select an existing user to deactivate their account (e.g., upon
        termination of employment), immediately revoking all access.
    ○​ [Alt 5A] HADM modifies the permissions for an entire role.
         ■​ HADM navigates to Role Management, selects a role (e.g., Nurse), and
             modifies the permissions. The changes are then applied to all users
             assigned to that role.
    ○​ <ERR 4> The clinician being added already has an active profile with another
        facility.
         ■​ System prompts the HADM to send an "Affiliation Request" to the clinician,
             which the clinician must approve before being added to the facility's
             roster.

UC-A-04: View Financial Dashboard
●​ Metadata Block:
   ○​ MVP Priority: MVP-Critical
   ○​ Usage Frequency: Daily Use
   ○​ Target Persona: Hospital Admin / MIS Operator
   ○​ Workflow Stage: Data Reporting & Analytics
   ○​ Technical Complexity: Medium
   ○​ Potential Impact: Monetization Potential, Time Saved / Efficiency
●​ Use Case Flow:
   1.​ HADM logs in and the default view is the Financial Dashboard.
   2.​ System displays a real-time, unified ledger of all financial activity, replacing
        the manual cash drawer.1
    3.​ The dashboard includes key performance indicators (KPIs) visualized in charts
        and graphs:
         ■​ Total Revenue (Day, Week, Month)
         ■​ Accounts Receivable (AR)
         ■​ Total Payments Received (Cash, Card, Wumi Wallet)
         ■​ Revenue per Doctor
         ■​ Insurance Claims Status (Submitted, Paid, Rejected)
    4.​ HADM can drill down into any KPI to see the underlying transactional data.
    ○​ [Alt 3A] HADM filters the dashboard by a specific date range or service type.
        ■​ System refreshes all widgets on the dashboard to reflect the selected
          filter.
    ○​ <ERR 2> There is a delay in syncing payment gateway data.
       ■​ System displays data with a "Last updated" timestamp and a warning that
          recent transactions may not be reflected.

UC-A-05: Manage Billing, Invoicing, and Tariffs
●​ Metadata Block:
   ○​ MVP Priority: MVP-Critical
   ○​ Usage Frequency: Daily Use
   ○​ Target Persona: Hospital Admin / MIS Operator
   ○​ Workflow Stage: Billing & Payments
   ○​ Technical Complexity: Medium
   ○​ Potential Impact: Monetization Potential, Time Saved / Efficiency
●​ Use Case Flow:
   1.​ HADM navigates to the Billing module.
   2.​ When a DOC completes an encounter, a draft invoice is automatically
        generated based on the services documented.
    3.​ HADM reviews the draft invoice, adds any additional charges (e.g.,
        consumables), and finalizes it.
    4.​ The finalized invoice is sent to the patient's Wumi app (UC-P-12).
    5.​ To manage costs, HADM navigates to Service Tariffs.
    6.​ System displays a list of all billable services and procedures offered by the
        clinic.
    7.​ HADM can add new services or edit the price of existing ones. These changes
        are reflected in real-time for all future invoices.
    ○​ [Alt 3A] The system uses AI to suggest billing codes based on the clinician's
        notes (UC-AI-02).
        ■​ The draft invoice is pre-populated with suggested codes, which the HADM
            can review and confirm.
    ○​ <ERR 7> HADM tries to edit a tariff that is part of a locked insurance package.
        ■​ System prevents the edit and shows a message indicating that the tariff is
            controlled by an insurance agreement.

UC-A-06: Manage Insurance Claims & Reconciliations
●​ Metadata Block:
   ○​ MVP Priority: MVP-Optional
   ○​ Usage Frequency: Weekly Use
   ○​ Target Persona: Hospital Admin / MIS Operator
   ○​ Workflow Stage: Insurance Claim
    ○​ Technical Complexity: High
    ○​ Potential Impact: Time Saved / Efficiency, Monetization Potential
●​ Use Case Flow:
   1.​ HADM navigates to the Insurance Claims dashboard.
   2.​ System displays a list of all claims, categorized by status: Draft, Submitted,
        Queried, Approved, Rejected, Paid.
    3.​ For an eligible patient, the system uses the encounter data to pre-populate a
        digital claim form for the relevant insurance program (e.g., Sehat Sahulat
        Program - SSP).1
    4.​ HADM reviews the claim, attaches any required supporting documents, and
        submits it electronically to the insurer's system via a secure API integration.
    5.​ The claim status is updated automatically as the insurer processes it
        (UC-3PV-08).
    6.​ When a payment is received from the insurer, HADM uses the reconciliation
        tool to match the payment against the corresponding claims in the system,
        closing the loop on the revenue cycle.
    ○​ [Alt 4A] The insurer's system does not have an API.
        ■​ System generates a completed, standards-compliant claim form as a PDF
            that the HADM can download and submit through the insurer's portal or
            via email.
    ○​ <ERR 5> A submitted claim is rejected by the insurer.
        ■​ System flags the claim as Rejected and displays the reason provided by
            the insurer. HADM can then correct and resubmit the claim.



1.4 Third-Party Vendor (3PV) Domain Use Cases



This domain defines how external partners—diagnostic labs, pharmacies, and
insurance companies—interact with the Wumi Health ecosystem. These integrations
are vital for creating the network effects that transform Wumi from a simple software
tool into a true platform and marketplace.1

UC-3PV-01: (Lab) Receive Diagnostic Order
●​ Metadata Block:
   ○​ MVP Priority: MVP-Optional
   ○​ Usage Frequency: Daily Use
   ○​ Target Persona: 3rd Party Vendor (Lab)
   ○​ Workflow Stage: Treatment & Prescriptions
    ○​ Technical Complexity: Medium
    ○​ Potential Impact: Time Saved / Efficiency
●​ Use Case Flow:
   1.​ A DOC places a diagnostic order for a patient (UC-D-05), selecting a partner
        lab.
    2.​ System sends a secure, structured (e.g., HL7/FHIR) order message to the
        selected lab's Laboratory Information System (LIS) via API.
    3.​ The order appears in the lab's worklist, containing patient demographics,
        ordering physician details, and the specific tests required.
    4.​ LAB staff accept the order and proceed with sample collection and
        processing.
    ○​ [Alt 2A] The lab does not have an LIS with API capabilities.
         ■​ System sends the order to a dedicated, secure web portal for the lab. LAB
             staff log in to this portal to view and manage incoming orders.
    ○​ <ERR 3> The order contains a test that the lab does not perform.
         ■​ The lab's system rejects the order with an error code, which is relayed
             back to the ordering DOC with a suggestion to choose an alternative lab
             or test.

UC-3PV-02: (Lab) Upload Test Result to PHR
●​ Metadata Block:
   ○​ MVP Priority: MVP-Optional
   ○​ Usage Frequency: Daily Use
   ○​ Target Persona: 3rd Party Vendor (Lab)
   ○​ Workflow Stage: Treatment & Prescriptions
   ○​ Technical Complexity: Medium
   ○​ Potential Impact: Clinical Outcome Impact, Patient Satisfaction
●​ Use Case Flow:
   1.​ LAB staff finalize a test result within their LIS.
   2.​ The LIS automatically sends the structured result data and a PDF report back
        to the Wumi platform via API, referencing the original order ID.
    3.​ System receives the result, validates it, and attaches it to the patient's PHR.
    4.​ The result is now visible to the patient (UC-P-09) and the ordering physician
        (UC-D-06).
    5.​ System sends a notification to the DOC and PAT: "New lab result available for
        [Patient Name]."
    ○​ [Alt 2A] LAB uses the Wumi web portal.
        ■​ LAB staff locate the pending order in the portal, enter the results
            manually, and upload the final PDF report.
    ○​ <ERR 3> The result data is incomplete or malformed.
       ■​ System places the result in a quarantine queue and sends an alert to the
           SYSADM and the lab's technical contact to investigate the data quality
           issue.

UC-3PV-05: (Pharma/Vendor) Access Anonymized Market Insights
●​ Metadata Block:
   ○​ MVP Priority: Post-MVP
   ○​ Usage Frequency: Weekly Use
   ○​ Target Persona: 3rd Party Vendor (Lab, Pharma, Insurance)
   ○​ Workflow Stage: Data Reporting & Analytics
   ○​ Technical Complexity: High
   ○​ Potential Impact: Monetization Potential
●​ Use Case Flow:
   1.​ A registered and subscribed 3PV partner (e.g., a pharmaceutical company)
        logs into the Wumi Analytics Portal.
    2.​ System presents a dashboard with pre-defined reports and a query builder.
    3.​ The partner uses the query builder to explore aggregated, fully anonymized
        clinical and financial trend data. For example, a query could be: "Show
        monthly prescription volume for Drug X vs. Drug Y among General
        Practitioners in Lahore for the last 12 months."
    4.​ The system queries the anonymized data warehouse and returns the results
        as interactive charts and downloadable data tables.
    5.​ All queries and data access are strictly governed by data privacy rules,
        ensuring no patient-level or provider-level data is ever exposed. This is a key
        revenue stream outlined in the business model.1
    ○​ [Alt 3A] The partner subscribes to a scheduled report.
         ■​ System automatically generates and emails the specified report (e.g.,
            "Weekly Diabetes Medication Trends") to the partner.
    ○​ <ERR 3> A query is too granular and risks de-anonymization.
         ■​ The system's privacy engine blocks the query and returns a message:
            "Query is too specific. Please broaden your criteria to ensure anonymity."

UC-3PV-07: (Insurance) Receive Digital Claim for Adjudication
●​ Metadata Block:
   ○​ MVP Priority: MVP-Optional
   ○​ Usage Frequency: Daily Use
   ○​ Target Persona: 3rd Party Vendor (Insurance)
   ○​ Workflow Stage: Insurance Claim
    ○​ Technical Complexity: High
    ○​ Potential Impact: Time Saved / Efficiency, Monetization Potential
 ●​ Use Case Flow:
    1.​ A HADM submits a digital claim from the Wumi platform (UC-A-06).
    2.​ System transmits the claim data in a standardized format (e.g., X12, FHIR) to
        the insurance company's claims processing system via a secure API.
    3.​ The claim is ingested into the insurer's adjudication workflow.
    4.​ The insurer's system can perform automated checks (e.g., eligibility,
        coverage) based on the structured data received.
    5.​ A claims adjudicator at the insurance company reviews the claim for final
        approval or rejection.
    ○​ [Alt 2A] The insurer provides a dedicated portal for claim submission.
        ■​ Wumi's system formats the data and uses robotic process automation
            (RPA) or a direct integration to post the claim information into the insurer's
            portal.
    ○​ <ERR 2> The API connection to the insurer fails.
        ■​ The claim submission is queued, and the system retries at intervals. After a
            set number of failures, an alert is sent to SYSADM.



1.5 Government / Public Health Authority (PHA) Domain Use Cases



This domain fulfills Wumi's national-level value proposition by transforming
fragmented clinical data into a powerful tool for public health surveillance,
policy-making, and research.1 It is designed to provide government bodies with a
"real-time view of the nation's health" while strictly maintaining patient anonymity.1

UC-PHA-01: View Real-Time Epidemiological Dashboard
 ●​ Metadata Block:
    ○​ MVP Priority: Post-MVP
    ○​ Usage Frequency: Weekly Use
    ○​ Target Persona: Government / Regulator
    ○​ Workflow Stage: Government Surveillance / National Health Insights
    ○​ Technical Complexity: High
    ○​ Potential Impact: Public Health Value
 ●​ Use Case Flow:
    1.​ An authorized PHA official logs into the secure Wumi Public Health Portal.
    2.​ The portal displays a dashboard with interactive maps and charts visualizing
        key public health trends.
    3.​ Data is aggregated and fully anonymized from all providers on the Wumi
        network.
    4.​ Visualizations include:
        ■​ Geographic heatmaps of reported symptoms or diagnoses (e.g.,
            influenza-like illness).
        ■​ Trend lines showing the incidence of specific non-communicable diseases
            (NCDs) like diabetes and hypertension over time.1
        ■​ Demographic breakdowns of disease prevalence by age and gender.
    5.​ PHA can apply filters for province, district, and date range to analyze trends at
        different levels of granularity.
    ○​ [Alt 4A] PHA sets up a custom alert for a specific condition.
        ■​ System allows the PHA to define a threshold (e.g., "Alert me if weekly
            reported cases of Dengue Fever in Karachi exceed 100"). The system will
            automatically send an email/SMS alert if the threshold is breached.
    ○​ <ERR 2> The data aggregation ETL job has failed or is delayed.
        ■​ The dashboard displays a prominent warning: "Data is not current. Last
            updated:." An alert is sent to SYSADM to investigate the ETL failure.



1.6 Wumi Super Admin (SYSADM) Domain Use Cases



These use cases are for the internal Wumi Health team to manage, monitor, and
maintain the platform. They are critical for ensuring security, compliance, operational
stability, and customer support.

UC-S-01: Onboard and Verify New Facilities/Providers
●​ Metadata Block:
   ○​ MVP Priority: MVP-Critical
   ○​ Usage Frequency: Weekly Use
   ○​ Target Persona: Super Admin (Wumi Health)
   ○​ Workflow Stage: Admin
   ○​ Technical Complexity: Low
   ○​ Potential Impact: Time Saved / Efficiency
●​ Use Case Flow:
   1.​ A new clinic or hospital signs up for Wumi Health. Their application enters the
        SYSADM verification queue.
    2.​ SYSADM opens the pending application in the Super Admin dashboard.
    3.​ SYSADM reviews the submitted documentation (e.g., facility registration,
       owner's CNIC).
   4.​ SYSADM verifies the credentials of the primary clinicians associated with the
       facility (e.g., checking license numbers against a medical council database).
   5.​ Once all checks are passed, SYSADM approves the application.
   6.​ System activates the facility's account, provisions their admin user (HADM),
       and sends a welcome email with login instructions.
   ○​ [Alt 4A] A clinician's license cannot be automatically verified.
       ■​ SYSADM flags the clinician's profile as "Pending Manual Verification" and
           contacts the facility to request additional documentation.
   ○​ <ERR 3> Submitted documentation is incomplete or fraudulent.
       ■​ SYSADM rejects the application, providing a clear reason for the rejection,
           and logs the incident.

UC-S-05: Access Comprehensive Audit Logs
●​ Metadata Block:
   ○​ MVP Priority: MVP-Critical
   ○​ Usage Frequency: Weekly Use
   ○​ Target Persona: Super Admin (Wumi Health)
   ○​ Workflow Stage: Admin
   ○​ Technical Complexity: Medium
   ○​ Potential Impact: Public Health Value
●​ Use Case Flow:
   1.​ SYSADM navigates to the Audit & Compliance module in the Super Admin
       dashboard.
   2.​ System provides a searchable and filterable interface for all critical system
       events.
   3.​ SYSADM can query the audit logs for activities such as:
       ■​ Patient data access (who accessed what record, when, and from where).
       ■​ Consent changes (UC-P-11).
       ■​ Failed login attempts.
       ■​ Changes to user permissions (UC-A-02).
       ■​ Data exports or report generation.
   4.​ This functionality is essential for investigating security incidents and
       demonstrating compliance with data protection regulations like the PDPB,
       which may require breach notifications within a specific timeframe.1
   ○​ [Alt 3A] A regulatory body requests an audit report.
       ■​ SYSADM uses the tool to generate a filtered, time-bound report of specific
           activities for the regulators.
    ○​ <ERR> The audit log service is unresponsive.
       ■​ A high-priority alert is sent to the DevOps team, as this represents a
           critical system failure.



1.7 AI Engine / Internal System (AI-ENG) Domain Use Cases



This domain describes automated processes and intelligent features that operate as
internal system actors. They are not directly invoked by a human user but are
triggered by other events in the system. These use cases are key to creating a smart,
efficient, and differentiated platform, drawing inspiration from advanced AI in
healthcare.10

UC-AI-01: (System) Check for Drug-Drug/Drug-Allergy Interactions
●​ Metadata Block:
   ○​ MVP Priority: MVP-Optional
   ○​ Usage Frequency: Daily Use
   ○​ Target Persona: AI Engine / Internal System
   ○​ Workflow Stage: Treatment & Prescriptions
   ○​ Technical Complexity: High
   ○​ Potential Impact: Clinical Outcome Impact
●​ Use Case Flow:
   1.​ Triggered when a DOC adds a medication to a new prescription in UC-D-07.
   2.​ AI-ENG receives the patient ID and the proposed new medication.
   3.​ AI-ENG queries the patient's PHR to retrieve their list of known allergies and
        active medications.
    4.​ AI-ENG cross-references the new medication against the patient's profile
        using an integrated, up-to-date drug interaction and allergy database.
    5.​ If a potential interaction or allergy is found, AI-ENG returns an alert payload
        (including severity level and a description of the conflict) to the UC-D-07
        workflow, which then displays it to the DOC.
    ○​ <ERR 4> The drug database is unavailable.
        ■​ AI-ENG returns a "service unavailable" error, and the user interface in
             UC-D-07 displays a warning to the DOC: "Clinical decision support is
             currently unavailable. Please exercise extra caution."

UC-AI-05: (System) Risk-Stratify Patients for Chronic Disease Management
●​ Metadata Block:
   ○​ MVP Priority: Post-MVP
   ○​ Usage Frequency: Weekly Use
   ○​ Target Persona: AI Engine / Internal System
   ○​ Workflow Stage: Follow-up & Records
   ○​ Technical Complexity: High
   ○​ Potential Impact: Clinical Outcome Impact, Public Health Value
●​ Use Case Flow:
   1.​ Triggered on a scheduled basis (e.g., nightly) or when new clinical data (vitals,
        lab results) is added for a patient with a chronic condition.
    2.​ AI-ENG ingests the latest data for patients enrolled in chronic disease
        programs (e.g., diabetes, hypertension).
    3.​ The system applies a pre-defined clinical model to calculate a risk score for
        each patient based on factors like recent blood pressure readings, HbA1c
        levels, medication adherence, etc..3
    4.​ Patients are stratified into risk tiers (e.g., Low, Medium, High, Critical).
    5.​ If a patient's risk tier changes (e.g., moves from Medium to High), AI-ENG
        generates an alert or a task for the assigned DOC or a care coordinator to
        follow up. This enables proactive care for high-risk individuals.
    ○​ [Alt 5A] The model identifies a patient who is overdue for a critical screening
        or lab test.
         ■​ AI-ENG triggers an automated reminder notification to be sent to the PAT.
    ○​ <ERR 3> The risk model requires data that is missing from the patient's record.
         ■​ AI-ENG flags the patient's record as "Incomplete for Risk Stratification"
             and may create a task for clinic staff to obtain the missing data at the next
             visit.



Part 2: Filtered Use Case Views


This section reorganizes the master catalogue from Part 1 into targeted lists based on
the strategic filters. These views are designed to help different teams—product,
engineering, marketing, and leadership—focus on the use cases most relevant to their
objectives.
2.1 Grouping by MVP Priority



This filter is crucial for defining the initial product launch and subsequent
development phases. It aligns with the phased business model of establishing a SaaS
foundation before scaling to payments and marketplace functionalities.1



MVP-Critical



These use cases are non-negotiable for the first release. They form the core product
that solves the most acute pains for the initial target market of private clinics,
establishing Wumi as an indispensable operational tool.
●​   UC-P-01: Sign Up New Patient via CNIC
●​   UC-P-02: Patient Login
●​   UC-P-03: View Personal Health Record (PHR)
●​   UC-P-04: Edit Personal Information
●​   UC-P-05: Book Doctor Appointment
●​   UC-P-08: View/Download Prescription
●​   UC-P-09: View Lab Orders & Results
●​   UC-P-11: Manage Data Sharing & Consent
●​   UC-P-12: View & Pay Medical Bills
●​   UC-D-01: Doctor Registration & Verification
●​   UC-D-02: Doctor Login
●​   UC-D-03: View Patient Clinical Dashboard
●​   UC-D-04: Create New Encounter Note
●​   UC-D-05: Order Diagnostic Tests
●​   UC-D-06: Review & Sign Off Lab/Imaging Results
●​   UC-D-07: Generate e-Prescription
●​   UC-D-09: Manage Clinic Schedule/Appointments
●​   UC-A-01: Manage Facility Profile and Services
●​   UC-A-02: Manage Staff Roster and Permissions
●​   UC-A-03: Manage Doctor Schedules
●​   UC-A-04: View Financial Dashboard
●​   UC-A-05: Manage Billing, Invoicing, and Tariffs
●​   UC-A-07: Generate Operational & Financial Reports
●​   UC-S-01: Onboard & Verify New Facilities
 ●​   UC-S-02: Manage Platform-wide Tariffs & Fees
 ●​   UC-S-03: Monitor System Health & Performance
 ●​   UC-S-04: Manage User Accounts & Escalations
 ●​   UC-S-05: Access Comprehensive Audit Logs



MVP-Optional



These use cases add significant value and can enhance early traction but are not
essential for the core value proposition of the initial launch. They can be fast-follows
in subsequent sprints.
 ●​   UC-P-06: Cancel/Reschedule Appointment
 ●​   UC-P-07: Conduct Telemedicine Consultation
 ●​   UC-P-10: Upload External Medical Documents
 ●​   UC-P-13: Submit Feedback on Service
 ●​   UC-P-17: View Insurance Policy and Coverage
 ●​   UC-D-08: Refer Patient to Specialist/Facility
 ●​   UC-D-10: Conduct Telemedicine Consultation
 ●​   UC-D-11: Secure Messaging with Patient
 ●​   UC-D-13: Create Follow-up Task
 ●​   UC-D-20: Generate Digitized Insurance Claim Form
 ●​   UC-A-06: Manage Insurance Claims & Reconciliations
 ●​   UC-3PV-01: (Lab) Receive Diagnostic Order
 ●​   UC-3PV-02: (Lab) Upload Test Result to PHR
 ●​   UC-3PV-07: (Insurance) Receive Digital Claim
 ●​   UC-3PV-08: (Insurance) Update Claim Status
 ●​   UC-AI-01: Check for Drug Interactions



Post-MVP



These use cases are designed for scale-up, expansion into new revenue streams
(marketplace, data analytics), and the introduction of advanced AI capabilities. They
are part of the long-term vision and should be tackled after product-market fit is
firmly established.
●​   UC-P-14: Manage Wumi Patient Wallet
●​   UC-P-15: Add and Manage Dependents
●​   UC-P-16: Order Medicines from ePharmacy
●​   UC-P-18: Initiate Insurance Claim
●​   UC-P-19: Participate in Sponsored Health Program
●​   UC-D-12: Create Chronic Disease Management Plan
●​   UC-D-19: View Personal Clinical Analytics
●​   UC-D-21: Dictate Clinical Notes via Voice
●​   UC-A-08: Manage Inventory
●​   UC-A-09: Procure Supplies from Marketplace
●​   UC-3PV-03: (Pharma) Manage ePharmacy Storefront
●​   UC-3PV-04: (Pharma) Fulfill Medicine Order
●​   UC-3PV-05: Access Anonymized Market Insights
●​   UC-3PV-06: Manage Sponsored Promotions
●​   UC-PHA-01: View Epidemiological Dashboard
●​   UC-PHA-02: Issue Public Health Alerts
●​   UC-PHA-03: Access Anonymized Data for Research
●​   UC-AI-02: Analyze Notes for Billing Codes
●​   UC-AI-03: Triage Imaging Studies
●​   UC-AI-04: Generate Predictive Inventory Alerts
●​   UC-AI-05: Risk-Stratify Patients



2.2 Grouping by Usage Frequency



This grouping helps the UI/UX design team prioritize their efforts, ensuring that the
most frequently used workflows are the most intuitive and efficient.



Daily Use


●​   UC-P-02: Patient Login
●​   UC-P-03: View Personal Health Record (PHR)
●​   UC-P-08: View/Download Prescription
●​   UC-D-02: Doctor Login
●​   UC-D-03: View Patient Clinical Dashboard
●​   UC-D-04: Create New Encounter Note
●​   UC-D-05: Order Diagnostic Tests
●​   UC-D-06: Review & Sign Off Lab/Imaging Results
●​   UC-D-07: Generate e-Prescription
●​   UC-D-09: Manage Clinic Schedule/Appointments
●​   UC-D-13: Create Follow-up Task
●​   UC-D-21: Dictate Clinical Notes via Voice
●​   UC-A-03: Manage Doctor Schedules
●​   UC-A-04: View Financial Dashboard
●​   UC-A-05: Manage Billing, Invoicing, and Tariffs
●​   UC-3PV-01: (Lab) Receive Diagnostic Order
●​   UC-3PV-02: (Lab) Upload Test Result to PHR
●​   UC-3PV-03: (Pharma) Manage ePharmacy Storefront
●​   UC-3PV-04: (Pharma) Fulfill Medicine Order
●​   UC-3PV-07: (Insurance) Receive Digital Claim
●​   UC-3PV-08: (Insurance) Update Claim Status
●​   UC-S-03: Monitor System Health & Performance
●​   UC-S-04: Manage User Accounts & Escalations
●​   UC-AI-01: Check for Drug Interactions
●​   UC-AI-02: Analyze Notes for Billing Codes
●​   UC-AI-03: Triage Imaging Studies
●​   UC-AI-04: Generate Predictive Inventory Alerts



Weekly Use


●​   UC-P-05: Book Doctor Appointment
●​   UC-P-07: Conduct Telemedicine Consultation
●​   UC-P-09: View Lab Orders & Results
●​   UC-P-12: View & Pay Medical Bills
●​   UC-P-14: Manage Wumi Patient Wallet
●​   UC-P-15: Add and Manage Dependents
●​   UC-P-16: Order Medicines from ePharmacy
●​   UC-P-17: View Insurance Policy and Coverage
●​   UC-P-19: Participate in Sponsored Health Program
●​   UC-D-08: Refer Patient to Specialist/Facility
●​   UC-D-10: Conduct Telemedicine Consultation
●​   UC-D-11: Secure Messaging with Patient
 ●​   UC-D-12: Create Chronic Disease Management Plan
 ●​   UC-D-19: View Personal Clinical Analytics
 ●​   UC-D-20: Generate Digitized Insurance Claim Form
 ●​   UC-A-02: Manage Staff Roster and Permissions
 ●​   UC-A-06: Manage Insurance Claims & Reconciliations
 ●​   UC-A-07: Generate Operational & Financial Reports
 ●​   UC-A-08: Manage Inventory
 ●​   UC-A-09: Procure Supplies from Marketplace
 ●​   UC-3PV-05: Access Anonymized Market Insights
 ●​   UC-3PV-06: Manage Sponsored Promotions
 ●​   UC-PHA-01: View Epidemiological Dashboard
 ●​   UC-S-01: Onboard & Verify New Facilities
 ●​   UC-S-05: Access Comprehensive Audit Logs
 ●​   UC-AI-05: Risk-Stratify Patients



Rare Use


 ●​   UC-P-01: Sign Up New Patient via CNIC
 ●​   UC-P-04: Edit Personal Information
 ●​   UC-P-06: Cancel/Reschedule Appointment
 ●​   UC-P-10: Upload External Medical Documents
 ●​   UC-P-11: Manage Data Sharing & Consent
 ●​   UC-P-13: Submit Feedback on Service
 ●​   UC-P-18: Initiate Insurance Claim
 ●​   UC-D-01: Doctor Registration & Verification
 ●​   UC-A-01: Manage Facility Profile and Services
 ●​   UC-PHA-02: Issue Public Health Alerts
 ●​   UC-PHA-03: Access Anonymized Data for Research
 ●​   UC-S-02: Manage Platform-wide Tariffs & Fees



2.3 Grouping by Target Persona



This view provides a clear feature set for each type of user, which is invaluable for
persona-based product development, marketing, and user training.



Doctor / Clinician


●​   UC-D-01: Doctor Registration & Verification
●​   UC-D-02: Doctor Login
●​   UC-D-03: View Patient Clinical Dashboard
●​   UC-D-04: Create New Encounter Note
●​   UC-D-05: Order Diagnostic Tests
●​   UC-D-06: Review & Sign Off Lab/Imaging Results
●​   UC-D-07: Generate e-Prescription
●​   UC-D-08: Refer Patient to Specialist/Facility
●​   UC-D-09: Manage Clinic Schedule/Appointments
●​   UC-D-10: Conduct Telemedicine Consultation
●​   UC-D-11: Secure Messaging with Patient
●​   UC-D-12: Create Chronic Disease Management Plan
●​   UC-D-13: Create Follow-up Task
●​   UC-D-19: View Personal Clinical Analytics
●​   UC-D-20: Generate Digitized Insurance Claim Form
●​   UC-D-21: Dictate Clinical Notes via Voice



Patient


●​   UC-P-01: Sign Up New Patient via CNIC
●​   UC-P-02: Patient Login
●​   UC-P-03: View Personal Health Record (PHR)
●​   UC-P-04: Edit Personal Information
●​   UC-P-05: Book Doctor Appointment
●​   UC-P-06: Cancel/Reschedule Appointment
●​   UC-P-07: Conduct Telemedicine Consultation
●​   UC-P-08: View/Download Prescription
●​   UC-P-09: View Lab Orders & Results
●​   UC-P-10: Upload External Medical Documents
●​   UC-P-11: Manage Data Sharing & Consent
●​   UC-P-12: View & Pay Medical Bills
●​   UC-P-13: Submit Feedback on Service
●​   UC-P-14: Manage Wumi Patient Wallet
●​   UC-P-15: Add and Manage Dependents
●​   UC-P-16: Order Medicines from ePharmacy
●​   UC-P-17: View Insurance Policy and Coverage
●​   UC-P-18: Initiate Insurance Claim
●​   UC-P-19: Participate in Sponsored Health Program



Hospital Admin / MIS Operator


●​   UC-A-01: Manage Facility Profile and Services
●​   UC-A-02: Manage Staff Roster and Permissions
●​   UC-A-03: Manage Doctor Schedules
●​   UC-A-04: View Financial Dashboard
●​   UC-A-05: Manage Billing, Invoicing, and Tariffs
●​   UC-A-06: Manage Insurance Claims & Reconciliations
●​   UC-A-07: Generate Operational & Financial Reports
●​   UC-A-08: Manage Inventory
●​   UC-A-09: Procure Supplies from Marketplace



2.4 Grouping by Workflow Stage



Mapping use cases to the patient journey helps identify potential friction points and
ensures a cohesive end-to-end experience.



Patient Onboarding


●​   UC-P-01: Sign Up New Patient via CNIC
●​   UC-P-02: Patient Login
●​   UC-P-04: Edit Personal Information
●​   UC-P-11: Manage Data Sharing & Consent
●​   UC-P-15: Add and Manage Dependents
●​   UC-D-01: Doctor Registration & Verification
●​   UC-D-02: Doctor Login
●​   UC-A-01: Manage Facility Profile and Services



Consultation & Diagnosis


●​   UC-P-05: Book Doctor Appointment
●​   UC-P-06: Cancel/Reschedule Appointment
●​   UC-P-07: Conduct Telemedicine Consultation
●​   UC-D-03: View Patient Clinical Dashboard
●​   UC-D-04: Create New Encounter Note
●​   UC-D-05: Order Diagnostic Tests
●​   UC-D-08: Refer Patient to Specialist/Facility
●​   UC-D-09: Manage Clinic Schedule/Appointments
●​   UC-D-10: Conduct Telemedicine Consultation
●​   UC-D-21: Dictate Clinical Notes via Voice
●​   UC-A-03: Manage Doctor Schedules
●​   UC-AI-03: Triage Imaging Studies



Treatment & Prescriptions


●​   UC-P-08: View/Download Prescription
●​   UC-P-09: View Lab Orders & Results
●​   UC-P-16: Order Medicines from ePharmacy
●​   UC-D-07: Generate e-Prescription
●​   UC-D-12: Create Chronic Disease Management Plan
●​   UC-3PV-01: (Lab) Receive Diagnostic Order
●​   UC-3PV-02: (Lab) Upload Test Result to PHR
●​   UC-3PV-04: (Pharma) Fulfill Medicine Order
●​   UC-AI-01: Check for Drug Interactions



Billing & Payments
 ●​   UC-P-12: View & Pay Medical Bills
 ●​   UC-P-14: Manage Wumi Patient Wallet
 ●​   UC-A-05: Manage Billing, Invoicing, and Tariffs
 ●​   UC-AI-02: Analyze Notes for Billing Codes



Part 3: Strategic Analysis & Recommendations


This final section synthesizes the exhaustive use case analysis into actionable
strategic counsel. It provides a clear, phased plan for product development, outlines
priorities for user experience design, and identifies high-impact opportunities that
can create a defensible, long-term competitive advantage for Wumi Health.



3.1 The Recommended MVP Bundle: Securing the Beachhead



The primary strategic objective of the Minimum Viable Product (MVP) is to secure a
"beachhead" in the target market of private clinics.1 To achieve this, the MVP must be
a sharp, powerful tool that solves the most pressing daily challenges for clinic owners
and clinicians—what the pitch deck identifies as the "Provider's Crisis".1 This crisis is
characterized by administrative inefficiency, disorganized records, and significant
revenue leakage. Therefore, the MVP should not be a diluted version of the full
platform vision but a focused solution that makes Wumi an indispensable operational
tool.

The recommended MVP bundle prioritizes the core SaaS EMR/Practice Management
functionality. This approach aligns with the phased business model, which uses a
sticky SaaS product to acquire and embed Wumi into a provider's core workflow
before activating the payments and marketplace layers.1 By delivering immediate,
tangible value—saving time and increasing revenue capture—Wumi can build the trust
and daily user engagement necessary to "earn the right" to manage a facility's
complete financial and commercial operations in later phases.

The core of the MVP must consist of the following interconnected use cases:
 ●​ For the Clinician: A seamless consultation workflow is paramount. This includes
    UC-D-03 (View Patient Clinical Dashboard), UC-D-04 (Create New Encounter
    Note), UC-D-07 (Generate e-Prescription), and UC-D-05 (Order Diagnostic
    Tests). This bundle directly addresses the clinical documentation burden.
 ●​ For the Administrator: Efficient practice management is key. This requires
    UC-A-03 (Manage Doctor Schedules), UC-A-05 (Manage Billing, Invoicing, and
    Tariffs), and UC-A-04 (View Financial Dashboard). This bundle tackles revenue
    leakage and provides financial transparency.
 ●​ For the Patient: The patient experience must be simple and empowering. The
    MVP needs UC-P-01 (Sign Up New Patient via CNIC) for easy onboarding,
    UC-P-05 (Book Doctor Appointment) to drive traffic to clinics, UC-P-03 (View
    Personal Health Record) to see their data, and UC-P-12 (View & Pay Medical Bills)
    to close the financial loop.

This specific combination of MVP-Critical use cases establishes Wumi as the central
nervous system for a clinic's daily operations. It solves the immediate pain points that
will drive adoption and justify the SaaS subscription fee, creating the foundation upon
which all future growth will be built.



3.2 Core User Journeys: A Blueprint for UI/UX Excellence



To deliver on the value proposition of saving clinicians "10+ hours per week" 1, the user
interface and experience (UI/UX) for the most frequent workflows must be
exceptionally fluid and intuitive. Prioritizing the optimization of these core journeys will
have an outsized impact on user satisfaction and retention. The analysis of use case
frequency reveals the most critical path for daily use.

The Daily Consultation Loop: This is the most frequently executed workflow in the
entire ecosystem, involving the Doctor, Patient, and Admin personas in a continuous
cycle.
 1.​ Appointment Booking (PAT): The journey begins with UC-P-05: Book Doctor
     Appointment. The patient finds a doctor and books a slot, which populates the
     doctor's schedule.
 2.​ Schedule Review (DOC): The doctor starts their day with UC-D-02: Doctor
     Login and UC-D-09: Manage Clinic Schedule/Appointments to see their list of
     patients.
 3.​ Patient Encounter (DOC): For each patient, the doctor executes a sequence of
     core clinical tasks:
     ○​ UC-D-03: View Patient Clinical Dashboard to get a quick overview of the
          patient's history.
     ○​ UC-D-04: Create New Encounter Note to document the consultation.
     ○​ UC-D-07: Generate e-Prescription and UC-D-05: Order Diagnostic Tests as
          part of the treatment plan.
 4.​ Billing (HADM): Immediately following the encounter, the HADM uses UC-A-05:
     Manage Billing, Invoicing, and Tariffs to finalize the bill generated from the
     doctor's notes.
 5.​ Payment (PAT): The patient receives the bill and uses UC-P-12: View & Pay
     Medical Bills to complete the transaction.
 6.​ Follow-up (DOC/PAT): The loop continues with UC-D-06: Review & Sign Off
     Lab/Imaging Results when tests are completed, and the patient views these
     updates in their UC-P-03: View Personal Health Record.

Defining and optimizing this critical path should be the highest priority for the UI/UX
team. Every click, every screen load, and every transition within this loop must be
scrutinized to eliminate friction. Success here will be the most tangible proof of
Wumi's efficiency promise.



3.3 The Strategic Roadmap: Building the Moat



The comprehensive use case catalogue provides a clear blueprint for a phased
platform evolution that aligns with the business model and builds a series of
compounding, defensible "moats".1

Phase 1 (Seed Stage / MVP): Dominate the Clinical Workflow (SaaS Moat)
 ●​ Focus: Execute flawlessly on the MVP-Critical use case bundle. The goal is to
    become the indispensable operational tool for the first 100+ facilities.1
 ●​ Moat: The initial moat is high switching costs created by embedding Wumi into
    the core clinical and administrative workflows. Once a clinic runs its operations on
    Wumi, the friction of moving to another system becomes immense.
 ●​ Key Milestone: Achieve >$300,000 in SaaS ARR.1

Phase 2 (Series A / Post-MVP): Activate the Financial Operating Layer (Fintech
Moat)
 ●​ Focus: Secure the Electronic Money Institution (EMI) license from the State Bank
    of Pakistan.1 This is the single most critical milestone for this phase. Once
    licensed, roll out the fintech-focused use cases.
 ●​ Key Use Cases: UC-P-14 (Manage Wumi Patient Wallet), UC-A-06 (Manage
    Insurance Claims & Reconciliations), and expanding UC-P-12 to handle
    wallet-based payments and SSP claims processing.
 ●​ Moat: By becoming the primary rail for all payments and claims, Wumi builds a
    powerful financial integration moat. The platform is no longer just software but
    the financial lifeblood of the facility, making it nearly impossible to replace.
 ●​ Key Milestone: Process a significant volume of patient payments and SSP claims,
    activating the transaction fee revenue streams.1

Phase 3 (Series B & Beyond): Expand to Marketplace & Data (Network Effects
Moat)
 ●​ Focus: With a critical mass of providers and patients on the platform and control
    over the financial rails, launch the marketplace and data analytics products.
 ●​ Key Use Cases: UC-A-09 (Procure Supplies from Marketplace), UC-3PV-03
    (Manage ePharmacy Storefront), UC-3PV-05 (Access Anonymized Market
    Insights), and advanced AI features like UC-AI-04 (Predictive Inventory Alerts).
 ●​ Moat: This phase unlocks powerful, three-sided network effects. More providers
    attract more patients and vendors; more vendors provide better choice and
    pricing for providers; and the aggregated data from all transactions becomes a
    unique, proprietary asset that is immensely valuable and impossible for
    competitors to replicate.1



3.4 Unlocking Asymmetric Value: Non-Obvious & Differentiating Opportunities



Beyond the explicit features in the pitch deck, the platform's architecture enables
several high-impact, differentiating opportunities that can create asymmetric value
and solidify Wumi's position as a foundational national enterprise.

1. A "UHI-for-Pakistan" API Strategy:
India's Ayushman Bharat Digital Mission (ABDM) has demonstrated the power of an open,
network-centric approach with its Unified Health Interface (UHI).13 Instead of operating as a
closed ecosystem, Wumi has the opportunity to become the de facto infrastructure layer for
health-tech innovation in Pakistan. By offering a secure, well-documented set of APIs, Wumi
could allow other startups (e.g., specialized diagnostics, mental health platforms, niche
telemedicine providers) to build on top of its foundational identity, consent, and data layers.
This would accelerate the growth of the entire digital health ecosystem with Wumi at its
center, creating an unparalleled strategic moat.
 ●​ Required Use Case: UC-S-06: Manage Developer API Access and Sandbox
    Environment.

2. Sponsored Patient Adherence Programs:
Pharmaceutical companies' interest extends beyond drug sales to patient adherence, which
directly impacts outcomes and long-term revenue. Wumi is uniquely positioned to offer a
high-margin service where a pharma company can sponsor adherence programs for its
medications. This could involve targeted patient education content, automated refill reminders
via UC-P-08, and even small financial incentives or discounts delivered through the UC-P-14
(Wumi Patient Wallet) for timely refills. This creates a new revenue stream that is more
collaborative and value-additive than simple advertising.
 ●​ Required Use Cases: UC-3PV-09: Create Sponsored Patient Adherence
    Campaign, UC-P-19: Participate in Sponsored Health Program.

3. Embedded Supply Chain Financing:
The marketplace (UC-A-09) is not just a procurement tool; it's a source of rich transactional
data. For small to medium-sized pharmacies and clinics, cash flow for inventory is a major
challenge. By analyzing a vendor's sales history and payment velocity on the platform, Wumi
can accurately underwrite risk and offer embedded fintech products like short-term working
capital loans or supply chain financing. This deepens the financial relationship, creates a
high-margin revenue stream, and dramatically increases the stickiness of the marketplace.
 ●​ Required Use Case: UC-3PV-10: Apply for and Manage Working Capital Loan.

4. The "Sponsored Dashboard" for NGOs and Donors:
As highlighted in the pitch deck's strategic recommendations 1, this is a powerful strategy for
generating non-dilutive revenue and driving user acquisition at near-zero cost. International
donors and local foundations constantly struggle with transparency and measuring the
impact of their health-related funding. Wumi can offer a specialized "Sponsored Dashboard"
product. A donor could fund the deployment of Wumi into a specific region or for a specific
disease program (e.g., maternal health) and receive a dedicated, real-time dashboard
tracking fund utilization, patient encounters, and key health outcomes. This offers donors
unprecedented accountability and provides Wumi with a channel for rapid, subsidized
expansion.
 ●​ Required Use Case: UC-PHA-05: View Sponsored Program Dashboard with
    Impact Metrics.

Works cited

  1.​ Wumi Health_ Investor Pitch Deck (Marketplace Integrated).docx
2.​ Frequently Asked Questions - NHA | Official website Ayushman Bharat Digital
     Mission, accessed August 4, 2025, https://abdm.gov.in/faq
3.​ The NHS at a Crossroads: The App That Can Transform Britain's Health - Tony Blair
     Institute, accessed August 4, 2025,
     https://institute.global/insights/public-services/the-nhs-at-a-crossroads-the-app
     -that-can-transform-britains-health
4.​ Ayushman Bharat Digital Mission (ABDM): A Deep Dive | HealthPay Blog, accessed
     August 4, 2025,
     https://letshealthpay.com/blog/ayushman-bharat-digital-mission-abdm-a-deep-
     dive
5.​ Epic EHR Software - Pricing, Features, Demo & Comparison, accessed August 4,
     2025, https://www.ehrinpractice.com/epic-ehr-software-profile-119.html
6.​ Enhance Clinical Workflows With The Top EMR Software - FindEMR, accessed
     August 4, 2025,
     https://www.findemr.com/resources/enhance-clinical-workflows-with-the-top-e
     mr-software/
7.​ Cerner EHR: Electronic Health Record Solutions in 2024 - Clarity Ventures,
     accessed August 4, 2025,
     https://www.clarity-ventures.com/ecommerce-integrations/emr-ehr/cerner-ehr-e
     lectronic-health-record-solutions
8.​ Future of Telemedicine: Top 20 Trends Shaping Healthcare in 2025 - Sermo,
     accessed August 4, 2025,
     https://www.sermo.com/resources/future-of-telemedicine/
9.​ E-Prescription Feature Improving Workflow Efficiency - ModuleMD, accessed
     August 4, 2025,
     https://modulemd.com/2024/09/18/e-prescription-feature-improving-workflow-e
     fficiency/
10.​Must-Have Telemedicine App Features in 2025 - Citrusbug Technolabs, accessed
     August 4, 2025, https://citrusbug.com/blog/telemedicine-app-features/
11.​ About our digital services - NHS England Digital, accessed August 4, 2025,
     https://digital.nhs.uk/services/about-our-digital-services
12.​Revolutionizing Medical Imaging: The Transformative Role of Artificial Intelligence
     in Diagnostics and Treatment - PMC - PubMed Central, accessed August 4, 2025,
     https://pmc.ncbi.nlm.nih.gov/articles/PMC12191749/
13.​Product Overview - NHA | Official website Ayushman Bharat Digital Mission,
     accessed August 4, 2025, https://abdm.gov.in/uhi/product-overview
