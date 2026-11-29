import Image from "next/image";

// Fotoğraflar public/img/ içinde. Kaynaklar: public/img/CREDITS.md (Unsplash, serbest lisans).
// Konsept çalışmada bunlar "temsilidir": gerçek proje görselleri gelince aynı adlarla değiştirilir.

export type PhotoKey =
  | "santiye-iskele"
  | "vinc-panel"
  | "saha-ekibi"
  | "cam-cephe"
  | "genel-merkez"
  | "ticari-cephe"
  | "kentsel-havadan"
  | "anahtar"
  | "proje-nara"
  | "proje-vertika"
  | "proje-park-avlu";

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
