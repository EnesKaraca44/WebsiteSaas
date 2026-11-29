import Link from "next/link";
import type { ReactNode } from "react";
import { HeroVideo } from "@/kit/components/HeroVideo";
import { LeadForm } from "@/kit/components/LeadForm";
import { siteConfig } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { content, courses, formatTRY, prices, type Texts } from "./content";
import { PrefillFromQuery } from "./Live";
import { Photo, type PhotoKey } from "./Photo";

type Ctx = PageCtx<Texts>;

// Ana sayfadaki üçlü tabak dizisi (alt metinler: c.photos.dishes, aynı sırayla)
const dishPhotos: PhotoKey[] = ["dish-greens", "dish-starter", "dish-dessert"];

const waHref = (message: string) => `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
const directionsHref = siteConfig.geo
  ? `https://www.google.com/maps/dir/?api=1&destination=${siteConfig.geo.lat},${siteConfig.geo.lng}`
  : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(siteConfig.address.street)}`;
const phoneLabel = siteConfig.phone.replace(/^\+90(\d{3})(\d{3})(\d{2})(\d{2})$/, "0$1 $2 $3 $4");

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 md:px-8 ${className}`}>{children}</div>;
}

function Kicker({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return (
    <p className={`text-[11px] font-medium uppercase tracking-[0.36em] text-sage ${center ? "text-center" : ""}`}>{children}</p>
  );
}

function Heading({ kicker, title, lead, center = false }: { kicker?: string; title: string; lead?: string; center?: boolean }) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {kicker ? <Kicker center={center}>{kicker}</Kicker> : null}
      <h2 className="mt-4 font-display text-4xl font-light italic leading-[1.08] text-balance md:text-6xl">{title}</h2>
      {lead ? <p className="mt-5 text-lg leading-relaxed text-quiet">{lead}</p> : null}
    </div>
  );
}

function PageTop({ kicker, title, lead }: { kicker?: string; title: string; lead?: string }) {
  return (
    <Container className="pb-12 pt-20 text-center md:pt-28">
      {kicker ? <Kicker center>{kicker}</Kicker> : null}
      <h1 className="mt-5 font-display text-6xl font-light italic md:text-8xl">{title}</h1>
      {lead ? <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-quiet">{lead}</p> : null}
    </Container>
  );
}

function Button({ href, children, solid = false }: { href: string; children: ReactNode; solid?: boolean }) {
  return (
    <Link
      href={href}
      className={`inline-flex h-13 items-center gap-3 px-8 text-[12px] font-medium uppercase tracking-[0.24em] transition ${
        solid ? "bg-ink text-paper hover:bg-sage" : "border border-ink/80 hover:bg-ink hover:text-paper"
      }`}
    >
      {children}
    </Link>
  );
}

// Kurs listesi: büyük italik numara, isim, açıklama; istenirse küçük fotoğraf.
function CourseList({ lang, limit, photos = false }: { lang: Ctx["lang"]; limit?: number; photos?: boolean }) {
  const list = limit ? courses.slice(0, limit) : courses;
  return (
    <ol className="divide-y divide-hair border-y border-hair">
      {list.map((course, i) => (
        <li key={course.name.tr} className="grid grid-cols-[3rem_1fr] items-center gap-4 py-6 md:grid-cols-[5rem_1fr_1.6fr_auto] md:gap-8">
          <span className="font-display text-4xl font-light italic text-sage">{i + 1}</span>
          <h3 className="font-display text-2xl md:text-[1.7rem]">{course.name[lang]}</h3>
          <p className="col-start-2 text-quiet md:col-start-3">{course.desc[lang]}</p>
          {photos ? (
            <div className="relative col-start-2 hidden h-20 w-28 overflow-hidden bg-mist md:col-start-4 md:block">
              {course.photo ? <Photo name={course.photo} alt="" sizes="112px" /> : null}
            </div>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

// Üç menü seçeneği; her biri rezervasyon formuna seçili menüyle gider.
function MenuOptions({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {c.menu.options.map((o, i) => (
        <li key={o.label} className={`flex flex-col border bg-paper p-8 ${i === 0 ? "border-sage" : "border-hair"}`}>
          <h3 className="font-display text-3xl font-light italic">{o.label}</h3>
          <p className="mt-2 text-sm text-quiet">{o.note}</p>
          <p className="mt-6 font-display text-4xl tabular-nums">
            {i === 2 ? "+" : ""}
            {formatTRY(o.price, lang)}
          </p>
          <p className="text-xs uppercase tracking-[0.2em] text-quiet">{c.menu.perPerson}</p>
          <Link
            href={`/${lang}/rezervasyon?menu=${encodeURIComponent(o.value)}#talep`}
            className="mt-8 inline-flex items-center gap-2 self-start border-b border-ink/40 pb-1 text-sm font-medium hover:border-sage hover:text-sage"
          >
            {c.menu.choose} →
          </Link>
        </li>
      ))}
    </ul>
  );
}

const formClasses = {
  title: "font-display text-4xl font-light italic",
  label: "block text-[11px] font-medium uppercase tracking-[0.24em] text-quiet",
  input:
    "mt-2 w-full border-0 border-b border-ink/30 bg-transparent px-0 py-2.5 text-base normal-case tracking-normal text-ink focus:border-sage focus:outline-none focus:ring-0",
  button:
    "h-13 w-full bg-ink text-[12px] font-medium uppercase tracking-[0.24em] text-paper transition hover:bg-sage disabled:opacity-60",
  form: "space-y-8",
  grid: "grid gap-6 sm:grid-cols-2",
  chips: "flex flex-wrap gap-2",
  chip: "cursor-pointer border border-hair px-4 py-2 text-sm normal-case tracking-normal text-ink tabular-nums transition hover:border-sage has-checked:border-ink has-checked:bg-ink has-checked:text-paper",
  consent: "flex items-start gap-3 text-sm text-quiet",
  status: "text-base text-sage",
};

function ReservationForm({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  const r = c.reservation;
  return (
    <div id="talep" className="scroll-mt-28">
      <LeadForm
        locale={lang}
        sector={siteConfig.sector}
        kind="rezervasyon"
        title={r.formTitle}
        submitLabel={r.submit}
        labels={{ ...dict.form, message: r.notes, success: r.success }}
        extra={[
          { name: "tarih", label: r.date, type: "date", min: "today", defaultValue: "today", required: true },
          { name: "menü", label: r.menuLabel, type: "select", options: r.menuOptions, defaultValue: r.menuOptions[0], required: true },
          { name: "saat", label: r.time, type: "chips", options: r.times, defaultValue: "20:00", required: true, wide: true },
          { name: "kişi sayısı", label: r.people, type: "chips", options: r.guests, defaultValue: "2", required: true, wide: true },
        ]}
        classes={formClasses}
      />
      <p className="mt-3 text-sm text-quiet">{r.note}</p>
    </div>
  );
}

function GiftForm({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  const g = c.gift;
  return (
    <LeadForm
      locale={lang}
      sector={siteConfig.sector}
      kind="hediye kartı"
      title={g.formTitle}
      submitLabel={g.submit}
      labels={{ ...dict.form, success: g.success }}
      showMessage={false}
      extra={[
        { name: "hediye edilen", label: g.recipient, type: "text", required: true },
        { name: "menü", label: g.menuLabel, type: "select", options: c.reservation.menuOptions, defaultValue: c.reservation.menuOptions[0], required: true },
      ]}
      classes={formClasses}
    />
  );
}

function ContactForm({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  return (
    <LeadForm locale={lang} sector={siteConfig.sector} kind="mesaj" title={c.contact.formTitle} labels={dict.form} classes={formClasses} />
  );
}

// Saatler, adres ve telefon
function InfoBlock({ c }: { c: Texts }) {
  const t = c.info;
  const label = "text-[11px] font-medium uppercase tracking-[0.3em] text-sage";
  return (
    <div className="space-y-9">
      <div>
        <h3 className={label}>{t.hoursTitle}</h3>
        <dl className="mt-3 divide-y divide-hair border-y border-hair">
          {t.hours.map((h) => (
            <div key={h.day} className="flex justify-between gap-6 py-3">
              <dt>{h.day}</dt>
              <dd className={`tabular-nums ${h.closed ? "text-quiet" : ""}`}>{h.time}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <h3 className={label}>{t.addressTitle}</h3>
          <address className="mt-3 not-italic leading-relaxed">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.city}
          </address>
          <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-sage underline underline-offset-4">
            {t.directions} ↗
          </a>
        </div>
        <div>
          <h3 className={label}>{t.phoneTitle}</h3>
          <a href={`tel:${siteConfig.phone}`} className="mt-3 block font-display text-2xl tabular-nums hover:text-sage">
            {phoneLabel}
          </a>
          <a href={waHref(c.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-sm text-sage underline underline-offset-4">
            {t.whatsapp} ↗
          </a>
          <a href={`mailto:${siteConfig.email}`} className="mt-3 block text-sm text-quiet hover:text-ink">
            {siteConfig.email}
          </a>
        </div>
      </div>
    </div>
  );
}

function home(ctx: Ctx) {
  const { lang, c } = ctx;
  return (
    <>
      <HeroVideo
        // Gerçek gün ışığı videosu gelince: desktopSrc="/video/acilis-16x9.mp4"
        //                                   mobileSrc="/video/acilis-9x16.mp4"
        heightClassName="min-h-[calc(100svh-5rem)]"
        fallbackClassName="bg-paper"
        backdrop={<Photo name="dining-room" alt="" priority position="72% 60%" />}
      >
        {/* Telefonda alttan, geniş ekranda soldan beyaz geçiş: yazı her zaman açık zeminde durur. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-paper from-50% via-paper/85 to-paper/0 md:bg-gradient-to-r md:from-paper md:from-30% md:via-paper/75 md:via-50% md:to-transparent"
        />
        <Container className="w-full pb-16 pt-64 md:pb-24 md:pt-24">
          <Kicker>{c.hero.eyebrow}</Kicker>
          <h1 className="mt-6 max-w-2xl font-display text-[clamp(3.4rem,8vw,6.5rem)] font-light italic leading-[1.02]">
            {c.hero.title}
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-quiet">{c.hero.text}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href={`/${lang}/rezervasyon`} solid>
              {c.hero.cta}
            </Button>
            <Button href={`/${lang}/tadim-menusu`}>{c.hero.secondary}</Button>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href={`/${lang}/tadim-menusu`} className="group flex items-center gap-5 border border-hair bg-paper/90 py-3 pl-4 pr-6 backdrop-blur transition hover:border-sage">
              <span className="relative h-14 w-14 shrink-0 overflow-hidden">
                <Photo name="dish-seafood" alt="" sizes="56px" />
              </span>
              <span>
                <span className="block text-[11px] font-medium uppercase tracking-[0.28em] text-sage">{c.hero.season}</span>
                <span className="mt-0.5 block font-display text-2xl tabular-nums">{formatTRY(prices.seven, lang)}</span>
                <span className="block text-xs text-quiet">{c.hero.seasonText}</span>
              </span>
            </Link>
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-quiet">
              {c.hero.facts.map((f, i) => (
                <li key={f} className="flex items-center gap-5">
                  {i ? <span aria-hidden="true" className="h-1 w-1 rounded-full bg-sage" /> : null}
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </Container>
        <span className="absolute bottom-3 right-4 text-[11px] text-quiet/70">{c.legal.render}</span>
      </HeroVideo>

      <Container className="py-28 text-center md:py-36">
        <p className="mx-auto max-w-3xl font-display text-3xl font-light italic leading-snug text-balance md:text-[2.6rem]">{c.intro}</p>
      </Container>

      <Container className="pb-28">
        <ul className="grid grid-cols-3 gap-2 md:gap-5">
          {dishPhotos.map((name, i) => (
            <li key={name} className={`relative aspect-[4/5] overflow-hidden bg-hair ${i === 1 ? "md:-translate-y-8" : ""}`}>
              <Photo name={name} alt={c.photos.dishes[i]} sizes="(min-width: 1024px) 22rem, 33vw" />
            </li>
          ))}
        </ul>
      </Container>

      {/* Bir akşam Ova'da */}
      <Container className="pb-32">
        <Heading kicker={c.evening.kicker} title={c.evening.title} center />
        <ol className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          {c.evening.steps.map((s) => (
            <li key={s.time}>
              <div className="relative aspect-[4/3] overflow-hidden bg-hair">
                <Photo name={s.photo} alt="" sizes="(min-width: 768px) 30vw, 100vw" />
              </div>
              <p className="mt-6 font-display text-3xl font-light italic text-sage tabular-nums">{s.time}</p>
              <h3 className="mt-1 font-display text-2xl">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-quiet">{s.text}</p>
            </li>
          ))}
        </ol>
      </Container>

      {/* Menüden */}
      <section className="bg-mist py-28">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Heading kicker={c.menu.season} title={c.menu.preview} />
            <Button href={`/${lang}/tadim-menusu`}>{c.menu.all}</Button>
          </div>
          <div className="mt-12">
            <CourseList lang={lang} limit={4} photos />
          </div>
          <div className="mt-14">
            <MenuOptions ctx={ctx} />
          </div>
        </Container>
      </section>

      {/* Şef */}
      <Container className="grid gap-14 py-32 md:grid-cols-[1fr_1.15fr] md:items-center">
        <div className="relative aspect-[4/5] overflow-hidden bg-hair">
          <Photo name="mutfak" alt={c.photos.kitchen} sizes="(min-width: 768px) 45vw, 100vw" position="50% 55%" />
        </div>
        <div>
          <Kicker>{c.chef.title}</Kicker>
          <blockquote className="mt-6 font-display text-4xl font-light italic leading-tight text-balance md:text-5xl">“{c.chef.quote}”</blockquote>
          <p className="mt-6 text-sm uppercase tracking-[0.24em] text-quiet">
            {c.chef.name} · {c.chef.role}
          </p>
          <p className="mt-6 text-lg leading-relaxed text-quiet">{c.chef.text}</p>
          <div className="mt-10">
            <Button href={`/${lang}/sef`}>{c.chef.link}</Button>
          </div>
        </div>
      </Container>

      {/* Şarap eşliği */}
      <section className="grid bg-ink text-paper md:grid-cols-2">
        <div className="relative min-h-[60svh]">
          <Photo name="sarap-eslik" alt={c.photos.wine} sizes="(min-width: 768px) 50vw, 100vw" position="50% 45%" />
        </div>
        <div className="flex items-center px-5 py-20 md:px-16">
          <div className="max-w-md">
            <p className="text-[11px] font-medium uppercase tracking-[0.36em] text-paper/60">{c.menu.pairing.kicker}</p>
            <h2 className="mt-4 font-display text-5xl font-light italic leading-tight">{c.menu.pairing.title}</h2>
            <p className="mt-6 text-lg leading-relaxed text-paper/75">{c.menu.pairing.text}</p>
            <p className="mt-8 font-display text-3xl tabular-nums">
              +{formatTRY(prices.wine, lang)} <span className="font-sans text-sm text-paper/60">{c.menu.perPerson}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Hediye kartı */}
      <Container className="py-32">
        <div className="grid gap-12 border border-hair p-6 md:grid-cols-2 md:p-14">
          <div>
            <Heading kicker={c.gift.kicker} title={c.gift.title} lead={c.gift.text} />
            <ul className="mt-8 space-y-3">
              {c.gift.points.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-6 bg-sage" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <GiftForm ctx={ctx} />
        </div>
      </Container>

      {/* Rezervasyon */}
      <section className="bg-mist py-28">
        <Container className="grid gap-16 md:grid-cols-[1.15fr_1fr]">
          <ReservationForm ctx={ctx} />
          <div>
            <div className="relative mb-10 aspect-[4/3] overflow-hidden bg-hair">
              <Photo name="table-setting" alt={c.photos.table} sizes="(min-width: 768px) 40vw, 100vw" />
            </div>
            <InfoBlock c={c} />
          </div>
        </Container>
      </section>
    </>
  );
}

export const site = makeSite(content, home, [
  {
    slug: "tadim-menusu",
    title: (c) => c.nav.items[0].label,
    render: (ctx) => (
      <>
        <PageTop kicker={ctx.c.menu.season} title={ctx.c.menu.title} lead={ctx.c.menu.lead} />
        <Container>
          <div className="relative aspect-[16/10] overflow-hidden bg-hair md:aspect-[21/9]">
            <Photo name="dish-seafood" alt={ctx.c.photos.seafood} priority sizes="(min-width: 1024px) 72rem, 100vw" position="50% 55%" />
          </div>
        </Container>
        <Container className="space-y-16 pb-8 pt-16">
          <MenuOptions ctx={ctx} />
          <CourseList lang={ctx.lang} photos />
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div className="relative aspect-[4/5] overflow-hidden bg-hair">
              <Photo name="sarap-eslik" alt={ctx.c.photos.wine} sizes="(min-width: 768px) 45vw, 100vw" />
            </div>
            <div>
              <Heading kicker={ctx.c.menu.pairing.kicker} title={ctx.c.menu.pairing.title} lead={ctx.c.menu.pairing.text} />
              <div className="mt-8 space-y-1 text-sm text-quiet">
                <p>{ctx.c.menu.wineNote}</p>
                <p>{ctx.c.menu.veg}</p>
                <p>{ctx.c.menu.priceNote}</p>
                <p>{ctx.c.menu.ageNote}</p>
              </div>
              <div className="mt-10">
                <Button href={`/${ctx.lang}/rezervasyon`} solid>
                  {ctx.c.nav.cta}
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </>
    ),
  },
  {
    slug: "sef",
    title: (c) => c.nav.items[1].label,
    render: ({ lang, c }) => (
      <>
        <PageTop kicker={c.chef.role} title={c.chef.title} lead={c.chef.lead} />
        <Container className="grid gap-14 py-12 md:grid-cols-[1fr_1.2fr]">
          <div>
            <div className="relative aspect-[4/5] overflow-hidden bg-hair">
              <Photo name="mutfak" alt={c.photos.kitchen} priority sizes="(min-width: 768px) 40vw, 100vw" position="50% 55%" />
            </div>
            <p className="mt-3 text-sm text-quiet">{c.chef.note}</p>
          </div>
          <div>
            <h2 className="font-display text-5xl font-light italic">{c.chef.name}</h2>
            <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.3em] text-sage">{c.chef.role}</p>
            <p className="mt-8 text-lg leading-relaxed text-quiet">{c.chef.text}</p>
            <blockquote className="mt-10 border-l border-sage pl-6 font-display text-3xl font-light italic leading-snug">“{c.chef.quote}”</blockquote>
            <dl className="mt-12 divide-y divide-hair border-y border-hair">
              {c.chef.principles.map((p) => (
                <div key={p.title} className="py-5">
                  <dt className="font-display text-2xl">{p.title}</dt>
                  <dd className="mt-1 text-quiet">{p.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>

        <section className="mt-20 bg-mist py-24">
          <Container className="grid gap-14 md:grid-cols-[1.2fr_1fr] md:items-center">
            <div>
              <Heading title={c.chef.producersTitle} lead={c.chef.producersLead} />
              <ul className="mt-10 grid gap-x-8 sm:grid-cols-2">
                {c.chef.producers.map((p) => (
                  <li key={p.name} className="border-t border-hair py-5">
                    <p className="font-display text-2xl">{p.name}</p>
                    <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-sage">{p.place}</p>
                    <p className="mt-2 text-quiet">{p.text}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden bg-hair">
              <Photo name="uretici" alt={c.photos.producers} sizes="(min-width: 768px) 40vw, 100vw" />
            </div>
          </Container>
        </section>

        <Container className="pt-20 text-center">
          <Button href={`/${lang}/rezervasyon`} solid>
            {c.nav.cta}
          </Button>
        </Container>
      </>
    ),
  },
  {
    slug: "rezervasyon",
    title: (c) => c.nav.items[2].label,
    render: (ctx) => (
      <>
        <PageTop kicker={ctx.c.hero.eyebrow} title={ctx.c.reservation.title} lead={ctx.c.reservation.lead} />
        <Container className="grid gap-16 py-12 md:grid-cols-[1.15fr_1fr]">
          <div>
            <ReservationForm ctx={ctx} />
            <PrefillFromQuery fields={{ menu: "menü", tarih: "tarih", saat: "saat", kisi: "kişi sayısı" }} />
          </div>
          <div className="space-y-12">
            <div className="relative aspect-[4/3] overflow-hidden bg-hair">
              <Photo name="table-setting" alt={ctx.c.photos.table} sizes="(min-width: 768px) 30rem, 100vw" />
            </div>
            <div>
              <h2 className="font-display text-3xl font-light italic">{ctx.c.reservation.rulesTitle}</h2>
              <ul className="mt-6 divide-y divide-hair border-y border-hair">
                {ctx.c.reservation.rules.map((rule) => (
                  <li key={rule} className="py-4 text-quiet">
                    {rule}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-quiet">
                {ctx.c.reservation.groupNote}{" "}
                <a href={waHref(ctx.c.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="text-sage underline underline-offset-4">
                  WhatsApp ↗
                </a>
              </p>
            </div>
            <InfoBlock c={ctx.c} />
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
        <PageTop kicker={ctx.c.hero.eyebrow} title={ctx.c.contact.title} lead={ctx.c.contact.lead} />
        <Container className="grid gap-16 py-12 md:grid-cols-2">
          <InfoBlock c={ctx.c} />
          <ContactForm ctx={ctx} />
        </Container>
      </>
    ),
  },
]);
