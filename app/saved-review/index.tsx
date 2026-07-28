import { useLocalSearchParams, router } from "expo-router";
import { View, Text } from "react-native";
import { useMemo, useState, useEffect } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import SwipeDeck from "@/components/SwipeDeck/SwipeDeck";
import BackButton from "@/components/BackButton/BackButton";
import { useGalleryContext } from "@/providers/GalleryProvider";

import { styles } from "./SavedReview.styles";

export default function SavedReview() {
  const { index } = useLocalSearchParams();
  const insets = useSafeAreaInsets();

  const {
    photos,
    session,
    setSession,
  } = useGalleryContext();

  const initialSavedPhotos = useMemo(() => {
    const keptIds = new Set(session.keptPhotos);

    return photos.filter((photo) =>
      keptIds.has(photo.id)
    );
  }, []);

  const [savedPhotos, setSavedPhotos] = useState(
    initialSavedPhotos
  );

  const [currentIndex, setCurrentIndex] = useState(
    Number(index ?? 0)
  );
  useEffect(() => {
    if (
      currentIndex >= savedPhotos.length &&
      savedPhotos.length > 0
    ) {
      setCurrentIndex(savedPhotos.length - 1);
    }
  }, [savedPhotos, currentIndex]);

  const currentPhoto = savedPhotos[currentIndex];
  const nextPhoto = savedPhotos[currentIndex + 1];

  useEffect(() => {
    if (savedPhotos.length === 0) {
      router.back();
    }
  }, [savedPhotos]);

  if (!currentPhoto) {
    router.back();
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={[styles.backWrap, { top: insets.top + 12 }]}>
        <BackButton />
      </View>

      <Text style={[styles.counter, { top: insets.top + 20 }]}>
        {currentIndex + 1} / {savedPhotos.length}
      </Text>

      <SwipeDeck
        key={currentPhoto.id}
        currentUri={currentPhoto.uri}
        nextUri={nextPhoto?.uri}
        positiveText="KEEP"
        negativeText="DELETE"
        onPositive={() => {
          setCurrentIndex((prev) => prev + 1);
        }}
        onNegative={() => {
          setSession((prev) => ({
            ...prev,
            keptPhotos: prev.keptPhotos.filter(
              (id) => id !== currentPhoto.id
            ),
            photosToDelete: [
              ...prev.photosToDelete,
              currentPhoto.id,
            ],
          }));

          setSavedPhotos((prev) =>
            prev.filter(
              (photo) => photo.id !== currentPhoto.id
            )
          );
        }}
      />
    </View>
  );
}