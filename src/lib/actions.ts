import { useExplorerStore } from "@/stores/explorer-store";
import { useSettingsStore } from "@/stores/settings-store";
import { useWindowStore } from "@/stores/window-store";
import type { AppId } from "@/types";

const isOpen = (id: AppId) => useWindowStore.getState().windows.some((item) => item.id === id);

/** Abre um aplicativo ou traz para frente a janela que já existe. O balão de boas-vindas já cumpriu seu papel. */
export const openApp = (id: AppId) => {
  if (id === "projects" && !isOpen(id)) useExplorerStore.getState().reset();
  useSettingsStore.getState().setWelcomeDismissed(true);
  useWindowStore.getState().open(id);
};

export const openProjectDetails = (projectId: string) => {
  openApp("projects");
  useExplorerStore.getState().navigate(projectId);
};

/** Fecha a janela e, se não sobrar outra ativa, devolve o foco ao ícone que a abriu. */
export const closeWindow = (id: AppId) => {
  useWindowStore.getState().close(id);
  if (useWindowStore.getState().activeId) return;
  const opener =
    document.querySelector<HTMLElement>(`[data-app-icon="${id}"]`) ?? document.querySelector<HTMLElement>(".start-button");
  opener?.focus({ preventScroll: true });
};
