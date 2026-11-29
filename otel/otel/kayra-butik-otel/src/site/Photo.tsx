import Image from "next/image";

// Fotoğraflar public/img/ içinde. Kaynaklar: public/img/CREDITS.md (Unsplash, serbest lisans).
// Konsept çalışmada bunlar "temsilidir": otelin kendi fotoğrafları gelince aynı dosya adlarıyla değiştirilir.

export type PhotoKey =
  | "koy-gunbatimi"
  | "tas-kemer"
  | "oda-deniz"
  | "oda-begonvil"
  | "oda-bahce"
  | "oda-aile"
  | "teras"
  | "havuz"
  | "kahvalti"
  | "aksam-masasi"
  | "hamam"
  | "tas-oda"
  | "koy-havadan"
  | "begonvil"
  | "gumusluk-aksam";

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
