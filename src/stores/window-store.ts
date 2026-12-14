import { create } from "zustand";
import { apps } from "@/data/apps";
import { getDesktopSize, type Size } from "@/lib/desktop";
import type { AppId } from "@/types";

export interface WindowState {
  id: AppId;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  minimized: boolean;
  maximized: boolean;
}

type WindowBounds = Partial<Pick<WindowState, "x" | "y" | "width" | "height">>;

interface WindowStore {
  /** Em ordem de abertura, a mesma da barra de tarefas. */
  windows: WindowState[];
  activeId: AppId | null;
  open: (id: AppId) => void;
  close: (id: AppId) => void;
  closeAll: () => void;
  focus: (id: AppId) => void;
  blur: () => void;
  minimize: (id: AppId) => void;
  toggleMaximize: (id: AppId) => void;
  setBounds: (id: AppId, bounds: WindowBounds) => void;
  /** Mantém as janelas visíveis quando o navegador é redimensionado. */
  fitTo: (desktop: Size) => void;
}

const CASCADE_STEP = 28;
const CASCADE_LENGTH = 6;

const clamp = (value: number, max: number) => Math.max(0, Math.min(value, max));

const fit = (item: WindowState, desktop: Size): WindowState => {
  const width = Math.min(item.width, desktop.width);
  const height = Math.min(item.height, desktop.height);
  return { ...item, width, height, x: clamp(item.x, desktop.width - width), y: clamp(item.y, desktop.height - height) };
};

const createWindow = (id: AppId, index: number, zIndex: number): WindowState => {
  const { width, height } = apps[id];
  const desktop = getDesktopSize();
  const offset = (index % CASCADE_LENGTH) * CASCADE_STEP;
  const centered = {
    x: Math.round((desktop.width - width) / 2) - 40 + offset,
    y: Math.round((desktop.height - height) / 3) - 20 + offset,
  };
  return fit({ id, width, height, zIndex, minimized: false, maximized: false, ...centered }, desktop);
};

const topZIndex = (windows: WindowState[]) => Math.max(0, ...windows.map((item) => item.zIndex));

const topWindowId = (windows: WindowState[]) =>
  windows.filter((item) => !item.minimized).sort((a, b) => b.zIndex - a.zIndex)[0]?.id ?? null;

const update = (windows: WindowState[], id: AppId, changes: Partial<WindowState>) =>
  windows.map((item) => (item.id === id ? { ...item, ...changes } : item));

export const useWindowStore = create<WindowStore>()((set, get) => ({
  windows: [],
  activeId: null,

  open: (id) => {
    const { windows, focus } = get();
    if (windows.some((item) => item.id === id)) return focus(id);
    set({ windows: [...windows, createWindow(id, windows.length, topZIndex(windows) + 1)], activeId: id });
  },

  close: (id) =>
    set(({ windows }) => {
      const remaining = windows.filter((item) => item.id !== id);
      return { windows: remaining, activeId: topWindowId(remaining) };
    }),

  closeAll: () => set({ windows: [], activeId: null }),

  focus: (id) =>
    set(({ windows, activeId }) => {
      const target = windows.find((item) => item.id === id);
      if (!target || (activeId === id && !target.minimized)) return {};
      return { windows: update(windows, id, { minimized: false, zIndex: topZIndex(windows) + 1 }), activeId: id };
    }),

  blur: () => set({ activeId: null }),

  minimize: (id) =>
    set(({ windows }) => {
      const next = update(windows, id, { minimized: true });
      return { windows: next, activeId: topWindowId(next) };
    }),

  toggleMaximize: (id) =>
    set(({ windows }) => ({
      windows: windows.map((item) => (item.id === id ? { ...item, maximized: !item.maximized } : item)),
    })),

  setBounds: (id, bounds) => set(({ windows }) => ({ windows: update(windows, id, bounds) })),

  fitTo: (desktop) => set(({ windows }) => ({ windows: windows.map((item) => fit(item, desktop)) })),
}));
