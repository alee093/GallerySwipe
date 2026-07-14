import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography } from "@/constants/theme";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",

    alignItems: "center",

    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,

    borderRadius: radius.md,

    padding: spacing.lg,

    marginBottom: spacing.lg,
  },

  pressed: {
    opacity: 0.8,
  },

  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    backgroundColor: colors.accentMuted,
    alignItems: "center",
    justifyContent: "center",
  },

  textContainer: {
    flex: 1,

    marginLeft: spacing.md,
  },

  title: {
    color: colors.textPrimary,

    fontSize: typography.size.base,

    fontWeight: typography.weight.medium,
  },

  subtitle: {
    color: colors.textSecondary,

    marginTop: spacing.xs,

    fontSize: typography.size.sm,
  },
});
