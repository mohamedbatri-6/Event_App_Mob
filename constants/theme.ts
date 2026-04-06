const theme = {
  colors: {
    bgTop: "#0B1326",
    bgMid: "#0A1B3A",
    bgBottom: "#24133A",
    text: "#FFFFFF",
    textMuted: "#B8C4E0",
    inputBg: "rgba(255,255,255,0.06)",
    inputBorder: "rgba(255,255,255,0.08)",
    primary: "#6C63FF",
    primarySoft: "rgba(108, 99, 255, 0.35)",
    outline: "rgba(108, 99, 255, 0.9)",
    link: "#6C63FF",
  },
  radius: {
    xl: 18,
    xxl: 22,
  },
} as const;

export const Colors = {
  light: {
    text: "#11181C",
    background: "#FFFFFF",
    tint: theme.colors.primary,
    icon: "#687076",
    tabIconDefault: "#687076",
    tabIconSelected: theme.colors.primary,
  },
  dark: {
    text: "#ECEDEE",
    background: "#151718",
    tint: "#FFFFFF",
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: "#FFFFFF",
  },
} as const;

export const Fonts = {
  rounded: "System",
  mono: "monospace",
} as const;

export default theme;
export { theme };
