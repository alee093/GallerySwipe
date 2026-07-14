import AsyncStorage from "@react-native-async-storage/async-storage";

const STATS_KEY = "@gallerySwipe_stats";

export type LifetimeStats = {
  totalPhotosDeleted: number;
  totalBytesRecovered: number;
  totalCleaningSessions: number;
};

export const createEmptyStats = (): LifetimeStats => ({
  totalPhotosDeleted: 0,
  totalBytesRecovered: 0,
  totalCleaningSessions: 0,
});

export async function loadStats(): Promise<LifetimeStats> {
  try {
    const json = await AsyncStorage.getItem(STATS_KEY);

    if (!json) {
      return createEmptyStats();
    }

    return JSON.parse(json);
  } catch {
    return createEmptyStats();
  }
}

export async function saveStats(stats: LifetimeStats) {
  await AsyncStorage.setItem(
    STATS_KEY,
    JSON.stringify(stats)
  );
}

export function resetStats() {
    return createEmptyStats();
}