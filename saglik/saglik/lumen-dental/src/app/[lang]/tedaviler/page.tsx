import type { Metadata } from "next";
import {
  Container,
  PageTitle,
  TreatmentCards,
} from "@/lumen/components/sections";
import { loadPage, pageMeta } from "@/lumen/page-helpers";

export function generateMetadata({
  params,
}: PageProps<"/[lang]/tedaviler">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.treatments, "/tedaviler");
}

export default async function Treatments({
  params,
}: PageProps<"/[lang]/tedaviler">) {
  const { lang, c } = await loadPage(params);

  return (
    <>
      <PageTitle
        title={c.sections.treatmentsTitle}
        lead={c.sections.treatmentsLead}
        photo="unite"
        position="55% 50%"
      />
      <Container className="py-16">
        <TreatmentCards
          lang={lang}
          items={c.treatments}
          more={c.sections.more}
        />
        <p className="mt-10 max-w-2xl text-sm text-ink/70">
          {c.legal.disclaimer}
        </p>
      </Container>
    </>
  );
}
