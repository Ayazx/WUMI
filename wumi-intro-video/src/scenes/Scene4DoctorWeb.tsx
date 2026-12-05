import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT_SANS, IN_OUT_CUBIC, OUT_EXPO } from "../theme";
import { CleanBrowserStage, Eyebrow, LightPaperBackground, PillBadge } from "../components/MotionKit";

export const Scene4DoctorWeb: React.FC = () => {
  const frame = useCurrentFrame();
  // 810 frames (31.4s - 44.9s)
  const enter = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const exit = interpolate(frame, [782, 810], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const qOpacity = interpolate(frame, [185, 215], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ehrOpacity = interpolate(frame, [195, 225], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const ehrZoom = interpolate(
    frame,
    [200, 260, 380, 440, 580, 640, 780],
    [1.0, 1.12, 1.12, 1.10, 1.10, 1.12, 1.04],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: IN_OUT_CUBIC }
  );
  const ehrPanY = interpolate(
    frame,
    [200, 260, 380, 440, 580, 640, 780],
    [0, 36, 36, 10, 10, -45, -10],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: IN_OUT_CUBIC }
  );

  const stageTitle =
    frame < 200
      ? { eye: "Web Workstation · Front Desk", a: "One scan,", b: "checked in.", sub: "Instant QR lookup routes the patient straight into the live clinic queue." }
      : frame < 395
      ? { eye: "Web Workstation · Doctor EHR", a: "Allergies surface", b: "immediately.", sub: "High-contrast allergy alerts lock to the top of the chart before a single order is placed." }
      : frame < 595
      ? { eye: "Web Workstation · Vitals Telemetry", a: "Live vitals,", b: "one glance.", sub: "Blood pressure, heart rate, oxygen saturation, and temperature trend right beside the visit note." }
      : { eye: "Web Workstation · Fast Charting", a: "SOAP & ICD-10", b: "in seconds.", sub: "One-click structured clinical templates and coded diagnoses eliminate typing bottlenecks." };

  return (
    <AbsoluteFill style={{ opacity: Math.min(enter, exit) }}>
      <LightPaperBackground />

      <div style={{ position: "absolute", left: 90, top: 255, width: 520 }}>
        <Eyebrow text={stageTitle.eye} delay={0} />
        <div
          style={{
            marginTop: 22,
            fontFamily: FONT_SANS,
            fontSize: 60,
            fontWeight: 700,
            lineHeight: 1.07,
            letterSpacing: "-0.03em",
            color: COLORS.ink,
          }}
        >
          {stageTitle.a}
          <br />
          <span style={{ color: COLORS.emerald }}>{stageTitle.b}</span>
        </div>
        <div
          style={{
            marginTop: 22,
            fontFamily: FONT_SANS,
            fontSize: 22,
            lineHeight: 1.5,
            color: COLORS.muted,
          }}
        >
          {stageTitle.sub}
        </div>
        <div style={{ marginTop: 28, display: "flex", flexWrap: "wrap", gap: 10 }}>
          <PillBadge label="CLINIC WEB WORKSTATION" dotColor={COLORS.emerald} delay={10} />
          <PillBadge label="REAL-TIME SYNC" dotColor={COLORS.navy} delay={20} />
        </div>
      </div>

      {qOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 650,
            top: 155,
            opacity: qOpacity,
            translate: `${interpolate(frame, [0, 30], [45, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: OUT_EXPO })}px 0px`,
          }}
        >
          <CleanBrowserStage
            url="app.wumihealth.com/queue"
            imgPath="captures/web-light-queue.png"
            width={1180}
            height={735}
            zoom={interpolate(frame, [0, 200], [1.0, 1.06], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
          />
        </div>
      )}

      {ehrOpacity > 0.01 && (
        <div style={{ position: "absolute", left: 650, top: 155, opacity: ehrOpacity }}>
          <CleanBrowserStage
            url="app.wumihealth.com/patients/wmh-8pdjgdfk"
            imgPath="captures/web-light-ehr.png"
            width={1180}
            height={735}
            zoom={ehrZoom}
            panY={ehrPanY}
          />
        </div>
      )}
    </AbsoluteFill>
  );
};
