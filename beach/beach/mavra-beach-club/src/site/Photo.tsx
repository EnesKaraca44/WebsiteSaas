import Image from "next/image";

// Fotoğraflar public/img/ içinde. Kaynaklar: public/img/CREDITS.md (Unsplash, serbest lisans).
// Konsept çalışmada bunlar "temsilidir": gerçek plaj fotoğrafları gelince aynı adlarla değiştirilir.

export type PhotoKey = "beach-aerial" | "sunbeds" | "cabana" | "vip-cabana" | "sunset-party";

// Yer tiplerini fotoğraflara bağlar.
export const spotPhoto: Record<"sunbed" | "cabana" | "vip", { name: PhotoKey; position?: string }> = {
  sunbed: { name: "sunbeds", position: "50% 60%" },
  cabana: { name: "cabana", position: "50% 55%" },
  vip: { name: "vip-cabana", position: "40% 60%" },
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

// Kart görseli: sağ altta "Görseller temsilidir." notu.
export function PhotoTile({
  name,
  label,
  badge,
  position,
  className = "",
  sizes = "(min-width: 768px) 33vw, 100vw",
}: {
  name: PhotoKey;
  label: string;
  badge?: string;
  position?: string;
  className?: string;
  sizes?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-foam ${className}`}>
      <Photo name={name} alt={label} sizes={sizes} position={position} />
      {badge ? <span className="absolute bottom-2 right-2 rounded bg-deep/70 px-2 py-0.5 text-[11px] text-shell">{badge}</span> : null}
    </div>
  );
}
