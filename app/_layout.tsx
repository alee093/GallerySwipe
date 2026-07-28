import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { SystemBars } from "react-native-edge-to-edge";

import { GalleryProvider } from "@/providers/GalleryProvider";

export default function RootLayout() {
  return (
    <GestureHandlerRootView
      style={{ flex: 1 }}
    >
      <SafeAreaProvider>
        <SystemBars style="light" />

        <GalleryProvider>
          <Stack
            screenOptions={{
              headerShown: false,
            }}
          />
        </GalleryProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}