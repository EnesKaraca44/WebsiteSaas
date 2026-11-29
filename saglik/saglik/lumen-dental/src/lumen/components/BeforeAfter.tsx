"use client";

import { useId, useState } from "react";

type Props = {
  title: string;
  before: string;
  after: string;
  procedureDate: string; // ISO: 2026-03-12. Boşsa görsel yayınlanmaz.
  photoDate: string; // ISO. Boşsa görsel yayınlanmaz.
  procedureLabel: string;
  photoLabel: string;
  placeholder?: string; // Gerçek görsel yokken görünen not
  locale: string;
};

function formatDate(iso: string, locale: string) {
  // timeZone UTC: sunucu ve tarayıcı aynı günü göstersin (hydration uyumu).
  return new Date(iso).toLocaleDateString(locale === "tr" ? "tr-TR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

// Önce/sonra karşılaştırma. Yasal kural: işlem tarihi ve çekim tarihi
// doldurulmadan hiçbir görsel gösterilmez.
export function BeforeAfter({
  title,
  before,
  after,
  procedureDate,
  photoDate,
  procedureLabel,
  photoLabel,
  placeholder,
  locale,
}: Props) {
  const [position, setPosition] = useState(50);
  const id = useId();

  if (!procedureDate || !photoDate) return null;

  return (
    <figure className="space-y-3">
      <div className="relative aspect-[4/3] select-none overflow-hidden rounded-2xl border border-ink/10">
        {/* Sonra (altta) */}
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#f7efe0] to-[#efe2c8]">
          <span className="font-display text-3xl text-oak">{after}</span>
        </div>
        {/* Önce (üstte, kesilir) */}
        <div
          className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#e9e4dc] to-[#d8d1c6]"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <span className="font-display text-3xl text-ink/70">{before}</span>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-gold"
          style={{ left: `${position}%` }}
        />
        <label htmlFor={id} className="sr-only">
          {title}
        </label>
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
      <figcaption className="text-sm text-ink/75">
        <p className="font-semibold text-ink">{title}</p>
        <p>
          {procedureLabel}: {formatDate(procedureDate, locale)} · {photoLabel}:{" "}
          {formatDate(photoDate, locale)}
        </p>
        {placeholder ? <p className="mt-1 italic">{placeholder}</p> : null}
      </figcaption>
    </figure>
  );
}
