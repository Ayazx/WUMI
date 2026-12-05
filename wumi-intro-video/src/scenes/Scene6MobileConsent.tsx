import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT_MONO, FONT_SANS, OUT_EXPO } from "../theme";
import { CleanPhoneDevice, Eyebrow, LightPaperBackground, PillBadge } from "../components/MotionKit";

export const Scene6MobileConsent: React.FC = () => {
  const frame = useCurrentFrame();
  // 696 frames (58.3s - 69.9s)
  const enter = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const exit = interpolate(frame, [668, 696], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const dualShift = interpolate(frame, [415, 470], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: OUT_EXPO,
  });

  const showHome = interpolate(frame, [205, 235], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const showConsent = interpolate(frame, [215, 245], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const phone1X = interpolate(dualShift, [0, 1], [230, 120]);
  const phone2X = interpolate(dualShift, [0, 1], [650, 520]);

  const copyState =
    frame < 220
      ? {
          eye: "Patient Mobile App · Real-Time Sync",
          a: "Results arrive",
          b: "in real time.",
          sub: "Visits, vitals, lab reports, and active prescriptions appear automatically on the patient's home screen.",
        }
      : frame < 435
      ? {
          eye: "Patient Mobile App · Consent Control",
          a: "You decide",
          b: "who sees it.",
          sub: "Grant a doctor or facility access by badge scan or consent prompt — and revoke anytime in one tap.",
        }
      : {
          eye: "Patient Mobile App · Full Transparency",
          a: "And audit every",
          b: "single view.",
          sub: "Filter by views, changes, or emergency access. See every clinic, lab, and pharmacy with exact timestamps.",
        };

  return (
    <AbsoluteFill style={{ opacity: Math.min(enter, exit) }}>
      <LightPaperBackground />

      <div
        style={{
          position: "absolute",
          left: phone1X,
          top: 132,
          scale: interpolate(dualShift, [0, 1], [1, 0.89]),
        }}
      >
        {showHome > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: showHome }}>
            <CleanPhoneDevice imgPath="captures/flutter-home.png" width={395} height={825} />
          </div>
        )}
        {showConsent > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: showConsent }}>
            <CleanPhoneDevice imgPath="captures/flutter-consent.png" width={395} height={825} />
          </div>
        )}
      </div>

      {dualShift > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: phone2X,
            top: 132,
            opacity: dualShift,
            scale: interpolate(dualShift, [0, 1], [0.85, 0.94]),
          }}
        >
          <CleanPhoneDevice imgPath="captures/flutter-access-history.png" width={395} height={825} />
        </div>
      )}

      <div
        style={{
          position: "absolute",
          left: interpolate(dualShift, [0, 1], [750, 995]),
          top: 280,
          width: interpolate(dualShift, [0, 1], [960, 815]),
        }}
      >
        <Eyebrow text={copyState.eye} delay={0} />
        <div
          style={{
            marginTop: 22,
            fontFamily: FONT_SANS,
            fontSize: interpolate(dualShift, [0, 1], [70, 62]),
            fontWeight: 700,
            lineHeight: 1.07,
            letterSpacing: "-0.03em",
            color: COLORS.ink,
          }}
        >
          {copyState.a}
          <br />
          <span style={{ color: COLORS.emerald }}>{copyState.b}</span>
        </div>
        <div
          style={{
            marginTop: 22,
            fontFamily: FONT_SANS,
            fontSize: 24,
            lineHeight: 1.5,
            color: COLORS.muted,
            maxWidth: 740,
          }}
        >
          {copyState.sub}
        </div>
        <div style={{ marginTop: 30, display: "flex", flexWrap: "wrap", gap: 12 }}>
          <PillBadge label="PATIENT-GOVERNED CONSENT" dotColor={COLORS.emerald} delay={14} />
          <PillBadge label="LIVE ACCESS AUDIT LOG" dotColor={COLORS.navy} delay={26} />
        </div>
        <div
          style={{
            marginTop: 34,
            fontFamily: FONT_MONO,
            fontSize: 14,
            fontWeight: 700,
            color: COLORS.emerald,
            letterSpacing: "0.08em",
            opacity: interpolate(frame, [240, 280], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          &ldquo;THE PATIENT DECIDES WHO SEES WHAT. DENIAL ALWAYS WINS.&rdquo;
        </div>
      </div>
    </AbsoluteFill>
  );
};
