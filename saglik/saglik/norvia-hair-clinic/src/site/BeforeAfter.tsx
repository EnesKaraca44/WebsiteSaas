"use client";

import { useId, useState } from "react";

type Props = {
  title: string;
  before: string;
  after: string;
  procedureDate: string; // ISO. Boşsa görsel yayınlanmaz (yasal kural).
  photoDate: string; // ISO. Boşsa görsel yayınlanmaz (yasal kural).
  procedureLabel: string;
  photoLabel: string;
  placeholder?: string;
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
export function BeforeAfter({ title, before, after, procedureDate, photoDate, procedureLabel, photoLabel, placeholder, locale }: Props) {
  const [position, setPosition] = useState(50);
  const id = useId();
  if (!procedureDate || !photoDate) return null;

  return (
    <figure className="space-y-3">
      <div className="relative aspect-[4/3] select-none overflow-hidden rounded-xl border border-line">
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#1d3556] to-[#12243a]">
          <span className="font-display text-3xl text-signal">{after}</span>
        </div>
        <div
          className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#2a3a52] to-[#1a2536]"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <span className="font-display text-3xl text-steel">{before}</span>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 bg-signal" style={{ left: `${position}%` }} />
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
      <figcaption className="text-sm text-steel">
        <p className="font-medium text-silver">{title}</p>
        <p className="font-mono text-xs">
          {procedureLabel}: {formatDate(procedureDate, locale)} · {photoLabel}: {formatDate(photoDate, locale)}
        </p>
        {placeholder ? <p className="mt-1 italic">{placeholder}</p> : null}
      </figcaption>
    </figure>
  );
}
