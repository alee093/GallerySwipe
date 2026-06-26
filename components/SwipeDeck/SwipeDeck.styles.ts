import { StyleSheet } from "react-native";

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
    top: 150,
    right: "50%",

    color: "#55D66B",

    fontSize: 42,
    fontWeight: "bold",

    textShadowColor: "#000",
    textShadowOffset: {
      width: 2,
      height: 2,
    },
    textShadowRadius: 6,
  },

  deleteText: {
    position: "absolute",
    top: 150,
    left: "50%",

    color: "#FF5A5A",

    fontSize: 42,
    fontWeight: "bold",

    textShadowColor: "#000",
    textShadowOffset: {
      width: 2,
      height: 2,
    },
    textShadowRadius: 6,
  },
});