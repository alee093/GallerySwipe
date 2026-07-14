import { StyleSheet } from "react-native";
import { colors, spacing, typography } from "@/constants/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,

    paddingHorizontal: spacing.xl,
  },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginBottom: spacing.xxl,
  },

  title: {
    color: colors.textPrimary,

    fontSize: typography.size.xxl,

    fontWeight: typography.weight.bold,
  },
});
