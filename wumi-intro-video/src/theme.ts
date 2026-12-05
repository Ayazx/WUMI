import { Easing } from "remotion";

export const FPS = 60;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const DURATION_FRAMES = 5160; // 86.0s @ 60fps

export const COLORS = {
  paper: "#F7F7F1",       // Website Clinic Paper
  band: "#F1F8DD",        // Website soft sage band
  card: "#FFFFFF",
  border: "rgba(10, 10, 10, 0.09)",
  ink: "#0A0A0A",
  inkMuted: "#52525B",
  navy: "#073651",
  emerald: "#1A7B4D",
  teal: "#0F766E",
  muted: "#52525B",
  danger: "#DC2626",
  amber: "#D97706",
  // Dark Lagoon Ink studio palette (Scenes 5, 7, 8)
  lagoonBg: "#09181B",
  white: "#F5FBF8",
  whiteMuted: "#A2BDC1",
  acid: "#C7FF2E",
  tide: "#00CEC9",
};

export const OUT_EXPO = Easing.bezier(0.22, 1, 0.36, 1);
export const IN_OUT_CUBIC = Easing.bezier(0.65, 0, 0.35, 1);

export const FONT_SANS =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
export const FONT_MONO =
  '"SF Mono", "JetBrains Mono", Menlo, Monaco, Consolas, monospace';
