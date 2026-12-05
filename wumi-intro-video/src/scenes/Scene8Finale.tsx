import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COLORS, FONT_MONO, FONT_SANS, OUT_EXPO } from "../theme";
import { LightPaperBackground } from "../components/MotionKit";

export const Scene8Finale: React.FC = () => {
  const frame = useCurrentFrame();
  // 486 frames (77.9s - 86.0s)
  const enter = interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const punchOpacity = interpolate(frame, [168, 198], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line1 = interpolate(frame, [6, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: OUT_EXPO,
  });
  const line2 = interpolate(frame, [78, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: OUT_EXPO,
  });

  const logoIn = interpolate(frame, [185, 230], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: OUT_EXPO,
  });
  const tagIn = interpolate(frame, [245, 295], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: OUT_EXPO,
  });
  const urlIn = interpolate(frame, [305, 345], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: OUT_EXPO,
  });

  return (
    <AbsoluteFill style={{ opacity: enter }}>
      <LightPaperBackground />

      {punchOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: punchOpacity,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 88,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: COLORS.ink,
              opacity: line1,
              translate: `0px ${interpolate(line1, [0, 1], [32, 0])}px`,
            }}
          >
            No lost records.
          </div>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 88,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: COLORS.emerald,
              opacity: line2,
              translate: `0px ${interpolate(line2, [0, 1], [32, 0])}px`,
            }}
          >
            No blind prescriptions.
          </div>
        </AbsoluteFill>
      )}

      {logoIn > 0.01 && (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
          }}
        >
          <div
            style={{
              padding: "28px 52px",
              borderRadius: 28,
              backgroundColor: COLORS.card,
              border: `1px solid ${COLORS.border}`,
              boxShadow: "0 24px 60px rgba(7, 54, 81, 0.10)",
              opacity: logoIn,
              scale: interpolate(logoIn, [0, 1], [0.92, 1]),
            }}
          >
            <Img
              src={staticFile("logo-header.png")}
              style={{ height: 86, objectFit: "contain", display: "block" }}
            />
          </div>

          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 48,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: COLORS.ink,
              opacity: tagIn,
              translate: `0px ${interpolate(tagIn, [0, 1], [20, 0])}px`,
            }}
          >
            Built for clinics.{" "}
            <span style={{ color: COLORS.emerald }}>Owned by patients.</span>
          </div>

          <div
            style={{
              padding: "10px 26px",
              borderRadius: 999,
              backgroundColor: COLORS.band,
              border: "1px solid rgba(26, 123, 77, 0.22)",
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: COLORS.emerald,
              opacity: urlIn,
            }}
          >
            wumihealth.com
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
