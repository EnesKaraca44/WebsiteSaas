"use client";

import { useState } from "react";
import {
  formatTRY,
  planShapes,
  unitTypes,
  type RoomKey,
  type Texts,
  type UnitType,
} from "./content";
import type { Locale } from "@/kit/locales";

const types: UnitType[] = ["1+1", "2+1", "3+1"];

export function FloorPlans({ t, lang }: { t: Texts["unitCards"]; lang: Locale }) {
  const [type, setType] = useState<UnitType>("2+1");
  const data = unitTypes[type];
  const roomEntries = Object.entries(data.rooms) as [RoomKey, number][];
  const roomsTotal = roomEntries.reduce((sum, [, m2]) => sum + m2, 0);
  const other = data.net - roomsTotal;
  const labelOf = (key: RoomKey | "balcony") =>
    key === "balcony" ? t.balcony : t.rooms[key];

  return (
    <div>
      <div role="tablist" aria-label={t.planTitle} className="mb-8 flex gap-2">
        {types.map((k) => (
          <button
            key={k}
            role="tab"
            aria-selected={type === k}
            onClick={() => setType(k)}
            className={`h-11 rounded-none px-6 text-sm font-semibold transition ${
              type === k
                ? "bg-olive text-sand"
                : "border border-ink/25 hover:bg-stone"
            }`}
          >
            {k}
          </button>
        ))}
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Kat planı şeması */}
        <figure>
          <svg
            viewBox="-2 -2 104 74"
            className="w-full rounded-none bg-white ring-1 ring-ink/10"
            role="img"
            aria-label={`${type} ${t.planTitle}`}
          >
            {planShapes[type].map((r) => (
              <g key={r.key}>
                <rect
                  x={r.x}
                  y={r.y}
                  width={r.w}
                  height={r.h}
                  fill={r.key === "balcony" ? "#e7dccb" : "#f7f4ee"}
                  stroke="#24211d"
                  strokeWidth="0.7"
                />
                <text
                  x={r.x + r.w / 2}
                  y={r.y + r.h / 2}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={r.w < 20 ? 2.6 : 3.4}
                  fill="#24211d"
                >
                  {labelOf(r.key)}
                </text>
              </g>
            ))}
          </svg>
        </figure>

        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-terra">
            {t.from}
          </p>
          <p className="font-display text-4xl">{formatTRY(data.price, lang)}</p>

          <table className="mt-6 w-full text-sm">
            <tbody>
              {roomEntries.map(([key, m2]) => (
                <tr key={key} className="border-b border-ink/10">
                  <th scope="row" className="py-2 text-left font-normal text-ink/75">
                    {t.rooms[key]}
                  </th>
                  <td className="py-2 text-right">{m2} m²</td>
                </tr>
              ))}
              <tr className="border-b border-ink/10">
                <th scope="row" className="py-2 text-left font-normal text-ink/75">
                  {t.other}
                </th>
                <td className="py-2 text-right">{other} m²</td>
              </tr>
              <tr className="border-b border-ink/10">
                <th scope="row" className="py-2 text-left font-normal text-ink/75">
                  {t.balcony}
                </th>
                <td className="py-2 text-right">{data.balcony} m²</td>
              </tr>
              <tr>
                <th scope="row" className="pt-4 text-left font-semibold">
                  {t.totalNet}
                </th>
                <td className="pt-4 text-right font-semibold">{data.net} m²</td>
              </tr>
              <tr>
                <th scope="row" className="py-1 text-left font-semibold">
                  {t.totalGross}
                </th>
                <td className="py-1 text-right font-semibold">{data.gross} m²</td>
              </tr>
            </tbody>
          </table>

          <a
            href={data.pdf}
            download
            className="mt-6 inline-flex h-12 items-center rounded-none border border-olive px-6 font-semibold text-olive hover:bg-olive hover:text-sand"
          >
            {t.pdf}
          </a>
        </div>
      </div>
    </div>
  );
}
