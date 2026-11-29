"use client";

import { useState } from "react";
import type { Locale } from "@/kit/locales";
import { formatTRY, homes, type Texts } from "./content";

const downOptions = [20, 30, 40, 50];
const termOptions = [12, 24, 36, 48];

function Choice<T extends number | string>({
  options,
  value,
  onChange,
  label,
  render,
}: {
  options: T[];
  value: T;
  onChange: (v: T) => void;
  label: string;
  render: (v: T) => string;
}) {
  return (
    <fieldset>
      <legend className="mb-2 font-display text-lg">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={String(o)}
            type="button"
            aria-pressed={value === o}
            onClick={() => onChange(o)}
            className={`h-11 rounded-sm px-5 text-base font-semibold transition ${
              value === o
                ? "bg-forest text-paper"
                : "bg-paper text-ink ring-2 ring-forest/25 hover:ring-forest"
            }`}
          >
            {render(o)}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

// Ev tipi, peşinat ve vadeyi düğmelerle seçtiren hesaplayıcı (kaydırıcı yok, parmakla kolay).
export function PaymentCalc({ t, lang }: { t: Texts["payment"]; lang: Locale }) {
  const [homeKey, setHomeKey] = useState("t3");
  const [downPct, setDownPct] = useState(30);
  const [months, setMonths] = useState(24);

  const home = homes.find((h) => h.key === homeKey) ?? homes[0];
  const down = Math.round((home.price * downPct) / 100);
  const financed = home.price - down;
  const monthly = Math.round(financed / months);

  return (
    <div className="grid gap-8 rounded-md bg-sage p-6 md:grid-cols-2 md:p-10">
      <div className="space-y-7">
        <Choice
          options={homes.map((h) => h.key)}
          value={homeKey}
          onChange={setHomeKey}
          label={t.type}
          render={(k) => (k === "t2" ? "2+1" : k === "t3" ? "3+1" : "4+1")}
        />
        <Choice
          options={downOptions}
          value={downPct}
          onChange={setDownPct}
          label={t.down}
          render={(v) => `%${v}`}
        />
        <Choice
          options={termOptions}
          value={months}
          onChange={setMonths}
          label={t.term}
          render={(v) => `${v} ${t.months}`}
        />
      </div>

      <div aria-live="polite" className="rounded-md bg-paper p-6 shadow-sm">
        <dl className="space-y-3 text-lg">
          <div className="flex justify-between gap-4">
            <dt>{t.price}</dt>
            <dd className="font-semibold">{formatTRY(home.price, lang)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>{t.downAmount}</dt>
            <dd className="font-semibold">{formatTRY(down, lang)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>{t.financed}</dt>
            <dd className="font-semibold">{formatTRY(financed, lang)}</dd>
          </div>
        </dl>
        <div className="mt-6 rounded-md bg-forest p-5 text-center text-paper">
          <p className="text-sm font-medium">{t.monthly}</p>
          <p className="font-display text-4xl">{formatTRY(monthly, lang)}</p>
        </div>
        <p className="mt-4 text-sm text-ink/70">{t.note}</p>
      </div>
    </div>
  );
}
