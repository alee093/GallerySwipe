import { FlatList, Text, View } from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import { Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useGalleryContext } from "@/providers/GalleryProvider";
import { colors } from "@/constants/theme";
import BackButton from "@/components/BackButton/BackButton";

import { styles } from "./Saved.styles";

export default function Saved() {
  const { photos, session } = useGalleryContext();
  const insets = useSafeAreaInsets();

  const keptIds = new Set(session.keptPhotos);

  const savedPhotos = photos.filter((photo) =>
    keptIds.has(photo.id)
  );

  if (savedPhotos.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <View style={[styles.topBar, { top: insets.top + 12 }]}>
          <BackButton />
        </View>

        <Ionicons
          name="images-outline"
          size={48}
          color={colors.textMuted}
          style={styles.emptyIcon}
        />

        <Text style={styles.emptyTitle}>
          No saved photos yet
        </Text>

        <Text style={styles.emptySubtitle}>
          Swipe right on a photo to keep it.
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <View style={styles.headerRow}>
        <BackButton />
        <Text style={styles.title}>
          Saved Photos
        </Text>
      </View>


      <FlatList
        data={savedPhotos}
        numColumns={3}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
        renderItem={({ item, index }) => (
          <Pressable
            style={styles.pressable}
            onPress={() =>
              router.push({
                pathname: "/saved-review",
                params: {
                  index: index.toString(),
                },
              } as any)
            }
          >
            <Image
              source={{ uri: item.uri }}
              style={styles.image}
              contentFit="cover"
            />
          </Pressable>
        )}
      />
    </View>
  );
}