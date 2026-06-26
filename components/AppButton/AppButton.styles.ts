import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  button: {
    width: "50%",
    paddingVertical: 18,
    marginTop: 16,
    borderRadius: 18,

    justifyContent: "center",
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 5,
  },

  primary: {
    backgroundColor: "#3B82F6",
  },

  danger: {
    backgroundColor: "#FF3B30",
  },

  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },

  text: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "600",
  },
});