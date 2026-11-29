"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { Texts } from "./content";
import { Icon } from "./ui";

type T = Texts["calc"];

function Slider({
  label,
  value,
  min,
  max,
  step,
  format,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (n: number) => string;
  onChange: (n: number) => void;
}) {
  const id = useId();
  const fill = `${((value - min) / (max - min)) * 100}%`;
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[15px] text-mute">
          {label}
        </label>
        <output htmlFor={id} className="text-[15px] font-semibold text-sky">
          {format(value)}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range w-full"
        style={{ ["--fill" as string]: fill }}
      />
      <div className="mt-1 flex justify-between text-[12px] text-dim">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  );
}

// Komisyon tasarrufu hesaplayıcı: platform rezervasyonlarının bir kısmı doğrudan siteye kayarsa.
export function Calculator({ t, locale, ctaHref }: { t: T; locale: string; ctaHref: string }) {
  const [bookings, setBookings] = useState(120);
  const [avg, setAvg] = useState(6000);
  const [commission, setCommission] = useState(18);
  const [shift, setShift] = useState(30);

  const nf = new Intl.NumberFormat(locale === "tr" ? "tr-TR" : "en-US", { maximumFractionDigits: 0 });
  const tl = (n: number) => `₺${nf.format(n)}`;

  const directPerMonth = bookings * (shift / 100);
  const monthly = directPerMonth * avg * (commission / 100);
  const yearly = monthly * 12;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-7 rounded-lg border border-white/[0.07] bg-low p-6">
        <Slider label={t.bookings} value={bookings} min={10} max={600} step={10} format={(n) => `${nf.format(n)} ${t.unit}`} onChange={setBookings} />
        <Slider label={t.avg} value={avg} min={500} max={30000} step={500} format={tl} onChange={setAvg} />
        <Slider label={t.commission} value={commission} min={5} max={30} step={1} format={(n) => `%${n}`} onChange={setCommission} />
        <Slider label={t.shift} value={shift} min={5} max={70} step={5} format={(n) => `%${n}`} onChange={setShift} />
      </div>

      <div className="flex flex-col rounded-lg border border-sky/20 bg-code p-6 shadow-[0_0_40px_-12px_rgba(56,189,248,0.35)]">
        <div className="flex items-center justify-between">
          <p className="label text-dim">{t.resultTag}</p>
          <span className="pulse-dot h-2 w-2 rounded-full bg-mint" aria-hidden="true" />
        </div>
        <p className="mt-2 text-[15px] text-mute">{t.resultSub}</p>
        <p aria-live="polite" className="mt-3 break-all font-display text-4xl font-bold tracking-tight text-mint md:text-5xl">
          {tl(yearly)}
        </p>
        <dl className="mt-6 space-y-2 border-t border-white/[0.07] pt-4 text-[14px]">
          <div className="flex justify-between gap-4">
            <dt className="text-dim">{t.monthly}</dt>
            <dd className="text-mint">{tl(monthly)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-dim">{t.yearlyBookings}</dt>
            <dd className="text-sky">
              {nf.format(directPerMonth * 12)} {t.unit}
            </dd>
          </div>
        </dl>
        <Link href={ctaHref} className="glow mt-6 inline-flex h-11 items-center justify-center gap-2 rounded bg-sky px-5 text-sm font-semibold text-on-sky hover:bg-sky-soft">
          <Icon name="bolt" className="h-4 w-4" />
          {t.cta}
        </Link>
        <p className="mt-3 text-center text-[12px] leading-4 text-dim">{t.note}</p>
      </div>
    </div>
  );
}
