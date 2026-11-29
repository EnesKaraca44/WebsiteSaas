import type { Metadata } from "next";
import { Container, CtaBand, PageHero, ReferenceTable, SectionHead } from "@/site/blocks";
import { loadPage, pageMeta } from "@/site/page";
import { ProjectFilter } from "@/site/ProjectFilter";

export function generateMetadata({ params }: PageProps<"/[lang]/projeler">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.projects, "/projeler");
}

export default async function Projects({ params }: PageProps<"/[lang]/projeler">) {
  const { lang, dict, c } = await loadPage(params);
  const p = c.projectsPage;

  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} lead={p.lead} photo="santiye-iskele" position="50% 40%" />

      {/* Fotoğraflı tüm projeler, türe göre süzgeçli */}
      <section className="py-28">
        <Container>
          <SectionHead split eyebrow={p.eyebrow} title={p.doneTitle} lead={c.current.lead} className="mb-12" />
          <ProjectFilter lang={lang} t={c.labels} />
        </Container>
      </section>

      {/* Referans listesi */}
      <section className="bg-white">
        <Container id="referanslar" className="scroll-mt-24 py-28">
          <SectionHead eyebrow={c.references.eyebrow} title={p.tableTitle} className="mb-12" />
          <ReferenceTable lang={lang} t={c.labels} />
          <p className="mt-6 text-sm text-steel">{c.legal.render}</p>
        </Container>
      </section>

      <CtaBand lang={lang} c={c} whatsappMessage={dict.whatsappMessage} />
    </>
  );
}
