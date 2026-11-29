import Image from "next/image";

// Fotoğraflar ve 3D konsept görseller public/img/ içinde; kaynaklar CREDITS.md dosyasında.
// İnsan, hasta veya gerçek tedavi sonucu gösterilmez; konsept görseller temsili olarak etiketlenir.
// Kliniğin kendi fotoğrafları gelince mekân görselleri aynı dosya adlarıyla değiştirilebilir.

export type PhotoKey =
  | "bekleme-gunes"
  | "bekleme"
  | "muayene"
  | "unite"
  | "fircalar"
  | "moda-tramvay"
  | "hero"
  | "service-exam"
  | "service-restorative"
  | "service-pediatric"
  | "service-aesthetic"
  | "service-implant"
  | "service-urgent";

const sources: Record<PhotoKey, string> = {
  "bekleme-gunes": "/img/bekleme-gunes.jpg",
  bekleme: "/img/bekleme.jpg",
  muayene: "/img/muayene.jpg",
  unite: "/img/unite.jpg",
  fircalar: "/img/fircalar.jpg",
  "moda-tramvay": "/img/moda-tramvay.jpg",
  hero: "/img/defne-hero-v1.webp",
  "service-exam": "/img/defne-service-exam-v1.webp",
  "service-restorative": "/img/defne-service-restorative-v1.webp",
  "service-pediatric": "/img/defne-service-pediatric-v1.webp",
  "service-aesthetic": "/img/defne-service-aesthetic-v1.webp",
  "service-implant": "/img/defne-service-implant-v1.webp",
  "service-urgent": "/img/defne-service-urgent-v1.webp",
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
