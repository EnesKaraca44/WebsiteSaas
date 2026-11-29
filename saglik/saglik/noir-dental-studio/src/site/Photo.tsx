import Image from "next/image";

// Konsept görseller public/img/ içinde. Hasta, yüz ya da "önce / sonra" sonucu içermez.

export type PhotoKey = "hero" | "reception" | "operatory" | "smile" | "smileBefore" | "smileAfter" | "implant" | "filling" | "whitening";
const photos: Record<PhotoKey, string> = {
  hero: "/img/noir-hero-v2.webp",
  reception: "/img/noir-reception-v2.webp",
  operatory: "/img/noir-treatment-v2.webp",
  smile: "/img/noir-smile-concept-v1.webp",
  smileBefore: "/img/noir-compare-before-v2.webp",
  smileAfter: "/img/noir-compare-after-v2.webp",
  implant: "/img/noir-implant-v1.webp",
  filling: "/img/noir-filling-v1.webp",
  whitening: "/img/noir-whitening-v1.webp",
};

// Kapsayıcı `relative` olmalı ve bir boyutu (aspect-*, h-*) olmalı.
export function Photo({
  name,
  alt,
  sizes = "100vw",
  priority = false,
  className = "",
  position,
}: {
  name: PhotoKey;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  position?: string; // object-position, örn "50% 30%"
}) {
  return (
    <Image
      src={photos[name]}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      quality={75}
      className={`object-cover ${className}`}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
