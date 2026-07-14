import AsyncStorage from "@react-native-async-storage/async-storage";

const SESSION_KEY = "galleryswipe-session";

export type HistoryEntry = {
  currentIndex: number;
  photosToDelete: string[];
  keptPhotos: string[];
};

export type GallerySession = {
  currentIndex: number;
  photosToDelete: string[];
  keptPhotos: string[];
  history: HistoryEntry[];
};

export const createEmptySession = (): GallerySession => ({
  currentIndex: 0,
  photosToDelete: [],
  keptPhotos: [],
  history: [],
});

export async function saveSession(
  session: GallerySession
): Promise<void> {
  try {

    await AsyncStorage.setItem(
      SESSION_KEY,
      JSON.stringify(session)
    );
  } catch (error) {
    console.error("Error saving session:", error);
  }
}

export async function loadSession(): Promise<GallerySession> {
  try {
    const data = await AsyncStorage.getItem(SESSION_KEY);

    if (!data) {
      return createEmptySession();
    }

    return JSON.parse(data);
  } catch (error) {
    console.error(error);
    return createEmptySession();
  }
}

export async function clearSession(): Promise<void> {
  try {
    await AsyncStorage.removeItem(SESSION_KEY);
  } catch (error) {
    console.error("Error clearing session:", error);
  }
}