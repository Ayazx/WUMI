import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COLORS, FONT_MONO, FONT_SANS, OUT_EXPO } from "../theme";

export const LightPaperBackground: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: COLORS.paper,
        backgroundImage:
          "radial-gradient(rgba(7, 54, 81, 0.055) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    />
  );
};

export const Eyebrow: React.FC<{
  text: string;
  delay?: number;
  mode?: "light" | "dark";
}> = ({ text, delay = 0, mode = "light" }) => {
  const frame = useCurrentFrame();
  const accent = mode === "dark" ? COLORS.tide : COLORS.emerald;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        fontFamily: FONT_MONO,
        fontSize: 15,
        fontWeight: 700,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        color: accent,
        opacity: interpolate(frame, [delay, delay + 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: OUT_EXPO,
        }),
      }}
    >
      <div
        style={{
          width: 28,
          height: 2,
          backgroundColor: accent,
        }}
      />
      <span>{text}</span>
    </div>
  );
};

export const PillBadge: React.FC<{
  label: string;
  dotColor?: string;
  delay?: number;
  mode?: "light" | "dark";
}> = ({ label, dotColor = COLORS.emerald, delay = 0, mode = "light" }) => {
  const frame = useCurrentFrame();
  const isDark = mode === "dark";
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 9,
        padding: "9px 16px",
        borderRadius: 999,
        backgroundColor: isDark ? "rgba(15, 36, 41, 0.88)" : COLORS.card,
        border: isDark
          ? "1px solid rgba(0, 206, 201, 0.24)"
          : `1px solid ${COLORS.border}`,
        boxShadow: isDark
          ? "0 8px 24px rgba(0, 0, 0, 0.28)"
          : "0 4px 16px rgba(10, 10, 10, 0.05)",
        fontFamily: FONT_MONO,
        fontSize: 13,
        fontWeight: 600,
        letterSpacing: "0.08em",
        color: isDark ? COLORS.white : COLORS.ink,
        opacity: interpolate(frame, [delay, delay + 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: OUT_EXPO,
        }),
      }}
    >
      <div
        style={{
          width: 7,
          height: 7,
          borderRadius: 999,
          backgroundColor: dotColor,
        }}
      />
      <span>{label}</span>
    </div>
  );
};

export const StudioBackground: React.FC<{
  mode?: "light" | "dark";
  useAuroraPlate?: boolean;
  plateOpacity?: number;
}> = ({ mode = "dark", useAuroraPlate = false, plateOpacity = 0.45 }) => {
  if (mode === "light") {
    return <LightPaperBackground />;
  }
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: COLORS.lagoonBg,
        overflow: "hidden",
      }}
    >
      {useAuroraPlate && (
        <Img
          src={staticFile("captures/bg-aurora-plate.jpg")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: plateOpacity,
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 18% 15%, rgba(0, 206, 201, 0.14), transparent 48%), radial-gradient(circle at 82% 85%, rgba(199, 255, 46, 0.08), transparent 45%)",
        }}
      />
    </div>
  );
};

export const RealPhoneDevice: React.FC<{
  imgPath: string;
  width?: number;
  height?: number;
  tiltY?: number;
  children?: React.ReactNode;
}> = ({ imgPath, width = 395, height = 825, tiltY = 0, children }) => {
  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        transform: `perspective(1600px) rotateY(${tiltY}deg)`,
        borderRadius: 46,
        padding: 11,
        backgroundColor: "#141A1E",
        border: "1.5px solid rgba(10, 10, 10, 0.16)",
        boxShadow:
          "0 36px 80px rgba(7, 54, 81, 0.18), 0 10px 24px rgba(10, 10, 10, 0.10)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 36,
          overflow: "hidden",
          backgroundColor: "#0F6C6D",
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        <div
          style={{
            height: 28,
            flexShrink: 0,
            backgroundColor: "#0F6C6D",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 22px",
            fontFamily: FONT_SANS,
            fontSize: 11,
            fontWeight: 700,
            color: "#FFFFFF",
          }}
        >
          <span>9:41</span>
          <div style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: "#091216" }} />
          <span>5G 100%</span>
        </div>
        <div style={{ flex: 1, overflow: "hidden", backgroundColor: "#FFFFFF", position: "relative" }}>
          <Img
            src={staticFile(imgPath)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top center",
              display: "block",
            }}
          />
          {children}
        </div>
      </div>
    </div>
  );
};

export const RealBrowserStage: React.FC<{
  url: string;
  imgPath: string;
  width?: number;
  height?: number;
  zoom?: number;
  panX?: number;
  panY?: number;
  tiltY?: number;
  children?: React.ReactNode;
}> = ({
  url,
  imgPath,
  width = 1180,
  height = 720,
  zoom = 1,
  panX = 0,
  panY = 0,
  tiltY = 0,
  children,
}) => {
  return (
    <div
      style={{
        width,
        transform: `perspective(1800px) rotateY(${tiltY}deg)`,
        borderRadius: 18,
        overflow: "hidden",
        backgroundColor: "#0B1E22",
        border: "1px solid rgba(0, 206, 201, 0.24)",
        boxShadow:
          "0 40px 100px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.04)",
      }}
    >
      <div
        style={{
          height: 38,
          backgroundColor: "#0D2328",
          borderBottom: "1px solid rgba(0, 206, 201, 0.14)",
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", gap: 7 }}>
          <div style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: "#FF5F56" }} />
          <div style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: "#FFBD2E" }} />
          <div style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: "#27C93F" }} />
        </div>
        <div
          style={{
            marginLeft: 12,
            padding: "3px 14px",
            borderRadius: 7,
            backgroundColor: "rgba(9, 24, 27, 0.85)",
            border: "1px solid rgba(0, 206, 201, 0.18)",
            fontFamily: FONT_MONO,
            fontSize: 12,
            color: COLORS.whiteMuted,
          }}
        >
          {url}
        </div>
      </div>

      <div
        style={{
          width,
          height,
          overflow: "hidden",
          position: "relative",
          backgroundColor: COLORS.lagoonBg,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            transformOrigin: "center center",
            transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`,
            position: "relative",
          }}
        >
          <Img
            src={staticFile(imgPath)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top left",
              display: "block",
            }}
          />
          {children}
        </div>
      </div>
    </div>
  );
};

export const SpotlightBox: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  label?: string;
  delay?: number;
  duration?: number;
}> = ({ x, y, w, h, color, label, delay = 0, duration = 180 }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [delay, delay + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: OUT_EXPO,
  });
  const fadeOut = interpolate(
    frame,
    [delay + duration - 18, delay + duration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const opacity = Math.min(fadeIn, fadeOut);
  if (opacity <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: 12,
        border: `2px solid ${color}`,
        boxShadow: `0 0 0 3px rgba(9, 24, 27, 0.55), 0 0 28px ${color}44`,
        opacity,
        pointerEvents: "none",
      }}
    >
      {label && (
        <div
          style={{
            position: "absolute",
            left: 10,
            top: -28,
            padding: "4px 10px",
            borderRadius: 6,
            backgroundColor: "#09181B",
            border: `1px solid ${color}`,
            fontFamily: FONT_MONO,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color,
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};

export const AnimatedCursor: React.FC<{
  x: number;
  y: number;
  clickFrame?: number;
}> = ({ x, y, clickFrame = -1 }) => {
  const frame = useCurrentFrame();
  const rippleProgress =
    clickFrame >= 0
      ? interpolate(frame, [clickFrame, clickFrame + 24], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: OUT_EXPO,
        })
      : 0;
  const pressScale =
    clickFrame >= 0 && frame >= clickFrame && frame < clickFrame + 8 ? 0.88 : 1;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        pointerEvents: "none",
        zIndex: 20,
      }}
    >
      {rippleProgress > 0.01 && rippleProgress < 0.99 && (
        <div
          style={{
            position: "absolute",
            left: -24,
            top: -24,
            width: 48,
            height: 48,
            borderRadius: 999,
            border: `2px solid ${COLORS.acid}`,
            transform: `scale(${0.4 + rippleProgress * 1.4})`,
            opacity: 1 - rippleProgress,
          }}
        />
      )}
      <svg
        width={26}
        height={26}
        viewBox="0 0 24 24"
        style={{
          transform: `scale(${pressScale})`,
          filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.45))",
        }}
      >
        <path
          d="M4 3 L19 12 L12.2 13.6 L9 20 Z"
          fill="#FFFFFF"
          stroke="#09181B"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export const CleanPhoneDevice: React.FC<{
  imgPath: string;
  width?: number;
  height?: number;
}> = ({ imgPath, width = 390, height = 824 }) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 46,
        padding: 11,
        backgroundColor: "#141A1E",
        border: "1.5px solid rgba(10, 10, 10, 0.16)",
        boxShadow:
          "0 36px 80px rgba(7, 54, 81, 0.16), 0 10px 24px rgba(10, 10, 10, 0.08)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 36,
          overflow: "hidden",
          backgroundColor: "#0F6C6D",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            height: 28,
            flexShrink: 0,
            backgroundColor: "#0F6C6D",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 22px",
            fontFamily: FONT_SANS,
            fontSize: 11,
            fontWeight: 700,
            color: "#FFFFFF",
          }}
        >
          <span>9:41</span>
          <div style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: "#091216" }} />
          <span>5G 100%</span>
        </div>
        <div style={{ flex: 1, overflow: "hidden", backgroundColor: "#FFFFFF" }}>
          <Img
            src={staticFile(imgPath)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top center",
              display: "block",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export const CleanBrowserStage: React.FC<{
  url: string;
  imgPath: string;
  width?: number;
  height?: number;
  zoom?: number;
  panX?: number;
  panY?: number;
}> = ({
  url,
  imgPath,
  width = 1180,
  height = 735,
  zoom = 1,
  panX = 0,
  panY = 0,
}) => {
  return (
    <div
      style={{
        width,
        borderRadius: 18,
        overflow: "hidden",
        backgroundColor: COLORS.card,
        border: "1px solid rgba(10, 10, 10, 0.12)",
        boxShadow:
          "0 36px 85px rgba(7, 54, 81, 0.14), 0 10px 25px rgba(10, 10, 10, 0.06)",
      }}
    >
      <div
        style={{
          height: 38,
          backgroundColor: "#F2F4F2",
          borderBottom: "1px solid rgba(10, 10, 10, 0.08)",
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", gap: 7 }}>
          <div style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: "#FF5F56" }} />
          <div style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: "#FFBD2E" }} />
          <div style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: "#27C93F" }} />
        </div>
        <div
          style={{
            marginLeft: 12,
            padding: "3px 14px",
            borderRadius: 7,
            backgroundColor: "#FFFFFF",
            border: "1px solid rgba(10, 10, 10, 0.07)",
            fontFamily: FONT_MONO,
            fontSize: 12,
            color: COLORS.muted,
          }}
        >
          {url}
        </div>
      </div>

      <div
        style={{
          width,
          height,
          overflow: "hidden",
          position: "relative",
          backgroundColor: COLORS.paper,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            transformOrigin: "center center",
            transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`,
          }}
        >
          <Img
            src={staticFile(imgPath)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top left",
              display: "block",
            }}
          />
        </div>
      </div>
    </div>
  );
};
