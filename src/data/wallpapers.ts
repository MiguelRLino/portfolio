export const wallpapers = [
  { id: "colinas", name: "Colinas", src: "/wallpapers/colinas.webp" },
  { id: "entardecer", name: "Entardecer", src: "/wallpapers/entardecer.webp" },
  { id: "azul", name: "(Nenhum)", src: null },
] as const;

export type WallpaperId = (typeof wallpapers)[number]["id"];
