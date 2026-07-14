import { Dimensions, StyleSheet } from "react-native";
import { colors } from "@/constants/theme";

const SCREEN_WIDTH = Dimensions.get("window").width;
const SCREEN_HEIGHT = Dimensions.get("window").height;

export const styles = StyleSheet.create({
  image: {
    width: SCREEN_WIDTH * 0.86,
    height: SCREEN_HEIGHT * 0.58,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
});
