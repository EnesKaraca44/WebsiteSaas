"use client";

import { useState, type FormEvent, type ReactNode } from "react";

export type ExtraField = {
  name: string; // Kayıtta görünen anahtar, örn: "tarih"
  label: string;
  type?: "text" | "date" | "time" | "number" | "select" | "email";
  options?: string[]; // type "select" ise seçenekler
  required?: boolean;
  min?: number;
  max?: number;
  placeholder?: string;
  defaultValue?: string; // Önceden seçili değer (örn. sektör sayfasında sektör)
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
  intro?: ReactNode; // Başlığın altında kısa açıklama (isteğe bağlı)
  submitLabel?: string;
  // Her tasarımın kendi görünümü için sınıf geçersiz kılma.
  classes?: { form?: string; label?: string; input?: string; button?: string; title?: string; status?: string };
};

type Status = "idle" | "sending" | "ok" | "error" | "invalid";

export function LeadForm({
  locale,
  sector,
  labels,
  extra = [],
  kind = "form",
  showMessage = true,
  title,
  intro,
  submitLabel,
  classes = {},
}: Props) {
  const [status, setStatus] = useState<Status>("idle");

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

  return (
    <form onSubmit={onSubmit} className={classes.form ?? "space-y-4"}>
      <h2 className={classes.title ?? "text-xl font-semibold"}>
        {title ?? labels.title}
      </h2>
      {intro}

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
          placeholder="+90 555 000 00 00"
          className={input}
        />
      </label>

      {extra.map((f) => (
        <label key={f.name} className={label}>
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
              min={f.min}
              max={f.max}
              placeholder={f.placeholder}
              defaultValue={f.defaultValue}
              className={input}
            />
          )}
        </label>
      ))}

      {showMessage ? (
        <label className={label}>
          {labels.message}
          <textarea
            name="message"
            rows={3}
            maxLength={2000}
            className={input}
          />
        </label>
      ) : null}

      {/* Bot tuzağı: ekranda görünmez, klavyeyle de odaklanılmaz. */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      {/* Onay kutusu bilerek boş gelir (KVKK). */}
      <label className="flex items-start gap-3 text-sm">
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
