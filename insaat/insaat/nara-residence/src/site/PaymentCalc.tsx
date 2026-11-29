"use client";

import { useState, type CSSProperties } from "react";
import type { Locale } from "@/kit/locales";
import { formatTRY, typeKeys, unitTypes, type Texts, type UnitType } from "./content";

// Kaydırıcının dolu kısmı (CSS --fill) için yüzde.
const fillOf = (value: number, min: number, max: number) => ({ "--fill": `${((value - min) / (max - min)) * 100}%` }) as CSSProperties;

export function PaymentCalc({ t, lang }: { t: Texts["payment"]; lang: Locale }) {
  const [type, setType] = useState<UnitType>("2+1");
  const [downPct, setDownPct] = useState(30);
  const [months, setMonths] = useState(24);

  const price = unitTypes[type].price;
  const down = Math.round((price * downPct) / 100);
  const financed = price - down;
  const monthly = Math.round(financed / months);

  const row = "flex items-baseline justify-between gap-4 border-b border-chalk/15 py-3.5";
  const label = "text-[11px] font-medium uppercase tracking-[0.2em] text-chalk/60";

  return (
    <div className="grid bg-olive-dark text-chalk lg:grid-cols-2">
      <div className="space-y-9 p-8 md:p-12">
        <fieldset>
          <legend className={label}>{t.type}</legend>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {typeKeys.map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={type === k}
                onClick={() => setType(k)}
                className={`flex h-16 flex-col items-center justify-center transition ${
                  type === k ? "bg-chalk text-ink" : "border border-chalk/25 hover:border-chalk/70"
                }`}
              >
                <span className="font-display text-2xl leading-none">{k}</span>
                <span className={`mt-1 text-[11px] ${type === k ? "text-ink/60" : "text-chalk/55"}`}>{unitTypes[k].net} m²</span>
              </button>
            ))}
          </div>
        </fieldset>

        <label className="block">
          <span className="flex items-baseline justify-between">
            <span className={label}>{t.down}</span>
            <span className="font-display text-3xl">%{downPct}</span>
          </span>
          <input
            type="range"
            min={10}
            max={60}
            step={5}
            value={downPct}
            onChange={(e) => setDownPct(Number(e.target.value))}
            className="range mt-4 w-full"
            style={fillOf(downPct, 10, 60)}
          />
          <span className="mt-2 flex justify-between text-xs text-chalk/45">
            <span>%10</span>
            <span>%60</span>
          </span>
        </label>

        <label className="block">
          <span className="flex items-baseline justify-between">
            <span className={label}>{t.term}</span>
            <span className="font-display text-3xl">
              {months} <span className="text-lg text-chalk/70">{t.months}</span>
            </span>
          </span>
          <input
            type="range"
            min={6}
            max={48}
            step={6}
            value={months}
            onChange={(e) => setMonths(Number(e.target.value))}
            className="range mt-4 w-full"
            style={fillOf(months, 6, 48)}
          />
          <span className="mt-2 flex justify-between text-xs text-chalk/45">
            <span>6</span>
            <span>48</span>
          </span>
        </label>
      </div>

      <div aria-live="polite" className="flex flex-col border-t border-chalk/10 bg-white/[0.04] p-8 md:p-12 lg:border-l lg:border-t-0">
        <p className={label}>{t.monthly}</p>
        <p className="mt-2 font-display text-6xl leading-none md:text-7xl">{formatTRY(monthly, lang)}</p>
        <p className="mt-2 text-sm text-chalk/60">
          {months} {t.months} × {formatTRY(monthly, lang)}
        </p>

        {/* Peşinat / taksit oranı */}
        <div aria-hidden="true" className="mt-8 flex h-2 overflow-hidden bg-chalk/15">
          <span className="block h-full bg-bronze-light transition-[width] duration-500" style={{ width: `${downPct}%` }} />
        </div>

        <div className="mt-6">
          <div className={row}>
            <span className="text-chalk/75">{t.price}</span>
            <span className="tabular-nums">{formatTRY(price, lang)}</span>
          </div>
          <div className={row}>
            <span className="flex items-center gap-2 text-chalk/75">
              <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-bronze-light" />
              {t.downAmount}
            </span>
            <span className="tabular-nums">{formatTRY(down, lang)}</span>
          </div>
          <div className={row}>
            <span className="flex items-center gap-2 text-chalk/75">
              <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-chalk/30" />
              {t.financed}
            </span>
            <span className="tabular-nums">{formatTRY(financed, lang)}</span>
          </div>
        </div>
        <p className="mt-auto pt-8 text-sm text-chalk/55">{t.note}</p>
      </div>
    </div>
  );
}

// Ödeme seçenekleri: peşin, taksit, kredi.
export function PaymentOptions({ t }: { t: Texts["payment"] }) {
  return (
    <div>
      <p className="eyebrow text-terra">{t.optionsTitle}</p>
      <ul className="mt-6 grid gap-px bg-ink/12 ring-1 ring-ink/12 md:grid-cols-3">
        {t.options.map((o) => (
          <li key={o.title} className="bg-chalk p-7">
            <p className="text-sm text-ink/60">{o.title}</p>
            <p className="mt-1 font-display text-4xl">{o.value}</p>
            <p className="mt-3 text-[15px] text-ink/70">{o.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
