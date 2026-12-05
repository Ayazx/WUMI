import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT_MONO, FONT_SANS, OUT_EXPO } from "../theme";
import { Eyebrow, LightPaperBackground } from "../components/MotionKit";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  // 0 - 660 frames (0.0s - 11.0s)
  const beat1Opacity = interpolate(frame, [265, 295], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat2Opacity = Math.min(
    interpolate(frame, [280, 305], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [632, 660], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const problemCards = [
    {
      tag: "01 · PRESCRIPTIONS",
      title: "Paper prescriptions get lost.",
      sub: "Handwritten slips fade, tear, or never make it to the next visit.",
      accent: COLORS.amber,
      start: 288,
    },
    {
      tag: "02 · DIAGNOSTICS",
      title: "Lab slips sit in drawers.",
      sub: "Critical test results stay trapped on unlinked PDFs and printouts.",
      accent: COLORS.teal,
      start: 398,
    },
    {
      tag: "03 · CLINICAL RISK",
      title: "Doctors are forced to guess.",
      sub: "No allergy history. No active medications. Every visit starts blind.",
      accent: COLORS.danger,
      start: 515,
    },
  ];

  return (
    <AbsoluteFill>
      <LightPaperBackground />

      {/* BEAT 1: 0.0s - 4.8s CLEAN EDITORIAL HOOK */}
      <AbsoluteFill
        style={{
          opacity: beat1Opacity,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingLeft: 140,
          paddingRight: 140,
        }}
      >
        <Eyebrow text="The Reality Today" delay={4} />
        <div
          style={{
            marginTop: 28,
            fontFamily: FONT_SANS,
            fontSize: 88,
            fontWeight: 700,
            lineHeight: 1.06,
            letterSpacing: "-0.03em",
            color: COLORS.ink,
            maxWidth: 1280,
            opacity: interpolate(frame, [8, 38], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: OUT_EXPO,
            }),
            translate: `0px ${interpolate(frame, [8, 38], [26, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: OUT_EXPO,
            })}px`,
          }}
        >
          Every time a patient walks into a new clinic,
          <br />
          their medical history{" "}
          <span style={{ color: COLORS.danger }}>disappears.</span>
        </div>
      </AbsoluteFill>

      {/* BEAT 2: 4.8s - 11.0s THREE CLEAN EDITORIAL CARDS */}
      <AbsoluteFill style={{ opacity: beat2Opacity }}>
        <div style={{ position: "absolute", left: 130, right: 130, top: 215 }}>
          <Eyebrow text="Fragmented Care" delay={282} />
          <div
            style={{
              marginTop: 20,
              fontFamily: FONT_SANS,
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: COLORS.ink,
            }}
          >
            Disconnected tools create{" "}
            <span style={{ color: COLORS.danger }}>blind spots.</span>
          </div>

          <div style={{ marginTop: 52, display: "flex", gap: 28 }}>
            {problemCards.map((c, i) => {
              const p = interpolate(frame, [c.start, c.start + 28], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: OUT_EXPO,
              });
              return (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    padding: "36px 32px",
                    borderRadius: 20,
                    backgroundColor: COLORS.card,
                    border: `1px solid ${COLORS.border}`,
                    borderTop: `3px solid ${c.accent}`,
                    boxShadow: "0 18px 45px rgba(7, 54, 81, 0.07)",
                    opacity: p,
                    translate: `0px ${interpolate(p, [0, 1], [32, 0])}px`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      color: c.accent,
                    }}
                  >
                    {c.tag}
                  </div>
                  <div
                    style={{
                      marginTop: 16,
                      fontFamily: FONT_SANS,
                      fontSize: 30,
                      fontWeight: 700,
                      lineHeight: 1.16,
                      color: COLORS.ink,
                    }}
                  >
                    {c.title}
                  </div>
                  <div
                    style={{
                      marginTop: 14,
                      fontFamily: FONT_SANS,
                      fontSize: 19,
                      lineHeight: 1.5,
                      color: COLORS.muted,
                    }}
                  >
                    {c.sub}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
