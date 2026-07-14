import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography } from "@/constants/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.md,
    paddingHorizontal: spacing.sm,
    gap: spacing.md,
  },

  title: {
    color: colors.textPrimary,
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
  },
  pressable: {
    width: "31%",
    margin: "1%",
  },

  image: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: radius.sm,
  },

  emptyContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },

  topBar: {
    position: "absolute",
    left: spacing.lg,
  },

  emptyIcon: {
    marginBottom: spacing.lg,
  },

  emptyTitle: {
    color: colors.textPrimary,
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,
    marginBottom: spacing.sm,
  },

  emptySubtitle: {
    color: colors.textSecondary,
    fontSize: typography.size.md,
    textAlign: "center",
  },
});
