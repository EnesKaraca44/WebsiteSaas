"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import type { SlotIcon, Tone } from "./content";
import { fill, Kite, SlotGlyph, tones } from "./ui";

// Tarayıcıda çalışan parçalar: "şu an okulda ne oluyor", günün akışı, haftanın menüsü,
// sınıf bulucu ve kayıt formunu adresten dolduran yardımcı. Saatler hep İstanbul saatidir.

type Hours = { days: number[]; opens: string; closes: string };
type Slot = { time: string; icon: SlotIcon; title: string; text?: string };

const toMin = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return h * 60 + m;
};

function istanbulNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Istanbul",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "0";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, min: Number(get("hour")) * 60 + Number(get("minute")) };
}

// Anlık durum metin olarak döner ("open:4", "closedTomorrow"…): useSyncExternalStore
// her çağrıda aynı değeri görmeli, nesne döndürmek sonsuz döngüye yol açar.
function statusFor(slots: { time: string }[], hours: Hours): string {
  const { day, min } = istanbulNow();
  const schoolDay = hours.days.includes(day);
  if (schoolDay && min >= toMin(hours.opens) && min < toMin(hours.closes)) {
    let index = 0;
    slots.forEach((s, i) => {
      if (toMin(s.time) <= min) index = i;
    });
    return `open:${index}`;
  }
  if (schoolDay && min < toMin(hours.opens)) return "closedToday";
  return hours.days.includes((day + 1) % 7) ? "closedTomorrow" : "closedMonday";
}

const everyMinute = (onChange: () => void) => {
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
};

function useSchoolStatus(slots: { time: string }[], hours: Hours) {
  const raw = useSyncExternalStore(everyMinute, () => statusFor(slots, hours), () => null);
  if (!raw) return null;
  if (raw.startsWith("open:")) return { open: true as const, index: Number(raw.slice(5)) };
  return { open: false as const, key: raw as "closedToday" | "closedTomorrow" | "closedMonday" };
}

type LiveLabels = { now: string; closedToday: string; closedTomorrow: string; closedMonday: string; badge: string };

// Açılıştaki küçük rozet: "Şu an okulda · 11:00 Bahçe saati"
export function NowChip({ slots, hours, labels, className = "" }: { slots: Slot[]; hours: Hours; labels: LiveLabels; className?: string }) {
  const status = useSchoolStatus(slots, hours);
  return (
    <p className={`inline-flex min-h-10 items-center gap-2.5 ${className}`} aria-live="polite">
      {status ? (
        <>
          <span aria-hidden="true" className="relative flex h-2.5 w-2.5 shrink-0">
            {status.open ? <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-60" /> : null}
            <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${status.open ? "bg-leaf" : "bg-coral"}`} />
          </span>
          {status.open ? (
            <span>
              {labels.now} · <span className="tabular-nums">{slots[status.index].time}</span> <strong>{slots[status.index].title}</strong>
            </span>
          ) : (
            <span>{labels[status.key]}</span>
          )}
        </>
      ) : null}
    </p>
  );
}

// Günün akışı: uçurtma ipi gibi kesikli bir çizgi, şu anki etkinlik vurgulu.
export function DayTimeline({ slots, hours, labels, limit }: { slots: Slot[]; hours: Hours; labels: LiveLabels; limit?: number }) {
  const status = useSchoolStatus(slots, hours);
  const current = status?.open ? status.index : -1;
  const shown = limit ? slots.slice(0, limit) : slots;
  return (
    <ol className="relative">
      <span aria-hidden="true" className="absolute bottom-6 left-[1.6rem] top-6 border-l-2 border-dashed border-ink/20" />
      {shown.map((s, i) => {
        const active = i === current;
        return (
          <li key={s.time} className="relative flex gap-5 py-2.5">
            <span
              className={`relative z-10 flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border-2 transition ${
                active ? "rotate-[-6deg] border-ink bg-sun text-ink shadow-[3px_3px_0_#1f2b45]" : "border-ink/10 bg-paper text-sky"
              }`}
            >
              <SlotGlyph icon={s.icon} className="h-6 w-6" />
            </span>
            <div className={`flex-1 rounded-2xl px-4 py-2.5 transition ${active ? "bg-[#fff1c9] ring-2 ring-sun" : ""}`}>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-display text-lg font-semibold tabular-nums text-sky">{s.time}</span>
                <span className="font-display text-xl font-semibold">{s.title}</span>
                {active ? (
                  <span className="rounded-full bg-ink px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-wider text-paper">{labels.badge}</span>
                ) : null}
              </p>
              {s.text ? <p className="mt-0.5 text-slate">{s.text}</p> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

// ---------- Haftanın menüsü ----------

type MenuLabels = { breakfast: string; lunch: string; snack: string; today: string; next: string };
type MenuRow = { breakfast: string; lunch: string; snack: string };

// Bugünün (hafta sonuysa pazartesinin) sırası: 0 = Pazartesi … 4 = Cuma
function menuIndex(): string {
  const { day } = istanbulNow();
  return day >= 1 && day <= 5 ? `today:${day - 1}` : "next:0";
}
const noSub = () => () => {};

function useMenuDay() {
  const raw = useSyncExternalStore(noSub, menuIndex, () => null);
  if (!raw) return null;
  const [kind, i] = raw.split(":");
  return { kind: kind as "today" | "next", index: Number(i) };
}

const meals = ["breakfast", "lunch", "snack"] as const;

export function WeekMenu({ days, rows, labels }: { days: string[]; rows: MenuRow[]; labels: MenuLabels }) {
  const active = useMenuDay();
  return (
    <div className="grid gap-4 lg:grid-cols-5">
      {rows.map((row, i) => {
        const on = active?.index === i;
        return (
          <section
            key={days[i]}
            className={`relative rounded-[1.75rem] border-2 p-5 transition ${on ? "border-ink bg-sun/25 shadow-[5px_5px_0_#1f2b45] lg:-translate-y-2" : "border-ink/10 bg-paper"}`}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-2xl font-semibold">{days[i]}</h3>
              {on ? (
                <span className="rounded-full bg-ink px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-paper">
                  {active?.kind === "today" ? labels.today : labels.next}
                </span>
              ) : null}
            </div>
            <dl className="mt-4 space-y-3.5">
              {meals.map((m) => (
                <div key={m}>
                  <dt className="font-hand text-xl leading-none text-coral">{labels[m]}</dt>
                  <dd className="mt-1 text-[15px] leading-snug">{row[m]}</dd>
                </div>
              ))}
            </dl>
          </section>
        );
      })}
    </div>
  );
}

// Ana sayfadaki "bugün menüde" kartı
export function TodayMenu({ days, rows, labels }: { days: string[]; rows: MenuRow[]; labels: MenuLabels }) {
  const active = useMenuDay();
  const i = active?.index ?? 0;
  const row = rows[i];
  return (
    <div className="rounded-[2rem] border-2 border-ink bg-paper p-6 shadow-[6px_6px_0_#1f2b45] md:p-8">
      <p className="flex min-h-7 items-center gap-3">
        <span className="font-display text-3xl font-semibold">{active ? days[i] : " "}</span>
        {active ? (
          <span className="rounded-full bg-sun px-3 py-1 text-xs font-extrabold uppercase tracking-wider">{active.kind === "today" ? labels.today : labels.next}</span>
        ) : null}
      </p>
      <dl className="mt-5 divide-y-2 divide-dashed divide-ink/10">
        {meals.map((m) => (
          <div key={m} className="grid gap-1 py-3.5 sm:grid-cols-[7.5rem_1fr]">
            <dt className="font-hand text-2xl leading-none text-coral">{labels[m]}</dt>
            <dd className="text-lg leading-snug">{row[m]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

// ---------- Sınıf bulucu ----------

type FinderClass = {
  key: string;
  minMonths: number;
  maxMonths: number;
  tone: Tone;
  size: number;
  teachers: number;
  seats: number;
  name: string;
  ages: string;
  tagline: string;
  focus: string[];
  option: string; // kayıt formundaki seçenek metni
};

type FinderLabels = {
  month: string;
  year: string;
  when: string;
  whenNow: string;
  whenNext: string;
  months: string[];
  age: string;
  ageOnlyMonths: string;
  resultFor: string;
  seats: string;
  full: string;
  cta: string;
  ctaWaitlist: string;
  write: string;
  tooYoung: { title: string; text: string };
  tooOld: { title: string; text: string };
  seatsNote: string;
  placeholder: string;
};

// Bugünün yılı ve ayı (ziyaretçinin saatine göre). Sunucuda boş döner; statik HTML ile
// ilk tarayıcı çizimi aynı olsun diye yıl listesi tarayıcıda dolar.
function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth()}`;
}

export function ClassFinder({
  lang,
  classes,
  labels,
  ratio,
  startOptions,
}: {
  lang: string;
  classes: FinderClass[];
  labels: FinderLabels;
  ratio: string;
  startOptions: [string, string];
}) {
  const today = useSyncExternalStore(noSub, todayKey, () => null);
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [when, setWhen] = useState<"now" | "next">("next");

  const [ty, tm] = today ? today.split("-").map(Number) : [0, 0];
  const nextSeptYear = tm >= 8 ? ty + 1 : ty;
  const years = today ? Array.from({ length: 8 }, (_, i) => ty - i) : [];

  // Başlangıç tarihindeki yaş (ay olarak)
  let months: number | null = null;
  if (today && month !== "" && year !== "") {
    const by = Number(year);
    const bm = Number(month);
    const [ry, rm] = when === "now" ? [ty, tm] : [nextSeptYear, 8];
    const born = (ty - by) * 12 + (tm - bm); // bugünkü yaş: doğum gelecekteyse geçersiz
    if (born >= 0) months = (ry - by) * 12 + (rm - bm);
  }

  const match = months === null ? null : classes.find((c) => months! >= c.minMonths && months! < c.maxMonths);
  const tooYoung = months !== null && months < classes[0].minMonths;
  const tooOld = months !== null && months >= classes[classes.length - 1].maxMonths;

  const ageText =
    months === null ? "" : months < 24 ? fill(labels.ageOnlyMonths, { m: months }) : fill(labels.age, { y: Math.floor(months / 12), m: months % 12 });
  const whenText = when === "now" ? labels.whenNow : fill(labels.whenNext, { year: nextSeptYear });
  const start = when === "now" ? startOptions[0] : startOptions[1];

  const tourHref = (option?: string) => {
    const params = new URLSearchParams();
    if (option) params.set("sinif", option);
    params.set("donem", start);
    if (ageText) params.set("yas", ageText);
    return `/${lang}/kayit?${params.toString()}#gezi`;
  };

  const select =
    "mt-2 h-14 w-full rounded-2xl border-2 border-ink/15 bg-paper px-4 text-lg font-bold text-ink outline-none transition focus:border-sky disabled:opacity-60";

  return (
    <div className="grid gap-6 rounded-[2.25rem] border-2 border-ink bg-paper p-5 shadow-[8px_8px_0_#1f2b45] md:grid-cols-[1fr_1.15fr] md:p-8">
      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm font-extrabold uppercase tracking-wider text-slate">
            {labels.month}
            <select value={month} onChange={(e) => setMonth(e.target.value)} className={select} disabled={!today}>
              <option value="">—</option>
              {labels.months.map((m, i) => (
                <option key={m} value={i}>
                  {m}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-extrabold uppercase tracking-wider text-slate">
            {labels.year}
            <select value={year} onChange={(e) => setYear(e.target.value)} className={select} disabled={!today}>
              <option value="">—</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </label>
        </div>
        <fieldset>
          <legend className="text-sm font-extrabold uppercase tracking-wider text-slate">{labels.when}</legend>
          <div className="mt-2 grid grid-cols-2 gap-2 rounded-2xl bg-cream p-1.5">
            {(["now", "next"] as const).map((w) => (
              <label
                key={w}
                className="flex h-12 cursor-pointer items-center justify-center rounded-xl text-base font-extrabold transition has-checked:bg-ink has-checked:text-paper"
              >
                <input type="radio" name="ne-zaman" value={w} checked={when === w} onChange={() => setWhen(w)} className="sr-only" />
                {w === "now" ? labels.whenNow : today ? fill(labels.whenNext, { year: nextSeptYear }) : "…"}
              </label>
            ))}
          </div>
        </fieldset>
        <ul className="hidden gap-2 md:flex md:flex-wrap" aria-hidden="true">
          {classes.map((c) => (
            <li
              key={c.key}
              className={`rounded-full border-2 px-3 py-1 text-sm font-bold transition ${match?.key === c.key ? `${tones[c.tone].solid} border-ink` : "border-ink/10 text-slate"}`}
            >
              {c.name} · {c.ages}
            </li>
          ))}
        </ul>
      </div>

      <div aria-live="polite" className="md:min-h-[19rem]">
        {match ? (
          <div className={`flex h-full flex-col overflow-hidden rounded-[1.75rem] border-2 border-ink ${tones[match.tone].soft}`}>
            <div className={`flex items-center justify-between gap-4 px-6 py-4 ${tones[match.tone].solid}`}>
              <div>
                <p className="font-display text-3xl font-semibold leading-tight md:text-4xl">{match.name}</p>
                <p className="font-bold opacity-80">{match.ages}</p>
              </div>
              <Kite className="kite-float h-14 w-10 shrink-0" />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-sm font-extrabold uppercase tracking-wider text-slate">
                {ageText} · {fill(labels.resultFor, { when: whenText })}
              </p>
              <p className="mt-2 font-display text-2xl font-medium leading-snug">{match.tagline}</p>
              <ul className="mt-4 space-y-1.5">
                {match.focus.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-ink" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center gap-2 text-sm font-bold">
                <span className="rounded-full bg-paper px-3 py-1.5 ring-1 ring-ink/15">{fill(ratio, { t: match.teachers, n: match.size })}</span>
                <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 ring-1 ${match.seats > 0 ? "bg-paper ring-leaf" : "bg-paper ring-coral"}`}>
                  <span aria-hidden="true" className={`h-2 w-2 rounded-full ${match.seats > 0 ? "bg-leaf" : "bg-coral"}`} />
                  {match.seats > 0 ? fill(labels.seats, { n: match.seats }) : labels.full}
                </span>
              </div>
              <div className="mt-auto pt-6">
                <Link
                  href={tourHref(match.option)}
                  className="flex h-13 items-center justify-center gap-2 rounded-full bg-sky px-6 text-base font-extrabold text-white shadow-[0_4px_0_#1f2b45] transition hover:translate-y-0.5 hover:shadow-[0_2px_0_#1f2b45]"
                >
                  {match.seats > 0 ? labels.cta : labels.ctaWaitlist} →
                </Link>
                <p className="mt-2 text-center text-xs text-slate">{labels.seatsNote}</p>
              </div>
            </div>
          </div>
        ) : tooYoung || tooOld ? (
          <div className="flex h-full flex-col justify-center rounded-[1.75rem] border-2 border-dashed border-ink/25 bg-cream p-7">
            <p className="text-sm font-extrabold uppercase tracking-wider text-slate">{ageText}</p>
            <p className="mt-2 font-display text-3xl font-semibold">{tooYoung ? labels.tooYoung.title : labels.tooOld.title}</p>
            <p className="mt-2 text-lg text-slate">{tooYoung ? labels.tooYoung.text : labels.tooOld.text}</p>
            <div className="mt-6">
              <Link href={tooYoung ? tourHref() : `/${lang}/iletisim`} className="inline-flex h-12 items-center rounded-full border-2 border-ink px-6 font-extrabold transition hover:bg-ink hover:text-paper">
                {tooYoung ? labels.ctaWaitlist : labels.write} →
              </Link>
            </div>
          </div>
        ) : (
          <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-[1.75rem] border-2 border-dashed border-ink/20 bg-mist/60 p-6 text-center md:p-8">
            <Kite className="kite-float h-20 w-14 md:h-28 md:w-20" />
            <p className="mt-5 max-w-xs font-display text-2xl font-medium text-slate">{labels.placeholder}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// Kayıt sayfasında: adresteki ?sinif=…&donem=…&yas=… değerlerini gezi formuna yazar.
const fieldFor: Record<string, string> = { sinif: "sınıf", donem: "başlangıç", yas: "çocuğun yaşı" };

export function PrefillFromQuery() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    for (const [key, name] of Object.entries(fieldFor)) {
      const value = params.get(key);
      if (!value) continue;
      const radio = document.querySelector<HTMLInputElement>(`input[type="radio"][name="${name}"][value="${CSS.escape(value)}"]`);
      if (radio) {
        radio.checked = true;
        continue;
      }
      const el = document.querySelector<HTMLInputElement | HTMLSelectElement>(`[name="${name}"]:not([type="radio"])`);
      if (el) el.value = value;
    }
  }, []);
  return null;
}
