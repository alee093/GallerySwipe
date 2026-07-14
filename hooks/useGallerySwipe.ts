import * as MediaLibrary from "expo-media-library";

import { useGalleryContext } from "@/providers/GalleryProvider";

export default function useGallerySwipe() {
  const {
    photos,
    setPhotos,
    session,
    setSession,
    loading,
    setStats,
  } = useGalleryContext();

  const currentPhoto =
    photos[session.currentIndex];

  const nextPhoto =
    photos[session.currentIndex + 1];

  const keep = (photoId: string) => {
    setSession((prev) => ({
      currentIndex: prev.currentIndex + 1,

      keptPhotos: [...prev.keptPhotos, photoId],

      photosToDelete: prev.photosToDelete,

      history: [
        ...prev.history,
        {
          currentIndex: prev.currentIndex,
          keptPhotos: [...prev.keptPhotos],
          photosToDelete: [...prev.photosToDelete],
        },
      ],
    }));
  };

  const remove = (photoId: string) => {
    setSession((prev) => ({
      currentIndex: prev.currentIndex + 1,

      keptPhotos: prev.keptPhotos,

      photosToDelete: [
        ...prev.photosToDelete,
        photoId,
      ],

      history: [
        ...prev.history,
        {
          currentIndex: prev.currentIndex,
          keptPhotos: [...prev.keptPhotos],
          photosToDelete: [...prev.photosToDelete],
        },
      ],
    }));
  };

  const undo = () => {
    if (session.history.length === 0)
      return;

    const previous =
      session.history[
        session.history.length - 1
      ];

    setSession({
      currentIndex:
        previous.currentIndex,

      keptPhotos:
        previous.keptPhotos,

      photosToDelete:
        previous.photosToDelete,

      history:
        session.history.slice(0, -1),
    });
  };

  const restartSession = () => {
    setSession({
      currentIndex: 0,
      keptPhotos: [],
      photosToDelete: [],
      history: [],
    });
  };

  const deleteSelected = async () => {
    try {
      const ids =
        session.photosToDelete;

      await MediaLibrary.deleteAssetsAsync(
        ids
      );

      setStats((prev) => ({
        totalPhotosDeleted:
          prev.totalPhotosDeleted +
          ids.length,

        totalBytesRecovered:
          prev.totalBytesRecovered,

        totalCleaningSessions:
          prev.totalCleaningSessions + 1,
      }));

      const removedBeforeCurrent =
        photos.filter(
          (photo, index) =>
            index <
              session.currentIndex &&
            ids.includes(photo.id)
        ).length;

      setPhotos((prev) =>
        prev.filter(
          (photo) =>
            !ids.includes(photo.id)
        )
      );

      setSession((prev) => ({
        ...prev,

        currentIndex: Math.max(
          0,
          prev.currentIndex -
            removedBeforeCurrent
        ),

        photosToDelete: [],

        keptPhotos:
          prev.keptPhotos.filter(
            (id) =>
              !ids.includes(id)
          ),
      }));

      return true;
    } catch (error) {
      console.log(error);

      return false;
    }
  };

  return {
    loading,

    photos,
    session,

    currentPhoto,
    nextPhoto,

    keep,
    remove,
    undo,

    restartSession,
    deleteSelected,
  };
}