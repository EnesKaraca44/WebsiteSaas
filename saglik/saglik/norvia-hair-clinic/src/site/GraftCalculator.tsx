"use client";

import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/kit/locales";
import { stages, type Texts } from "./content";

// 7 evrenin şematik üstten görünüşü. Tanı çizimi değil, seçim simgesidir.
function Head({ n }: { n: number }) {
  const recession = [0, 6, 12, 18, 26, 34, 44][n - 1];
  const crown = [0, 0, 0, 0, 9, 17, 27][n - 1];
  const id = `head-${n}`;
  return (
    <svg viewBox="0 0 100 110" className="h-full w-full" aria-hidden="true">
      <defs>
        <clipPath id={id}>
          <ellipse cx="50" cy="58" rx="38" ry="44" />
        </clipPath>
      </defs>
      {/* Kulaklar */}
      <ellipse cx="11" cy="62" rx="4" ry="9" fill="#8fa3bd" />
      <ellipse cx="89" cy="62" rx="4" ry="9" fill="#8fa3bd" />
      {/* Baş: açık renk = cilt */}
      <ellipse cx="50" cy="58" rx="38" ry="44" fill="#8fa3bd" />
      {/* Saçlı alan */}
      <g clipPath={`url(#${id})`}>
        <ellipse cx="50" cy="58" rx="38" ry="44" fill="#1b2f4b" />
        {recession > 0 ? (
          <ellipse cx="50" cy={14 + recession * 0.2} rx={20 + recession * 0.55} ry={recession} fill="#8fa3bd" />
        ) : null}
        {crown > 0 ? <circle cx="50" cy="84" r={crown} fill="#8fa3bd" /> : null}
      </g>
      {/* Yüz yönü: üstte burun */}
      <path d="M44 14 L50 6 L56 14Z" fill="#8fa3bd" />
    </svg>
  );
}

export function GraftCalculator({ t, lang }: { t: Texts["calculator"]; lang: Locale }) {
  const [stage, setStage] = useState(3);
  const s = stages.find((x) => x.n === stage) ?? stages[2];
  const fmt = (v: number) => new Intl.NumberFormat(lang === "tr" ? "tr-TR" : "en-GB").format(v);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
      <div>
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-signal">{t.stageLabel}</p>
        <div role="radiogroup" aria-label={t.stageLabel} className="grid grid-cols-4 gap-3 sm:grid-cols-7">
          {stages.map((x) => (
            <button
              key={x.n}
              role="radio"
              aria-checked={stage === x.n}
              onClick={() => setStage(x.n)}
              className={`flex aspect-[3/4] flex-col items-center justify-between rounded-lg border p-2 transition ${
                stage === x.n ? "border-signal bg-panel" : "border-line hover:border-steel"
              }`}
            >
              <span className="h-full w-full">
                <Head n={x.n} />
              </span>
              <span className="font-mono text-xs text-silver">
                {t.stage} {x.n}
              </span>
            </button>
          ))}
        </div>
        <p className="mt-4 text-steel">{t.stageNames[stage - 1]}</p>
      </div>

      <div aria-live="polite" className="rounded-xl border border-line bg-panel p-6 lg:self-start">
        <p className="font-mono text-xs uppercase tracking-widest text-signal">{t.result}</p>
        {s.max === 0 ? (
          <p className="mt-3 font-display text-3xl">{t.none}</p>
        ) : (
          <p className="mt-3 font-display text-4xl text-silver">
            {fmt(s.min)} – {fmt(s.max)} <span className="text-xl text-steel">{t.unit}</span>
          </p>
        )}
        <p className="mt-4 text-sm text-steel">{t.note}</p>
        <Link
          href={`/${lang}/iletisim`}
          className="mt-6 inline-flex h-12 items-center rounded-md bg-signal px-6 font-display text-sm font-bold uppercase tracking-widest text-ink hover:bg-silver"
        >
          {t.cta}
        </Link>
      </div>
    </div>
  );
}
