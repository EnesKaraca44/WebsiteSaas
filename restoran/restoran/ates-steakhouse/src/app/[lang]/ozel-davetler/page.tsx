import type { Metadata } from "next";
import { Container, EventForm, PageHero } from "@/site/blocks";
import { loadPage, pageMeta } from "@/site/page";

export function generateMetadata({
  params,
}: PageProps<"/[lang]/ozel-davetler">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.events, "/ozel-davetler");
}

export default async function Events({
  params,
}: PageProps<"/[lang]/ozel-davetler">) {
  const { lang, dict, c } = await loadPage(params);
  const e = c.events;

  return (
    <>
      <PageHero title={e.title} lead={e.lead} />
      <Container className="grid gap-16 py-16 md:grid-cols-2">
        <ul className="space-y-8">
          {e.types.map((type) => (
            <li key={type.title} className="border-l-2 border-ember pl-6">
              <h2 className="font-display text-3xl uppercase tracking-wide">
                {type.title}
              </h2>
              <p className="mt-2 text-lg text-muted">{type.text}</p>
            </li>
          ))}
        </ul>
        <EventForm lang={lang} dict={dict} t={e} />
      </Container>
    </>
  );
}
