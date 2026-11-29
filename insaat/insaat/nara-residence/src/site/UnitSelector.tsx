"use client";

import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/kit/config";
import type { Locale } from "@/kit/locales";
import {
  fill,
  formatTRY,
  sampleDown,
  sampleMonths,
  typeKeys,
  unitTypes,
  units,
  waLink,
  type Texts,
  type Unit,
  type UnitStatus,
  type UnitType,
} from "./content";
import { Icon } from "./Icons";
import { PlanDrawing } from "./PlanDrawing";

// Renk tek başına anlatmasın diye her durumun yazısı da karede görünür.
const tile: Record<UnitStatus, string> = {
  available: "bg-chalk text-ink ring-1 ring-inset ring-ink/20 hover:ring-ink hover:-translate-y-0.5",
  reserved: "bg-[#ecdfca] text-[#5a4428] ring-1 ring-inset ring-[#c9ab84] hover:ring-[#9a7650]",
  sold: "sold-hatch bg-[#e4ded3] text-ink/35 cursor-not-allowed",
};
const dot: Record<UnitStatus, string> = {
  available: "bg-chalk ring-1 ring-ink/40",
  reserved: "bg-[#c9ab84]",
  sold: "sold-hatch bg-[#d8d1c4]",
};

// Varsayılan seçim: A Blok'un en üst katındaki ilk müsait daire (panel boş görünmesin).
const firstPick = units.find((u) => u.block === "A" && u.floor === 2 && u.status === "available") ?? units[0];

export function UnitSelector({ t, units: unitLabels, lang }: { t: Texts["selector"]; units: Texts["unitCards"]; lang: Locale }) {
  const [block, setBlock] = useState<"A" | "B">("A");
  const [filter, setFilter] = useState<UnitType | "all">("all");
  const [selectedId, setSelectedId] = useState<string>(firstPick.id);

  const selected: Unit = units.find((u) => u.id === selectedId) ?? firstPick;
  const blockUnits = units.filter((u) => u.block === block);
  const floors = [2, 1, 0]; // üst kat yukarıda
  const free = units.filter((u) => u.status === "available").length;
  const counts = (["available", "reserved", "sold"] as UnitStatus[]).map((s) => [s, units.filter((u) => u.status === s).length] as const);

  const spec = unitTypes[selected.type];
  const monthly = Math.round((selected.price * (1 - sampleDown)) / sampleMonths / 100) * 100;
  const unitName = `${fill(t.blockLabel, { block: selected.block })} · ${fill(t.unitLabel, { no: selected.no })}`;
  const contactHref = `/${lang}/iletisim?tip=${encodeURIComponent(selected.type)}&daire=${selected.id}#randevu`;
  const wa = waLink(siteConfig.whatsapp, fill(t.waMessage, { unit: unitName, type: selected.type }));

  return (
    <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
      <div>
        {/* Blok ve tip seçimi */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div role="tablist" aria-label={t.block} className="flex">
            {(["A", "B"] as const).map((b) => (
              <button
                key={b}
                type="button"
                role="tab"
                aria-selected={block === b}
                onClick={() => {
                  setBlock(b);
                  const first = units.find((u) => u.block === b && u.status === "available");
                  if (first) setSelectedId(first.id);
                }}
                className={`h-12 px-6 text-[13px] font-medium uppercase tracking-[0.16em] transition ${
                  block === b ? "bg-ink text-chalk" : "border border-ink/20 hover:border-ink"
                }`}
              >
                {fill(t.blockLabel, { block: b })}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5" aria-label={unitLabels.planTitle}>
            {(["all", ...typeKeys] as const).map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={filter === k}
                onClick={() => setFilter(k)}
                className={`h-9 px-3.5 text-sm transition ${
                  filter === k ? "bg-terra text-white" : "bg-stone/70 text-ink/75 hover:bg-stone"
                }`}
              >
                {k === "all" ? t.all : k}
              </button>
            ))}
          </div>
        </div>

        {/* Bina cephesi: çatı, katlar, zemin */}
        <div className="mt-8 bg-white px-4 pb-6 pt-8 ring-1 ring-ink/10 md:px-8">
          <div aria-hidden="true" className="mx-auto mb-3 flex max-w-2xl items-end justify-between border-b-2 border-ink pb-2 pl-[4.5rem] text-[11px] uppercase tracking-[0.22em] text-ink/50">
            <span>{fill(t.blockLabel, { block })}</span>
            <span>{fill(t.counter, { free: blockUnits.filter((u) => u.status === "available").length, total: blockUnits.length })}</span>
          </div>
          <div className="mx-auto max-w-2xl space-y-2.5">
            {floors.map((floor) => (
              <div key={floor} className="flex items-stretch gap-2.5">
                <span className="flex w-16 shrink-0 items-center text-[11px] font-medium uppercase tracking-[0.12em] text-ink/55">
                  {t.floors[floor]}
                </span>
                <div className="grid flex-1 grid-cols-4 gap-2.5">
                  {blockUnits
                    .filter((u) => u.floor === floor)
                    .map((u) => {
                      const dim = filter !== "all" && u.type !== filter;
                      const isSel = selectedId === u.id;
                      return (
                        <button
                          key={u.id}
                          type="button"
                          disabled={u.status === "sold"}
                          aria-pressed={isSel}
                          onClick={() => setSelectedId(u.id)}
                          aria-label={`${fill(t.unitLabel, { no: u.no })}, ${u.type}, ${t.legend[u.status]}`}
                          className={`relative flex h-[4.75rem] flex-col items-start justify-between p-2.5 text-left transition duration-300 md:h-[5.5rem] md:p-3 ${
                            isSel ? "bg-ink text-chalk ring-0" : tile[u.status]
                          } ${dim ? "opacity-25" : ""}`}
                        >
                          <span className="flex w-full items-center justify-between text-[10px] uppercase tracking-[0.12em] opacity-70">
                            <span>{u.block}-{u.no}</span>
                            {u.status !== "available" ? <span className="hidden sm:inline">{t.legend[u.status]}</span> : null}
                          </span>
                          <span className={`font-display text-2xl leading-none md:text-3xl ${u.status === "sold" ? "line-through decoration-1" : ""}`}>
                            {u.type}
                          </span>
                        </button>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>
          {/* Zemin çizgisi ve peyzaj */}
          <div aria-hidden="true" className="mx-auto mt-3 max-w-2xl border-t-2 border-ink pl-[4.5rem]">
            <div className="flex justify-between pt-1.5 text-terra/60">
              {Array.from({ length: 9 }).map((_, i) => (
                <span key={i} className="block h-2 w-2 rounded-full bg-current" />
              ))}
            </div>
          </div>
        </div>

        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/75">
          {counts.map(([s, n]) => (
            <li key={s} className="flex items-center gap-2">
              <span aria-hidden="true" className={`inline-block h-3.5 w-3.5 ${dot[s]}`} />
              {t.legend[s]} <span className="text-ink/45">({n})</span>
            </li>
          ))}
          <li className="ml-auto font-medium text-terra">{fill(t.counter, { free, total: units.length })}</li>
        </ul>
      </div>

      {/* Seçilen dairenin kartı */}
      <aside aria-live="polite" className="bg-white ring-1 ring-ink/10 lg:sticky lg:top-28 lg:self-start">
        <div className="flex items-start justify-between gap-4 border-b border-ink/10 p-6 md:p-8">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink/55">{unitName}</p>
            <p className="mt-2 font-display text-6xl leading-none">{selected.type}</p>
          </div>
          <span
            className={`px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] ${
              selected.status === "available" ? "bg-[#e3ebdc] text-[#3d5530]" : "bg-[#ecdfca] text-[#5a4428]"
            }`}
          >
            {t.legend[selected.status]}
          </span>
        </div>

        <div className="border-b border-ink/10 bg-[#fbf9f5] px-8 py-6">
          <PlanDrawing key={selected.type} type={selected.type} className="rise mx-auto w-full max-w-xs" title={`${selected.type} ${unitLabels.planTitle}`} />
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 p-6 text-[15px] md:p-8">
          {[
            [t.labels.floor, t.floors[selected.floor]],
            [t.labels.view, t.views[selected.view]],
            [t.labels.net, `${spec.net} m²`],
            [t.labels.gross, `${spec.gross} m²`],
            [t.labels.balcony, `${spec.balcony} m²`],
          ].map(([k, v]) => (
            <div key={k} className="flex flex-col-reverse border-b border-ink/10 pb-3">
              <dt className="mt-0.5 text-xs uppercase tracking-[0.12em] text-ink/50">{k}</dt>
              <dd className="font-medium">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="px-6 pb-6 md:px-8 md:pb-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-terra">{t.labels.price}</p>
          <p className="font-display text-5xl">{formatTRY(selected.price, lang)}</p>
          <p className="mt-2 text-sm text-ink/65">
            {t.example}: <strong className="font-semibold text-ink">{formatTRY(monthly, lang)}</strong> {t.perMonth}
          </p>
          {selected.status === "reserved" ? <p className="mt-3 text-sm text-[#5a4428]">{t.reservedNote}</p> : null}

          <div className="mt-6 grid gap-2.5">
            <Link
              href={contactHref}
              className="inline-flex h-13 items-center justify-center gap-2.5 bg-ink px-6 py-4 text-[13px] font-medium uppercase tracking-[0.16em] text-chalk transition hover:bg-terra"
            >
              <Icon name="calendar" className="h-4 w-4" />
              {t.cta}
            </Link>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 border border-ink/25 px-6 py-3.5 text-[13px] font-medium uppercase tracking-[0.16em] transition hover:border-ink"
            >
              <Icon name="whatsapp" className="h-4 w-4" />
              {t.whatsapp}
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
