import Image from "next/image";
import { wallpapers } from "@/data/wallpapers";
import { useSettingsStore } from "@/stores/settings-store";

export const Wallpaper = () => {
  const selected = useSettingsStore((store) => store.wallpaper);
  const src = wallpapers.find(({ id }) => id === selected)?.src;
  if (!src) return null;
  return <Image src={src} alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className="object-cover" draggable={false} />;
};
