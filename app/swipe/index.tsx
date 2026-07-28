import { useState } from "react";
import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import BaseModal, {
  modalStyles,
} from "@/components/BaseModal/BaseModal";
import SwipeDeck from "@/components/SwipeDeck/SwipeDeck";
import ProgressBar from "@/components/ProgressBar/ProgressBar";
import DeleteButton from "@/components/DeleteButton/DeleteButton";
import UndoButton from "@/components/UndoButton/UndoButton";
import BackButton from "@/components/BackButton/BackButton";

import useGallerySwipe from "@/hooks/useGallerySwipe";
import { colors } from "@/constants/theme";

import { styles } from "./Swipe.styles";

export default function Swipe() {
  const insets = useSafeAreaInsets();

  const {
    loading,
    currentPhoto,
    nextPhoto,

    photos,
    session,

    keep,
    remove,
    undo,

    deleteSelected,
    restartSession,
  } = useGallerySwipe();

  const [showDeleteModal, setShowDeleteModal] =
    useState(false);

  const [showRestartModal, setShowRestartModal] =
    useState(false);

  const [showSuccessModal, setShowSuccessModal] =
    useState(false);

  const [showErrorModal, setShowErrorModal] =
    useState(false);

  const handleDelete = async () => {
    setShowDeleteModal(false);

    const success =
      await deleteSelected();

    if (success) {
      setShowSuccessModal(true);
    } else {
      setShowErrorModal(true);
    }
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { paddingTop: insets.top }]}>
        <View style={styles.backWrapAbsolute}>
          <BackButton />
        </View>

        <Text style={styles.loadingText}>
          Loading photos...
        </Text>
      </View>
    );
  }

  if (
    photos.length > 0 &&
    session.currentIndex >= photos.length
  ) {
    return (
      <View style={[styles.finishContainer, { paddingTop: insets.top }]}>
        <View style={styles.backWrapAbsolute}>
          <BackButton />
        </View>

        <Ionicons
          name="checkmark-circle"
          size={56}
          color={colors.success}
          style={styles.finishIcon}
        />

        <Text style={styles.title}>
          Cleanup complete
        </Text>

        <Text style={styles.info}>
          Photos reviewed: {photos.length}
        </Text>

        <Text style={styles.infoLast}>
          Marked for deletion: {session.photosToDelete.length}
        </Text>

        <DeleteButton
          title={`Delete ${session.photosToDelete.length} photos`}
          variant="danger"
          icon="trash"
          onPress={() =>
            setShowDeleteModal(true)
          }
        />

        <BaseModal
          visible={showDeleteModal}
          title="Delete Photos"
          confirmText="Delete"
          cancelText="Cancel"
          variant="danger"
          onConfirm={handleDelete}
          onCancel={() =>
            setShowDeleteModal(false)
          }
        >
          <Text style={modalStyles.bodyText}>
            Delete{" "}
            {session.photosToDelete.length}{" "}
            selected photos?
          </Text>
        </BaseModal>

        <BaseModal
          visible={showSuccessModal}
          title="Done!"
          confirmText="Close"
          onConfirm={() =>
            setShowSuccessModal(false)
          }
        >
          <Text style={modalStyles.bodyText}>
            Photos deleted successfully.
          </Text>
        </BaseModal>

        <BaseModal
          visible={showErrorModal}
          title="Error"
          confirmText="Close"
          variant="danger"
          onConfirm={() =>
            setShowErrorModal(false)
          }
        >
          <Text style={modalStyles.bodyText}>
            Something went wrong while deleting
            the photos.
          </Text>
        </BaseModal>
      </View>
    );
  }

  if (!currentPhoto) {
    return (
      <View style={[styles.loadingContainer, { paddingTop: insets.top }]}>
        <View style={styles.backWrapAbsolute}>
          <BackButton />
        </View>

        <Text style={styles.loadingText}>
          Loading photos...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <View style={styles.header}>
        <BackButton />

        <Text style={styles.title}>
          GallerySwipe
        </Text>
      </View>

      <ProgressBar
        current={session.currentIndex + 1}
        total={photos.length}
      />

      <SwipeDeck
        key={currentPhoto.id}
        currentUri={currentPhoto.uri}
        nextUri={nextPhoto?.uri}
        positiveText="KEEP"
        negativeText="DELETE"
        onPositive={() =>
          keep(currentPhoto.id)
        }
        onNegative={() =>
          remove(currentPhoto.id)
        }
      />

      <View style={[styles.buttonsContainer, { paddingBottom: insets.bottom + 16 }]}>
        <DeleteButton
          title={`Delete (${session.photosToDelete.length})`}
          variant="danger"
          icon="trash"
          onPress={() =>
            setShowDeleteModal(true)
          }
        />

        <UndoButton
          title="Undo"
          onPress={undo}
        />

        <DeleteButton
          title="Restart"
          variant="secondary"
          icon="refresh"
          onPress={() =>
            setShowRestartModal(true)
          }
        />
      </View>

      <BaseModal
        visible={showDeleteModal}
        title="Delete Photos"
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() =>
          setShowDeleteModal(false)
        }
      >
        <Text style={modalStyles.bodyText}>
          Delete{" "}
          {session.photosToDelete.length} selected
          photos?
        </Text>
      </BaseModal>

      <BaseModal
        visible={showRestartModal}
        title="Restart Session"
        confirmText="Restart"
        cancelText="Cancel"
        variant="danger"
        onConfirm={() => {
          restartSession();
          setShowRestartModal(false);
        }}
        onCancel={() =>
          setShowRestartModal(false)
        }
      >
        <Text style={modalStyles.bodyText}>
          Start reviewing your gallery from the
          beginning?
        </Text>
      </BaseModal>

      <BaseModal
        visible={showSuccessModal}
        title="Done!"
        confirmText="Close"
        onConfirm={() =>
          setShowSuccessModal(false)
        }
      >
        <Text style={modalStyles.bodyText}>
          Photos deleted successfully.
        </Text>
      </BaseModal>

      <BaseModal
        visible={showErrorModal}
        title="Error"
        confirmText="Close"
        variant="danger"
        onConfirm={() =>
          setShowErrorModal(false)
        }
      >
        <Text style={modalStyles.bodyText}>
          Something went wrong while deleting
          the photos.
        </Text>
      </BaseModal>
    </View>
  );
}
