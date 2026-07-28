import { View, Text } from "react-native";
import { useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import BaseModal, {
  modalStyles,
} from "@/components/BaseModal/BaseModal";

import BackButton from "@/components/BackButton/BackButton";
import SettingsItem from "@/components/SettingsItem/SettingsItem";
import useSettings from "@/hooks/useSettings";

import { styles } from "./Settings.styles";

export default function Settings() {
  const {
    resetSession,
    resetLifetimeStats,
  } = useSettings();

  const insets = useSafeAreaInsets();

  const [showAbout, setShowAbout] = useState(false);
  const [showResetSession, setShowResetSession] =
  useState(false);
  const [showResetStats, setShowResetStats] =
  useState(false);

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 24 }]}>
      <View style={styles.topBar}>
        <BackButton />
        <Text style={styles.title}>
          Settings
        </Text>
      </View>


      <SettingsItem
        icon="refresh"
        title="Reset Session"
        subtitle="Start swiping from the beginning."
        onPress={() => setShowResetSession(true)}
      />

      <SettingsItem
        icon="stats-chart"
        title="Reset Lifetime Stats"
        subtitle="Clear all lifetime statistics."
        onPress={() => setShowResetStats(true)}
      />

      <SettingsItem
        icon="information-circle"
        title="About GallerySwipe"
        subtitle="Version 1.0.0"
        onPress={() => setShowAbout(true)}
      />

      <BaseModal
        visible={showAbout}
        title="About GallerySwipe"
        confirmText="Close"
        onConfirm={() => setShowAbout(false)}
        onCancel={() => setShowAbout(false)}
      >
        <Text style={modalStyles.titleText}>
          Version 1.0.0
        </Text>

        <Text style={modalStyles.bodyText}>
          Built with React Native & Expo.
        </Text>

        <Text style={modalStyles.captionText}>
          Developed by{"\n"}
          Alejandro Baran
        </Text>
      </BaseModal>

      <BaseModal
        visible={showResetSession}
        title="Reset Session"
        confirmText="Reset"
        cancelText="Cancel"
        variant="danger"
        onConfirm={() => {
          resetSession();
          setShowResetSession(false);
        }}
        onCancel={() => setShowResetSession(false)}
      >
        <Text style={modalStyles.bodyText}>
          Start reviewing your gallery from the beginning?
        </Text>
      </BaseModal>
      <BaseModal
        visible={showResetStats}
        title="Reset Lifetime Stats"
        confirmText="Reset"
        cancelText="Cancel"
        variant="danger"
        onConfirm={() => {
          resetLifetimeStats();
          setShowResetStats(false);
        }}
        onCancel={() => setShowResetStats(false)}
      >
        <Text style={modalStyles.bodyText}>
          This action cannot be undone.
        </Text>
      </BaseModal>
    </View>
  );
}