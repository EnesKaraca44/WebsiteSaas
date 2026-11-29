import Image from "next/image";

// Fotoğraflar public/img/ içinde. Kaynaklar: public/img/CREDITS.md (Unsplash, serbest lisans).
// Hepsi mekân ve ekipman fotoğrafıdır: hasta, yüz ya da "önce / sonra" sonucu YOK (sağlık reklamı kuralları).
// Konsept çalışmada bunlar "temsilidir": kliniğin kendi fotoğrafları gelince aynı adlarla değiştirilir.

export type PhotoKey = "bekleme-gunes" | "bekleme" | "muayene" | "unite" | "fircalar" | "moda-tramvay";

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
