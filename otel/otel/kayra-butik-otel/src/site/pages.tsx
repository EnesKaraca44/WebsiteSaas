import Link from "next/link";
import type { ReactNode } from "react";
import { HeroVideo } from "@/kit/components/HeroVideo";
import { LeadForm } from "@/kit/components/LeadForm";
import { MapBlock } from "@/kit/components/MapBlock";
import { siteConfig, tourismLicense } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { content, formatTRY, rooms, type RoomKey, type Texts } from "./content";
import { Photo, type PhotoKey } from "./Photo";
import { PrefillFromQuery, QuickBook } from "./QuickBook";

type Ctx = PageCtx<Texts>;

// Dikey çekilmiş fotoğraflar: galeride uzun kutuya konur.
const portrait: PhotoKey[] = ["tas-kemer", "teras", "kahvalti", "aksam-masasi", "oda-begonvil", "oda-bahce", "tas-oda"];

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[88rem] px-4 md:px-8 ${className}`}>{children}</div>;
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] ${light ? "text-stone/80" : "text-sea"}`}>
      <span aria-hidden="true" className="h-px w-8 bg-bougain" />
      {children}
    </p>
  );
}

function SectionHead({
  eyebrow,
  title,
  lead,
  action,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight md:text-6xl">{title}</h2>
        {lead ? <p className="mt-4 text-lg text-soft">{lead}</p> : null}
      </div>
      {action}
    </div>
  );
}

function ArrowLink({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 border-b pb-1 text-[13px] font-medium uppercase tracking-[0.2em] transition ${
        light ? "border-stone/40 hover:border-stone" : "border-ink/30 hover:border-ink"
      }`}
    >
      {children}
      <span aria-hidden="true" className="transition group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}

function Button({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return (
    <Link
      href={href}
      className={`inline-flex h-14 items-center rounded-full px-9 text-[13px] font-medium uppercase tracking-[0.2em] transition ${
        light ? "bg-stone text-ink hover:bg-white" : "bg-ink text-stone hover:bg-sea-dark"
      }`}
    >
      {children}
    </Link>
  );
}

// İç sayfaların üstü: çerçeveli fotoğraf, altta başlık.
function PageHero({ eyebrow, title, lead, photo, position }: { eyebrow: string; title: string; lead?: string; photo: PhotoKey; position?: string }) {
  return (
    <section className="px-3 pt-3 md:px-4 md:pt-4">
      <div className="relative isolate flex min-h-[52svh] items-end overflow-hidden rounded-[1.75rem] bg-ink md:min-h-[60svh]">
        <Photo name={photo} alt="" priority position={position} className="-z-20" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/0" />
        <Container className="w-full pb-12 pt-32 text-stone md:pb-16">
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.02] tracking-tight md:text-7xl">{title}</h1>
          {lead ? <p className="mt-5 max-w-xl text-lg text-stone/85">{lead}</p> : null}
        </Container>
      </div>
    </section>
  );
}

const perkIcons = [
  // fiyat etiketi
  <path key="a" d="M3 12V4h8l9 9-8 8-9-9Zm4.5-4.5h.01" />,
  // fincan
  <path key="b" d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Zm12 1h1.5a2.5 2.5 0 0 1 0 5H16M8 3v3m4-3v3" />,
  // saat
  <path key="c" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4l3 2" />,
  // hediye
  <path key="d" d="M4 11h16v9H4v-9Zm-1-4h18v4H3V7Zm9 0v13M12 7c-1.5-3-5-3-5-.5S12 7 12 7Zm0 0c1.5-3 5-3 5-.5S12 7 12 7Z" />,
];

function DirectPerks({ c, dark = false }: { c: Texts; dark?: boolean }) {
  return (
    <div className={`grid gap-8 md:grid-cols-[minmax(0,14rem)_1fr] md:items-center ${dark ? "text-stone" : ""}`}>
      <p className={`font-display text-2xl leading-snug italic ${dark ? "" : "text-ink"}`}>{c.direct.title}</p>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {c.direct.items.map((item, i) => (
          <li key={item} className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border ${dark ? "border-stone/25" : "border-ink/15 bg-shell"}`}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                {perkIcons[i % perkIcons.length]}
              </svg>
            </span>
            <span className={dark ? "text-stone/85" : "text-ink/85"}>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RoomMeta({ ctx, room }: { ctx: Ctx; room: (typeof rooms)[number] }) {
  const t = ctx.c.rooms;
  return (
    <p className="text-[12px] uppercase tracking-[0.2em] text-soft">
      {room.size} {t.size} · {room.guests} {t.guests}
    </p>
  );
}

function roomHref(ctx: Ctx, key: RoomKey) {
  const i = rooms.findIndex((r) => r.key === key);
  const name = ctx.c.booking.rooms[i] ?? "";
  return `/${ctx.lang}/rezervasyon?oda=${encodeURIComponent(name)}#talep`;
}

function RoomCarousel({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  return (
    <div>
      <ul className="snap-row -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 pb-6 md:-mx-8 md:scroll-px-8 md:gap-6 md:px-8">
        {rooms.map((r) => (
          <li key={r.key} className="w-[80%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]">
            <Link href={roomHref(ctx, r.key)} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-sand">
                <Photo
                  name={r.photo}
                  alt={c.rooms.names[r.key].name}
                  position={r.position}
                  sizes="(min-width: 1024px) 28rem, (min-width: 640px) 46vw, 80vw"
                  className="transition duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-stone/90 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-ink backdrop-blur">
                  {formatTRY(r.price, lang)} / {c.rooms.perNight}
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl tracking-tight md:text-3xl">{c.rooms.names[r.key].name}</h3>
              <p className="mt-1 text-soft">{c.rooms.names[r.key].text}</p>
              <div className="mt-3">
                <RoomMeta ctx={ctx} room={r} />
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[12px] uppercase tracking-[0.2em] text-soft lg:hidden">{c.rooms.swipe} →</p>
    </div>
  );
}

function RoomRows({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  const t = c.rooms;
  return (
    <ul className="space-y-24 md:space-y-32">
      {rooms.map((r, i) => (
        <li key={r.key} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className={`relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-sand lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
            <Photo name={r.photo} alt={t.names[r.key].name} position={r.position} sizes="(min-width: 1024px) 50rem, 100vw" />
          </div>
          <div className="lg:col-span-5">
            <p className="font-display text-sm italic text-sea">0{i + 1}</p>
            <h2 className="mt-2 font-display text-4xl tracking-tight md:text-5xl">{t.names[r.key].name}</h2>
            <p className="mt-4 text-lg text-soft">{t.names[r.key].text}</p>
            <div className="mt-5">
              <RoomMeta ctx={ctx} room={r} />
            </div>
            <ul className="mt-6 flex flex-wrap gap-2">
              {t.names[r.key].features.map((f) => (
                <li key={f} className="rounded-full border border-ink/15 px-4 py-1.5 text-sm">
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-ink/10 pt-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-soft">{t.from}</p>
                <p className="mt-1 font-display text-4xl text-sea-dark">{formatTRY(r.price, lang)}</p>
              </div>
              <ArrowLink href={roomHref(ctx, r.key)}>{t.ask}</ArrowLink>
            </div>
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
    return <iframe src={engine} title={b.title} loading="lazy" className="h-[720px] w-full rounded-2xl border border-sand" />;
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
          { name: "kişi sayısı", label: b.guests, type: "number", min: 1, max: 6, required: true, defaultValue: "2" },
          { name: "oda tipi", label: b.room, type: "select", options: b.rooms },
        ]}
        classes={{
          title: "font-display text-3xl tracking-tight md:text-4xl",
          label: "block text-[11px] font-medium uppercase tracking-[0.22em] text-soft",
          input:
            "mt-2 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-base normal-case tracking-normal text-ink outline-none transition focus:border-sea [color-scheme:light]",
          button:
            "h-14 w-full rounded-full bg-ink px-6 text-[13px] font-medium uppercase tracking-[0.2em] text-stone transition hover:bg-sea-dark disabled:opacity-60",
          form: "grid gap-5 sm:grid-cols-2 [&>h2]:sm:col-span-2 [&>label:nth-of-type(1)]:sm:col-span-2 [&>label:nth-of-type(2)]:sm:col-span-2 [&>label:has(textarea)]:sm:col-span-2 [&>label:has([type=checkbox])]:sm:col-span-2 [&>label:has([type=checkbox])]:normal-case [&>label:has([type=checkbox])]:tracking-normal [&>label:has([type=checkbox])]:text-sm [&>button]:sm:col-span-2 [&>p]:sm:col-span-2",
          status: "text-sm text-sea-dark",
        }}
      />
      <p className="mt-5 text-sm text-soft">{b.note}</p>
    </div>
  );
}

function ContactCard({ ctx }: { ctx: Ctx }) {
  const { dict, c } = ctx;
  return (
    <div className="space-y-8">
      <div className="[&_a]:rounded-full [&_a]:border-ink/25 [&_a]:px-6 [&_a]:text-[12px] [&_a]:font-medium [&_a]:uppercase [&_a]:tracking-[0.2em] [&_h3]:mb-1 [&_h3]:text-[11px] [&_h3]:font-medium [&_h3]:uppercase [&_h3]:tracking-[0.28em] [&_h3]:text-soft [&>div]:space-y-6 [&>div]:text-base">
        <MapBlock site={siteConfig} labels={dict.map} />
      </div>
      <dl className="grid gap-6 border-t border-ink/10 pt-8">
        <div>
          <dt className="text-[11px] font-medium uppercase tracking-[0.28em] text-soft">{c.contact.phone}</dt>
          <dd className="mt-1">
            <a href={`tel:${siteConfig.phone}`} className="hover:text-sea">
              {siteConfig.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-medium uppercase tracking-[0.28em] text-soft">{c.contact.email}</dt>
          <dd className="mt-1 [overflow-wrap:anywhere]">
            <a href={`mailto:${siteConfig.email}`} className="hover:text-sea">
              {siteConfig.email}
            </a>
          </dd>
        </div>
      </dl>
      <p className="text-soft">{c.contact.reception}</p>
    </div>
  );
}

function home(ctx: Ctx) {
  const { lang, dict, c } = ctx;
  const b = c.booking;
  const g = c.gallery.items;
  const pick = (photo: PhotoKey) => g.find((x) => x.photo === photo)!;
  return (
    <>
      {/* 1. Açılış: çerçeveli koy fotoğrafı, başlık ve hızlı müsaitlik çubuğu */}
      <div className="px-3 pt-3 md:px-4 md:pt-4">
        <HeroVideo
          // Gerçek koy drone videosu gelince: desktopSrc="/video/acilis-16x9.mp4"
          //                                   mobileSrc="/video/acilis-9x16.mp4"
          className="rounded-[1.75rem]"
          heightClassName="min-h-[calc(100svh-72px-1.5rem)]"
          fallbackClassName="bg-ink"
          aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
          backdrop={
            <>
              <Photo name="koy-gunbatimi" alt="" priority position="50% 62%" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/5" />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/45 to-transparent" />
            </>
          }
        >
          <Container className="w-full pb-6 pt-28 text-stone md:pb-10">
            <Eyebrow light>{c.hero.eyebrow}</Eyebrow>
            <h1 className="mt-6 max-w-4xl font-display text-[2.9rem] leading-[1.02] tracking-tight [font-variation-settings:'SOFT'_50] sm:text-6xl md:text-7xl xl:text-[5.6rem]">
              {c.hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-stone/85 md:text-xl">{c.hero.text}</p>
            <div className="mt-10 max-w-4xl">
              <QuickBook lang={lang} labels={{ checkIn: b.checkIn, checkOut: b.checkOut, guests: b.guests, submit: c.hero.cta }} />
            </div>
            <div className="mt-6 hidden md:block">
              <ArrowLink href={`/${lang}/odalar`} light>
                {c.hero.secondary}
              </ArrowLink>
            </div>
          </Container>
        </HeroVideo>
      </div>

      {/* 2. Direkt rezervasyon avantajları */}
      <Container className="py-14 md:py-16">
        <DirectPerks c={c} />
      </Container>

      {/* 3. Hikâye: kolaj ve kısa rakamlar */}
      <Container className="grid gap-16 border-t border-ink/10 pt-20 pb-28 md:pt-28 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:pt-10">
          <Eyebrow>{c.intro.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-display text-5xl italic leading-[1.02] tracking-tight md:text-7xl">{c.intro.title}</h2>
          <p className="mt-8 text-xl leading-relaxed text-ink/80">{c.intro.text}</p>
          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-ink/10 pt-8">
            {c.stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-display text-4xl tracking-tight text-sea-dark md:text-5xl">{s.value}</span>
                  <span className="mt-2 block text-sm leading-snug text-soft">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative lg:col-span-7">
          <div className="relative ml-auto aspect-[4/5] w-[82%] overflow-hidden rounded-[1.5rem] bg-sand md:w-[74%]">
            <Photo name="tas-kemer" alt={pick("tas-kemer").caption} sizes="(min-width: 1024px) 36rem, 80vw" />
          </div>
          <div className="absolute -bottom-10 left-0 aspect-square w-[46%] overflow-hidden rounded-[1.5rem] border-[10px] border-stone bg-sand md:w-[40%]">
            <Photo name="begonvil" alt={pick("begonvil").caption} sizes="(min-width: 1024px) 20rem, 46vw" position="70% 50%" />
          </div>
        </div>
      </Container>

      {/* 4. Odalar: kaydırılabilir kartlar */}
      <section className="bg-shell py-24 md:py-32">
        <Container>
          <SectionHead
            eyebrow={c.rooms.eyebrow}
            title={c.rooms.title}
            lead={c.rooms.lead}
            action={<ArrowLink href={`/${lang}/odalar`}>{c.rooms.all}</ArrowLink>}
          />
          <RoomCarousel ctx={ctx} />
        </Container>
      </section>

      {/* 5. Kahvaltı, restoran, hamam */}
      <Container className="py-24 md:py-32">
        <SectionHead
          eyebrow={c.dining.eyebrow}
          title={c.dining.title}
          lead={c.dining.lead}
          action={<ArrowLink href={`/${lang}/restoran-spa`}>{c.dining.more}</ArrowLink>}
        />
        <ul className="grid gap-5 md:grid-cols-3">
          {(
            [
              { photo: "kahvalti", title: c.dining.breakfastTitle, text: c.dining.breakfastText, hours: c.dining.hours[0], position: "50% 40%" },
              { photo: "aksam-masasi", title: c.dining.restaurantTitle, text: c.dining.restaurantText, hours: c.dining.hours[1], position: "50% 70%" },
              { photo: "hamam", title: c.dining.spaTitle, text: c.dining.spaText, hours: c.dining.hours[2], position: "50% 50%" },
            ] as const
          ).map((d) => (
            <li key={d.title}>
              <Link href={`/${lang}/restoran-spa`} className="group relative isolate flex aspect-[3/4] items-end overflow-hidden rounded-[1.5rem] bg-ink text-stone">
                <Photo
                  name={d.photo}
                  alt=""
                  position={d.position}
                  sizes="(min-width: 768px) 30rem, 100vw"
                  className="-z-20 transition duration-700 group-hover:scale-[1.05]"
                />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
                <div className="p-7">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-stone/70">{d.hours}</p>
                  <h3 className="mt-2 font-display text-3xl tracking-tight">{d.title}</h3>
                  <p className="mt-2 text-stone/80">{d.text}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>

      {/* 6. Galeri mozaiği */}
      <Container className="pb-24 md:pb-32">
        <SectionHead
          eyebrow={c.gallery.eyebrow}
          title={c.gallery.title}
          action={<ArrowLink href={`/${lang}/galeri`}>{c.gallery.more}</ArrowLink>}
        />
        <div className="grid gap-4 md:h-[640px] md:grid-cols-3">
          {(
            [
              { photo: "havuz", caption: pick("havuz").caption, cls: "aspect-[4/3] md:col-span-2 md:aspect-auto", sizes: "(min-width: 768px) 58rem, 100vw", position: "50% 60%" },
              { photo: "tas-oda", caption: c.dining.spaTitle, cls: "aspect-[4/5] md:aspect-auto", sizes: "(min-width: 768px) 29rem, 100vw", position: "50% 40%" },
            ] as const
          ).map((p) => (
            <figure key={p.photo} className={`group relative overflow-hidden rounded-[1.25rem] bg-sand ${p.cls}`}>
              <Photo name={p.photo} alt={p.caption} sizes={p.sizes} position={p.position} className="transition duration-700 group-hover:scale-[1.04]" />
              <figcaption className="absolute bottom-4 left-4 rounded-full bg-stone/90 px-4 py-1.5 text-sm text-ink backdrop-blur">{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      </Container>

      {/* 7. Çevre: deniz mavisi blok */}
      <Container className="pb-24 md:pb-32">
        <div className="grid overflow-hidden rounded-[1.75rem] bg-sea-dark text-stone lg:grid-cols-2">
          <div className="relative min-h-[320px] lg:min-h-[560px]">
            <Photo name="koy-havadan" alt={pick("koy-havadan").caption} sizes="(min-width: 1024px) 44rem, 100vw" />
          </div>
          <div className="p-8 md:p-14">
            <Eyebrow light>{c.guide.eyebrow}</Eyebrow>
            <h2 className="mt-5 font-display text-4xl tracking-tight md:text-5xl">{c.guide.title}</h2>
            <p className="mt-4 text-lg text-stone/75">{c.guide.lead}</p>
            <ul className="mt-8 divide-y divide-stone/15 border-y border-stone/15">
              {c.guide.items.slice(0, 4).map((p) => (
                <li key={p.place} className="flex items-baseline justify-between gap-6 py-4">
                  <span className="font-display text-xl">{p.place}</span>
                  <span className="shrink-0 text-[12px] uppercase tracking-[0.2em] text-stone/65">{p.time}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ArrowLink href={`/${lang}/cevre`} light>
                {c.guide.more}
              </ArrowLink>
            </div>
          </div>
        </div>
      </Container>

      {/* 8. Kapanış: gün batımı ve çağrı */}
      <section className="px-3 md:px-4">
        <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-ink text-stone">
          <Photo name="gumusluk-aksam" alt="" sizes="100vw" position="50% 55%" className="-z-20" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/45" />
          <Container className="flex min-h-[62svh] flex-col items-center justify-center py-24 text-center">
            <h2 className="max-w-3xl font-display text-4xl italic leading-[1.05] tracking-tight md:text-7xl">{c.closing.title}</h2>
            <p className="mt-6 max-w-lg text-lg text-stone/85">{c.closing.text}</p>
            <div className="mt-10">
              <Button href={`/${lang}/rezervasyon`} light>
                {c.closing.cta}
              </Button>
            </div>
          </Container>
        </div>
      </section>
      <div className="h-24 md:h-32" />
    </>
  );
}

export const site = makeSite(content, home, [
  {
    slug: "odalar",
    title: (c) => c.nav.items[0].label,
    render: (ctx) => (
      <>
        <PageHero eyebrow={ctx.c.rooms.eyebrow} title={ctx.c.rooms.title} lead={ctx.c.rooms.lead} photo="oda-deniz" position="60% 55%" />
        <Container className="py-24 md:py-32">
          <RoomRows ctx={ctx} />
          <p className="mt-20 border-t border-ink/10 pt-8 text-sm text-soft">
            {ctx.c.rooms.note} {ctx.c.rooms.times}.
          </p>
        </Container>
        <section className="bg-ink py-16">
          <Container>
            <DirectPerks c={ctx.c} dark />
          </Container>
        </section>
        <div className="h-24" />
      </>
    ),
  },
  {
    slug: "restoran-spa",
    title: (c) => c.nav.items[1].label,
    render: ({ c }) => (
      <>
        <PageHero eyebrow={c.dining.eyebrow} title={c.dining.title} lead={c.dining.lead} photo="havuz" position="50% 65%" />
        <Container className="space-y-28 py-24 md:space-y-36 md:py-32">
          <section className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-sand lg:col-span-6">
              <Photo name="aksam-masasi" alt={c.dining.restaurantTitle} sizes="(min-width: 1024px) 40rem, 100vw" position="50% 70%" />
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="text-[11px] uppercase tracking-[0.24em] text-soft">{c.dining.hours[1]}</p>
              <h2 className="mt-3 font-display text-4xl tracking-tight md:text-6xl">{c.dining.restaurantTitle}</h2>
              <p className="mt-5 text-xl leading-relaxed text-ink/80">{c.dining.restaurantText}</p>
            </div>
          </section>
          <section className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5 lg:row-start-1">
              <p className="text-[11px] uppercase tracking-[0.24em] text-soft">{c.dining.hours[0]}</p>
              <h2 className="mt-3 font-display text-4xl tracking-tight md:text-6xl">{c.dining.breakfastTitle}</h2>
              <p className="mt-5 text-xl leading-relaxed text-ink/80">{c.dining.breakfastText}</p>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-sand lg:col-span-6 lg:col-start-7 lg:row-start-1">
              <Photo name="kahvalti" alt={c.dining.breakfastTitle} sizes="(min-width: 1024px) 40rem, 100vw" />
            </div>
          </section>
          <section className="rounded-[1.75rem] bg-shell p-6 md:p-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
              <div className="grid grid-cols-2 gap-4 lg:col-span-7">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[1.25rem] bg-sand">
                  <Photo name="hamam" alt={c.dining.spaTitle} sizes="(min-width: 1024px) 22rem, 50vw" />
                </div>
                <div className="relative mt-12 aspect-[3/4] overflow-hidden rounded-[1.25rem] bg-sand">
                  <Photo name="tas-oda" alt="" sizes="(min-width: 1024px) 22rem, 50vw" position="50% 40%" />
                </div>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[11px] uppercase tracking-[0.24em] text-soft">{c.dining.hours[2]}</p>
                <h2 className="mt-3 font-display text-4xl tracking-tight md:text-5xl">{c.dining.spaTitle}</h2>
                <p className="mt-5 text-lg text-ink/80">{c.dining.spaText}</p>
                <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
                  {c.dining.spaItems.map((s) => (
                    <li key={s} className="py-3 font-display text-xl">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </Container>
      </>
    ),
  },
  {
    slug: "cevre",
    title: (c) => c.nav.items[2].label,
    render: ({ c }) => (
      <>
        <PageHero eyebrow={c.guide.eyebrow} title={c.guide.title} lead={c.guide.lead} photo="koy-havadan" position="50% 45%" />
        <Container className="grid gap-16 py-24 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ol className="border-t border-ink/10">
              {c.guide.items.map((g, i) => (
                <li key={g.place} className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-ink/10 py-8 md:grid-cols-[4rem_1fr_auto] md:items-baseline">
                  <span className="font-display text-lg italic text-sea">0{i + 1}</span>
                  <div>
                    <h2 className="font-display text-3xl tracking-tight">{g.place}</h2>
                    <p className="mt-2 text-lg text-soft">{g.text}</p>
                  </div>
                  <p className="col-start-2 mt-3 w-fit rounded-full border border-ink/15 px-4 py-1 text-[12px] uppercase tracking-[0.18em] md:col-start-3 md:mt-0">
                    {g.time}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-soft">{c.guide.note}</p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <figure className="lg:sticky lg:top-28">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-sand">
                <Photo name="gumusluk-aksam" alt={c.gallery.items[0].caption} sizes="(min-width: 1024px) 26rem, 100vw" position="45% 50%" />
              </div>
              <figcaption className="mt-3 text-sm text-soft">{c.gallery.items[0].caption}</figcaption>
            </figure>
          </div>
        </Container>
      </>
    ),
  },
  {
    slug: "galeri",
    title: (c) => c.nav.items[3].label,
    render: ({ c }) => (
      <>
        <Container className="pt-20 pb-12 md:pt-28">
          <Eyebrow>{c.gallery.eyebrow}</Eyebrow>
          <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.02] tracking-tight md:text-7xl">{c.gallery.title}</h1>
          <p className="mt-5 text-lg text-soft">
            {c.gallery.lead} {c.legal.render}
          </p>
        </Container>
        <Container className="pb-28">
          <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {[...c.gallery.items, { caption: c.rooms.names.sea.name, photo: "oda-deniz" as PhotoKey }, { caption: c.rooms.names.bougain.name, photo: "oda-begonvil" as PhotoKey }].map((g) => (
              <li key={g.photo} className="mb-4 break-inside-avoid">
                <figure>
                  <div className={`relative overflow-hidden rounded-[1.25rem] bg-sand ${portrait.includes(g.photo) ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
                    <Photo name={g.photo} alt={g.caption} sizes="(min-width: 1024px) 28rem, (min-width: 640px) 50vw, 100vw" />
                  </div>
                  <figcaption className="mt-2 text-sm text-soft">{g.caption}</figcaption>
                </figure>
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
        <PageHero eyebrow={ctx.c.hero.eyebrow} title={ctx.c.booking.title} lead={ctx.c.booking.lead} photo="teras" position="50% 70%" />
        <Container className="grid gap-14 py-20 md:py-28 lg:grid-cols-12">
          <div id="talep" className="scroll-mt-28 rounded-[1.75rem] bg-shell p-6 shadow-[0_30px_80px_-40px_rgba(20,35,45,0.35)] ring-1 ring-ink/5 md:p-12 lg:col-span-7">
            <BookingForm ctx={ctx} />
            <PrefillFromQuery />
          </div>
          <aside className="space-y-12 lg:col-span-4 lg:col-start-9">
            <div>
              <p className="font-display text-2xl italic">{ctx.c.direct.title}</p>
              <ul className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
                {ctx.c.direct.items.map((i) => (
                  <li key={i} className="flex items-center gap-3 py-3">
                    <span aria-hidden="true" className="h-px w-4 bg-bougain" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2 text-soft">
              <p>{ctx.c.rooms.times}.</p>
              <p>{ctx.c.legal.prices}</p>
            </div>
            <ContactCard ctx={ctx} />
          </aside>
        </Container>
      </>
    ),
  },
  {
    slug: "iletisim",
    title: (c) => c.nav.items[5].label,
    render: (ctx) => (
      <>
        <PageHero eyebrow={ctx.c.hero.eyebrow} title={ctx.c.contact.title} lead={ctx.c.contact.lead} photo="tas-kemer" position="50% 55%" />
        <Container className="grid gap-14 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ContactCard ctx={ctx} />
            <p className="mt-10 text-sm text-soft">{tourismLicense}</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-sand lg:col-span-6 lg:col-start-7">
            <Photo name="begonvil" alt={ctx.c.gallery.items[5].caption} sizes="(min-width: 1024px) 40rem, 100vw" />
          </div>
        </Container>
      </>
    ),
  },
]);
