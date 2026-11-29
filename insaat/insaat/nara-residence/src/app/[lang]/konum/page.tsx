import type { Metadata } from "next";
import { Container, DistanceList, DistanceMap, PageHero, SalesOffice, SectionHead } from "@/site/blocks";
import { Icon } from "@/site/Icons";
import { loadPage, pageMeta } from "@/site/page";

export function generateMetadata({ params }: PageProps<"/[lang]/konum">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.location, "/konum");
}

export default async function Location({ params }: PageProps<"/[lang]/konum">) {
  const { dict, c } = await loadPage(params);

  return (
    <>
      <PageHero eyebrow={c.location.homeTitle} title={c.location.title} lead={c.location.lead} photo="sea" position="50% 55%" />

      <Container className="grid gap-14 py-24 lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-20">
        <div>
          <SectionHead eyebrow={c.location.eyebrow} title={c.location.homeTitle} />
          <div className="mt-8 space-y-5 text-lg text-ink/75">
            {c.location.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-12">
            <DistanceList t={c.location} />
          </div>
        </div>
        <div className="lg:sticky lg:top-28">
          <DistanceMap t={c.location} />
        </div>
      </Container>

      <section className="bg-stone/40 py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
          <div>
            <SectionHead eyebrow={c.contact.office.title} title={c.contact.homeTitle} lead={c.contact.lead} />
            <p className="eyebrow mt-12 text-terra">{c.contact.office.visitTitle}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {c.contact.office.visit.map((v) => (
                <li key={v} className="flex items-center gap-3">
                  <Icon name="check" className="h-4 w-4 text-terra" />
                  {v}
                </li>
              ))}
            </ul>
          </div>
          <SalesOffice c={c} whatsappMessage={dict.whatsappMessage} />
        </Container>
      </section>
    </>
  );
}
