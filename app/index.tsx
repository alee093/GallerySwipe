import { Text, View, Alert } from "react-native";
import { useEffect, useState } from "react";
import * as MediaLibrary from "expo-media-library";
import { Asset } from "expo-media-library";

import SwipeDeck from "../components/SwipeDeck/SwipeDeck";
import { styles } from "./Home.styles";
import AppButton from "../components/AppButton/AppButton";

export default function Index() {
  const [photos, setPhotos] = useState<Asset[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [photosToDelete, setPhotosToDelete] = useState<string[]>([]);

  const currentPhoto = photos[currentIndex];
  const nextPhoto = photos[currentIndex + 1];

  useEffect(() => {
    loadPhotos();
  }, []);

  const loadPhotos = async () => {
    const permission =
      await MediaLibrary.requestPermissionsAsync();

    if (!permission.granted) {
      alert("Necesitamos permiso");
      return;
    }

    const result =
      await MediaLibrary.getAssetsAsync({
        mediaType: "photo",
        first: 1000,
      });

    setPhotos(result.assets);
  };

  const deletePhotos = async () => {
    if (photosToDelete.length === 0) {
      Alert.alert(
        "No hay fotos",
        "No marcaste ninguna foto para borrar."
      );
      return;
    }

    Alert.alert(
      "Eliminar fotos",
      `¿Seguro que querés eliminar ${photosToDelete.length} fotos?`,
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: async () => {
            try {
              await MediaLibrary.deleteAssetsAsync(
                photosToDelete
              );

              setPhotosToDelete([]);

              Alert.alert(
                "¡Listo!",
                "Las fotos fueron eliminadas."
              );
            } catch (error) {
              Alert.alert(
                "Error",
                "No se pudieron eliminar las fotos."
              );

              console.log(error);
            }
          },
        },
      ]
    );
  };

  if (
    photos.length > 0 &&
    currentIndex >= photos.length
  ) {
    return (
      <View style={styles.finishContainer}>
        <Text style={styles.title}>
          🎉 Limpieza terminada
        </Text>

        <Text style={styles.info}>
          Fotos revisadas: {photos.length}
        </Text>

        <Text style={styles.infoLast}>
          Marcadas para borrar: {photosToDelete.length}
        </Text>
      </View>
    );
  }

  if (!currentPhoto) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>
          Cargando fotos...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <SwipeDeck
        key={currentPhoto.id}
        currentUri={currentPhoto.uri}
        nextUri={nextPhoto?.uri}
        onKeep={() => {
          setCurrentIndex((prev) => prev + 1);
        }}
        onDelete={() => {
          setPhotosToDelete((prev) => [
            ...prev,
            currentPhoto.id,
          ]);

          setCurrentIndex((prev) => prev + 1);
        }}
      />
              <AppButton
          title={`🗑 Eliminar ${photosToDelete.length} fotos`}
          variant="danger"
          onPress={deletePhotos}
        />
    </View>
  );
}