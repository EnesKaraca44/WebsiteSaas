import Link from "next/link";
import type { ReactNode } from "react";
import { HeroVideo } from "@/kit/components/HeroVideo";
import { LeadForm } from "@/kit/components/LeadForm";
import { MapBlock } from "@/kit/components/MapBlock";
import { siteConfig } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { AvailabilityCalendar } from "./AvailabilityCalendar";
import { content, formatTRY, packages, pricePdf, spaces, type Texts } from "./content";
import { Photo, PhotoTile } from "./Photo";

type Ctx = PageCtx<Texts>;

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-4 ${className}`}>{children}</div>;
}

function Heading({ title, lead, center = false }: { title: string; lead?: string; center?: boolean }) {
  return (
    <div className={`mb-12 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <h2 className="font-display text-4xl md:text-5xl">{title}</h2>
      <span aria-hidden="true" className={`mt-4 block font-script text-3xl text-lav ${center ? "" : ""}`}>
        ✿
      </span>
      {lead ? <p className="mt-3 text-lg text-plum/80">{lead}</p> : null}
    </div>
  );
}

function PageTop({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="bg-blush">
      <Container className="py-16 text-center md:py-20">
        <h1 className="font-display text-5xl md:text-6xl">{title}</h1>
        <span aria-hidden="true" className="mt-2 block font-script text-4xl text-lav">
          ✿
        </span>
        {lead ? <p className="mx-auto mt-3 max-w-2xl text-lg text-plum/80">{lead}</p> : null}
      </Container>
    </div>
  );
}

function SpaceCards({ ctx }: { ctx: Ctx }) {
  const { c } = ctx;
  const t = c.spaces;
  return (
    <ul className="grid gap-8 md:grid-cols-3">
      {spaces.map((s) => (
        <li key={s.key}>
          <PhotoTile variant={s.variant} label={t.names[s.key].name} badge={c.legal.render} className="aspect-[4/5] rounded-t-[999px] rounded-b-2xl" sizes="(min-width: 768px) 22rem, 100vw" />
          <h3 className="mt-5 font-display text-2xl">{t.names[s.key].name}</h3>
          <p className="mt-2 text-plum/80">{t.names[s.key].text}</p>
          <p className="mt-3 text-sm font-bold uppercase tracking-widest text-lav-dark">
            {t.capacity}: {s.capacity} {t.guests}
          </p>
        </li>
      ))}
    </ul>
  );
}

function PackageCards({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  const t = c.packages;
  return (
    <div>
      <ul className="grid items-stretch gap-6 md:grid-cols-3">
        {packages.map((p) => (
          <li
            key={p.key}
            className={`flex flex-col rounded-3xl p-7 ${p.key === "sunset" ? "bg-lav-dark text-cream shadow-xl" : "bg-white ring-1 ring-plum/10"}`}
          >
            <h3 className="font-display text-3xl">{t.names[p.key]}</h3>
            <p className="mt-4 text-xs uppercase tracking-widest opacity-80">{t.from}</p>
            <p className="font-display text-3xl">{formatTRY(p.perGuest, lang)}</p>
            <p className="text-sm opacity-80">
              {t.perGuest} · {t.minGuests} {p.minGuests}
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              {t.includes[p.key].map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true">✿</span>
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap items-center gap-5">
        <a
          href={pricePdf}
          download
          className="inline-flex h-12 items-center rounded-full border-2 border-lav-dark px-7 font-bold text-lav-dark hover:bg-lav-dark hover:text-cream"
        >
          {t.download}
        </a>
        <p className="max-w-xl text-sm text-plum/75">{t.note}</p>
      </div>
    </div>
  );
}

function VisitForm({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  const v = c.visit;
  return (
    <div>
      <LeadForm
        locale={lang}
        sector={siteConfig.sector}
        kind="gezi randevusu"
        title={v.formTitle}
        submitLabel={v.submit}
        labels={dict.form}
        extra={[
          { name: "gezi tarihi", label: v.date, type: "date", required: true },
          { name: "saat", label: v.time, type: "select", options: v.times, required: true },
          { name: "düğün tarihi", label: v.weddingDate, type: "date" },
          { name: "davetli sayısı", label: v.guests, type: "number", min: 20, max: 250 },
        ]}
        classes={{
          title: "font-display text-3xl",
          label: "block text-sm font-bold",
          input: "mt-1 w-full rounded-xl border border-lav/40 bg-white px-4 py-3 text-base focus:border-lav-dark",
          button: "h-12 w-full rounded-full bg-lav-dark px-6 font-bold text-cream hover:bg-plum disabled:opacity-60",
          form: "space-y-5",
        }}
      />
      <p className="mt-4 text-sm text-plum/75">{v.note}</p>
    </div>
  );
}

function home(ctx: Ctx) {
  const { lang, dict, c } = ctx;
  return (
    <>
      <HeroVideo
        // Gerçek gün batımı videosu gelince: desktopSrc="/video/acilis-16x9.mp4"
        //                                    mobileSrc="/video/acilis-9x16.mp4"
        heightClassName="min-h-[84svh]"
        fallbackClassName="bg-blush"
        backdrop={<Photo name="hero-lights" alt="" priority position="50% 42%" />}
        aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
      >
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-plum/85 via-plum/35 to-plum/45" />
        <Container className="w-full pb-20 text-center text-cream">
          <p className="font-script text-4xl md:text-5xl">{c.hero.script}</p>
          <h1 className="mx-auto mt-2 max-w-3xl font-display text-5xl leading-tight md:text-7xl">{c.hero.title}</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-cream/90">{c.hero.text}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link href={`/${lang}/gezi-randevusu`} className="inline-flex h-12 items-center rounded-full bg-cream px-8 font-bold text-plum hover:bg-lilac">
              {c.hero.cta}
            </Link>
            <Link href={`/${lang}/takvim`} className="inline-flex h-12 items-center rounded-full border-2 border-cream px-8 font-bold hover:bg-cream hover:text-plum">
              {c.hero.secondary}
            </Link>
          </div>
        </Container>
      </HeroVideo>

      <Container className="py-24 text-center">
        <h2 className="font-display text-4xl md:text-5xl">{c.intro.title}</h2>
        <p className="mx-auto mt-5 max-w-2xl text-xl text-plum/80">{c.intro.text}</p>
        <dl className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
          {c.facts.map((f) => (
            <div key={f.label}>
              <dd className="font-script text-5xl text-lav-dark">{f.value}</dd>
              <dt className="text-sm uppercase tracking-widest text-plum/70">{f.label}</dt>
            </div>
          ))}
        </dl>
      </Container>

      <Container className="pb-24">
        <Heading title={c.spaces.title} lead={c.spaces.lead} />
        <SpaceCards ctx={ctx} />
      </Container>

      <div className="bg-blush py-24">
        <Container>
          <Heading title={c.packages.title} lead={c.packages.lead} />
          <PackageCards ctx={ctx} />
        </Container>
      </div>

      <Container className="py-24">
        <Heading title={c.calendar.title} lead={c.calendar.lead} />
        <AvailabilityCalendar t={c.calendar} lang={lang} />
      </Container>

      <Container className="grid gap-14 pb-4 md:grid-cols-2">
        <VisitForm ctx={ctx} />
        <MapBlock site={siteConfig} labels={dict.map} />
      </Container>
    </>
  );
}

export const site = makeSite(content, home, [
  {
    slug: "mekan",
    title: (c) => c.nav.items[0].label,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.spaces.title} lead={ctx.c.spaces.lead} />
        <Container className="py-16">
          <SpaceCards ctx={ctx} />
        </Container>
      </>
    ),
  },
  {
    slug: "paketler",
    title: (c) => c.nav.items[1].label,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.packages.title} lead={ctx.c.packages.lead} />
        <Container className="py-16">
          <PackageCards ctx={ctx} />
        </Container>
      </>
    ),
  },
  {
    slug: "takvim",
    title: (c) => c.nav.items[2].label,
    render: ({ lang, c }) => (
      <>
        <PageTop title={c.calendar.title} lead={c.calendar.lead} />
        <Container className="py-16">
          <AvailabilityCalendar t={c.calendar} lang={lang} />
        </Container>
      </>
    ),
  },
  {
    slug: "galeri",
    title: (c) => c.nav.items[3].label,
    render: ({ c }) => (
      <>
        <PageTop title={c.gallery.title} lead={c.gallery.lead} />
        <Container className="py-16">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.gallery.items.map((g, i) => (
              <li key={g.caption}>
                <PhotoTile variant={g.variant} label={g.caption} badge={c.legal.render} className={`aspect-[4/5] ${i % 2 ? "rounded-2xl" : "rounded-t-[999px] rounded-b-2xl"}`} />
                <p className="mt-2 text-center text-sm text-plum/75">{g.caption}</p>
              </li>
            ))}
          </ul>
        </Container>
      </>
    ),
  },
  {
    slug: "gezi-randevusu",
    title: (c) => c.nav.items[4].label,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.visit.title} lead={ctx.c.visit.lead} />
        <Container className="max-w-xl py-16">
          <VisitForm ctx={ctx} />
        </Container>
      </>
    ),
  },
  {
    slug: "sss",
    title: (c) => c.nav.items[5].label,
    render: ({ c }) => (
      <>
        <PageTop title={c.faq.title} />
        <Container className="max-w-3xl py-16">
          <div className="divide-y divide-lav/25 border-y border-lav/25">
            {c.faq.items.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl">
                  {f.q}
                  <span aria-hidden="true" className="text-2xl text-lav transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-plum/80">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </>
    ),
  },
  {
    slug: "iletisim",
    title: (c) => c.nav.items[6].label,
    render: ({ dict, c }) => (
      <>
        <PageTop title={c.contact.title} lead={c.contact.lead} />
        <Container className="max-w-xl py-16">
          <MapBlock site={siteConfig} labels={dict.map} />
        </Container>
      </>
    ),
  },
]);
