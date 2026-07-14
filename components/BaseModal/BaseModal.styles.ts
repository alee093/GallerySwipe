import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography } from "@/constants/theme";

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,

    backgroundColor: colors.overlay,
  },

  overlayPressable: {
    flex: 1,

    width: "100%",

    justifyContent: "center",

    alignItems: "center",

    padding: spacing.xl,
  },

  container: {
    width: "100%",

    backgroundColor: colors.surfaceHigh,
    borderWidth: 1,
    borderColor: colors.border,

    borderRadius: radius.lg,

    padding: spacing.xl,
  },

  title: {
    color: colors.textPrimary,

    fontSize: typography.size.lg,

    fontWeight: typography.weight.bold,

    marginBottom: spacing.lg,

    textAlign: "center",
  },

  content: {
    marginBottom: spacing.xl,
  },

  buttons: {
    flexDirection: "row",

    justifyContent: "center",
    gap: spacing.xl,
  },

  button: {
    borderRadius: radius.sm,

    paddingVertical: spacing.md,

    paddingHorizontal: spacing.xl,

    marginLeft: spacing.md,
  },

  primaryButton: {
    backgroundColor: colors.accent,
  },

  dangerButton: {
    backgroundColor: colors.danger,
  },

  cancelButton: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },

  buttonText: {
    color: colors.white,

    fontWeight: typography.weight.medium,

    fontSize: typography.size.base,
  },
  titleText: {
    color: colors.textPrimary,

    fontSize: typography.size.base,

    fontWeight: typography.weight.medium,

    textAlign: "center",

    lineHeight: 28,
  },

  bodyText: {
    color: colors.textSecondary,

    fontSize: typography.size.sm,

    textAlign: "center",

    lineHeight: 24,

    marginTop: spacing.md,
  },

  captionText: {
    color: colors.textMuted,

    fontSize: typography.size.xs,

    textAlign: "center",

    lineHeight: 22,

    marginTop: spacing.lg,
  },
});
