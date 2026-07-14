import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

import * as MediaLibrary from "expo-media-library";
import { Asset } from "expo-media-library";
import { Alert } from "react-native";

import {
  GallerySession,
  createEmptySession,
  loadSession,
  saveSession,
} from "@/services/session/sessionStorage";

import {
  LifetimeStats,
  createEmptyStats,
  loadStats,
  saveStats,
} from "@/services/stats/statsStorage";

type GalleryContextType = {
  photos: Asset[];
  setPhotos: React.Dispatch<React.SetStateAction<Asset[]>>;

  session: GallerySession;
  setSession: React.Dispatch<
    React.SetStateAction<GallerySession>
  >;

  stats: LifetimeStats;
  setStats: React.Dispatch<
    React.SetStateAction<LifetimeStats>
  >;

  loading: boolean;
};

const GalleryContext =
  createContext<GalleryContextType | null>(null);

type Props = {
  children: ReactNode;
};

export function GalleryProvider({
  children,
}: Props) {
  const [photos, setPhotos] = useState<Asset[]>([]);

  const [session, setSession] =
    useState<GallerySession>(
      createEmptySession()
    );

  const [stats, setStats] =
    useState<LifetimeStats>(
      createEmptyStats()
    );

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    initialize();
  }, []);

  useEffect(() => {
    if (!loading) {
      saveSession(session);
    }
  }, [session, loading]);

  useEffect(() => {
    if (!loading) {
      saveStats(stats);
    }
  }, [stats, loading]);

  const initialize = async () => {
    try {
      const permission =
        await MediaLibrary.requestPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Permiso requerido",
          "Necesitamos acceso a tu galería."
        );
        return;
      }

      const result =
        await MediaLibrary.getAssetsAsync({
          mediaType: "photo",
          first: 1000,
        });

      setPhotos(result.assets);

      const savedSession =
        await loadSession();

      const savedStats =
        await loadStats();

      setSession(savedSession);
      setStats(savedStats);
    } finally {
      setLoading(false);
    }
  };

  return (
    <GalleryContext.Provider
      value={{
        photos,
        setPhotos,

        session,
        setSession,

        stats,
        setStats,

        loading,
      }}
    >
      {children}
    </GalleryContext.Provider>
  );
}

export function useGalleryContext() {
  const context =
    useContext(GalleryContext);

  if (!context) {
    throw new Error(
      "useGalleryContext must be used inside GalleryProvider"
    );
  }

  return context;
}