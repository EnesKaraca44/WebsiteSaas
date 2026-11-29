"use client";

import { useState } from "react";
import { demoUrl, works, type SectorKey, type StyleKey, type Work } from "./works";
import type { Texts } from "./content";

// Telefon çerçevesi içinde bir demonun şematik önizlemesi (gerçek ekran kaydı gelene kadar).
export function PhonePreview({ work }: { work: Work }) {
  const [bg, accent, ink] = work.colors;
  return (
    <div className="phone mx-auto w-36 shrink-0">
      <div className="flex aspect-[9/17] flex-col justify-between p-3" style={{ background: bg, color: ink }}>
        <div className="flex items-center justify-between">
          <span className="h-2 w-8 rounded-full" style={{ background: ink, opacity: 0.8 }} />
          <span className="h-2 w-2 rounded-full" style={{ background: accent }} />
        </div>
        <div>
          <p className="font-display text-[15px] font-extrabold leading-tight">{work.name}</p>
          <span className="mt-2 block h-1.5 w-10 rounded-full" style={{ background: accent }} />
          <span className="mt-3 inline-block rounded-full px-2.5 py-1 text-[8px] font-bold" style={{ background: accent, color: bg }}>
            ●●●
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <span className="h-7 rounded-md" style={{ background: accent, opacity: 0.25 }} />
          <span className="h-7 rounded-md" style={{ background: ink, opacity: 0.12 }} />
        </div>
      </div>
    </div>
  );
}

type Props = {
  t: Texts["works"];
  sectorNames: Record<SectorKey, string>;
  limit?: number;
  filters?: boolean;
  mainOnly?: boolean; // Sadece ana demolar (ana sayfada öne çıkanlar)
};

export function Portfolio({ t, sectorNames, limit, filters = true, mainOnly = false }: Props) {
  const [sector, setSector] = useState<SectorKey | "all">("all");
  const [style, setStyle] = useState<StyleKey | "all">("all");

  const sectors = Object.keys(sectorNames) as SectorKey[];
  const styles = Object.keys(t.styles) as StyleKey[];

  const list = works
    .filter((w) => (!mainOnly || w.main) && (sector === "all" || w.sector === sector) && (style === "all" || w.style === style))
    .slice(0, limit);

  const pill = (active: boolean) =>
    `h-10 rounded-full border px-4 text-sm font-medium transition ${
      active ? "border-flame bg-flame text-night" : "border-line text-fog hover:border-snow hover:text-snow"
    }`;

  return (
    <div>
      {filters ? (
        <div className="mb-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.sector}>
            <span className="mr-2 text-xs font-bold uppercase tracking-widest text-fog">{t.sector}</span>
            <button type="button" aria-pressed={sector === "all"} onClick={() => setSector("all")} className={pill(sector === "all")}>
              {t.all}
            </button>
            {sectors.map((s) => (
              <button key={s} type="button" aria-pressed={sector === s} onClick={() => setSector(s)} className={pill(sector === s)}>
                {sectorNames[s]}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.style}>
            <span className="mr-2 text-xs font-bold uppercase tracking-widest text-fog">{t.style}</span>
            <button type="button" aria-pressed={style === "all"} onClick={() => setStyle("all")} className={pill(style === "all")}>
              {t.all}
            </button>
            {styles.map((s) => (
              <button key={s} type="button" aria-pressed={style === s} onClick={() => setStyle(s)} className={pill(style === s)}>
                {t.styles[s]}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="text-sm text-fog">
            {list.length} {t.count}
          </p>
        </div>
      ) : null}

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((w) => {
          const url = demoUrl(w);
          return (
            <li key={w.slug} className="flex gap-5 rounded-3xl border border-line bg-deep p-5">
              <PhonePreview work={w} />
              <div className="flex min-w-0 flex-1 flex-col">
                <p className="text-xs font-bold uppercase tracking-widest text-flame">{sectorNames[w.sector]}</p>
                <h3 className="mt-1 font-display text-xl font-bold leading-tight">{w.name}</h3>
                <p className="mt-2 text-sm text-fog">
                  {t.styles[w.style]} · {w.pages} {t.pages}
                </p>
                <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-semibold">
                  <span className="rounded-full bg-panel px-2.5 py-1">{w.main ? t.main : t.variation}</span>
                  <span className="rounded-full bg-panel px-2.5 py-1 text-amber">{t.concept}</span>
                </div>
                <div className="mt-auto pt-4">
                  {url ? (
                    <a href={url} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-snow underline underline-offset-4 hover:text-flame">
                      {t.live} →
                    </a>
                  ) : (
                    <span className="text-sm text-fog">{t.soon}</span>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
