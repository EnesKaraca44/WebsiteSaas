import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { HeroVideo } from "@/kit/components/HeroVideo";
import { LeadForm } from "@/kit/components/LeadForm";
import { MapBlock } from "@/kit/components/MapBlock";
import { siteConfig } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { BeforeAfter } from "./BeforeAfter";
import { content, type PackageKey, type Texts } from "./content";

type Ctx = PageCtx<Texts>;

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-4 ${className}`}>{children}</div>;
}

function PageTop({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <Container className="pb-6 pt-16 md:pt-24">
      <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-signal">
        <span aria-hidden="true" className="h-px w-8 bg-signal" />{eyebrow}
      </p>
      <h1 className="font-display text-5xl font-black tracking-tight md:text-7xl">{title}</h1>
      {lead ? <p className="mt-5 max-w-2xl text-xl text-steel">{lead}</p> : null}
    </Container>
  );
}

function PhotoGuide({ c }: { c: Texts }) {
  const t = c.photos;
  const wa = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(c.photoMessage)}`;
  const photos = {
    front: "/img/aksa-photo-front.webp",
    top: "/img/aksa-photo-top.webp",
    side: "/img/aksa-photo-side.webp",
  };
  return (
    <div>
      <ul className="grid gap-6 md:grid-cols-3">
        {t.angles.map((a, i) => (
          <li key={a.title} className="group overflow-hidden rounded-3xl border border-line bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src={photos[a.view]} alt={a.title} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
              <span className="absolute left-4 top-4 rounded-full bg-ink/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-white">0{i + 1}</span>
            </div>
            <div className="p-5">
              <h3 className="font-display text-2xl font-bold">{a.title}</h3>
              <p className="mt-1 text-steel">{a.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <ul className="mt-6 flex flex-wrap gap-3 text-sm">
        {t.tips.map((tip) => (
          <li key={tip} className="rounded-full bg-soft px-4 py-2 font-medium text-signal">
            {tip}
          </li>
        ))}
      </ul>
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex h-12 items-center rounded-full bg-signal px-8 font-bold text-white hover:bg-ink"
      >
        {t.cta}
      </a>
    </div>
  );
}

function Steps({ t }: { t: Texts["steps"] }) {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {t.items.map((s, i) => (
        <li key={s.title} className="grid grid-cols-[4.5rem_1fr] gap-4 py-8 md:grid-cols-[9rem_1fr_1.4fr] md:items-baseline">
          <span className="font-display text-5xl font-black text-signal md:text-7xl">0{i + 1}</span>
          <h3 className="font-display text-2xl font-bold md:text-3xl">{s.title}</h3>
          <p className="col-start-2 text-lg text-steel md:col-start-3">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

function Highlights({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  return (
    <section className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
      <div>
        <p className="mb-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-signal"><span aria-hidden="true" className="h-px w-8 bg-signal" />{c.highlights.eyebrow}</p>
        <h2 className="font-display text-4xl font-black tracking-tight md:text-5xl">{c.highlights.title}</h2>
        <p className="mt-4 max-w-lg text-lg leading-relaxed text-steel">{c.highlights.lead}</p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-3">
        {c.highlights.items.map((item) => (
          <li key={item.slug}>
            <Link href={`/${lang}/${item.slug}`} className="group flex h-full min-h-52 flex-col rounded-3xl border border-line bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-signal hover:shadow-xl">
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-signal">{item.number}</span>
              <h3 className="mt-7 font-display text-2xl font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-steel">{item.text}</p>
              <span aria-hidden="true" className="mt-auto pt-5 font-bold text-signal transition group-hover:translate-x-1">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Methods({ t }: { t: Texts["methods"] }) {
  return (
    <div>
      <ul className="grid gap-6 md:grid-cols-2">
        {t.items.map((item) => (
          <li key={item.name} className="overflow-hidden rounded-3xl bg-ink text-white">
            <div className="border-b border-white/15 px-7 py-5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-soft">{item.name}</div>
            <div className="p-7 md:p-9">
              <h2 className="font-display text-3xl font-black">{item.title}</h2>
              <p className="mt-4 leading-relaxed text-white/75">{item.text}</p>
              <ul className="mt-7 space-y-3">
                {item.points.map((point) => <li key={point} className="flex gap-3 text-sm"><span className="text-soft">✳</span>{point}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 rounded-2xl border border-line bg-mist p-5 text-sm leading-relaxed text-steel">{t.notice}</p>
    </div>
  );
}

function FactsStrip({ c }: { c: Texts }) {
  return (
    <div className="relative z-10 -mt-10">
      <Container>
        <dl className="grid grid-cols-2 overflow-hidden rounded-3xl border border-line bg-white shadow-xl shadow-ink/5 lg:grid-cols-4">
          {c.facts.map((f, i) => (
            <div key={f.label} className={`flex flex-col-reverse gap-1 p-6 md:p-7 ${i % 2 === 1 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
              <dt className="text-sm text-steel">{f.label}</dt>
              <dd className="font-display text-2xl font-black tracking-tight text-ink md:text-3xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </div>
  );
}

function CompareTable({ t }: { t: Texts["compare"] }) {
  return (
    <div>
      <h2 className="font-display text-3xl font-black tracking-tight md:text-4xl">{t.title}</h2>
      <p className="mt-3 max-w-2xl text-lg text-steel">{t.lead}</p>
      <div className="mt-8 overflow-x-auto rounded-3xl border border-line bg-white shadow-sm">
        <table className="w-full min-w-[560px] border-collapse text-left">
          <thead>
            <tr className="bg-mist">
              {t.head.map((h, i) => (
                <th key={i} scope="col" className={`px-6 py-4 font-display text-sm font-black uppercase tracking-[0.14em] ${i === 0 ? "w-[28%] text-steel" : "text-signal"}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {t.rows.map((row) => (
              <tr key={row[0]} className="transition hover:bg-mist/50">
                <th scope="row" className="px-6 py-5 text-sm font-bold text-ink">{row[0]}</th>
                <td className="px-6 py-5 text-steel">{row[1]}</td>
                <td className="px-6 py-5 text-steel">{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-steel">{t.note}</p>
    </div>
  );
}

function RecoveryTimeline({ t, heading = true }: { t: Texts["recovery"]; heading?: boolean }) {
  return (
    <div>
      {heading ? (
        <>
          <p className="mb-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-signal"><span aria-hidden="true" className="h-px w-8 bg-signal" />{t.eyebrow}</p>
          <h2 className="font-display text-4xl font-black tracking-tight md:text-5xl">{t.title}</h2>
          <p className="mt-4 max-w-2xl text-xl text-steel">{t.lead}</p>
        </>
      ) : null}
      <ol className="relative mt-12 grid gap-8 md:grid-cols-3 lg:grid-cols-6 lg:gap-4">
        <span aria-hidden="true" className="absolute left-0 right-0 top-[7px] hidden h-0.5 bg-gradient-to-r from-signal via-signal/40 to-soft lg:block" />
        {t.items.map((item, i) => (
          <li key={item.when} className="relative border-l-2 border-soft pl-6 md:border-l-0 md:pl-0">
            <span aria-hidden="true" className={`absolute -left-[9px] top-0 h-4 w-4 rounded-full border-[3px] border-white ring-2 md:static md:mb-5 md:block ${i === t.items.length - 1 ? "bg-signal ring-signal" : "bg-soft ring-signal/50"}`} />
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-signal">{item.when}</p>
            <h3 className="mt-2 font-display text-xl font-bold">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-steel">{item.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-10 rounded-2xl border border-line bg-white p-5 text-sm leading-relaxed text-steel">{t.note}</p>
    </div>
  );
}

function Aftercare({ t }: { t: Texts["aftercare"] }) {
  return (
    <div>
      <h2 className="font-display text-4xl font-black tracking-tight">{t.title}</h2>
      <p className="mb-8 mt-3 max-w-2xl text-lg text-steel">{t.lead}</p>
      <div className="grid gap-6 md:grid-cols-2">
        {[
          { title: t.doTitle, list: t.do, ok: true },
          { title: t.dontTitle, list: t.dont, ok: false },
        ].map((col) => (
          <div key={col.title} className={`rounded-3xl p-7 md:p-8 ${col.ok ? "bg-soft/60" : "border border-line bg-white"}`}>
            <h3 className="font-display text-2xl font-bold">{col.title}</h3>
            <ul className="mt-5 space-y-3">
              {col.list.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-ink/85">
                  <span aria-hidden="true" className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-black ${col.ok ? "bg-signal text-white" : "bg-mist text-steel"}`}>{col.ok ? "✓" : "✕"}</span>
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

function FaqJsonLd({ t }: { t: Texts["faq"] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.items.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

function ClinicPrinciples({ t }: { t: Texts["clinic"] }) {
  return (
    <div>
      <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
        {t.items.map((item, i) => (
          <li key={item.title} className="bg-white p-7 md:p-9">
            <span className="font-mono text-xs font-bold tracking-[0.2em] text-signal">0{i + 1}</span>
            <h2 className="mt-5 font-display text-2xl font-bold">{item.title}</h2>
            <p className="mt-3 leading-relaxed text-steel">{item.text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm leading-relaxed text-steel">{t.note}</p>
    </div>
  );
}

function FaqList({ t, limit }: { t: Texts["faq"]; limit?: number }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {t.items.slice(0, limit).map((item, i) => (
        <details key={item.question} className="group py-6" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl font-bold marker:hidden md:text-2xl">
            {item.question}<span aria-hidden="true" className="text-2xl text-signal transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-4 max-w-3xl leading-relaxed text-steel">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

function AssessForm({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  return (
    <LeadForm
      locale={lang}
      sector={siteConfig.sector}
      kind="değerlendirme"
      title={c.assess.title}
      submitLabel={c.assess.submit}
      labels={dict.form}
      classes={{
        title: "font-display text-3xl font-black",
        label: "block text-sm font-medium",
        input: "mt-1 w-full rounded-xl border border-line bg-white px-4 py-3 text-base focus:border-signal focus:outline-none",
        button: "h-12 w-full rounded-full bg-signal px-6 font-bold text-white hover:bg-ink disabled:opacity-60",
        form: "space-y-4",
      }}
    />
  );
}

function BeforeAfterBlock({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  const b = c.beforeAfter;
  return (
    <div className="grid gap-7 md:grid-cols-2">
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
      <p className="mt-6 text-sm text-steel">{c.legal.disclaimer}</p>
    </div>
  );
}

function PackageCards({ c }: { c: Texts }) {
  const p = c.packages;
  if (!p) return null;
  const keys: PackageKey[] = ["start", "plus"];
  return (
    <div>
      <ul className="grid max-w-3xl gap-6 md:grid-cols-2">
        {keys.map((k) => (
          <li key={k} className={`rounded-3xl p-8 ${k === "plus" ? "bg-ink text-white" : "bg-mist"}`}>
            <h3 className="font-display text-3xl font-black">{p.names[k]}</h3>
            <p className="mt-3 text-xs font-bold uppercase tracking-widest opacity-70">{p.from}</p>
            <p className={`font-display text-3xl font-bold ${k === "plus" ? "text-soft" : "text-signal"}`}>{p.prices[k]}</p>
            <ul className="mt-5 space-y-2">
              {p.includes[k].map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-3xl text-sm italic text-steel">{p.note}</p>
    </div>
  );
}

function home(ctx: Ctx) {
  const { lang, dict, c } = ctx;
  return (
    <>
      {/* İnsan görseli ilk ekranda yer alır; değerlendirme formuna CTA ile gidilir. */}
      <HeroVideo
        // Gerçek klinik videosu gelince: desktopSrc="/video/acilis-16x9.mp4"
        //                                mobileSrc="/video/acilis-9x16.mp4"
        heightClassName="min-h-[84svh]"
        fallbackClassName="bg-mist"
        aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
        backdrop={
          <>
            <Image src="/img/aksa-hero-model.webp" alt="" fill priority sizes="100vw" className="object-cover object-[62%_center]" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/10" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-white/70 via-transparent to-white/10" />
          </>
        }
      >
        <Container className="grid w-full items-center gap-8 py-14 md:min-h-[78svh] md:grid-cols-[1.15fr_.85fr] lg:gap-14">
          <div className="max-w-2xl">
            <p className="mb-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-signal"><span aria-hidden="true" className="h-px w-8 bg-signal" />{c.hero.eyebrow}</p>
            <h1 className="font-display text-5xl font-black leading-[.98] tracking-tight md:text-7xl">{c.hero.title}</h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-steel md:text-xl">{c.hero.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/${lang}/iletisim`} className="inline-flex h-12 items-center rounded-full bg-signal px-7 font-bold text-white shadow-lg shadow-signal/20 transition hover:-translate-y-0.5 hover:bg-ink">{c.nav.cta}</Link>
              <Link href={`/${lang}/nasil-calisir`} className="inline-flex h-12 items-center rounded-full border border-line bg-white/80 px-7 font-bold text-ink transition hover:border-signal hover:text-signal">{c.steps.title}</Link>
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-steel">FUE · DHI · {lang === "tr" ? "Kişiye özel ön değerlendirme" : "Personal assessment"}</p>
          </div>
          <div className="max-w-sm justify-self-end rounded-3xl border border-white/70 bg-white/90 p-6 shadow-2xl shadow-ink/15 backdrop-blur sm:p-8">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-signal">{lang === "tr" ? "İlk adım" : "Start here"}</p>
            <h2 className="mt-3 font-display text-3xl font-black">{c.assess.title}</h2>
            <p className="mb-4 text-steel">{c.assess.lead}</p>
            <Link href={`/${lang}/iletisim`} className="inline-flex h-11 w-full items-center justify-center rounded-full bg-ink px-6 text-sm font-bold text-white transition hover:bg-signal">{c.assess.submit} <span aria-hidden="true" className="ml-2">→</span></Link>
          </div>
        </Container>
      </HeroVideo>

      <FactsStrip c={c} />

      <Container className="py-20 md:py-28">
        <Highlights ctx={ctx} />
      </Container>

      <Container className="py-24">
        <h2 className="mb-10 font-display text-4xl font-black tracking-tight md:text-5xl">{c.steps.title}</h2>
        <Steps t={c.steps} />
      </Container>

      <div className="bg-mist py-24">
        <Container>
          <h2 className="font-display text-4xl font-black tracking-tight md:text-5xl">{c.photos.title}</h2>
          <p className="mb-10 mt-4 max-w-2xl text-xl text-steel">{c.photos.lead}</p>
          <PhotoGuide c={c} />
        </Container>
      </div>

      <Container className="py-24">
        <h2 className="mb-4 font-display text-4xl font-black tracking-tight md:text-5xl">{c.beforeAfter.title}</h2>
        <p className="mb-10 max-w-2xl text-xl text-steel">{c.beforeAfter.lead}</p>
        <BeforeAfterBlock ctx={ctx} />
      </Container>

      <div className="bg-mist py-24">
        <Container>
          <RecoveryTimeline t={c.recovery} />
        </Container>
      </div>

      <Container className="grid gap-10 py-24 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <h2 className="font-display text-4xl font-black tracking-tight md:text-5xl">{c.faq.title}</h2>
          <p className="mt-4 max-w-md text-xl text-steel">{c.faq.lead}</p>
          <Link href={`/${lang}/sss`} className="group mt-7 inline-flex h-12 items-center gap-3 rounded-full border border-line px-6 font-bold text-ink transition hover:border-signal hover:text-signal">
            {c.faq.more}<span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
          </Link>
        </div>
        <FaqList t={c.faq} limit={4} />
      </Container>

      <div className="bg-mist py-20 md:py-24">
        <Container className="grid gap-12 md:grid-cols-2 md:items-start">
          <div className="rounded-3xl bg-white p-7 shadow-xl sm:p-9">
            <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-signal">{c.hero.eyebrow}</p>
            <AssessForm ctx={ctx} />
          </div>
          <MapBlock site={siteConfig} labels={dict.map} />
        </Container>
      </div>
    </>
  );
}

export const site = makeSite(content, home, [
  {
    slug: "yontemler",
    title: (c) => c.methods.title,
    render: (ctx) => (
      <>
        <PageTop eyebrow={ctx.lang === "tr" ? "SAÇ EKİMİ TEKNİKLERİ" : "HAIR RESTORATION · TECHNIQUES"} title={ctx.c.methods.title} lead={ctx.c.methods.lead} />
        <Container className="space-y-20 py-12">
          <Methods t={ctx.c.methods} />
          <CompareTable t={ctx.c.compare} />
        </Container>
      </>
    ),
  },
  {
    slug: "nasil-calisir",
    title: (c) => c.steps.title,
    render: (ctx) => (
      <>
        <PageTop eyebrow={ctx.lang === "tr" ? "TEDAVİ SÜRECİ" : "TREATMENT JOURNEY"} title={ctx.c.steps.title} lead={ctx.c.steps.lead} />
        <Container className="space-y-20 py-12">
          <Steps t={ctx.c.steps} />
          <div>
            <h2 className="font-display text-4xl font-black tracking-tight">{ctx.c.photos.title}</h2>
            <p className="mb-8 mt-3 max-w-2xl text-lg text-steel">{ctx.c.photos.lead}</p>
            <PhotoGuide c={ctx.c} />
          </div>
        </Container>
        <div className="mt-12 bg-mist py-20">
          <Container>
            <RecoveryTimeline t={ctx.c.recovery} />
          </Container>
        </div>
        <Container className="py-20">
          <Aftercare t={ctx.c.aftercare} />
        </Container>
      </>
    ),
  },
  {
    slug: "klinik",
    title: (c) => c.clinic.title,
    render: (ctx) => (
      <>
        <PageTop eyebrow={ctx.lang === "tr" ? "AKSA HAIR · KLİNİK" : "AKSA HAIR · THE CLINIC"} title={ctx.c.clinic.title} lead={ctx.c.clinic.lead} />
        <Container className="py-12"><ClinicPrinciples t={ctx.c.clinic} /></Container>
      </>
    ),
  },
  {
    slug: "sss",
    title: (c) => c.faq.title,
    render: (ctx) => (
      <>
        <PageTop eyebrow={ctx.lang === "tr" ? "BİLGİ MERKEZİ" : "PATIENT INFORMATION"} title={ctx.c.faq.title} lead={ctx.c.faq.lead} />
        <Container className="py-12"><FaqList t={ctx.c.faq} /></Container>
        <FaqJsonLd t={ctx.c.faq} />
      </>
    ),
  },
  {
    slug: "once-sonra",
    title: (c) => c.beforeAfter.title,
    render: (ctx) => (
      <>
        <PageTop eyebrow={ctx.lang === "tr" ? "ÖRNEK GÖRSELLER" : "VISUAL EXAMPLES"} title={ctx.c.beforeAfter.title} lead={ctx.c.beforeAfter.lead} />
        <Container className="py-12">
          <BeforeAfterBlock ctx={ctx} />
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
        <PageTop eyebrow="INTERNATIONAL PATIENTS" title={c.packages?.title ?? ""} lead={c.packages?.lead} />
        <Container className="py-12">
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
        <PageTop eyebrow={ctx.lang === "tr" ? "İLETİŞİM" : "CONTACT"} title={ctx.c.contact.title} lead={ctx.c.contact.lead} />
        <Container className="grid gap-14 py-12 md:grid-cols-2">
          <div className="rounded-3xl bg-mist p-7">
            <AssessForm ctx={ctx} />
          </div>
          <MapBlock site={siteConfig} labels={ctx.dict.map} />
        </Container>
      </>
    ),
  },
]);
