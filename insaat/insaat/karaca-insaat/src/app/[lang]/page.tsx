import { HeroVideo } from "@/kit/components/HeroVideo";
import { KenBurns } from "@/kit/components/KenBurns";
import { Marquee } from "@/kit/components/Marquee";
import { SplitWords } from "@/kit/components/SplitWords";
import { loadPage } from "@/site/page";
import {
  ArrowLink,
  ButtonLink,
  Container,
  CtaBand,
  News,
  ReferenceTable,
  SectionHead,
  Services,
  Stats,
  ValueGrid,
} from "@/site/blocks";
import { pct, projects } from "@/site/content";
import { Photo } from "@/site/Photo";
import { ProjectCard } from "@/site/ProjectCard";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang, dict, c } = await loadPage(params);
  const current = projects.filter((p) => p.demo);

  return (
    <>
      <HeroVideo
        // Gerçek şantiye / drone videosu gelince: desktopSrc="/video/acilis-16x9.mp4" mobileSrc="/video/acilis-9x16.mp4"
        heightClassName="min-h-[100svh]"
        fallbackClassName="bg-navy"
        backdrop={
          <KenBurns
            slides={[
              { src: "/img/santiye-iskele.jpg", position: "50% 45%" },
              { src: "/img/cam-cephe.jpg", position: "50% 40%" },
              { src: "/img/proje-park-avlu.jpg", position: "50% 50%" },
            ]}
          />
        }
      >
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep/90 via-navy-deep/55 to-navy-deep/15" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/80 via-transparent to-navy-deep/40" />
        <div className="w-full">
          <div className="mx-auto max-w-[90rem] px-5 pb-28 pt-36 text-white md:pb-12 lg:px-10">
            <p className="rise eyebrow text-white/80">{c.hero.eyebrow}</p>
            <h1 className="mt-6 max-w-5xl text-balance text-[clamp(3rem,7.4vw,7.5rem)] leading-[0.92]">
              <SplitWords text={c.hero.title} delay={150} />
            </h1>
            <p className="rise rise-3 mt-7 max-w-xl text-lg text-white/85">{c.hero.text}</p>
            <div className="rise rise-3 mt-8 flex flex-wrap gap-3">
              <ButtonLink href={`/${lang}/projeler`} variant="signal">
                {c.hero.cta}
              </ButtonLink>
              <ButtonLink href={`/${lang}/kentsel-donusum`} variant="lineLight" icon="renew">
                {c.hero.secondary}
              </ButtonLink>
            </div>
            <div className="rise rise-4 mt-14">
              <Stats items={c.stats} dark lang={lang} />
            </div>
          </div>
        </div>
      </HeroVideo>

      <Marquee
        items={projects.map((p) => `${p.name} · ${p.city}`)}
        className="display bg-ink py-5 text-xl font-bold uppercase tracking-[0.04em] text-white/85 md:text-2xl"
        separator="■"
      />

      {/* Devam eden projeler */}
      <Container className="py-28">
        <SectionHead split eyebrow={c.current.eyebrow} title={c.current.title} lead={c.current.lead} className="mb-14" />
        <ul className="grid gap-6 lg:grid-cols-3">
          {current.map((p) => (
            <li key={p.slug} className="reveal">
              <ProjectCard p={p} lang={lang} t={c.labels} tall />
            </li>
          ))}
        </ul>
        <ArrowLink href={`/${lang}/projeler`} className="mt-10">
          {c.current.more}
        </ArrowLink>
      </Container>

      {/* Hizmetler */}
      <section className="bg-navy py-28 text-white">
        <Container>
          <SectionHead split dark eyebrow={c.services.eyebrow} title={c.services.title} lead={c.services.lead} className="mb-14" />
          <Services t={c.services} />
        </Container>
      </section>

      {/* Kentsel dönüşüm */}
      <section className="py-28">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-20">
          <div className="relative">
            <div className="zoom reveal relative aspect-[4/5] bg-concrete">
              <Photo name="kentsel-havadan" alt={c.renewal.title} sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
            <div className="absolute -bottom-8 -right-4 hidden bg-signal p-6 md:block lg:-right-10">
              <p className="display text-5xl leading-none">{pct(0, lang)}</p>
              <p className="mt-2 max-w-[12rem] text-sm font-semibold">
                {lang === "tr" ? "Kat karşılığı modelde maliklerden inşaat bedeli" : "Construction cost to owners in the land-share model"}
              </p>
            </div>
          </div>
          <div>
            <SectionHead eyebrow={c.renewal.eyebrow} title={c.renewal.title} lead={c.renewal.lead} />
            <ol className="mt-10 space-y-5">
              {c.renewal.steps.map((s, i) => (
                <li key={s.title} className="flex gap-5 border-t border-ink/10 pt-5">
                  <span className="display flex h-10 w-10 shrink-0 items-center justify-center bg-ink text-lg text-signal">{i + 1}</span>
                  <div>
                    <p className="display text-2xl leading-tight">{s.title}</p>
                    <p className="mt-1 text-[15px] text-steel">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <ButtonLink href={`/${lang}/kentsel-donusum#form`} variant="dark" className="mt-10">
              {c.renewal.cta}
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Neden Karaca */}
      <section className="bg-white py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
            <div>
              <SectionHead eyebrow={c.why.eyebrow} title={c.why.title} />
              <div className="relative mt-10 aspect-[4/5] overflow-hidden bg-navy">
                <Photo name="vinc-panel" alt={c.why.title} sizes="(min-width: 1024px) 35vw, 100vw" position="50% 35%" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/90 to-transparent p-6 pt-20 text-white">
                  <p className="display text-5xl leading-none text-signal">{c.why.safety.value}</p>
                  <p className="mt-2 font-medium">{c.why.safety.label}</p>
                </div>
              </div>
            </div>
            <div className="lg:pt-24">
              <ValueGrid items={c.why.items} cols={2} />
              <div className="mt-6 grid gap-6 sm:grid-cols-[1.2fr_1fr]">
                <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                  <Photo name="saha-ekibi" alt={c.why.items[1].title} sizes="(min-width: 1024px) 35vw, 100vw" />
                </div>
                <div className="flex flex-col justify-between bg-navy p-7 text-white">
                  <p className="text-white/70">{c.about.qualityText}</p>
                  <ArrowLink href={`/${lang}/kurumsal`} className="mt-6 text-white">
                    {c.nav.about}
                  </ArrowLink>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Referanslar */}
      <Container className="py-28">
        <SectionHead split eyebrow={c.references.eyebrow} title={c.references.title} className="mb-12" />
        <ReferenceTable lang={lang} t={c.labels} limit={6} />
        <ArrowLink href={`/${lang}/projeler#referanslar`} className="mt-10">
          {c.references.more}
        </ArrowLink>
      </Container>

      {/* Haberler */}
      <section className="border-t border-ink/10 bg-concrete/50 py-28">
        <Container>
          <SectionHead eyebrow={c.news.eyebrow} title={c.news.title} className="mb-12" />
          <News lang={lang} t={c.news} />
        </Container>
      </section>

      <CtaBand lang={lang} c={c} whatsappMessage={dict.whatsappMessage} />
    </>
  );
}
