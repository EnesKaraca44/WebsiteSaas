import type { Metadata } from "next";
import { Container, ContactBlock, PageHero } from "@/site/blocks";
import { loadPage, pageMeta } from "@/site/page";

export function generateMetadata({ params }: PageProps<"/[lang]/iletisim">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.contact, "/iletisim");
}

export default async function Contact({ params }: PageProps<"/[lang]/iletisim">) {
  const { lang, dict, c } = await loadPage(params);

  return (
    <>
      <PageHero title={c.contact.title} lead={c.contact.lead} photo="living" position="50% 50%" />
      <Container className="py-24">
        <ContactBlock lang={lang} dict={dict} t={c.contact} />
        <p className="mt-12 max-w-2xl text-sm text-ink/65">{c.legal.price}</p>
      </Container>
    </>
  );
}
