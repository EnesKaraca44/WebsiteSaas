import Link from "next/link";
import type { ReactNode } from "react";
import { HeroVideo } from "@/kit/components/HeroVideo";
import { LeadForm } from "@/kit/components/LeadForm";
import { MapBlock } from "@/kit/components/MapBlock";
import { siteConfig } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { content, events, formatTRY, menu, spots, type Texts } from "./content";
import { Photo, PhotoTile, spotPhoto } from "./Photo";

type Ctx = PageCtx<Texts>;

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-4 ${className}`}>{children}</div>;
}

function Heading({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 className="font-display text-3xl font-bold uppercase leading-tight md:text-5xl">{title}</h2>
      <span aria-hidden="true" className="mt-4 block h-1.5 w-20 rounded-full bg-coral" />
      {lead ? <p className="mt-5 text-lg text-deep/80">{lead}</p> : null}
    </div>
  );
}

function PageTop({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="bg-foam">
      <Container className="py-14 md:py-20">
        <h1 className="font-display text-4xl font-bold uppercase md:text-6xl">{title}</h1>
        <span aria-hidden="true" className="mt-4 block h-1.5 w-20 rounded-full bg-coral" />
        {lead ? <p className="mt-5 max-w-2xl text-lg text-deep/80">{lead}</p> : null}
      </Container>
    </div>
  );
}

function Button({ href, children, ghost = false }: { href: string; children: ReactNode; ghost?: boolean }) {
  return (
    <Link
      href={href}
      className={`inline-flex h-12 items-center rounded-full px-8 text-base font-bold transition ${
        ghost ? "border-2 border-deep hover:bg-deep hover:text-shell" : "bg-coral text-shell hover:bg-deep"
      }`}
    >
      {children}
    </Link>
  );
}

function fmtDate(iso: string, lang: Ctx["lang"]) {
  const d = new Date(iso);
  const opts = { timeZone: "UTC" } as const;
  const locale = lang === "tr" ? "tr-TR" : "en-GB";
  return {
    day: d.toLocaleDateString(locale, { day: "numeric", ...opts }),
    month: d.toLocaleDateString(locale, { month: "short", ...opts }),
    weekday: d.toLocaleDateString(locale, { weekday: "long", ...opts }),
  };
}

function SpotCards({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  const t = c.spots;
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {spots.map((s) => (
        <li key={s.key} className="overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-deep/10">
          <PhotoTile name={spotPhoto[s.key].name} position={spotPhoto[s.key].position} label={t.names[s.key].name} badge={c.legal.render} className="aspect-[4/3]" />
          <div className="p-6">
            <h3 className="font-display text-2xl font-bold uppercase">{t.names[s.key].name}</h3>
            <p className="mt-2 text-deep/80">{t.names[s.key].text}</p>
            <p className="mt-4 text-sm font-semibold">
              {t.guests}: {s.guests}
            </p>
            <p className="mt-3 text-xs font-bold uppercase tracking-widest text-teal">{t.minSpend}</p>
            <p className="font-display text-2xl font-bold text-coral">{formatTRY(s.minSpend, lang)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function RequestForm({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  const r = c.request;
  return (
    <div>
      <LeadForm
        locale={lang}
        sector={siteConfig.sector}
        kind="yer talebi"
        title={r.formTitle}
        submitLabel={r.submit}
        labels={dict.form}
        extra={[
          { name: "tarih", label: r.date, type: "date", required: true },
          { name: "yer tipi", label: r.type, type: "select", options: r.types, required: true },
          { name: "kişi sayısı", label: r.guests, type: "number", min: 1, max: 10, required: true },
          { name: "geliş saati", label: r.arrival, type: "select", options: r.arrivals },
        ]}
        classes={{
          title: "font-display text-2xl font-bold uppercase",
          label: "block text-sm font-semibold",
          input: "mt-1 w-full rounded-xl border-2 border-deep/25 bg-white px-4 py-3 text-base focus:border-teal",
          button: "h-12 w-full rounded-full bg-coral px-6 font-bold text-shell hover:bg-deep disabled:opacity-60",
          form: "space-y-5",
        }}
      />
      <p className="mt-4 text-sm text-deep/75">{r.note}</p>
    </div>
  );
}

function EventList({ ctx, limit }: { ctx: Ctx; limit?: number }) {
  const { lang, c } = ctx;
  const list = limit ? events.slice(0, limit) : events;
  return (
    <ol className="space-y-4">
      {list.map((e, i) => {
        const d = fmtDate(e.date, lang);
        return (
          <li key={e.date} className="flex items-center gap-5 rounded-3xl bg-white p-4 shadow-sm ring-1 ring-deep/10">
            <time dateTime={e.date} className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-sun text-deep">
              <span className="font-display text-3xl font-bold leading-none">{d.day}</span>
              <span className="text-xs font-bold uppercase">{d.month}</span>
            </time>
            <div className="flex-1">
              {i === 0 ? <p className="text-xs font-bold uppercase tracking-widest text-coral">{c.eventsPage.next}</p> : null}
              <h3 className="font-display text-xl font-bold uppercase">{e.title[lang]}</h3>
              <p className="text-deep/75">
                {e.act} · {d.weekday}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function MenuView({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {menu.map((cat) => (
        <section key={cat.id} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-deep/10">
          <h2 className="font-display text-2xl font-bold uppercase text-teal">{cat.title[lang]}</h2>
          <ul className="mt-3 divide-y divide-deep/10">
            {cat.items.map((i) => (
              <li key={i.name.tr} className="flex items-baseline justify-between gap-4 py-3">
                <span>
                  <span className="font-semibold">{i.name[lang]}</span>
                  {i.note ? <span className="block text-sm text-deep/70">{i.note[lang]}</span> : null}
                </span>
                <span className="font-display text-lg font-bold">{formatTRY(i.price, lang)}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="text-sm text-deep/75 md:col-span-2">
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
        // Gerçek plaj videosu gelince: desktopSrc="/video/acilis-16x9.mp4"
        //                              mobileSrc="/video/acilis-9x16.mp4"
        heightClassName="min-h-[82svh]"
        fallbackClassName="bg-foam"
        // Fotoğraf aynalanır: şemsiye sıraları sağda kalsın, soldaki kart denizin üstüne otursun.
        backdrop={<Photo name="beach-aerial" alt="" priority position="18% 50%" className="-scale-x-100" />}
        aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
      >
        <Container className="w-full pb-16 pt-10">
          <div className="max-w-xl rounded-[2rem] bg-shell/90 p-7 shadow-xl backdrop-blur md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-teal">{c.hero.eyebrow}</p>
            <h1 className="mt-3 font-display text-4xl font-bold uppercase leading-[1.05] md:text-6xl">{c.hero.title}</h1>
            <p className="mt-4 text-lg text-deep/85">{c.hero.text}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={`/${lang}/sezlong-cabana`}>{c.hero.cta}</Button>
              <Button href={`/${lang}/etkinlikler`} ghost>
                {c.hero.secondary}
              </Button>
            </div>
          </div>
        </Container>
      </HeroVideo>

      <div className="bg-deep text-shell">
        <Container>
          <dl className="grid grid-cols-2 divide-shell/15 md:grid-cols-4 md:divide-x">
            {c.stats.map((s) => (
              <div key={s.label} className="px-6 py-7 text-center">
                <dd className="font-display text-3xl font-bold text-sun">{s.value}</dd>
                <dt className="text-sm uppercase tracking-widest text-shell/80">{s.label}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </div>

      <Container className="py-24">
        <Heading title={c.spots.title} lead={c.spots.lead} />
        <SpotCards ctx={ctx} />
        <p className="mt-5 text-sm text-deep/75">{c.spots.note}</p>
      </Container>

      <div className="bg-foam py-24">
        <Container className="grid gap-12 md:grid-cols-2">
          <div>
            <Heading title={c.eventsPage.title} lead={c.eventsPage.lead} />
            <EventList ctx={ctx} limit={3} />
            <div className="mt-6">
              <Button href={`/${lang}/etkinlikler`} ghost>
                {c.eventsPage.title}
              </Button>
            </div>
          </div>
          <PhotoTile name="sunset-party" label={c.eventsPage.title} badge={c.legal.render} position="50% 50%" sizes="(min-width: 768px) 40rem, 100vw" className="min-h-72 rounded-3xl md:mt-24" />
        </Container>
      </div>

      <Container className="grid gap-14 py-24 md:grid-cols-2">
        <RequestForm ctx={ctx} />
        <MapBlock site={siteConfig} labels={dict.map} />
      </Container>
    </>
  );
}

export const site = makeSite(content, home, [
  {
    slug: "sezlong-cabana",
    title: (c) => c.nav.items[0].label,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.spots.title} lead={ctx.c.spots.lead} />
        <Container className="space-y-16 py-14">
          <SpotCards ctx={ctx} />
          <p className="text-sm text-deep/75">{ctx.c.spots.note}</p>
          <div className="max-w-xl">
            <RequestForm ctx={ctx} />
          </div>
        </Container>
      </>
    ),
  },
  {
    slug: "menu",
    title: (c) => c.nav.items[1].label,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.menuPage.title} lead={ctx.c.menuPage.lead} />
        <Container className="py-14">
          <MenuView ctx={ctx} />
        </Container>
      </>
    ),
  },
  {
    slug: "etkinlikler",
    title: (c) => c.nav.items[2].label,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.eventsPage.title} lead={ctx.c.eventsPage.lead} />
        <Container className="max-w-3xl py-14">
          <EventList ctx={ctx} />
          <p className="mt-6 text-sm text-deep/75">{ctx.c.eventsPage.free}</p>
        </Container>
      </>
    ),
  },
  {
    slug: "kurallar",
    title: (c) => c.nav.items[3].label,
    render: ({ c }) => (
      <>
        <PageTop title={c.rules.title} lead={c.rules.lead} />
        <Container className="py-14">
          <ul className="grid gap-5 md:grid-cols-2">
            {c.rules.items.map((r, i) => (
              <li key={r.title} className="flex gap-4 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-deep/10">
                <span className="font-display text-3xl font-bold text-coral">{i + 1}</span>
                <div>
                  <h2 className="font-display text-xl font-bold uppercase">{r.title}</h2>
                  <p className="mt-1 text-deep/80">{r.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </>
    ),
  },
  {
    slug: "iletisim",
    title: (c) => c.nav.items[4].label,
    render: ({ dict, c }) => (
      <>
        <PageTop title={c.contact.title} lead={c.contact.lead} />
        <Container className="max-w-xl py-14">
          <MapBlock site={siteConfig} labels={dict.map} />
        </Container>
      </>
    ),
  },
]);
