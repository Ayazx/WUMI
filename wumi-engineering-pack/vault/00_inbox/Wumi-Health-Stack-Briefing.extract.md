ENGINEERING BRIEFING · INTERNAL



Wumi Health: what we're
building, and how it's actually built
A multi-sided digital health platform for Pakistan — patients, doctors, nurses, labs, pharmacies and admins
on one consent-governed record, anchored to the patient's CNIC. This is a walk through the stack, the
architecture, and an honest read on where the build stands.


Wumi Health (Private) Limited         Milestone v1.0      Phases closed 6 of 13       As of 16 Jul 2026




01    The idea in one sentence

     Every clinical interaction — a visit, a test result, a prescription — is captured once in a
     structured, consent-governed record that belongs to the patient and is reusable by every
     authorized provider, anywhere.
     PROJECT.md — the core value statement


Pakistani healthcare data is fragmented: your record lives in whichever clinic created it, on paper or in a silo. Wumi
Health puts one lifelong record under the patient's control, retrievable by any authorized clinician via a QR health card
or CNIC lookup.

The commercial framing matters for how the code is organized: this is treated as a single complete build with no
"v2." The data model, authorization system, consent engine and audit trail were designed for the whole platform up
front, then delivered in complete, shippable phases. Nothing is stubbed with the intent to fix it later.


02    The architectural thesis
Why the system is shaped the way it is — this is the part worth explaining before any technology names
come up.

The bet is that the record is the product. Everything an actor sees is a projection over one shared clinical core, never
a parallel schema. So the build went foundation-first: security substrate before features.

     Phases 0–2 built the substrate — authorization, consent, immutable audit and the FHIR-aligned record core.

     Phases 3–6 build the actor-facing verticals on top — patient, clinician, labs, pharmacy — each one reading and
     writing that same core.

     Phases 7–12 extend it — scheduling, facility admin, hardening, notifications, messaging, and AI.

The single most load-bearing design rule in the codebase is the separation between what the UI shows and what the
database allows:


     The claim gates pixels; the helper gates data.
     migrations/20260618000009_create_custom_hook.sql:7
A user's role is baked into their login token, but only to decide which navigation shell to render. Every actual
permission is resolved live against the database at the moment of access. This is deliberate: the prior build let users
escalate their own privileges by editing client-writable metadata. Here, if the UI is wrong or tampered with, the
database still says no.


03   The stack
One codebase, one managed backend. Chosen for team experience, free-tier economics, and Android-
first reach in a low-connectivity market.


Client — Flutter

 LAYER              CHOICE                                          VERSION                      WHY THIS ONE

 UI framework       Flutter / Dart                                  SDK ^3.11                    One codebase → Android (primary), iOS,
                                                                                                 responsive web

 State              Riverpod                                        3.3.1                        Code-generated providers only; compile-
                                                                                                 time safety, no legacy patterns

 Routing            GoRouter                                        17.3.0                       Declarative routes + the role/auth redirect
                                                                                                 gate + deep links

 Models             Freezed + json_serializable                     3.2.5 / 6.14                 Immutable models, generated equality &
                                                                                                 serialization

 Backend client     supabase_flutter                                2.14.1                       Auth, Postgres, Storage, Realtime in one
                                                                                                 SDK

 Secure storage     flutter_secure_storage                          10.3.1                       Session & keys in Android Keystore / iOS
                                                                                                 Keychain — purged on logout

 Offline queue      Drift (SQLite) + connectivity_plus              2.31 / 7.1                   Local outbox; replays idempotently when
                                                                                                 the connection returns

 Clinical capture   mobile_scanner · image_picker · file_picker ·   7.2 / 1.2 / 11.0 / 2.4       QR scan-in, report upload, compress-
                    flutter_image_compress                                                       before-send (bandwidth)

 Clinical render    fl_chart · pdf + printing · open_filex          1.2 / 3.12 / 4.7             Trend graphs, e-prescription & report
                                                                                                 export, native file viewing

 Biometrics         local_auth                                      2.3.0                        Fingerprint/Face unlock + step-up re-auth,
                                                                                                 OS-enforced

 i18n               intl + gen_l10n                                 0.20.2                       All strings externalized; Urdu/RTL is a
                                                                                                 translation pass, not a refactor




Backend — Supabase (managed PostgreSQL)

 CAPABILITY           HOW IT'S USED

 PostgreSQL           The whole security model lives here — row-level security, SECURITY DEFINER functions, triggers, constraints

 Auth (GoTrue)        Email/password + TOTP multi-factor, with a custom hook injecting role claims into the token

 Storage              Private buckets for reports/images, reached only via short-lived signed URLs

 Realtime             Live lab inbox — the lab's read policy is the realtime boundary
 CAPABILITY          HOW IT'S USED

 Vault               Holds the PHI encryption keys and hash peppers; no key literal is ever committed to source

 Edge Functions      Reserved for the AI layer (Phase 12) so API keys stay server-side




Environments

Three, strictly separated. Local Supabase in Docker is the development and test target; wumi-health-dev in the cloud
is where every phase must re-prove itself before it can close; production is never migrated or tested against. Secrets
are injected at build time via --dart-define — the config class deliberately has no default values, so a missing secret
fails loudly instead of silently shipping a hardcoded key (a real defect from the previous attempt).


04   How the code is organized
Verified by reading the tree, not the docs.


 321                   99                       86                       40                    110                24
 Dart source files     SQL migrations           Server API functions     Tables with RLS on    Access policies    Feature modules



Every feature module follows the same four-layer shape, applied consistently across the tree:

     data/ — thin repositories that call the server. No business logic, no state framework.

     domain/ — immutable models and typed errors.

     providers/ — generated state notifiers; the only place logic lives.

     presentation/ — screens and widgets.

The state layer is unusually disciplined: 47 files use code-generated providers and zero use hand-written or legacy
ones. That consistency is worth calling out — it's the kind of thing that decays in most codebases.


Seven role shells, one router

Patient, doctor, nurse, lab, pharmacist, admin and super-admin each get their own tabbed navigation shell. One
redirect function governs all of them, in a deliberate order: auth loading → signed out → account pending approval →
multi-factor challenge → wrong-role-for-this-URL. Multi-factor is checked before role routing, because it outranks it.
Eight staff roles must pass it; patients are deliberately exempt.


The testing backdoor

A debug-only menu jumps to any screen and logs in as any seeded role — reached by long-pressing the logo on the
login screen. It's gated behind Flutter's compile-time debug flag at a single chokepoint, so the release build strips it
entirely, and CI verifies its absence in the compiled binary rather than trusting that it worked.


05   The security model
Four mechanisms, all enforced in the database. This is the most differentiated part of the build.
1 · Authorization: roles plus per-user overrides
The product mandate is that two users with the same role may have different access — one admin can manage billing,
another cannot. That's modelled as role defaults plus per-user grants and denials, each optionally scoped to a facility.
The resolution rule is one line, and denial always wins:


   THE RESOLVER

    effective = (role permissions ∪ granted overrides) ∖ denied overrides


   A denial is the per-user suspend switch, so it can never be out-voted by a role default. Absent permission
   returns false, never null.


These helper functions live in a private authz schema that is not exposed to the API at all — the app can only reach
it through vetted wrapper functions. They're also all written in PL/pgSQL rather than plain SQL for a specific reason:
Postgres inlines plain-SQL functions, which would strip their elevated privileges and re-trigger row-level security,
causing infinite recursion. That trap sank the previous build.


2 · Row-level security on every table

40 tables, 110 policies. The house pattern is strict — separate policies per operation (never one blanket rule), scoped
to authenticated users only, with every user-identity lookup wrapped so Postgres evaluates it once per query instead of
once per row. That last detail is the difference between milliseconds and minutes at scale, and I confirmed the
discipline holds: unwrapped calls appear only inside comments, never in live policy code.


3 · Immutable audit trail
A database trigger on 26 tables writes every create, update, delete and cross-patient read into one append-only log
— capturing who, what, when, and the full old→new values. The actor is read server-side from the session, never
accepted from the client. Three separate locks make it append-only, including a trigger that blocks bulk-wipes (a row-
level trigger doesn't fire on TRUNCATE — that gap was caught in review and closed).

The code is refreshingly honest about the limit of this. A comment in the migration walks back an earlier
overstatement: a database owner or superuser can always disable a trigger, and no mechanism inside Postgres can
stop its own owner. Append-only holds against every application role — that's the defended surface. Cryptographic
tamper-evidence is scoped to Phase 9 and explicitly not built yet.


4 · Encryption of sensitive fields
13 free-text clinical columns — narratives, notes, the CNIC — are encrypted at rest, with keys generated at deploy time
into Supabase Vault and never committed. The CNIC also gets a separate one-way fingerprint so it can be uniquely
indexed and searched without ever being readable. Notably, the CNIC and claim-code fingerprints use independent
keys, so compromising one domain gives you nothing in the other.


   SEE CORRECTION 1

   The cipher strength here is weaker than our own docs claim. Details in section 8.
The write boundary — a direction of travel, not a finished state
The intended end state is that clinical writes go only through audited server functions, never direct table access. Today
that's true for 3 tables of 40. Twelve clinical tables still carry full direct create/update/delete grants. Each hardening
has been applied reactively, when an audit found a specific hole — the most recent one landed this week. This is a real
and known gap, tracked, and worth being straight about rather than presenting the intent as the state.


06    How we work
Arguably the most transferable part of the project. The process is engineered as deliberately as the
code.

Each phase is planned, reviewed, executed and then gated before it can be called done. Four gates, all non-
negotiable:

     Two-stage verification. Everything must pass on the Android emulator against a local database, then be deployed
     to the cloud dev project and re-proven there. This has already earned its keep — a test that passed locally for
     weeks failed in the cloud at 23:06 UTC, exposing a genuine timezone bug that only surfaced at a day boundary.

     On-device interactive testing. A green test suite explicitly does not count as verified. Every tappable element on
     every changed screen must be exercised by hand, in both light and dark mode. This rule exists because a "verified"
     patient records area collapsed the moment the founder actually tapped it.

     Cross-AI plan review. Plans are reviewed by independent AI models before execution. The Phase 6 review found 2
     critical and 8 high-severity issues in 13 plans that our internal checker had already passed — and both criticals
     were found only by the one reviewer with real repository access. The lesson recorded: source access matters more
     than reviewer count.

     A mistake ledger. Every error, wrong turn and false "done" is written down with its real cause, and must be
     recorded in the same turn it's caught — before the fix is claimed complete.


     WHY THIS IS WORTH PRESENTING

     The ledger is not a formality. It's why the codebase carries defensive comments naming the exact prior bug
     each guard prevents, and why security holes get found by our own process rather than by users. It converts an
     individual mistake into a permanent property of the system.



Design
Three user-selectable themes ship from day one — Sky Clinical (the default sky-teal you're looking at),
Teal·Navy·Gold, and Cyan·Peach — each in light and dark, all meeting WCAG AA contrast. Clinical status colours are
deliberately identical across all three themes, so a critical value is never gold. No screen is coded until 2–3 options
have been generated, contrast-checked in both modes, and approved.


07    Where it stands
Six of thirteen phases closed. Each "closed" means: green build, zero analyzer errors, full test suite
passing locally and in the cloud, and hand-tested on a real device in both themes.
00     Foundations, Secrets & Scaffolding                                                                 8 Jun

       Flutter skeleton, design tokens, CI gates, offline outbox, testing backdoor


01     Identity & Authorization Core                                                                     29 Jun

       Auth, 9 roles, per-user overrides on RLS, MFA, biometrics — "two same-role users differ" proven


02     FHIR Record Core + Identity + Consent + Audit                                                      4 Jul

       CNIC-anchored identity, QR health card, the clinical core, consent-in-RLS, immutable audit


03     Patient Longitudinal Experience                                                                    6 Jul

       Timeline, trends, profile, report viewing, access history, the PIN-gated Vault


04     Clinician Clinical Loop                                                                           10 Jul

       Patient lookup by CNIC/QR, encounter documentation, test orders, e-prescribing, file upload


05     Labs Vertical                                                                                     13 Jul

       Realtime order inbox, structured results, report upload, publish-to-record + notify


06     Pharmacy Vertical         In flight · 1 of 13 plans                                                 now

       Prescription inbox, drug-interaction safety checks, dispense into the record


07     Scheduling & Atomic Booking                                                                            —

       Appointments that structurally cannot be double-booked


08     Facility Admin & Operations                                                                            —

       Staff, rooms, services, care teams, permission-gated billing


09     Hardening, Lifecycle & Break-Glass                                                                     —

       Lock/archive, audit tamper-evidence, emergency access policy


10     Unified Notification Center                                                                            —

       One hub across all events; SMS/email once a gateway exists


11     Clinical Messaging                                                                                     —

       Pharmacist ↔ prescriber clarification threads on a prescription


12     Analytics & AI                                                                                         —

       Facility dashboards + AI visit/report summaries via Edge Functions



Test coverage as it stands
 748                                    208                               38                        4
 Database security assertions passing   Widget tests (at Phase 5 close)   Live pgTAP suites         Pharmacy suites still stubbed



The database test suite is the centre of gravity, and its governing philosophy is "test the bypass, not the
mechanism." Every permitted action is paired with a proof that every other door is locked. The tests are constructed
so denials can't pass for the wrong reason — the test pharmacist is fully privileged and still gets refused.

The four pharmacy suites are deliberate placeholders written before the feature, so the suite stays green while
enumerating what it will assert. Their own header states the rule plainly: "A green skip here is not coverage; it is a
promise."


08    Before you present this
Five things where our own documentation is ahead of, or out of step with, the code. I verified each
against source. Fix the slide, not the claim.



        Correct this        1 · Encryption strength at rest

      DOCS SAY Sensitive columns are encrypted with AES-GCM-256 at the application layer.



      CODE DOES The 13 live encrypted columns use pgcrypto's pgp_sym_encrypt                  called with no options —
      which per PostgreSQL's documentation defaults to AES-128. The AES-GCM-256 cipher does exist in the
      Flutter app, is unit-tested, and is wired to nothing: its only production use is deleting its own key at
      logout.

     Both halves matter. Saying "AES-256 at rest" is wrong, and saying "encrypted at the application layer"
     describes a component that isn't connected. The accurate line is: "free-text PHI is encrypted at rest in the
     database with Vault-managed keys." Raising the cipher to AES-256 is a one-line options string — worth
     doing, and worth a decision on whether it belongs in the current phase.




        Correct this        2 · "Writes are RPC-only"

      IMPLIED Clinical writes go exclusively through audited server functions.



      ACTUALLY True for 3 tables of 40. Twelve clinical tables still grant direct create/update/delete to any

      signed-in user.

     Present it as the direction of travel — which is honest and still impressive, since each hardening traces to
     an audit that found a specific hole.
         Know this   3 · One critical from the Phase 6 review is still open

      Two criticals were found. The first — a pharmacist could fabricate a dispense record by writing directly to
      the table, bypassing every safety control — is fixed (migration 109, landed this week, closed before the
      feature it protects was even built).

      The second is not fixed: drug names are meant to be masked until a pharmacy claims a prescription, but
      row-level security is row-level, not column-level — so a direct read still returns the drug name pre-claim.
      The fix (a separate projection table) is designed and scheduled inside Phase 6, but doesn't exist in any
      migration yet. Don't describe pre-claim masking as working.



         Know this   4 · The Teal·Navy·Gold theme has no navy

      The theme is described as "navy chrome + teal + gold," but the two navy tokens are declared and
      referenced nowhere — its app bar currently renders teal. A small wiring gap, but don't demo it as the
      navy theme.



         Housekeeping    5 · Two docs contradict the code

      The repository README.md is still Flutter's default "A new Flutter project" stub — the first thing any
      technical partner or investor opens. And the roadmap's summary table lags its own detail sections (it
      shows Phases 1 and 3 as unfinished when both closed weeks ago). The real state lives in STATE.md and
      the phase checklists.



09     What's left

Immediately — finishing Pharmacy
12 of 13 plans remain. The next step is the design gate for the pharmacy screens. The genuinely novel engineering
here is the drug-interaction checker: unlike labs, it has no equivalent already built, and it has to fail closed — if the
safety check can't run, dispensing is blocked rather than allowed.

That work hit a real research setback this week that's worth understanding, because it says something good about the
process. The plan was to build the interaction database from a published academic source. A deep research pass —
authorized after the source was already treated as settled — found the primary paper is copyrighted and not open-
access, that a second cited source contains zero drug pairs, and that the clinical severity tiers we'd planned were our
invention rather than inherited expert judgment as claimed. The decision built on that assumption was retracted and
rewritten. Better found now than in front of a regulator.


Then — six phases of platform
Scheduling, facility admin and billing, compliance hardening, the notification hub, clinical messaging, and analytics +
AI.
Blocked on things only you can obtain

Five capabilities are built up to their integration point and then deliberately stop, because the rule is to never fake an
external dependency. Each needs a real credential:

 CAPABILITY                                    NEEDS                                                  PHASE

 CNIC identity verification                    NADRA "Nishan Pakistan" API approval                   2 — seam built


 SMS one-time passcodes                        An SMS gateway account                                 1 — seam built


 Payments & patient wallet                     RAAST / JazzCash / Easypaisa + compliance              8


 Government insurance claims                   State Life / SSP API access                            8


 AI summaries & recommendations                An LLM/vision API key                                  12



The identity-verification seam is a good example of the discipline: its only implementation returns "unverified" every
time, and the result type deliberately distinguishes "never checked" from "checked and rejected" — a refusal to ever
fabricate a verified identity.


Known and tracked
82 items are on the deferred register — each with a target phase, each auto-surfaced when that phase begins, none
silently dropped. Roughly half are already resolved.




How this was verified. Counts of files, migrations, API functions, policies, audit
triggers, encrypted columns and tests were measured directly against the
repository. The encryption finding was confirmed against PostgreSQL's own
pgcrypto documentation. The architectural descriptions come from reading the
source. I did not run the build or the test suites in this pass — the coverage
figures are the last recorded green state from the Phase 5 close, and the 748
database assertions independently cross-check against a separate note in the
mistake ledger.
