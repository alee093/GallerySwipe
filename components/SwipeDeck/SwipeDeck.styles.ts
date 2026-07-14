import { StyleSheet } from "react-native";
import { colors } from "@/constants/theme";

export const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },

  nextCard: {
    position: "absolute",
  },

  keepText: {
    position: "absolute",
    top: 24,
    left: 24,

    color: colors.success,
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: 1,

    borderWidth: 3,
    borderColor: colors.success,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    transform: [{ rotate: "-14deg" }],
  },

  deleteText: {
    position: "absolute",
    top: 24,
    right: 24,

    color: colors.danger,
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: 1,

    borderWidth: 3,
    borderColor: colors.danger,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    transform: [{ rotate: "14deg" }],
  },
});
