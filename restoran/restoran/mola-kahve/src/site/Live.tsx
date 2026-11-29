"use client";

import { useState, useSyncExternalStore } from "react";
import { trackClick } from "@/kit/track";

// Tarayıcıda çalışan parçalar: "şu an açık mı" rozeti ve gel-al sipariş sepeti.

type Schedule = { days: number[]; opens: string; closes: string };
type StatusKey = "open" | "opensToday" | "opensTomorrow" | "opensTuesday";

const toMin = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return h * 60 + m;
};

// Saat her zaman İstanbul saatine göre hesaplanır.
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
  const status = useSyncExternalStore(everyMinute, () => statusFor(schedule), () => null);
  const open = status === "open";
  return (
    <p className={`inline-flex min-h-9 items-center gap-2.5 ${className}`} aria-live="polite">
      {status ? (
        <>
          <span aria-hidden="true" className="relative flex h-2.5 w-2.5">
            {open ? <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" /> : null}
            <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${open ? "bg-emerald-600" : "bg-tomato"}`} />
          </span>
          {labels[status]}
        </>
      ) : null}
    </p>
  );
}

// ---------- Gel-al sipariş ----------

type OrderItem = { id: string; name: string; note?: string; price: number };
type OrderGroup = { id: string; title: string; note?: string; items: OrderItem[] };
type OrderLabels = {
  add: string;
  remove: string;
  summary: string;
  empty: string;
  total: string;
  pickup: string;
  pickupOptions: string[];
  name: string;
  note: string;
  notePlaceholder: string;
  send: string;
  payNote: string;
  message: { hello: string; pickup: string; name: string; note: string; total: string; thanks: string };
};

export function OrderBuilder({
  locale,
  groups,
  labels,
  whatsapp,
}: {
  locale: string;
  groups: OrderGroup[];
  labels: OrderLabels;
  whatsapp: string;
}) {
  const [qty, setQty] = useState<Record<string, number>>({});
  const [pickup, setPickup] = useState(labels.pickupOptions[0]);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");

  const money = (v: number) =>
    new Intl.NumberFormat(locale === "tr" ? "tr-TR" : "en-GB", {
      style: "currency",
      currency: "TRY",
      maximumFractionDigits: 0,
    }).format(v);

  const all = groups.flatMap((g) => g.items);
  const lines = all.filter((i) => (qty[i.id] ?? 0) > 0).map((i) => ({ ...i, count: qty[i.id] }));
  const total = lines.reduce((sum, l) => sum + l.price * l.count, 0);
  const count = lines.reduce((sum, l) => sum + l.count, 0);

  const change = (id: string, delta: number) =>
    setQty((q) => ({ ...q, [id]: Math.max(0, Math.min(20, (q[id] ?? 0) + delta)) }));

  const m = labels.message;
  const text = [
    m.hello,
    ...lines.map((l) => `${l.count} × ${l.name} — ${money(l.price * l.count)}`),
    `${m.total}: ${money(total)}`,
    `${m.pickup}: ${pickup}`,
    name.trim() ? `${m.name}: ${name.trim()}` : "",
    note.trim() ? `${m.note}: ${note.trim()}` : "",
    m.thanks,
  ]
    .filter(Boolean)
    .join("\n");
  const href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;

  const stepper = "flex h-9 w-9 items-center justify-center rounded-full border-2 border-bean/30 text-lg font-bold leading-none transition hover:border-bean hover:bg-bean hover:text-paper";

  return (
    <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-12">
        {groups.map((g) => (
          <section key={g.id}>
            <div className="flex items-baseline justify-between gap-4 border-b-2 border-bean/15 pb-3">
              <h2 className="font-display text-3xl">{g.title}</h2>
              {g.note ? <p className="text-sm text-roast">{g.note}</p> : null}
            </div>
            <ul className="divide-y divide-bean/10">
              {g.items.map((i) => {
                const n = qty[i.id] ?? 0;
                return (
                  <li key={i.id} className="flex items-center gap-4 py-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-lg font-bold">{i.name}</p>
                      {i.note ? <p className="text-sm text-roast">{i.note}</p> : null}
                    </div>
                    <p className="w-20 text-right font-bold tabular-nums">{money(i.price)}</p>
                    {n > 0 ? (
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => change(i.id, -1)} className={stepper} aria-label={`${labels.remove}: ${i.name}`}>
                          −
                        </button>
                        <span className="w-6 text-center text-lg font-bold tabular-nums" aria-live="polite">
                          {n}
                        </span>
                        <button type="button" onClick={() => change(i.id, 1)} className={stepper} aria-label={`${labels.add}: ${i.name}`}>
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => change(i.id, 1)}
                        className="h-9 rounded-full bg-bean px-5 text-sm font-bold text-paper transition hover:bg-tomato"
                        aria-label={`${labels.add}: ${i.name}`}
                      >
                        {labels.add}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      {/* Sipariş özeti: geniş ekranda kaydırırken yanda kalır */}
      <aside id="ozet" className="scroll-mt-24 lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-3xl bg-bean p-6 text-paper shadow-[6px_6px_0_#b24a28] md:p-8">
          <h2 className="font-display text-3xl">{labels.summary}</h2>
          {lines.length ? (
            <ul className="mt-5 space-y-2">
              {lines.map((l) => (
                <li key={l.id} className="flex justify-between gap-4">
                  <span>
                    <span className="tabular-nums text-paper/70">{l.count} ×</span> {l.name}
                  </span>
                  <span className="tabular-nums">{money(l.price * l.count)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-5 text-paper/70">{labels.empty}</p>
          )}
          <div className="mt-5 flex items-baseline justify-between border-t border-paper/20 pt-4">
            <span className="font-bold">{labels.total}</span>
            <span className="font-display text-3xl tabular-nums">{money(total)}</span>
          </div>

          <fieldset className="mt-6">
            <legend className="text-sm font-bold">{labels.pickup}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {labels.pickupOptions.map((o) => (
                <label
                  key={o}
                  className="cursor-pointer rounded-full border border-paper/30 px-3.5 py-1.5 text-sm transition hover:border-paper has-checked:border-paper has-checked:bg-paper has-checked:text-bean"
                >
                  <input type="radio" name="alis" value={o} checked={pickup === o} onChange={() => setPickup(o)} className="sr-only" />
                  {o}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="mt-5 block text-sm font-bold">
            {labels.name}
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={60}
              autoComplete="given-name"
              className="mt-1.5 w-full rounded-xl border border-paper/25 bg-paper/10 px-4 py-2.5 text-base font-normal text-paper outline-none placeholder:text-paper/40 focus:border-paper"
            />
          </label>
          <label className="mt-4 block text-sm font-bold">
            {labels.note}
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={160}
              placeholder={labels.notePlaceholder}
              className="mt-1.5 w-full rounded-xl border border-paper/25 bg-paper/10 px-4 py-2.5 text-base font-normal text-paper outline-none placeholder:text-paper/40 focus:border-paper"
            />
          </label>

          {lines.length ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackClick("whatsapp")}
              className="mt-7 flex h-13 items-center justify-center gap-2 rounded-full bg-[#25D366] text-base font-bold text-black transition hover:brightness-95"
            >
              {labels.send}
            </a>
          ) : (
            <button type="button" disabled className="mt-7 flex h-13 w-full cursor-not-allowed items-center justify-center rounded-full bg-paper/15 text-base font-bold text-paper/50">
              {labels.send}
            </button>
          )}
          <p className="mt-3 text-center text-xs text-paper/60">{labels.payNote}</p>
        </div>
      </aside>

      {/* Telefonda: sepette ürün varsa alttaki çubuğun üstünde küçük bir özet şeridi */}
      {count > 0 ? (
        <a
          href="#ozet"
          className="fixed inset-x-3 bottom-[5.25rem] z-30 flex items-center justify-between rounded-full bg-tomato px-5 py-3 text-paper shadow-lg lg:hidden"
        >
          <span className="font-bold">
            {labels.summary} · <span className="tabular-nums">{count}</span>
          </span>
          <span className="font-bold tabular-nums">{money(total)} →</span>
        </a>
      ) : null}
    </div>
  );
}
