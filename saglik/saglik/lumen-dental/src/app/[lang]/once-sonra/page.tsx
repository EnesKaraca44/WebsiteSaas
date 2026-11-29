import type { Metadata } from "next";
import { BeforeAfter } from "@/lumen/components/BeforeAfter";
import { Container, PageTitle } from "@/lumen/components/sections";
import { loadPage, pageMeta } from "@/lumen/page-helpers";

export function generateMetadata({
  params,
}: PageProps<"/[lang]/once-sonra">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.beforeAfter, "/once-sonra");
}

export default async function BeforeAfterPage({
  params,
}: PageProps<"/[lang]/once-sonra">) {
  const { lang, c } = await loadPage(params);

  return (
    <>
      <PageTitle
        title={c.sections.beforeAfterTitle}
        lead={c.sections.beforeAfterLead}
      />
      <Container className="py-16">
        <div className="mx-auto max-w-4xl">
          {c.beforeAfter.items.map((item) => (
            <BeforeAfter
              key={item.title}
              title={item.title}
              before={c.beforeAfter.before}
              after={c.beforeAfter.after}
              procedureDate={item.procedureDate}
              photoDate={item.photoDate}
              procedureLabel={c.beforeAfter.procedureDate}
              photoLabel={c.beforeAfter.photoDate}
              placeholder={c.beforeAfter.placeholder}
              locale={lang}
              beforeImage="compareBefore"
              afterImage="compareAfter"
              conceptOnly
            />
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-sm text-ink/70">
          {c.legal.disclaimer}
        </p>
      </Container>
    </>
  );
}
