import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography, shadow } from "@/constants/theme";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,

    borderRadius: radius.lg,

    padding: 22,

    marginBottom: spacing.lg,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    ...shadow.card,
  },

  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: radius.sm,
    backgroundColor: colors.accentMuted,
    alignItems: "center",
    justifyContent: "center",
  },

  leftContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  textContainer: {
    marginLeft: spacing.lg,
    flex: 1,
  },

  title: {
    color: colors.textPrimary,
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
  },

  subtitle: {
    color: colors.textSecondary,
    marginTop: spacing.xs,
    fontSize: typography.size.sm,
  },
});
