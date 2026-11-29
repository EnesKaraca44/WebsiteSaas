import Link from "next/link";
import QRCode from "qrcode";
import type { ReactNode } from "react";
import { LeadForm } from "@/kit/components/LeadForm";
import { MapBlock } from "@/kit/components/MapBlock";
import { siteConfig } from "@/kit/config";
import type { Dictionary } from "@/kit/dictionaries";
import type { Locale } from "@/kit/locales";
import {
  formatTRY,
  menu,
  pick,
  type MenuItem,
  type Texts,
} from "./content";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto max-w-7xl px-4 ${className}`}>{children}</div>;
}

export function Heading({
  title,
  lead,
  center = false,
}: {
  title: string;
  lead?: string;
  center?: boolean;
}) {
  return (
    <div className={`mb-12 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <h2 className="font-display text-5xl uppercase tracking-wide md:text-6xl">
        {title}
      </h2>
      <span
        aria-hidden="true"
        className={`mt-4 block h-0.5 w-16 bg-ember ${center ? "mx-auto" : ""}`}
      />
      {lead ? <p className="mt-5 text-lg text-muted">{lead}</p> : null}
    </div>
  );
}

export function PageHero({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="border-b border-smoke bg-ash">
      <Container className="py-16 md:py-24">
        <h1 className="font-display text-6xl uppercase tracking-wide md:text-8xl">
          {title}
        </h1>
        <span aria-hidden="true" className="mt-5 block h-0.5 w-20 bg-ember" />
        {lead ? <p className="mt-6 max-w-2xl text-lg text-muted">{lead}</p> : null}
      </Container>
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "solid",
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
}) {
  const style =
    variant === "solid"
      ? "bg-copper text-coal hover:bg-ember"
      : "border border-cream/50 text-cream hover:border-ember hover:text-ember";
  return (
    <Link
      href={href}
      className={`inline-flex h-12 items-center px-8 font-display text-base uppercase tracking-widest transition ${style}`}
    >
      {children}
    </Link>
  );
}

// Menü satırı: isim ........ fiyat
function Row({ item, lang, signature }: { item: MenuItem; lang: Locale; signature: string }) {
  return (
    <li className="py-4">
      <div className="flex items-baseline gap-3">
        <h3 className="text-lg font-semibold">
          {pick(item.name, lang)}
          {item.signature ? (
            <span className="ml-3 align-middle text-[11px] font-normal uppercase tracking-widest text-ember">
              {signature}
            </span>
          ) : null}
        </h3>
        <span aria-hidden="true" className="flex-1 translate-y-[-4px] border-b border-dotted border-smoke" />
        <span className="font-display text-xl text-copper">
          {formatTRY(item.price, lang)}
        </span>
      </div>
      <p className="mt-1 text-muted">{pick(item.desc, lang)}</p>
    </li>
  );
}

export function MenuList({
  lang,
  t,
  only,
}: {
  lang: Locale;
  t: Texts["menuPage"];
  only?: string[];
}) {
  const cats = only ? menu.filter((c) => only.includes(c.id)) : menu;
  return (
    <div className="space-y-14">
      {cats.map((cat) => (
        <section key={cat.id} id={cat.id} className="scroll-mt-28">
          <h2 className="font-display text-3xl uppercase tracking-widest text-ember">
            {pick(cat.title, lang)}
          </h2>
          <ul className="mt-3 divide-y divide-smoke/60">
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
    <ul className="grid gap-px bg-smoke md:grid-cols-3">
      {items.map((i) => (
        <li key={i.name.tr} className="bg-coal p-8">
          <p className="text-xs uppercase tracking-[0.3em] text-ember">{t.signature}</p>
          <h3 className="mt-4 font-display text-3xl uppercase leading-tight">
            {pick(i.name, lang)}
          </h3>
          <p className="mt-3 text-muted">{pick(i.desc, lang)}</p>
          <p className="mt-6 font-display text-2xl text-copper">
            {formatTRY(i.price, lang)}
          </p>
        </li>
      ))}
    </ul>
  );
}

// Masadaki telefon için QR kod: menü sayfasına gider. Sunucuda üretilir.
export async function QrMenu({ lang, t }: { lang: Locale; t: Texts["menuPage"] }) {
  const svg = await QRCode.toString(`${siteConfig.url}/${lang}/menu`, {
    type: "svg",
    margin: 0,
    color: { dark: "#efe7dc", light: "#00000000" },
  });
  return (
    <div className="flex items-center gap-6 border border-smoke bg-ash p-6">
      <div
        role="img"
        aria-label={t.qrTitle}
        className="h-28 w-28 shrink-0"
        // Üretilen SVG güvenilir kaynaktan (qrcode paketi), kullanıcı girdisi içermez.
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <div>
        <h3 className="font-display text-2xl uppercase tracking-widest">{t.qrTitle}</h3>
        <p className="mt-1 text-muted">{t.qrText}</p>
      </div>
    </div>
  );
}

const formClasses = {
  title: "font-display text-4xl uppercase tracking-wide",
  label: "block text-sm uppercase tracking-widest text-muted",
  input:
    "mt-1 w-full border border-smoke bg-ash px-4 py-3 text-base normal-case tracking-normal text-cream",
  button:
    "h-12 w-full bg-copper px-6 font-display text-base uppercase tracking-widest text-coal hover:bg-ember disabled:opacity-60",
  form: "space-y-5",
  status: "text-sm text-copper",
};

export function ReservationForm({
  lang,
  dict,
  t,
}: {
  lang: Locale;
  dict: Dictionary;
  t: Texts["reservation"];
}) {
  return (
    <div>
      <LeadForm
        locale={lang}
        sector={siteConfig.sector}
        kind="rezervasyon"
        title={t.formTitle}
        submitLabel={t.submit}
        labels={dict.form}
        extra={[
          { name: "tarih", label: t.date, type: "date", required: true },
          { name: "saat", label: t.time, type: "select", options: t.times, required: true },
          { name: "kişi sayısı", label: t.people, type: "number", min: 1, max: 7, required: true },
        ]}
        classes={formClasses}
      />
      <p className="mt-4 text-sm text-muted">{t.note}</p>
    </div>
  );
}

export function EventForm({
  lang,
  dict,
  t,
}: {
  lang: Locale;
  dict: Dictionary;
  t: Texts["events"];
}) {
  return (
    <LeadForm
      locale={lang}
      sector={siteConfig.sector}
      kind="özel davet"
      title={t.formTitle}
      submitLabel={t.submit}
      labels={dict.form}
      extra={[
        { name: "davet türü", label: t.occasion, type: "select", options: t.occasions, required: true },
        { name: "kişi sayısı", label: t.people, type: "number", min: 8, max: 32, required: true },
        { name: "kişi başı bütçe", label: t.budget, type: "select", options: t.budgets },
      ]}
      classes={formClasses}
    />
  );
}

export function Hours({ dict }: { dict: Dictionary }) {
  return <MapBlock site={siteConfig} labels={dict.map} />;
}
