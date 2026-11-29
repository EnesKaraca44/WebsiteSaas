"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";

export type ExtraField = {
  name: string; // Kayıtta görünen anahtar, örn: "tarih"
  label: string;
  // "chips": seçenekler dokunmatik düğmeler olarak dizilir (saat, kişi sayısı gibi kısa seçimler)
  type?: "text" | "date" | "time" | "number" | "select" | "email" | "chips";
  options?: string[]; // type "select" veya "chips" ise seçenekler
  required?: boolean;
  // Tarih alanında "today": geçmiş günler seçilemez (tarayıcıda hesaplanır)
  min?: number | string;
  max?: number | string;
  placeholder?: string;
  defaultValue?: string; // Önceden seçili değer; tarih alanında "today" bugünü yazar
  wide?: boolean; // İki sütunlu formda tam satır kaplasın
};

type Props = {
  locale: string;
  sector: string;
  labels: {
    title: string;
    name: string;
    phone: string;
    message: string;
    consent: string;
    submit: string;
    sending: string;
    success: string;
    error: string;
    invalid: string;
  };
  // Rezervasyon, randevu, grup daveti gibi forma özel ek alanlar.
  extra?: ExtraField[];
  kind?: string; // Kayıtta "tür": form, rezervasyon, randevu ...
  showMessage?: boolean; // Varsayılan: mesaj kutusu görünür
  title?: string; // Başlığı projeye göre değiştirmek için
  submitLabel?: string;
  // Her tasarımın kendi görünümü için sınıf geçersiz kılma.
  classes?: {
    form?: string;
    label?: string;
    input?: string;
    button?: string;
    title?: string;
    status?: string;
    chips?: string; // çip grubunun kapsayıcısı
    chip?: string; // tek çip (label); seçili hali için has-checked: kullanın
    grid?: string; // ad, telefon ve ek alanların dizildiği kapsayıcı
    consent?: string;
  };
};

type Status = "idle" | "sending" | "ok" | "error" | "invalid";

// Bugünün tarihi (yyyy-mm-dd, ziyaretçinin saat diliminde). Sunucuda boş döner,
// böylece statik HTML ile ilk tarayıcı çizimi aynı olur.
const noop = () => () => {};
function localToday() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function LeadForm({
  locale,
  sector,
  labels,
  extra = [],
  kind = "form",
  showMessage = true,
  title,
  submitLabel,
  classes = {},
}: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const today = useSyncExternalStore(noop, localToday, () => undefined);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");

    const fields: Record<string, string> = {};
    for (const f of extra) fields[f.name] = String(data.get(f.name) ?? "");

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          type: "form",
          kind,
          name: data.get("name"),
          phone: data.get("phone"),
          message: data.get("message"),
          fields,
          website: data.get("website"), // bot tuzağı, insan doldurmaz
          consent: data.get("consent") === "on",
          locale,
          sector,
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
    } catch {
      setStatus("error");
    }
  }

  const label = classes.label ?? "block text-sm";
  const input =
    classes.input ??
    "w-full rounded-md border border-black/25 bg-white px-3 py-2 text-base text-black";
  const bound = (v: number | string | undefined) => (v === "today" ? today : v);

  return (
    <form onSubmit={onSubmit} className={classes.form ?? "space-y-4"}>
      <h2 className={classes.title ?? "text-xl font-semibold"}>
        {title ?? labels.title}
      </h2>

      <div className={classes.grid ?? "space-y-4"}>
        <label className={label}>
          {labels.name}
          <input
            name="name"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
            className={input}
          />
        </label>

        <label className={label}>
          {labels.phone}
          <input
            name="phone"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            placeholder="0555 000 00 00"
            className={input}
          />
        </label>

        {extra.map((f) =>
          f.type === "chips" ? (
            <fieldset key={f.name} className={`${label} ${f.wide ? "col-span-full" : ""}`}>
              <legend className="mb-2">{f.label}</legend>
              <div className={classes.chips ?? "flex flex-wrap gap-2"}>
                {f.options?.map((o, i) => (
                  <label
                    key={o}
                    className={
                      classes.chip ??
                      "cursor-pointer rounded-full border border-black/25 px-4 py-2 has-checked:bg-black has-checked:text-white"
                    }
                  >
                    <input
                      type="radio"
                      name={f.name}
                      value={o}
                      required={f.required && i === 0}
                      defaultChecked={f.defaultValue === o}
                      className="sr-only"
                    />
                    {o}
                  </label>
                ))}
              </div>
            </fieldset>
          ) : (
            <label key={f.name} className={`${label} ${f.wide ? "col-span-full" : ""}`}>
              {f.label}
              {f.type === "select" ? (
                <select name={f.name} required={f.required} className={input} defaultValue={f.defaultValue ?? ""}>
                  <option value="" disabled>
                    —
                  </option>
                  {f.options?.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  name={f.name}
                  type={f.type ?? "text"}
                  required={f.required}
                  min={bound(f.min)}
                  max={bound(f.max)}
                  placeholder={f.placeholder}
                  defaultValue={f.defaultValue === "today" ? today : f.defaultValue}
                  className={input}
                />
              )}
            </label>
          ),
        )}

        {showMessage ? (
          <label className={`${label} col-span-full`}>
            {labels.message}
            <textarea
              name="message"
              rows={3}
              maxLength={2000}
              className={input}
            />
          </label>
        ) : null}
      </div>

      {/* Bot tuzağı: ekranda görünmez, klavyeyle de odaklanılmaz. */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      {/* Onay kutusu bilerek boş gelir (KVKK). */}
      <label className={classes.consent ?? "flex items-start gap-3 text-sm"}>
        <input type="checkbox" name="consent" required className="mt-1" />
        <span>{labels.consent}</span>
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className={
          classes.button ??
          "h-12 w-full rounded-md bg-black px-6 text-base font-semibold text-white disabled:opacity-60"
        }
      >
        {status === "sending" ? labels.sending : (submitLabel ?? labels.submit)}
      </button>

      <p
        role="status"
        aria-live="polite"
        className={classes.status ?? "text-sm"}
      >
        {status === "ok" ? labels.success : null}
        {status === "error" ? labels.error : null}
        {status === "invalid" ? labels.invalid : null}
      </p>
    </form>
  );
}
