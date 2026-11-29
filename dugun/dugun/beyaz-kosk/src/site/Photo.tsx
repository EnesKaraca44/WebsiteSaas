import Image from "next/image";
import type { HallKey } from "./content";

// Fotoğraflar public/img/ içinde. Kaynaklar: public/img/CREDITS.md (Unsplash, serbest lisans).
// Konsept çalışmada bunlar "temsilidir": gerçek salon fotoğrafları gelince aynı adlarla değiştirilir.

export type PhotoKey = "hero-hall" | "glass-hall" | "bosphorus" | "crystal-hall";

// Salon adlarını fotoğraflara bağlar.
export const hallPhoto: Record<HallKey, { name: PhotoKey; position?: string }> = {
  glass: { name: "glass-hall", position: "50% 45%" },
  garden: { name: "bosphorus", position: "45% 60%" },
  crystal: { name: "crystal-hall", position: "50% 50%" },
};

// Kapsayıcı `relative` olmalı ve bir boyutu (aspect-*, h-*) olmalı.
export function Photo({
  name,
  alt,
  sizes = "100vw",
  priority = false,
  className = "",
  position = "center",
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
      src={`/img/${name}.jpg`}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      quality={75}
      className={`object-cover ${className}`}
      style={{ objectPosition: position }}
    />
  );
}
