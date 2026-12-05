import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT_MONO, FONT_SANS, OUT_EXPO } from "../theme";
import { CleanPhoneDevice, Eyebrow, LightPaperBackground, PillBadge } from "../components/MotionKit";

export const Scene3MobileDemo: React.FC = () => {
  const frame = useCurrentFrame();
  // 822 frames (17.7s - 31.4s)
  const enter = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const exit = interpolate(frame, [794, 822], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const p1 = interpolate(frame, [285, 315], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const p2 = Math.min(
    interpolate(frame, [295, 325], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [545, 575], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );
  const p3 = interpolate(frame, [555, 585], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const stepProgress = interpolate(frame, [30, 310, 580], [0.2, 0.56, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: OUT_EXPO,
  });

  const leaderDraw = interpolate(frame, [585, 640], [0, 1], {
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
          left: 220,
          top: 122,
          translate: `0px ${interpolate(frame, [0, 30], [36, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: OUT_EXPO })}px`,
        }}
      >
        {p1 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: p1 }}>
            <CleanPhoneDevice imgPath="captures/flutter-health-card.png" width={400} height={836} />
          </div>
        )}
        {p2 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: p2 }}>
            <CleanPhoneDevice imgPath="captures/flutter-health.png" width={400} height={836} />
          </div>
        )}
        {p3 > 0.01 && (
          <div style={{ position: "absolute", inset: 0, opacity: p3 }}>
            <CleanPhoneDevice imgPath="captures/flutter-medical-info.png" width={400} height={836} />
          </div>
        )}
      </div>

      {/* Phase 1 Copy */}
      {p1 > 0.01 && (
        <div style={{ position: "absolute", left: 760, top: 265, width: 960, opacity: p1 }}>
          <Eyebrow text="Wumi Mobile App · Identity" delay={8} />
          <div
            style={{
              marginTop: 22,
              fontFamily: FONT_SANS,
              fontSize: 70,
              fontWeight: 700,
              lineHeight: 1.07,
              letterSpacing: "-0.03em",
              color: COLORS.ink,
            }}
          >
            It starts in the
            <br />
            <span style={{ color: COLORS.emerald }}>patient&rsquo;s pocket.</span>
          </div>
          <div
            style={{
              marginTop: 22,
              fontFamily: FONT_SANS,
              fontSize: 25,
              lineHeight: 1.5,
              color: COLORS.muted,
              maxWidth: 760,
            }}
          >
            A CNIC-anchored health identity with a scannable QR card that works
            even offline — holding only a secure code, never raw medical data.
          </div>
          <div style={{ marginTop: 30, display: "flex", gap: 14 }}>
            <PillBadge label="SCANNABLE QR HEALTH CARD" dotColor={COLORS.emerald} delay={24} />
            <PillBadge label="AVAILABLE OFFLINE" dotColor={COLORS.navy} delay={38} />
          </div>
        </div>
      )}

      {/* Phase 2 Copy */}
      {p2 > 0.01 && (
        <div style={{ position: "absolute", left: 760, top: 265, width: 960, opacity: p2 }}>
          <Eyebrow text="Wumi Mobile App · Vitals & Trends" delay={300} />
          <div
            style={{
              marginTop: 22,
              fontFamily: FONT_SANS,
              fontSize: 70,
              fontWeight: 700,
              lineHeight: 1.07,
              letterSpacing: "-0.03em",
              color: COLORS.ink,
            }}
          >
            Every vital, tracked
            <br />
            <span style={{ color: COLORS.emerald }}>over time.</span>
          </div>
          <div
            style={{
              marginTop: 22,
              fontFamily: FONT_SANS,
              fontSize: 25,
              lineHeight: 1.5,
              color: COLORS.muted,
              maxWidth: 760,
            }}
          >
            Blood pressure, fasting glucose, heart rate, and BMI — synced
            directly from every clinic visit into clear trend charts.
          </div>
          <div style={{ marginTop: 30, display: "flex", gap: 14 }}>
            <PillBadge label="BP · GLUCOSE · HR · BMI" dotColor={COLORS.emerald} delay={320} />
            <PillBadge label="OUT-OF-RANGE ALERTS" dotColor={COLORS.amber} delay={335} />
          </div>
        </div>
      )}

      {/* Phase 3 Clean Leader Lines */}
      {p3 > 0.01 && (
        <div style={{ position: "absolute", inset: 0, opacity: p3, pointerEvents: "none" }}>
          <div style={{ position: "absolute", left: 760, top: 155 }}>
            <Eyebrow text="Wumi Mobile App · Verified Record" delay={565} />
          </div>
          <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
            {[
              { y1: 420, y2: 330 },
              { y1: 590, y2: 530 },
              { y1: 740, y2: 725 },
            ].map((l, i) => (
              <g key={i}>
                <circle cx={610} cy={l.y1} r={5} fill={COLORS.emerald} opacity={leaderDraw} />
                <line
                  x1={610}
                  y1={l.y1}
                  x2={610 + 350 * leaderDraw}
                  y2={l.y1 + (l.y2 - l.y1) * leaderDraw}
                  stroke={COLORS.emerald}
                  strokeWidth={2}
                />
              </g>
            ))}
          </svg>

          <div style={{ position: "absolute", left: 985, top: 295, opacity: leaderDraw }}>
            <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 700, color: COLORS.ink }}>
              Verified Conditions
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: COLORS.emerald, marginTop: 4 }}>
              TYPE 2 DIABETES · RECORDED BY PROVIDER
            </div>
          </div>

          <div style={{ position: "absolute", left: 985, top: 495, opacity: leaderDraw }}>
            <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 700, color: COLORS.ink }}>
              Critical Allergies
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: COLORS.danger, marginTop: 4 }}>
              PENICILLIN · DOCUMENTED RASH ALERT
            </div>
          </div>

          <div style={{ position: "absolute", left: 985, top: 690, opacity: leaderDraw }}>
            <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 700, color: COLORS.ink }}>
              Chronic Care History
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: COLORS.emerald, marginTop: 4 }}>
              HYPERTENSION · ACTIVE MANAGEMENT
            </div>
          </div>
        </div>
      )}

      {/* Step Bar */}
      <div style={{ position: "absolute", left: 760, bottom: 108, width: 780 }}>
        <div style={{ height: 4, borderRadius: 99, backgroundColor: "rgba(10, 10, 10, 0.10)", overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${stepProgress * 100}%`, backgroundColor: COLORS.emerald, borderRadius: 99 }} />
        </div>
        <div
          style={{
            marginTop: 12,
            display: "flex",
            justifyContent: "space-between",
            fontFamily: FONT_MONO,
            fontSize: 13,
            fontWeight: 700,
            color: COLORS.muted,
            letterSpacing: "0.08em",
          }}
        >
          <span style={{ color: p1 > 0.5 ? COLORS.emerald : COLORS.muted }}>01 · QR HEALTH CARD</span>
          <span style={{ color: p2 > 0.5 ? COLORS.emerald : COLORS.muted }}>02 · VITALS &amp; TRENDS</span>
          <span style={{ color: p3 > 0.5 ? COLORS.emerald : COLORS.muted }}>03 · CLINICAL RECORD</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
