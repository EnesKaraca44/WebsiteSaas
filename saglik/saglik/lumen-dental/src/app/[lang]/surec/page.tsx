import type { Metadata } from "next";
import { Container, PageTitle, ProcessList } from "@/lumen/components/sections";
import { loadPage, pageMeta } from "@/lumen/page-helpers";

export function generateMetadata({
  params,
}: PageProps<"/[lang]/surec">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.process, "/surec");
}

export default async function Process({ params }: PageProps<"/[lang]/surec">) {
  const { c } = await loadPage(params);

  return (
    <>
      <PageTitle
        title={c.sections.processTitle}
        lead={c.sections.processLead}
        photo="klinik"
        position="65% 50%"
      />
      <Container className="py-16">
        <ProcessList steps={c.process} />
        <p className="mt-10 max-w-xl text-ink/75">{c.travelNote}</p>
      </Container>
    </>
  );
}
