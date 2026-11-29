import Link from "next/link";
import type { ReactNode } from "react";
import { CountUp } from "@/kit/components/CountUp";
import { LeadForm } from "@/kit/components/LeadForm";
import { siteConfig } from "@/kit/config";
import type { Dictionary } from "@/kit/dictionaries";
import type { Locale } from "@/kit/locales";
import { displayPhone, formatDate, projects, waLink, type Texts } from "./content";
import { Icon, type IconName } from "./Icons";
import { Photo, type PhotoKey } from "./Photo";
import { PrefillFromQuery } from "./Prefill";

export function Container({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <div id={id} className={`mx-auto max-w-[90rem] px-5 lg:px-10 ${className}`}>
      {children}
    </div>
  );
}

// Bölüm başlığı: sarı kareli üst etiket + büyük başlık + (isteğe bağlı) açıklama.
export function SectionHead({
  eyebrow,
  title,
  lead,
  className = "",
  split = false,
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  className?: string;
  split?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={`${split ? "grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16" : "max-w-3xl"} ${className}`}>
      <div>
        {eyebrow ? <p className={`eyebrow ${dark ? "text-white/70" : "text-steel"}`}>{eyebrow}</p> : null}
        <h2 className={`text-[2.6rem] leading-[1] md:text-6xl ${eyebrow ? "mt-5" : ""}`}>{title}</h2>
      </div>
      {lead ? <p className={`max-w-xl text-lg ${split ? "" : "mt-6"} ${dark ? "text-white/70" : "text-steel"}`}>{lead}</p> : null}
    </div>
  );
}

// Alt sayfaların üst bölümü: fotoğraf, koyu örtü, sarı alt çizgi.
export function PageHero({ eyebrow, title, lead, photo, position }: { eyebrow?: string; title: string; lead?: string; photo: PhotoKey; position?: string }) {
  return (
    <section className="relative isolate flex min-h-[60svh] items-end overflow-hidden border-b-[6px] border-signal bg-navy">
      <Photo name={photo} alt="" priority position={position} />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-navy-deep/90 via-navy-deep/55 to-navy-deep/10" />
      <Container className="relative w-full pb-16 pt-40 text-white">
        {eyebrow ? <p className="rise eyebrow text-white/80">{eyebrow}</p> : null}
        <h1 className="rise rise-2 mt-5 max-w-4xl text-6xl leading-[0.95] md:text-8xl">{title}</h1>
        {lead ? <p className="rise rise-3 mt-6 max-w-2xl text-lg text-white/85">{lead}</p> : null}
      </Container>
    </section>
  );
}

const buttonBase = "inline-flex h-13 items-center justify-center gap-2.5 px-7 text-[15px] font-semibold transition";
const buttonStyle = {
  signal: "bg-signal text-ink hover:bg-white",
  dark: "bg-ink text-white hover:bg-signal hover:text-ink",
  line: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-white",
  lineLight: "border border-white/50 text-white hover:bg-white hover:text-ink",
};

export function ButtonLink({
  href,
  children,
  variant = "signal",
  icon = "arrow",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof buttonStyle;
  icon?: IconName | null;
  className?: string;
}) {
  const cls = `${buttonBase} ${buttonStyle[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {icon ? <Icon name={icon} className="h-4 w-4" /> : null}
    </>
  );
  if (/^(https?:|tel:|mailto:)/.test(href)) {
    const external = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group/a inline-flex items-center gap-2 text-[15px] font-semibold ${className}`}>
      <span className="border-b-2 border-signal pb-0.5">{children}</span>
      <Icon name="arrow" className="h-4 w-4 transition-transform group-hover/a:translate-x-1" />
    </Link>
  );
}

// Büyük rakamlar şeridi.
export function Stats({ items, dark = false, lang }: { items: Texts["stats"]; dark?: boolean; lang: Locale }) {
  return (
    <dl className={`grid grid-cols-2 lg:grid-cols-4 ${dark ? "divide-white/15" : "divide-ink/10"}`}>
      {items.map((s, i) => (
        <div
          key={s.label}
          className={`flex flex-col-reverse border-t-2 py-6 pr-6 ${dark ? "border-white/15" : "border-ink/10"} ${
            i === 0 ? (dark ? "border-t-signal" : "border-t-signal") : ""
          }`}
        >
          <dt className={`mt-2 text-[13px] font-medium uppercase tracking-[0.12em] ${dark ? "text-white/60" : "text-steel"}`}>{s.label}</dt>
          <dd className="display text-5xl leading-none md:text-6xl">
            <CountUp value={s.value} locale={lang === "tr" ? "tr-TR" : "en-GB"} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

// Hizmetler: koyu zeminde dört kart.
export function Services({ t }: { t: Texts["services"] }) {
  return (
    <ul className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
      {t.items.map((s, i) => (
        <li key={s.title} className="reveal group flex flex-col bg-navy p-8 transition-colors hover:bg-navy-deep">
          <div className="flex items-start justify-between">
            <span className="flex h-14 w-14 items-center justify-center bg-signal text-ink">
              <Icon name={s.icon} className="h-7 w-7" />
            </span>
            <span className="display text-xl text-white/25">{String(i + 1).padStart(2, "0")}</span>
          </div>
          <h3 className="mt-10 text-3xl leading-tight text-white">{s.title}</h3>
          <p className="mt-3 text-white/65">{s.text}</p>
          <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-[15px] text-white/80">
            {s.points.map((pt) => (
              <li key={pt} className="flex items-center gap-2.5">
                <Icon name="check" className="h-4 w-4 text-signal" />
                {pt}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

// Kentsel dönüşüm adımları: numaralı yatay zaman çizelgesi (telefonda dikey).
export function Steps({ steps, dark = false }: { steps: Texts["renewal"]["steps"]; dark?: boolean }) {
  return (
    <ol className="grid gap-8 lg:grid-cols-5 lg:gap-0">
      {steps.map((s, i) => (
        <li key={s.title} className="reveal relative pl-14 lg:pl-0 lg:pr-6">
          <span
            aria-hidden="true"
            className={`absolute left-[19px] top-10 bottom-[-2rem] w-[2px] lg:left-10 lg:right-0 lg:top-[19px] lg:bottom-auto lg:h-[2px] lg:w-auto ${
              i === steps.length - 1 ? "hidden" : ""
            } ${dark ? "bg-white/15" : "bg-ink/15"}`}
          />
          <span className="display absolute left-0 top-0 flex h-10 w-10 items-center justify-center bg-signal text-lg text-ink lg:relative">
            {i + 1}
          </span>
          <p className={`mt-0 text-[12px] font-semibold uppercase tracking-[0.16em] lg:mt-6 ${dark ? "text-signal" : "text-signal-dark"}`}>{s.time}</p>
          <h3 className="mt-1 text-2xl leading-tight">{s.title}</h3>
          <p className={`mt-2 text-[15px] ${dark ? "text-white/65" : "text-steel"}`}>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

// Simgeli değer / avantaj ızgarası.
export function ValueGrid({ items, cols = 4 }: { items: { icon: IconName; title: string; text: string }[]; cols?: 2 | 4 }) {
  return (
    <ul className={`grid gap-px bg-ink/10 ring-1 ring-ink/10 sm:grid-cols-2 ${cols === 4 ? "lg:grid-cols-4" : ""}`}>
      {items.map((v) => (
        <li key={v.title} className="reveal bg-white p-7">
          <Icon name={v.icon} className="h-8 w-8 text-signal-dark" />
          <h3 className="mt-6 text-2xl leading-tight">{v.title}</h3>
          <p className="mt-2 text-[15px] text-steel">{v.text}</p>
        </li>
      ))}
    </ul>
  );
}

// Tamamlanan projeler tablosu.
export function ReferenceTable({ lang, t, limit }: { lang: Locale; t: Texts["labels"]; limit?: number }) {
  const rows = projects.filter((p) => p.status === "done").slice(0, limit);
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[40rem] text-left">
        <thead>
          <tr className="border-b-2 border-ink text-[12px] uppercase tracking-[0.14em] text-steel">
            <th scope="col" className="py-3 pr-4 font-semibold">{lang === "tr" ? "Proje" : "Project"}</th>
            <th scope="col" className="py-3 pr-4 font-semibold">{t.city}</th>
            <th scope="col" className="py-3 pr-4 font-semibold">{t.type}</th>
            <th scope="col" className="py-3 pr-4 font-semibold">{t.size}</th>
            <th scope="col" className="py-3 text-right font-semibold">{t.year}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => (
            <tr key={p.slug} className="border-b border-ink/10 transition-colors hover:bg-white">
              <th scope="row" className="display py-4 pr-4 text-xl font-bold">{p.name}</th>
              <td className="py-4 pr-4 text-steel">{p.city}</td>
              <td className="py-4 pr-4">
                <span className="bg-concrete px-2 py-0.5 text-[12px] font-semibold uppercase tracking-[0.1em]">{t.kind[p.kind]}</span>
              </td>
              <td className="py-4 pr-4 tabular-nums">
                {p.size.value} {t.unit[p.size.unit]}
              </td>
              <td className="py-4 text-right tabular-nums">{formatDate(p.delivery, lang)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function News({ lang, t }: { lang: Locale; t: Texts["news"] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {t.items.map((n) => (
        <li key={n.title} className="reveal border-t-4 border-ink bg-white p-7">
          <time dateTime={n.date} className="text-[12px] font-semibold uppercase tracking-[0.14em] text-signal-dark">
            {formatDate(n.date, lang)}
          </time>
          <h3 className="mt-3 text-2xl leading-tight">{n.title}</h3>
          <p className="mt-3 text-[15px] text-steel">{n.text}</p>
        </li>
      ))}
    </ul>
  );
}

// Sarı kapanış bandı.
export function CtaBand({ lang, c, whatsappMessage }: { lang: Locale; c: Texts; whatsappMessage: string }) {
  return (
    <section className="relative overflow-hidden bg-signal text-ink">
      <svg aria-hidden="true" viewBox="0 0 400 400" className="absolute -right-20 -top-10 h-[130%] opacity-[0.12]">
        <path d="M60 400V40h300M60 40 0 80M60 40l280 40M60 120l120-80M340 40v90M320 130h40v40h-40z" stroke="#0c1722" strokeWidth="10" fill="none" />
      </svg>
      <Container className="relative grid gap-10 py-20 md:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <p className="eyebrow text-ink/70 [&::before]:bg-ink">{c.cta.eyebrow}</p>
          <h2 className="mt-5 max-w-3xl text-5xl leading-[0.98] md:text-7xl">{c.cta.title}</h2>
        </div>
        <div>
          <p className="max-w-md text-lg text-ink/80">{c.cta.text}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href={`/${lang}/iletisim#form`} variant="dark">
              {c.cta.primary}
            </ButtonLink>
            <ButtonLink href={waLink(siteConfig.whatsapp, whatsappMessage)} variant="line" icon="whatsapp">
              WhatsApp
            </ButtonLink>
          </div>
          <a href={`tel:${siteConfig.phone}`} className="mt-5 inline-flex items-center gap-2 font-semibold">
            <Icon name="phone" className="h-4 w-4" />
            {displayPhone(siteConfig.phone)}
          </a>
        </div>
      </Container>
    </section>
  );
}

// SSS + arama motorları için FAQPage verisi.
export function Faq({ eyebrow, title, items }: { eyebrow: string; title: string; items: { q: string; a: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
      <SectionHead eyebrow={eyebrow} title={title} />
      <div className="border-t-2 border-ink">
        {items.map((i) => (
          <details key={i.q} className="faq group border-b border-ink/15 py-6">
            <summary className="display flex cursor-pointer items-start justify-between gap-6 text-2xl leading-snug">
              {i.q}
              <span className="faq-icon mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center bg-signal text-ink transition-transform duration-300">
                <Icon name="plus" className="h-4 w-4" />
              </span>
            </summary>
            <p className="mt-4 max-w-2xl pr-12 text-steel">{i.a}</p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </div>
  );
}

const formClasses = (cols: 4 | 6) => ({
  form: `lead-grid lead-${cols}`,
  title: "display text-4xl md:text-5xl",
  label: "block text-[12px] font-semibold uppercase tracking-[0.14em] text-steel",
  input:
    "mt-2 w-full border border-ink/15 bg-paper px-4 py-3 text-base normal-case tracking-normal text-ink placeholder:text-ink/35 focus:border-ink focus:bg-white focus:outline-none",
  button: "h-14 w-full bg-ink px-6 text-[15px] font-semibold text-white transition hover:bg-signal hover:text-ink disabled:opacity-60",
  status: "text-sm font-medium text-signal-dark",
});

// İletişim formu: konu seçimli.
export function ContactForm({ lang, dict, c }: { lang: Locale; dict: Dictionary; c: Texts }) {
  const t = c.contact;
  return (
    <div className="border-t-[6px] border-signal bg-white p-6 shadow-[0_30px_80px_-50px_rgba(12,23,34,0.5)] md:p-10">
      <PrefillFromQuery />
      <LeadForm
        locale={lang}
        sector={siteConfig.sector}
        kind="iletişim"
        title={t.formTitle}
        intro={<p className="-mt-2 text-steel">{t.formLead}</p>}
        submitLabel={t.submit}
        labels={dict.form}
        extra={[
          { name: "konu", label: t.topic, type: "select", options: t.topics, required: true },
          { name: "e-posta", label: t.email, type: "email" },
        ]}
        classes={formClasses(4)}
      />
    </div>
  );
}

// Kentsel dönüşüm ön değerlendirme formu.
export function RenewalForm({ lang, dict, c }: { lang: Locale; dict: Dictionary; c: Texts }) {
  const t = c.renewal;
  return (
    <div className="border-t-[6px] border-signal bg-white p-6 text-ink shadow-[0_30px_80px_-50px_rgba(12,23,34,0.5)] md:p-10">
      <LeadForm
        locale={lang}
        sector={siteConfig.sector}
        kind="kentsel dönüşüm"
        title={t.formTitle}
        intro={<p className="-mt-2 text-steel">{t.formLead}</p>}
        submitLabel={t.form.submit}
        labels={dict.form}
        extra={[
          { name: "il / ilçe", label: t.form.district, type: "text", placeholder: t.form.districtPh, required: true },
          { name: "bina yaşı", label: t.form.age, type: "select", options: t.form.ages },
          { name: "daire sayısı", label: t.form.units, type: "number", min: 1, max: 500 },
          { name: "rol", label: t.form.role, type: "select", options: t.form.roles },
        ]}
        classes={formClasses(6)}
      />
    </div>
  );
}

// Genel merkez kartı: adres, saatler, telefon, e-posta, yol tarifi.
export function OfficeCard({ c }: { c: Texts }) {
  const { street, city } = siteConfig.address;
  const destination = siteConfig.geo ? `${siteConfig.geo.lat},${siteConfig.geo.lng}` : `${street}, ${city}`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
  const row = "flex gap-4 border-t border-white/10 pt-5";
  return (
    <div className="bg-navy text-white">
      <div className="relative aspect-[16/9] bg-navy-deep">
        <Photo name="genel-merkez" alt={c.about.offices[0].city} sizes="(min-width: 1024px) 40vw, 100vw" />
      </div>
      <div className="space-y-5 p-7 md:p-9">
        <p className="eyebrow text-white/70">{c.about.offices[0].city}</p>
        <div className={row}>
          <Icon name="pin" className="h-5 w-5 text-signal" />
          <address className="not-italic">
            {street}
            <br />
            {city}
          </address>
        </div>
        <div className={row}>
          <Icon name="clock" className="h-5 w-5 text-signal" />
          <ul>
            {c.contact.hours.map((h) => (
              <li key={h.days} className="flex flex-wrap justify-between gap-x-6">
                <span>{h.days}</span>
                <span className="text-white/70">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className={row}>
          <Icon name="phone" className="h-5 w-5 text-signal" />
          <a href={`tel:${siteConfig.phone}`} className="hover:text-signal">
            {displayPhone(siteConfig.phone)}
          </a>
        </div>
        <div className={row}>
          <Icon name="mail" className="h-5 w-5 text-signal" />
          <a href={`mailto:${siteConfig.email}`} className="break-all hover:text-signal">
            {siteConfig.email}
          </a>
        </div>
        <ButtonLink href={directions} variant="signal" icon="pin" className="mt-2">
          {c.contact.directions}
        </ButtonLink>
      </div>
    </div>
  );
}
