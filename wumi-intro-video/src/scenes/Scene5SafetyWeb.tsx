import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT_SANS, IN_OUT_CUBIC, OUT_EXPO } from "../theme";
import { CleanBrowserStage, Eyebrow, LightPaperBackground, PillBadge } from "../components/MotionKit";

export const Scene5SafetyWeb: React.FC = () => {
  const frame = useCurrentFrame();
  // 804 frames (44.9s - 58.3s)
  const enter = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const exit = interpolate(frame, [776, 804], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const labOpacity = interpolate(frame, [320, 355], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const rxOpacity = interpolate(frame, [335, 370], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const isLab = frame < 345;

  return (
    <AbsoluteFill style={{ opacity: Math.min(enter, exit) }}>
      <LightPaperBackground />

      <div style={{ position: "absolute", left: 90, top: 255, width: 520 }}>
        <Eyebrow
          text={isLab ? "Lab Workbench · Critical Escalation" : "Pharmacy Workbench · Safety Hold"}
          delay={isLab ? 4 : 345}
        />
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
          {isLab ? (
            <>
              Critical labs,
              <br />
              <span style={{ color: COLORS.danger }}>flagged instantly.</span>
            </>
          ) : (
            <>
              Unsafe orders,
              <br />
              <span style={{ color: COLORS.danger }}>stopped cold.</span>
            </>
          )}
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
          {isLab
            ? "Diagnostic orders route directly to partner labs with live turnaround tracking and critical-value escalation."
            : "Every prescription runs an automated drug-interaction check before dispensing — locking contraindicated meds at the server."}
        </div>
        <div style={{ marginTop: 28, display: "flex", flexWrap: "wrap", gap: 10 }}>
          {isLab ? (
            <>
              <PillBadge label="CRITICAL ESCALATION" dotColor={COLORS.danger} delay={14} />
              <PillBadge label="LIVE SLA TURNAROUND" dotColor={COLORS.emerald} delay={24} />
            </>
          ) : (
            <>
              <PillBadge label="HARD-STOP SAFETY HOLD" dotColor={COLORS.danger} delay={355} />
              <PillBadge label="2-STEP VERIFICATION" dotColor={COLORS.amber} delay={370} />
            </>
          )}
        </div>
      </div>

      {labOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 650,
            top: 155,
            opacity: labOpacity,
            translate: `${interpolate(frame, [0, 30], [45, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: OUT_EXPO })}px 0px`,
          }}
        >
          <CleanBrowserStage
            url="app.wumihealth.com/lab"
            imgPath="captures/web-light-lab.png"
            width={1180}
            height={735}
            zoom={interpolate(frame, [0, 320], [1.0, 1.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: IN_OUT_CUBIC })}
            panY={interpolate(frame, [0, 320], [0, -18], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
          />
        </div>
      )}

      {rxOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 650,
            top: 155,
            opacity: rxOpacity,
            translate: `${interpolate(frame, [335, 370], [45, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: OUT_EXPO })}px 0px`,
          }}
        >
          <CleanBrowserStage
            url="app.wumihealth.com/pharmacy"
            imgPath="captures/web-light-pharmacy.png"
            width={1180}
            height={735}
            zoom={interpolate(frame, [340, 780], [1.0, 1.09], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: IN_OUT_CUBIC })}
            panY={interpolate(frame, [340, 780], [0, -35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
          />
        </div>
      )}
    </AbsoluteFill>
  );
};
