import type { Metadata } from "next";
import { MapBlock } from "@/kit/components/MapBlock";
import { siteConfig } from "@/kit/config";
import { Container, DistanceList, PageHero } from "@/site/blocks";
import { loadPage, pageMeta } from "@/site/page";

export function generateMetadata({ params }: PageProps<"/[lang]/konum">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.location, "/konum");
}

export default async function Location({ params }: PageProps<"/[lang]/konum">) {
  const { dict, c } = await loadPage(params);

  return (
    <>
      <PageHero title={c.location.title} lead={c.location.lead} photo="sea" position="50% 55%" />
      <Container className="grid gap-16 py-24 md:grid-cols-2">
        <DistanceList t={c.location} />
        <MapBlock site={siteConfig} labels={dict.map} />
      </Container>
    </>
  );
}
