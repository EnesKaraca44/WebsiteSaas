import Link from "next/link";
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

function PageTop({ title, lead }: { title: string; lead?: string }) {
  return (
    <Container className="py-20 text-center md:py-28">
      <h1 className="font-display text-5xl italic md:text-8xl">{title}</h1>
      <div aria-hidden="true" className="mx-auto mt-6 h-px w-24 bg-signal" />
      {lead ? <p className="mx-auto mt-6 max-w-xl text-lg text-steel">{lead}</p> : null}
    </Container>
  );
}

function Button({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex h-12 items-center border border-signal px-9 text-xs uppercase tracking-[0.3em] text-signal transition hover:bg-signal hover:text-noir"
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
        button: "h-12 w-full border border-signal text-xs uppercase tracking-[0.3em] text-signal hover:bg-signal hover:text-noir disabled:opacity-60",
        form: "space-y-6",
      }}
    />
  );
}

function BeforeAfterBlock({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  const b = c.beforeAfter;
  return (
    <div className="mx-auto max-w-2xl">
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

// Sinematik bölümler: kaydırdıkça her bölüm bir öncekinin üstüne biner.
function Chapters({ c }: { c: Texts }) {
  const tones = ["bg-noir", "bg-marble", "bg-[#14110f]", "bg-[#1f1b16]"];
  return (
    <div>
      {c.chapters.map((ch, i) => (
        <section
          key={ch.n}
          className={`sticky top-20 flex min-h-[calc(100svh-5rem)] items-center border-t border-line ${tones[i % tones.length]}`}
          style={{ zIndex: i + 1 }}
        >
          <Container className="grid w-full items-center gap-8 md:grid-cols-[auto_1fr]">
            <span aria-hidden="true" className="font-display text-[8rem] italic leading-none text-signal/80 md:text-[14rem]">
              {ch.n}
            </span>
            <div>
              <h2 className="font-display text-5xl italic md:text-7xl">{ch.title}</h2>
              <p className="mt-5 max-w-lg text-xl text-steel">{ch.text}</p>
            </div>
          </Container>
        </section>
      ))}
    </div>
  );
}

function home(ctx: Ctx) {
  const { lang, dict, c } = ctx;
  return (
    <>
      <HeroVideo
        // Gerçek stüdyo videosu gelince: desktopSrc="/video/acilis-16x9.mp4"
        //                                mobileSrc="/video/acilis-9x16.mp4"
        heightClassName="min-h-[calc(100svh-5rem)]"
        fallbackClassName="bg-noir"
        aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
        backdrop={
          <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="presentation">
            <defs>
              <radialGradient id="noir-spot" cx="50%" cy="38%" r="60%">
                <stop offset="0" stopColor="#3a3126" />
                <stop offset="1" stopColor="#0a0908" />
              </radialGradient>
            </defs>
            <rect width="1200" height="700" fill="url(#noir-spot)" />
            {/* Mermer damarları */}
            <path d="M0 520 C200 440 320 600 560 470 S900 380 1200 480" stroke="#c8a45e" strokeOpacity="0.28" strokeWidth="1.5" fill="none" />
            <path d="M0 160 C240 220 360 90 640 190 S980 260 1200 150" stroke="#efe8da" strokeOpacity="0.1" strokeWidth="1" fill="none" />
            <path d="M260 700 C340 520 500 560 620 360 S900 240 1100 0" stroke="#c8a45e" strokeOpacity="0.16" strokeWidth="1" fill="none" />
          </svg>
        }
      >
        <Container className="w-full pb-24 text-center">
          <p className="mb-6 text-xs uppercase tracking-[0.4em] text-signal">{c.hero.eyebrow}</p>
          <h1 className="mx-auto max-w-4xl font-display text-6xl italic leading-[1] md:text-9xl">{c.hero.title}</h1>
          <p className="mx-auto mt-7 max-w-lg text-lg text-steel">{c.hero.text}</p>
          <div className="mt-10">
            <Button href={`/${lang}/iletisim`}>{c.hero.cta}</Button>
          </div>
        </Container>
      </HeroVideo>

      <Chapters c={c} />

      <div className="relative z-10 bg-noir">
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
    slug: "tedaviler",
    title: (c) => c.treatments.title,
    render: ({ c }) => (
      <>
        <PageTop title={c.treatments.title} lead={c.treatments.lead} />
        <Container className="pb-24">
          <ul className="grid gap-px bg-line md:grid-cols-2">
            {c.treatments.items.map((t, i) => (
              <li key={t.title} className="bg-noir p-10">
                <span className="font-display text-2xl italic text-signal">0{i + 1}</span>
                <h2 className="mt-2 font-display text-4xl italic">{t.title}</h2>
                <p className="mt-3 text-steel">{t.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-steel">{c.legal.disclaimer}</p>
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
              <div
                aria-hidden="true"
                className={`flex aspect-[4/3] items-center justify-center border border-line bg-gradient-to-br from-marble to-noir font-display text-6xl italic text-signal/70 ${i % 2 ? "md:order-2" : ""}`}
              >
                {i + 1}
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
        <PageTop title={ctx.c.contact.title} lead={ctx.c.contact.lead} />
        <Container className="grid gap-14 pb-24 md:grid-cols-2">
          <ContactForm ctx={ctx} />
          <MapBlock site={siteConfig} labels={ctx.dict.map} />
        </Container>
      </>
    ),
  },
]);
