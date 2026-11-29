"use client";

import { useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore, type FormEvent } from "react";

// Tarayıcıda çalışan küçük parçalar: "şu an açık mı" rozeti, açılıştaki hızlı rezervasyon
// çubuğu ve rezervasyon formunu adresteki seçimlerle dolduran yardımcı.

type Schedule = { days: number[]; opens: string; closes: string };
type StatusKey = "open" | "opensToday" | "opensTomorrow" | "opensTuesday";

const toMin = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return h * 60 + m;
};

// Saat her zaman İstanbul saatine göre hesaplanır (ziyaretçi yurt dışında olsa bile).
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

function statusFor(s: Schedule): StatusKey {
  const { day, min } = istanbulNow();
  const openDay = s.days.includes(day);
  if (openDay && min >= toMin(s.opens) && min < toMin(s.closes)) return "open";
  if (openDay && min < toMin(s.opens)) return "opensToday";
  return s.days.includes((day + 1) % 7) ? "opensTomorrow" : "opensTuesday";
}

const everyMinute = (onChange: () => void) => {
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
};

export function OpenStatus({
  schedule,
  labels,
  className = "",
}: {
  schedule: Schedule;
  labels: Record<StatusKey, string>;
  className?: string;
}) {
  // Sunucuda (statik HTML) boş; tarayıcıda o anki duruma göre dolar.
  const status = useSyncExternalStore(everyMinute, () => statusFor(schedule), () => null);
  const open = status === "open";
  return (
    <p className={`inline-flex min-h-8 items-center gap-2.5 ${className}`} aria-live="polite">
      {status ? (
        <>
          <span aria-hidden="true" className="relative flex h-2.5 w-2.5">
            {open ? <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" /> : null}
            <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${open ? "bg-emerald-400" : "bg-copper"}`} />
          </span>
          {labels[status]}
        </>
      ) : null}
    </p>
  );
}

// Bugünün tarihi (yyyy-mm-dd). Sunucuda boş döner.
const noop = () => () => {};
function localToday() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

// Açılıştaki hızlı rezervasyon çubuğu: seçimleri rezervasyon sayfasındaki forma taşır.
// router.push kullanılıyor çünkü demo kopyasında adresin başına /demo/<slug> (basePath) eklenir.
export function QuickBook({
  lang,
  times,
  guests,
  labels,
}: {
  lang: string;
  times: string[];
  guests: string[];
  labels: { date: string; time: string; guests: string; submit: string };
}) {
  const router = useRouter();
  const today = useSyncExternalStore(noop, localToday, () => undefined);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const params = new URLSearchParams();
    for (const key of ["tarih", "saat", "kisi"]) {
      const value = String(data.get(key) ?? "");
      if (value) params.set(key, value);
    }
    const query = params.toString();
    router.push(`/${lang}/rezervasyon${query ? `?${query}` : ""}#talep`);
  }

  const field = "flex flex-col gap-1 px-5 py-3 text-left";
  const label = "text-[11px] font-semibold uppercase tracking-[0.24em] text-copper";
  const input = "w-full bg-transparent text-base text-cream outline-none [color-scheme:dark]";

  return (
    <form
      onSubmit={onSubmit}
      className="grid overflow-hidden border border-cream/15 bg-coal/70 backdrop-blur-md sm:grid-cols-[1.2fr_1fr_0.8fr_auto] sm:divide-x sm:divide-cream/10"
    >
      <label className={`${field} border-b border-cream/10 sm:border-b-0`}>
        <span className={label}>{labels.date}</span>
        <input type="date" name="tarih" min={today} defaultValue={today} className={input} />
      </label>
      <label className={`${field} border-b border-cream/10 sm:border-b-0`}>
        <span className={label}>{labels.time}</span>
        <select name="saat" defaultValue="20:00" className={`${input} bg-coal`}>
          {times.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>
      <label className={field}>
        <span className={label}>{labels.guests}</span>
        <select name="kisi" defaultValue="2" className={`${input} bg-coal`}>
          {guests.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="m-2 inline-flex h-14 items-center justify-center gap-3 bg-copper px-8 text-sm font-semibold uppercase tracking-[0.2em] text-coal transition hover:bg-ember"
      >
        {labels.submit}
        <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}

// Rezervasyon sayfasında: adresteki ?tarih=…&saat=…&kisi=… değerlerini forma yazar.
// Saat ve kişi sayısı çip (radyo düğmesi) olduğu için doğru seçenek işaretlenir.
const fieldFor: Record<string, string> = { tarih: "tarih", saat: "saat", kisi: "kişi sayısı" };

export function PrefillFromQuery() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    for (const [key, name] of Object.entries(fieldFor)) {
      const value = params.get(key);
      if (!value) continue;
      const radio = document.querySelector<HTMLInputElement>(
        `input[type="radio"][name="${name}"][value="${CSS.escape(value)}"]`,
      );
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
