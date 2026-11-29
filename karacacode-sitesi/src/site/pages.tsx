import Link from "next/link";
import type { ReactNode } from "react";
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
import { Button, CheckPoints, Chip, Container, Icon, PageHero, SectionHead, SectionTag, Window, type CrumbItem, type IconName } from "./ui";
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
const homeSampleSlugs = ["nara-residence", "ates-steakhouse", "kayra-butik-otel", "lumen-dental", "lavanta-bahce", "mavra-beach-club"];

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
    <div className="flex flex-col gap-0.5 border-t border-white/[0.06] py-3 first:border-t-0 first:pt-0">
      <dt className="text-sm text-dim">{label}</dt>
      <dd className="text-[15px] text-ink">{value}</dd>
    </div>
  );
  return (
    <div className="rounded-lg border border-white/[0.07] bg-low p-5">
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
        <details key={f.q} className="group rounded-lg border border-white/[0.07] bg-low open:border-sky/30">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display text-[17px] font-semibold text-ink">
            {f.q}
            <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/5 text-sky transition-transform group-open:rotate-45">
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
        <div key={s.title} className="flex flex-col rounded-lg border border-white/[0.07] bg-low p-6">
          <div className="flex items-center justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sky font-display text-xl font-bold text-on-sky">{i + 1}</span>
            <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-mute">{s.day}</span>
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
function ContactSection({ ctx, id, sector, tag, title, lead }: { ctx: Ctx; id: string; sector?: SectorKey; tag: string; title: string; lead: string }) {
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
        <IntakeForm t={c.intake} sectors={sectorOptions(c)} locale={lang} defaultSector={sector} />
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
            className="card-tint group flex flex-col rounded-lg border border-white/[0.07] bg-low p-4 sm:p-6 transition-colors hover:border-sky/40 hover:bg-card"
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
        className={`group flex flex-col rounded-lg border border-dashed border-white/15 p-4 sm:p-6 transition-colors hover:border-sky/40 hover:bg-low ${otherSpan.mobile} ${otherSpan.lg} ${otherSpan.wide ? "lg:flex-row lg:items-center lg:gap-6" : ""}`}
      >
        <span className="flex h-10 w-10 shrink-0 sm:h-12 sm:w-12 items-center justify-center rounded-lg bg-white/5 text-mute">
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

function Benefits({ c }: { c: Texts }) {
  const icons: IconName[] = ["globe", "chat", "calendar", "eye", "layers", "shield"];
  return (
    <>
      <SectionHead tag={c.benefits.tag} icon="check" title={c.benefits.title} lead={c.benefits.lead} />
      <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {c.benefits.items.map((b, i) => (
          <div key={b.title} className="flex gap-4 rounded-lg border border-white/[0.07] bg-low p-6">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-mint/10 text-mint">
              <Icon name={icons[i]} className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-ink">{b.title}</h3>
              <p className="mt-1.5 text-[15px] leading-6 text-mute">{b.text}</p>
            </div>
          </div>
        ))}
      </Reveal>
    </>
  );
}

function Promises({ c }: { c: Texts }) {
  const icons: IconName[] = ["eye", "shield", "bolt"];
  return (
    <>
      <SectionHead tag={c.promises.tag} icon="shield" title={c.promises.title} />
      <Reveal className="grid gap-4 md:grid-cols-3">
        {c.promises.items.map((it, i) => (
          <div key={it.title} className="rounded-lg border border-white/[0.07] bg-low p-6">
            <Icon name={icons[i]} className="h-6 w-6 text-sky" />
            <h3 className="mt-4 font-display text-xl font-semibold text-ink">{it.title}</h3>
            <p className="mt-2 text-[16px] leading-7 text-mute">{it.text}</p>
          </div>
        ))}
      </Reveal>
    </>
  );
}

function homePage(ctx: Ctx) {
  const { lang, c } = ctx;
  const h = c.hero;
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
        <Container className="grid items-center gap-12 pb-16 pt-10 md:pb-24 md:pt-16 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div>
            <Chip tone="mint">{h.badge}</Chip>
            <h1 className="mt-6 font-display text-[38px] font-bold leading-[46px] tracking-[-0.02em] text-ink md:text-[54px] md:leading-[62px]">
              {h.titleA} <span className="text-sky">{h.titleAccent}</span> {h.titleB}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-mute">{h.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={`/${lang}/iletisim`}>{h.cta}</Button>
              <Button href={`/${lang}/ornek-siteler`} variant="outline">
                {h.secondary}
              </Button>
            </div>
            <a href={waHref(c)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-[15px] text-mint hover:underline">
              <Icon name="chat" className="h-4 w-4" />
              {c.common.orWhatsapp}
            </a>
            <CheckPoints items={h.points} className="mt-8" />
          </div>
          <Showcase items={showcase} label={h.showcaseLabel} choose={c.showcase.tag} browse={h.browse} newTab={c.common.newTab} />
        </Container>
      </section>

      <Section id="sektorler" className="border-t border-white/[0.06]">
        <SectionHead tag={c.sectorsSection.tag} icon="layers" title={c.sectorsSection.title} lead={c.sectorsSection.lead} />
        <SectorTiles ctx={ctx} />
      </Section>

      <Section className="border-y border-white/[0.06] bg-lowest/60">
        <SectionHead
          tag={c.steps.tag}
          icon="activity"
          title={c.steps.title}
          lead={c.steps.lead}
          aside={
            <Button href={`/${lang}/nasil-calisiyoruz`} variant="outline">
              {c.steps.cta}
            </Button>
          }
        />
        <Steps c={c} />
      </Section>

      <Section>
        <SectionHead
          tag={c.showcase.tag}
          icon="eye"
          title={c.showcase.title}
          lead={c.showcase.lead}
          aside={
            <Button href={`/${lang}/ornek-siteler`} variant="outline">
              {c.showcase.button} ({works.length})
            </Button>
          }
        />
        <PortfolioFor ctx={ctx} filters={false} slugs={homeSampleSlugs} />
      </Section>

      <Section className="border-y border-white/[0.06] bg-lowest/60">
        <Benefits c={c} />
      </Section>

      <Section>
        <Promises c={c} />
      </Section>

      <FaqSection c={c} className="border-y border-white/[0.06] bg-lowest/60" />

      <ContactSection ctx={ctx} id="demo" tag={c.contactBlock.tag} title={c.contactBlock.title} lead={c.contactBlock.lead} />
    </>
  );
}

/* ───────────────────────── Örnek siteler ───────────────────────── */

function CaseRow({ ctx, i }: { ctx: Ctx; i: number }) {
  const { c } = ctx;
  const cs = c.cases[i];
  const w = workBySlug(cs.slug);
  return (
    <article className="grid items-center gap-8 border-t border-white/[0.06] py-12 first:border-t-0 first:pt-0 lg:grid-cols-2 lg:gap-14">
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

      <Section className="border-y border-white/[0.06] bg-lowest/60">
        <SectionHead tag={t.storiesTag} icon="layers" title={t.storiesTitle} lead={t.storiesLead} />
        {c.cases.map((cs, i) => (
          <CaseRow key={cs.slug} ctx={ctx} i={i} />
        ))}
      </Section>

      <Section>
        <SectionHead tag={t.standardTag} icon="shield" title={t.standardTitle} />
        <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.standardItems.map((it, i) => (
            <div key={it.title} className="rounded-lg border border-white/[0.07] bg-low p-6">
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

      <Section className="border-y border-white/[0.06] bg-lowest/60">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHead tag={t.needsTag} icon="layers" title={t.needsTitle} lead={t.needsLead} />
            <CheckList items={t.needs} tone="mint" />
          </div>
          <div>
            <SectionHead tag={t.compareTag} icon="eye" title={t.compareTitle} />
            <div className="overflow-x-auto rounded-lg border border-white/[0.07]">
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
                    <tr key={r[0]} className="border-t border-white/[0.06]">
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
        <details className="group rounded-lg border border-white/[0.07] bg-low">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display text-[17px] font-semibold text-ink">
            {t.techTitle}
            <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/5 text-sky transition-transform group-open:rotate-45">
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
              className={`relative flex flex-col rounded-xl border p-7 ${it.highlight ? "border-sky/50 bg-card shadow-[0_0_40px_-12px_rgba(56,189,248,0.45)]" : "border-white/[0.07] bg-low"}`}
            >
              {it.highlight ? <Chip tone="sky" className="absolute right-5 top-5">{p.recommended}</Chip> : null}
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">{it.name}</h2>
              <p className="mt-2 text-[16px] leading-7 text-mute">{it.text}</p>
              <div className="mt-5 rounded-lg bg-white/[0.03] p-4">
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
      <FaqSection c={c} className="border-y border-white/[0.06] bg-lowest/60" />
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

      <FaqSection c={c} className="border-t border-white/[0.06]" />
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
    <div className={`flex flex-col rounded-lg border p-6 ${accent ? "border-sky/40 bg-card" : "border-white/[0.07] bg-low"}`}>
      <h2 className="flex items-center gap-2.5 font-display text-xl font-semibold text-ink">
        <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${accent ? "bg-sky text-on-sky" : "bg-white/5 text-sky"}`}>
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

      <Section id="ornekler" className="border-y border-white/[0.06] bg-lowest/60">
        <SectionHead tag={c.showcase.tag} icon="eye" title={t.demos} />
        <PortfolioFor ctx={ctx} filters={false} only={k} />
      </Section>

      {calcSectors.includes(k) ? (
        <Section className="border-b border-white/[0.06]">
          <SectionHead tag={c.calc.tag} icon="activity" title={c.calc.title} lead={c.calc.lead} />
          <Calculator t={c.calc} locale={lang} ctaHref="#demo-formu" />
        </Section>
      ) : null}

      <ContactSection ctx={ctx} id="demo-formu" sector={k} tag={c.contactBlock.tag} title={t.formTitle} lead={t.formLead} />
    </>
  );
}

export const site = makeSite(content, homePage, [
  ...sectorKeys.map((k) => ({
    slug: sectorSlugs[k],
    title: (c: Texts) => c.sectors[k].title,
    render: (ctx: Ctx) => <SectorPage ctx={ctx} k={k} />,
  })),
  { slug: "ornek-siteler", title: (c) => c.nav.items[0].label, render: worksPage },
  { slug: "nasil-calisiyoruz", title: (c) => c.nav.items[1].label, render: howPage },
  { slug: "paketler", title: (c) => c.packages.title, render: packagesPage },
  { slug: "iletisim", title: (c) => c.nav.items[3].label, render: contactPage },
]);
