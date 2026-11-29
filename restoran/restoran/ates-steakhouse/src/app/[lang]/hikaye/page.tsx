import type { Metadata } from "next";
import { ButtonLink, Container, Heading, Kicker, PageHero } from "@/site/blocks";
import { loadPage, pageMeta } from "@/site/page";
import { Photo } from "@/site/Photo";

export function generateMetadata({ params }: PageProps<"/[lang]/hikaye">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.story, "/hikaye");
}

export default async function Story({ params }: PageProps<"/[lang]/hikaye">) {
  const { lang, c } = await loadPage(params);
  const s = c.storyPage;

  return (
    <>
      <PageHero title={s.title} lead={s.lead} kicker={c.intro.kicker} photo="koz" position="50% 65%" badge={c.legal.representative} />

      {/* Bölümler: fotoğraf ve metin yer değiştirerek */}
      <Container className="space-y-28 py-28">
        {s.chapters.map((ch, i) => (
          <div key={ch.title} className="grid gap-12 md:grid-cols-2 md:items-center">
            <div className={`relative aspect-[4/3] overflow-hidden bg-ash ${i % 2 ? "md:order-2" : ""}`}>
              <Photo name={i === 0 ? "izgara-ates" : "mermer-et"} alt="" sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
            <div className={i % 2 ? "md:pr-10" : "md:pl-10"}>
              <span className="font-display text-7xl font-medium text-copper/80">0{i + 1}</span>
              <h2 className="mt-2 font-display text-4xl font-medium md:text-5xl">{ch.title}</h2>
              <p className="mt-6 text-lg leading-relaxed text-muted">{ch.text}</p>
            </div>
          </div>
        ))}
      </Container>

      {/* Şef */}
      <section className="bg-char py-28">
        <Container className="grid gap-14 md:grid-cols-[1fr_1.1fr] md:items-center">
          <div>
            <div className="relative aspect-[4/5] overflow-hidden bg-ash">
              <Photo name="mutfak" alt="" sizes="(min-width: 768px) 45vw, 100vw" position="55% 50%" />
            </div>
            <p className="mt-3 text-sm italic text-muted">{s.chefNote}</p>
          </div>
          <div>
            <Kicker>{s.chefTitle}</Kicker>
            <h2 className="mt-5 font-display text-5xl font-medium md:text-6xl">{s.chefName}</h2>
            <p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.24em] text-muted">{s.chefRole}</p>
            <p className="mt-8 text-lg leading-relaxed text-cream/85">{s.chefText}</p>
            <blockquote className="mt-10 border-l-2 border-copper pl-6 font-display text-3xl italic leading-snug text-cream">
              “{s.chefQuote}”
            </blockquote>
          </div>
        </Container>
      </section>

      {/* Değerler */}
      <Container className="py-28">
        <ul className="grid gap-px bg-smoke/70 md:grid-cols-3">
          {s.values.map((v, i) => (
            <li key={v.title} className="bg-coal p-10">
              <span className="font-display text-5xl text-copper">0{i + 1}</span>
              <h3 className="mt-5 font-display text-3xl font-medium">{v.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{v.text}</p>
            </li>
          ))}
        </ul>
      </Container>

      {/* Üreticiler */}
      <Container className="pb-8">
        <Heading title={s.suppliersTitle} />
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {s.suppliers.map((sp) => (
            <li key={sp.title} className="border-t border-copper/50 pt-6">
              <h3 className="font-display text-2xl font-medium">{sp.title}</h3>
              <p className="mt-2 text-muted">{sp.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-16">
          <ButtonLink href={`/${lang}/rezervasyon`}>{c.nav.cta}</ButtonLink>
        </div>
      </Container>
    </>
  );
}
