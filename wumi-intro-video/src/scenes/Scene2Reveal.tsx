import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COLORS, FONT_MONO, FONT_SANS, OUT_EXPO } from "../theme";
import { CleanBrowserStage, CleanPhoneDevice, Eyebrow, LightPaperBackground } from "../components/MotionKit";

export const Scene2Reveal: React.FC = () => {
  const frame = useCurrentFrame();
  // 402 frames (11.0s - 17.7s)
  const enter = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const exit = interpolate(frame, [374, 402], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const webSlide = interpolate(frame, [45, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: OUT_EXPO,
  });
  const phoneSlide = interpolate(frame, [95, 155], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: OUT_EXPO,
  });

  return (
    <AbsoluteFill style={{ opacity: Math.min(enter, exit) }}>
      <LightPaperBackground />

      <div
        style={{
          position: "absolute",
          top: 64,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "8px 20px",
            borderRadius: 999,
            backgroundColor: COLORS.card,
            border: `1px solid ${COLORS.border}`,
            boxShadow: "0 6px 20px rgba(7, 54, 81, 0.06)",
          }}
        >
          <Img src={staticFile("logo-mark.png")} style={{ width: 26, height: 26, objectFit: "contain" }} />
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: COLORS.emerald,
            }}
          >
            INTRODUCING WUMI HEALTH
          </span>
        </div>

        <div
          style={{
            marginTop: 18,
            fontFamily: FONT_SANS,
            fontSize: 56,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            color: COLORS.ink,
          }}
        >
          One Clinic OS.{" "}
          <span style={{ color: COLORS.emerald }}>One Portable Record.</span>
        </div>
      </div>

      {/* Left: Light Clinic Paper Web Workstation */}
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 245,
          opacity: webSlide,
          translate: `${interpolate(webSlide, [0, 1], [-45, 0])}px 0px`,
        }}
      >
        <CleanBrowserStage
          url="app.wumihealth.com/dashboard"
          imgPath="captures/web-light-dashboard.png"
          width={1080}
          height={665}
          zoom={interpolate(frame, [45, 400], [1.0, 1.03], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        />
      </div>

      {/* Right: Real Flutter Mobile App */}
      <div
        style={{
          position: "absolute",
          left: 1365,
          top: 220,
          opacity: phoneSlide,
          translate: `0px ${interpolate(phoneSlide, [0, 1], [55, 0])}px`,
        }}
      >
        <CleanPhoneDevice imgPath="captures/flutter-health-card.png" width={365} height={765} />
      </div>

      <div style={{ position: "absolute", left: 110, bottom: 36 }}>
        <Eyebrow text="Web Workstation  +  Flutter Mobile App  ·  Live Sync" delay={120} />
      </div>
    </AbsoluteFill>
  );
};
