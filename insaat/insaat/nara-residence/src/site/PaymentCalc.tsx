"use client";

import { useState } from "react";
import { formatTRY, unitTypes, type Texts, type UnitType } from "./content";
import type { Locale } from "@/kit/locales";

const types: UnitType[] = ["1+1", "2+1", "3+1"];

export function PaymentCalc({ t, lang }: { t: Texts["payment"]; lang: Locale }) {
  const [type, setType] = useState<UnitType>("2+1");
  const [downPct, setDownPct] = useState(30);
  const [months, setMonths] = useState(24);

  const price = unitTypes[type].price;
  const down = Math.round((price * downPct) / 100);
  const financed = price - down;
  const monthly = Math.round(financed / months);

  const row = "flex items-baseline justify-between gap-4 border-b border-sand/25 py-3";

  return (
    <div className="grid gap-10 rounded-none bg-olive-dark p-8 text-sand md:grid-cols-2 md:p-12">
      <div className="space-y-7">
        <label className="block text-sm">
          {t.type}
          <select
            value={type}
            onChange={(e) => setType(e.target.value as UnitType)}
            className="mt-2 h-12 w-full rounded-none border border-sand/30 bg-olive-dark px-3 text-base"
          >
            {types.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm">
          {t.down}: <strong>%{downPct}</strong>
          <input
            type="range"
            min={10}
            max={60}
            step={5}
            value={downPct}
            onChange={(e) => setDownPct(Number(e.target.value))}
            className="mt-3 w-full accent-[#c4a57d]"
          />
        </label>

        <label className="block text-sm">
          {t.term}: <strong>{months} {t.months}</strong>
          <input
            type="range"
            min={6}
            max={48}
            step={6}
            value={months}
            onChange={(e) => setMonths(Number(e.target.value))}
            className="mt-3 w-full accent-[#c4a57d]"
          />
        </label>
      </div>

      <div aria-live="polite">
        <div className={row}>
          <span>{t.price}</span>
          <span>{formatTRY(price, lang)}</span>
        </div>
        <div className={row}>
          <span>{t.downAmount}</span>
          <span>{formatTRY(down, lang)}</span>
        </div>
        <div className={row}>
          <span>{t.financed}</span>
          <span>{formatTRY(financed, lang)}</span>
        </div>
        <div className="flex items-baseline justify-between gap-4 pt-5">
          <span className="text-sm uppercase tracking-[0.2em]">{t.monthly}</span>
          <span className="font-display text-4xl">{formatTRY(monthly, lang)}</span>
        </div>
        <p className="mt-6 text-sm text-sand/75">{t.note}</p>
      </div>
    </div>
  );
}
