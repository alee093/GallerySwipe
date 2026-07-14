import { Pressable, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/constants/theme";
import { styles } from "./UndoButton.styles";

type Props = {
  title: string;
  onPress: () => void;
};

export default function UndoButton({ title, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
      ]}
    >
      <Ionicons
        name="arrow-undo"
        size={16}
        color={colors.textPrimary}
      />

      <Text style={styles.text}>
        {title}
      </Text>
    </Pressable>
  );
}
