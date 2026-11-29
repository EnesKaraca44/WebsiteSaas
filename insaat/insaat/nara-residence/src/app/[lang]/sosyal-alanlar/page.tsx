import type { Metadata } from "next";
import { AmenityGrid, Container, CtaBand, PageHero, ServiceList } from "@/site/blocks";
import { loadPage, pageMeta } from "@/site/page";

export function generateMetadata({ params }: PageProps<"/[lang]/sosyal-alanlar">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.amenities, "/sosyal-alanlar");
}

export default async function Amenities({ params }: PageProps<"/[lang]/sosyal-alanlar">) {
  const { lang, dict, c } = await loadPage(params);

  return (
    <>
      <PageHero eyebrow={c.amenities.homeTitle} title={c.amenities.title} lead={c.amenities.lead} photo="pool" position="50% 60%" />
      <Container className="py-24">
        <AmenityGrid items={c.amenities.items} />
        <div className="mt-28">
          <ServiceList title={c.amenities.servicesTitle} items={c.amenities.services} />
        </div>
        <p className="mt-16 text-sm text-ink/60">{c.legal.render}</p>
      </Container>
      <CtaBand lang={lang} c={c} whatsappMessage={dict.whatsappMessage} photo="dining" position="50% 60%" />
    </>
  );
}
