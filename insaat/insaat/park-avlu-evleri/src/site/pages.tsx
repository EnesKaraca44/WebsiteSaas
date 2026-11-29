import Link from "next/link";
import type { ReactNode } from "react";
import { HeroVideo } from "@/kit/components/HeroVideo";
import { HorizontalScroll } from "@/kit/components/HorizontalScroll";
import { KenBurns } from "@/kit/components/KenBurns";
import { Marquee } from "@/kit/components/Marquee";
import { SplitWords } from "@/kit/components/SplitWords";
import { LeadForm } from "@/kit/components/LeadForm";
import { MapBlock } from "@/kit/components/MapBlock";
import { siteConfig } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { CourtyardMap } from "./CourtyardMap";
import { content, formatTRY, homes, type Texts } from "./content";
import { PaymentCalc } from "./PaymentCalc";
import { Photo, type PhotoKey } from "./Photo";

type Ctx = PageCtx<Texts>;

const homePhoto: Record<string, { photo: PhotoKey; position?: string }> = {
  t2: { photo: "living2", position: "50% 55%" },
  t3: { photo: "living", position: "40% 50%" },
  t4: { photo: "housing", position: "50% 70%" },
};

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[88rem] px-5 lg:px-10 ${className}`}>{children}</div>;
}

function Heading({ title, lead, className = "" }: { title: string; lead?: string; className?: string }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2 className="text-4xl md:text-6xl">{title}</h2>
      {lead ? <p className="mt-5 text-lg text-ink/75">{lead}</p> : null}
    </div>
  );
}

function PageTop({ title, lead }: { title: string; lead?: string }) {
  return (
    <Container className="pb-6 pt-16 md:pt-24">
      <h1 className="rise max-w-4xl text-5xl text-forest md:text-8xl">{title}</h1>
      {lead ? <p className="mt-6 max-w-xl text-xl text-ink/75">{lead}</p> : null}
    </Container>
  );
}

function Button({ href, children, ghost = false }: { href: string; children: ReactNode; ghost?: boolean }) {
  return (
    <Link
      href={href}
      className={`inline-flex h-12 items-center rounded-sm px-7 text-[16px] font-semibold transition ${
        ghost ? "border border-ink/35 hover:border-ink hover:bg-sage" : "bg-forest text-paper hover:bg-ink"
      }`}
    >
      {children}
    </Link>
  );
}

function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`zoom reveal relative rounded-md bg-sage ${className}`}>{children}</div>;
}

// Her ev tipi: fotoğraf, plan özeti, fiyat ve randevu bağlantısı.
function HomeCards({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  const t = c.homes;
  return (
    <ul className="grid gap-8 md:grid-cols-3">
      {homes.map((h) => {
        const ph = homePhoto[h.key];
        return (
          <li key={h.key} className="reveal flex flex-col">
            <Frame className="aspect-[4/3]">
              <Photo name={ph.photo} alt={t.names[h.key].name} sizes="(min-width: 768px) 30vw, 100vw" position={ph.position} />
            </Frame>
            <h3 className="mt-6 text-5xl">{t.names[h.key].name}</h3>
            <p className="mt-3 flex-1 text-ink/75">{t.names[h.key].text}</p>
            <dl className="mt-6 grid grid-cols-3 border-y border-ink/15 py-4">
              <div>
                <dt className="text-sm text-ink/60">{t.net}</dt>
                <dd className="font-display text-2xl">{h.net} m²</dd>
              </div>
              <div>
                <dt className="text-sm text-ink/60">{t.gross}</dt>
                <dd className="font-display text-2xl">{h.gross} m²</dd>
              </div>
              <div>
                <dt className="text-sm text-ink/60">{t.rooms}</dt>
                <dd className="font-display text-2xl">{h.rooms}</dd>
              </div>
            </dl>
            <p className="mt-5 text-sm text-ink/60">{t.from}</p>
            <p className="font-display text-4xl text-forest">{formatTRY(h.price, lang)}</p>
            <div className="mt-5">
              <Button href={`/${lang}/iletisim`} ghost>
                {c.nav.cta}
              </Button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

// Aile hayatını gösteren fotoğraf kolajı
function FamilyMosaic({ c }: { c: Texts }) {
  const it = c.family.items;
  const tiles: { photo: PhotoKey; ratio: string; span: string; position?: string; label: string }[] = [
    { photo: "walk", ratio: "aspect-[4/5]", span: "md:col-span-4", label: it[0].title },
    { photo: "playground", ratio: "aspect-[4/3]", span: "md:col-span-8", position: "50% 60%", label: it[1].title },
    { photo: "bike", ratio: "aspect-[3/4]", span: "md:col-span-3", position: "50% 40%", label: c.badges[3].label },
    { photo: "family", ratio: "aspect-[4/3]", span: "md:col-span-5", label: c.family.title },
    { photo: "garden", ratio: "aspect-[4/4]", span: "md:col-span-4", label: it[5].title },
  ];
  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-12">
      {tiles.map((t) => (
        <li key={t.photo} className={t.span}>
          <Frame className={t.ratio}>
            <Photo name={t.photo} alt={t.label} sizes="(min-width: 768px) 40vw, 100vw" position={t.position} />
            <span className="absolute bottom-3 left-3 rounded-sm bg-paper/95 px-4 py-1.5 text-sm font-medium text-ink">{t.label}</span>
          </Frame>
        </li>
      ))}
    </ul>
  );
}

function FamilyList({ t }: { t: Texts["family"] }) {
  return (
    <dl className="grid gap-x-12 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
      {t.items.map((i) => (
        <div key={i.title} className="border-t border-ink/20 pt-5">
          <dt className="font-display text-2xl">{i.title}</dt>
          <dd className="mt-2 text-ink/75">{i.text}</dd>
        </div>
      ))}
    </dl>
  );
}

function Distances({ t }: { t: Texts["family"] }) {
  return (
    <div className="rounded-md bg-sage p-8">
      <h3 className="text-3xl">{t.distTitle}</h3>
      <ul className="mt-5 divide-y divide-ink/15">
        {t.distances.map((d) => (
          <li key={d.place} className="flex justify-between py-3 text-lg">
            <span>{d.place}</span>
            <span className="font-display text-2xl">{d.time}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-ink/65">{t.distNote}</p>
    </div>
  );
}

function ContactBlock({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  const t = c.contact;
  return (
    <div className="grid gap-14 md:grid-cols-2">
      <LeadForm
        locale={lang}
        sector={siteConfig.sector}
        kind="randevu"
        title={t.formTitle}
        submitLabel={t.submit}
        labels={dict.form}
        extra={[
          { name: "ev tipi", label: t.typeLabel, type: "select", options: t.types },
          { name: "aile büyüklüğü", label: t.familyLabel, type: "number", min: 1, max: 12 },
          { name: "uygun gün", label: t.dayLabel, type: "date" },
        ]}
        classes={{
          title: "font-display text-4xl",
          label: "block text-base font-medium",
          input: "mt-1 w-full rounded-sm border border-ink/25 bg-cream px-4 py-3 text-lg focus:border-forest focus:outline-none",
          button: "h-14 w-full rounded-sm bg-forest px-6 text-lg font-semibold text-paper hover:bg-ink disabled:opacity-60",
          form: "space-y-5",
        }}
      />
      <MapBlock site={siteConfig} labels={dict.map} />
    </div>
  );
}

function courtyardSpots(c: Texts, lang: string) {
  const it = c.family.items;
  return [
    { id: "oyun", title: it[1].title, text: it[1].text, x: 54, y: 36 },
    { id: "market", title: it[3].title, text: it[3].text, x: 56, y: 46 },
    { id: "bahce", title: it[5].title, text: it[5].text, x: 31, y: 65 },
    { id: "arac", title: c.badges[3].label, text: lang === "tr" ? "Arabalar avluya girmez. Yürüyüş yolları ve parklar çocuklara kalır." : "Cars never enter the courtyard. The paths and parks belong to the children.", x: 40, y: 52 },
    { id: "giris", title: it[2].title, text: it[2].text, x: 45, y: 91 },
  ];
}

// Yatay kayan aile hayatı şeridi
function dayStrip(c: Texts): { photo: PhotoKey; title: string; text: string; position?: string }[] {
  const it = c.family.items;
  return [
    { photo: "walk", title: it[0].title, text: it[0].text },
    { photo: "playground", title: it[1].title, text: it[1].text, position: "50% 60%" },
    { photo: "bike", title: c.badges[3].label, text: it[2].text, position: "50% 40%" },
    { photo: "family", title: it[3].title, text: it[3].text },
    { photo: "garden", title: it[5].title, text: it[5].text },
  ];
}

function home(ctx: Ctx) {
  const { lang, dict, c } = ctx;
  return (
    <>
      {/* Açılış: solda söz, sağda avluyu tepeden gösteren uzun fotoğraf (sonra video) */}
      <Container className="grid items-stretch gap-10 pb-20 pt-10 lg:grid-cols-12 lg:gap-14 lg:pt-14">
        <div className="flex flex-col justify-center lg:col-span-6 lg:py-10">
          <h1 className="text-[clamp(2.8rem,6.2vw,6.2rem)] text-forest">
            <SplitWords text={c.hero.title} />
          </h1>
          <p className="rise rise-2 mt-8 max-w-lg text-xl text-ink/75">{c.hero.text}</p>
          <div className="rise rise-3 mt-10 flex flex-wrap gap-3">
            <Button href={`/${lang}/daireler`}>{c.hero.cta}</Button>
            <Button href={`/${lang}/iletisim`} ghost>
              {c.hero.secondary}
            </Button>
          </div>
          <ul className="mt-14 grid max-w-lg grid-cols-2 gap-x-8 gap-y-3 border-t border-ink/15 pt-6 text-ink/80">
            {c.badges.map((b) => (
              <li key={b.label}>{b.label}</li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-6">
          <HeroVideo
            // Gerçek avlu videosu gelince: desktopSrc="/video/acilis-16x9.mp4"
            //                              mobileSrc="/video/acilis-9x16.mp4"
            className="rounded-md"
            heightClassName="min-h-[60svh] lg:h-full lg:min-h-[44rem]"
            fallbackClassName="bg-sage"
            backdrop={
              <KenBurns
                slides={[
                  { src: "/img/curve.jpg", position: "62% 50%" },
                  { src: "/img/family.jpg", position: "50% 50%" },
                  { src: "/img/garden.jpg", position: "50% 50%" },
                  { src: "/img/playground.jpg", position: "50% 60%" },
                ]}
              />
            }
            aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
          >
            <span className="sr-only">{c.hero.eyebrow}</span>
          </HeroVideo>
        </div>
      </Container>

      <Marquee
        items={[...c.badges.map((b) => b.label), ...c.family.items.map((i) => i.title)]}
        className="mb-28 border-y border-ink/15 py-7 font-display text-3xl text-forest md:text-5xl"
      />

      <Container className="pb-28">
        <Heading
          title={lang === "tr" ? "Avluyu tepeden gezin." : "Walk the courtyard from above."}
          lead={c.hero.eyebrow}
          className="reveal mb-14"
        />
        <CourtyardMap spots={courtyardSpots(c, lang)} render={c.legal.render} />
      </Container>

      <Container className="pb-28">
        <Heading title={c.homes.title} lead={c.homes.lead} className="mb-14" />
        <HomeCards ctx={ctx} />
        <p className="mt-10 max-w-2xl text-sm text-ink/65">{c.homes.note}</p>
      </Container>

      <section className="bg-forest py-24 text-paper lg:py-0">
        <HorizontalScroll>
          <div className="flex w-[78vw] shrink-0 flex-col justify-center lg:w-[30rem]">
            <h2 className="text-5xl md:text-7xl">{c.family.title}</h2>
            <p className="mt-6 max-w-sm text-lg text-paper/75">{c.family.lead}</p>
          </div>
          {dayStrip(c).map((p, i) => (
            <figure key={p.photo} className={`shrink-0 ${i % 2 ? "w-[62vw] lg:w-[26rem]" : "w-[82vw] lg:w-[42rem]"}`}>
              <div className={`zoom relative overflow-hidden rounded-md bg-ink ${i % 2 ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
                <Photo name={p.photo} alt={p.title} sizes="(min-width: 1024px) 42rem, 82vw" position={p.position} />
              </div>
              <figcaption className="mt-4">
                <span className="font-display text-3xl">{p.title}</span>
                <span className="mt-1 block max-w-md text-paper/70">{p.text}</span>
              </figcaption>
            </figure>
          ))}
        </HorizontalScroll>
      </section>

      <div className="bg-cream py-28">
        <Container>
          <FamilyList t={c.family} />
        </Container>
      </div>

      <Container className="py-28">
        <Heading title={c.payment.title} lead={c.payment.lead} className="mb-12" />
        <PaymentCalc t={c.payment} lang={lang} />
      </Container>

      <Container>
        <Heading title={c.contact.title} lead={c.contact.lead} className="mb-12" />
        <ContactBlock ctx={ctx} />
      </Container>
    </>
  );
}

export const site = makeSite(content, home, [
  {
    slug: "daireler",
    title: (c) => c.nav.items[0].label,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.homes.title} lead={ctx.c.homes.lead} />
        <Container className="py-14">
          <HomeCards ctx={ctx} />
          <p className="mt-10 max-w-2xl text-sm text-ink/65">{ctx.c.homes.note}</p>
        </Container>
      </>
    ),
  },
  {
    slug: "aileler-icin",
    title: (c) => c.nav.items[1].label,
    render: ({ c }) => (
      <>
        <PageTop title={c.family.title} lead={c.family.lead} />
        <Container className="space-y-20 py-14">
          <FamilyMosaic c={c} />
          <div className="grid gap-14 lg:grid-cols-[2fr_1fr]">
            <FamilyList t={c.family} />
            <div className="lg:self-start">
              <Distances t={c.family} />
            </div>
          </div>
        </Container>
      </>
    ),
  },
  {
    slug: "odeme-plani",
    title: (c) => c.nav.items[2].label,
    render: ({ lang, c }) => (
      <>
        <PageTop title={c.payment.title} lead={c.payment.lead} />
        <Container className="py-14">
          <PaymentCalc t={c.payment} lang={lang} />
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
        <Container className="py-14">
          <ContactBlock ctx={ctx} />
          <p className="mt-12 max-w-2xl text-sm text-ink/65">{ctx.c.legal.price}</p>
        </Container>
      </>
    ),
  },
]);
