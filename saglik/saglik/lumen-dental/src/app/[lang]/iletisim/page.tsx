import type { Metadata } from "next";
import { siteConfig } from "@/kit/config";
import { LeadForm } from "@/kit/components/LeadForm";
import { MapBlock } from "@/kit/components/MapBlock";
import { Container, PageTitle } from "@/lumen/components/sections";
import { loadPage, pageMeta } from "@/lumen/page-helpers";

export function generateMetadata({
  params,
}: PageProps<"/[lang]/iletisim">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.contact, "/iletisim");
}

export default async function Contact({
  params,
}: PageProps<"/[lang]/iletisim">) {
  const { lang, dict, c } = await loadPage(params);

  return (
    <>
      <PageTitle
        title={c.sections.contactTitle}
        lead={c.sections.contactLead}
        photo="bekleme"
        position="50% 80%"
        photoClassName="origin-[55%_92%] scale-[1.35]"
      />
      <Container className="grid gap-14 py-16 md:grid-cols-2">
        <LeadForm
          locale={lang}
          sector={siteConfig.sector}
          labels={dict.form}
        />
        <div className="space-y-6">
          <MapBlock site={siteConfig} labels={dict.map} />
          <p className="text-sm text-ink/70">{c.legal.disclaimer}</p>
        </div>
      </Container>
    </>
  );
}
