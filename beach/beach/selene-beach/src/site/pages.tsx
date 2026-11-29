import Link from "next/link";
import type { ReactNode } from "react";
import { HeroVideo } from "@/kit/components/HeroVideo";
import { LeadForm } from "@/kit/components/LeadForm";
import { MapBlock } from "@/kit/components/MapBlock";
import { siteConfig } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { content, events, formatTRY, menu, type Texts } from "./content";
import { areaPhotos, Photo } from "./Photo";

type Ctx = PageCtx<Texts>;

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-4 ${className}`}>{children}</div>;
}

function Heading({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 className="font-display text-4xl font-extrabold uppercase leading-none md:text-6xl">{title}</h2>
      {lead ? <p className="mt-4 text-lg text-haze">{lead}</p> : null}
    </div>
  );
}

function PageTop({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="bg-gradient-to-b from-mauve/50 to-transparent pt-32">
      <Container className="pb-8">
        <h1 className="break-words font-display text-4xl font-extrabold uppercase leading-[0.95] sm:text-5xl md:text-6xl lg:text-7xl">{title}</h1>
        {lead ? <p className="mt-5 max-w-2xl text-lg text-haze">{lead}</p> : null}
      </Container>
    </div>
  );
}

function Button({ href, children, ghost = false }: { href: string; children: ReactNode; ghost?: boolean }) {
  return (
    <Link
      href={href}
      className={`inline-flex h-12 items-center rounded-full px-8 text-sm font-bold uppercase tracking-widest transition ${
        ghost ? "border border-bone/60 hover:border-ember hover:text-ember" : "bg-ember text-dusk hover:bg-sunset"
      }`}
    >
      {children}
    </Link>
  );
}

function fmt(iso: string, lang: Ctx["lang"]) {
  const d = new Date(iso);
  const locale = lang === "tr" ? "tr-TR" : "en-GB";
  return {
    day: d.toLocaleDateString(locale, { day: "numeric", timeZone: "UTC" }),
    month: d.toLocaleDateString(locale, { month: "long", timeZone: "UTC" }),
    weekday: d.toLocaleDateString(locale, { weekday: "long", timeZone: "UTC" }),
  };
}

// Afiş tadında etkinlik kartları: dev tarih rakamı, ince başlık.
function EventPosters({ ctx, limit }: { ctx: Ctx; limit?: number }) {
  const { lang, c } = ctx;
  const list = limit ? events.slice(0, limit) : events;
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {list.map((e, i) => {
        const d = fmt(e.date, lang);
        return (
          <li key={e.date} className="relative overflow-hidden rounded-3xl border border-mauve/60 bg-plum p-6">
            <time dateTime={e.date} className="block font-display text-8xl font-extrabold leading-none text-ember">
              {d.day}
            </time>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-sunset">{d.month}</p>
            {i === 0 ? <span className="absolute right-4 top-4 rounded-full bg-ember px-3 py-1 text-xs font-bold uppercase text-dusk">{c.eventsPage.next}</span> : null}
            <h3 className="mt-6 font-display text-2xl font-extrabold uppercase leading-tight">{e.title[lang]}</h3>
            <p className="mt-1 text-haze">
              {e.act} · {d.weekday} · {c.eventsPage.doors} {e.time}
            </p>
          </li>
        );
      })}
    </ul>
  );
}

function TableForm({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  const t = c.tables;
  return (
    <div>
      <LeadForm
        locale={lang}
        sector={siteConfig.sector}
        kind="masa talebi"
        title={t.formTitle}
        submitLabel={t.submit}
        labels={dict.form}
        extra={[
          { name: "tarih", label: t.date, type: "date", required: true },
          { name: "saat", label: t.time, type: "select", options: t.times, required: true },
          { name: "kişi sayısı", label: t.guests, type: "number", min: 1, max: 12, required: true },
          { name: "alan", label: t.area, type: "select", options: t.areas },
        ]}
        classes={{
          title: "font-display text-3xl font-extrabold uppercase",
          label: "block text-sm uppercase tracking-widest text-haze",
          input: "mt-1 w-full rounded-xl border border-mauve bg-plum px-4 py-3 text-base normal-case tracking-normal text-bone",
          button: "h-12 w-full rounded-full bg-ember px-6 text-sm font-bold uppercase tracking-widest text-dusk hover:bg-sunset disabled:opacity-60",
          form: "space-y-5",
        }}
      />
      <p className="mt-4 text-sm text-haze">{t.note}</p>
    </div>
  );
}

function MenuView({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  return (
    <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
      {menu.map((cat) => (
        <section key={cat.id}>
          <h2 className="font-display text-3xl font-extrabold uppercase text-ember">{cat.title[lang]}</h2>
          <ul className="mt-4 divide-y divide-mauve/40">
            {cat.items.map((i) => (
              <li key={i.name.tr} className="flex items-baseline justify-between gap-4 py-3">
                <span>
                  <span className="text-lg font-semibold">{i.name[lang]}</span>
                  {i.note ? <span className="block text-sm text-haze">{i.note[lang]}</span> : null}
                </span>
                <span className="font-display text-xl font-bold text-sunset">{formatTRY(i.price, lang)}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="text-sm text-haze md:col-span-2">
        {c.menuPage.priceNote} {c.menuPage.ageNote}
      </p>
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
        heightClassName="min-h-[100svh]"
        fallbackClassName="bg-dusk"
        backdrop={<Photo name="sunset-beach" alt="" priority position="55% 55%" />}
        aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
      >
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-dusk via-dusk/25 to-dusk/60" />
        <Container className="w-full pb-20">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-sunset">{c.hero.eyebrow}</p>
          <h1 className="font-display text-[clamp(2.1rem,8.2vw,10rem)] font-extrabold uppercase leading-[0.95]">{c.hero.title}</h1>
          <p className="mt-6 max-w-lg text-xl text-bone/90">{c.hero.text}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href={`/${lang}/masa`}>{c.hero.cta}</Button>
            <Button href={`/${lang}/etkinlikler`} ghost>
              {c.hero.secondary}
            </Button>
          </div>
        </Container>
      </HeroVideo>

      <Container className="py-14">
        <dl className="grid gap-6 border-y border-mauve/50 py-8 sm:grid-cols-3">
          {c.facts.map((f) => (
            <div key={f.label}>
              <dd className="font-display text-4xl font-extrabold uppercase text-ember">{f.value}</dd>
              <dt className="text-sm uppercase tracking-[0.25em] text-haze">{f.label}</dt>
            </div>
          ))}
        </dl>
      </Container>

      <Container className="pb-24">
        <Heading title={c.eventsPage.title} lead={c.eventsPage.lead} />
        <EventPosters ctx={ctx} limit={3} />
        <div className="mt-8">
          <Button href={`/${lang}/etkinlikler`} ghost>
            {c.eventsPage.title}
          </Button>
        </div>
      </Container>

      <Container className="grid gap-14 pb-4 md:grid-cols-2">
        <TableForm ctx={ctx} />
        <MapBlock site={siteConfig} labels={dict.map} />
      </Container>
    </>
  );
}

export const site = makeSite(content, home, [
  {
    slug: "etkinlikler",
    title: (c) => c.nav.items[0].label,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.eventsPage.title} lead={ctx.c.eventsPage.lead} />
        <Container className="py-12">
          <EventPosters ctx={ctx} />
        </Container>
      </>
    ),
  },
  {
    slug: "masa",
    title: (c) => c.nav.items[1].label,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.tables.title} lead={ctx.c.tables.lead} />
        <Container className="space-y-14 py-12">
          <ul className="grid gap-5 md:grid-cols-3">
            {ctx.c.tables.areaCards.map((a, i) => (
              <li key={a.title} className="overflow-hidden rounded-3xl border border-mauve/60 bg-plum">
                <div className="relative aspect-[4/3] overflow-hidden bg-dusk">
                  <Photo name={areaPhotos[i % areaPhotos.length].name} alt={a.title} sizes="(min-width: 768px) 33vw, 100vw" position={areaPhotos[i % areaPhotos.length].position} />
                  <span className="absolute bottom-2 right-2 bg-dusk/80 px-2 py-0.5 text-[11px] text-haze">{ctx.c.legal.render}</span>
                </div>
                <div className="p-5">
                  <h2 className="font-display text-2xl font-extrabold uppercase">{a.title}</h2>
                  <p className="mt-1 text-haze">{a.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="max-w-xl">
            <TableForm ctx={ctx} />
          </div>
        </Container>
      </>
    ),
  },
  {
    slug: "menu",
    title: (c) => c.nav.items[2].label,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.menuPage.title} lead={ctx.c.menuPage.lead} />
        <Container className="py-12">
          <MenuView ctx={ctx} />
        </Container>
      </>
    ),
  },
  {
    slug: "iletisim",
    title: (c) => c.nav.items[3].label,
    render: ({ dict, c }) => (
      <>
        <PageTop title={c.contact.title} lead={c.contact.lead} />
        <Container className="max-w-xl py-12">
          <MapBlock site={siteConfig} labels={dict.map} />
        </Container>
      </>
    ),
  },
]);
