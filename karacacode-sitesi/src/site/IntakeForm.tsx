"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import type { Texts } from "./content";
import { Icon, type IconName } from "./ui";
import { works, type SectorKey } from "./works";

type Status = "idle" | "sending" | "ok" | "error" | "invalid" | "nosector";

export type SectorOption = { key: SectorKey | "diger"; slug: string; title: string; short: string };

const sectorIcons: Record<SectorKey | "diger", IconName> = {
  dis: "tooth",
  sac: "sparkle",
  konut: "building",
  restoran: "utensils",
  otel: "bed",
  beach: "sun",
  dugun: "heart",
  kres: "kite",
  surucu: "wheel",
  diger: "grid",
};

// Örnek site kartındaki "Bu tasarımı istiyorum" adrese ?tasarim=<slug> ekler.
// Sayfa statik üretildiği için adres yalnızca tarayıcıda okunur.
const noSubscribe = () => () => {};
const readDesign = () => new URLSearchParams(window.location.search).get("tasarim");
const noDesign = () => null;

// Kısa demo formu: 1) sektör, 2) iletişim bilgileri. Gerisini telefonda konuşuruz.
export function IntakeForm({
  t,
  sectors,
  locale,
  defaultSector,
}: {
  t: Texts["intake"];
  sectors: SectorOption[];
  locale: string;
  defaultSector?: SectorKey;
}) {
  const [sector, setSector] = useState<string>(defaultSector ?? "");
  const [status, setStatus] = useState<Status>("idle");
  const designSlug = useSyncExternalStore(noSubscribe, readDesign, noDesign);
  const designName = designSlug ? works.find((w) => w.slug === designSlug)?.name : undefined;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!sector) {
      setStatus("nosector");
      return;
    }
    const form = event.currentTarget;
    const data = new FormData(form);
    const chosen = sectors.find((s) => s.key === sector);
    setStatus("sending");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          type: "form",
          kind: "demo isteği",
          name: data.get("name"),
          phone: data.get("phone"),
          message: data.get("message"),
          fields: {
            "işletme adı": data.get("business"),
            "e-posta": data.get("email"),
            "mevcut site": data.get("site"),
            "beğenilen tasarım": designName ?? "",
          },
          website: data.get("website"), // bot tuzağı, insan doldurmaz
          consent: data.get("consent") === "on",
          locale,
          sector: `ajans-${chosen?.slug ?? "diger"}`,
          page: window.location.pathname,
        }),
      });
      if (response.status === 400) {
        setStatus("invalid");
        return;
      }
      if (!response.ok) throw new Error("send failed");
      setStatus("ok");
      form.reset();
      setSector(defaultSector ?? "");
    } catch {
      setStatus("error");
    }
  }

  const input =
    "mt-1.5 w-full rounded border border-white/[0.15] bg-lowest px-4 py-3 text-[16px] text-ink placeholder:text-dim/70 focus:border-sky focus:outline-none";
  const lbl = "block text-[15px] text-mute";
  const opt = <span className="text-sm text-dim"> ({t.optional})</span>;

  return (
    <div className="rounded-xl border border-white/[0.08] bg-low p-5 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.6)] md:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-2xl font-semibold text-ink">{t.title}</h3>
        <p className="text-sm text-dim">{t.hint}</p>
      </div>

      {designName ? (
        <p className="mt-4 rounded border border-sky/30 bg-sky/5 px-4 py-2.5 text-[15px] text-ink">
          <span className="text-dim">{t.chosenDesign}:</span> <strong className="font-semibold">{designName}</strong>
        </p>
      ) : null}

      <form onSubmit={onSubmit} className="mt-6 space-y-8">
        <fieldset>
          <legend className="text-[17px] font-semibold text-ink">
            <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky text-sm text-on-sky">1</span>
            {t.s1} <span className="text-sky">*</span>
          </legend>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {sectors.map((s) => {
              const on = sector === s.key;
              return (
                <label
                  key={s.key}
                  className={`flex cursor-pointer items-center gap-3 rounded border p-3.5 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-sky/50 ${
                    s.key === "diger" && sectors.length % 2 ? "sm:col-span-2" : ""
                  } ${
                    on ? "border-sky bg-sky/10" : "border-white/[0.1] bg-card/60 hover:border-white/25"
                  }`}
                >
                  <input type="radio" name="sector" value={s.key} checked={on} onChange={() => setSector(s.key)} className="sr-only" />
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded ${on ? "bg-sky text-on-sky" : "bg-white/5 text-mute"}`}>
                    <Icon name={sectorIcons[s.key]} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[15px] font-semibold text-ink">{s.title}</span>
                    <span className="block text-[13px] text-dim">{s.short}</span>
                  </span>
                  {on ? <Icon name="check" className="ml-auto h-5 w-5 shrink-0 text-sky" /> : null}
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-[17px] font-semibold text-ink">
            <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky text-sm text-on-sky">2</span>
            {t.s2}
          </legend>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className={lbl}>
              {t.name} <span className="text-sky">*</span>
              <input name="name" required minLength={2} maxLength={100} autoComplete="name" className={input} />
            </label>
            <label className={lbl}>
              {t.business} <span className="text-sky">*</span>
              <input name="business" required maxLength={120} autoComplete="organization" className={input} />
            </label>
            <label className={lbl}>
              {t.phone} <span className="text-sky">*</span>
              <input name="phone" type="tel" required inputMode="tel" autoComplete="tel" placeholder="05XX XXX XX XX" className={input} />
            </label>
            <label className={lbl}>
              {t.email}
              {opt}
              <input name="email" type="email" maxLength={120} autoComplete="email" className={input} />
            </label>
            <label className={`${lbl} sm:col-span-2`}>
              {t.site}
              {opt}
              <input name="site" maxLength={200} placeholder="www…" className={input} />
            </label>
            <label className={`${lbl} sm:col-span-2`}>
              {t.note}
              {opt}
              <textarea name="message" rows={3} maxLength={2000} placeholder={t.notePlaceholder} className={`${input} resize-y`} />
            </label>
          </div>
        </fieldset>

        {/* Bot tuzağı: ekranda görünmez, klavyeyle de odaklanılmaz. */}
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

        <div>
          {/* Onay kutusu bilerek boş gelir (KVKK). */}
          <label className="flex items-start gap-3 text-[15px] text-mute">
            <input type="checkbox" name="consent" required className="mt-1 h-5 w-5 shrink-0 accent-[#38bdf8]" />
            <span>{t.consent}</span>
          </label>

          <button
            type="submit"
            disabled={status === "sending"}
            className="glow mt-6 inline-flex h-14 w-full items-center justify-center gap-2 rounded bg-sky px-7 text-[17px] font-semibold text-on-sky transition-all hover:bg-sky-soft disabled:opacity-60"
          >
            {status === "sending" ? t.sending : t.submit}
            <Icon name="send" className="h-4 w-4" />
          </button>

          <p role="status" aria-live="polite" className={`mt-4 text-[15px] ${status === "ok" ? "text-mint" : "text-danger"}`}>
            {status === "ok" ? t.success : null}
            {status === "error" ? t.error : null}
            {status === "invalid" ? t.invalid : null}
            {status === "nosector" ? t.pickSector : null}
          </p>
          <p className="mt-1 flex items-center gap-2 text-sm text-dim">
            <Icon name="lock" className="h-4 w-4 shrink-0" />
            {t.privacy}
          </p>
        </div>
      </form>
    </div>
  );
}
