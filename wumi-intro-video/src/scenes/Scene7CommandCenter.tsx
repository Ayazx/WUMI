import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT_SANS, IN_OUT_CUBIC, OUT_EXPO } from "../theme";
import { CleanBrowserStage, Eyebrow, LightPaperBackground, PillBadge } from "../components/MotionKit";

export const Scene7CommandCenter: React.FC = () => {
  const frame = useCurrentFrame();
  // 480 frames (69.9s - 77.9s)
  const enter = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const exit = interpolate(frame, [452, 480], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const dashOpacity = interpolate(frame, [235, 265], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const railsOpacity = interpolate(frame, [245, 275], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const isDash = frame < 250;

  return (
    <AbsoluteFill style={{ opacity: Math.min(enter, exit) }}>
      <LightPaperBackground />

      <div style={{ position: "absolute", left: 90, top: 255, width: 520 }}>
        <Eyebrow
          text={isDash ? "Clinic Owners · Command Center" : "Clinic Owners · Wumi Rails"}
          delay={0}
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
          {isDash ? (
            <>
              One live
              <br />
              <span style={{ color: COLORS.emerald }}>command center.</span>
            </>
          ) : (
            <>
              Billing &amp; daily
              <br />
              <span style={{ color: COLORS.emerald }}>settlements.</span>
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
          {isDash
            ? "Appointments, completed encounters, lab and pharmacy turnaround gauges, and revenue collected — updated live."
            : "Automated daily settlement batches, transparent fee reconciliation, and clean statements ready to print or export."}
        </div>
        <div style={{ marginTop: 28, display: "flex", flexWrap: "wrap", gap: 10 }}>
          {isDash ? (
            <>
              <PillBadge label="14-DAY ENCOUNTER FLOW" dotColor={COLORS.emerald} delay={10} />
              <PillBadge label="LAB & RX GAUGES" dotColor={COLORS.navy} delay={22} />
            </>
          ) : (
            <>
              <PillBadge label="DAILY SETTLEMENT BATCHES" dotColor={COLORS.emerald} delay={250} />
              <PillBadge label="NET CLINIC PAYOUTS" dotColor={COLORS.navy} delay={265} />
            </>
          )}
        </div>
      </div>

      {dashOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 650,
            top: 155,
            opacity: dashOpacity,
            translate: `${interpolate(frame, [0, 30], [45, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: OUT_EXPO })}px 0px`,
          }}
        >
          <CleanBrowserStage
            url="app.wumihealth.com/dashboard"
            imgPath="captures/web-light-dashboard.png"
            width={1180}
            height={735}
            zoom={interpolate(frame, [0, 250], [1.0, 1.07], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: IN_OUT_CUBIC })}
          />
        </div>
      )}

      {railsOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 650,
            top: 155,
            opacity: railsOpacity,
            translate: `${interpolate(frame, [245, 280], [45, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: OUT_EXPO })}px 0px`,
          }}
        >
          <CleanBrowserStage
            url="app.wumihealth.com/rails"
            imgPath="captures/web-light-rails.png"
            width={1180}
            height={735}
            zoom={interpolate(frame, [245, 480], [1.0, 1.07], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: IN_OUT_CUBIC })}
          />
        </div>
      )}
    </AbsoluteFill>
  );
};
