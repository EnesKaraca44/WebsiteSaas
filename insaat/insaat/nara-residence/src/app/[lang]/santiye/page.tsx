import type { Metadata } from "next";
import { Container, CtaBand, PageHero } from "@/site/blocks";
import { fill, formatDate, progress } from "@/site/content";
import { loadPage, pageMeta } from "@/site/page";
import { Photo } from "@/site/Photo";

export function generateMetadata({ params }: PageProps<"/[lang]/santiye">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.site, "/santiye");
}

export default async function SiteProgress({ params }: PageProps<"/[lang]/santiye">) {
  const { lang, dict, c } = await loadPage(params);
  const pct = (n: number) => (lang === "tr" ? `%${n}` : `${n}%`);
  const bars = [
    { label: c.site.progress, percent: progress.overall, strong: true },
    ...progress.blocks.map((b) => ({ label: fill(c.site.blockLabel, { block: b.block }), percent: b.percent, strong: false })),
  ];

  return (
    <>
      <PageHero eyebrow={c.site.eyebrow} title={c.site.title} lead={c.site.lead} photo="site-kaba" position="50% 40%" />

      <Container className="py-24">
        {/* Özet: genel yüzde, blok bazında ilerleme, teslim */}
        <div className="grid gap-12 border-b border-ink/15 pb-16 lg:grid-cols-[1fr_1.3fr] lg:items-end lg:gap-20">
          <div>
            <p className="eyebrow text-terra">{c.site.progress}</p>
            <p className="mt-4 font-display text-[clamp(6rem,13vw,10rem)] leading-[0.85]">{pct(progress.overall)}</p>
            <p className="mt-5 text-sm text-ink/60">
              {c.site.lastUpdate}: {formatDate(c.site.entries[0].date, lang)}
            </p>
          </div>
          <div className="space-y-7">
            {bars.map((b) => (
              <div key={b.label}>
                <div className="mb-2 flex items-baseline justify-between text-sm">
                  <span className={b.strong ? "font-medium" : "text-ink/70"}>{b.label}</span>
                  <span className="tabular-nums">{pct(b.percent)}</span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={b.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={b.label}
                  className={`${b.strong ? "h-2" : "h-1"} bg-stone`}
                >
                  <div className={`h-full ${b.strong ? "bg-ink" : "bg-terra"}`} style={{ width: `${b.percent}%` }} />
                </div>
              </div>
            ))}
            <p className="flex items-baseline justify-between border-t border-ink/15 pt-5">
              <span className="text-sm text-ink/70">{c.hero.strip.delivery}</span>
              <span className="font-display text-3xl">{c.hero.delivery}</span>
            </p>
          </div>
        </div>

        <div className="mt-20 grid gap-20 lg:grid-cols-[1fr_22rem] lg:gap-16">
          {/* Tamamlananlar: en yeni üstte */}
          <section>
            <h2 className="eyebrow text-terra">{c.site.doneTitle}</h2>
            <ol className="mt-10 space-y-20">
              {c.site.entries.map((e) => (
                <li key={e.date} className="reveal grid gap-6 md:grid-cols-[10rem_1fr]">
                  <time dateTime={e.date} className="text-sm text-ink/60 md:pt-3">
                    {formatDate(e.date, lang)}
                  </time>
                  <div>
                    <h3 className="text-4xl leading-tight md:text-5xl">{e.title}</h3>
                    <p className="mt-3 max-w-xl text-ink/70">{e.text}</p>
                    {e.photo ? (
                      <div className="zoom relative mt-6 aspect-[16/10] bg-stone">
                        <Photo name={e.photo} alt={e.title} sizes="(min-width: 1024px) 50vw, 100vw" />
                      </div>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-16 text-sm text-ink/60">{c.legal.render}</p>
          </section>

          {/* Sıradaki adımlar: planlanan tarihler */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="eyebrow text-terra">{c.site.nextTitle}</h2>
            <ol className="relative mt-10 space-y-9 border-l border-dashed border-ink/30 pl-8">
              {c.site.milestones.map((m, i) => {
                const last = i === c.site.milestones.length - 1;
                return (
                  <li key={m.date} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[2.45rem] top-1.5 block h-3.5 w-3.5 rounded-full ${last ? "bg-terra" : "border border-ink/40 bg-sand"}`}
                    />
                    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink/50">
                      {c.site.planned} · {formatDate(m.date, lang)}
                    </p>
                    <h3 className={`mt-1 leading-tight ${last ? "text-3xl text-terra" : "text-2xl"}`}>{m.title}</h3>
                    <p className="mt-1 text-[15px] text-ink/65">{m.text}</p>
                  </li>
                );
              })}
            </ol>
          </aside>
        </div>
      </Container>

      <CtaBand
        lang={lang}
        c={c}
        whatsappMessage={dict.whatsappMessage}
        photo="site-temel"
        position="50% 45%"
        eyebrow={c.site.eyebrow}
        title={c.site.ctaTitle}
        text={c.site.ctaText}
      />
    </>
  );
}
