import Link from "next/link";
import type { ReactNode } from "react";
import { LeadForm } from "@/kit/components/LeadForm";
import { MapBlock } from "@/kit/components/MapBlock";
import { siteConfig } from "@/kit/config";
import type { Dictionary } from "@/kit/dictionaries";
import type { Locale } from "@/kit/locales";
import { formatTRY, unitTypes, type ArtVariant, type Texts, type UnitType } from "./content";
import { Photo, type PhotoKey } from "./Photo";

// İçerikteki simge adlarını gerçek fotoğraflara bağlar.
export const photoFor: Record<ArtVariant, PhotoKey> = {
  pool: "pool",
  garden: "olive",
  sea: "dining",
  building: "sunset",
  interior: "living",
  path: "olive-tree",
  gym: "living",
  play: "olive",
};

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[88rem] px-5 lg:px-10 ${className}`}>{children}</div>;
}

export function Heading({ title, lead, className = "" }: { title: string; lead?: string; className?: string }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2 className="text-5xl leading-[1.02] md:text-6xl">{title}</h2>
      {lead ? <p className="mt-5 text-lg text-ink/75">{lead}</p> : null}
    </div>
  );
}

// Alt sayfaların üst bölümü: fotoğraf + sol altta büyük başlık.
export function PageHero({ title, lead, photo, position }: { title: string; lead?: string; photo: PhotoKey; position?: string }) {
  return (
    <section className="relative isolate flex min-h-[56svh] items-end overflow-hidden bg-olive-dark">
      <Photo name={photo} alt="" priority position={position} />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-ink/30" />
      <Container className="relative w-full pb-12 pt-40 text-white">
        <h1 className="rise max-w-3xl text-6xl leading-[0.98] md:text-8xl">{title}</h1>
        {lead ? <p className="mt-5 max-w-xl text-lg text-white/90">{lead}</p> : null}
      </Container>
    </section>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "solid",
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "line" | "light";
}) {
  const style = {
    solid: "bg-olive text-white hover:bg-olive-dark",
    line: "border border-ink/50 hover:bg-ink hover:text-white",
    light: "bg-white text-ink hover:bg-chalk",
  }[variant];
  return (
    <Link href={href} className={`inline-flex h-12 items-center px-7 text-[15px] font-medium transition ${style}`}>
      {children}
    </Link>
  );
}

// Daire tipleri: kart değil, çizgili bir liste. Büyük tip adı, alan, fiyat.
export function UnitList({ lang, t }: { lang: Locale; t: Texts["unitCards"] }) {
  const keys: UnitType[] = ["1+1", "2+1", "3+1"];
  const photos: Record<UnitType, { name: "arch" | "living" | "dining"; position: string }> = {
    "1+1": { name: "arch", position: "50% 60%" },
    "2+1": { name: "living", position: "50% 50%" },
    "3+1": { name: "dining", position: "50% 60%" },
  };
  return (
    <ul className="divide-y divide-ink/20 border-y border-ink/20">
      {keys.map((k) => {
        const d = unitTypes[k];
        return (
          <li key={k} className="reveal group grid items-center gap-5 py-8 md:grid-cols-[20rem_1fr_1.1fr_auto] md:gap-10">
            <div className="zoom relative aspect-[4/3] bg-stone">
              <Photo name={photos[k].name} alt={k} sizes="(min-width: 768px) 20rem, 100vw" position={photos[k].position} />
            </div>
            <div>
              <p className="font-display text-7xl leading-none md:text-8xl">{k}</p>
              <p className="mt-4 text-ink/75">
                {t.net} {d.net} m² · {t.gross} {d.gross} m²
                <br />
                {t.balcony} {d.balcony} m²
              </p>
            </div>
            <p>
              <span className="block text-sm text-terra">{t.from}</span>
              <span className="font-display text-4xl md:text-5xl">{formatTRY(d.price, lang)}</span>
            </p>
            <Link
              href={`/${lang}/daireler`}
              className="inline-flex h-12 items-center justify-center border border-ink/40 px-6 text-[15px] transition hover:border-ink hover:bg-ink hover:text-chalk"
            >
              {t.planTitle}
            </Link>
          </li>
        );
      })}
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
            <Photo name={photoFor[a.variant]} alt={a.title} sizes="(min-width: 768px) 55vw, 100vw" />
          </div>
          <h3 className="mt-5 text-4xl">{a.title}</h3>
          <p className="mt-2 max-w-md text-ink/75">{a.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function DistanceList({ t }: { t: Texts["location"] }) {
  return (
    <div>
      <ul className="divide-y divide-ink/20 border-y border-ink/20">
        {t.items.map((i) => (
          <li key={i.place} className="flex items-baseline justify-between py-4">
            <span className="text-lg">{i.place}</span>
            <span className="font-display text-3xl">{i.time}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-ink/65">{t.note}</p>
    </div>
  );
}

// Randevu formu + satış ofisi bilgisi.
export function ContactBlock({ lang, dict, t }: { lang: Locale; dict: Dictionary; t: Texts["contact"] }) {
  return (
    <div className="grid gap-14 md:grid-cols-2">
      <LeadForm
        locale={lang}
        sector={siteConfig.sector}
        kind="randevu"
        title={t.formTitle}
        submitLabel={t.submit}
        labels={dict.form}
        extra={[
          { name: "daire tipi", label: t.typeLabel, type: "select", options: ["1+1", "2+1", "3+1"] },
          { name: "bütçe", label: t.budgetLabel, type: "select", options: t.budgets },
          { name: "uygun gün", label: t.dayLabel, type: "date" },
        ]}
        classes={{
          title: "text-4xl",
          label: "block text-sm text-ink/80",
          input: "mt-1 w-full border border-ink/30 bg-chalk px-4 py-3 text-base focus:border-olive focus:outline-none",
          button: "h-12 w-full bg-olive px-6 font-medium text-white hover:bg-olive-dark disabled:opacity-60",
          form: "space-y-5",
        }}
      />
      <div>
        <MapBlock site={siteConfig} labels={dict.map} />
      </div>
    </div>
  );
}
