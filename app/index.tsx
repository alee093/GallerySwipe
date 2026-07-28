import { View, Text, ScrollView } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useGalleryContext } from "@/providers/GalleryProvider";

import HomeCard from "../components/HomeCard/HomeCard";
import LifetimeStats from "../components/LifetimeStats/LifetimeStats";
import { colors } from "@/constants/theme";
import { styles } from "./Home.styles";

export default function Home() {
  const { session, photos } = useGalleryContext();
  const insets = useSafeAreaInsets();

  const reviewed =session.currentIndex;
  const total = photos.length;

  const savedCount = session.keptPhotos.length;
  const pendingDelete = session.photosToDelete.length;
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        paddingTop: insets.top + 40,
        paddingBottom: insets.bottom + 24,
        paddingHorizontal: 24,
      }}
    >
      <Text style={styles.logo}>
        Gallery<Text style={{ color: colors.accent }}>Swipe</Text>
      </Text>


      <LifetimeStats />

      <HomeCard
        icon="play"
        title="Continue Swiping"
        subtitle={`${reviewed} / ${total} photos reviewed`}
        onPress={() => router.push("/swipe")}
      />

      <HomeCard
        icon="images"
        title="Saved Photos"
        subtitle={`${savedCount} saved photos`}
        onPress={() => router.push("/saved")}
      />
      <HomeCard
        icon="settings"
        title="Settings"
        subtitle="Preferences and app options"
        onPress={() => router.push("/settings" as any)}
      />
    </ScrollView>
  );
}