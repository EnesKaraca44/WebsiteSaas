import Link from "next/link";
import QRCode from "qrcode";
import type { ReactNode } from "react";
import { LeadForm } from "@/kit/components/LeadForm";
import { siteConfig } from "@/kit/config";
import type { Dictionary } from "@/kit/dictionaries";
import type { Locale } from "@/kit/locales";
import { formatTRY, menu, pick, type MenuItem, type Texts } from "./content";
import { Photo, type PhotoKey } from "./Photo";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 md:px-8 ${className}`}>{children}</div>;
}

// Küçük, harf aralıklı bakır üst başlık. Solunda ince bir çizgi.
export function Kicker({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-copper ${
        center ? "justify-center" : ""
      }`}
    >
      <span aria-hidden="true" className="h-px w-8 bg-copper/70" />
      {children}
    </p>
  );
}

export function Heading({
  kicker,
  title,
  lead,
  center = false,
  className = "",
}: {
  kicker?: string;
  title: string;
  lead?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""} ${className}`}>
      {kicker ? <Kicker center={center}>{kicker}</Kicker> : null}
      <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] text-balance md:text-6xl">{title}</h2>
      {lead ? <p className="mt-6 text-lg leading-relaxed text-muted">{lead}</p> : null}
    </div>
  );
}

// İç sayfaların fotoğraflı başlığı
export function PageHero({
  title,
  lead,
  kicker,
  photo,
  position,
  badge,
}: {
  title: string;
  lead?: string;
  kicker?: string;
  photo: PhotoKey;
  position?: string;
  badge?: string;
}) {
  return (
    <section className="relative isolate flex min-h-[52svh] items-end overflow-hidden bg-coal">
      <Photo name={photo} alt="" priority position={position} className="-z-20" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-coal via-coal/70 to-coal/30" />
      <Container className="pb-14 pt-32 md:pb-20">
        {kicker ? <Kicker>{kicker}</Kicker> : null}
        <h1 className="mt-5 font-display text-6xl font-medium leading-none md:text-8xl">{title}</h1>
        {lead ? <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/80">{lead}</p> : null}
      </Container>
      {badge ? <span className="absolute bottom-3 right-4 text-[11px] text-cream/50">{badge}</span> : null}
    </section>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "solid",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost" | "text";
  className?: string;
}) {
  const style = {
    solid: "h-13 bg-copper px-8 text-coal hover:bg-ember",
    ghost: "h-13 border border-cream/40 px-8 text-cream hover:border-copper hover:text-copper",
    text: "text-copper hover:text-ember",
  }[variant];
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.2em] transition ${style} ${className}`}
    >
      {children}
      <span aria-hidden="true" className="transition group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}

// ---------- Menü ----------

function Row({ item, lang, signature }: { item: MenuItem; lang: Locale; signature: string }) {
  return (
    <li className="flex gap-5 py-6">
      {item.photo ? (
        <div className="relative hidden h-20 w-20 shrink-0 overflow-hidden sm:block">
          <Photo name={item.photo} alt="" sizes="80px" />
        </div>
      ) : null}
      <div className="flex-1">
        <div className="flex items-baseline gap-4">
          <h3 className="font-display text-2xl font-medium">
            {pick(item.name, lang)}
            {item.signature ? (
              <span className="ml-3 inline-block -translate-y-1 border border-copper/50 px-2 py-0.5 align-middle font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-copper">
                {signature}
              </span>
            ) : null}
          </h3>
          <span aria-hidden="true" className="flex-1 -translate-y-1.5 border-b border-dotted border-smoke" />
          <span className="font-display text-2xl text-copper tabular-nums">{formatTRY(item.price, lang)}</span>
        </div>
        <p className="mt-1 text-muted">{pick(item.desc, lang)}</p>
      </div>
    </li>
  );
}

export function MenuList({ lang, t }: { lang: Locale; t: Texts["menuPage"] }) {
  return (
    <div className="space-y-20">
      {menu.map((cat) => (
        <section key={cat.id} id={cat.id} className="scroll-mt-40">
          <h2 className="font-display text-4xl font-medium md:text-5xl">{pick(cat.title, lang)}</h2>
          {cat.note ? <p className="mt-3 max-w-xl text-muted">{pick(cat.note, lang)}</p> : null}
          <ul className="mt-4 divide-y divide-smoke/70 border-t border-smoke/70">
            {cat.items.map((item) => (
              <Row key={item.name.tr} item={item} lang={lang} signature={t.signature} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

// Üç imza tabak kartı (ana sayfa)
export function SignatureCards({ lang, t }: { lang: Locale; t: Texts["menuPage"] }) {
  const items = menu.flatMap((c) => c.items).filter((i) => i.signature);
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {items.map((i) => (
        <li key={i.name.tr} className="group">
          <div className="relative aspect-[4/5] overflow-hidden bg-ash">
            {i.photo ? (
              <Photo
                name={i.photo}
                alt={pick(i.name, lang)}
                sizes="(min-width: 768px) 30vw, 100vw"
                className="transition duration-700 group-hover:scale-105"
              />
            ) : null}
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-coal/90 via-coal/10 to-transparent" />
            <span className="absolute left-5 top-5 border border-cream/30 bg-coal/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-cream backdrop-blur">
              {t.signature}
            </span>
            <div className="absolute inset-x-0 bottom-0 p-6">
              <h3 className="font-display text-3xl font-medium leading-tight">{pick(i.name, lang)}</h3>
              <p className="mt-2 text-sm text-cream/75">{pick(i.desc, lang)}</p>
              <p className="mt-4 font-display text-2xl text-copper tabular-nums">{formatTRY(i.price, lang)}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

// Pişirme dereceleri: dört kutu, renk koyudan açığa
export function Doneness({ t }: { t: Texts["menuPage"]["doneness"] }) {
  const tones = ["#7a1f22", "#b2423f", "#c97b6a", "#a88068"];
  return (
    <section className="border border-smoke bg-char p-6 md:p-10">
      <h2 className="font-display text-3xl font-medium md:text-4xl">{t.title}</h2>
      <p className="mt-2 text-muted">{t.lead}</p>
      <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {t.levels.map((l, i) => (
          <li key={l.name} className={`relative border p-5 ${l.pick ? "border-copper" : "border-smoke"}`}>
            <span aria-hidden="true" className="block h-2 w-full" style={{ background: tones[i] }} />
            <p className="mt-4 font-display text-2xl">{l.name}</p>
            <p className="text-sm tabular-nums text-copper">{l.temp}</p>
            <p className="mt-2 text-sm text-muted">{l.text}</p>
            {l.pick ? (
              <span className="absolute -top-3 right-4 bg-copper px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-coal">
                {t.pick}
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}

// Masadaki telefon için QR kod: menü sayfasına gider. Sunucuda üretilir.
export async function QrMenu({ lang, t }: { lang: Locale; t: Texts["menuPage"] }) {
  const svg = await QRCode.toString(`${siteConfig.url}/${lang}/menu`, {
    type: "svg",
    margin: 0,
    color: { dark: "#0d0b0a", light: "#00000000" },
  });
  return (
    <div className="flex items-center gap-5 border border-smoke bg-char p-5 lg:flex-col lg:items-start">
      <div
        role="img"
        aria-label={t.qrTitle}
        className="h-28 w-28 shrink-0 bg-cream p-2.5"
        // Üretilen SVG güvenilir kaynaktan (qrcode paketi), kullanıcı girdisi içermez.
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <div>
        <h3 className="font-display text-3xl font-medium">{t.qrTitle}</h3>
        <p className="mt-2 text-muted">{t.qrText}</p>
      </div>
    </div>
  );
}

// ---------- Formlar ----------

const formClasses = {
  title: "font-display text-4xl font-medium",
  label: "block text-[11px] font-semibold uppercase tracking-[0.22em] text-muted",
  input:
    "mt-2 w-full border border-smoke bg-ash px-4 py-3 text-base font-normal normal-case tracking-normal text-cream outline-none transition [color-scheme:dark] focus:border-copper",
  button:
    "h-14 w-full bg-copper px-6 text-[13px] font-semibold uppercase tracking-[0.22em] text-coal transition hover:bg-ember disabled:opacity-60",
  form: "space-y-7",
  grid: "grid gap-5 sm:grid-cols-2",
  chips: "flex flex-wrap gap-2",
  chip: "cursor-pointer border border-smoke px-4 py-2.5 text-sm font-medium normal-case tracking-normal text-cream tabular-nums transition hover:border-copper has-checked:border-copper has-checked:bg-copper has-checked:text-coal has-focus-visible:outline-2 has-focus-visible:outline-copper",
  consent: "flex items-start gap-3 text-sm text-muted",
  status: "text-base text-copper",
};

export function ReservationForm({ lang, dict, t }: { lang: Locale; dict: Dictionary; t: Texts["reservation"] }) {
  return (
    <div id="talep" className="scroll-mt-28">
      <LeadForm
        locale={lang}
        sector={siteConfig.sector}
        kind="rezervasyon"
        title={t.formTitle}
        submitLabel={t.submit}
        labels={{ ...dict.form, message: t.message, success: t.success }}
        extra={[
          { name: "tarih", label: t.date, type: "date", min: "today", defaultValue: "today", required: true, wide: true },
          { name: "saat", label: t.time, type: "chips", options: t.times, defaultValue: "20:00", required: true, wide: true },
          { name: "kişi sayısı", label: t.people, type: "chips", options: t.guests, defaultValue: "2", required: true, wide: true },
        ]}
        classes={formClasses}
      />
      <p className="mt-2 text-sm text-muted">{t.note}</p>
    </div>
  );
}

export function EventForm({ lang, dict, t }: { lang: Locale; dict: Dictionary; t: Texts["events"] }) {
  return (
    <LeadForm
      locale={lang}
      sector={siteConfig.sector}
      kind="özel davet"
      title={t.formTitle}
      submitLabel={t.submit}
      labels={{ ...dict.form, message: t.message, success: t.success }}
      extra={[
        { name: "davet türü", label: t.occasion, type: "select", options: t.occasions, required: true },
        { name: "tarih", label: t.date, type: "date", min: "today", required: true },
        { name: "kişi sayısı", label: t.people, type: "number", min: 4, max: 32, required: true },
        { name: "menü tercihi", label: t.menuChoice, type: "select", options: t.menuChoices },
      ]}
      classes={formClasses}
    />
  );
}

export function ContactForm({ lang, dict, title }: { lang: Locale; dict: Dictionary; title: string }) {
  return (
    <LeadForm
      locale={lang}
      sector={siteConfig.sector}
      kind="mesaj"
      title={title}
      labels={dict.form}
      classes={formClasses}
    />
  );
}

// ---------- Bilgi paneli: saatler, adres, telefon ----------

const waHref = (message: string) => `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
const directionsHref = siteConfig.geo
  ? `https://www.google.com/maps/dir/?api=1&destination=${siteConfig.geo.lat},${siteConfig.geo.lng}`
  : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${siteConfig.address.street}, ${siteConfig.address.city}`)}`;
const phoneLabel = siteConfig.phone.replace(/^\+90(\d{3})(\d{3})(\d{2})(\d{2})$/, "0$1 $2 $3 $4");

export function HoursTable({ t }: { t: Texts["info"] }) {
  return (
    <dl className="divide-y divide-smoke/70">
      {t.hours.map((h) => (
        <div key={h.day} className="flex justify-between gap-6 py-3">
          <dt className="text-cream/90">{h.day}</dt>
          <dd className={`tabular-nums ${h.closed ? "text-muted" : "text-cream"}`}>{h.time}</dd>
        </div>
      ))}
    </dl>
  );
}

export function InfoPanel({ c, extended = false }: { c: Texts; extended?: boolean }) {
  const t = c.info;
  const label = "text-[11px] font-semibold uppercase tracking-[0.24em] text-copper";
  return (
    <div className="space-y-9">
      <div>
        <h3 className={label}>{t.hoursTitle}</h3>
        <div className="mt-3">
          <HoursTable t={t} />
        </div>
      </div>
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <h3 className={label}>{t.addressTitle}</h3>
          <address className="mt-3 not-italic leading-relaxed text-cream/90">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.city}
          </address>
          <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-copper underline-offset-4 hover:underline">
            {t.directions} ↗
          </a>
        </div>
        <div>
          <h3 className={label}>{t.phoneTitle}</h3>
          <a href={`tel:${siteConfig.phone}`} className="mt-3 block font-display text-2xl tabular-nums hover:text-copper">
            {phoneLabel}
          </a>
          <a href={waHref(c.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-copper underline-offset-4 hover:underline">
            {t.whatsapp} ↗
          </a>
        </div>
      </div>
      {extended ? (
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <h3 className={label}>{t.emailTitle}</h3>
            <a href={`mailto:${siteConfig.email}`} className="mt-3 block break-all text-cream/90 hover:text-copper">
              {siteConfig.email}
            </a>
          </div>
          <div>
            <h3 className={label}>{t.parkingTitle}</h3>
            <p className="mt-3 text-cream/90">{t.parking}</p>
          </div>
          <div className="sm:col-span-2">
            <h3 className={label}>{t.transportTitle}</h3>
            <ul className="mt-3 space-y-1 text-cream/90">
              {t.transport.map((x) => (
                <li key={x}>— {x}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export { waHref, phoneLabel };
