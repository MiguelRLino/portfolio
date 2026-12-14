import Image from "next/image";

interface IconProps {
  src: string;
  size?: number;
  className?: string;
}

/** Ícone decorativo: o texto ao lado sempre descreve a ação. */
export const Icon = ({ src, size = 16, className = "" }: IconProps) => (
  <Image src={src} alt="" width={size} height={size} draggable={false} loading="eager" className={`shrink-0 ${className}`} />
);
