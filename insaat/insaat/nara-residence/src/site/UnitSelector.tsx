"use client";

import Link from "next/link";
import { useState } from "react";
import {
  formatTRY,
  unitTypes,
  units,
  type Texts,
  type Unit,
  type UnitStatus,
} from "./content";
import type { Locale } from "@/kit/locales";

// Renk tek başına anlatmasın diye her duruma bir simge de konur.
const statusStyle: Record<UnitStatus, string> = {
  available: "bg-chalk text-ink ring-1 ring-inset ring-ink/30 hover:bg-[#efe5d6]",
  reserved: "bg-[#d9c29b] text-[#4a3820] hover:bg-[#cfb68c]",
  sold: "bg-[#d3cfc8] text-ink/35 line-through cursor-not-allowed",
};
const statusIcon: Record<UnitStatus, string> = {
  available: "✓",
  reserved: "●",
  sold: "×",
};

export function UnitSelector({ t, lang }: { t: Texts["selector"]; lang: Locale }) {
  const [block, setBlock] = useState<"A" | "B">("A");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected: Unit | undefined = units.find((u) => u.id === selectedId);
  const blockUnits = units.filter((u) => u.block === block);
  // Üst kat yukarıda görünsün diye satırlar tersten çizilir.
  const floors = [2, 1, 0];

  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <div role="tablist" aria-label={t.block} className="mb-5 flex gap-2">
          {(["A", "B"] as const).map((b) => (
            <button
              key={b}
              role="tab"
              aria-selected={block === b}
              onClick={() => {
                setBlock(b);
                setSelectedId(null);
              }}
              className={`h-11 rounded-none px-6 text-sm font-semibold transition ${
                block === b
                  ? "bg-olive text-sand"
                  : "border border-ink/25 hover:bg-stone"
              }`}
            >
              {t.block} {b}
            </button>
          ))}
        </div>

        {/* Bina: çatı + katlar. Her daire bir düğme. */}
        <div className="mx-auto max-w-xl">
          <div
            aria-hidden="true"
            className="mx-auto h-6 w-[96%] rounded-none bg-stone"
            title={t.roof}
          />
          <div className="space-y-2 rounded-none bg-white p-3 ring-1 ring-ink/15">
            {floors.map((floor) => (
              <div key={floor} className="flex items-stretch gap-2">
                <span className="flex w-16 shrink-0 items-center text-xs font-semibold text-ink/60">
                  {t.floors[floor]}
                </span>
                <div className="grid flex-1 grid-cols-4 gap-2">
                  {blockUnits
                    .filter((u) => u.floor === floor)
                    .map((u) => (
                      <button
                        key={u.id}
                        disabled={u.status === "sold"}
                        aria-pressed={selectedId === u.id}
                        onClick={() => setSelectedId(u.id)}
                        aria-label={`${t.labels.unit} ${u.id}, ${u.type}, ${t.legend[u.status]}`}
                        className={`flex h-16 flex-col items-center justify-center rounded-none text-sm font-semibold transition ${statusStyle[u.status]} ${
                          selectedId === u.id
                            ? "ring-2 ring-ink ring-offset-2"
                            : ""
                        }`}
                      >
                        <span>{u.type}</span>
                        <span aria-hidden="true" className="text-xs">
                          {statusIcon[u.status]}
                        </span>
                      </button>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <ul className="mt-5 flex flex-wrap justify-center gap-5 text-sm">
          {(Object.keys(t.legend) as UnitStatus[]).map((s) => (
            <li key={s} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`flex h-6 w-6 items-center justify-center rounded text-xs ${statusStyle[s].split(" ").slice(0, 2).join(" ")}`}
              >
                {statusIcon[s]}
              </span>
              {t.legend[s]}
            </li>
          ))}
        </ul>
      </div>

      <aside
        aria-live="polite"
        className="rounded-none bg-white p-6 ring-1 ring-ink/15 lg:self-start"
      >
        <h3 className="font-display text-2xl">{t.detailsTitle}</h3>
        {selected ? (
          <dl className="mt-4 space-y-3 text-sm">
            {[
              [t.labels.unit, selected.id],
              [t.labels.type, selected.type],
              [t.labels.floor, t.floors[selected.floor]],
              [t.labels.net, `${unitTypes[selected.type].net} m²`],
              [t.labels.gross, `${unitTypes[selected.type].gross} m²`],
              [t.labels.price, formatTRY(selected.price, lang)],
              [t.labels.status, t.legend[selected.status]],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-ink/10 pb-2">
                <dt className="text-ink/65">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="mt-4 text-ink/65">{t.empty}</p>
        )}
        {selected ? (
          <Link
            href={`/${lang}/iletisim`}
            className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-none bg-olive px-6 font-semibold text-sand hover:bg-olive-dark"
          >
            {t.cta}
          </Link>
        ) : null}
      </aside>
    </div>
  );
}
