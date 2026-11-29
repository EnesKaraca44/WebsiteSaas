import Link from "next/link";
import type { ReactNode } from "react";
import { CountUp } from "@/kit/components/CountUp";
import { LeadForm } from "@/kit/components/LeadForm";
import { siteConfig } from "@/kit/config";
import type { Dictionary } from "@/kit/dictionaries";
import type { Locale } from "@/kit/locales";
import {
  availableCount,
  displayPhone,
  formatTRY,
  places,
  typeKeys,
  unitTypes,
  waLink,
  type Texts,
} from "./content";
import { Icon, type IconName } from "./Icons";
import { Photo, type PhotoKey } from "./Photo";
import { PlanDrawing } from "./PlanDrawing";
import { PrefillFromQuery } from "./Prefill";

export function Container({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <div id={id} className={`mx-auto max-w-[88rem] px-5 lg:px-10 ${className}`}>
      {children}
    </div>
  );
}

// Bölüm başlığı: üst etiket + büyük başlık + (isteğe bağlı) açıklama.
// split: masaüstünde başlık solda, açıklama sağda.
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
    <div className={`${split ? "grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16" : "max-w-3xl"} ${className}`}>
      <div>
        {eyebrow ? <p className={`eyebrow ${dark ? "text-bronze-light" : "text-terra"}`}>{eyebrow}</p> : null}
        <h2 className={`text-5xl leading-[1.02] md:text-6xl ${eyebrow ? "mt-5" : ""}`}>{title}</h2>
      </div>
      {lead ? <p className={`text-lg ${split ? "" : "mt-6"} ${dark ? "text-chalk/75" : "text-ink/70"} max-w-xl`}>{lead}</p> : null}
    </div>
  );
}

// Alt sayfaların üst bölümü: fotoğraf + sol altta etiket, büyük başlık ve kısa açıklama.
export function PageHero({
  eyebrow,
  title,
  lead,
  photo,
  position,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  photo: PhotoKey;
  position?: string;
}) {
  return (
    <section className="relative isolate flex min-h-[64svh] items-end overflow-hidden bg-olive-dark">
      <Photo name={photo} alt="" priority position={position} />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-ink/30" />
      <Container className="relative w-full pb-14 pt-40 text-white">
        {eyebrow ? <p className="rise eyebrow text-white/85">{eyebrow}</p> : null}
        <h1 className="rise rise-2 mt-5 max-w-4xl text-6xl leading-[0.98] md:text-8xl">{title}</h1>
        {lead ? <p className="rise rise-3 mt-6 max-w-xl text-lg text-white/90">{lead}</p> : null}
      </Container>
    </section>
  );
}

const buttonBase =
  "inline-flex h-12 items-center justify-center gap-2.5 px-7 text-[13px] font-medium uppercase tracking-[0.16em] transition";
const buttonStyle = {
  solid: "bg-ink text-chalk hover:bg-terra",
  line: "border border-ink/35 text-ink hover:border-ink hover:bg-ink hover:text-chalk",
  light: "bg-chalk text-ink hover:bg-bronze-light",
  lineLight: "border border-white/60 text-white hover:bg-white hover:text-ink",
};

export function ButtonLink({
  href,
  children,
  variant = "solid",
  icon,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof buttonStyle;
  icon?: IconName;
  className?: string;
}) {
  const inner = (
    <>
      {icon ? <Icon name={icon} className="h-4 w-4" /> : null}
      {children}
    </>
  );
  const cls = `${buttonBase} ${buttonStyle[variant]} ${className}`;
  // Dış bağlantılar (WhatsApp, telefon, harita) yeni sekmede ya da uygulamada açılır.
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

// Altı çizgili, oklu metin bağlantısı.
export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group/arrow inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.16em] ${className}`}>
      <span className="border-b border-current pb-1">{children}</span>
      <Icon name="arrow" className="h-4 w-4 transition-transform group-hover/arrow:translate-x-1" />
    </Link>
  );
}

// Daire tipleri: kat planı önizlemeli kartlar, müsait daire sayısı ve başlayan fiyat.
export function UnitList({ lang, t }: { lang: Locale; t: Texts["unitCards"] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {typeKeys.map((k) => {
        const d = unitTypes[k];
        const free = availableCount(k);
        const badge = free === 0 ? t.soldOut : free === 1 ? t.lastOne : `${free} ${t.available}`;
        return (
          <li key={k} className="reveal">
            <Link
              href={`/${lang}/daireler#plan-${d.slug}`}
              className="group flex h-full flex-col bg-chalk ring-1 ring-ink/10 transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-35px_rgba(36,33,29,0.55)] hover:ring-ink/25"
            >
              <div className="relative border-b border-ink/10 px-8 pb-6 pt-14">
                <span
                  className={`absolute left-5 top-5 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] ${
                    free <= 1 ? "bg-terra text-white" : "bg-stone text-ink/80"
                  }`}
                >
                  {badge}
                </span>
                <PlanDrawing type={k} className="mx-auto w-full max-w-sm" title={`${k} ${t.planTitle}`} />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-end justify-between gap-4">
                  <p className="font-display text-7xl leading-[0.85]">{k}</p>
                  <p className="text-right text-sm leading-relaxed text-ink/70">
                    {t.net} {d.net} m² · {t.gross} {d.gross} m²
                    <br />
                    {t.balcony} {d.balcony} m²
                  </p>
                </div>
                <div className="mt-auto pt-7">
                  <div className="flex items-end justify-between gap-4 border-t border-ink/10 pt-5">
                    <p>
                      <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-terra">{t.from}</span>
                      <span className="font-display text-3xl lg:text-4xl">{formatTRY(d.price, lang)}</span>
                    </p>
                    <span className="mb-1 inline-flex h-11 w-11 shrink-0 items-center justify-center border border-ink/25 transition group-hover:border-ink group-hover:bg-ink group-hover:text-chalk">
                      <Icon name="arrow" className="h-4 w-4" />
                      <span className="sr-only">{t.viewPlan}</span>
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

// "Neden Nara": ince çizgilerle ayrılmış simgeli ızgara.
export function Highlights({ t }: { t: Texts["highlights"] }) {
  return (
    <ul className="grid gap-px bg-ink/12 ring-1 ring-ink/12 sm:grid-cols-2 lg:grid-cols-3">
      {t.items.map((i) => (
        <li key={i.title} className="reveal bg-chalk p-8 lg:p-10">
          <Icon name={i.icon} className="h-9 w-9 text-terra" />
          <h3 className="mt-10 text-3xl leading-tight">{i.title}</h3>
          <p className="mt-3 text-ink/70">{i.text}</p>
        </li>
      ))}
    </ul>
  );
}

// Sosyal alanlar: asimetrik fotoğraf ızgarası. Çift sıradaki öğeler aşağı kayar.
export function AmenityGrid({ items }: { items: Texts["amenities"]["items"] }) {
  const spans = ["md:col-span-7", "md:col-span-5 md:mt-28", "md:col-span-5", "md:col-span-7 md:mt-20"];
  return (
    <ul className="grid gap-x-10 gap-y-16 md:grid-cols-12">
      {items.map((a, i) => (
        <li key={a.title} className={`reveal ${spans[i % spans.length]}`}>
          <div className="zoom relative aspect-[4/3] bg-stone">
            <Photo name={a.photo} alt={a.title} sizes="(min-width: 768px) 55vw, 100vw" />
          </div>
          <div className="mt-5 flex items-baseline gap-4">
            <span className="font-display text-xl text-terra">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="text-4xl">{a.title}</h3>
          </div>
          <p className="mt-2 max-w-md pl-10 text-ink/70">{a.text}</p>
        </li>
      ))}
    </ul>
  );
}

// Sitedeki hizmetler: simge + kısa ad.
export function ServiceList({ title, items }: { title: string; items: Texts["amenities"]["services"] }) {
  return (
    <div>
      <p className="eyebrow text-terra">{title}</p>
      <ul className="mt-8 grid grid-cols-2 gap-x-8 gap-y-7 md:grid-cols-4">
        {items.map((s) => (
          <li key={s.label} className="flex items-center gap-4 border-t border-ink/15 pt-5">
            <Icon name={s.icon} className="h-7 w-7 text-terra" />
            <span className="leading-snug">{s.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Uzaklık listesi: simge, yer, süre.
export function DistanceList({ t }: { t: Texts["location"] }) {
  return (
    <div>
      <ul className="divide-y divide-ink/15 border-y border-ink/15">
        {places.map((p) => (
          <li key={p.key} className="flex items-center gap-5 py-4">
            <Icon name={p.icon} className="h-6 w-6 text-terra" />
            <span className="flex-1 text-lg">{t.places[p.key]}</span>
            <span className="font-display text-3xl">
              {p.minutes} <span className="text-lg text-ink/60">{t.minutes}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-ink/60">{t.note}</p>
    </div>
  );
}

// Konum şeması: Nara merkezde, halkalar araçla 5 / 15 / 35 dakika.
// Telefonda yazılar okunamayacak kadar küçüldüğü için gizlenir; orada uzaklık listesi yeterli.
export function DistanceMap({ t }: { t: Texts["location"] }) {
  const cx = 260;
  const cy = 210;
  const r = (m: number) => 40 + 150 * Math.sqrt(m / 35);
  const pt = (m: number, deg: number) => {
    const a = (deg * Math.PI) / 180;
    return { x: cx + r(m) * Math.cos(a), y: cy + r(m) * Math.sin(a) };
  };
  return (
    <figure className="hidden bg-chalk p-3 ring-1 ring-ink/10 sm:block md:p-6">
      <svg
        viewBox="0 0 520 420"
        className="w-full"
        role="img"
        aria-label={`${t.mapTitle}: ${places.map((p) => `${t.places[p.key]} ${p.minutes} ${t.minutes}`).join(", ")}`}
        style={{ fontFamily: "var(--font-albert), system-ui, sans-serif" }}
      >
        <defs>
          <radialGradient id="nara-map-glow">
            <stop offset="0" stopColor="#9a7650" stopOpacity="0.16" />
            <stop offset="1" stopColor="#9a7650" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r={r(35)} fill="url(#nara-map-glow)" />
        {[5, 15, 35].map((m) => (
          <g key={m}>
            <circle cx={cx} cy={cy} r={r(m)} fill="none" stroke="#24211d" strokeOpacity="0.16" strokeDasharray="3 5" />
            <text x={cx} y={cy - r(m) - 6} textAnchor="middle" fontSize="11" fill="#24211d" fillOpacity="0.5" letterSpacing="1.5">
              {m} {t.minutes.toUpperCase()}
            </text>
          </g>
        ))}
        {places.map((p) => {
          const { x, y } = pt(p.minutes, p.angle);
          const right = Math.cos((p.angle * Math.PI) / 180) >= 0;
          return (
            <g key={p.key}>
              <line x1={cx} y1={cy} x2={x} y2={y} stroke="#9a7650" strokeOpacity="0.45" strokeWidth="1" />
              <circle cx={x} cy={y} r="5.5" fill="#fbf9f5" stroke="#24211d" strokeWidth="1.5" />
              <text x={right ? x + 12 : x - 12} y={y + 5} textAnchor={right ? "start" : "end"} fontSize="15" fill="#24211d">
                {t.places[p.key]}
                <tspan fill="#9a7650"> · {p.minutes} {t.minutes}</tspan>
              </text>
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r="17" fill="none" stroke="#9a7650" strokeWidth="1" />
        <circle cx={cx} cy={cy} r="8" fill="#24211d" />
        <text x={cx} y={cy + 38} textAnchor="middle" fontSize="13" fill="#24211d" letterSpacing="4" fontWeight="500">
          {t.center}
        </text>
      </svg>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 px-2 text-sm text-ink/60">
        <span>{t.mapTitle}</span>
        <span>{t.note}</span>
      </figcaption>
    </figure>
  );
}

// Projenin arkasındaki firma.
export function Developer({ t, lang }: { t: Texts["developer"]; lang: Locale }) {
  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
      <div className="zoom reveal relative aspect-[4/5] bg-stone">
        <Photo name="arch" alt={t.name} sizes="(min-width: 1024px) 45vw, 100vw" position="50% 55%" />
      </div>
      <div>
        <p className="eyebrow text-terra">{t.eyebrow}</p>
        <p className="mt-6 font-display text-3xl italic text-terra">{t.name}</p>
        <h2 className="mt-3 text-5xl leading-[1.02] md:text-6xl">{t.title}</h2>
        <p className="mt-6 max-w-xl text-lg text-ink/70">{t.text}</p>
        <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-ink/20 pt-8">
          {t.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-3 text-sm text-ink/65">{s.label}</dt>
              <dd className="font-display text-5xl leading-none md:text-6xl">
                <CountUp value={s.value} locale={lang === "tr" ? "tr-TR" : "en-GB"} />
              </dd>
            </div>
          ))}
        </dl>
        {/* Firmanın kurumsal sitesi (ajans sitesindeki Karaca İnşaat demosu). basePath eklenmesin diye düz <a>. */}
        <a
          href={`/demo/karaca-insaat/${lang}`}
          className="group/dev mt-10 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.16em]"
        >
          <span className="border-b border-current pb-1">{t.link}</span>
          <Icon name="arrow" className="h-4 w-4 transition-transform group-hover/dev:translate-x-1" />
        </a>
      </div>
    </div>
  );
}

// Teknik şartname: dört grup, her birinde işaretli liste.
export function Specs({ t }: { t: Texts["specs"] }) {
  return (
    <ul className="grid gap-px bg-ink/12 ring-1 ring-ink/12 md:grid-cols-2 lg:grid-cols-4">
      {t.groups.map((g) => (
        <li key={g.title} className="bg-sand p-8">
          <Icon name={g.icon} className="h-8 w-8 text-terra" />
          <h3 className="mt-8 text-3xl">{g.title}</h3>
          <ul className="mt-5 space-y-3 text-[15px] text-ink/75">
            {g.items.map((i) => (
              <li key={i} className="flex gap-3">
                <Icon name="check" className="mt-[3px] h-4 w-4 text-terra" />
                {i}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

// Sıkça sorulanlar: açılır kapanır liste + arama motorları için FAQPage verisi.
export function Faq({ t }: { t: Texts["faq"] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
      <SectionHead eyebrow={t.eyebrow} title={t.title} />
      <div className="divide-y divide-ink/15 border-y border-ink/15">
        {t.items.map((i) => (
          <details key={i.q} className="faq group py-6">
            <summary className="flex cursor-pointer items-start justify-between gap-6 font-display text-2xl leading-snug md:text-[1.75rem]">
              {i.q}
              <span className="faq-icon mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-ink/20 transition-transform duration-300 group-hover:border-ink">
                <Icon name="plus" className="h-4 w-4" />
              </span>
            </summary>
            <p className="mt-4 max-w-2xl pr-12 text-ink/75">{i.a}</p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </div>
  );
}

// Fotoğraf zeminli kapanış bandı: randevu, WhatsApp, telefon.
export function CtaBand({
  lang,
  c,
  whatsappMessage,
  photo = "sunset",
  position = "50% 55%",
  eyebrow,
  title,
  text,
}: {
  lang: Locale;
  c: Texts;
  whatsappMessage: string;
  photo?: PhotoKey;
  position?: string;
  eyebrow?: string;
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-olive-dark text-chalk">
      <Photo name={photo} alt="" sizes="100vw" position={position} />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/25" />
      <Container className="relative grid gap-10 py-28 md:py-36 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div className="reveal">
          <p className="eyebrow text-bronze-light">{eyebrow ?? c.cta.eyebrow}</p>
          <h2 className="mt-6 max-w-3xl text-5xl leading-[1] md:text-7xl">{title ?? c.cta.title}</h2>
        </div>
        <div className="reveal">
          <p className="max-w-md text-lg text-chalk/85">{text ?? c.cta.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={`/${lang}/iletisim#randevu`} variant="light" icon="calendar">
              {c.cta.primary}
            </ButtonLink>
            <ButtonLink href={waLink(siteConfig.whatsapp, whatsappMessage)} variant="lineLight" icon="whatsapp">
              WhatsApp
            </ButtonLink>
          </div>
          <a href={`tel:${siteConfig.phone}`} className="mt-6 inline-flex items-center gap-2 text-chalk/80 hover:text-white">
            <Icon name="phone" className="h-4 w-4" />
            {displayPhone(siteConfig.phone)}
          </a>
        </div>
      </Container>
    </section>
  );
}

// Satış ofisi kartı: adres, saatler, telefon, e-posta, yol tarifi.
export function SalesOffice({ c, whatsappMessage }: { c: Texts; whatsappMessage: string }) {
  const o = c.contact.office;
  const { street, city } = siteConfig.address;
  const destination = siteConfig.geo ? `${siteConfig.geo.lat},${siteConfig.geo.lng}` : `${street}, ${city}`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
  const row = "flex gap-4 border-t border-chalk/15 pt-5";
  return (
    <div className="bg-olive-dark text-chalk">
      <div className="relative aspect-[16/9] bg-ink">
        <Photo name="living" alt={o.title} sizes="(min-width: 1024px) 40vw, 100vw" position="50% 55%" />
      </div>
      <div className="space-y-5 p-7 md:p-9">
        <p className="eyebrow text-bronze-light">{o.title}</p>
        <div className={row}>
          <Icon name="pin" className="h-5 w-5 text-bronze-light" />
          <address className="not-italic">
            {street}
            <br />
            {city}
          </address>
        </div>
        <div className={row}>
          <Icon name="clock" className="h-5 w-5 text-bronze-light" />
          <div>
            <p className="text-sm text-chalk/60">{o.hoursTitle}</p>
            <ul className="mt-1">
              {o.hours.map((h) => (
                <li key={h.days} className="flex flex-wrap justify-between gap-x-6">
                  <span>{h.days}</span>
                  <span className="text-chalk/80">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className={row}>
          <Icon name="phone" className="h-5 w-5 text-bronze-light" />
          <a href={`tel:${siteConfig.phone}`} className="hover:text-white">
            {displayPhone(siteConfig.phone)}
          </a>
        </div>
        <div className={row}>
          <Icon name="mail" className="h-5 w-5 text-bronze-light" />
          <a href={`mailto:${siteConfig.email}`} className="break-all hover:text-white">
            {siteConfig.email}
          </a>
        </div>
        <div className="flex flex-wrap gap-3 pt-3">
          <ButtonLink href={directions} variant="light" icon="pin">
            {o.directions}
          </ButtonLink>
          <ButtonLink href={waLink(siteConfig.whatsapp, whatsappMessage)} variant="lineLight" icon="whatsapp">
            {o.whatsapp}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

// Randevu formu + satış ofisi + "ziyaretinizde" listesi.
export function ContactBlock({ lang, dict, c }: { lang: Locale; dict: Dictionary; c: Texts }) {
  const t = c.contact;
  return (
    <div id="randevu" className="grid scroll-mt-28 gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="bg-chalk p-6 ring-1 ring-ink/10 md:p-10 lg:col-span-7">
        <PrefillFromQuery />
        <LeadForm
          locale={lang}
          sector={siteConfig.sector}
          kind="randevu"
          title={t.formTitle}
          intro={<p className="-mt-2 text-ink/65">{t.formLead}</p>}
          submitLabel={t.submit}
          labels={dict.form}
          extra={[
            { name: "daire tipi", label: t.typeLabel, type: "select", options: [...typeKeys] },
            { name: "daire no", label: t.unitLabel, type: "text", placeholder: t.unitPlaceholder },
            { name: "bütçe", label: t.budgetLabel, type: "select", options: t.budgets },
            { name: "uygun gün", label: t.dayLabel, type: "date" },
          ]}
          classes={{
            form: "lead-grid",
            title: "font-display text-4xl md:text-5xl",
            label: "block text-[12px] font-medium uppercase tracking-[0.16em] text-ink/60",
            input:
              "mt-2 w-full border-0 border-b border-ink/25 bg-transparent px-0 py-2.5 text-base normal-case tracking-normal text-ink placeholder:text-ink/35 focus:border-ink focus:outline-none",
            button:
              "h-14 w-full bg-ink px-6 text-[13px] font-medium uppercase tracking-[0.18em] text-chalk transition hover:bg-terra disabled:opacity-60",
            status: "text-sm text-terra",
          }}
        />
      </div>
      <div className="space-y-8 lg:col-span-5">
        <SalesOffice c={c} whatsappMessage={dict.whatsappMessage} />
        <div className="p-7 ring-1 ring-ink/15 md:p-9">
          <p className="eyebrow text-terra">{t.office.visitTitle}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {t.office.visit.map((v) => (
              <li key={v} className="flex items-center gap-3">
                <Icon name="check" className="h-4 w-4 text-terra" />
                {v}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
