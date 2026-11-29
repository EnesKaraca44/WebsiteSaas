import Link from "next/link";
import type { ReactNode } from "react";
import { HeroVideo } from "@/kit/components/HeroVideo";
import { LeadForm } from "@/kit/components/LeadForm";
import { MapBlock } from "@/kit/components/MapBlock";
import { siteConfig } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { AvailabilityCalendar } from "./AvailabilityCalendar";
import { content, formatTRY, halls, pricePdf, type Texts } from "./content";
import { hallPhoto, Photo } from "./Photo";

type Ctx = PageCtx<Texts>;

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-5xl px-4 lg:px-10 ${className}`}>{children}</div>;
}

function Heading({ title, lead, center = false }: { title: string; lead?: string; center?: boolean }) {
  return (
    <div className={`mb-12 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <h2 className="font-display text-4xl font-light italic md:text-5xl">{title}</h2>
      <div aria-hidden="true" className={`mt-4 h-px w-16 bg-gold ${center ? "mx-auto" : ""}`} />
      {lead ? <p className="mt-5 text-lg text-slate">{lead}</p> : null}
    </div>
  );
}

function PageTop({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="border-b border-gold/30 bg-ivory">
      <Container className="py-16 text-center md:py-24">
        <h1 className="font-display text-5xl font-light italic md:text-7xl">{title}</h1>
        <div aria-hidden="true" className="mx-auto mt-5 h-px w-20 bg-gold" />
        {lead ? <p className="mx-auto mt-5 max-w-2xl text-lg text-slate">{lead}</p> : null}
      </Container>
    </div>
  );
}

function HallList({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  const t = c.halls;
  return (
    <ul className="space-y-16">
      {halls.map((h, i) => (
        <li key={h.key} className="grid items-center gap-8 md:grid-cols-2">
          <div className={`relative aspect-[4/3] overflow-hidden bg-ivory ${i % 2 ? "md:order-2" : ""}`}>
            <Photo name={hallPhoto[h.key].name} alt={t.names[h.key].name} sizes="(min-width: 768px) 32rem, 100vw" position={hallPhoto[h.key].position} />
          </div>
          <div className="text-center md:text-left">
            <h3 className="font-display text-3xl font-light italic">{t.names[h.key].name}</h3>
            <p className="mt-3 text-slate">{t.names[h.key].text}</p>
            <p className="mt-4 text-xs uppercase tracking-[0.25em] text-slate">
              {t.capacity}: {h.capacity} {t.guests}
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.25em] text-slate">{t.from}</p>
            <p className="font-display text-3xl font-light">{formatTRY(h.perGuest, lang)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function MenuFlow({ c }: { c: Texts }) {
  return (
    <ol className="grid gap-px bg-gold/40 md:grid-cols-3">
      {c.menus.items.map((m, i) => (
        <li key={m.title} className="bg-ivory p-8 text-center">
          <span className="font-display text-3xl font-light italic text-gold">{["I", "II", "III"][i]}</span>
          <h3 className="mt-2 font-display text-2xl italic">{m.title}</h3>
          <ul className="mt-4 space-y-1 text-slate">
            {m.courses.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

function DownloadCard({ c }: { c: Texts }) {
  return (
    <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border border-gold/50 bg-white p-8">
      <p className="max-w-md text-slate">{c.menus.downloadText}</p>
      <a href={pricePdf} download className="inline-flex h-12 items-center bg-navy px-8 text-xs uppercase tracking-[0.25em] text-ivory hover:bg-gold">
        {c.menus.download}
      </a>
    </div>
  );
}

function VisitForm({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  const v = c.contact;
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
          { name: "davetli sayısı", label: v.guests, type: "number", min: 20, max: 300 },
        ]}
        classes={{
          title: "font-display text-3xl font-light italic",
          label: "block text-xs uppercase tracking-[0.2em] text-slate",
          input: "mt-1 w-full border-0 border-b border-navy/40 bg-transparent px-0 py-3 text-base normal-case tracking-normal focus:border-gold focus:outline-none",
          button: "h-12 w-full bg-navy px-6 text-xs uppercase tracking-[0.25em] text-ivory hover:bg-gold disabled:opacity-60",
          form: "space-y-6",
        }}
      />
      <p className="mt-4 text-sm text-slate">{v.note}</p>
    </div>
  );
}

function home(ctx: Ctx) {
  const { lang, dict, c } = ctx;
  return (
    <>
      <HeroVideo
        // Gerçek salon videosu gelince: desktopSrc="/video/acilis-16x9.mp4"
        //                               mobileSrc="/video/acilis-9x16.mp4"
        heightClassName="min-h-[88svh]"
        fallbackClassName="bg-ivory"
        backdrop={<Photo name="hero-hall" alt="" priority position="50% 40%" />}
        aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
      >
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-white via-white/70 to-white/0" />
        <Container className="w-full pb-20 text-center">
          <p className="mb-5 text-xs uppercase tracking-[0.4em] text-slate">{c.hero.eyebrow}</p>
          <h1 className="mx-auto max-w-3xl font-display text-5xl font-light italic leading-[1.05] md:text-7xl">{c.hero.title}</h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-slate">{c.hero.text}</p>
          <div className="mt-9">
            <Link
              href={`/${lang}/iletisim`}
              className="inline-flex h-12 items-center bg-navy px-9 text-xs uppercase tracking-[0.25em] text-ivory hover:bg-gold"
            >
              {c.hero.cta}
            </Link>
          </div>
        </Container>
      </HeroVideo>

      <Container className="py-16">
        <dl className="grid grid-cols-3 divide-x divide-gold/40 text-center">
          {c.facts.map((f) => (
            <div key={f.label} className="px-3 py-4">
              <dd className="font-display text-4xl font-light italic">{f.value}</dd>
              <dt className="text-[11px] uppercase tracking-[0.25em] text-slate">{f.label}</dt>
            </div>
          ))}
        </dl>
      </Container>

      <Container className="py-12">
        <Heading title={c.halls.title} lead={c.halls.lead} center />
        <HallList ctx={ctx} />
        <p className="mt-10 text-center text-sm text-slate">{c.halls.note}</p>
      </Container>

      <Container className="py-16">
        <Heading title={c.menus.title} lead={c.menus.lead} center />
        <MenuFlow c={c} />
        <DownloadCard c={c} />
      </Container>

      <Container className="py-16">
        <Heading title={c.calendar.title} lead={c.calendar.lead} center />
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
    slug: "salonlar",
    title: (c) => c.halls.title,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.halls.title} lead={ctx.c.halls.lead} />
        <Container className="py-16">
          <HallList ctx={ctx} />
          <p className="mt-12 text-center text-sm text-slate">{ctx.c.halls.note}</p>
        </Container>
      </>
    ),
  },
  {
    slug: "paketler",
    title: (c) => c.menus.title,
    render: ({ c }) => (
      <>
        <PageTop title={c.menus.title} lead={c.menus.lead} />
        <Container className="py-16">
          <MenuFlow c={c} />
          <DownloadCard c={c} />
        </Container>
      </>
    ),
  },
  {
    slug: "takvim",
    title: (c) => c.calendar.title,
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
    slug: "iletisim",
    title: (c) => c.contact.title,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.contact.title} lead={ctx.c.contact.lead} />
        <Container className="grid gap-14 py-16 md:grid-cols-2">
          <VisitForm ctx={ctx} />
          <MapBlock site={siteConfig} labels={ctx.dict.map} />
        </Container>
      </>
    ),
  },
]);
