import { HeroVideo } from "@/kit/components/HeroVideo";
import { siteConfig } from "@/kit/config";
import { loadPage } from "@/site/page";
import { ArtTile, FlameScene } from "@/site/Art";
import {
  ButtonLink,
  Container,
  Heading,
  Hours,
  ReservationForm,
  SignatureCards,
} from "@/site/blocks";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang, dict, c } = await loadPage(params);

  return (
    <>
      <HeroVideo
        // Gerçek közde et videosu gelince: desktopSrc="/video/acilis-16x9.mp4"
        //                                  mobileSrc="/video/acilis-9x16.mp4"
        heightClassName="min-h-[calc(100svh-4rem)]"
        fallbackClassName="bg-coal"
        backdrop={<FlameScene />}
        aiNote={siteConfig.aiVideoNote ? dict.notes.ai : undefined}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-coal via-coal/30 to-coal/60"
        />
        <Container className="w-full pb-20">
          <p className="mb-5 text-sm uppercase tracking-[0.35em] text-copper">
            {c.hero.eyebrow}
          </p>
          {/* Satır aralığı sıkı (0.9) olduğu için Ö, Ü, İ noktaları satırın üstüne taşar;
              pt-[0.18em] yazı boyuyla birlikte büyüyen bir boşluk bırakır, üstteki küçük yazıya değmez. */}
          <h1 className="pt-[0.18em] font-display text-[clamp(4.5rem,15vw,12rem)] uppercase leading-[0.9] tracking-tight">
            {c.hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-xl text-cream/85">{c.hero.text}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href={`/${lang}/rezervasyon`}>{c.hero.cta}</ButtonLink>
            <ButtonLink href={`/${lang}/menu`} variant="ghost">
              {c.hero.secondary}
            </ButtonLink>
          </div>
        </Container>
      </HeroVideo>

      <div className="border-y border-smoke bg-ash">
        <Container>
          <dl className="grid divide-smoke sm:grid-cols-3 sm:divide-x">
            {c.facts.map((f) => (
              <div key={f.label} className="px-6 py-8 text-center">
                <dd className="font-display text-4xl uppercase tracking-wide text-copper">
                  {f.value}
                </dd>
                <dt className="mt-1 text-sm uppercase tracking-[0.25em] text-muted">
                  {f.label}
                </dt>
              </div>
            ))}
          </dl>
        </Container>
      </div>

      <Container className="grid gap-12 py-24 md:grid-cols-2 md:items-center">
        <div>
          <Heading title={c.story.title} />
          <div className="-mt-6 space-y-4 text-lg text-muted">
            {c.story.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <ArtTile
          variant="steak"
          label="Ribeye"
          badge={c.legal.representative}
          className="aspect-[4/3]"
        />
      </Container>

      <Container className="pb-24">
        <Heading title={c.highlights.title} lead={c.highlights.lead} />
        <SignatureCards lang={lang} t={c.menuPage} />
        <div className="mt-8">
          <ButtonLink href={`/${lang}/menu`} variant="ghost">
            {c.highlights.all}
          </ButtonLink>
        </div>
      </Container>

      <Container className="pb-24">
        <Heading title={c.atmosphere.title} />
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2">
          {c.atmosphere.items.map((a, i) => (
            <li
              key={a.caption}
              className={i === 0 ? "col-span-2 row-span-2" : ""}
            >
              <ArtTile
                variant={a.variant}
                label={a.caption}
                badge={c.legal.representative}
                className={i === 0 ? "aspect-square md:h-full" : "aspect-[4/3]"}
              />
            </li>
          ))}
        </ul>
      </Container>

      <Container className="pb-24">
        <h2 className="text-center text-sm uppercase tracking-[0.35em] text-muted">
          {c.press.title}
        </h2>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-12 gap-y-4 font-display text-2xl uppercase tracking-widest text-cream/80">
          {c.press.items.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <p className="mt-4 text-center text-xs italic text-muted">{c.press.note}</p>
      </Container>

      <Container className="grid gap-14 md:grid-cols-2">
        <ReservationForm lang={lang} dict={dict} t={c.reservation} />
        <Hours dict={dict} />
      </Container>
    </>
  );
}
