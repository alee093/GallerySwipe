import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography } from "@/constants/theme";

export const styles = StyleSheet.create({
  container: {
    width: "88%",
    marginBottom: spacing.lg,
  },

  counter: {
    color: colors.textPrimary,
    fontSize: typography.size.base,
    fontWeight: typography.weight.medium,
    marginBottom: spacing.sm,
  },

  background: {
    height: 6,
    backgroundColor: colors.surfaceHigh,
    borderRadius: radius.pill,
    overflow: "hidden",
  },

  fill: {
    height: "100%",
    backgroundColor: colors.accent,
    borderRadius: radius.pill,
  },

  percent: {
    color: colors.textMuted,
    marginTop: spacing.xs,
    fontSize: typography.size.xs,
    alignSelf: "flex-end",
  },
});
