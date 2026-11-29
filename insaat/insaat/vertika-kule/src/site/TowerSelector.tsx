"use client";

import Link from "next/link";
import { useState } from "react";
import { Photo, type PhotoKey } from "./Photo";

export type TowerType = {
  key: string;
  name: string;
  text: string;
  from: number;
  to: number;
  net: number;
  gross: number;
  price: string;
  photo: PhotoKey;
  position: string;
};

type Props = {
  types: TowerType[];
  baseFloors: number;
  baseLabel: string;
  floorsLabel: string;
  netLabel: string;
  grossLabel: string;
  fromLabel: string;
  cta: string;
  href: string;
  render: string;
};

// Kule kesiti: katlara göre rezidans tipini seçtirir. Satışta "hangi kat, ne kadar?" sorusunun cevabı.
export function TowerSelector({ types, baseFloors, baseLabel, floorsLabel, netLabel, grossLabel, fromLabel, cta, href, render }: Props) {
  const [active, setActive] = useState(types[0].key);
  const cur = types.find((t) => t.key === active) ?? types[0];
  const floorLines = "repeating-linear-gradient(to top, transparent 0, transparent calc(100% / var(--n) - 1px), rgba(164,157,146,0.4) calc(100% / var(--n) - 1px), rgba(164,157,146,0.4) calc(100% / var(--n)))";

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-4">
        <div role="tablist" aria-label={floorsLabel} className="flex h-[30rem] w-32 flex-col-reverse gap-1 lg:ml-6">
          <div
            aria-hidden="true"
            style={{ flexGrow: baseFloors, ["--n" as string]: baseFloors, backgroundImage: floorLines }}
            className="relative flex items-center border border-line"
          >
            <span className="absolute left-full ml-4 whitespace-nowrap text-base text-mist">
              1–{baseFloors} · {baseLabel}
            </span>
          </div>
          {types.map((t) => {
            const n = t.to - t.from + 1;
            const on = t.key === active;
            return (
              <button
                key={t.key}
                role="tab"
                aria-selected={on}
                onClick={() => setActive(t.key)}
                onMouseEnter={() => setActive(t.key)}
                style={{ flexGrow: n, ["--n" as string]: n, backgroundImage: floorLines }}
                className={`relative flex items-center border text-left transition ${
                  on ? "border-champagne bg-champagne/15" : "border-line hover:border-mist"
                }`}
              >
                <span className={`absolute left-full ml-4 whitespace-nowrap text-base ${on ? "text-champagne" : "text-mist"}`}>
                  {t.from}–{t.to} · {t.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-8">
        <div className="relative aspect-[16/10] overflow-hidden bg-deep">
          {types.map((t) => (
            <div key={t.key} className={`absolute inset-0 transition-opacity duration-700 ${t.key === active ? "opacity-100" : "opacity-0"}`}>
              <Photo name={t.photo} alt={t.name} sizes="(min-width: 768px) 62vw, 100vw" position={t.position} />
            </div>
          ))}
          <span className="absolute bottom-3 right-3 bg-night/70 px-2 py-1 text-[11px] text-mist">{render}</span>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div aria-live="polite">
            <p className="text-sm text-champagne">
              {floorsLabel} {cur.from}–{cur.to}
            </p>
            <h3 className="mt-1 text-5xl md:text-6xl">{cur.name}</h3>
            <p className="mt-4 max-w-md text-mist">{cur.text}</p>
          </div>
          <div className="md:text-right">
            <p className="text-sm text-mist">{fromLabel}</p>
            <p className="text-4xl font-extralight text-champagne md:text-5xl">{cur.price}</p>
          </div>
        </div>

        <dl className="mt-8 grid grid-cols-2 border-y border-line py-5">
          <div>
            <dt className="text-sm text-mist">{netLabel}</dt>
            <dd className="text-3xl font-extralight">{cur.net} m²</dd>
          </div>
          <div>
            <dt className="text-sm text-mist">{grossLabel}</dt>
            <dd className="text-3xl font-extralight">{cur.gross} m²</dd>
          </div>
        </dl>

        <div className="mt-8">
          <Link href={href} className="inline-flex h-12 items-center bg-champagne px-8 text-[15px] text-night transition hover:bg-snow">
            {cta}
          </Link>
        </div>
      </div>
    </div>
  );
}
