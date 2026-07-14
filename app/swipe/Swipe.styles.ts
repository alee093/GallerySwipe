import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography } from "@/constants/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
  },

  finishContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
    padding: spacing.xl,
  },

  finishIcon: {
    marginBottom: spacing.md,
  },

  backWrapAbsolute: {
    position: "absolute",
    top: 20,
    left: spacing.lg,
  },

  header: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    width: "100%",
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.lg,
  },

  title: {
    fontSize: typography.size.xl,
    color: colors.textPrimary,
    fontWeight: typography.weight.bold,
  },

  info: {
    fontSize: typography.size.md,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },

  infoLast: {
    fontSize: typography.size.md,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },

  loadingText: {
    fontSize: typography.size.md,
    color: colors.textSecondary,
  },

  buttonsContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    width: "92%",
    paddingVertical: spacing.md,
  }
});
