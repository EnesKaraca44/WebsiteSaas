import type { Metadata } from "next";
import { Container, ContactBlock, Faq, PageHero } from "@/site/blocks";
import { loadPage, pageMeta } from "@/site/page";

export function generateMetadata({ params }: PageProps<"/[lang]/iletisim">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.contact, "/iletisim");
}

export default async function Contact({ params }: PageProps<"/[lang]/iletisim">) {
  const { lang, dict, c } = await loadPage(params);

  return (
    <>
      <PageHero eyebrow={c.contact.eyebrow} title={c.contact.title} lead={c.contact.lead} photo="dining" position="50% 60%" />
      <Container className="py-24">
        <ContactBlock lang={lang} dict={dict} c={c} />
        <p className="mt-12 max-w-2xl text-sm text-ink/60">{c.legal.price}</p>
      </Container>
      <section className="border-t border-ink/10 bg-stone/40 py-24">
        <Container>
          <Faq t={c.faq} />
        </Container>
      </section>
    </>
  );
}
