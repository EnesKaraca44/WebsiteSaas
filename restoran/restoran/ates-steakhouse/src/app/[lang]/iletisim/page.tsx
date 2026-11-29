import type { Metadata } from "next";
import { Container, Hours, PageHero } from "@/site/blocks";
import { loadPage, pageMeta } from "@/site/page";

export function generateMetadata({
  params,
}: PageProps<"/[lang]/iletisim">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.contact, "/iletisim");
}

export default async function Contact({
  params,
}: PageProps<"/[lang]/iletisim">) {
  const { dict, c } = await loadPage(params);

  return (
    <>
      <PageHero title={c.contact.title} lead={c.contact.lead} />
      <Container className="max-w-2xl py-16">
        <Hours dict={dict} />
      </Container>
    </>
  );
}
