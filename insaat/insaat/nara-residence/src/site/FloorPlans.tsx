"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import type { Locale } from "@/kit/locales";
import {
  availableCount,
  formatTRY,
  planPdf,
  typeFromSlug,
  typeKeys,
  unitTypes,
  type RoomKey,
  type Texts,
  type UnitType,
} from "./content";
import { Icon } from "./Icons";
import { PlanDrawing } from "./PlanDrawing";

type Key = RoomKey | "balcony";

function subscribeHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

// Etkileşimli kat planı: tip sekmeleri, oda üzerine gelince tablo satırı (ve tersi) işaretlenir.
// Adres #plan-1-1 gibi bitiyorsa (ana sayfadaki kartlardan gelince) o tip açık gelir.
export function FloorPlans({ t, lang }: { t: Texts["unitCards"]; lang: Locale }) {
  const hash = useSyncExternalStore(subscribeHash, () => window.location.hash, () => "");
  const fromHash = typeFromSlug(hash.replace(/^#plan-/, ""));
  const [picked, setPicked] = useState<UnitType | null>(null);
  const [active, setActive] = useState<Key | null>(null);
  const type = picked ?? fromHash ?? "2+1";

  const data = unitTypes[type];
  const roomEntries = Object.entries(data.rooms) as [RoomKey, number][];
  const roomsTotal = roomEntries.reduce((sum, [, m2]) => sum + m2, 0);
  const other = data.net - roomsTotal;
  const labels = { ...t.rooms, balcony: t.balcony };
  const free = availableCount(type);

  const row = (key: Key | null, label: string, m2: number) => (
    <tr
      key={label}
      onMouseEnter={key ? () => setActive(key) : undefined}
      onMouseLeave={key ? () => setActive(null) : undefined}
      className={`border-b border-ink/10 transition-colors ${active && active === key ? "bg-[#ead8bd]/60" : ""}`}
    >
      <th scope="row" className="py-2.5 pl-2 text-left font-normal text-ink/75">
        {label}
      </th>
      <td className="py-2.5 pr-2 text-right tabular-nums">{m2} m²</td>
    </tr>
  );

  return (
    <div className="relative">
      {/* Ana sayfadaki kartların bağlantı hedefleri */}
      {typeKeys.map((k) => (
        <span key={k} id={`plan-${unitTypes[k].slug}`} className="absolute -top-28" aria-hidden="true" />
      ))}

      <div role="tablist" aria-label={t.planTitle} className="mb-10 flex flex-wrap gap-2">
        {typeKeys.map((k) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={type === k}
            onClick={() => {
              setPicked(k);
              setActive(null);
            }}
            className={`flex h-14 items-center gap-3 px-6 transition ${
              type === k ? "bg-ink text-chalk" : "border border-ink/25 hover:border-ink"
            }`}
          >
            <span className="font-display text-2xl leading-none">{k}</span>
            <span className={`text-xs ${type === k ? "text-chalk/70" : "text-ink/55"}`}>{unitTypes[k].net} m²</span>
          </button>
        ))}
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        <figure className="bg-white p-5 ring-1 ring-ink/10 md:p-8">
          <PlanDrawing
            key={type}
            type={type}
            labels={labels}
            north={t.north}
            active={active}
            onEnter={setActive}
            className="rise w-full"
            title={`${type} ${t.planTitle}`}
          />
          <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-ink/55">
            <span>{t.planLead}</span>
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="inline-block h-3 w-5 border border-ink/40 bg-[repeating-linear-gradient(45deg,#c9ab84_0_1px,transparent_1px_4px)]" />
              {t.balcony}
            </span>
          </figcaption>
        </figure>

        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-terra">{t.from}</p>
              <p className="mt-1 font-display text-5xl">{formatTRY(data.price, lang)}</p>
            </div>
            <span className={`mt-1 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] ${free <= 1 ? "bg-terra text-white" : "bg-stone"}`}>
              {free === 0 ? t.soldOut : free === 1 ? t.lastOne : `${free} ${t.available}`}
            </span>
          </div>

          <table className="mt-8 w-full text-[15px]">
            <tbody>
              {roomEntries.map(([key, m2]) => row(key, t.rooms[key], m2))}
              {row(null, t.other, other)}
              {row("balcony", t.balcony, data.balcony)}
              <tr>
                <th scope="row" className="pl-2 pt-5 text-left font-semibold">
                  {t.totalNet}
                </th>
                <td className="pr-2 pt-5 text-right font-semibold tabular-nums">{data.net} m²</td>
              </tr>
              <tr>
                <th scope="row" className="py-1 pl-2 text-left font-semibold">
                  {t.totalGross}
                </th>
                <td className="py-1 pr-2 text-right font-semibold tabular-nums">{data.gross} m²</td>
              </tr>
            </tbody>
          </table>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={planPdf(type, lang)}
              download
              className="inline-flex h-12 items-center gap-2.5 bg-ink px-6 text-[13px] font-medium uppercase tracking-[0.16em] text-chalk transition hover:bg-terra"
            >
              <Icon name="download" className="h-4 w-4" />
              {t.pdf}
            </a>
            <Link
              href={`/${lang}/plan/${data.slug}`}
              className="inline-flex h-12 items-center gap-2.5 border border-ink/30 px-6 text-[13px] font-medium uppercase tracking-[0.16em] transition hover:border-ink"
            >
              <Icon name="doc" className="h-4 w-4" />
              {t.print}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
