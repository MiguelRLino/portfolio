export const DESKTOP_AREA_ID = "desktop-area";

export interface Size {
  width: number;
  height: number;
}

/** Espaço livre para janelas, sem a barra de tarefas. */
export const getDesktopSize = (): Size => {
  const area = document.getElementById(DESKTOP_AREA_ID);
  return { width: area?.clientWidth ?? window.innerWidth, height: area?.clientHeight ?? window.innerHeight };
};
