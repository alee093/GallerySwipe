import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography } from "@/constants/theme";

export const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.xl,
  },

  title: {
    color: colors.textPrimary,
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,

    marginBottom: spacing.lg,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md,
  },

  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,

    borderRadius: radius.md,

    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,

    alignItems: "center",
  },

  cardWide: {
    marginTop: spacing.md,

    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,

    borderRadius: radius.md,

    paddingVertical: spacing.xl,

    alignItems: "center",
  },

  iconWrap: {
    marginBottom: spacing.sm,
  },

  value: {
    color: colors.textPrimary,

    fontSize: typography.size.xl,

    fontWeight: typography.weight.bold,
  },

  label: {
    color: colors.textSecondary,

    marginTop: spacing.xs,

    textAlign: "center",

    fontSize: typography.size.sm,
  },
});