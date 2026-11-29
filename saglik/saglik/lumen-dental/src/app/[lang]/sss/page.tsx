import type { Metadata } from "next";
import { Container, FaqList, PageTitle } from "@/lumen/components/sections";
import { loadPage, pageMeta } from "@/lumen/page-helpers";

export function generateMetadata({
  params,
}: PageProps<"/[lang]/sss">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.faq, "/sss");
}

export default async function Faq({ params }: PageProps<"/[lang]/sss">) {
  const { c } = await loadPage(params);

  // Google'ın soru-cevap gösterimi için yapılandırılmış veri.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <PageTitle title={c.sections.faqTitle} />
      <Container className="max-w-3xl py-16">
        <FaqList items={c.faq} />
      </Container>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
