import { Pressable, Text } from "react-native";
import { styles } from "./AppButton.styles";

type Props = {
  title: string;
  onPress: () => void;
  variant?: "primary" | "danger";
};

export default function AppButton({
  title,
  onPress,
  variant = "primary",
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        variant === "danger"
          ? styles.danger
          : styles.primary,
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.text}>
        {title}
      </Text>
    </Pressable>
  );
}