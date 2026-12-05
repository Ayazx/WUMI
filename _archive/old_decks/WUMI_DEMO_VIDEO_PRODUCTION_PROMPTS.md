# Wumi Health — Product Demo Video Production Prompts (Agent + ElevenLabs)

---

## PART 1: ElevenLabs Voiceover Prompt & Timestamped Script (`00:00 – 01:10`)

### ElevenLabs Voice & Delivery Settings
- **Voice Profile:** Warm, confident, modern founder/product narrator (male or female, clear neutral international English — think Apple / Linear / Stripe product demo).
- **Model:** `Eleven Multilingual v2` or `Eleven Turbo v2.5`
- **Stability:** `0.45` (natural cadence with crisp emphasis, not robotic)
- **Similarity Boost:** `0.78`
- **Style / Exaggeration:** `0.25` (subtle energy, authoritative, zero cheesy hype)
- **Speed:** `1.0x` (steady, unhurried, ~135–145 words per minute)
- **Pronunciation Guide:**
  - `Wumi` → **"Woo-mee"**
  - `CNIC` → **"C-N-I-C"** (spell out letters clearly)
  - `HbA1c` → **"H-b-A-1-c"**
  - `QR` → **"Q-R"**
  - `EHR` → **"E-H-R"**

### Exact Timestamped Voiceover Script (Copy into ElevenLabs)
*(Total runtime: `70 seconds` / `4,200 frames @ 60fps`. Use `<break time="0.4s" />` or natural line breaks between beats so every line lands cleanly on its visual cut.)*

```text
[00:00.0 – 00:04.5] (HOOK — Urgent, crisp, direct)
Every time a patient walks into a new clinic, their medical history disappears.

[00:04.8 – 00:09.5] (THE PROBLEM — Grounded, relatable)
Paper prescriptions get lost. Lab slips sit in drawers. Doctors are forced to guess.

[00:10.0 – 00:15.5] (THE REVEAL — Confident, uplifting)
This is Wumi Health — a unified clinic operating system and a portable, patient-held medical record.

[00:16.0 – 00:25.0] (LIVE DEMO: PATIENT MOBILE APP — Clear, step-by-step)
It starts in the patient's pocket. With a C-N-I-C anchored identity and a scannable Q-R health card, patients carry their complete timeline — visits, vitals, labs, and medications — everywhere they go.

[00:25.5 – 00:34.0] (LIVE DEMO: RECEPTION & DOCTOR WORKSTATION — Energetic, crisp)
At the clinic, one scan checks the patient in. Inside the doctor's workstation, allergies surface immediately, vitals trend live, and S-O-A-P notes and coded diagnoses take seconds, not minutes.

[00:34.5 – 00:44.0] (LIVE DEMO: LAB & PHARMACY SAFETY — Serious, authoritative)
Orders route straight to the lab and pharmacy. Critical lab values trigger instant alerts. And before a single medication is dispensed, Wumi runs an automatic drug-interaction check — stopping unsafe prescriptions cold.

[00:44.5 – 00:53.5] (LIVE DEMO: CONSENT & TRANSPARENCY — Warm, empowering)
Back on the patient's phone, results arrive in real time. Better yet, the patient controls who sees their record — and can audit every single clinic, lab, or pharmacy that ever opened it.

[00:54.0 – 01:02.5] (LIVE DEMO: CLINIC COMMAND CENTER & RAILS — Confident, executive)
For clinic owners, Wumi brings appointments, turnaround times, billing, and daily settlement tracking into one live command center.

[01:03.0 – 01:10.0] (CLOSE — Memorable, clean)
No lost records. No blind prescriptions. Wumi Health — built for clinics, owned by patients.
```

---

## PART 2: Detailed Production Prompt for the AI Agent (Rebuild `wumi-intro-video/`)

Copy and run this prompt after you generate the ElevenLabs voiceover (or tell me to proceed and drop the MP3 path in):

```text
Rebuild `/Users/mac/Founder-OS/WUMI/wumi-intro-video/` from scratch into a high-motion, 60fps (`1920x1080`) **Product Demo Video** (`70 seconds` / `4,200 frames`) that showcases Wumi Health as a real, working clinical product across **both the Flutter Mobile App and the Web Clinic Workstation**, synced to the voiceover audio.

### Non-Negotiable Rules & Fixes
1. **Strong 0–4.5s Hook:** Open immediately with high-contrast kinetic motion — a crisp clinical prescription/folder shattering or dissolving into scattered fragments as the hook line hits ("Every time a patient walks into a new clinic, their medical history disappears."), followed by a fast, tactile snap into Wumi.
2. **NO Technical Infrastructure Numbers:** Remove all mentions of "40 RLS tables", "26 audit tables", "1,835 pgTAP assertions", or database internals. Focus 100% on **live product workflows, clinical safety, patient consent, and clinic operations**.
3. **100% REAL Flutter Mobile App Captures (Zero Fake Mockups):**
   - Do NOT hand-code fake mobile HTML screens.
   - Capture real screenshots/recordings directly from the actual Flutter app in `/Users/mac/Founder-OS/WUMI/wumi-health/` (via iOS Simulator / Flutter Web / widget screenshot harness against the seeded demo dataset):
     - Patient QR Health Card (`WMH-...` + CNIC)
     - Patient Longitudinal Timeline
     - Patient Record (Allergies, Conditions, Medications)
     - Consent Request / Allow-Deny & Access History screen
4. **100% REAL Web Clinic Workstation Captures + Interactive Motion:**
   - Capture fresh, ultra-sharp high-DPI (`2x`) screenshots and/or Playwright step-by-step action frames from `hospital-web` (`http://localhost:3100` with rich 14-day demo data) across:
     - Reception / Queue check-in
     - Doctor 2-column EHR (`/patients/[id]`) with Vitals Trend Strip, SOAP Quick-Fill, ICD-10 diagnosis, and Longitudinal Timeline
     - Lab Workbench (`/lab/[orderId]`) with Critical Alert banner & TAT
     - Pharmacy Workbench (`/pharmacy`) with Contraindicated Drug-Interaction Hard-Stop
     - Executive Dashboard (`/dashboard`) & Wumi Rails (`/rails`)
5. **High-Motion Studio Choreography (No Static Screenshots):**
   - Every screen must have continuous, purposeful motion:
     - **3D/2.5D camera perspective** (`perspective(1400px)`, subtle `rotateY`/`rotateX` tilt, smooth zoom-ins to focal UI regions like the Allergy Pill, Vitals Strip, Hard-Stop Banner, and Consent Toggle).
     - **Animated cursor + click ripples + highlight callouts** (`⌘K` spotlight, button hover/click pulse, SVG leader lines drawing dynamically onto real UI elements).
     - **Whip-pan / mask-wipe / scale-through transitions** between Mobile ↔ Web ↔ Lab ↔ Pharmacy ↔ Mobile, matching the exact `outExpo` (`cubic-bezier(0.22, 1, 0.36, 1)`) motion curve.
   - Use `image-generator` if needed for custom dark-mode atmospheric textures or hook visual plates.
6. **Full Audio & SFX Integration:**
   - Wire `@remotion/media` `<Audio>` for:
     - The ElevenLabs voiceover track (`public/audio/voiceover.mp3`) synced frame-for-frame to the 9 timestamped beats (`00:00` to `01:10`).
     - Subtle, clean UI sound effects (QR scan blip, mechanical click, alert chime, soft whoosh transitions) + low-volume background synth bed (ducked cleanly under the voiceover).
7. **Verification Gate:**
   - Typecheck (`npx tsc --noEmit`), render 8 key-moment stills across all scenes, visually inspect every still with `read_file` to confirm real Flutter & Web UI clarity and zero clipping/overlap, then render `out/Wumi_Demo_2026.mp4` (`1920x1080`, `60fps`, `h264`) and verify via `ffprobe`.
```
