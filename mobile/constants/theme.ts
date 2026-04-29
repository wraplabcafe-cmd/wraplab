import { Platform } from "react-native";

export const COLORS = {
  primary: "#0FA958",
  primaryDark: "#0b813b",
  background: "#F4F6F8",
  card: "#ffffff",
  text: "#1a1a1a",
  textSecondary: "#64748b",
  border: "#e2e8f0",
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const RADIUS = {
  sm: 12,
  md: 16,
  lg: 20,
  full: 9999,
} as const;

export const cardShadow = Platform.select({
  ios: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  android: {
    elevation: 4,
  },
  default: {},
});
