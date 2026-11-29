import Image from "next/image";

// Fotoğraflar public/img/ içinde. Kaynaklar: public/img/CREDITS.md (Unsplash, serbest lisans).
// Konsept çalışmada bunlar "temsilidir": restoranın kendi fotoğrafları gelince aynı dosya adlarıyla değiştirilir.

export type PhotoKey =
  | "hero"
  | "tomahawk"
  | "izgara-ates"
  | "ribeye"
  | "bonfile"
  | "kesim"
  | "mermer-et"
  | "mutfak"
  | "sos"
  | "salon"
  | "ozel-salon"
  | "sarap"
  | "tatli"
  | "kokteyl"
  | "koz";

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
      src={`/img/${name}.jpg`}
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
