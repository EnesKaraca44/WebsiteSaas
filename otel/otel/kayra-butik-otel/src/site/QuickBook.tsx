"use client";

import { useRouter } from "next/navigation";
import { useEffect, type FormEvent } from "react";

// Açılıştaki hızlı müsaitlik çubuğu: tarihleri ve kişi sayısını rezervasyon sayfasına taşır.
// router.push kullanılıyor çünkü demo kopyasında adresin başına /demo/<slug> (basePath) eklenir.
export function QuickBook({
  lang,
  labels,
}: {
  lang: string;
  labels: { checkIn: string; checkOut: string; guests: string; submit: string };
}) {
  const router = useRouter();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const params = new URLSearchParams();
    for (const key of ["giris", "cikis", "kisi"]) {
      const value = String(data.get(key) ?? "");
      if (value) params.set(key, value);
    }
    const query = params.toString();
    router.push(`/${lang}/rezervasyon${query ? `?${query}` : ""}#talep`);
  }

  const field = "flex flex-col gap-1 px-5 py-3 text-left";
  const label = "text-[11px] font-medium uppercase tracking-[0.22em] text-soft";
  const input = "w-full bg-transparent text-base text-ink outline-none [color-scheme:light]";

  return (
    <form
      onSubmit={onSubmit}
      className="grid overflow-hidden rounded-2xl bg-stone text-ink shadow-[0_24px_60px_-20px_rgba(20,35,45,0.45)] sm:grid-cols-[1fr_1fr_0.7fr_auto] sm:divide-x sm:divide-ink/10"
    >
      <label className={`${field} border-b border-ink/10 sm:border-b-0`}>
        <span className={label}>{labels.checkIn}</span>
        <input type="date" name="giris" className={input} />
      </label>
      <label className={`${field} border-b border-ink/10 sm:border-b-0`}>
        <span className={label}>{labels.checkOut}</span>
        <input type="date" name="cikis" className={input} />
      </label>
      <label className={field}>
        <span className={label}>{labels.guests}</span>
        <select name="kisi" defaultValue="2" className={input}>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="m-2 inline-flex h-14 items-center justify-center rounded-xl bg-ink px-8 text-sm font-medium uppercase tracking-[0.18em] text-stone transition hover:bg-sea-dark"
      >
        {labels.submit}
      </button>
    </form>
  );
}

// Rezervasyon sayfasında: adresteki ?giris=…&cikis=…&kisi=…&oda=… değerlerini forma yazar.
const fieldFor: Record<string, string> = {
  giris: "giriş",
  cikis: "çıkış",
  kisi: "kişi sayısı",
  oda: "oda tipi",
};

export function PrefillFromQuery() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    for (const [key, name] of Object.entries(fieldFor)) {
      const value = params.get(key);
      const el = document.querySelector<HTMLInputElement | HTMLSelectElement>(`[name="${name}"]`);
      if (value && el) el.value = value;
    }
  }, []);
  return null;
}
