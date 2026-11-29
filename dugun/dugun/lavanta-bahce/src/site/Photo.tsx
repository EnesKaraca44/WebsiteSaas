import Image from "next/image";
import type { ArtVariant } from "./content";

// Fotoğraflar public/img/ içinde. Kaynaklar: public/img/CREDITS.md (Unsplash, serbest lisans).
// Konsept çalışmada bunlar "temsilidir": gerçek mekân fotoğrafları gelince aynı adlarla değiştirilir.

export type PhotoKey = "hero-lights" | "lavender-field" | "long-table" | "olive-grove" | "stone-courtyard" | "floral";

// İçerikteki görsel adlarını gerçek fotoğraflara bağlar.
export const photoFor: Record<ArtVariant, { name: PhotoKey; position?: string }> = {
  field: { name: "lavender-field", position: "50% 60%" },
  table: { name: "long-table", position: "55% 50%" },
  hall: { name: "olive-grove", position: "40% 50%" },
  flowers: { name: "floral", position: "50% 50%" },
  lights: { name: "hero-lights", position: "50% 50%" },
  arch: { name: "stone-courtyard", position: "45% 50%" },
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

// Kart görseli: kemerli ya da köşeli çerçeve, sağ altta "Görseller temsilidir." notu.
export function PhotoTile({
  variant,
  label,
  badge,
  className = "",
  sizes = "(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw",
}: {
  variant: ArtVariant;
  label: string;
  badge?: string;
  className?: string;
  sizes?: string;
}) {
  const p = photoFor[variant];
  return (
    <div className={`relative overflow-hidden bg-lilac ${className}`}>
      <Photo name={p.name} alt={label} sizes={sizes} position={p.position} />
      {badge ? <span className="absolute bottom-2 right-2 rounded bg-plum/75 px-2 py-0.5 text-[11px] text-cream">{badge}</span> : null}
    </div>
  );
}
