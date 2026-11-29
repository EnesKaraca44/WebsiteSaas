import type { Metadata } from "next";
import { AmenityGrid, Container, PageHero } from "@/site/blocks";
import { loadPage, pageMeta } from "@/site/page";

export function generateMetadata({ params }: PageProps<"/[lang]/sosyal-alanlar">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.amenities, "/sosyal-alanlar");
}

export default async function Amenities({ params }: PageProps<"/[lang]/sosyal-alanlar">) {
  const { c } = await loadPage(params);

  return (
    <>
      <PageHero title={c.amenities.title} lead={c.amenities.lead} photo="pool" position="50% 60%" />
      <Container className="py-24">
        <AmenityGrid items={c.amenities.items} />
        <p className="mt-16 text-sm text-ink/65">{c.legal.render}</p>
      </Container>
    </>
  );
}
