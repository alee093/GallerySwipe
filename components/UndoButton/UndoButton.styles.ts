import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography } from "@/constants/theme";

export const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,

    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,

    paddingVertical: 14,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
  },

  text: {
    color: colors.textPrimary,
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
  },

  pressed: {
    opacity: 0.7,
  },
});
