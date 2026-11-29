import Link from "next/link";
import { HeroVideo } from "@/kit/components/HeroVideo";
import { schedule } from "@/site/content";
import { loadPage } from "@/site/page";
import { Photo } from "@/site/Photo";
import { OpenStatus, QuickBook } from "@/site/Live";
import {
  ButtonLink,
  Container,
  Heading,
  InfoPanel,
  Kicker,
  ReservationForm,
  SignatureCards,
} from "@/site/blocks";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang, dict, c } = await loadPage(params);

  return (
    <>
      {/* ---------- Açılış ---------- */}
      <HeroVideo
        // Gerçek közde et videosu gelince: desktopSrc="/video/acilis-16x9.mp4"
        //                                  mobileSrc="/video/acilis-9x16.mp4"
        heightClassName="min-h-[calc(100svh-4.5rem)]"
        fallbackClassName="bg-coal grain"
        backdrop={
          // Fotoğraf dikey: geniş ekranda sağ tarafa yaslanır, böylece et ve alev kırpılmadan görünür.
          <div className="absolute inset-0 md:left-[36%]">
            <Photo name="hero" alt="" priority sizes="(min-width: 768px) 64vw, 100vw" position="50% 36%" />
          </div>
        }
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-coal via-coal/50 to-coal/10 md:bg-gradient-to-r md:from-coal md:from-36% md:via-coal/60 md:via-52% md:to-coal/0 md:to-80%"
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 hidden h-40 bg-gradient-to-t from-coal to-transparent md:block" />
        <Container className="w-full pb-10 pt-40 md:pb-14">
          <OpenStatus schedule={schedule} labels={c.status} className="text-sm text-cream/85" />
          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.34em] text-copper">{c.hero.eyebrow}</p>
          <h1 className="mt-5 max-w-3xl font-display text-[clamp(3.6rem,10vw,8.5rem)] font-medium leading-[0.92] tracking-tight">
            {c.hero.title}
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-cream/85">{c.hero.text}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href={`/${lang}/rezervasyon`}>{c.hero.cta}</ButtonLink>
            <ButtonLink href={`/${lang}/menu`} variant="ghost">
              {c.hero.secondary}
            </ButtonLink>
          </div>
          <div className="mt-14 hidden max-w-3xl md:block">
            <QuickBook lang={lang} times={c.reservation.times} guests={c.reservation.guests} labels={c.quick} />
            <Link href={`/${lang}/ozel-davetler`} className="mt-3 inline-block text-sm text-cream/70 underline-offset-4 hover:text-copper hover:underline">
              {c.quick.group} →
            </Link>
          </div>
        </Container>
        <span className="absolute bottom-3 right-4 text-[11px] text-cream/45">{c.legal.representative}</span>
      </HeroVideo>

      {/* ---------- Kısa bilgiler ---------- */}
      <div className="border-y border-cream/10 bg-char">
        <Container>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {c.facts.map((f, i) => (
              <div
                key={f.label}
                className={`px-2 py-9 text-center ${i % 2 ? "border-l border-cream/10" : ""} ${i > 1 ? "border-t border-cream/10 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
              >
                <dd className="font-display text-4xl font-medium text-copper md:text-5xl">{f.value}</dd>
                <dt className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-muted">{f.label}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </div>

      {/* ---------- Tanıtım ---------- */}
      <Container className="grid gap-14 py-28 md:grid-cols-2 md:items-center md:py-36">
        <div className="relative">
          <div className="relative aspect-[4/5] w-[82%] overflow-hidden bg-ash">
            <Photo name="kesim" alt="" sizes="(min-width: 768px) 40vw, 80vw" position="60% 50%" />
          </div>
          <div className="absolute -bottom-10 right-0 aspect-square w-[46%] overflow-hidden border-8 border-coal bg-ash">
            <Photo name="mutfak" alt="" sizes="(min-width: 768px) 22vw, 45vw" position="55% 50%" />
          </div>
        </div>
        <div className="md:pl-6">
          <Kicker>{c.intro.kicker}</Kicker>
          <h2 className="mt-5 font-display text-4xl font-medium leading-[1.08] text-balance md:text-6xl">{c.intro.title}</h2>
          <div className="mt-7 space-y-4 text-lg leading-relaxed text-muted">
            {c.intro.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ButtonLink href={`/${lang}/hikaye`} variant="text" className="mt-9">
            {c.intro.link}
          </ButtonLink>
        </div>
      </Container>

      {/* ---------- İmza tabaklar ---------- */}
      <section className="bg-char py-28 md:py-32">
        <Container>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <Heading kicker={c.signatures.kicker} title={c.signatures.title} lead={c.signatures.lead} />
            <ButtonLink href={`/${lang}/menu`} variant="ghost" className="shrink-0">
              {c.signatures.all}
            </ButtonLink>
          </div>
          <div className="mt-14">
            <SignatureCards lang={lang} t={c.menuPage} />
          </div>
        </Container>
      </section>

      {/* ---------- Süreç ---------- */}
      <Container className="py-28 md:py-36">
        <Heading kicker={c.process.kicker} title={c.process.title} center />
        <ol className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {c.process.steps.map((s, i) => (
            <li key={s.title}>
              <div className="relative aspect-[3/4] overflow-hidden bg-ash">
                <Photo name={s.photo} alt="" sizes="(min-width: 768px) 30vw, 100vw" />
                <span className="absolute left-5 top-4 font-display text-7xl font-medium text-cream/90 drop-shadow-lg">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-6 font-display text-3xl font-medium">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </Container>

      {/* ---------- Salon ---------- */}
      <section className="grain relative isolate flex min-h-[80svh] items-center overflow-hidden">
        <Photo name="salon" alt={c.gallery.items[1].caption} position="50% 55%" className="-z-20" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-coal/60" />
        <Container className="py-24 text-center">
          <p className="mx-auto max-w-4xl font-display text-5xl font-medium italic leading-tight text-balance md:text-7xl">
            “{c.room.quote}”
          </p>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-cream/85">{c.room.text}</p>
          <ButtonLink href={`/${lang}/galeri`} variant="ghost" className="mt-10">
            {c.room.cta}
          </ButtonLink>
        </Container>
      </section>

      {/* ---------- Şarap ve bar ---------- */}
      <Container className="grid gap-14 py-28 md:grid-cols-[1fr_1.1fr] md:items-center md:py-36">
        <div className="grid grid-cols-2 gap-4">
          <div className="relative col-span-1 row-span-2 aspect-[3/5] overflow-hidden bg-ash">
            <Photo name="sarap" alt="" sizes="(min-width: 768px) 25vw, 50vw" />
          </div>
          <div className="relative aspect-square overflow-hidden bg-ash">
            <Photo name="kokteyl" alt="" sizes="(min-width: 768px) 25vw, 50vw" position="45% 60%" />
          </div>
          <div className="relative aspect-square overflow-hidden bg-ash">
            <Photo name="sos" alt="" sizes="(min-width: 768px) 25vw, 50vw" />
          </div>
        </div>
        <div>
          <Heading kicker={c.bar.kicker} title={c.bar.title} lead={c.bar.text} />
          <dl className="mt-10 divide-y divide-smoke/70 border-y border-smoke/70">
            {c.bar.items.map((it) => (
              <div key={it.title} className="py-5">
                <dt className="font-display text-2xl">{it.title}</dt>
                <dd className="mt-1 text-muted">{it.text}</dd>
              </div>
            ))}
          </dl>
          <ButtonLink href={`/${lang}/menu#icecek`} variant="text" className="mt-8">
            {c.bar.cta}
          </ButtonLink>
        </div>
      </Container>

      {/* ---------- Özel davetler ---------- */}
      <section className="bg-char">
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-[60svh] md:min-h-[80svh]">
            <Photo name="ozel-salon" alt={c.gallery.items[6].caption} sizes="(min-width: 768px) 50vw, 100vw" position="50% 60%" />
          </div>
          <div className="flex items-center px-5 py-20 md:px-16">
            <div className="max-w-lg">
              <Heading kicker={c.eventsTeaser.kicker} title={c.eventsTeaser.title} lead={c.eventsTeaser.text} />
              <ul className="mt-8 space-y-3">
                {c.eventsTeaser.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-cream/90">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-copper" />
                    {p}
                  </li>
                ))}
              </ul>
              <ButtonLink href={`/${lang}/ozel-davetler`} className="mt-10">
                {c.eventsTeaser.cta}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Basın ---------- */}
      <Container className="py-20 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-muted">{c.press.title}</p>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-14 gap-y-5 font-display text-3xl italic text-cream/70">
          {c.press.items.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <p className="mt-6 text-xs text-muted/80">{c.press.note}</p>
      </Container>

      {/* ---------- Rezervasyon ---------- */}
      <section className="border-t border-cream/10 bg-char py-28 md:py-32">
        <Container className="grid gap-16 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <Heading kicker={c.booking.kicker} title={c.booking.title} lead={c.booking.lead} />
            <div className="mt-12">
              <ReservationForm lang={lang} dict={dict} t={c.reservation} />
            </div>
          </div>
          <aside className="lg:border-l lg:border-cream/10 lg:pl-16">
            <div className="relative mb-10 aspect-[16/10] overflow-hidden bg-ash">
              <Photo name="koz" alt={c.gallery.items[0].caption} sizes="(min-width: 1024px) 35vw, 100vw" position="50% 70%" />
            </div>
            <InfoPanel c={c} />
          </aside>
        </Container>
      </section>
    </>
  );
}
