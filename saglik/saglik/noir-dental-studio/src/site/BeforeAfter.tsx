"use client";

import { useId, useState } from "react";
import { Photo, type PhotoKey } from "./Photo";

type Props = {
  title: string;
  before: string;
  after: string;
  procedureDate: string; // ISO. Boşsa görsel yayınlanmaz (yasal kural).
  photoDate: string; // ISO. Boşsa görsel yayınlanmaz (yasal kural).
  procedureLabel: string;
  photoLabel: string;
  placeholder?: string;
  beforeImage: PhotoKey;
  afterImage: PhotoKey;
  priority?: boolean;
  locale: string;
};

function formatDate(iso: string, locale: string) {
  return new Date(iso).toLocaleDateString(locale === "tr" ? "tr-TR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

// Önce/sonra karşılaştırma. Yasal kural: işlem tarihi ve çekim tarihi doldurulmadan görsel gösterilmez.
export function BeforeAfter({ title, before, after, procedureDate, photoDate, procedureLabel, photoLabel, placeholder, beforeImage, afterImage, priority = false, locale }: Props) {
  const [position, setPosition] = useState(50);
  const id = useId();
  const hasDates = Boolean(procedureDate && photoDate);

  return (
    <figure className="space-y-3">
      <div className="relative aspect-[4/3] select-none overflow-hidden border border-line sm:aspect-[16/10]">
        <Photo name={afterImage} alt={`${title} — ${after}`} sizes="(min-width: 1024px) 55vw, 100vw" priority={priority} className="select-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-noir/45 via-transparent to-noir/20" />
        <span className="absolute right-3 top-3 border border-white/20 bg-noir/65 px-3 py-2 text-[9px] uppercase tracking-[0.18em] text-silver backdrop-blur sm:right-5 sm:top-5 sm:px-4">{after}</span>
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <Photo name={beforeImage} alt={`${title} — ${before}`} sizes="(min-width: 1024px) 55vw, 100vw" className="select-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-noir/45 via-transparent to-noir/20" />
        </div>
        <span className="pointer-events-none absolute left-3 top-3 z-10 border border-white/20 bg-noir/65 px-3 py-2 text-[9px] uppercase tracking-[0.18em] text-silver backdrop-blur sm:left-5 sm:top-5 sm:px-4">{before}</span>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 z-10 w-px bg-signal shadow-[0_0_18px_rgba(200,164,94,0.65)]" style={{ left: `${position}%` }}>
          <span className="absolute -left-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-signal bg-noir font-sans text-[10px] text-signal">↔</span>
        </div>
        <label htmlFor={id} className="sr-only">{title}: {before} / {after}</label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="text-sm text-steel">
        <p className="font-display text-2xl italic text-silver">{title}</p>
        {hasDates ? <p className="mt-1 font-mono text-xs">{procedureLabel}: {formatDate(procedureDate, locale)} · {photoLabel}: {formatDate(photoDate, locale)}</p> : null}
        {placeholder ? <p className="mt-1 italic">{placeholder}</p> : null}
      </figcaption>
    </figure>
  );
}
