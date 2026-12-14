import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { WallpaperId } from "@/data/wallpapers";

interface Preferences {
  wallpaper: WallpaperId;
  reduceMotion: boolean;
  welcomeDismissed: boolean;
}

interface SettingsStore extends Preferences {
  /** Verdadeiro depois que o LocalStorage foi lido. */
  hydrated: boolean;
  setWallpaper: (wallpaper: WallpaperId) => void;
  setReduceMotion: (reduceMotion: boolean) => void;
  setWelcomeDismissed: (dismissed: boolean) => void;
  reset: () => void;
}

const defaults: Preferences = { wallpaper: "colinas", reduceMotion: false, welcomeDismissed: false };

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      ...defaults,
      hydrated: false,
      setWallpaper: (wallpaper) => set({ wallpaper }),
      setReduceMotion: (reduceMotion) => set({ reduceMotion }),
      setWelcomeDismissed: (welcomeDismissed) => set({ welcomeDismissed }),
      reset: () => set(defaults),
    }),
    {
      name: "portfolio-xp:preferencias",
      version: 3,
      // Preferências antigas podem apontar para um fundo que não existe mais: volta ao padrão e mantém o resto.
      migrate: (saved) => ({ ...defaults, ...(saved as Partial<Preferences>), wallpaper: defaults.wallpaper }),
      // A leitura acontece após a montagem, para o HTML do servidor coincidir com o do cliente.
      skipHydration: true,
      partialize: ({ wallpaper, reduceMotion, welcomeDismissed }) => ({ wallpaper, reduceMotion, welcomeDismissed }),
    },
  ),
);

export const loadSettings = async () => {
  await useSettingsStore.persist.rehydrate();
  useSettingsStore.setState({ hydrated: true });
};
