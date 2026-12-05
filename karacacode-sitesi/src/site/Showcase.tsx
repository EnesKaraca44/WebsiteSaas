"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type ShowcaseItem = { slug: string; name: string; sector: string; desktop: boolean; mobile: boolean; href: string | null };

// Ana sayfa vitrini: örnek siteler bilgisayar ve telefon görünümüyle sırayla gösterilir.
// Üzerine gelince durur; "hareketi azalt" açıksa kendiliğinden dönmez, noktalarla seçilir.
// Gezilebilir kopyası olan sitede "Bu siteyi gez" bağlantısı çıkar (yeni sekmede açılır).
export function Showcase({
  items,
  label,
  choose,
  browse,
  newTab,
}: {
  items: ShowcaseItem[];
  label: string;
  choose: string;
  browse: string;
  newTab: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((n) => (n + 1) % items.length), 4000);
    return () => window.clearInterval(timer);
  }, [paused, items.length]);

  const current = items[index];

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="relative">
        <div className="overflow-hidden rounded-lg border border-line/[0.08] bg-code shadow-[0_8px_32px_-4px_rgba(11,31,58,0.12)]">
          <div className="flex h-9 items-center gap-3 border-b border-line/[0.06] bg-low/80 px-3">
            <span className="flex shrink-0 gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
            </span>
            <span className="truncate text-[12px] text-dim">{current.slug}.karacacode.com</span>
          </div>
          <div className="relative aspect-[16/10] bg-lowest">
            {current.href ? (
              <a href={current.href} target="_blank" rel="noopener" className="absolute inset-0 z-10" aria-label={`${current.name} — ${browse} (${newTab})`} />
            ) : null}
            {items.map((it, n) =>
              it.desktop ? (
                <Image
                  key={it.slug}
                  src={`/works/${it.slug}.jpg`}
                  alt={n === index ? `${it.name} — ${it.sector}` : ""}
                  aria-hidden={n === index ? undefined : true}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  priority={n === 0}
                  className={`object-cover object-top transition-opacity duration-700 ${n === index ? "opacity-100" : "opacity-0"}`}
                />
              ) : null,
            )}
          </div>
        </div>
        {/* Telefon görünümü: aynı sitenin telefondaki hali */}
        <div className="absolute -bottom-6 -right-2 hidden aspect-[390/844] w-[23%] overflow-hidden rounded-[18px] border-[5px] border-[#05080e] bg-lowest shadow-[0_12px_40px_-8px_rgba(11,31,58,0.16)] sm:block md:-right-5">
          {items.map((it, n) =>
            it.mobile ? (
              <Image
                key={it.slug}
                src={`/works/${it.slug}-m.jpg`}
                alt=""
                aria-hidden="true"
                fill
                sizes="160px"
                className={`object-cover object-top transition-opacity duration-700 ${n === index ? "opacity-100" : "opacity-0"}`}
              />
            ) : null,
          )}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-[15px] text-mute">
          <span className="text-dim">{label}:</span> <span className="font-semibold text-ink">{current.name}</span> · {current.sector}
          {current.href ? (
            <a href={current.href} target="_blank" rel="noopener" title={newTab} className="ml-3 inline-flex items-center gap-1 font-semibold text-sky hover:underline">
              {browse}
              <span aria-hidden="true">↗</span>
            </a>
          ) : null}
        </p>
        <div className="flex items-center gap-1.5" role="group" aria-label={choose}>
          {items.map((it, n) => (
            <button
              key={it.slug}
              type="button"
              aria-label={it.name}
              aria-pressed={n === index}
              onClick={() => setIndex(n)}
              className={`h-2.5 rounded-full transition-all ${n === index ? "w-7 bg-sky" : "w-2.5 bg-line/25 hover:bg-line/50"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
