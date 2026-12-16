import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { siteConfig } from "@/kit/config";
import { formatPhone } from "@/kit/phone";
import { makeSite, type PageCtx } from "@/kit/site";
import { Calculator } from "./Calculator";
import { calcSectors, content, sectorSlugs, type Texts } from "./content";
import { IntakeForm, type SectorOption } from "./IntakeForm";
import { Reveal } from "./Motion";
import { Portfolio } from "./Portfolio";
import { Shot } from "./Shot";
import { Showcase, type ShowcaseItem } from "./Showcase";
import { liveDemos, mobileShots, shots } from "./shots";
import { Button, CheckPoints, Chip, Container, Dot, Icon, PageHero, SectionHead, SectionTag, Window, type CrumbItem, type IconName } from "./ui";
import { demoUrl, works, type SectorKey, type Work } from "./works";

// Sayfa düzeni, bir işletme sahibinin aklındaki sırayla:
// Ne yapıyorsunuz? → Benim sektörüm var mı? → Nasıl işliyor? → Örnek görebilir miyim? → Neler dahil? → Nasıl başlarım?

type Ctx = PageCtx<Texts>;

const sectorKeys = Object.keys(sectorSlugs) as SectorKey[];
const workBySlug = (slug: string) => works.find((w) => w.slug === slug)!;

const sectorIcons: Record<SectorKey, IconName> = {
  dis: "tooth",
  sac: "sparkle",
  konut: "building",
  restoran: "utensils",
  otel: "bed",
  beach: "sun",
  dugun: "heart",
  kres: "kite",
  surucu: "wheel",
};

// Ana sayfa vitrini ve "örneklerden bazıları" için seçilen siteler
const showcaseSlugs = ["nara-residence", "ates-steakhouse", "kayra-butik-otel", "lumen-dental", "mavra-beach-club", "lavanta-bahce", "norvia-hair-clinic", "ucurtma-anaokulu", "serit-surucu-kursu"];
const homeSampleSlugs = ["nara-residence", "ates-steakhouse", "kayra-butik-otel", "lumen-dental", "serit-mobil-uygulama-demo", "ucurtma-aile-uygulamasi-demo"];

function sectorNames(c: Texts): Record<SectorKey, string> {
  return Object.fromEntries(sectorKeys.map((k) => [k, c.sectors[k].title])) as Record<SectorKey, string>;
}

function sectorHrefs(lang: string): Record<SectorKey, string> {
  return Object.fromEntries(sectorKeys.map((k) => [k, `/${lang}/${sectorSlugs[k]}`])) as Record<SectorKey, string>;
}

function sectorOptions(c: Texts): SectorOption[] {
  return [
    ...sectorKeys.map((k) => ({ key: k, slug: sectorSlugs[k], title: c.sectors[k].title, short: c.sectors[k].short })),
    { key: "diger" as const, slug: "diger", title: c.intake.other.title, short: c.intake.other.short },
  ];
}

const waHref = (c: Texts) => `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(c.whatsappMessage)}`;

// Örnek sitenin gezilebilir adresi; kopyası yoksa (npm run demos çalışmamışsa) null
const liveHref = (w: Work, lang: string) => (liveDemos[w.slug] ? demoUrl(w, lang) : null);

// "Siteyi gez" bağlantısı: yeni sekmede açılır, ajans sitesi açık kalır
function BrowseLink({ ctx, w, className = "" }: { ctx: Ctx; w: Work; className?: string }) {
  const href = liveHref(w, ctx.lang);
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener" title={ctx.c.common.newTab} className={`inline-flex items-center gap-1.5 font-semibold text-sky hover:underline ${className}`}>
      {ctx.c.hero.browse}
      <span aria-hidden="true">↗</span>
    </a>
  );
}
const home = (ctx: Ctx): CrumbItem => ({ label: ctx.c.common.home, href: `/${ctx.lang}` });

function Section({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`py-16 md:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

function PortfolioFor({ ctx, ...rest }: { ctx: Ctx; filters?: boolean; only?: SectorKey; slugs?: string[] }) {
  return (
    <Portfolio
      t={ctx.c.works}
      pagesLabel={ctx.c.common.pages}
      sectorNames={sectorNames(ctx.c)}
      sectorHrefs={sectorHrefs(ctx.lang)}
      shots={shots}
      mobileShots={mobileShots}
      liveDemos={liveDemos}
      lang={ctx.lang}
      newTab={ctx.c.common.newTab}
      {...rest}
    />
  );
}

/* ───────────────────────── Ortak bloklar ───────────────────────── */

function WhatsAppCard({ c }: { c: Texts }) {
  const w = c.contact.wa;
  return (
    <div className="rounded-lg border border-[#25D366]/25 bg-[#25D366]/[0.06] p-5">
      <p className="font-display text-lg font-semibold text-ink">{w.title}</p>
      <p className="mt-1 text-[15px] text-mute">{w.text}</p>
      <Button href={waHref(c)} variant="whatsapp" icon="chat" external className="mt-4 w-full">
        {w.button}
      </Button>
    </div>
  );
}

function ContactInfoCard({ c }: { c: Texts }) {
  const i = c.contact.info;
  const row = (label: string, value: ReactNode) => (
    <div className="flex flex-col gap-0.5 border-t border-line/[0.06] py-3 first:border-t-0 first:pt-0">
      <dt className="text-sm text-dim">{label}</dt>
      <dd className="text-[15px] text-ink">{value}</dd>
    </div>
  );
  return (
    <div className="rounded-lg border border-line/[0.07] bg-low p-5">
      <p className="mb-4 font-display text-lg font-semibold text-ink">{i.title}</p>
      <dl>
        {row(
          i.phone,
          <span className="flex flex-col gap-1">
            {(siteConfig.phones ?? [siteConfig.phone]).map((p) => (
              <a key={p} href={`tel:${p}`} className="w-fit hover:text-sky">
                {formatPhone(p)}
              </a>
            ))}
          </span>,
        )}
        {row(
          i.email,
          <a href={`mailto:${siteConfig.email}`} className="break-all hover:text-sky">
            {siteConfig.email}
          </a>,
        )}
        {row(i.address, `${siteConfig.address.street}, ${siteConfig.address.city}`)}
        {row(i.hours, i.hoursValue)}
      </dl>
    </div>
  );
}

// Sık sorulanlar: tıklayınca açılan sorular
function Faq({ c }: { c: Texts }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {c.faq.items.map((f) => (
        <details key={f.q} className="group rounded-lg border border-line/[0.07] bg-low open:border-sky/30">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display text-[17px] font-semibold text-ink">
            {f.q}
            <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-line/5 text-sky transition-transform group-open:rotate-45">
              <Icon name="plus" className="h-4 w-4" />
            </span>
          </summary>
          <p className="px-5 pb-5 text-[16px] leading-7 text-mute">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

function FaqSection({ c, className = "" }: { c: Texts; className?: string }) {
  return (
    <Section className={className}>
      <SectionHead tag={c.faq.tag} icon="chat" title={c.faq.title} lead={c.faq.lead} />
      <Faq c={c} />
    </Section>
  );
}

function CtaBand({ ctx, title, text }: { ctx: Ctx; title: string; text: string }) {
  return (
    <Section>
      <div className="relative overflow-hidden rounded-xl border border-sky/20 bg-low p-8 md:p-12">
        <div aria-hidden="true" className="top-glow absolute inset-0" />
        <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-[28px] font-bold leading-9 tracking-[-0.02em] text-ink md:text-[36px] md:leading-[44px]">{title}</h2>
            <p className="mt-3 text-[17px] leading-7 text-mute">{text}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={`/${ctx.lang}/iletisim`}>{ctx.c.nav.cta}</Button>
            <Button href={waHref(ctx.c)} variant="whatsapp" icon="chat" external>
              WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}

function CheckList({ items, tone = "sky" }: { items: string[]; tone?: "sky" | "mint" }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[16px] leading-6 text-mute">
          <Icon name="check" className={`mt-0.5 h-5 w-5 shrink-0 ${tone === "sky" ? "text-sky" : "text-mint"}`} />
          {item}
        </li>
      ))}
    </ul>
  );
}

// Adımlar: büyük numara, başlık, süre. "detailed" açıkken her adımda size verilenler de yazar.
function Steps({ c, detailed = false, deliverables }: { c: Texts; detailed?: boolean; deliverables?: string }) {
  return (
    <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {c.process.steps.map((s, i) => (
        <div key={s.title} className="flex flex-col rounded-lg border border-line/[0.07] bg-low p-6">
          <div className="flex items-center justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sky font-display text-xl font-bold text-on-sky">{i + 1}</span>
            <span className="rounded-full bg-line/5 px-3 py-1 text-sm text-mute">{s.day}</span>
          </div>
          <h3 className="mt-5 font-display text-xl font-semibold text-ink">{s.title}</h3>
          <p className="mt-2 text-[16px] leading-7 text-mute">{s.text}</p>
          {detailed ? (
            <div className="mt-auto pt-5">
              <p className="text-sm font-semibold text-dim">{deliverables}</p>
              <ul className="mt-2 space-y-1.5">
                {s.outputs.map((o) => (
                  <li key={o} className="flex gap-2 text-[15px] text-mute">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ))}
    </Reveal>
  );
}

// Demo isteme bölümü: solda açıklama + WhatsApp, sağda kısa form
function ContactSection({ ctx, id, sector, tag, title, lead, intake }: { ctx: Ctx; id: string; sector?: SectorKey; tag: string; title: string; lead: string; intake?: Texts["intake"] }) {
  const { lang, c } = ctx;
  return (
    <Section id={id}>
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div>
          <SectionTag icon="send">{tag}</SectionTag>
          <h2 className="font-display text-[28px] font-semibold leading-9 tracking-[-0.02em] text-ink md:text-[40px] md:leading-[48px]">{title}</h2>
          <p className="mt-4 text-[17px] leading-7 text-mute">{lead}</p>
          <CheckPoints items={c.contact.points} className="mt-6 flex-col gap-y-3" />
          <div className="mt-8">
            <WhatsAppCard c={c} />
          </div>
        </div>
        <IntakeForm t={intake ?? c.intake} sectors={sectorOptions(c)} locale={lang} defaultSector={sector} />
      </div>
    </Section>
  );
}

/* ───────────────────────── Ana sayfa ───────────────────────── */

// Sektör sayısına göre "Diğer" kartının kaç sütun kaplayacağı (Tailwind sınıfları açıkça yazılı olmalı)
const otherSpan = {
  mobile: sectorKeys.length % 2 ? "col-span-1" : "col-span-2",
  lg: (["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"] as const)[sectorKeys.length % 3],
  wide: sectorKeys.length % 3 === 0,
};

function SectorTiles({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  return (
    <Reveal className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
      {sectorKeys.map((k) => {
        const count = works.filter((w) => w.sector === k).length;
        return (
          <Link
            key={k}
            href={`/${lang}/${sectorSlugs[k]}`}
            className="card-tint group flex flex-col rounded-lg border border-line/[0.07] bg-low p-4 sm:p-6 transition-colors hover:border-sky/40 hover:bg-card"
          >
            <span className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-lg bg-sky/10 text-sky transition-colors group-hover:bg-sky group-hover:text-on-sky">
              <Icon name={sectorIcons[k]} className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-display text-[17px] sm:text-xl font-semibold text-ink">{c.sectors[k].title}</h3>
            <p className="mt-1 text-[13px] text-mute sm:text-[15px]">{c.sectors[k].short}</p>
            <p className="mt-auto flex items-center gap-1.5 pt-4 text-[14px] sm:text-[15px] font-semibold text-sky">
              {count} {c.common.examples}
              <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </p>
          </Link>
        );
      })}
      {/* "Diğer" kartı son satırı tamamlar: telefonda 2, geniş ekranda 3 sütun. Geniş ekranda tek başına
          kalırsa tam satır olur ve yatay dizilir. */}
      <Link
        href={`/${lang}/iletisim`}
        className={`group flex flex-col rounded-lg border border-dashed border-line/15 p-4 sm:p-6 transition-colors hover:border-sky/40 hover:bg-low ${otherSpan.mobile} ${otherSpan.lg} ${otherSpan.wide ? "lg:flex-row lg:items-center lg:gap-6" : ""}`}
      >
        <span className="flex h-10 w-10 shrink-0 sm:h-12 sm:w-12 items-center justify-center rounded-lg bg-line/5 text-mute">
          <Icon name="grid" className="h-6 w-6" />
        </span>
        <span className="block">
          <h3 className={`mt-4 font-display text-[17px] sm:text-xl font-semibold text-ink ${otherSpan.wide ? "lg:mt-0" : ""}`}>{c.intake.other.title}</h3>
          <p className="mt-1 text-[13px] text-mute sm:text-[15px]">{c.intake.other.short}</p>
        </span>
        <p className={`mt-auto flex items-center gap-1.5 pt-4 text-[14px] sm:text-[15px] font-semibold text-sky ${otherSpan.wide ? "lg:ml-auto lg:mt-0 lg:pt-0" : ""}`}>
          {c.nav.items[3].label}
          <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </p>
      </Link>
    </Reveal>
  );
}

// Kurumsal yazılım şirketi görünümü: hizmet yelpazesi önde, sektörel web siteleri ve demolar ayrı bir bölümde.

const serviceIcons: IconName[] = ["globe", "layers", "smartphone", "dashboard", "workflow", "cpu"];
const whyIcons: IconName[] = ["code", "eye", "shield", "chat"];
const processIcons: IconName[] = ["search", "pen", "code", "check", "rocket"];
const techStack = ["Next.js", "React", "TypeScript", "Node.js", "React Native", "PostgreSQL", "Tailwind CSS", "REST API", "Docker", "Vercel", "OpenAI & Claude API", "GSAP"];

// Hero sağ tarafı: yönetim paneli ve kod penceresiyle "yazılım" hissi veren temsili ekran
function HeroVisual({ lang }: { lang: string }) {
  const tr = lang === "tr";
  const kpis = tr
    ? [
        { label: "Yeni talep", value: "128", delta: "+18%" },
        { label: "Sipariş", value: "1.240", delta: "+9%" },
        { label: "Dönüşüm", value: "%4,8", delta: "+1,2" },
      ]
    : [
        { label: "New leads", value: "128", delta: "+18%" },
        { label: "Orders", value: "1,240", delta: "+9%" },
        { label: "Conversion", value: "4.8%", delta: "+1.2" },
      ];
  const bars = [38, 52, 44, 63, 58, 72, 66, 84, 78, 92, 86, 100];
  const rows = tr
    ? [
        ["Web sitesi formu", "Yeni", "mint"],
        ["Mobil uygulama", "Onaylandı", "sky"],
        ["WhatsApp", "Yanıtlandı", "mint"],
      ]
    : [
        ["Website form", "New", "mint"],
        ["Mobile app", "Approved", "sky"],
        ["WhatsApp", "Replied", "mint"],
      ];
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[620px] select-none sm:pb-10 lg:pb-0">
      <Window title="panel.karacacode.com" right={<span className="flex items-center gap-1.5 text-mint"><Dot />live</span>}>
        <div className="grid grid-cols-[52px_1fr] bg-lowest">
          <div className="flex flex-col items-center gap-3 border-r border-line/[0.06] py-4">
            {(["dashboard", "layers", "chat", "calendar", "database"] as IconName[]).map((n, i) => (
              <span key={n} className={`flex h-8 w-8 items-center justify-center rounded ${i === 0 ? "bg-sky/15 text-sky" : "text-dim"}`}>
                <Icon name={n} className="h-4 w-4" />
              </span>
            ))}
          </div>
          <div className="p-4 sm:p-5">
            <div className="grid grid-cols-3 gap-2.5">
              {kpis.map((k) => (
                <div key={k.label} className="rounded-md border border-line/[0.06] bg-low p-3">
                  <p className="truncate text-[11px] text-dim">{k.label}</p>
                  <p className="mt-1 font-display text-lg font-bold text-ink sm:text-xl">{k.value}</p>
                  <p className="text-[11px] font-semibold text-mint">{k.delta}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-md border border-line/[0.06] bg-low p-3">
              <div className="flex h-24 items-end gap-1.5 sm:h-28">
                {bars.map((h, i) => (
                  <span key={i} className="flex-1 rounded-sm bg-gradient-to-t from-cobalt/60 to-sky" style={{ height: `${h}%`, opacity: 0.45 + i * 0.045 }} />
                ))}
              </div>
            </div>
            <ul className="mt-3 space-y-1.5">
              {rows.map(([name, status, tone]) => (
                <li key={name} className="flex items-center justify-between rounded-md bg-line/[0.025] px-3 py-2 text-[12px]">
                  <span className="text-mute">{name}</span>
                  <span className={`rounded px-2 py-0.5 font-semibold ${tone === "mint" ? "bg-mint/10 text-mint" : "bg-line/10 text-ink"}`}>{status}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Window>

      {/* Kod penceresi: panelin sol altına taşar */}
      <div className="absolute -bottom-2 -left-8 hidden w-[62%] sm:block lg:-bottom-10">
        <Window title="api/orders.ts" bodyClassName="px-4 py-3 font-mono text-[11px] leading-5 sm:text-[12px]">
          <p>
            <span className="text-periwinkle">export async function</span> <span className="text-sky">POST</span>
            <span className="text-mute">(req) {"{"}</span>
          </p>
          <p className="pl-4">
            <span className="text-periwinkle">const</span> <span className="text-ink">order</span> <span className="text-mute">=</span> <span className="text-periwinkle">await</span>{" "}
            <span className="text-sky">db</span>
            <span className="text-mute">.order.create(…)</span>
          </p>
          <p className="pl-4">
            <span className="text-periwinkle">await</span> <span className="text-sky">notify</span>
            <span className="text-mute">(</span>
            <span className="text-mint">&quot;whatsapp&quot;</span>
            <span className="text-mute">, order)</span>
          </p>
          <p className="pl-4">
            <span className="text-periwinkle">return</span> <span className="text-mute">Response.json(order)</span>
          </p>
          <p className="caret text-mute">{"}"}</p>
        </Window>
      </div>

      {/* Telefon bildirimi: panelin sağ üstüne taşar */}
      <div className="absolute -right-2 -top-6 hidden w-52 rounded-lg border border-line/[0.08] bg-high/95 p-3 shadow-[0_8px_32px_-4px_rgba(11,31,58,0.12)] backdrop-blur sm:block lg:-right-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-mint/15 text-mint">
            <Icon name="smartphone" className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[12px] font-semibold text-ink">{tr ? "Yeni sipariş alındı" : "New order received"}</p>
            <p className="truncate text-[11px] text-dim">{tr ? "Mobil uygulama · şimdi" : "Mobile app · now"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Kurumsal göstergeler: yalnızca doğrulanabilir rakamlar (hizmet alanı, sektör, geliştirilen proje, özel kod)
function StatsStrip({ c }: { c: Texts }) {
  const projects = `${Math.floor(works.length / 10) * 10}+`;
  const values = [`${c.corp.services.items.length}`, `${sectorKeys.length}`, projects, "100%"];
  const icons: IconName[] = ["layers", "building", "code", "shield"];
  return (
    <Reveal className="grid grid-cols-2 overflow-hidden rounded-xl border border-line/[0.08] bg-gradient-to-b from-high/40 to-low/80 lg:grid-cols-4">
      {c.corp.stats.map((label, i) => {
        const v = values[i];
        const suffix = v.match(/[+%]/)?.[0] ?? "";
        return (
          <div
            key={label}
            className="flex items-center gap-5 border-line/[0.07] px-5 py-6 sm:py-7 max-lg:[&:nth-child(-n+2)]:border-b [&:nth-child(odd)]:border-r lg:border-r lg:px-8 lg:last:border-r-0"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-sky/25 bg-sky/10 text-sky max-sm:hidden">
              <Icon name={icons[i]} className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-[32px] font-extrabold leading-none tracking-[-0.02em] text-ink md:text-[40px]">
                {v.replace(/[+%]/g, "")}
                <span className="text-sky">{suffix}</span>
              </p>
              <p className="mt-2 text-[14px] leading-5 text-mute md:text-[15px]">{label}</p>
            </div>
          </div>
        );
      })}
    </Reveal>
  );
}

function TechMarquee({ label }: { label: string }) {
  const row = [...techStack, ...techStack];
  return (
    <div className="border-y border-line/[0.06] bg-lowest/60 py-8">
      <Container>
        <p className="label mb-5 text-center text-dim">{label}</p>
      </Container>
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <ul className="marquee-track flex w-max gap-4" aria-label={label}>
          {row.map((t, i) => (
            <li
              key={`${t}-${i}`}
              aria-hidden={i >= techStack.length ? true : undefined}
              className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-line/[0.08] bg-low px-5 py-2.5 font-mono text-[14px] text-mute"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sky" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// Hizmet kartlarının vurgu tonu: temanın vurgu rengi ve yazı rengi sırayla (açık: kırmızı/lacivert, koyu: mavi/beyaz)
const serviceAccents = Array.from({ length: 6 }, (_, i) => (i % 2 ? "var(--c-ink)" : "var(--c-sky)"));

function Services({ ctx }: { ctx: Ctx }) {
  const { c } = ctx;
  const s = c.corp.services;
  const href = (link?: string) => (link === "web" ? "#sektorler" : link === "apps" ? "#calismalar" : "#iletisim-formu");
  return (
    <>
      <SectionHead tag={s.tag} icon="layers" title={s.title} lead={s.lead} />
      <Reveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {s.items.map((it, i) => {
          const accent = serviceAccents[i];
          return (
            <a
              key={it.title}
              href={href(it.link)}
              style={{ "--accent": accent } as CSSProperties}
              className="service-card group relative flex flex-col overflow-hidden rounded-xl border border-line/[0.1] bg-low p-6 shadow-[0_10px_40px_-12px_rgba(11,31,58,0.14)] transition-[border-color,box-shadow] duration-300 md:p-7"
            >
              {/* Üst renk çizgisi ve köşe parıltısı */}
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px]" style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }} />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-[0.08] blur-3xl transition-opacity duration-300 group-hover:opacity-20"
                style={{ background: accent }}
              />
              <span aria-hidden="true" className="absolute right-6 top-5 font-display text-[44px] font-bold leading-none text-line/[0.06]">
                {String(i + 1).padStart(2, "0")}
              </span>

              <span
                className="relative flex h-14 w-14 items-center justify-center rounded-xl border"
                style={{
                  color: accent,
                  background: `color-mix(in srgb, ${accent} 12%, transparent)`,
                  borderColor: `color-mix(in srgb, ${accent} 33%, transparent)`,
                  boxShadow: `0 0 28px -6px color-mix(in srgb, ${accent} 50%, transparent)`,
                }}
              >
                <Icon name={serviceIcons[i]} className="h-7 w-7" />
              </span>
              <h3 className="relative mt-6 font-display text-[22px] font-bold text-ink">{it.title}</h3>
              <p className="relative mt-2 text-[15px] leading-6 text-mute">{it.text}</p>
              <ul className="relative mt-5 space-y-2.5 border-t border-line/[0.08] pt-5">
                {it.bullets.map((b) => (
                  <li key={b} className="flex gap-2.5 text-[14px] text-ink/85">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
              <p className="relative mt-auto flex items-center gap-1.5 pt-6 text-[15px] font-semibold" style={{ color: accent }}>
                {it.link ? c.sectorPage.examplesCta : c.nav.cta}
                <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </p>
            </a>
          );
        })}
      </Reveal>
    </>
  );
}

function WhyUs({ c }: { c: Texts }) {
  const w = c.corp.why;
  return (
    <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
      <div>
        <SectionTag icon="shield">{w.tag}</SectionTag>
        <h2 className="font-display text-[28px] font-semibold leading-9 tracking-[-0.02em] text-ink md:text-[40px] md:leading-[48px]">{w.title}</h2>
        <p className="mt-4 text-[17px] leading-7 text-mute">{w.lead}</p>
        <CheckPoints items={c.corp.hero.points} className="mt-8 flex-col gap-y-3" />
      </div>
      <Reveal className="grid gap-4 sm:grid-cols-2">
        {w.items.map((it, i) => (
          <div key={it.title} className="rounded-lg border border-line/[0.07] bg-low p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-mint/10 text-mint">
              <Icon name={whyIcons[i]} className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold text-ink">{it.title}</h3>
            <p className="mt-2 text-[15px] leading-6 text-mute">{it.text}</p>
          </div>
        ))}
      </Reveal>
    </div>
  );
}

function CorpProcess({ c }: { c: Texts }) {
  const p = c.corp.process;
  return (
    <>
      <SectionHead tag={p.tag} icon="activity" title={p.title} lead={p.lead} />
      <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {p.steps.map((s, i) => (
          <div key={s.title} className="relative flex flex-col rounded-lg border border-line/[0.07] bg-low p-6">
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-sky/10 text-sky">
                <Icon name={processIcons[i]} className="h-5 w-5" />
              </span>
              <span className="font-mono text-[13px] font-semibold text-dim">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="mt-5 font-display text-lg font-semibold text-ink">{s.title}</h3>
            <p className="mt-2 text-[15px] leading-6 text-mute">{s.text}</p>
          </div>
        ))}
      </Reveal>
    </>
  );
}

function CorpFaq({ c }: { c: Texts }) {
  const f = c.corp.faq;
  return (
    <>
      <SectionHead tag={f.tag} icon="chat" title={f.title} lead={f.lead} />
      <div className="grid gap-3 md:grid-cols-2">
        {f.items.map((it) => (
          <details key={it.q} className="group rounded-lg border border-line/[0.07] bg-low open:border-sky/30">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display text-[17px] font-semibold text-ink">
              {it.q}
              <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-line/5 text-sky transition-transform group-open:rotate-45">
                <Icon name="plus" className="h-4 w-4" />
              </span>
            </summary>
            <p className="px-5 pb-5 text-[16px] leading-7 text-mute">{it.a}</p>
          </details>
        ))}
      </div>
    </>
  );
}

function homePage(ctx: Ctx) {
  const { lang, c } = ctx;
  const h = c.corp.hero;
  const names = sectorNames(c);
  const showcase: ShowcaseItem[] = showcaseSlugs.map((slug) => {
    const w = workBySlug(slug);
    return {
      slug,
      name: w.name,
      sector: names[w.sector],
      desktop: shots[slug] ?? false,
      mobile: mobileShots[slug] ?? false,
      href: liveHref(w, lang),
    };
  });
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="top-glow absolute inset-0 -z-10" />
        <div aria-hidden="true" className="grid-bg absolute inset-0 -z-10" />
        <Container className="grid items-center gap-14 pb-14 pt-10 md:pb-20 md:pt-16 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <Chip tone="sky">{h.badge}</Chip>
            <h1 className="mt-6 font-display text-[38px] font-bold leading-[46px] tracking-[-0.02em] text-ink md:text-[56px] md:leading-[64px]">
              {h.titleA} <span className="bg-gradient-to-r from-sky to-periwinkle bg-clip-text text-transparent">{h.titleAccent}</span> {h.titleB}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-mute">{h.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#iletisim-formu">{h.cta}</Button>
              <Button href="#calismalar" variant="outline">
                {h.secondary}
              </Button>
            </div>
            <CheckPoints items={h.points} className="mt-8" />
          </div>
          <HeroVisual lang={lang} />
        </Container>
        <Container className="pb-16 md:pb-20">
          <StatsStrip c={c} />
        </Container>
      </section>

      <TechMarquee label={c.corp.stackTag} />

      <section id="hizmetler" className="relative isolate overflow-hidden py-16 md:py-24">
        <div aria-hidden="true" className="services-bg absolute inset-0 -z-10" />
        <div aria-hidden="true" className="grid-bg absolute inset-0 -z-10 opacity-60" />
        <Container>
          <Services ctx={ctx} />
        </Container>
      </section>

      <Section id="sektorler" className="border-y border-line/[0.06] bg-lowest/60">
        <div className="mb-12 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <SectionTag icon="globe">{c.corp.web.tag}</SectionTag>
            <h2 className="font-display text-[28px] font-semibold leading-9 tracking-[-0.02em] text-ink md:text-[40px] md:leading-[48px]">{c.corp.web.title}</h2>
            <p className="mt-4 text-[17px] leading-7 text-mute">{c.corp.web.lead}</p>
            <CheckPoints items={c.corp.web.points} className="mt-6 flex-col gap-y-3" />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={`/${lang}/iletisim`}>{c.corp.web.cta}</Button>
              <Button href={`/${lang}/ornek-siteler`} variant="outline">
                {c.corp.web.secondary} ({works.length})
              </Button>
            </div>
          </div>
          <Showcase items={showcase} label={c.hero.showcaseLabel} choose={c.showcase.tag} browse={c.hero.browse} newTab={c.common.newTab} />
        </div>
        <SectorTiles ctx={ctx} />
      </Section>

      <Section id="calismalar">
        <SectionHead
          tag={c.corp.works.tag}
          icon="eye"
          title={c.corp.works.title}
          lead={c.corp.works.lead}
          aside={
            <Button href={`/${lang}/ornek-siteler`} variant="outline">
              {c.showcase.button} ({works.length})
            </Button>
          }
        />
        <PortfolioFor ctx={ctx} filters={false} slugs={homeSampleSlugs} />
      </Section>

      <Section id="neden-karacacode" className="border-y border-line/[0.06] bg-lowest/60">
        <WhyUs c={c} />
      </Section>

      <Section>
        <CorpProcess c={c} />
      </Section>

      <Section className="border-y border-line/[0.06] bg-lowest/60">
        <CorpFaq c={c} />
      </Section>

      <ContactSection
        ctx={ctx}
        id="iletisim-formu"
        tag={c.corp.contact.tag}
        title={c.corp.contact.title}
        lead={c.corp.contact.lead}
        intake={{ ...c.intake, title: c.corp.contact.formTitle, submit: c.corp.contact.submit }}
      />
    </>
  );
}

/* ───────────────────────── Örnek siteler ───────────────────────── */

function CaseRow({ ctx, i }: { ctx: Ctx; i: number }) {
  const { c } = ctx;
  const cs = c.cases[i];
  const w = workBySlug(cs.slug);
  return (
    <article className="grid items-center gap-8 border-t border-line/[0.06] py-12 first:border-t-0 first:pt-0 lg:grid-cols-2 lg:gap-14">
      <div className={i % 2 ? "lg:order-2" : ""}>
        <Window title={`${cs.slug}.karacacode.com`}>
          <Shot work={w} has={shots[w.slug] ?? false} sizes="(min-width: 1024px) 45vw, 100vw" />
        </Window>
        <BrowseLink ctx={ctx} w={w} className="mt-3 text-[15px]" />
      </div>
      <div>
        <h3 className="font-display text-[26px] font-semibold leading-9 text-ink">{cs.title}</h3>
        <p className="mt-2 text-[17px] leading-7 text-mute">{cs.text}</p>
        <div className="mt-6 space-y-3">
          <div className="rounded-lg border border-danger/20 bg-danger/[0.04] p-5">
            <p className="font-semibold text-danger">{c.works.problem}</p>
            <p className="mt-1.5 text-[16px] leading-7 text-mute">{cs.problem}</p>
          </div>
          <div className="rounded-lg border border-mint/20 bg-mint/[0.04] p-5">
            <p className="font-semibold text-mint">{c.works.solution}</p>
            <p className="mt-1.5 text-[16px] leading-7 text-mute">{cs.solution}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

function worksPage(ctx: Ctx) {
  const { c } = ctx;
  const t = c.works;
  return (
    <>
      <PageHero crumbs={[home(ctx), { label: c.nav.items[0].label }]} title={t.title} lead={t.lead}>
        <p className="mt-4 flex items-center gap-2 text-sm text-dim">
          <Icon name="eye" className="h-4 w-4" />
          {t.note}
        </p>
      </PageHero>

      <Section className="pt-10 md:pt-12">
        <PortfolioFor ctx={ctx} />
      </Section>

      <Section className="border-y border-line/[0.06] bg-lowest/60">
        <SectionHead tag={t.storiesTag} icon="layers" title={t.storiesTitle} lead={t.storiesLead} />
        {c.cases.map((cs, i) => (
          <CaseRow key={cs.slug} ctx={ctx} i={i} />
        ))}
      </Section>

      <Section>
        <SectionHead tag={t.standardTag} icon="shield" title={t.standardTitle} />
        <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.standardItems.map((it, i) => (
            <div key={it.title} className="rounded-lg border border-line/[0.07] bg-low p-6">
              <Icon name={(["globe", "lock", "eye", "shield"] as IconName[])[i]} className="h-6 w-6 text-sky" />
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">{it.title}</h3>
              <p className="mt-2 text-[15px] leading-6 text-mute">{it.text}</p>
            </div>
          ))}
        </Reveal>
      </Section>

      <CtaBand ctx={ctx} title={t.ctaTitle} text={t.ctaText} />
    </>
  );
}

/* ───────────────────────── Nasıl çalışıyoruz ───────────────────────── */

function howPage(ctx: Ctx) {
  const { c } = ctx;
  const t = c.how;
  return (
    <>
      <PageHero crumbs={[home(ctx), { label: c.nav.items[1].label }]} title={t.title} lead={t.lead}>
        <CheckPoints items={c.hero.points} className="mt-8" />
      </PageHero>

      <Section>
        <SectionHead tag={t.stepsTag} icon="activity" title={t.stepsTitle} />
        <Steps c={c} detailed deliverables={t.deliverables} />
      </Section>

      <Section className="border-y border-line/[0.06] bg-lowest/60">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHead tag={t.needsTag} icon="layers" title={t.needsTitle} lead={t.needsLead} />
            <CheckList items={t.needs} tone="mint" />
          </div>
          <div>
            <SectionHead tag={t.compareTag} icon="eye" title={t.compareTitle} />
            <div className="overflow-x-auto rounded-lg border border-line/[0.07]">
              <table className="w-full min-w-[520px] text-left">
                <thead className="bg-low">
                  <tr>
                    {t.compareCols.map((col, i) => (
                      <th key={col} scope="col" className={`px-5 py-4 text-sm font-semibold ${i === 1 ? "text-sky" : "text-dim"}`}>
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.compareRows.map((r) => (
                    <tr key={r[0]} className="border-t border-line/[0.06]">
                      <th scope="row" className="px-5 py-4 text-[15px] font-semibold text-ink">
                        {r[0]}
                      </th>
                      <td className="px-5 py-4 text-[15px] text-mint">
                        <span className="flex gap-2">
                          <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0" />
                          {r[1]}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-[15px] text-dim">{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <details className="group rounded-lg border border-line/[0.07] bg-low">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display text-[17px] font-semibold text-ink">
            {t.techTitle}
            <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-line/5 text-sky transition-transform group-open:rotate-45">
              <Icon name="plus" className="h-4 w-4" />
            </span>
          </summary>
          <p className="max-w-3xl px-5 pb-5 text-[16px] leading-7 text-mute">{t.techText}</p>
        </details>
      </Section>

      <CtaBand ctx={ctx} title={t.ctaTitle} text={t.ctaText} />
    </>
  );
}

/* ───────────────────────── Paketler ───────────────────────── */

function packagesPage(ctx: Ctx) {
  const { lang, c } = ctx;
  const p = c.packages;
  return (
    <>
      <PageHero crumbs={[home(ctx), { label: p.title }]} title={p.title} lead={p.lead} />
      <Section className="pt-10 md:pt-12">
        <Reveal className="grid items-stretch gap-5 lg:grid-cols-3">
          {p.items.map((it) => (
            <div
              key={it.name}
              className={`relative flex flex-col rounded-xl border p-7 ${it.highlight ? "border-sky/50 bg-card shadow-[0_0_40px_-12px_rgba(229,56,59,0.45)]" : "border-line/[0.07] bg-low"}`}
            >
              {it.highlight ? <Chip tone="sky" className="absolute right-5 top-5">{p.recommended}</Chip> : null}
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">{it.name}</h2>
              <p className="mt-2 text-[16px] leading-7 text-mute">{it.text}</p>
              <div className="mt-5 rounded-lg bg-line/[0.03] p-4">
                <p className="text-sm font-semibold text-dim">{p.forWho}</p>
                <p className="mt-1 text-[15px] text-ink">{it.who}</p>
              </div>
              <p className="mt-6 text-sm font-semibold text-dim">{p.scope}</p>
              <div className="mt-3">
                <CheckList items={it.includes} tone={it.highlight ? "sky" : "mint"} />
              </div>
              <div className="mt-auto pt-7">
                <Button href={`/${lang}/iletisim`} variant={it.highlight ? "primary" : "outline"} className="w-full">
                  {c.nav.cta}
                </Button>
              </div>
            </div>
          ))}
        </Reveal>
        <p className="mt-6 text-[15px] text-dim">{p.note}</p>
      </Section>
      <FaqSection c={c} className="border-y border-line/[0.06] bg-lowest/60" />
      <CtaBand ctx={ctx} title={c.works.ctaTitle} text={c.works.ctaText} />
    </>
  );
}

/* ───────────────────────── İletişim ───────────────────────── */

function contactPage(ctx: Ctx) {
  const { lang, c } = ctx;
  const t = c.contact;
  return (
    <>
      <PageHero crumbs={[home(ctx), { label: c.nav.items[3].label }]} title={t.title} lead={t.lead}>
        <CheckPoints items={t.points} className="mt-8" />
      </PageHero>

      <Section className="pt-10 md:pt-12">
        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <IntakeForm t={c.intake} sectors={sectorOptions(c)} locale={lang} />
          <aside className="space-y-4">
            <WhatsAppCard c={c} />
            <ContactInfoCard c={c} />
          </aside>
        </div>
      </Section>

      <FaqSection c={c} className="border-t border-line/[0.06]" />
    </>
  );
}

/* ───────────────────────── Sektör sayfası ───────────────────────── */

function SectorPage({ ctx, k }: { ctx: Ctx; k: SectorKey }) {
  const { lang, c } = ctx;
  const s = c.sectors[k];
  const t = c.sectorPage;
  const main = works.find((w) => w.sector === k && w.main) ?? works.find((w) => w.sector === k)!;
  const col = (title: string, items: string[], icon: IconName, accent = false) => (
    <div className={`flex flex-col rounded-lg border p-6 ${accent ? "border-sky/40 bg-card" : "border-line/[0.07] bg-low"}`}>
      <h2 className="flex items-center gap-2.5 font-display text-xl font-semibold text-ink">
        <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${accent ? "bg-sky text-on-sky" : "bg-line/5 text-sky"}`}>
          <Icon name={icon} className="h-5 w-5" />
        </span>
        {title}
      </h2>
      <div className="mt-5">
        <CheckList items={items} tone={accent ? "sky" : "mint"} />
      </div>
    </div>
  );
  return (
    <>
      <PageHero
        crumbs={[home(ctx), { label: t.crumb, href: `/${lang}#sektorler` }, { label: s.title }]}
        title={s.headline}
        lead={s.pitch}
        aside={
          <div className="w-full sm:w-96">
            <Window title={`${main.slug}.karacacode.com`}>
              <Shot work={main} has={shots[main.slug] ?? false} priority sizes="384px" />
            </Window>
            <BrowseLink ctx={ctx} w={main} className="mt-3 text-[15px]" />
          </div>
        }
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="#demo-formu">{t.demoCta}</Button>
          <Button href="#ornekler" variant="outline">
            {t.examplesCta}
          </Button>
        </div>
      </PageHero>

      <Section>
        <Reveal className="grid gap-5 md:grid-cols-3">
          {col(t.standard, s.standard, "check", true)}
          {col(t.premium, s.premium, "sparkle")}
          {col(t.legal, s.legal, "shield")}
        </Reveal>
        <p className="mt-5 text-sm text-dim">{t.legalNote}</p>
      </Section>

      <Section id="ornekler" className="border-y border-line/[0.06] bg-lowest/60">
        <SectionHead tag={c.showcase.tag} icon="eye" title={t.demos} />
        <PortfolioFor ctx={ctx} filters={false} only={k} />
      </Section>

      {calcSectors.includes(k) ? (
        <Section className="border-b border-line/[0.06]">
          <SectionHead tag={c.calc.tag} icon="activity" title={c.calc.title} lead={c.calc.lead} />
          <Calculator t={c.calc} locale={lang} ctaHref="#demo-formu" />
        </Section>
      ) : null}

      <ContactSection ctx={ctx} id="demo-formu" sector={k} tag={c.contactBlock.tag} title={t.formTitle} lead={t.formLead} />
    </>
  );
}

// Google başlığı ve açıklaması content.ts içindeki seo.pages'ten gelir; yoksa sayfa adı kullanılır.
const seoTitle = (slug: string, fallback: (c: Texts) => string) => (c: Texts) => c.seo.pages[slug]?.title ?? fallback(c);
const seoDescription = (slug: string) => (c: Texts) => c.seo.pages[slug]?.description ?? "";

export const site = makeSite(content, homePage, [
  ...sectorKeys.map((k) => ({
    slug: sectorSlugs[k],
    title: seoTitle(sectorSlugs[k], (c) => c.sectors[k].title),
    description: seoDescription(sectorSlugs[k]),
    render: (ctx: Ctx) => <SectorPage ctx={ctx} k={k} />,
  })),
  { slug: "ornek-siteler", title: seoTitle("ornek-siteler", (c) => c.nav.items[0].label), description: seoDescription("ornek-siteler"), render: worksPage },
  { slug: "nasil-calisiyoruz", title: seoTitle("nasil-calisiyoruz", (c) => c.nav.items[1].label), description: seoDescription("nasil-calisiyoruz"), render: howPage },
  { slug: "paketler", title: seoTitle("paketler", (c) => c.packages.title), description: seoDescription("paketler"), render: packagesPage },
  { slug: "iletisim", title: seoTitle("iletisim", (c) => c.nav.items[3].label), description: seoDescription("iletisim"), render: contactPage },
]);
