import { create } from "zustand";

/** `null` é a pasta raiz; um texto é o id do projeto em exibição. */
type Location = string | null;

interface ExplorerStore {
  history: Location[];
  index: number;
  navigate: (location: Location) => void;
  back: () => void;
  forward: () => void;
  reset: () => void;
}

export const useExplorerStore = create<ExplorerStore>()((set) => ({
  history: [null],
  index: 0,
  navigate: (location) =>
    set(({ history, index }) => {
      if (history[index] === location) return {};
      return { history: [...history.slice(0, index + 1), location], index: index + 1 };
    }),
  back: () => set(({ index }) => ({ index: Math.max(0, index - 1) })),
  forward: () => set(({ history, index }) => ({ index: Math.min(history.length - 1, index + 1) })),
  reset: () => set({ history: [null], index: 0 }),
}));
