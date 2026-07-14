import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useGalleryContext } from "@/providers/GalleryProvider";
import { colors } from "@/constants/theme";

import { styles } from "./LifetimeStats.styles";

export default function LifetimeStats() {
  const { stats } = useGalleryContext();

  return (
    <View style={styles.container}>

      <View style={styles.row}>
        <View style={styles.card}>
          <Ionicons
            name="trash"
            size={20}
            color={colors.danger}
            style={styles.iconWrap}
          />

          <Text style={styles.value}>
            {stats.totalPhotosDeleted}
          </Text>

          <Text style={styles.label}>
            Photos deleted
          </Text>
        </View>

        <View style={styles.card}>
          <Ionicons
            name="flame"
            size={20}
            color={colors.accent}
            style={styles.iconWrap}
          />

          <Text style={styles.value}>
            {stats.totalCleaningSessions}
          </Text>

          <Text style={styles.label}>
            Cleaning sessions
          </Text>
        </View>
      </View>

      <View style={styles.cardWide}>
        <Ionicons
          name="save"
          size={20}
          color={colors.success}
          style={styles.iconWrap}
        />

        <Text style={styles.value}>
          Coming soon
        </Text>

        <Text style={styles.label}>
          Storage recovered
        </Text>
      </View>
    </View>
  );
}
