import Link from "next/link";
import type { ReactNode } from "react";
import { HeroVideo } from "@/kit/components/HeroVideo";
import { LeadForm } from "@/kit/components/LeadForm";
import { siteConfig } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { content, sectorSlugs, type Texts } from "./content";
import { FloatingOrbs, HeadlineReveal, Marquee, Reveal } from "./Motion";
import { PhonePreview, Portfolio } from "./Portfolio";
import { works, type SectorKey } from "./works";

type Ctx = PageCtx<Texts>;

const sectorKeys = Object.keys(sectorSlugs) as SectorKey[];
const sectorIndex: Record<SectorKey, number> = { dis: 0, sac: 1, konut: 2, restoran: 3, otel: 4, beach: 5, dugun: 6 };

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-4 ${className}`}>{children}</div>;
}

function Heading({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="mb-12 max-w-2xl">
      <h2 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">{title}</h2>
      {lead ? <p className="mt-5 text-lg text-fog">{lead}</p> : null}
    </div>
  );
}

function PageTop({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="relative isolate overflow-hidden border-b border-line">
      <FloatingOrbs />
      <Container className="py-16 md:py-24">
        <h1 className="font-display text-5xl font-extrabold leading-[1] tracking-tight md:text-7xl">{title}</h1>
        {lead ? <p className="mt-5 max-w-2xl text-xl text-fog">{lead}</p> : null}
      </Container>
    </div>
  );
}

function Button({ href, children, ghost = false }: { href: string; children: ReactNode; ghost?: boolean }) {
  return (
    <Link
      href={href}
      className={`inline-flex h-12 items-center rounded-full px-7 text-base font-bold transition ${
        ghost ? "border border-snow/40 hover:border-flame hover:text-flame" : "bg-flame text-night hover:bg-amber"
      }`}
    >
      {children}
    </Link>
  );
}

function sectorNames(c: Texts): Record<SectorKey, string> {
  return Object.fromEntries(sectorKeys.map((k) => [k, c.sectors[k].title])) as Record<SectorKey, string>;
}

// "Ücretsiz demo iste" formu: sektör sayfalarında sektör önceden seçili gelir.
function DemoForm({ ctx, sector }: { ctx: Ctx; sector?: SectorKey }) {
  const { lang, dict, c } = ctx;
  const d = c.demo;
  return (
    <div>
      <LeadForm
        locale={lang}
        sector={sector ? `ajans-${sectorSlugs[sector]}` : siteConfig.sector}
        kind="demo isteği"
        title={d.formTitle}
        submitLabel={d.submit}
        labels={dict.form}
        showMessage={false}
        extra={[
          { name: "işletme adı", label: d.business, required: true },
          {
            name: "sektör",
            label: d.sector,
            type: "select",
            options: d.sectorOptions,
            required: true,
            defaultValue: sector ? d.sectorOptions[sectorIndex[sector]] : undefined,
          },
          { name: "mevcut site", label: d.site, placeholder: "https://" },
        ]}
        classes={{
          title: "font-display text-3xl font-extrabold",
          label: "block text-sm text-fog",
          input: "mt-1 w-full rounded-xl border border-line bg-panel px-4 py-3 text-base text-snow focus:border-flame focus:outline-none",
          button: "h-12 w-full rounded-full bg-flame px-6 font-bold text-night hover:bg-amber disabled:opacity-60",
          form: "space-y-5",
        }}
      />
      <p className="mt-4 text-sm text-fog">{d.promise}</p>
    </div>
  );
}

function SectorCards({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  return (
    <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {sectorKeys.map((k, i) => (
        <Link
          key={k}
          href={`/${lang}/${sectorSlugs[k]}`}
          className="group flex min-h-48 flex-col justify-between rounded-3xl border border-line bg-deep p-6 transition hover:-translate-y-1 hover:border-flame"
        >
          <span className="font-display text-sm font-bold text-flame">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3 className="font-display text-2xl font-extrabold">{c.sectors[k].title}</h3>
            <p className="mt-1 text-sm text-fog">{c.sectorsSection.open} →</p>
          </div>
        </Link>
      ))}
    </Reveal>
  );
}

function Steps({ c }: { c: Texts }) {
  return (
    <Reveal className="grid gap-4 md:grid-cols-4">
      {c.process.steps.map((s, i) => (
        <div key={s.title} className="rounded-3xl border border-line bg-deep p-6">
          <p className="font-display text-sm font-bold uppercase tracking-widest text-flame">{s.day}</p>
          <p className="mt-6 font-display text-5xl font-extrabold text-snow/20">0{i + 1}</p>
          <h3 className="mt-2 font-display text-2xl font-extrabold">{s.title}</h3>
          <p className="mt-2 text-fog">{s.text}</p>
        </div>
      ))}
    </Reveal>
  );
}

function Faq({ c }: { c: Texts }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {c.faq.items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-bold">
            {f.q}
            <span aria-hidden="true" className="text-2xl text-flame transition group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 max-w-2xl text-fog">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

function PackageCards({ c }: { c: Texts }) {
  return (
    <div>
      <Reveal className="grid items-stretch gap-5 md:grid-cols-3">
        {c.packages.items.map((p) => (
          <div key={p.name} className={`flex flex-col rounded-3xl border p-8 ${p.highlight ? "border-flame bg-panel" : "border-line bg-deep"}`}>
            <h3 className="font-display text-3xl font-extrabold">{p.name}</h3>
            <p className="mt-2 text-fog">{p.text}</p>
            <ul className="mt-6 space-y-2 text-snow/90">
              {p.includes.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="text-flame">
                    ✦
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
      <p className="mt-6 text-sm text-fog">{c.packages.note}</p>
    </div>
  );
}

// Açılış arka planı: koyu uzayda akan turuncu ve lacivert ışık şeritleri (planın showreel tarifi).
function Ribbons() {
  return (
    <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="presentation">
      <defs>
        <linearGradient id="rib-a" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ff6a2b" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ff6a2b" stopOpacity="0.8" />
          <stop offset="1" stopColor="#ffb36b" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="rib-b" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2b4a8f" stopOpacity="0" />
          <stop offset="0.5" stopColor="#3f6fd1" stopOpacity="0.7" />
          <stop offset="1" stopColor="#2b4a8f" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1440" height="760" fill="#0f1626" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={`a${i}`} d={`M-100 ${420 + i * 22} C 300 ${180 + i * 30}, 700 ${640 - i * 20}, 1540 ${300 + i * 26}`} stroke="url(#rib-a)" strokeWidth={3 - i * 0.4} fill="none" />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <path key={`b${i}`} d={`M-100 ${520 + i * 24} C 400 ${700 - i * 20}, 800 ${100 + i * 30}, 1540 ${480 - i * 20}`} stroke="url(#rib-b)" strokeWidth={3.4 - i * 0.5} fill="none" />
      ))}
    </svg>
  );
}

function home(ctx: Ctx) {
  const { lang, dict, c } = ctx;
  return (
    <>
      <HeroVideo
        // Showreel videosu gelince: desktopSrc="/video/showreel-16x9.mp4"
        //                           mobileSrc="/video/showreel-9x16.mp4"
        heightClassName="min-h-[88svh]"
        fallbackClassName="bg-night"
        backdrop={<Ribbons />}
        aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
      >
        <FloatingOrbs />
        <Container className="w-full pb-24 pt-20">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-flame">{c.hero.eyebrow}</p>
          <HeadlineReveal text={c.hero.title} className="max-w-4xl font-display text-5xl font-extrabold leading-[1] tracking-tight md:text-8xl" />
          <p className="mt-7 max-w-xl text-xl text-snow/85">{c.hero.text}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href={`/${lang}/iletisim`}>{c.hero.cta}</Button>
            <Button href={`/${lang}/calismalar`} ghost>
              {c.hero.secondary}
            </Button>
          </div>
        </Container>
      </HeroVideo>

      <Marquee items={c.marquee} />

      <Container className="py-28">
        <div id="sektorler" className="scroll-mt-24" />
        <Heading title={c.sectorsSection.title} lead={c.sectorsSection.lead} />
        <SectorCards ctx={ctx} />
      </Container>

      <Container className="pb-28">
        <Heading title={c.works.featured} lead={c.works.lead} />
        <Portfolio t={c.works} sectorNames={sectorNames(c)} filters={false} mainOnly />
        <div className="mt-10">
          <Button href={`/${lang}/calismalar`} ghost>
            {c.works.title} →
          </Button>
        </div>
      </Container>

      <div className="border-y border-line bg-deep py-28">
        <Container>
          <Heading title={c.process.title} lead={c.process.lead} />
          <Steps c={c} />
        </Container>
      </div>

      <Container className="grid gap-16 py-28 md:grid-cols-2">
        <div>
          <Heading title={c.faq.title} />
          <Faq c={c} />
        </div>
        <div className="rounded-3xl border border-line bg-deep p-8 md:self-start">
          <DemoForm ctx={ctx} />
        </div>
      </Container>
    </>
  );
}

function SectorPage({ ctx, k }: { ctx: Ctx; k: SectorKey }) {
  const { c } = ctx;
  const s = c.sectors[k];
  const t = c.sectorPage;
  const list = works.filter((w) => w.sector === k);
  const col = (title: string, items: string[], accent = false) => (
    <div className={`rounded-3xl border p-7 ${accent ? "border-flame bg-panel" : "border-line bg-deep"}`}>
      <h2 className="font-display text-xl font-extrabold uppercase tracking-wide text-flame">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-snow/90">
            <span aria-hidden="true" className="text-flame">
              ✦
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <>
      <PageTop title={s.headline} lead={s.pitch} />
      <Container className="space-y-20 py-16">
        <Reveal className="grid gap-5 md:grid-cols-3">
          {col(t.standard, s.standard)}
          {col(t.premium, s.premium, true)}
          {col(t.legal, s.legal)}
        </Reveal>
        <p className="-mt-12 text-sm text-fog">{t.legalNote}</p>

        <div>
          <h2 className="mb-8 font-display text-3xl font-extrabold md:text-4xl">{t.demos}</h2>
          <ul className="flex flex-wrap gap-8">
            {list.map((w) => (
              <li key={w.slug} className="text-center">
                <PhonePreview work={w} />
                <p className="mt-3 font-display text-lg font-bold">{w.name}</p>
                <p className="text-sm text-fog">{c.works.styles[w.style]}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-10 rounded-3xl border border-line bg-deep p-8 md:grid-cols-[1fr_1.2fr] md:p-12">
          <div>
            <h2 className="font-display text-3xl font-extrabold md:text-4xl">{t.cta}</h2>
            <p className="mt-4 text-fog">{c.demo.lead}</p>
          </div>
          <DemoForm ctx={ctx} sector={k} />
        </div>
      </Container>
    </>
  );
}

export const site = makeSite(content, home, [
  ...sectorKeys.map((k) => ({
    slug: sectorSlugs[k],
    title: (c: Texts) => c.sectors[k].title,
    render: (ctx: Ctx) => <SectorPage ctx={ctx} k={k} />,
  })),
  {
    slug: "calismalar",
    title: (c) => c.works.title,
    render: ({ c }) => (
      <>
        <PageTop title={c.works.title} lead={c.works.lead} />
        <Container className="py-14">
          <Portfolio t={c.works} sectorNames={sectorNames(c)} />
        </Container>
      </>
    ),
  },
  {
    slug: "paketler",
    title: (c) => c.packages.title,
    render: ({ c }) => (
      <>
        <PageTop title={c.packages.title} lead={c.packages.lead} />
        <Container className="py-14">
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
        <Container className="py-14">
          <Steps c={c} />
        </Container>
      </>
    ),
  },
  {
    slug: "iletisim",
    title: (c) => c.contact.title,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.contact.title} lead={ctx.c.contact.lead} />
        <Container className="grid gap-14 py-14 md:grid-cols-2">
          <div className="rounded-3xl border border-line bg-deep p-8">
            <DemoForm ctx={ctx} />
          </div>
          <div>
            <Faq c={ctx.c} />
          </div>
        </Container>
      </>
    ),
  },
]);
