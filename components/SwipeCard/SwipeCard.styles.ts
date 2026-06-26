import { Dimensions, StyleSheet } from "react-native";

const SCREEN_WIDTH = Dimensions.get("window").width;

export const styles = StyleSheet.create({
  image: {
    width: SCREEN_WIDTH * 0.95,
    height: 600,
    borderRadius: 20,
  },
});