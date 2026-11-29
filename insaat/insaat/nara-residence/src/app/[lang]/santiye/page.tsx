import type { Metadata } from "next";
import { Container, PageHero } from "@/site/blocks";
import { loadPage, pageMeta } from "@/site/page";
import { Photo, type PhotoKey } from "@/site/Photo";

export function generateMetadata({ params }: PageProps<"/[lang]/santiye">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.site, "/santiye");
}

// Kayıt sırasına göre şantiye fotoğrafları (en yeni üstte). Son kayıtta fotoğraf yok.
const sitePhotos: (PhotoKey | null)[] = ["site-kaba", "site-temel", null];

export default async function SiteProgress({ params }: PageProps<"/[lang]/santiye">) {
  const { lang, c } = await loadPage(params);
  const overall = c.site.entries[0].percent;
  const fmt = (iso: string) =>
    new Date(iso).toLocaleDateString(lang === "tr" ? "tr-TR" : "en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });

  return (
    <>
      <PageHero title={c.site.title} lead={c.site.lead} photo="site-kaba" position="50% 40%" />
      <Container className="max-w-4xl py-24">
        <div className="mb-20">
          <div className="mb-3 flex items-baseline justify-between">
            <span>{c.site.progress}</span>
            <span className="font-display text-5xl">%{overall}</span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={overall}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={c.site.progress}
            className="h-1.5 bg-stone"
          >
            <div className="h-1.5 bg-olive" style={{ width: `${overall}%` }} />
          </div>
        </div>

        <ol className="space-y-20">
          {c.site.entries.map((e, i) => (
            <li key={e.date} className="grid gap-6 md:grid-cols-[11rem_1fr]">
              <time dateTime={e.date} className="text-ink/70 md:pt-2">
                {fmt(e.date)}
              </time>
              <div>
                <h2 className="text-4xl leading-tight md:text-5xl">{e.title}</h2>
                <p className="mt-3 max-w-xl text-ink/75">{e.text}</p>
                {sitePhotos[i] ? (
                  <div className="relative mt-6 aspect-[16/10] overflow-hidden bg-stone">
                    <Photo name={sitePhotos[i]!} alt={e.title} sizes="(min-width: 768px) 60vw, 100vw" />
                  </div>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-16 text-sm text-ink/65">{c.legal.render}</p>
      </Container>
    </>
  );
}
