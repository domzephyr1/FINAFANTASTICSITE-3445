export type ThemeKey = "liquidNitrogen" | "solcoreFlare" | "emeraldGrid";

export interface Theme {
  name: string;
  bg: string;
  bgSecondary: string;
  accent: string;
  accentLight: string;
  accentDark: string;
  accentRgb: string;
  glass: string;
  glassBorder: string;
  text: string;
  textMuted: string;
  auroraColors: string[];
  buttonGlow: string;
  statusDot: string;
}

const themes: Record<ThemeKey, Theme> = {
  liquidNitrogen: {
    name: "Liquid Nitrogen",
    bg: "#020617",
    bgSecondary: "#0a1628",
    accent: "#38bdf8",
    accentLight: "#67e8f9",
    accentDark: "#0ea5e9",
    accentRgb: "56,189,248",
    glass: "rgba(56,189,248,0.04)",
    glassBorder: "rgba(56,189,248,0.12)",
    text: "#f0f9ff",
    textMuted: "#94a3b8",
    auroraColors: ["#38bdf8", "#0ea5e9", "#6366f1", "#38bdf8"],
    buttonGlow: "0 0 32px rgba(56,189,248,0.5), 0 0 64px rgba(56,189,248,0.2)",
    statusDot: "#22d3ee",
  },
  solcoreFlare: {
    name: "Solcore Flare",
    bg: "#0f0f11",
    bgSecondary: "#1a1508",
    accent: "#f59e0b",
    accentLight: "#fcd34d",
    accentDark: "#d97706",
    accentRgb: "245,158,11",
    glass: "rgba(245,158,11,0.04)",
    glassBorder: "rgba(245,158,11,0.12)",
    text: "#fffbeb",
    textMuted: "#a16207",
    auroraColors: ["#f59e0b", "#ea580c", "#dc2626", "#f59e0b"],
    buttonGlow: "0 0 32px rgba(245,158,11,0.5), 0 0 64px rgba(245,158,11,0.2)",
    statusDot: "#fb923c",
  },
  emeraldGrid: {
    name: "Emerald Grid",
    bg: "#080b11",
    bgSecondary: "#0a1a12",
    accent: "#10b981",
    accentLight: "#34d399",
    accentDark: "#059669",
    accentRgb: "16,185,129",
    glass: "rgba(16,185,129,0.04)",
    glassBorder: "rgba(16,185,129,0.12)",
    text: "#ecfdf5",
    textMuted: "#6b7280",
    auroraColors: ["#10b981", "#06b6d4", "#6366f1", "#10b981"],
    buttonGlow: "0 0 32px rgba(16,185,129,0.5), 0 0 64px rgba(16,185,129,0.2)",
    statusDot: "#34d399",
  },
};

export default themes;
