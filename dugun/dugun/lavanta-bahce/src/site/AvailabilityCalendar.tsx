"use client";

import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/kit/locales";
import { isBooked, seasonMonths, seasonYear, type Texts } from "./content";

type Props = { t: Texts["calendar"]; lang: Locale };

// "Tarihim boş mu?" takvimi. Pazartesi ile başlar; dolu günler tıklanamaz.
export function AvailabilityCalendar({ t, lang }: Props) {
  const [monthIndex, setMonthIndex] = useState(2); // Temmuz
  const [selected, setSelected] = useState<{ month: number; day: number } | null>(null);

  const month = seasonMonths[monthIndex];
  const locale = lang === "tr" ? "tr-TR" : "en-GB";
  const first = new Date(Date.UTC(seasonYear, month, 1));
  const daysInMonth = new Date(Date.UTC(seasonYear, month + 1, 0)).getUTCDate();
  const offset = (first.getUTCDay() + 6) % 7; // Pazartesi = 0

  const monthName = first.toLocaleDateString(locale, { month: "long", year: "numeric", timeZone: "UTC" });
  // 2024-01-01 bir Pazartesi: hafta günü başlıkları için
  const weekdays = Array.from({ length: 7 }, (_, i) =>
    new Date(Date.UTC(2024, 0, 1 + i)).toLocaleDateString(locale, { weekday: "short", timeZone: "UTC" }),
  );

  const cells: (number | null)[] = [...Array(offset).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  const selectedDate = selected ? new Date(Date.UTC(seasonYear, selected.month, selected.day)) : null;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-plum/10 md:p-8">
        <div className="mb-5 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setMonthIndex((i) => Math.max(0, i - 1))}
            disabled={monthIndex === 0}
            aria-label={t.prev}
            className="h-11 w-11 rounded-full border border-lav/40 text-xl disabled:opacity-30"
          >
            ‹
          </button>
          <h3 className="font-display text-2xl capitalize">{monthName}</h3>
          <button
            type="button"
            onClick={() => setMonthIndex((i) => Math.min(seasonMonths.length - 1, i + 1))}
            disabled={monthIndex === seasonMonths.length - 1}
            aria-label={t.next}
            className="h-11 w-11 rounded-full border border-lav/40 text-xl disabled:opacity-30"
          >
            ›
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold uppercase text-lav-dark">
          {weekdays.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-7 gap-1">
          {cells.map((day, i) => {
            if (day === null) return <span key={`e${i}`} />;
            const weekday = new Date(Date.UTC(seasonYear, month, day)).getUTCDay();
            const booked = isBooked(month, day, weekday);
            const isSel = selected?.month === month && selected.day === day;
            const label = new Date(Date.UTC(seasonYear, month, day)).toLocaleDateString(locale, {
              day: "numeric",
              month: "long",
              year: "numeric",
              timeZone: "UTC",
            });
            return (
              <button
                key={day}
                type="button"
                disabled={booked}
                aria-pressed={isSel}
                aria-label={`${label}, ${booked ? t.booked : t.available}`}
                onClick={() => setSelected({ month, day })}
                className={`aspect-square rounded-xl text-sm font-semibold transition ${
                  booked
                    ? "cursor-not-allowed bg-blush text-plum/40 line-through"
                    : isSel
                      ? "bg-lav-dark text-cream"
                      : "bg-lilac text-plum hover:bg-lav hover:text-cream"
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>

        <ul className="mt-5 flex gap-5 text-sm">
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="h-4 w-4 rounded bg-lilac" />
            {t.available}
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="h-4 w-4 rounded bg-blush" />
            {t.booked}
          </li>
        </ul>
      </div>

      <aside aria-live="polite" className="rounded-3xl bg-blush p-7 lg:self-start">
        <h3 className="font-display text-2xl">{t.selected}</h3>
        {selectedDate ? (
          <>
            <p className="mt-3 font-script text-4xl text-lav-dark">
              {selectedDate.toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}
            </p>
            <p className="mt-1 font-bold text-olive">{t.available}</p>
            <Link
              href={`/${lang}/gezi-randevusu`}
              className="mt-6 inline-flex h-12 items-center rounded-full bg-lav-dark px-6 font-bold text-cream hover:bg-plum"
            >
              {t.cta}
            </Link>
          </>
        ) : (
          <p className="mt-3 text-plum/75">{t.prompt}</p>
        )}
        <p className="mt-6 text-sm text-plum/75">{t.note}</p>
      </aside>
    </div>
  );
}
