import Image from "next/image";
import { profile } from "@/data/profile";
import { displayName } from "@/lib/site";

interface ProfilePhotoProps {
  /** Largura em pixels. */
  size: number;
  /** Mostra a foto inteira (3:4) em vez do recorte quadrado. */
  portrait?: boolean;
}

export const ProfilePhoto = ({ size, portrait = false }: ProfilePhotoProps) => {
  const height = portrait ? Math.round((size * 4) / 3) : size;

  return (
    <Image
      src={profile.photo}
      alt={`Foto de ${displayName}`}
      width={size}
      height={height}
      sizes={`${size}px`}
      className="photo-frame"
      style={{ width: size, height }}
    />
  );
};
