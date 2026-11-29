"use client";

import { useId, useState } from "react";
import { Photo, type PhotoKey } from "./Photo";

type Props = {
  title: string;
  before: string;
  after: string;
  procedureDate: string;
  photoDate: string;
  procedureLabel: string;
  photoLabel: string;
  placeholder?: string;
  locale: string;
  beforeImage?: PhotoKey;
  afterImage?: PhotoKey;
  conceptOnly?: boolean;
};

function formatDate(iso: string, locale: string) {
  return new Date(iso).toLocaleDateString(locale === "tr" ? "tr-TR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

// Hasta vaka görsellerinde iki tarih zorunludur. Demo konsepti bu tarihler olmadan
// ayrı bir 3D model seçeneğiyle gösterilir; gerçek vaka gibi sunulmaz.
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
  beforeImage,
  afterImage,
  conceptOnly = false,
}: Props) {
  const [position, setPosition] = useState(50);
  const id = useId();

  if (!conceptOnly && (!procedureDate || !photoDate)) return null;

  const isTurkish = locale === "tr";

  return (
    <figure className="space-y-4">
      <div className="relative aspect-[4/3] select-none overflow-hidden rounded-[1.75rem] border border-ink/10 bg-ink shadow-xl">
        {afterImage ? (
          <Photo
            name={afterImage}
            alt={isTurkish ? "Bakımlı dişlerin 3D eğitim modeli" : "3D educational model of cared-for teeth"}
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#f7efe0] to-[#efe2c8]">
            <span className="font-display text-3xl text-oak">{after}</span>
          </div>
        )}
        <div
          className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#e9e4dc] to-[#d8d1c6]"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          {beforeImage ? (
            <Photo
              name={beforeImage}
              alt={isTurkish ? "Sararmış dişlerin 3D eğitim modeli" : "3D educational model of discoloured teeth"}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-3xl text-ink/70">{before}</span>
            </div>
          )}
        </div>
        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-ink/75 px-4 py-2 text-sm font-semibold text-white shadow backdrop-blur-sm">
          {before}
        </span>
        <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-ink shadow backdrop-blur-sm">
          {after}
        </span>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow-[0_0_0_1px_rgba(28,37,34,0.35)]"
          style={{ left: `${position}%` }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-gold text-white shadow-lg"
          style={{ left: `${position}%` }}
        >
          ↔
        </span>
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
          aria-valuetext={`${Math.round(position)}% ${isTurkish ? "önce" : "before"}`}
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0 focus-visible:opacity-100 focus-visible:bg-ink/5 focus-visible:outline focus-visible:outline-4 focus-visible:outline-gold"
        />
      </div>
      <figcaption className="text-sm leading-relaxed text-ink/75">
        <p className="font-semibold text-ink">{title}</p>
        {conceptOnly ? (
          <p className="mt-1">{placeholder}</p>
        ) : (
          <p>
            {procedureLabel}: {formatDate(procedureDate, locale)} · {photoLabel}: {" "}
            {formatDate(photoDate, locale)}
          </p>
        )}
      </figcaption>
    </figure>
  );
}
