import Link from "next/link";
import type { ReactNode } from "react";
import { HeroVideo } from "@/kit/components/HeroVideo";
import { LeadForm } from "@/kit/components/LeadForm";
import { MapBlock } from "@/kit/components/MapBlock";
import { siteConfig } from "@/kit/config";
import { makeSite, type PageCtx } from "@/kit/site";
import { BeforeAfter } from "./BeforeAfter";
import { content, type PackageKey, type Texts } from "./content";
import { Photo, type PhotoKey } from "./Photo";

type Ctx = PageCtx<Texts>;

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-4 ${className}`}>{children}</div>;
}

// photo verilirse başlık, koyu örtülü temsilî bir fotoğrafın üstünde durur.
function PageTop({ title, lead, photo, position }: { title: string; lead?: string; photo?: PhotoKey; position?: string }) {
  const inner = (
    <Container className="relative py-20 text-center md:py-28">
      <h1 className="font-display text-5xl italic md:text-8xl">{title}</h1>
      <div aria-hidden="true" className="mx-auto mt-6 h-px w-24 bg-signal" />
      {lead ? <p className={`mx-auto mt-6 max-w-xl text-lg ${photo ? "text-silver/85" : "text-steel"}`}>{lead}</p> : null}
    </Container>
  );
  if (!photo) return inner;
  return (
    <section className="relative isolate mb-16 overflow-hidden border-b border-line md:mb-20">
      <Photo name={photo} alt="" priority sizes="100vw" position={position} />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-noir via-noir/75 to-noir/45" />
      <div className="py-6 md:py-10">{inner}</div>
    </section>
  );
}

function Button({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex h-12 items-center border border-signal px-9 text-xs uppercase tracking-[0.3em] text-signal transition hover:bg-signal hover:text-noir"
    >
      {children}
    </Link>
  );
}

function ContactForm({ ctx }: { ctx: Ctx }) {
  const { lang, dict, c } = ctx;
  return (
    <LeadForm
      locale={lang}
      sector={siteConfig.sector}
      kind="randevu"
      title={c.contact.formTitle}
      submitLabel={c.contact.submit}
      labels={dict.form}
      classes={{
        title: "font-display text-4xl italic",
        label: "block text-xs uppercase tracking-[0.25em] text-steel",
        input: "mt-1 w-full border-0 border-b border-line bg-transparent px-0 py-3 text-base normal-case tracking-normal text-silver focus:border-signal focus:outline-none",
        button: "h-12 w-full border border-signal text-xs uppercase tracking-[0.3em] text-signal hover:bg-signal hover:text-noir disabled:opacity-60",
        form: "space-y-6",
      }}
    />
  );
}

function BeforeAfterBlock({ ctx }: { ctx: Ctx }) {
  const { lang, c } = ctx;
  const b = c.beforeAfter;
  return (
    <div className="mx-auto max-w-2xl">
      {b.items.map((item) => (
        <BeforeAfter
          key={item.title}
          title={item.title}
          before={b.before}
          after={b.after}
          procedureDate={item.procedureDate}
          photoDate={item.photoDate}
          procedureLabel={b.procedureDate}
          photoLabel={b.photoDate}
          placeholder={b.placeholder}
          locale={lang}
        />
      ))}
      <p className="mt-6 text-sm text-steel">{c.legal.disclaimer}</p>
    </div>
  );
}

function PackageCards({ c }: { c: Texts }) {
  const p = c.packages;
  if (!p) return null;
  const keys: PackageKey[] = ["essential", "signature"];
  return (
    <div>
      <ul className="mx-auto grid max-w-3xl gap-6 md:grid-cols-2">
        {keys.map((k) => (
          <li key={k} className="border border-line bg-marble p-8">
            <h3 className="font-display text-4xl italic">{p.names[k]}</h3>
            <p className="mt-3 text-xs uppercase tracking-[0.25em] text-steel">{p.from}</p>
            <p className="font-display text-3xl text-signal">{p.prices[k]}</p>
            <ul className="mt-5 space-y-2 text-steel">
              {p.includes[k].map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-6 max-w-3xl text-sm italic text-steel">{p.note}</p>
    </div>
  );
}

// Sinematik bölümler: kaydırdıkça her bölüm bir öncekinin üstüne biner.
// Her bölümde temsilî bir mekân / ekipman fotoğrafı: bilgisayarda sağ yarıda, zemin rengine
// doğru erir; telefonda arkada, koyu örtüyle. Yazı her zaman düz zeminin üstünde okunur.
const chapterTones = [
  { bg: "bg-noir", fade: "from-noir via-noir/80 to-noir/45 md:via-noir/40 md:to-transparent" },
  { bg: "bg-marble", fade: "from-marble via-marble/80 to-marble/45 md:via-marble/40 md:to-transparent" },
  { bg: "bg-[#14110f]", fade: "from-[#14110f] via-[#14110f]/80 to-[#14110f]/45 md:via-[#14110f]/40 md:to-transparent" },
  { bg: "bg-[#1f1b16]", fade: "from-[#1f1b16] via-[#1f1b16]/80 to-[#1f1b16]/45 md:via-[#1f1b16]/40 md:to-transparent" },
];
const chapterPhotos: { name: PhotoKey; position: string }[] = [
  { name: "salon", position: "72% 55%" },
  { name: "sonda", position: "62% 50%" },
  { name: "frez", position: "50% 40%" },
  { name: "kose", position: "68% 50%" },
];

// Stüdyo sayfası: karşılama salonu, muayene odası, dinlenme alanı (sırayla, temsilî).
const studioPhotos: { name: PhotoKey; position: string }[] = [
  { name: "salon", position: "55% 70%" },
  { name: "muayene", position: "50% 50%" },
  { name: "kose", position: "60% 60%" },
];

function Chapters({ c }: { c: Texts }) {
  return (
    <div>
      {c.chapters.map((ch, i) => {
        const tone = chapterTones[i % chapterTones.length];
        const photo = chapterPhotos[i % chapterPhotos.length];
        return (
        <section
          key={ch.n}
          className={`sticky top-20 flex min-h-[calc(100svh-5rem)] items-center overflow-hidden border-t border-line ${tone.bg}`}
          style={{ zIndex: i + 1 }}
        >
          <div aria-hidden="true" className="absolute inset-0 md:left-[45%]">
            <Photo name={photo.name} alt="" sizes="(min-width: 768px) 55vw, 100vw" position={photo.position} />
            <div className={`absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r ${tone.fade}`} />
          </div>
          <Container className="relative grid w-full items-center gap-8 md:grid-cols-[auto_1fr]">
            <span aria-hidden="true" className="font-display text-[8rem] italic leading-none text-signal/80 md:text-[14rem]">
              {ch.n}
            </span>
            <div>
              <h2 className="font-display text-5xl italic md:text-7xl">{ch.title}</h2>
              <p className="mt-5 max-w-lg text-xl text-steel">{ch.text}</p>
            </div>
          </Container>
        </section>
        );
      })}
    </div>
  );
}

function home(ctx: Ctx) {
  const { lang, dict, c } = ctx;
  return (
    <>
      <HeroVideo
        // Gerçek stüdyo videosu gelince: desktopSrc="/video/acilis-16x9.mp4"
        //                                mobileSrc="/video/acilis-9x16.mp4"
        heightClassName="min-h-[calc(100svh-5rem)]"
        fallbackClassName="bg-noir"
        aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
        // Video gelene kadar zeminde loş bir ünite fotoğrafı (temsilî, kişi yok).
        // Ortadaki yazı okunur kalsın diye üstüne koyu örtü ve ortada yumuşak bir gölge.
        backdrop={
          <>
            <Photo name="unite" alt="" priority sizes="100vw" position="70% 50%" />
            <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/65 to-noir/40" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(10,9,8,0.7),rgba(10,9,8,0)_65%)]" />
          </>
        }
      >
        <Container className="w-full pb-24 text-center">
          <p className="mb-6 text-xs uppercase tracking-[0.4em] text-signal">{c.hero.eyebrow}</p>
          <h1 className="mx-auto max-w-4xl font-display text-6xl italic leading-[1] md:text-9xl">{c.hero.title}</h1>
          <p className="mx-auto mt-7 max-w-lg text-lg text-steel">{c.hero.text}</p>
          <div className="mt-10">
            <Button href={`/${lang}/iletisim`}>{c.hero.cta}</Button>
          </div>
        </Container>
      </HeroVideo>

      <Chapters c={c} />

      <div className="relative z-10 bg-noir">
        <Container className="grid gap-14 py-24 md:grid-cols-2">
          <ContactForm ctx={ctx} />
          <MapBlock site={siteConfig} labels={dict.map} />
        </Container>
      </div>
    </>
  );
}

export const site = makeSite(content, home, [
  {
    slug: "tedaviler",
    title: (c) => c.treatments.title,
    render: ({ c }) => (
      <>
        <PageTop title={c.treatments.title} lead={c.treatments.lead} photo="aletler" position="60% 55%" />
        <Container className="pb-24">
          <ul className="grid gap-px bg-line md:grid-cols-2">
            {c.treatments.items.map((t, i) => (
              <li key={t.title} className="bg-noir p-10">
                <span className="font-display text-2xl italic text-signal">0{i + 1}</span>
                <h2 className="mt-2 font-display text-4xl italic">{t.title}</h2>
                <p className="mt-3 text-steel">{t.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-steel">{c.legal.disclaimer}</p>
        </Container>
      </>
    ),
  },
  {
    slug: "studyo",
    title: (c) => c.studio.title,
    render: ({ c }) => (
      <>
        <PageTop title={c.studio.title} lead={c.studio.lead} />
        <Container className="space-y-px bg-line pb-0">
          {c.studio.rooms.map((r, i) => (
            <section key={r.title} className="grid items-center gap-8 bg-noir py-14 md:grid-cols-2">
              <div className={`relative aspect-[4/3] overflow-hidden border border-line bg-marble ${i % 2 ? "md:order-2" : ""}`}>
                <Photo
                  name={studioPhotos[i % studioPhotos.length].name}
                  alt={r.title}
                  sizes="(min-width: 1152px) 35rem, (min-width: 768px) 50vw, 100vw"
                  position={studioPhotos[i % studioPhotos.length].position}
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-noir/75 via-transparent to-transparent" />
                <span aria-hidden="true" className="absolute bottom-3 left-5 font-display text-5xl italic text-signal">
                  {i + 1}
                </span>
              </div>
              <div>
                <h2 className="font-display text-4xl italic">{r.title}</h2>
                <p className="mt-3 text-lg text-steel">{r.text}</p>
              </div>
            </section>
          ))}
        </Container>
        <Container className="pb-20 pt-6">
          <p className="text-sm italic text-steel">{c.studio.note}</p>
        </Container>
      </>
    ),
  },
  {
    slug: "once-sonra",
    title: (c) => c.beforeAfter.title,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.beforeAfter.title} lead={ctx.c.beforeAfter.lead} />
        <Container className="pb-24">
          <BeforeAfterBlock ctx={ctx} />
        </Container>
      </>
    ),
  },
  {
    slug: "paketler",
    only: ["en"],
    title: (c) => c.packages?.title ?? "",
    render: ({ c }) => (
      <>
        <PageTop title={c.packages?.title ?? ""} lead={c.packages?.lead} />
        <Container className="pb-24">
          <PackageCards c={c} />
        </Container>
      </>
    ),
  },
  {
    slug: "iletisim",
    title: (c) => c.contact.title,
    render: (ctx) => (
      <>
        <PageTop title={ctx.c.contact.title} lead={ctx.c.contact.lead} photo="kose" position="65% 50%" />
        <Container className="grid gap-14 pb-24 md:grid-cols-2">
          <ContactForm ctx={ctx} />
          <MapBlock site={siteConfig} labels={ctx.dict.map} />
        </Container>
      </>
    ),
  },
]);
