import { Alert } from "react-native";

import { useGalleryContext } from "@/providers/GalleryProvider";

import {
  createEmptySession,
} from "@/services/session/sessionStorage";

import {
  createEmptyStats,
} from "@/services/stats/statsStorage";

export default function useSettings() {
  const {
    setSession,
    setStats,
  } = useGalleryContext();

  const resetSession = () => {
    setSession(createEmptySession());
  };

  const resetLifetimeStats = () => {
    setStats(createEmptyStats());
  };

  return {
    resetSession,
    resetLifetimeStats,
  };
}