import Link from "next/link";
import type { ReactNode } from "react";
import { HeroVideo } from "@/kit/components/HeroVideo";
import { LeadForm } from "@/kit/components/LeadForm";
import { MapBlock } from "@/kit/components/MapBlock";
import { siteConfig, tourismLicense } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { content, formatTRY, rooms, type Texts } from "./content";
import { Photo, type PhotoKey } from "./Photo";

type Ctx = PageCtx<Texts>;

// Köşesinde "Görseller temsilidir" etiketi olan fotoğraf karesi. Boyutu className verir (aspect-*).
function PhotoTile({
  name,
  label,
  badge,
  sizes,
  className = "",
}: {
  name: PhotoKey;
  label: string;
  badge?: string;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-ink ${className}`}>
      <Photo name={name} alt={label} sizes={sizes} />
      {badge ? <span className="absolute bottom-2 right-2 bg-ink/75 px-2 py-0.5 text-[11px] text-vellum">{badge}</span> : null}
    </div>
  );
}

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-4 ${className}`}>{children}</div>;
}

function Heading({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 className="font-display text-3xl font-bold md:text-4xl">{title}</h2>
      <div aria-hidden="true" className="rule-double mt-4 w-24" />
      {lead ? <p className="mt-4 text-lg text-sepia">{lead}</p> : null}
    </div>
  );
}

function PageTop({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="paper border-b border-brass/40">
      <Container className="py-14 text-center">
        <h1 className="font-display text-4xl font-bold md:text-5xl">{title}</h1>
        <div aria-hidden="true" className="rule-double mx-auto mt-5 w-28" />
        {lead ? <p className="mx-auto mt-4 max-w-2xl text-lg text-sepia">{lead}</p> : null}
      </Container>
    </div>
  );
}

function Button({ href, children, ghost = false }: { href: string; children: ReactNode; ghost?: boolean }) {
  return (
    <Link
      href={href}
      className={`inline-flex h-12 items-center px-8 text-sm font-semibold uppercase tracking-[0.2em] transition ${
        ghost ? "border border-vellum text-vellum hover:bg-vellum hover:text-ink" : "bg-burgundy text-vellum hover:bg-ink"
      }`}
    >
      {children}
    </Link>
  );
}

function RoomGrid({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  const t = c.rooms;
  return (
    <ul className="grid gap-8 md:grid-cols-2">
      {rooms.map((r) => (
        <li key={r.key} className="paper border border-stone p-3">
          <PhotoTile
            name={r.photo}
            label={t.names[r.key].name}
            badge={c.legal.render}
            sizes="(min-width: 768px) 36rem, 100vw"
            className="aspect-[16/10]"
          />
          <div className="p-4">
            <h3 className="font-display text-2xl font-bold">{t.names[r.key].name}</h3>
            <p className="mt-2 text-sepia">{t.names[r.key].text}</p>
            <p className="mt-3 text-sm text-sepia">
              {r.size} m² · {r.guests} {t.guests}
            </p>
            <p className="mt-3 text-xs uppercase tracking-widest text-sepia">{t.from}</p>
            <p className="font-display text-2xl text-burgundy">
              {formatTRY(r.price, lang)} <span className="text-base text-sepia">/ {t.perNight}</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Timeline({ t }: { t: Texts["story"] }) {
  return (
    <ol className="relative mx-auto max-w-3xl space-y-10 border-l-2 border-brass pl-8">
      {t.timeline.map((e) => (
        <li key={e.year} className="relative">
          <span aria-hidden="true" className="absolute -left-[2.55rem] top-1 h-4 w-4 rotate-45 border-2 border-brass bg-parchment" />
          <p className="font-display text-3xl font-bold text-burgundy">{e.year}</p>
          <h3 className="font-display text-xl">{e.title}</h3>
          <p className="mt-1 text-sepia">{e.text}</p>
        </li>
      ))}
    </ol>
  );
}

function BookingForm({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  const b = c.booking;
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
          { name: "kişi sayısı", label: b.guests, type: "number", min: 1, max: 4, required: true },
          { name: "oda tipi", label: b.room, type: "select", options: b.rooms },
        ]}
        classes={{
          title: "font-display text-2xl font-bold",
          label: "block text-sm uppercase tracking-wider text-sepia",
          input: "mt-1 w-full border border-sepia/50 bg-vellum px-4 py-3 text-base normal-case tracking-normal",
          button: "h-12 w-full bg-burgundy px-6 text-sm font-semibold uppercase tracking-[0.2em] text-vellum hover:bg-ink disabled:opacity-60",
          form: "space-y-5",
        }}
      />
      <p className="mt-4 text-sm text-sepia">{b.note}</p>
    </div>
  );
}

function home(ctx: Ctx) {
  const { lang, dict, c } = ctx;
  return (
    <>
      <HeroVideo
        // Gerçek avlu videosu gelince: desktopSrc="/video/acilis-16x9.mp4"
        //                              mobileSrc="/video/acilis-9x16.mp4"
        heightClassName="min-h-[82svh]"
        fallbackClassName="bg-ink"
        backdrop={<Photo name="courtyard-lanterns" alt="" priority position="50% 38%" />}
        aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
      >
        {/* Fenerler fotoğrafın ortasında parlıyor: telefonda alttan, geniş ekranda soldan koyulaştırılır, yazı okunur kalır. */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/65 to-ink/45 md:bg-gradient-to-r md:from-ink/90 md:via-ink/60 md:via-45% md:to-ink/15" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 hidden bg-gradient-to-t from-ink/60 to-transparent to-50% md:block" />
        <Container className="w-full pb-20 text-vellum">
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-brass">{c.hero.eyebrow}</p>
          <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight md:text-6xl">{c.hero.title}</h1>
          <p className="mt-5 max-w-xl text-lg text-vellum/90">{c.hero.text}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href={`/${lang}/iletisim`}>{c.hero.cta}</Button>
            <Button href={`/${lang}/hikaye`} ghost>
              {c.hero.secondary}
            </Button>
          </div>
        </Container>
      </HeroVideo>

      <Container className="grid gap-10 py-24 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="font-display text-3xl font-bold md:text-4xl">{c.intro.title}</h2>
          <div aria-hidden="true" className="rule-double mt-4 w-24" />
          <p className="mt-5 text-lg text-sepia">{c.intro.text}</p>
        </div>
        <PhotoTile
          name="konak"
          label={c.intro.title}
          badge={c.legal.render}
          sizes="(min-width: 768px) 36rem, 100vw"
          className="aspect-[4/3]"
        />
      </Container>

      <Container className="pb-24">
        <Heading title={c.rooms.title} lead={c.rooms.lead} />
        <RoomGrid ctx={ctx} />
        <p className="mt-6 text-sm text-sepia">{c.rooms.note}</p>
      </Container>

      <Container className="pb-24">
        <Heading title={c.story.title} lead={c.story.lead} />
        <Timeline t={c.story} />
      </Container>

      <Container className="grid gap-14 pb-4 md:grid-cols-2">
        <BookingForm ctx={ctx} />
        <MapBlock site={siteConfig} labels={dict.map} />
      </Container>
    </>
  );
}

export const site = makeSite(content, home, [
  {
    slug: "hikaye",
    title: (c) => c.nav.items[0].label,
    render: ({ c }) => (
      <>
        <PageTop title={c.story.title} lead={c.story.lead} />
        <Container className="py-16">
          <Timeline t={c.story} />
          <p className="mx-auto mt-12 max-w-3xl text-sm italic text-sepia">{c.story.note}</p>
        </Container>
      </>
    ),
  },
  {
    slug: "odalar",
    title: (c) => c.nav.items[1].label,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.rooms.title} lead={ctx.c.rooms.lead} />
        <Container className="py-16">
          <RoomGrid ctx={ctx} />
          <p className="mt-6 text-sm text-sepia">{ctx.c.rooms.note}</p>
        </Container>
      </>
    ),
  },
  {
    slug: "avlu-restoran",
    title: (c) => c.nav.items[2].label,
    render: ({ c }) => (
      <>
        <PageTop title={c.dining.title} lead={c.dining.lead} />
        <Container className="grid gap-12 py-16 md:grid-cols-[1.2fr_1fr]">
          <ul className="space-y-8">
            {c.dining.items.map((d) => (
              <li key={d.title} className="border-l-2 border-brass pl-6">
                <h2 className="font-display text-2xl font-bold">{d.title}</h2>
                <p className="mt-1 text-lg text-sepia">{d.text}</p>
              </li>
            ))}
          </ul>
          <div className="space-y-6">
            <PhotoTile
              name="breakfast"
              label={c.dining.items[0].title}
              badge={c.legal.render}
              sizes="(min-width: 768px) 28rem, 100vw"
              className="aspect-[4/3]"
            />
            <ul className="space-y-2 text-sepia">
              {c.dining.hours.map((h) => (
                <li key={h}>· {h}</li>
              ))}
            </ul>
          </div>
        </Container>
      </>
    ),
  },
  {
    slug: "iletisim",
    title: (c) => c.nav.items[3].label,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.contact.title} lead={ctx.c.contact.lead} />
        <Container className="grid gap-14 py-16 md:grid-cols-2">
          <BookingForm ctx={ctx} />
          <div className="space-y-6">
            <MapBlock site={siteConfig} labels={ctx.dict.map} />
            <p className="text-sm text-sepia">{tourismLicense}</p>
          </div>
        </Container>
      </>
    ),
  },
]);
