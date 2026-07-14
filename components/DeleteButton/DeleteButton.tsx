import { Pressable, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/constants/theme";
import { styles } from "./DeleteButton.styles";

type Props = {
  title: string;
  onPress: () => void;
  variant?: "primary" | "danger" | "secondary";
  icon?: keyof typeof Ionicons.glyphMap;
};

export default function DeleteButton({
  title,
  onPress,
  variant = "primary",
  icon,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,

        variant === "danger"
          ? styles.danger
          : variant === "secondary"
          ? styles.secondary
          : styles.primary,

        pressed && styles.pressed,
      ]}
    >
      {icon && (
        <Ionicons
          name={icon}
          size={16}
          color={variant === "secondary" ? colors.textSecondary : colors.white}
        />
      )}

      <Text
        style={[
          styles.text,
          variant === "secondary" && { color: colors.textSecondary },
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}
