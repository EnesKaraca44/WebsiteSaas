import type { Metadata } from "next";
import { Container, Faq, PageHero, RenewalForm, SectionHead, Steps, ValueGrid } from "@/site/blocks";
import { projects } from "@/site/content";
import { Icon } from "@/site/Icons";
import { loadPage, pageMeta } from "@/site/page";
import { Photo } from "@/site/Photo";

export function generateMetadata({ params }: PageProps<"/[lang]/kentsel-donusum">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.renewal, "/kentsel-donusum");
}

export default async function Renewal({ params }: PageProps<"/[lang]/kentsel-donusum">) {
  const { lang, dict, c } = await loadPage(params);
  const r = c.renewal;
  const sample = projects.find((p) => p.kind === "renewal");

  return (
    <>
      <PageHero eyebrow={r.eyebrow} title={r.title} lead={r.lead} photo="kentsel-havadan" position="50% 50%" />

      {/* Süreç */}
      <section className="bg-navy py-28 text-white">
        <Container>
          <SectionHead split dark eyebrow={r.eyebrow} title={lang === "tr" ? "Beş adımda yeni binanız." : "Your new building in five steps."} lead={r.lead} className="mb-16" />
          <Steps steps={r.steps} dark />
        </Container>
      </section>

      {/* Avantajlar */}
      <Container className="py-28">
        <SectionHead eyebrow={c.why.eyebrow} title={lang === "tr" ? "Malikler neden bizimle çalışıyor?" : "Why owners work with us"} className="mb-12" />
        <ValueGrid items={r.benefits} />
      </Container>

      {/* Örnek proje */}
      {sample ? (
        <section className="bg-white py-28">
          <Container className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div className="relative aspect-[4/5] overflow-hidden bg-navy">
              <Photo name="anahtar" alt={sample.name} sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
            <div>
              <p className="eyebrow text-steel">{c.labels.kind.renewal}</p>
              <h2 className="mt-5 text-5xl leading-[1] md:text-6xl">{sample.name}</h2>
              <p className="mt-3 flex items-center gap-2 text-steel">
                <Icon name="pin" className="h-4 w-4" />
                {sample.city} · {sample.delivery}
              </p>
              <dl className="mt-10 grid grid-cols-3 gap-6 border-t-2 border-ink pt-6">
                {[
                  [lang === "tr" ? "Eski daire" : "Old flats", "24"],
                  [lang === "tr" ? "Yeni bağımsız bölüm" : "New units", sample.size.value],
                  [lang === "tr" ? "Süre" : "Duration", lang === "tr" ? "21 ay" : "21 months"],
                ].map(([k, v]) => (
                  <div key={k} className="flex flex-col-reverse">
                    <dt className="mt-2 text-[13px] uppercase tracking-[0.12em] text-steel">{k}</dt>
                    <dd className="display text-5xl leading-none">{v}</dd>
                  </div>
                ))}
              </dl>
              <blockquote className="mt-10 border-l-4 border-signal pl-6 text-xl leading-relaxed">
                {lang === "tr"
                  ? "“Her ay gelen fotoğraflı rapor sayesinde 24 komşu olarak hiç tartışmadan yeni binamıza taşındık.”"
                  : "“The monthly photo reports meant all 24 neighbours moved into the new building without a single argument.”"}
                <footer className="mt-3 text-sm text-steel">{lang === "tr" ? "Bina yöneticisi (örnek görüş)" : "Building manager (sample quote)"}</footer>
              </blockquote>
            </div>
          </Container>
        </section>
      ) : null}

      {/* Form */}
      <section id="form" className="scroll-mt-20 py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <SectionHead eyebrow={r.eyebrow} title={r.formTitle} lead={r.formLead} />
            <ul className="mt-10 space-y-4">
              {r.benefits.map((b) => (
                <li key={b.title} className="flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-ink text-signal">
                    <Icon name={b.icon} className="h-5 w-5" />
                  </span>
                  <span>
                    <strong className="display block text-xl">{b.title}</strong>
                    <span className="text-[15px] text-steel">{b.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <RenewalForm lang={lang} dict={dict} c={c} />
        </Container>
      </section>

      <section className="border-t border-ink/10 bg-concrete/50 py-28">
        <Container>
          <Faq eyebrow={r.eyebrow} title={lang === "tr" ? "Kentsel dönüşümde sık sorulanlar" : "Urban renewal FAQ"} items={r.faq} />
        </Container>
      </section>
    </>
  );
}
