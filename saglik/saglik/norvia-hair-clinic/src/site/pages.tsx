import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { HeroVideo } from "@/kit/components/HeroVideo";
import { LeadForm } from "@/kit/components/LeadForm";
import { MapBlock } from "@/kit/components/MapBlock";
import { siteConfig } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { BeforeAfter } from "./BeforeAfter";
import { content, type PackageKey, type TechniqueKey, type Texts } from "./content";
import { GraftCalculator } from "./GraftCalculator";

type Ctx = PageCtx<Texts>;

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-4 ${className}`}>{children}</div>;
}

function Heading({ title, lead, tag }: { title: string; lead?: string; tag?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      {tag ? <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-signal">{tag}</p> : null}
      <h2 className="font-display text-3xl font-bold uppercase tracking-wide md:text-5xl">{title}</h2>
      {lead ? <p className="mt-4 text-lg text-steel">{lead}</p> : null}
    </div>
  );
}

function PageTop({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="grid-bg border-b border-line">
      <Container className="py-14 md:py-20">
        <h1 className="font-display text-4xl font-bold uppercase tracking-wide md:text-6xl">{title}</h1>
        {lead ? <p className="mt-4 max-w-2xl text-lg text-steel">{lead}</p> : null}
      </Container>
    </div>
  );
}

function Button({ href, children, ghost = false }: { href: string; children: ReactNode; ghost?: boolean }) {
  return (
    <Link
      href={href}
      className={`inline-flex h-12 items-center rounded-md px-7 font-display text-sm font-bold uppercase tracking-widest transition ${
        ghost ? "border border-steel text-silver hover:border-signal hover:text-signal" : "bg-signal text-ink hover:bg-silver"
      }`}
    >
      {children}
    </Link>
  );
}

function TechniqueGrid({ t, lang }: { t: Texts["techniques"]; lang: string }) {
  const keys: TechniqueKey[] = ["fue", "dhi", "beard"];
  const visuals: Record<TechniqueKey, string> = {
    fue: "/img/norvia-fue-concept.webp",
    dhi: "/img/norvia-dhi-concept.webp",
    beard: "/img/norvia-beard-concept.webp",
  };
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {keys.map((k, index) => (
        <li key={k} className="group relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-panel to-[#0c1a2a] p-7 transition duration-300 hover:-translate-y-1 hover:border-signal/60 hover:shadow-xl hover:shadow-black/20">
          <div className="relative -mx-7 -mt-7 mb-6 overflow-hidden">
            <Image
              src={visuals[k]}
              alt={lang === "tr" ? `${t.names[k].name} için konsept görsel` : `${t.names[k].name} hair restoration concept visual`}
              width={900}
              height={900}
              sizes="(min-width: 768px) 30vw, 100vw"
              className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-ink/75 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-silver backdrop-blur">
              {t.steps} · {String(index + 1).padStart(2, "0")}
            </span>
            <span className="absolute bottom-3 right-3 rounded-full border border-signal/30 bg-ink/75 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-signal backdrop-blur">
              {lang === "tr" ? "Konsept görsel" : "Concept visual"}
            </span>
            <span aria-hidden="true" className="absolute right-4 top-3 font-display text-4xl font-bold text-white/70">0{index + 1}</span>
          </div>
          <div className="relative">
            <h3 className="mt-3 font-display text-3xl font-bold uppercase tracking-wide text-signal">{t.names[k].name}</h3>
            <p className="mt-3 min-h-20 leading-relaxed text-silver">{t.names[k].text}</p>
            <ol className="mt-6 space-y-3 border-t border-line pt-5 text-sm text-steel">
              {t.names[k].steps.map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="font-mono text-signal">0{i + 1}</span> {s}
                </li>
              ))}
            </ol>
          </div>
        </li>
      ))}
    </ul>
  );
}

function ProcessList({ c }: { c: Texts }) {
  return (
    <ol className="space-y-6 border-l border-line pl-8">
      {c.process.steps.map((s, i) => (
        <li key={s.title} className="relative">
          <span aria-hidden="true" className="absolute -left-[2.85rem] flex h-8 w-8 items-center justify-center rounded-md border border-signal bg-navy font-mono text-sm text-signal">
            {i + 1}
          </span>
          <h3 className="font-display text-xl font-bold uppercase tracking-wide">{s.title}</h3>
          <p className="mt-1 max-w-xl text-steel">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

function CompareTable({ t }: { t: Texts["compare"] }) {
  return (
    <div>
      <Heading title={t.title} lead={t.lead} />
      <div className="overflow-x-auto rounded-2xl border border-line bg-panel/60">
        <table className="w-full min-w-[560px] border-collapse text-left">
          <thead>
            <tr className="border-b border-line bg-ink/60">
              {t.head.map((h, i) => (
                <th key={i} scope="col" className={`px-6 py-4 font-display text-sm font-bold uppercase tracking-[0.2em] ${i === 0 ? "w-[28%]" : "text-signal"}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {t.rows.map((row) => (
              <tr key={row[0]} className="transition hover:bg-signal/5">
                <th scope="row" className="px-6 py-5 font-mono text-xs uppercase tracking-widest text-steel">{row[0]}</th>
                <td className="px-6 py-5 text-silver">{row[1]}</td>
                <td className="px-6 py-5 text-silver">{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-steel">{t.note}</p>
    </div>
  );
}

function RecoveryTimeline({ t }: { t: Texts["recovery"] }) {
  return (
    <div>
      <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-0">
        <span aria-hidden="true" className="absolute left-0 right-0 top-[15px] hidden h-px bg-gradient-to-r from-signal via-signal/40 to-line lg:block" />
        {t.items.map((item, i) => (
          <li key={item.when} className="relative rounded-xl border border-line bg-panel/60 p-5 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:pr-5">
            <span aria-hidden="true" className={`mb-5 hidden h-8 w-8 items-center justify-center rounded-md border font-mono text-xs lg:flex ${i === t.items.length - 1 ? "border-signal bg-signal text-ink" : "border-signal/60 bg-navy text-signal"}`}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal">{item.when}</p>
            <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-wide">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-steel">{item.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-steel">{t.note}</p>
    </div>
  );
}

function Aftercare({ t }: { t: Texts["aftercare"] }) {
  return (
    <div>
      <Heading title={t.title} lead={t.lead} />
      <div className="grid gap-5 md:grid-cols-2">
        {[
          { title: t.doTitle, list: t.do, ok: true },
          { title: t.dontTitle, list: t.dont, ok: false },
        ].map((col) => (
          <div key={col.title} className={`rounded-2xl border p-7 ${col.ok ? "border-signal/40 bg-signal/5" : "border-line bg-panel/60"}`}>
            <h3 className={`font-display text-xl font-bold uppercase tracking-[0.12em] ${col.ok ? "text-signal" : "text-silver"}`}>{col.title}</h3>
            <ul className="mt-5 space-y-3 text-silver">
              {col.list.map((item) => (
                <li key={item} className="flex gap-3 border-t border-line pt-3">
                  <span aria-hidden="true" className={col.ok ? "text-signal" : "text-steel"}>{col.ok ? "✓" : "✕"}</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function Checklist({ t }: { t: Texts["checklist"] }) {
  return (
    <div className="rounded-2xl border border-line bg-panel/60 p-7 md:p-9">
      <h2 className="font-display text-2xl font-bold uppercase tracking-wide">{t.title}</h2>
      <p className="mt-2 text-steel">{t.lead}</p>
      <ul className="mt-6 space-y-3">
        {t.items.map((item, i) => (
          <li key={item} className="flex gap-4 border-t border-line pt-3 text-silver">
            <span className="font-mono text-sm text-signal">{String(i + 1).padStart(2, "0")}</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function FaqList({ t, limit }: { t: Texts["faq"]; limit?: number }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {t.items.slice(0, limit).map((f, i) => (
        <details key={f.q} className="group py-5" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-bold uppercase tracking-wide transition hover:text-signal">
            {f.q}
            <span aria-hidden="true" className="text-2xl text-signal transition group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-steel">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

function FaqJsonLd({ t }: { t: Texts["faq"] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

function ContactForm({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  return (
    <div>
      <LeadForm
        locale={lang}
        sector={siteConfig.sector}
        kind="analiz talebi"
        title={c.contact.formTitle}
        submitLabel={c.contact.submit}
        labels={dict.form}
        classes={{
          title: "font-display text-2xl font-bold uppercase tracking-wide",
          label: "block text-sm text-steel",
          input: "mt-1 w-full rounded-md border border-line bg-panel px-4 py-3 text-base text-silver focus:border-signal focus:outline-none",
          button: "h-12 w-full rounded-md bg-signal px-6 font-display text-sm font-bold uppercase tracking-widest text-ink hover:bg-silver disabled:opacity-60",
          form: "space-y-5",
        }}
      />
      <p className="mt-4 text-sm text-steel">{c.contact.photoNote}</p>
    </div>
  );
}

function BeforeAfterBlock({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  const b = c.beforeAfter;
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {b.items.map((item) => (
        <BeforeAfter
          key={item.title}
          title={item.title}
          before={b.before}
          after={b.after}
          beforeSrc={item.beforeSrc}
          afterSrc={item.afterSrc}
          procedureDate={item.procedureDate}
          photoDate={item.photoDate}
          procedureLabel={b.procedureDate}
          photoLabel={b.photoDate}
          placeholder={b.placeholder}
          locale={lang}
        />
      ))}
    </div>
  );
}

function PackageCards({ c }: { c: Texts }) {
  const p = c.packages;
  if (!p) return null;
  const keys: PackageKey[] = ["standard", "premium", "vip"];
  return (
    <div>
      <ul className="grid items-stretch gap-5 md:grid-cols-3">
        {keys.map((k) => (
          <li key={k} className={`flex flex-col rounded-xl border p-7 ${k === "premium" ? "border-signal bg-panel md:-my-3 md:py-10" : "border-line bg-panel/60"}`}>
            {k === "premium" ? <span className="mb-3 w-fit rounded bg-signal px-2 py-0.5 font-mono text-xs uppercase text-ink">{p.popular}</span> : null}
            <h3 className="font-display text-3xl font-bold uppercase tracking-wide">{p.names[k]}</h3>
            <p className="mt-2 font-mono text-xs uppercase tracking-widest text-steel">{p.from}</p>
            <p className="font-display text-3xl text-signal">{p.prices[k]}</p>
            <ul className="mt-5 space-y-2 text-sm text-silver">
              {p.includes[k].map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="text-signal">
                    ▸
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm italic text-steel">{p.note}</p>
    </div>
  );
}

function home(ctx: Ctx) {
  const { lang, dict, c } = ctx;
  return (
    <>
      <HeroVideo
        // Gerçek klinik koridoru videosu gelince: desktopSrc="/video/acilis-16x9.mp4"
        //                                         mobileSrc="/video/acilis-9x16.mp4"
        heightClassName="min-h-[80svh]"
        fallbackClassName="grid-bg bg-navy"
        aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
        backdrop={
          <div
            className="norvia-hero-visual absolute inset-0 bg-cover bg-center"
          />
        }
      >
        <Container className="w-full pb-20">
          <p className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.28em] text-signal">
            <span aria-hidden="true" className="h-px w-10 bg-signal" />{c.hero.eyebrow}
          </p>
          <h1 className="max-w-3xl font-display text-5xl font-bold uppercase leading-[0.98] tracking-wide md:text-7xl">{c.hero.title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-silver">{c.hero.text}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href={`/${lang}/iletisim`}>{c.hero.cta}</Button>
            <Button href={`/${lang}/greft-hesaplayici`} ghost>
              {c.hero.secondary}
            </Button>
          </div>
        </Container>
      </HeroVideo>

      <div className="border-y border-line bg-ink">
        <Container>
          <dl className="grid divide-line sm:grid-cols-3 sm:divide-x">
            {c.facts.map((f) => (
              <div key={f.label} className="px-6 py-7">
                <dd className="font-display text-3xl font-bold uppercase text-signal">{f.value}</dd>
                <dt className="font-mono text-xs uppercase tracking-widest text-steel">{f.label}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </div>

      <div className="border-b border-line bg-[#0d1b2d] py-20 md:py-24">
        <Container className="grid items-center gap-10 md:grid-cols-[1.05fr_.95fr] md:gap-16">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl shadow-black/30">
            <Image
              src="/img/norvia-trichoscopy.webp"
              alt={lang === "tr" ? "Saç analizi için trikoskopi cihazının konsept görseli" : "Concept image of a trichoscopy device for hair analysis"}
              width={1000}
              height={1500}
              sizes="(min-width: 768px) 42vw, 100vw"
              className="aspect-[4/3] w-full object-cover md:aspect-[5/4]"
            />
            <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-ink/75 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-silver backdrop-blur">
              {lang === "tr" ? "Konsept ekipman görseli" : "Concept equipment visual"}
            </span>
          </div>
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.28em] text-signal">{lang === "tr" ? "Kişiye özel yaklaşım" : "A personal approach"}</p>
            <h2 className="font-display text-3xl font-bold uppercase leading-tight tracking-wide md:text-5xl">
              {lang === "tr" ? "Her plan, doğru sorularla başlar." : "Every plan starts with the right questions."}
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-steel">
              {lang === "tr"
                ? "Saç ve donör bölge değerlendirmesi, beklentilerin ve izlenecek adımlar tek bir görüşmede netleşir. İlk ekrandan itibaren güven veren, sade bir anlatım."
                : "Hair and donor area assessment, expectations and next steps come together in one clear consultation. A calm, confident experience from the first screen."}
            </p>
            <ul className="mt-8 grid gap-3 text-sm text-silver sm:grid-cols-2">
              {(lang === "tr"
                ? ["Kişisel değerlendirme", "Yazılı işlem planı", "Açık süreç adımları", "İşlem sonrası takip"]
                : ["Personal assessment", "Written procedure plan", "Clear process steps", "Aftercare follow-up"]
              ).map((item) => (
                <li key={item} className="flex items-center gap-3 border-t border-line py-3">
                  <span aria-hidden="true" className="flex h-6 w-6 items-center justify-center rounded-full bg-signal/10 text-signal">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <Link href={`/${lang}/surec`} className="group mt-7 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-signal hover:text-white">
              {lang === "tr" ? "Süreci keşfet" : "Explore the process"}
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </Container>
      </div>

      <Container className="py-24">
        <Heading title={c.techniques.title} lead={c.techniques.lead} tag="01" />
        <TechniqueGrid t={c.techniques} lang={lang} />
      </Container>

      <div className="grid-bg border-y border-line py-24">
        <Container>
          <Heading title={c.calculator.title} lead={c.calculator.lead} tag="02" />
          <GraftCalculator t={c.calculator} lang={lang} />
        </Container>
      </div>

      <Container className="py-24">
        <Heading title={c.beforeAfter.title} lead={c.beforeAfter.lead} tag="03" />
        <BeforeAfterBlock ctx={ctx} />
        <p className="mt-8 max-w-2xl text-sm text-steel">{c.legal.disclaimer}</p>
      </Container>

      <div className="grid-bg border-y border-line py-24">
        <Container>
          <Heading title={c.recovery.title} lead={c.recovery.lead} tag="04" />
          <RecoveryTimeline t={c.recovery} />
        </Container>
      </div>

      {c.packages ? (
        <div className="bg-ink py-24">
          <Container>
            <Heading title={c.packages.title} lead={c.packages.lead} tag="05" />
            <PackageCards c={c} />
          </Container>
        </div>
      ) : null}

      <Container className="grid gap-10 py-24 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <Heading title={c.faq.title} lead={c.faq.lead} tag={c.packages ? "06" : "05"} />
          <Button href={`/${lang}/sss`} ghost>
            {c.faq.more} →
          </Button>
        </div>
        <FaqList t={c.faq} limit={4} />
      </Container>

      <div className="border-t border-line bg-[#0d1b2d]">
        <Container className="grid gap-14 py-24 md:grid-cols-2">
          <ContactForm ctx={ctx} />
          <MapBlock site={siteConfig} labels={dict.map} />
        </Container>
      </div>
    </>
  );
}

export const site = makeSite(content, home, [
  {
    slug: "teknikler",
    title: (c) => c.nav.items[0].label,
    render: ({ lang, c }) => (
      <>
        <PageTop title={c.techniques.title} lead={c.techniques.lead} />
        <Container className="space-y-24 py-16">
          <TechniqueGrid t={c.techniques} lang={lang} />
          <CompareTable t={c.compare} />
        </Container>
      </>
    ),
  },
  {
    slug: "greft-hesaplayici",
    title: (c) => c.nav.items[1].label,
    render: ({ lang, c }) => (
      <>
        <PageTop title={c.calculator.title} lead={c.calculator.lead} />
        <Container className="py-16">
          <GraftCalculator t={c.calculator} lang={lang} />
        </Container>
      </>
    ),
  },
  {
    slug: "doktor",
    title: (c) => c.nav.items[2].label,
    render: ({ lang, c }) => (
      <>
        <PageTop title={c.doctor.title} lead={c.doctor.lead} />
        <Container className="grid gap-12 py-16 md:grid-cols-[1fr_1.6fr]">
          <div>
            <div className="relative overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl shadow-black/30">
              <Image
                src="/img/norvia-trichoscopy.webp"
                alt={lang === "tr" ? "Saç analizi cihazını gösteren konsept klinik görseli" : "Concept clinic image showing a hair analysis device"}
                width={1000}
                height={1500}
                sizes="(min-width: 768px) 35vw, 100vw"
                className="aspect-[4/5] w-full object-cover"
              />
              <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-ink/75 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-silver backdrop-blur">
                {lang === "tr" ? "Klinik ekipmanı · konsept" : "Clinic equipment · concept"}
              </span>
            </div>
            <p className="mt-3 text-sm italic text-steel">{c.doctor.note}</p>
          </div>
          <div>
            <h2 className="font-display text-4xl font-bold uppercase tracking-wide">{c.doctor.name}</h2>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-signal">{c.doctor.role}</p>
            <p className="mt-6 text-lg text-silver">{c.doctor.text}</p>
            <ul className="mt-8 space-y-3">
              {c.doctor.facts.map((f) => (
                <li key={f} className="flex gap-3 border-t border-line pt-3 text-steel">
                  <span aria-hidden="true" className="text-signal">
                    ▸
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </>
    ),
  },
  {
    slug: "once-sonra",
    title: (c) => c.nav.items[3].label,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.beforeAfter.title} lead={ctx.c.beforeAfter.lead} />
        <Container className="py-16">
          <BeforeAfterBlock ctx={ctx} />
          <p className="mt-8 max-w-2xl text-sm text-steel">{ctx.c.legal.disclaimer}</p>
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
        <Container className="py-16">
          <PackageCards c={c} />
        </Container>
      </>
    ),
  },
  {
    slug: "surec",
    title: (c) => c.process.title,
    render: ({ c }) => (
      <>
        <PageTop title={c.process.title} lead={c.process.lead} />
        <Container className="grid gap-12 py-16 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <ProcessList c={c} />
            <p className="mt-10 max-w-xl text-steel">{c.process.travel}</p>
          </div>
          <Checklist t={c.checklist} />
        </Container>
        <div className="grid-bg border-y border-line py-20">
          <Container>
            <Heading title={c.recovery.title} lead={c.recovery.lead} />
            <RecoveryTimeline t={c.recovery} />
          </Container>
        </div>
        <Container className="py-20">
          <Aftercare t={c.aftercare} />
        </Container>
      </>
    ),
  },
  {
    slug: "sss",
    title: (c) => c.faq.title,
    render: ({ c }) => (
      <>
        <PageTop title={c.faq.title} lead={c.faq.lead} />
        <Container className="max-w-3xl py-16">
          <FaqList t={c.faq} />
        </Container>
        <FaqJsonLd t={c.faq} />
      </>
    ),
  },
  {
    slug: "iletisim",
    title: (c) => c.contact.title,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.contact.title} lead={ctx.c.contact.lead} />
        <Container className="grid gap-14 py-16 md:grid-cols-2">
          <ContactForm ctx={ctx} />
          <div className="space-y-6">
            <MapBlock site={siteConfig} labels={ctx.dict.map} />
            <p className="text-sm text-steel">{ctx.c.legal.disclaimer}</p>
          </div>
        </Container>
      </>
    ),
  },
]);
