import Link from "next/link";
import type { ReactNode } from "react";
import { HeroVideo } from "@/kit/components/HeroVideo";
import { LeadForm } from "@/kit/components/LeadForm";
import { MapBlock } from "@/kit/components/MapBlock";
import { siteConfig, tourismLicense } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { ArtTile, BayScene } from "./Art";
import { content, formatTRY, rooms, type Texts } from "./content";

type Ctx = PageCtx<Texts>;

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-4 ${className}`}>{children}</div>;
}

function Heading({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 className="font-display text-4xl italic md:text-5xl">{title}</h2>
      {lead ? <p className="mt-3 text-lg text-soft">{lead}</p> : null}
    </div>
  );
}

function PageTop({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="bg-sand">
      <Container className="py-16 md:py-20">
        <h1 className="font-display text-5xl italic md:text-6xl">{title}</h1>
        {lead ? <p className="mt-4 max-w-2xl text-lg text-soft">{lead}</p> : null}
      </Container>
    </div>
  );
}

function Button({ href, children, ghost = false }: { href: string; children: ReactNode; ghost?: boolean }) {
  return (
    <Link
      href={href}
      className={`inline-flex h-12 items-center rounded-full px-8 text-base font-medium transition ${
        ghost ? "border border-ink/40 hover:bg-ink hover:text-stone" : "bg-bougain text-stone hover:bg-bougain-dark"
      }`}
    >
      {children}
    </Link>
  );
}

function RoomList({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  const t = c.rooms;
  return (
    <ul className="space-y-14">
      {rooms.map((r, i) => (
        <li key={r.key} className="grid items-center gap-8 md:grid-cols-2">
          <ArtTile variant={r.variant} label={t.names[r.key].name} badge={c.legal.render} className={`aspect-[4/3] rounded-2xl ${i % 2 ? "md:order-2" : ""}`} />
          <div>
            <h3 className="font-display text-3xl italic">{t.names[r.key].name}</h3>
            <p className="mt-2 text-lg text-soft">{t.names[r.key].text}</p>
            <p className="mt-4 text-sm text-soft">
              {r.size} {t.size} · {r.guests} {t.guests}
            </p>
            <p className="mt-4 text-xs uppercase tracking-widest text-soft">{t.from}</p>
            <p className="font-display text-3xl text-sea-dark">{formatTRY(r.price, lang)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function BookingForm({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  const b = c.booking;
  // Otelin kendi rezervasyon motoru varsa (NEXT_PUBLIC_BOOKING_URL) gömülür, yoksa talep formu çıkar.
  const engine = process.env.NEXT_PUBLIC_BOOKING_URL;
  if (engine && /^https:\/\//.test(engine)) {
    return (
      <iframe
        src={engine}
        title={b.title}
        loading="lazy"
        className="h-[720px] w-full rounded-2xl border border-sand"
      />
    );
  }
  return (
    <div>
      <LeadForm
        locale={lang}
        sector={siteConfig.sector}
        kind="müsaitlik"
        title={b.formTitle}
        submitLabel={b.submit}
        labels={dict.form}
        extra={[
          { name: "giriş", label: b.checkIn, type: "date", required: true },
          { name: "çıkış", label: b.checkOut, type: "date", required: true },
          { name: "kişi sayısı", label: b.guests, type: "number", min: 1, max: 6, required: true },
          { name: "oda tipi", label: b.room, type: "select", options: b.rooms },
        ]}
        classes={{
          title: "font-display text-3xl italic",
          label: "block text-sm text-soft",
          input: "mt-1 w-full rounded-xl border border-ink/25 bg-white px-4 py-3 text-base",
          button: "h-12 w-full rounded-full bg-bougain px-6 font-medium text-stone hover:bg-bougain-dark disabled:opacity-60",
          form: "space-y-5",
        }}
      />
      <p className="mt-4 text-sm text-soft">{b.note}</p>
    </div>
  );
}

function DirectBand({ c }: { c: Texts }) {
  return (
    <div className="rounded-3xl bg-sea-dark p-8 text-stone md:p-10">
      <h2 className="font-display text-3xl italic">{c.direct.title}</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {c.direct.items.map((item) => (
          <li key={item} className="flex gap-3">
            <span aria-hidden="true">✓</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function home(ctx: Ctx) {
  const { lang, dict, c } = ctx;
  return (
    <>
      <HeroVideo
        // Gerçek koy drone videosu gelince: desktopSrc="/video/acilis-16x9.mp4"
        //                                   mobileSrc="/video/acilis-9x16.mp4"
        heightClassName="min-h-[80svh]"
        fallbackClassName="bg-sand"
        backdrop={<BayScene />}
        aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
      >
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-stone/90 via-stone/50 to-transparent" />
        <Container className="w-full pb-20">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-bougain-dark">{c.hero.eyebrow}</p>
          <h1 className="max-w-2xl font-display text-5xl italic leading-[1.08] md:text-7xl">{c.hero.title}</h1>
          <p className="mt-6 max-w-lg text-lg text-ink/80">{c.hero.text}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href={`/${lang}/rezervasyon`}>{c.hero.cta}</Button>
            <Button href={`/${lang}/odalar`} ghost>
              {c.hero.secondary}
            </Button>
          </div>
        </Container>
      </HeroVideo>

      <Container className="py-14">
        <DirectBand c={c} />
      </Container>

      <Container className="grid gap-10 pb-24 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="font-display text-4xl italic md:text-5xl">{c.intro.title}</h2>
          <p className="mt-5 text-xl text-soft">{c.intro.text}</p>
        </div>
        <ArtTile variant="pool" label={c.gallery.items[2].caption} badge={c.legal.render} className="aspect-[4/3] rounded-2xl" />
      </Container>

      <Container className="pb-24">
        <Heading title={c.rooms.title} lead={c.rooms.lead} />
        <ul className="grid gap-6 md:grid-cols-3">
          {rooms.slice(0, 3).map((r) => (
            <li key={r.key}>
              <ArtTile variant={r.variant} label={c.rooms.names[r.key].name} badge={c.legal.render} className="aspect-[4/3] rounded-2xl" />
              <h3 className="mt-4 font-display text-2xl italic">{c.rooms.names[r.key].name}</h3>
              <p className="text-soft">
                {formatTRY(r.price, lang)} / {c.rooms.perNight}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Button href={`/${lang}/odalar`} ghost>
            {c.rooms.title}
          </Button>
        </div>
      </Container>

      <Container className="pb-24">
        <ul className="grid gap-3 sm:grid-cols-3">
          {c.gallery.items.slice(2, 5).map((g) => (
            <li key={g.caption}>
              <ArtTile variant={g.variant} label={g.caption} badge={c.legal.render} className="aspect-square rounded-2xl" />
            </li>
          ))}
        </ul>
      </Container>

      <Container className="grid gap-14 md:grid-cols-2">
        <BookingForm ctx={ctx} />
        <MapBlock site={siteConfig} labels={dict.map} />
      </Container>
    </>
  );
}

export const site = makeSite(content, home, [
  {
    slug: "odalar",
    title: (c) => c.nav.items[0].label,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.rooms.title} lead={ctx.c.rooms.lead} />
        <Container className="py-16">
          <RoomList ctx={ctx} />
          <p className="mt-12 text-sm text-soft">
            {ctx.c.rooms.note} {ctx.c.rooms.times}.
          </p>
        </Container>
      </>
    ),
  },
  {
    slug: "restoran-spa",
    title: (c) => c.nav.items[1].label,
    render: ({ c }) => (
      <>
        <PageTop title={c.dining.title} lead={c.dining.lead} />
        <Container className="space-y-20 py-16">
          <section className="grid items-center gap-10 md:grid-cols-2">
            <ArtTile variant="breakfast" label={c.dining.restaurantTitle} badge={c.legal.render} className="aspect-[4/3] rounded-2xl" />
            <div>
              <h2 className="font-display text-4xl italic">{c.dining.restaurantTitle}</h2>
              <p className="mt-4 text-lg text-soft">{c.dining.restaurantText}</p>
            </div>
          </section>
          <section className="grid items-center gap-10 md:grid-cols-2">
            <div className="md:order-1">
              <h2 className="font-display text-4xl italic">{c.dining.spaTitle}</h2>
              <p className="mt-4 text-lg text-soft">{c.dining.spaText}</p>
              <ul className="mt-5 grid grid-cols-2 gap-2 text-soft">
                {c.dining.spaItems.map((s) => (
                  <li key={s}>· {s}</li>
                ))}
              </ul>
            </div>
            <ArtTile variant="spa" label={c.dining.spaTitle} badge={c.legal.render} className="aspect-[4/3] rounded-2xl md:order-2" />
          </section>
          <ul className="flex flex-wrap gap-3">
            {c.dining.hours.map((h) => (
              <li key={h} className="rounded-full bg-sand px-5 py-2 text-sm">
                {h}
              </li>
            ))}
          </ul>
        </Container>
      </>
    ),
  },
  {
    slug: "cevre",
    title: (c) => c.nav.items[2].label,
    render: ({ c }) => (
      <>
        <PageTop title={c.guide.title} lead={c.guide.lead} />
        <Container className="max-w-3xl py-16">
          <ul className="divide-y divide-sand border-y border-sand">
            {c.guide.items.map((g) => (
              <li key={g.place} className="grid gap-1 py-6 md:grid-cols-[1fr_auto]">
                <div>
                  <h2 className="font-display text-2xl italic">{g.place}</h2>
                  <p className="text-soft">{g.text}</p>
                </div>
                <p className="self-start rounded-full bg-sand px-4 py-1 text-sm">{g.time}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-soft">{c.guide.note}</p>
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
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.gallery.items.map((g) => (
              <li key={g.caption}>
                <ArtTile variant={g.variant} label={g.caption} badge={c.legal.render} className="aspect-[4/3] rounded-2xl" />
                <p className="mt-2 text-sm text-soft">{g.caption}</p>
              </li>
            ))}
          </ul>
        </Container>
      </>
    ),
  },
  {
    slug: "rezervasyon",
    title: (c) => c.nav.items[4].label,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.booking.title} lead={ctx.c.booking.lead} />
        <Container className="space-y-12 py-16">
          <DirectBand c={ctx.c} />
          <div className="max-w-xl">
            <BookingForm ctx={ctx} />
          </div>
        </Container>
      </>
    ),
  },
  {
    slug: "iletisim",
    title: (c) => c.nav.items[5].label,
    render: ({ dict, c }) => (
      <>
        <PageTop title={c.contact.title} lead={c.contact.lead} />
        <Container className="max-w-xl space-y-6 py-16">
          <MapBlock site={siteConfig} labels={dict.map} />
          <p className="text-sm text-soft">{tourismLicense}</p>
        </Container>
      </>
    ),
  },
]);
