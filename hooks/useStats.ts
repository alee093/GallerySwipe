import { useEffect, useState } from "react";

import {
  LifetimeStats,
  createEmptyStats,
  loadStats,
  saveStats,
} from "@/services/stats/statsStorage";

export function useStats() {
  const [stats, setStats] =
    useState<LifetimeStats>(createEmptyStats());

  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function init() {
      const saved = await loadStats();

      setStats(saved);
      setLoaded(true);
    }

    init();
  }, []);

  useEffect(() => {
    if (!loaded) return;

    saveStats(stats);
  }, [stats, loaded]);

  return {
    stats,
    setStats,
  };
}