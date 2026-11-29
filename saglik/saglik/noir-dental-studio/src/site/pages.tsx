import Link from "next/link";
import type { ReactNode } from "react";
import { LeadForm } from "@/kit/components/LeadForm";
import { MapBlock } from "@/kit/components/MapBlock";
import { siteConfig } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { BeforeAfter } from "./BeforeAfter";
import { content, type PackageKey, type Texts, type TreatmentSlug } from "./content";
import { Photo, type PhotoKey } from "./Photo";

type Ctx = PageCtx<Texts>;

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-4 ${className}`}>{children}</div>;
}

// photo verilirse başlık, koyu örtülü temsilî bir fotoğrafın üstünde durur.
function PageTop({ title, lead, photo, position, lang = "tr" }: { title: string; lead?: string; photo?: PhotoKey; position?: string; lang?: string }) {
  const inner = (
    <Container className="relative py-20 text-center md:py-28">
      <h1 className="font-display text-5xl italic md:text-8xl">{title}</h1>
      <div aria-hidden="true" className="mx-auto mt-6 h-px w-24 bg-signal" />
      {lead ? <p className={`mx-auto mt-6 max-w-xl text-lg ${photo ? "text-silver/85" : "text-steel"}`}>{lead}</p> : null}
    </Container>
  );
  if (!photo) return inner;
  return (
    <section className="relative isolate mb-16 overflow-hidden border-b border-line md:mb-20">
      <Photo name={photo} alt="" priority sizes="100vw" position={position} />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-noir via-noir/75 to-noir/45" />
      <div className="py-6 md:py-10">{inner}</div>
      <span className="absolute bottom-4 right-4 border border-white/20 bg-noir/60 px-3 py-2 text-[9px] uppercase tracking-[0.18em] text-silver/90 backdrop-blur">{lang === "tr" ? "Konsept görsel" : "Concept image"}</span>
    </section>
  );
}

function Button({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-12 items-center justify-center bg-signal px-7 text-xs font-medium uppercase tracking-[0.2em] text-noir transition hover:bg-silver"
    >
      {children}
    </Link>
  );
}

function ContactForm({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  return (
    <LeadForm
      locale={lang}
      sector={siteConfig.sector}
      kind="randevu"
      title={c.contact.formTitle}
      submitLabel={c.contact.submit}
      labels={dict.form}
      classes={{
        title: "font-display text-4xl italic",
        label: "block text-xs uppercase tracking-[0.25em] text-steel",
        input: "mt-1 w-full border-0 border-b border-line bg-transparent px-0 py-3 text-base normal-case tracking-normal text-silver focus:border-signal focus:outline-none",
        button: "h-12 w-full bg-signal text-xs font-medium uppercase tracking-[0.2em] text-noir transition hover:bg-silver disabled:opacity-60",
        form: "space-y-6",
      }}
    />
  );
}

function BeforeAfterBlock({ ctx, className = "", showDisclaimer = true, priority = false }: { ctx: Ctx; className?: string; showDisclaimer?: boolean; priority?: boolean }) {
  const { lang, c } = ctx;
  const b = c.beforeAfter;
  return (
    <div className={`mx-auto w-full max-w-5xl ${className}`}>
      {b.items.map((item) => (
        <BeforeAfter
          key={item.title}
          title={item.title}
          before={b.before}
          after={b.after}
          procedureDate={item.procedureDate}
          photoDate={item.photoDate}
          procedureLabel={b.procedureDate}
          photoLabel={b.photoDate}
          placeholder={b.placeholder}
          beforeImage="smileBefore"
          afterImage="smileAfter"
          priority={priority}
          locale={lang}
        />
      ))}
      {showDisclaimer ? <p className="mt-6 text-sm text-steel">{c.legal.disclaimer}</p> : null}
    </div>
  );
}

function PackageCards({ c }: { c: Texts }) {
  const p = c.packages;
  if (!p) return null;
  const keys: PackageKey[] = ["essential", "signature"];
  return (
    <div>
      <ul className="mx-auto grid max-w-3xl gap-6 md:grid-cols-2">
        {keys.map((k) => (
          <li key={k} className="border border-line bg-marble p-8">
            <h3 className="font-display text-4xl italic">{p.names[k]}</h3>
            <p className="mt-3 text-xs uppercase tracking-[0.25em] text-steel">{p.from}</p>
            <p className="font-display text-3xl text-signal">{p.prices[k]}</p>
            <ul className="mt-5 space-y-2 text-steel">
              {p.includes[k].map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-6 max-w-3xl text-sm italic text-steel">{p.note}</p>
    </div>
  );
}

// Stüdyo sayfası: karşılama salonu, muayene odası, dinlenme alanı (sırayla, temsilî).
const studioPhotos: { name: PhotoKey; position: string }[] = [
  { name: "reception", position: "35% 55%" },
  { name: "operatory", position: "55% 50%" },
  { name: "hero", position: "70% 55%" },
];

function Chapters({ c, lang }: { c: Texts; lang: string }) {
  return (
    <section className="border-y border-line bg-marble py-20 md:py-28">
      <Container>
        <div className="mb-10 max-w-2xl md:mb-14">
          <p className="text-xs uppercase tracking-[0.28em] text-signal">{lang === "tr" ? "Yaklaşımımız" : "Our approach"}</p>
          <h2 className="mt-4 font-display text-4xl italic leading-tight md:text-6xl">{lang === "tr" ? "Her adımda özen, her kararda açıklık." : "Care in every detail. Clarity in every decision."}</h2>
        </div>
        <ol className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {c.chapters.map((ch) => (
            <li key={ch.n} className="min-h-64 bg-noir p-7 md:p-8">
              <span className="font-display text-3xl italic text-signal">{ch.n}</span>
              <h3 className="mt-10 font-display text-3xl italic">{ch.title}</h3>
              <p className="mt-3 text-sm leading-7 text-steel">{ch.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function home(ctx: Ctx) {
  const { lang, dict, c } = ctx;
  return (
    <>
      <section className="grid min-h-[calc(100svh-5rem)] bg-noir lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative order-2 flex items-center px-6 py-16 sm:px-10 lg:order-1 lg:px-16 xl:px-24">
          <div className="max-w-xl">
            <p className="mb-7 flex items-center gap-3 text-[10px] uppercase tracking-[0.26em] text-signal"><span className="h-px w-8 bg-signal" />{c.hero.eyebrow}</p>
            <h1 className="font-display text-6xl italic leading-[0.98] sm:text-7xl xl:text-8xl">{c.hero.title}</h1>
            <p className="mt-7 max-w-md text-base leading-7 text-steel md:text-lg">{c.hero.text}</p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Button href={`/${lang}/iletisim`}>{c.hero.cta}</Button>
              <Link href={`/${lang}/studyo`} className="text-xs uppercase tracking-[0.18em] text-silver transition hover:text-signal">{lang === "tr" ? "Stüdyoyu keşfet" : "Discover the studio"} <span aria-hidden="true">↗</span></Link>
            </div>
            <p className="mt-14 border-t border-line pt-5 text-xs tracking-wide text-steel">{lang === "tr" ? "Nişantaşı · İstanbul" : "Nişantaşı · Istanbul"}<span className="px-3 text-signal">/</span>{lang === "tr" ? "Randevulu hizmet" : "By appointment"}</p>
          </div>
        </div>
        <div className="relative order-1 min-h-[48svh] overflow-hidden lg:order-2 lg:min-h-full">
          <Photo name="hero" alt={lang === "tr" ? "Noir Dental Studio için oluşturulmuş konsept muayene odası görseli" : "Concept treatment room image created for Noir Dental Studio"} priority sizes="(min-width: 1024px) 55vw, 100vw" position="68% 50%" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-noir/50 via-transparent to-noir/10 lg:bg-gradient-to-r lg:from-noir/30 lg:via-transparent lg:to-transparent" />
          <span className="absolute bottom-5 right-5 border border-white/25 bg-noir/65 px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-silver backdrop-blur">{lang === "tr" ? "Konsept görsel" : "Concept image"}</span>
        </div>
      </section>

      <Chapters c={c} lang={lang} />

      <section className="bg-silver py-20 text-noir md:py-28">
        <Container>
          <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#c8a45e]/50 pb-7 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.28em] text-[#7b3144]">{lang === "tr" ? "Tedavi alanları" : "Care areas"}</p>
              <h2 className="mt-4 font-display text-4xl italic leading-tight md:text-6xl">{c.treatments.title}</h2>
              <p className="mt-4 max-w-xl leading-7 text-[#5b5350]">{c.treatments.lead}</p>
            </div>
            <Link href={`/${lang}/tedaviler`} className="text-xs uppercase tracking-[0.18em] text-[#7b3144] transition hover:text-noir">{lang === "tr" ? "Tüm alanları gör" : "Explore all care areas"} <span aria-hidden="true">↗</span></Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.treatments.items.map((item, i) => (
              <li key={item.slug}>
                <Link href={`/${lang}/${item.slug}`} className="group block min-h-56 border border-[#c8a45e]/45 bg-[#f8f4ec] p-6 transition hover:-translate-y-1 hover:border-[#7b3144]/60 md:p-7">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#7b3144]/40 font-display text-lg italic text-[#7b3144]">0{i + 1}</span>
                  <div className="mt-8 flex items-center justify-between gap-2">
                    <h3 className="font-display text-2xl italic">{item.title}</h3>
                    <span aria-hidden="true" className="text-lg text-[#7b3144] transition group-hover:translate-x-1">↗</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[#5b5350]">{item.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="overflow-hidden bg-[#21191d] py-16 md:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden border border-white/15">
            <Photo name="smile" alt={lang === "tr" ? "Hasta sonucu olmayan, diş formundan esinlenen 3D konsept görsel" : "3D concept image inspired by dental forms; not a patient result"} sizes="(min-width: 1024px) 55vw, 100vw" position="50% 50%" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-noir/60 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 border border-white/25 bg-noir/65 px-3 py-2 text-[9px] uppercase tracking-[0.2em] text-silver backdrop-blur">{lang === "tr" ? "3D konsept · hasta sonucu değildir" : "3D concept · not a patient result"}</span>
          </div>
          <div className="py-2">
            <p className="text-xs uppercase tracking-[0.28em] text-signal">{lang === "tr" ? "Gülüş tasarımı" : "Smile design"}</p>
            <h2 className="mt-4 max-w-xl font-display text-4xl italic leading-tight md:text-6xl">{lang === "tr" ? "Her ayrıntıda size özel bir yaklaşım." : "A considered approach to every detail."}</h2>
            <p className="mt-5 max-w-xl leading-7 text-steel">{c.treatments.details["gulus-tasarimi"].introduction}</p>
            <Link href={`/${lang}/gulus-tasarimi`} className="mt-8 inline-flex items-center gap-3 border-b border-signal pb-2 text-xs uppercase tracking-[0.18em] text-silver transition hover:text-signal">
              {lang === "tr" ? "Yaklaşımı incele" : "Explore the approach"}<span aria-hidden="true">↗</span>
            </Link>
          </div>
        </Container>
      </section>

      <section className="bg-noir py-16 md:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-14">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-signal">{lang === "tr" ? "Vaka sunum konsepti" : "Case presentation concept"}</p>
            <h2 className="mt-4 font-display text-4xl italic leading-tight md:text-6xl">{c.beforeAfter.title}</h2>
            <p className="mt-5 max-w-md leading-7 text-steel">{c.beforeAfter.lead}</p>
            <Link href={`/${lang}/once-sonra`} className="mt-8 inline-flex items-center gap-3 border-b border-signal pb-2 text-xs uppercase tracking-[0.18em] text-silver transition hover:text-signal">
              {lang === "tr" ? "Galeri konseptini incele" : "Explore the gallery concept"}<span aria-hidden="true">↗</span>
            </Link>
          </div>
          <BeforeAfterBlock ctx={ctx} className="max-w-none" showDisclaimer={false} />
        </Container>
      </section>

      <section className="bg-noir py-16 md:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-signal">{lang === "tr" ? "Mekânı keşfedin" : "Explore the space"}</p>
            <h2 className="mt-4 font-display text-5xl italic leading-tight">{lang === "tr" ? "Klinik deneyimine içeriden bakın." : "A closer look at the studio."}</h2>
            <p className="mt-5 max-w-md leading-7 text-steel">{c.studio.lead}</p>
            <div className="mt-8"><Button href={`/${lang}/studyo`}>{lang === "tr" ? "Stüdyoyu keşfet" : "Discover the studio"}</Button></div>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden border border-white/15">
            <Photo name="operatory" alt={lang === "tr" ? "Konsept muayene odası görseli" : "Concept treatment room image"} sizes="(min-width: 1024px) 60vw, 100vw" position="55% 50%" />
            <span className="absolute bottom-4 right-4 border border-white/25 bg-noir/65 px-3 py-2 text-[9px] uppercase tracking-[0.2em] text-silver backdrop-blur">{lang === "tr" ? "Konsept görsel" : "Concept image"}</span>
          </div>
        </Container>
      </section>

      <section className="bg-noir py-20 md:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-signal">{lang === "tr" ? "İlk görüşme" : "Your first visit"}</p>
            <h2 className="mt-4 font-display text-5xl italic">{lang === "tr" ? "Tanışalım." : "Let’s begin."}</h2>
            <p className="mt-5 max-w-sm leading-7 text-steel">{c.contact.lead}</p>
            <div className="mt-8"><MapBlock site={siteConfig} labels={dict.map} /></div>
          </div>
          <div className="border border-line bg-marble p-6 sm:p-10"><ContactForm ctx={ctx} /></div>
        </Container>
      </section>
    </>
  );
}

function TreatmentDetailPage({ ctx, slug }: { ctx: Ctx; slug: TreatmentSlug }) {
  const { lang, c } = ctx;
  const treatment = c.treatments.items.find((item) => item.slug === slug)!;
  const detail = c.treatments.details[slug];
  const related = c.treatments.items.filter((item) => item.slug !== slug);

  return (
    <>
      <PageTop title={treatment.title} lead={treatment.text} photo={treatmentVisuals[slug]} position="58% 50%" lang={lang} />
      <Container className="pb-24">
        <nav aria-label={lang === "tr" ? "Sayfa yolu" : "Breadcrumb"} className="mb-10 text-xs uppercase tracking-[0.16em] text-steel">
          <Link href={`/${lang}/tedaviler`} className="transition hover:text-signal">{c.treatments.title}</Link>
          <span aria-hidden="true" className="mx-3 text-signal">/</span>
          <span className="text-silver">{treatment.title}</span>
        </nav>

        <div className="grid gap-10 border-b border-line pb-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-signal">{lang === "tr" ? "Kişiye özel değerlendirme" : "Individual assessment"}</p>
            <p className="mt-5 max-w-3xl font-display text-3xl italic leading-relaxed md:text-4xl">{detail.introduction}</p>
          </div>
          <aside className="border border-line bg-marble p-7 md:p-9">
            <span className="text-[10px] uppercase tracking-[0.22em] text-signal">{lang === "tr" ? "İlk adım" : "First step"}</span>
            <h2 className="mt-4 font-display text-3xl italic">{lang === "tr" ? "Önce sizi dinleyelim." : "Let’s start by listening."}</h2>
            <p className="mt-3 text-sm leading-7 text-steel">{c.chapters[0].text}</p>
            <div className="mt-7"><Button href={`/${lang}/iletisim`}>{c.nav.cta}</Button></div>
          </aside>
        </div>

        <section className="py-14 md:py-20">
          <div className="mb-9 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.25em] text-signal">{lang === "tr" ? "Süreç" : "The process"}</p>
            <h2 className="mt-3 font-display text-4xl italic md:text-5xl">{lang === "tr" ? "Açık iletişimle ilerleyen bir plan." : "A clear plan, shaped together."}</h2>
          </div>
          <ol className="grid gap-4 md:grid-cols-3">
            {detail.sections.map((section, index) => (
              <li key={section.title} className="min-h-56 border border-line p-7 md:p-8">
                <span className="font-display text-3xl italic text-signal">0{index + 1}</span>
                <h3 className="mt-8 font-display text-2xl italic">{section.title}</h3>
                <p className="mt-3 text-sm leading-7 text-steel">{section.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-4xl text-sm leading-7 text-steel">{c.legal.disclaimer}</p>
        </section>

        <section className="border-t border-line pt-12">
          <div className="mb-7 flex items-end justify-between gap-6">
            <h2 className="font-display text-3xl italic">{lang === "tr" ? "Diğer tedavi alanları" : "Explore other care areas"}</h2>
            <Link href={`/${lang}/tedaviler`} className="hidden text-xs uppercase tracking-[0.16em] text-signal hover:text-silver sm:inline">{lang === "tr" ? "Tümünü gör" : "View all"} ↗</Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-3">
            {related.slice(0, 3).map((item) => (
              <li key={item.slug}>
                <Link href={`/${lang}/${item.slug}`} className="flex min-h-20 items-center justify-between gap-4 border border-line bg-marble px-5 py-4 transition hover:border-signal/60">
                  <span className="font-display text-xl italic">{item.title}</span>
                  <span aria-hidden="true" className="text-signal">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </>
  );
}

const treatmentVisuals: Record<TreatmentSlug, PhotoKey> = {
  "gulus-tasarimi": "smile",
  implant: "implant",
  "estetik-dolgu": "filling",
  beyazlatma: "whitening",
};

const treatmentSlugs: TreatmentSlug[] = ["gulus-tasarimi", "implant", "estetik-dolgu", "beyazlatma"];
const treatmentPages = treatmentSlugs.map((slug) => ({
  slug,
  title: (c: Texts) => c.treatments.items.find((item) => item.slug === slug)?.title ?? "",
  render: (ctx: Ctx) => <TreatmentDetailPage ctx={ctx} slug={slug} />,
}));

export const site = makeSite(content, home, [...treatmentPages,
  {
    slug: "tedaviler",
    title: (c) => c.treatments.title,
    render: ({ lang, c }) => (
      <>
        <PageTop title={c.treatments.title} lead={c.treatments.lead} photo="operatory" position="60% 55%" lang={lang} />
        <Container className="pb-24">
          <ul className="grid gap-4 md:grid-cols-2">
            {c.treatments.items.map((t, i) => (
              <li key={t.slug}>
                <Link href={`/${lang}/${t.slug}`} className="group block min-h-64 border border-line bg-marble p-8 transition-colors hover:border-signal/60 md:p-10">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl italic text-signal">0{i + 1}</span>
                    <span aria-hidden="true" className="text-xl text-steel transition group-hover:text-signal">↗</span>
                  </div>
                  <h2 className="mt-10 font-display text-3xl italic md:text-4xl">{t.title}</h2>
                  <p className="mt-3 max-w-md leading-7 text-steel">{t.text}</p>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-steel">{c.legal.disclaimer}</p>
        </Container>
      </>
    ),
  },
  {
    slug: "hakkimizda",
    title: (c) => c.about.title,
    render: ({ lang, c }) => (
      <>
        <PageTop title={c.about.title} lead={c.about.lead} photo="reception" position="55% 55%" lang={lang} />
        <Container className="pb-24">
          <div className="mb-10 flex items-end justify-between gap-6 border-b border-line pb-5">
            <p className="max-w-xl text-xs uppercase leading-6 tracking-[0.2em] text-signal">{lang === "tr" ? "Diş hekimliğinde yaklaşım" : "An approach to dental care"}</p>
            <span aria-hidden="true" className="hidden font-display text-5xl italic text-signal/70 sm:block">N.</span>
          </div>
          <ol className="grid gap-4 md:grid-cols-3">
            {c.about.points.map((point, i) => (
              <li key={point.title} className="border border-line bg-marble p-7 md:p-8">
                <span className="font-display text-3xl italic text-signal">0{i + 1}</span>
                <h2 className="mt-9 font-display text-3xl italic">{point.title}</h2>
                <p className="mt-3 leading-7 text-steel">{point.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-col items-start justify-between gap-6 border-l border-signal pl-6 sm:flex-row sm:items-center">
            <p className="max-w-2xl text-sm leading-7 text-steel">{c.about.note}</p>
            <Button href={`/${lang}/iletisim`}>{c.nav.cta}</Button>
          </div>
        </Container>
      </>
    ),
  },
  {
    slug: "sss",
    title: (c) => c.faq.title,
    render: ({ lang, c }) => (
      <>
        <PageTop title={c.faq.title} lead={c.faq.lead} />
        <Container className="pb-24">
          <div className="mx-auto max-w-4xl divide-y divide-line border-y border-line">
            {c.faq.items.map((item, i) => (
              <details key={item.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                  <span className="flex gap-5">
                    <span className="pt-1 text-xs tracking-[0.15em] text-signal">0{i + 1}</span>
                    <span className="font-display text-2xl italic leading-snug sm:text-3xl">{item.question}</span>
                  </span>
                  <span aria-hidden="true" className="mt-1 text-2xl text-signal transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="ml-10 mt-4 max-w-2xl pl-5 text-sm leading-7 text-steel sm:ml-12">{item.answer}</p>
              </details>
            ))}
          </div>
          <div className="mx-auto mt-12 flex max-w-4xl flex-col items-start justify-between gap-5 bg-marble p-7 sm:flex-row sm:items-center md:p-9">
            <p className="font-display text-2xl italic sm:text-3xl">{c.faq.cta}</p>
            <Button href={`/${lang}/iletisim`}>{c.nav.cta}</Button>
          </div>
        </Container>
      </>
    ),
  },
  {
    slug: "studyo",
    title: (c) => c.studio.title,
    render: ({ c }) => (
      <>
        <PageTop title={c.studio.title} lead={c.studio.lead} />
        <Container className="space-y-px bg-line pb-0">
          {c.studio.rooms.map((r, i) => (
            <section key={r.title} className="grid items-center gap-8 bg-noir py-14 md:grid-cols-2">
              <div className={`relative aspect-[4/3] overflow-hidden border border-line bg-marble ${i % 2 ? "md:order-2" : ""}`}>
                <Photo
                  name={studioPhotos[i % studioPhotos.length].name}
                  alt={r.title}
                  sizes="(min-width: 1152px) 35rem, (min-width: 768px) 50vw, 100vw"
                  position={studioPhotos[i % studioPhotos.length].position}
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-noir/75 via-transparent to-transparent" />
                <span aria-hidden="true" className="absolute bottom-3 left-5 font-display text-5xl italic text-signal">
                  {i + 1}
                </span>
              </div>
              <div>
                <h2 className="font-display text-4xl italic">{r.title}</h2>
                <p className="mt-3 text-lg text-steel">{r.text}</p>
              </div>
            </section>
          ))}
        </Container>
        <Container className="pb-20 pt-6">
          <p className="text-sm italic text-steel">{c.studio.note}</p>
        </Container>
      </>
    ),
  },
  {
    slug: "once-sonra",
    title: (c) => c.beforeAfter.title,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.beforeAfter.title} lead={ctx.c.beforeAfter.lead} />
        <Container className="pb-24">
        <BeforeAfterBlock ctx={ctx} priority />
        </Container>
      </>
    ),
  },
  {
    slug: "paketler",
    only: ["en"],
    title: (c) => c.packages?.title ?? "",
    render: ({ c }) => (
      <>
        <PageTop title={c.packages?.title ?? ""} lead={c.packages?.lead} />
        <Container className="pb-24">
          <PackageCards c={c} />
        </Container>
      </>
    ),
  },
  {
    slug: "iletisim",
    title: (c) => c.contact.title,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.contact.title} lead={ctx.c.contact.lead} photo="reception" position="65% 50%" lang={ctx.lang} />
        <Container className="grid gap-14 pb-24 md:grid-cols-2">
          <ContactForm ctx={ctx} />
          <MapBlock site={siteConfig} labels={ctx.dict.map} />
        </Container>
      </>
    ),
  },
]);
