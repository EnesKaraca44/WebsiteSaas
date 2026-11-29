import type { Metadata } from "next";
import { siteConfig } from "@/kit/config";
import { ButtonLink, Container, CtaBand, PageHero, SectionHead, Stats, ValueGrid } from "@/site/blocks";
import { Icon } from "@/site/Icons";
import { loadPage, pageMeta } from "@/site/page";
import { Photo } from "@/site/Photo";

export function generateMetadata({ params }: PageProps<"/[lang]/kurumsal">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.about, "/kurumsal");
}

export default async function About({ params }: PageProps<"/[lang]/kurumsal">) {
  const { lang, dict, c } = await loadPage(params);
  const a = c.about;

  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} lead={a.lead} photo="genel-merkez" position="50% 55%" />

      {/* Hikâye */}
      <Container className="grid gap-14 py-28 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <SectionHead eyebrow={a.eyebrow} title={a.storyTitle} />
          <div className="mt-8 space-y-5 text-lg text-steel">
            {a.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden bg-navy lg:aspect-auto">
          <Photo name="ticari-cephe" alt={a.storyTitle} sizes="(min-width: 1024px) 45vw, 100vw" />
        </div>
      </Container>

      <section className="bg-navy py-20 text-white">
        <Container>
          <Stats items={c.stats} dark lang={lang} />
        </Container>
      </section>

      {/* Değerler */}
      <Container className="py-28">
        <SectionHead eyebrow={c.why.eyebrow} title={c.why.title} className="mb-12" />
        <ValueGrid items={a.values} />
      </Container>

      {/* Kilometre taşları */}
      <section className="bg-white py-28">
        <Container>
          <SectionHead eyebrow={a.eyebrow} title={a.timelineTitle} className="mb-14" />
          <ol className="grid gap-px bg-ink/10 ring-1 ring-ink/10 sm:grid-cols-2 lg:grid-cols-7">
            {a.timeline.map((m, i) => (
              <li key={m.year} className={`reveal p-6 ${i === a.timeline.length - 1 ? "bg-signal" : "bg-white"}`}>
                <p className="display text-4xl leading-none">{m.year}</p>
                <p className={`mt-4 text-[15px] ${i === a.timeline.length - 1 ? "text-ink" : "text-steel"}`}>{m.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Kalite ve iş güvenliği */}
      <Container className="grid gap-14 py-28 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div className="relative aspect-[16/11] overflow-hidden bg-navy">
          <Photo name="saha-ekibi" alt={a.qualityTitle} sizes="(min-width: 1024px) 45vw, 100vw" />
        </div>
        <div>
          <SectionHead eyebrow={c.why.items[1].title} title={a.qualityTitle} lead={a.qualityText} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {a.docs.map((d) => (
              <li key={d} className="flex items-start gap-3 border-l-4 border-signal bg-white px-4 py-3 text-[15px] font-medium">
                <Icon name="doc" className="mt-0.5 h-4 w-4 shrink-0 text-steel" />
                {d}
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-center gap-3 text-steel">
            <Icon name="helmet" className="h-6 w-6 text-signal-dark" />
            <span>
              <strong className="display text-2xl text-ink">{c.why.safety.value}</strong> {c.why.safety.label.toLocaleLowerCase(lang)}
            </span>
          </p>
        </div>
      </Container>

      {/* Ofisler ve kariyer */}
      <section className="bg-navy py-28 text-white">
        <Container className="grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <SectionHead dark eyebrow={a.officesTitle} title={a.officesTitle} className="mb-10" />
            <ul className="grid gap-px bg-white/10 sm:grid-cols-3">
              {a.offices.map((o) => (
                <li key={o.city} className="bg-navy-deep p-6">
                  <Icon name="pin" className="h-6 w-6 text-signal" />
                  <p className="display mt-5 text-2xl">{o.city}</p>
                  <p className="mt-2 text-[15px] text-white/65">{o.address}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-end border-t-[6px] border-signal bg-white p-8 text-ink">
            <Icon name="users" className="h-9 w-9 text-signal-dark" />
            <h2 className="mt-6 text-4xl">{a.careerTitle}</h2>
            <p className="mt-3 text-steel">{a.careerText}</p>
            <ButtonLink href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(a.careerTitle)}`} variant="dark" icon="mail" className="mt-8 self-start">
              {a.careerCta}
            </ButtonLink>
          </div>
        </Container>
      </section>

      <CtaBand lang={lang} c={c} whatsappMessage={dict.whatsappMessage} />
    </>
  );
}
