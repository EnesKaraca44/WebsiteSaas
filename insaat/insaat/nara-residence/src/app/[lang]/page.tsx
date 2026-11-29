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
  ArrowLink,
  ButtonLink,
  Container,
  ContactBlock,
  CtaBand,
  Developer,
  DistanceList,
  DistanceMap,
  Faq,
  Highlights,
  SectionHead,
  ServiceList,
  UnitList,
} from "@/site/blocks";
import { Photo } from "@/site/Photo";
import { PaymentCalc, PaymentOptions } from "@/site/PaymentCalc";
import { UnitSelector } from "@/site/UnitSelector";
import { availableCount, formatTRY, typeKeys, unitTypes, units } from "@/site/content";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang, dict, c } = await loadPage(params);
  const free = availableCount();
  const minPrice = Math.min(...typeKeys.map((k) => unitTypes[k].price));
  const strip = [
    [c.hero.strip.from, formatTRY(minPrice, lang)],
    [c.hero.strip.types, typeKeys.join(" · ")],
    [c.hero.strip.delivery, c.hero.delivery],
    [c.hero.strip.available, `${free} / ${units.length}`],
  ];

  return (
    <>
      <HeroVideo
        // Gerçek drone videosu gelince: desktopSrc="/video/acilis-16x9.mp4"
        //                               mobileSrc="/video/acilis-9x16.mp4"
        //                               (fotoğraf, video yüklenene kadar poster olarak kalır)
        heightClassName="min-h-[100svh]"
        fallbackClassName="bg-olive-dark"
        backdrop={
          // İlk kare havuz: gün batımı karesi Kayra Butik Otel demosunun açılışıyla aynı fotoğraf,
          // vitrinde yan yana tekrar etmesin diye sona alındı.
          <KenBurns
            slides={[
              { src: "/img/pool.jpg", position: "50% 60%" },
              { src: "/img/living.jpg", position: "50% 50%" },
              { src: "/img/dining.jpg", position: "50% 60%" },
              { src: "/img/sunset.jpg", position: "50% 55%" },
            ]}
          />
        }
        aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
      >
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/85 via-ink/15 to-ink/45" />
        <Container className="w-full pb-28 pt-36 text-white md:pb-12">
          <p className="rise eyebrow text-white/85">{c.hero.eyebrow}</p>
          <h1 className="mt-6 max-w-5xl text-balance text-[clamp(3.2rem,8.2vw,8.5rem)] leading-[0.95]">
            <SplitWords text={c.hero.title} delay={150} />
          </h1>
          <div className="rise rise-3 mt-8 flex flex-wrap items-end justify-between gap-8">
            <p className="max-w-lg text-lg text-white/90">{c.hero.text}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={`/${lang}/daireler`} variant="light">
                {c.hero.cta}
              </ButtonLink>
              <ButtonLink href={`/${lang}/iletisim#randevu`} variant="lineLight">
                {c.hero.secondary}
              </ButtonLink>
            </div>
          </div>
          <dl className="rise rise-4 mt-12 grid grid-cols-2 md:grid-cols-4">
            {strip.map(([k, v]) => (
              <div key={k} className="flex flex-col-reverse border-t border-white/25 py-4 pr-4 md:py-5 md:not-first:border-l md:not-first:pl-6">
                <dt className="mt-1 text-[11px] font-medium uppercase tracking-[0.2em] text-white/65">{k}</dt>
                <dd className="font-display text-2xl md:text-3xl">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </HeroVideo>

      <Marquee
        items={[...c.facts.map((f) => `${f.value} ${f.label.toLocaleLowerCase(lang)}`), ...c.amenities.items.map((a) => a.title)]}
        className="border-b border-ink/15 py-6 font-display text-3xl italic text-ink/80 md:text-4xl"
      />

      {/* Proje hikâyesi */}
      <Container className="grid gap-16 py-28 md:grid-cols-12">
        <div className="md:col-span-5 md:pt-6">
          <p className="eyebrow text-terra">{c.story.eyebrow}</p>
          <h2 className="mt-5 text-5xl leading-[1.02] md:text-6xl">{c.story.title}</h2>
          <div className="mt-8 space-y-5 text-lg text-ink/75">
            {c.story.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-ink/20 pt-8">
            {c.facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse">
                <dt className="text-sm text-ink/60">{f.label}</dt>
                <dd className="font-display text-5xl leading-tight">
                  <CountUp value={f.value} locale={lang === "tr" ? "tr-TR" : "en-GB"} />
                </dd>
              </div>
            ))}
          </dl>
          <ArrowLink href={`/${lang}/galeri`} className="mt-10">
            {c.gallery.open}
          </ArrowLink>
        </div>
        <div className="relative md:col-span-7">
          <div className="zoom reveal relative aspect-[4/5] bg-stone">
            <Photo name="olive" alt={c.gallery.items[6].caption} sizes="(min-width: 768px) 58vw, 100vw" />
          </div>
          <div className="reveal absolute -bottom-12 -left-10 hidden w-[40%] border-[10px] border-sand md:block">
            <div className="relative aspect-[3/4] bg-stone">
              <Photo name="dining" alt={c.gallery.items[5].caption} sizes="24vw" position="50% 60%" />
            </div>
          </div>
        </div>
      </Container>

      {/* Neden Nara */}
      <section className="bg-stone/50 py-28">
        <Container>
          <SectionHead split eyebrow={c.highlights.eyebrow} title={c.highlights.title} lead={c.highlights.lead} className="mb-14" />
          <Highlights t={c.highlights} />
        </Container>
      </section>

      {/* Daire tipleri */}
      <Container className="py-28">
        <SectionHead split eyebrow={c.unitsPage.homeEyebrow} title={c.unitsPage.homeTitle} lead={c.unitsPage.homeLead} className="mb-14" />
        <UnitList lang={lang} t={c.unitCards} />
        <p className="mt-6 max-w-2xl text-sm text-ink/60">{c.legal.price}</p>
      </Container>

      <section className="parallax unveil relative isolate flex min-h-[88svh] items-end overflow-hidden bg-olive-dark">
        <Photo name="sunset" alt={c.gallery.items[0].caption} sizes="100vw" position="50% 55%" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
        <Container className="relative w-full pb-8 text-sm text-white/90">
          {c.gallery.items[0].caption}. {c.legal.render}
        </Container>
      </section>

      {/* Canlı stok */}
      <section id="daire-sec" className="scroll-mt-20 bg-chalk py-28">
        <Container>
          <SectionHead split eyebrow={c.selector.eyebrow} title={c.selector.title} lead={c.selector.lead} className="mb-12" />
          <UnitSelector t={c.selector} units={c.unitCards} lang={lang} />
        </Container>
      </section>

      {/* Yatay galeri */}
      <section className="bg-olive-dark py-24 text-chalk lg:py-0">
        <HorizontalScroll>
          <div className="flex w-[78vw] shrink-0 flex-col justify-center lg:w-[30rem]">
            <p className="eyebrow text-bronze-light">{c.gallery.eyebrow}</p>
            <h2 className="mt-5 text-5xl leading-[1] md:text-7xl">{c.gallery.lead}</h2>
            <div className="mt-10">
              <ButtonLink href={`/${lang}/galeri`} variant="light">
                {c.gallery.open}
              </ButtonLink>
            </div>
          </div>
          {c.gallery.items.map((g, i) => (
            <figure key={g.caption} className={`shrink-0 ${i % 2 ? "w-[62vw] lg:w-[26rem]" : "w-[82vw] lg:w-[42rem]"}`}>
              <div className={`zoom relative bg-ink ${i % 2 ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
                <Photo name={g.photo} alt={g.caption} sizes="(min-width: 1024px) 42rem, 82vw" />
              </div>
              <figcaption className="mt-3 flex gap-3 text-sm text-chalk/70">
                <span className="text-bronze-light">{String(i + 1).padStart(2, "0")}</span>
                {g.caption}
              </figcaption>
            </figure>
          ))}
        </HorizontalScroll>
      </section>

      {/* Sosyal alanlar */}
      <Container className="py-28">
        <SectionHead split eyebrow={c.amenities.eyebrow} title={c.amenities.homeTitle} lead={c.amenities.lead} className="mb-16" />
        <AmenityGrid items={c.amenities.items} />
        <div className="mt-24">
          <ServiceList title={c.amenities.servicesTitle} items={c.amenities.services} />
        </div>
      </Container>

      {/* Konum */}
      <section className="bg-stone/50 py-28">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-20">
          <div>
            <SectionHead eyebrow={c.location.eyebrow} title={c.location.homeTitle} lead={c.location.intro[0]} className="mb-10" />
            <DistanceList t={c.location} />
            <ArrowLink href={`/${lang}/konum`} className="mt-8">
              {c.location.title}
            </ArrowLink>
          </div>
          <DistanceMap t={c.location} />
        </Container>
      </section>

      {/* Ödeme */}
      <Container className="py-28">
        <SectionHead split eyebrow={c.payment.eyebrow} title={c.payment.title} lead={c.payment.lead} className="mb-12" />
        <PaymentCalc t={c.payment} lang={lang} />
        <div className="mt-12">
          <PaymentOptions t={c.payment} />
        </div>
      </Container>

      {/* Geliştirici */}
      <section className="bg-chalk py-28">
        <Container>
          <Developer t={c.developer} lang={lang} />
        </Container>
      </section>

      <CtaBand lang={lang} c={c} whatsappMessage={dict.whatsappMessage} />

      <Container className="py-28">
        <Faq t={c.faq} />
      </Container>

      <section className="border-t border-ink/10 bg-stone/40 py-28">
        <Container>
          <SectionHead eyebrow={c.contact.eyebrow} title={c.contact.homeTitle} lead={c.contact.lead} className="mb-12" />
          <ContactBlock lang={lang} dict={dict} c={c} />
        </Container>
      </section>
    </>
  );
}
