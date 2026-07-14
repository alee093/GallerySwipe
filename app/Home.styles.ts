import { StyleSheet } from "react-native";
import { colors, spacing, typography } from "@/constants/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,

    paddingHorizontal: spacing.xl,

    paddingTop: 80,
    justifyContent: "flex-start",
  },

  logo: {
    color: colors.textPrimary,
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.bold,
    letterSpacing: -0.5,

    marginBottom: spacing.xl,
  },

  description: {
    color: colors.textSecondary,

    fontSize: typography.size.md,

    marginBottom: 50,

    lineHeight: 28,
  },
});
