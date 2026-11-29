import Link from "next/link";
import type { ReactNode } from "react";
import { CountUp } from "@/kit/components/CountUp";
import { HeroVideo } from "@/kit/components/HeroVideo";
import { HorizontalScroll } from "@/kit/components/HorizontalScroll";
import { KenBurns } from "@/kit/components/KenBurns";
import { Marquee } from "@/kit/components/Marquee";
import { SplitWords } from "@/kit/components/SplitWords";
import { siteConfig } from "@/kit/config";
import { loadPage } from "@/site/page";
import {
  AmenityGrid,
  ButtonLink,
  Container,
  ContactBlock,
  DistanceList,
  Heading,
  UnitList,
  photoFor,
} from "@/site/blocks";
import { Photo } from "@/site/Photo";
import { PaymentCalc } from "@/site/PaymentCalc";
import { UnitSelector } from "@/site/UnitSelector";
import { units } from "@/site/content";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang, dict, c } = await loadPage(params);
  const free = units.filter((u) => u.status === "available").length;

  return (
    <>
      <HeroVideo
        // Gerçek drone videosu gelince: desktopSrc="/video/acilis-16x9.mp4"
        //                               mobileSrc="/video/acilis-9x16.mp4"
        //                               (fotoğraf, video yüklenene kadar poster olarak kalır)
        heightClassName="min-h-[100svh]"
        fallbackClassName="bg-olive-dark"
        backdrop={
          <KenBurns
            slides={[
              { src: "/img/sunset.jpg", position: "50% 55%" },
              { src: "/img/pool.jpg", position: "50% 60%" },
              { src: "/img/sea.jpg", position: "50% 50%" },
              { src: "/img/dining.jpg", position: "50% 60%" },
            ]}
          />
        }
        aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
      >
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/75 via-ink/10 to-ink/35" />
        <Container className="w-full pb-28 pt-40 text-white md:pb-14">
          <h1 className="max-w-5xl text-[clamp(3.2rem,8.2vw,8.5rem)] leading-[0.95]">
            <SplitWords text={c.hero.title} />
          </h1>
          <div className="rise rise-3 mt-10 flex flex-wrap items-end justify-between gap-8">
            <p className="max-w-lg text-lg text-white/90">{c.hero.text}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={`/${lang}/daireler`} variant="light">
                {c.hero.cta}
              </ButtonLink>
              <Link2 href={`/${lang}/iletisim`}>{c.hero.secondary}</Link2>
            </div>
          </div>
        </Container>
      </HeroVideo>

      <Marquee
        items={[...c.facts.map((f) => `${f.value} ${f.label.toLocaleLowerCase(lang)}`), ...c.amenities.items.map((a) => a.title)]}
        className="border-b border-ink/15 py-7 font-display text-3xl md:text-5xl"
      />

      <Container className="grid gap-12 py-28 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-5 md:pt-10">
          <h2 className="text-5xl leading-[1.02] md:text-6xl">{c.story.title}</h2>
          <div className="mt-8 space-y-5 text-lg text-ink/80">
            {c.story.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-ink/20 pt-8">
            {c.facts.map((f) => (
              <div key={f.label}>
                <dt className="text-sm text-ink/65">{f.label}</dt>
                <dd className="font-display text-4xl leading-tight">
                  <CountUp value={f.value} locale={lang === "tr" ? "tr-TR" : "en-GB"} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="zoom reveal relative aspect-[4/5] md:col-span-7">
          <Photo name="olive" alt={c.gallery.items[3].caption} sizes="(min-width: 768px) 58vw, 100vw" />
        </div>
      </Container>

      <Container className="pb-28">
        <Heading title={c.unitsPage.title} lead={c.unitsPage.lead} className="mb-12" />
        <UnitList lang={lang} t={c.unitCards} />
        <p className="mt-5 max-w-2xl text-sm text-ink/65">{c.legal.price}</p>
      </Container>

      <section className="parallax unveil relative isolate flex min-h-[88svh] items-end overflow-hidden bg-olive-dark">
        <Photo name="pool" alt={c.gallery.items[1].caption} sizes="100vw" position="50% 60%" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
        <Container className="relative w-full pb-8 text-sm text-white/90">
          {c.gallery.items[1].caption}. {c.legal.render}
        </Container>
      </section>

      <div className="bg-chalk py-28">
        <Container>
          <Heading title={c.selector.title} lead={c.selector.lead} className="mb-12" />
          <p className="-mt-6 mb-10 font-display text-3xl text-terra">
            {lang === "tr" ? `${units.length} daireden ${free}'i müsait` : `${free} of ${units.length} homes available`}
          </p>
          <UnitSelector t={c.selector} lang={lang} />
        </Container>
      </div>

      <section className="bg-olive-dark py-24 text-chalk lg:py-0">
        <HorizontalScroll>
          <div className="flex w-[78vw] shrink-0 flex-col justify-center lg:w-[30rem]">
            <h2 className="text-5xl leading-[1] md:text-7xl">{c.gallery.title}</h2>
            <p className="mt-6 max-w-sm text-lg text-chalk/75">{c.gallery.lead}</p>
            <div className="mt-10">
              <ButtonLink href={`/${lang}/galeri`} variant="light">
                {c.gallery.title}
              </ButtonLink>
            </div>
          </div>
          {c.gallery.items.map((g, i) => (
            <figure key={g.caption} className={`shrink-0 ${i % 2 ? "w-[62vw] lg:w-[26rem]" : "w-[82vw] lg:w-[42rem]"}`}>
              <div className={`zoom relative bg-ink ${i % 2 ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
                <Photo name={photoFor[g.variant]} alt={g.caption} sizes="(min-width: 1024px) 42rem, 82vw" />
              </div>
              <figcaption className="mt-3 text-sm text-chalk/70">{g.caption}</figcaption>
            </figure>
          ))}
        </HorizontalScroll>
      </section>

      <Container className="py-28">
        <Heading title={c.amenities.title} lead={c.amenities.lead} className="mb-16" />
        <AmenityGrid items={c.amenities.items} />
      </Container>

      <Container className="grid gap-14 pb-28 md:grid-cols-2 md:items-center">
        <div>
          <Heading title={c.location.title} lead={c.location.lead} className="mb-10" />
          <DistanceList t={c.location} />
        </div>
        <div className="zoom reveal relative aspect-[4/3]">
          <Photo name="sea" alt={c.location.title} sizes="(min-width: 768px) 45vw, 100vw" />
        </div>
      </Container>

      <Container className="pb-28">
        <Heading title={c.payment.title} lead={c.payment.lead} className="mb-12" />
        <PaymentCalc t={c.payment} lang={lang} />
      </Container>

      <section className="relative isolate mb-28 overflow-hidden bg-olive-dark text-chalk">
        <Container className="grid items-end gap-10 py-24 md:grid-cols-[1.4fr_1fr]">
          <h2 className="reveal text-5xl leading-[1] md:text-7xl">
            {lang === "tr" ? "Denizi evden değil, bahçeden görün." : "See the sea from the garden, not just the window."}
          </h2>
          <div className="reveal">
            <p className="text-lg text-chalk/80">
              {lang === "tr"
                ? "Satış ofisinde maketi, daire planlarını ve güncel fiyat listesini birlikte inceleyelim."
                : "At the sales office we can go through the model, floor plans and the current price list together."}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={`/${lang}/iletisim`} variant="light">
                {c.hero.secondary}
              </ButtonLink>
              <a href={`tel:${siteConfig.phone}`} className="inline-flex h-12 items-center border border-chalk/60 px-7 text-[15px] hover:bg-chalk hover:text-ink">
                {siteConfig.phone}
              </a>
            </div>
          </div>
        </Container>
      </section>

      <Container>
        <Heading title={c.contact.title} lead={c.contact.lead} className="mb-12" />
        <ContactBlock lang={lang} dict={dict} t={c.contact} />
      </Container>
    </>
  );
}

// Fotoğraf üstünde çizgili ikincil düğme
function Link2({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex h-12 items-center border border-white/80 px-7 text-[15px] font-medium text-white transition hover:bg-white hover:text-ink">
      {children}
    </Link>
  );
}
