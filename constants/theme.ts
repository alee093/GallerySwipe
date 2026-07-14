export const colors = {
  background: "#0B0B0D",
  surface: "#18181B",
  surfaceHigh: "#212126",
  overlay: "rgba(0, 0, 0, 0.65)",

  border: "rgba(255, 255, 255, 0.08)",
  borderStrong: "rgba(255, 255, 255, 0.16)",

  textPrimary: "#F4F4F5",
  textSecondary: "#9B9BA3",
  textMuted: "#6C6C74",

  accent: "#7B61FF",
  accentMuted: "rgba(123, 97, 255, 0.16)",

  success: "#34D399",
  successMuted: "rgba(52, 211, 153, 0.16)",
  danger: "#FF5A52",
  dangerMuted: "rgba(255, 90, 82, 0.16)",

  white: "#FFFFFF",
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const radius = {
  sm: 12,
  md: 18,
  lg: 24,
  pill: 999,
};

export const typography = {
  size: {
    xs: 12,
    sm: 14,
    base: 16,
    md: 18,
    lg: 22,
    xl: 28,
    xxl: 34,
    display: 40,
  },
  weight: {
    regular: "400" as const,
    medium: "600" as const,
    bold: "700" as const,
  },
};

export const shadow = {
  card: {
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 8,
  },
  button: {
    shadowColor: "#000",
    shadowOpacity: 0.22,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
};