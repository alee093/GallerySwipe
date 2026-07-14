import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { GalleryProvider } from "@/providers/GalleryProvider";

export default function RootLayout() {
  return (
    <GestureHandlerRootView
      style={{ flex: 1 }}
    >
      <SafeAreaProvider>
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