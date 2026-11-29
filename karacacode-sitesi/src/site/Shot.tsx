import Image from "next/image";
import type { Work } from "./works";

// Bir demonun ekran görüntüsü (public/works/<slug>.jpg). Görüntü yoksa
// demonun renkleriyle çizilmiş şematik bir önizleme gösterilir.
export function Shot({
  work,
  has,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority = false,
  mobile = false,
  ratio,
  className = "",
}: {
  work: Work;
  has: boolean;
  sizes?: string;
  priority?: boolean;
  mobile?: boolean;
  ratio?: string; // örn. "aspect-[16/8]": kartta daha basık kırpma
  className?: string;
}) {
  const [bg, accent, ink] = work.colors;
  const box = ratio ?? (mobile ? "aspect-[390/844]" : "aspect-[16/10]");
  if (has) {
    return (
      <div className={`relative ${box} overflow-hidden bg-lowest ${className}`}>
        <Image
          src={`/works/${work.slug}${mobile ? "-m" : ""}.jpg`}
          alt={`${work.name} — ana sayfa önizlemesi`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top"
        />
      </div>
    );
  }
  return (
    <div className={`relative ${box} overflow-hidden ${className}`} style={{ background: bg, color: ink }} role="img" aria-label={`${work.name} — şematik önizleme`}>
      <div className="flex h-full flex-col p-[6%]">
        <div className="flex items-center justify-between">
          <span className="h-2 w-14 rounded-full" style={{ background: ink, opacity: 0.8 }} />
          <span className="flex gap-2">
            <span className="h-1.5 w-6 rounded-full" style={{ background: ink, opacity: 0.3 }} />
            <span className="h-1.5 w-6 rounded-full" style={{ background: ink, opacity: 0.3 }} />
            <span className="h-1.5 w-8 rounded-full" style={{ background: accent }} />
          </span>
        </div>
        <div className="mt-auto max-w-[70%]">
          <p className="font-display text-lg font-bold leading-tight md:text-2xl">{work.name}</p>
          <span className="mt-3 block h-1.5 w-16 rounded-full" style={{ background: accent }} />
          <span className="mt-4 inline-block rounded px-3 py-1.5 text-[10px] font-bold" style={{ background: accent, color: bg }}>
            ●●●●
          </span>
        </div>
        <div className="mt-[6%] grid grid-cols-3 gap-2">
          <span className="h-8 rounded" style={{ background: accent, opacity: 0.25 }} />
          <span className="h-8 rounded" style={{ background: ink, opacity: 0.1 }} />
          <span className="h-8 rounded" style={{ background: ink, opacity: 0.1 }} />
        </div>
      </div>
    </div>
  );
}
