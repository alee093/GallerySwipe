import { View, Text } from "react-native";
import { styles } from "./ProgressBar.styles";

type Props = {
  current: number;
  total: number;
};

export default function ProgressBar({
  current,
  total,
}: Props) {
  const progress =
    total === 0 ? 0 : current / total;

  return (
    <View style={styles.container}>
      <Text style={styles.counter}>
        Photo {current} / {total}
      </Text>

      <View style={styles.background}>
        <View
          style={[
            styles.fill,
            {
              width: `${progress * 100}%`,
            },
          ]}
        />
      </View>

      <Text style={styles.percent}>
        {(progress * 100).toFixed(0)}%
      </Text>
    </View>
  );
}