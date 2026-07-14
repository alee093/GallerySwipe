import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography, shadow } from "@/constants/theme";

export const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,

    paddingVertical: 14,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,

    ...shadow.button,
  },

  danger: {
    backgroundColor: colors.danger,
  },

  primary: {
    backgroundColor: colors.accent,
  },

  secondary: {
    backgroundColor: colors.surfaceHigh,
    borderWidth: 1,
    borderColor: colors.border,
  },

  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },

  text: {
    color: colors.white,
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
  },
});
