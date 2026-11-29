import Image from "next/image";

// Fotoğraflar public/img/ içinde. Kaynaklar: public/img/CREDITS.md (Unsplash, serbest lisans).
// Konsept çalışmada bunlar "temsilidir": gerçek mekân fotoğrafları gelince aynı adlarla değiştirilir.

export type PhotoKey = "sunset-beach" | "shoreline" | "fire-pit" | "bar";

// Masa alanı kartları (Deniz kenarı, Ateş çukuru, Bar) sırasıyla bu fotoğrafları kullanır.
export const areaPhotos: { name: PhotoKey; position?: string }[] = [
  { name: "shoreline", position: "50% 55%" },
  { name: "fire-pit", position: "50% 60%" },
  { name: "bar", position: "55% 50%" },
];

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
