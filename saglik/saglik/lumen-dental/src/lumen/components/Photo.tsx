import Image from "next/image";

// Klinik fotoğrafları ve 3D görsel konseptleri public/img/ içinde.
// Konsept görseller temsili olup gerçek hasta veya tedavi sonucu değildir.

export type PhotoKey =
  | "klinik"
  | "unite"
  | "bekleme"
  | "oda"
  | "hero"
  | "implant"
  | "smile"
  | "whitening"
  | "aligner"
  | "filling"
  | "compareBefore"
  | "compareAfter";

const sources: Record<PhotoKey, string> = {
  klinik: "/img/klinik.jpg",
  unite: "/img/unite.jpg",
  bekleme: "/img/bekleme.jpg",
  oda: "/img/oda.jpg",
  hero: "/img/lumen-hero-v1.webp",
  implant: "/img/lumen-implant-v1.webp",
  smile: "/img/lumen-smile-v1.webp",
  whitening: "/img/lumen-whitening-v1.webp",
  aligner: "/img/lumen-aligner-v1.webp",
  filling: "/img/lumen-filling-v1.webp",
  compareBefore: "/img/lumen-compare-before-v1.webp",
  compareAfter: "/img/lumen-compare-after-v1.webp",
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
      src={sources[name]}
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
