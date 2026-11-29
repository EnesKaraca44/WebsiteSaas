import type { Metadata } from "next";
import { Container, DoctorCards, PageTitle } from "@/lumen/components/sections";
import { loadPage, pageMeta } from "@/lumen/page-helpers";

export function generateMetadata({
  params,
}: PageProps<"/[lang]/doktorlar">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.doctors, "/doktorlar");
}

export default async function Doctors({
  params,
}: PageProps<"/[lang]/doktorlar">) {
  const { c } = await loadPage(params);

  return (
    <>
      <PageTitle
        title={c.sections.doctorsTitle}
        lead={c.sections.doctorsLead}
      />
      <Container className="py-16">
        <DoctorCards items={c.doctors} />
        <p className="mt-6 text-sm italic text-ink/65">
          {c.sections.doctorsPlaceholder}
        </p>
      </Container>
    </>
  );
}
