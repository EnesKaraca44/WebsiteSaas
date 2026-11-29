import type { Metadata } from "next";
import { ContactForm, Container, InfoPanel, PageHero } from "@/site/blocks";
import { loadPage, pageMeta } from "@/site/page";

export function generateMetadata({ params }: PageProps<"/[lang]/iletisim">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.contact, "/iletisim");
}

export default async function Contact({ params }: PageProps<"/[lang]/iletisim">) {
  const { lang, dict, c } = await loadPage(params);

  return (
    <>
      <PageHero title={c.contact.title} lead={c.contact.lead} kicker={c.hero.eyebrow} photo="sarap" position="50% 40%" badge={c.legal.representative} />
      <Container className="grid gap-16 py-20 lg:grid-cols-[1.1fr_1fr]">
        <InfoPanel c={c} extended />
        <div className="lg:border-l lg:border-cream/10 lg:pl-16">
          <ContactForm lang={lang} dict={dict} title={c.contact.formTitle} />
        </div>
      </Container>
    </>
  );
}
