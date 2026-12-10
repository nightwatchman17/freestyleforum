/** Color tokens — primary brand identity & semantic palette */
export const colors = {
  primaryBlue: "#2563EB",
  deepBlue: "#1D4ED8",
  lightBlue: "#EFF6FF",
  white: "#FFFFFF",
  secondaryBg: "#F8FAFC",
  subtleBg: "#F1F5F9",
  primaryText: "#0F172A",
  secondaryText: "#475569",
  mutedText: "#64748B",
  border: "#E2E8F0",
  darkBackground: "#020617",
  darkSurface: "#0F172A",
  darkElevated: "#1E293B",
} as const;

/** Typography tokens */
export const typography = {
  fontFamily: {
    sans: ["Inter", "system-ui", "sans-serif"],
    mono: ["JetBrains Mono", "monospace"],
  },
} as const;

export type ThemeColors = typeof colors;
