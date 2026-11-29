import Link from "next/link";
import type { ReactNode } from "react";
import { CountUp } from "@/kit/components/CountUp";
import { HeroVideo } from "@/kit/components/HeroVideo";
import { HorizontalScroll } from "@/kit/components/HorizontalScroll";
import { KenBurns } from "@/kit/components/KenBurns";
import { Marquee } from "@/kit/components/Marquee";
import { SplitWords } from "@/kit/components/SplitWords";
import { LeadForm } from "@/kit/components/LeadForm";
import { MapBlock } from "@/kit/components/MapBlock";
import { siteConfig } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { content, formatTRY, residences, type Texts } from "./content";
import { Photo, type PhotoKey } from "./Photo";
import { TowerSelector } from "./TowerSelector";
import { ViewByFloor } from "./ViewByFloor";

type Ctx = PageCtx<Texts>;

// Her rezidans tipinin fotoğrafı
const residencePhoto: Record<string, { photo: PhotoKey; position: string }> = {
  loft: { photo: "interior-bw", position: "50% 50%" },
  sky: { photo: "view", position: "50% 40%" },
  penthouse: { photo: "rooftop-pool", position: "50% 55%" },
};

const viewFloors: { floor: number; photo: PhotoKey; position?: string }[] = [
  { floor: 8, photo: "dusk", position: "50% 60%" },
  { floor: 20, photo: "hero", position: "50% 55%" },
  { floor: 32, photo: "rooftop-pool2", position: "50% 50%" },
  { floor: 46, photo: "view", position: "50% 40%" },
];

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[90rem] px-5 lg:px-10 ${className}`}>{children}</div>;
}

function Heading({ title, lead, className = "" }: { title: string; lead?: string; className?: string }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2 className="text-4xl md:text-6xl">{title}</h2>
      {lead ? <p className="mt-5 text-lg text-mist">{lead}</p> : null}
    </div>
  );
}

function PageHero({ title, lead, photo, position }: { title: string; lead?: string; photo: PhotoKey; position?: string }) {
  return (
    <section className="relative isolate flex min-h-[58svh] items-end overflow-hidden bg-deep">
      <Photo name={photo} alt="" priority position={position} />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-night/40" />
      <Container className="relative w-full pb-12 pt-44">
        <h1 className="rise max-w-4xl text-5xl md:text-8xl">{title}</h1>
        {lead ? <p className="mt-5 max-w-xl text-lg text-snow/85">{lead}</p> : null}
      </Container>
    </section>
  );
}

function Button({ href, children, variant = "solid" }: { href: string; children: ReactNode; variant?: "solid" | "line" }) {
  return (
    <Link
      href={href}
      className={`inline-flex h-12 items-center px-8 text-[15px] transition ${
        variant === "solid" ? "bg-champagne text-night hover:bg-snow" : "border border-snow/60 hover:border-champagne hover:text-champagne"
      }`}
    >
      {children}
    </Link>
  );
}

// Her rezidans tipi: tam genişlikte fotoğraf + özellikler + fiyat + randevu.
function ResidenceRows({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  const t = c.residence;
  return (
    <ul className="space-y-24 md:space-y-32">
      {residences.map((r, i) => {
        const ph = residencePhoto[r.key];
        return (
          <li key={r.key} className="reveal grid items-center gap-8 md:grid-cols-12 md:gap-14">
            <div className={`zoom relative aspect-[4/3] md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
              <Photo name={ph.photo} alt={t.names[r.key].name} sizes="(min-width: 768px) 58vw, 100vw" position={ph.position} />
              <span className="absolute bottom-3 right-3 bg-night/70 px-2 py-1 text-[11px] text-mist">{c.legal.render}</span>
            </div>
            <div className="md:col-span-5">
              <p className="text-sm text-champagne">
                {t.floors} {r.floors}
              </p>
              <h3 className="mt-2 text-5xl md:text-6xl">{t.names[r.key].name}</h3>
              <p className="mt-5 max-w-md text-mist">{t.names[r.key].text}</p>
              <dl className="mt-8 grid grid-cols-2 border-y border-line py-5">
                <div>
                  <dt className="text-sm text-mist">{t.net}</dt>
                  <dd className="text-3xl font-extralight">{r.net} m²</dd>
                </div>
                <div>
                  <dt className="text-sm text-mist">{t.gross}</dt>
                  <dd className="text-3xl font-extralight">{r.gross} m²</dd>
                </div>
              </dl>
              <p className="mt-6 text-sm text-mist">{t.from}</p>
              <p className="text-4xl font-extralight text-champagne">{formatTRY(r.price, lang)}</p>
              <div className="mt-8">
                <Button href={`/${lang}/randevu`} variant="line">
                  {c.nav.cta}
                </Button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function TowerPicker({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  const t = c.residence;
  const types = residences.map((r) => {
    const [from, to] = r.floors.split("–").map(Number);
    return {
      key: r.key,
      name: t.names[r.key].name,
      text: t.names[r.key].text,
      from,
      to,
      net: r.net,
      gross: r.gross,
      price: formatTRY(r.price, lang),
      photo: residencePhoto[r.key].photo,
      position: residencePhoto[r.key].position,
    };
  });
  return (
    <TowerSelector
      types={types}
      baseFloors={7}
      baseLabel={lang === "tr" ? "Lobi ve sosyal katlar" : "Lobby and amenity floors"}
      floorsLabel={t.floors}
      netLabel={t.net}
      grossLabel={t.gross}
      fromLabel={t.from}
      cta={c.nav.cta}
      href={`/${lang}/randevu`}
      render={c.legal.render}
    />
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
          { name: "rezidans", label: t.typeLabel, type: "select", options: t.types },
          { name: "bütçe", label: t.budgetLabel, type: "select", options: t.budgets },
          { name: "uygun gün", label: t.dayLabel, type: "date" },
        ]}
        classes={{
          title: "text-3xl font-extralight",
          label: "block text-sm text-mist",
          input: "mt-1 w-full border border-line bg-panel px-4 py-3 text-base text-snow focus:border-champagne focus:outline-none",
          button: "h-12 w-full bg-champagne px-6 font-normal text-night hover:bg-snow disabled:opacity-60",
          form: "space-y-5",
        }}
      />
      <MapBlock site={siteConfig} labels={dict.map} />
    </div>
  );
}

function ServicePhotos({ c }: { c: Texts }) {
  const items = [
    { photo: "rooftop-pool2" as PhotoKey, title: c.services.items[2].title, text: c.services.items[2].text },
    { photo: "spa" as PhotoKey, title: c.services.items[1].title, text: c.services.items[1].text },
  ];
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {items.map((s) => (
        <li key={s.title} className="reveal">
          <div className="zoom relative aspect-[4/3]">
            <Photo name={s.photo} alt={s.title} sizes="(min-width: 768px) 48vw, 100vw" />
          </div>
          <h3 className="mt-5 text-3xl">{s.title}</h3>
          <p className="mt-2 max-w-md text-mist">{s.text}</p>
        </li>
      ))}
    </ul>
  );
}

function ServiceList({ c }: { c: Texts }) {
  const rest = [c.services.items[0], c.services.items[3], c.services.items[4], c.services.items[5]];
  return (
    <dl className="grid gap-x-12 gap-y-8 border-t border-line pt-10 md:grid-cols-2">
      {rest.map((s) => (
        <div key={s.title}>
          <dt className="text-xl">{s.title}</dt>
          <dd className="mt-1 text-mist">{s.text}</dd>
        </div>
      ))}
    </dl>
  );
}

// Yatay kayan "yaşam" şeridi: fotoğraf + hizmet başlığı
const lifeStrip: { photo: PhotoKey; item: number; position?: string }[] = [
  { photo: "interior", item: 0, position: "50% 45%" },
  { photo: "spa2", item: 1 },
  { photo: "rooftop-pool", item: 2, position: "50% 55%" },
  { photo: "view", item: 3, position: "50% 40%" },
  { photo: "facade", item: 4 },
];

function home(ctx: Ctx) {
  const { lang, dict, c } = ctx;
  return (
    <>
      <HeroVideo
        // Gerçek gece drone videosu gelince: desktopSrc="/video/acilis-16x9.mp4"
        //                                    mobileSrc="/video/acilis-9x16.mp4"
        heightClassName="min-h-[100svh]"
        fallbackClassName="bg-deep"
        backdrop={
          <KenBurns
            slides={[
              { src: "/img/hero.jpg", position: "50% 55%" },
              { src: "/img/tower.jpg", position: "50% 40%" },
              { src: "/img/rooftop-pool2.jpg", position: "50% 50%" },
              { src: "/img/dusk.jpg", position: "50% 60%" },
            ]}
          />
        }
        aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
      >
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/20 to-night/50" />
        {/* Kule işareti: kat sayısı */}
        <p aria-hidden="true" className="absolute right-10 top-[34%] hidden text-right font-display text-8xl leading-none text-snow/90 xl:block">
          46
          <span className="block text-base font-light text-mist">{c.view.floorLabel}</span>
        </p>
        <Container className="relative w-full pb-28 pt-44 md:pb-16">
          <h1 className="max-w-4xl text-[clamp(2.8rem,7.2vw,7.5rem)]">
            <SplitWords text={c.hero.title} />
          </h1>
          <div className="rise rise-3 mt-10 flex flex-wrap items-end justify-between gap-8">
            <p className="max-w-lg text-lg text-snow/85">{c.hero.text}</p>
            <div className="flex flex-wrap gap-3">
              <Button href={`/${lang}/rezidans`}>{c.hero.cta}</Button>
              <Button href={`/${lang}/randevu`} variant="line">
                {c.hero.secondary}
              </Button>
            </div>
          </div>

        </Container>
      </HeroVideo>

      <Marquee
        items={[...c.facts.map((f) => `${f.value} ${f.label}`), ...c.services.items.map((s) => s.title)]}
        className="border-b border-line py-7 font-display text-2xl uppercase tracking-[0.14em] text-snow/85 md:text-4xl"
        separator="—"
      />

      <Container className="grid gap-12 py-28 md:grid-cols-12 md:gap-16">
        <div className="zoom reveal relative aspect-[3/4] md:col-span-5">
          <Photo name="tower-mist" alt={c.intro.title} sizes="(min-width: 768px) 40vw, 100vw" />
        </div>
        <div className="md:col-span-7 md:pt-16">
          <h2 className="max-w-xl text-4xl md:text-6xl">{c.intro.title}</h2>
          <p className="mt-8 max-w-xl text-xl text-mist">{c.intro.text}</p>
          <dl className="mt-14 grid grid-cols-2 gap-8 border-t border-line pt-8 md:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.label}>
                <dd className="font-display text-4xl text-champagne">
                  <CountUp value={f.value} locale={lang === "tr" ? "tr-TR" : "en-GB"} />
                </dd>
                <dt className="mt-1 text-sm text-mist">{f.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </Container>

      <Container className="pb-28">
        <Heading title={c.residence.title} lead={c.residence.lead} className="mb-16" />
        <TowerPicker ctx={ctx} />
        <p className="mt-16 max-w-2xl text-sm text-mist">{c.residence.note}</p>
      </Container>

      <section className="parallax unveil relative isolate flex min-h-[90svh] items-end overflow-hidden bg-deep">
        <Photo name="dusk" alt={c.view.title} position="50% 60%" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/10 to-transparent" />
        <Container className="relative w-full pb-14">
          <h2 className="max-w-2xl text-4xl md:text-6xl">{c.view.title}</h2>
          <p className="mt-4 max-w-md text-snow/85">{c.view.captions[2]}</p>
          <div className="mt-8">
            <Button href={`/${lang}/manzara`} variant="line">
              {c.view.title}
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-24 lg:py-0">
        <HorizontalScroll>
          <div className="flex w-[78vw] shrink-0 flex-col justify-center lg:w-[30rem]">
            <h2 className="text-5xl md:text-7xl">{c.services.title}</h2>
            <p className="mt-6 max-w-sm text-lg text-mist">{c.services.lead}</p>
          </div>
          {lifeStrip.map((p, i) => (
            <figure key={p.photo} className={`shrink-0 ${i % 2 ? "w-[62vw] lg:w-[26rem]" : "w-[82vw] lg:w-[44rem]"}`}>
              <div className={`zoom relative bg-deep ${i % 2 ? "aspect-[3/4]" : "aspect-[16/11]"}`}>
                <Photo name={p.photo} alt={c.services.items[p.item].title} sizes="(min-width: 1024px) 44rem, 82vw" position={p.position} />
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between gap-6">
                <span className="font-display text-2xl">{c.services.items[p.item].title}</span>
                <span className="text-sm text-mist">0{i + 1}</span>
              </figcaption>
            </figure>
          ))}
        </HorizontalScroll>
      </section>

      <Container className="pb-28 pt-4 lg:pt-28">
        <ServiceList c={c} />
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
    slug: "rezidans",
    title: (c) => c.nav.items[0].label,
    render: (ctx) => (
      <>
        <PageHero title={ctx.c.residence.title} lead={ctx.c.residence.lead} photo="tower" position="50% 40%" />
        <Container className="py-24">
          <ResidenceRows ctx={ctx} />
          <p className="mt-16 max-w-2xl text-sm text-mist">{ctx.c.residence.note}</p>
        </Container>
      </>
    ),
  },
  {
    slug: "hizmetler",
    title: (c) => c.nav.items[1].label,
    render: ({ c }) => (
      <>
        <PageHero title={c.services.title} lead={c.services.lead} photo="spa2" position="50% 50%" />
        <Container className="py-24">
          <ServicePhotos c={c} />
          <div className="mt-16">
            <ServiceList c={c} />
          </div>
        </Container>
      </>
    ),
  },
  {
    slug: "manzara",
    title: (c) => c.nav.items[2].label,
    render: ({ c }) => (
      <>
        <PageHero title={c.view.title} lead={c.view.lead} photo="facade" position="50% 40%" />
        <Container className="py-16">
          <ViewByFloor
            floors={viewFloors}
            captions={c.view.captions}
            floorLabel={c.view.floorLabel}
            rulerLabel={c.view.rulerLabel}
            render={c.legal.render}
          />
        </Container>
      </>
    ),
  },
  {
    slug: "randevu",
    title: (c) => c.nav.items[3].label,
    render: (ctx) => (
      <>
        <PageHero title={ctx.c.contact.title} lead={ctx.c.contact.lead} photo="interior" position="50% 45%" />
        <Container className="py-24">
          <ContactBlock ctx={ctx} />
          <p className="mt-12 max-w-2xl text-sm text-mist">{ctx.c.legal.price}</p>
        </Container>
      </>
    ),
  },
]);
