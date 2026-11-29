import type { Metadata } from "next";
import { Container, PageHero, ReservationForm } from "@/site/blocks";
import { loadPage, pageMeta } from "@/site/page";

export function generateMetadata({
  params,
}: PageProps<"/[lang]/rezervasyon">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.reservation, "/rezervasyon");
}

export default async function Reservation({
  params,
}: PageProps<"/[lang]/rezervasyon">) {
  const { lang, dict, c } = await loadPage(params);
  const r = c.reservation;

  return (
    <>
      <PageHero title={r.title} lead={r.lead} />
      <Container className="grid gap-16 py-16 md:grid-cols-2">
        <ReservationForm lang={lang} dict={dict} t={r} />
        <div>
          <h2 className="font-display text-3xl uppercase tracking-widest text-ember">
            {r.rulesTitle}
          </h2>
          <dl className="mt-6 divide-y divide-smoke">
            {r.rules.map((rule) => (
              <div key={rule.title} className="py-5">
                <dt className="font-display text-xl uppercase tracking-widest">
                  {rule.title}
                </dt>
                <dd className="mt-1 text-muted">{rule.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 border-l-2 border-copper pl-4 text-muted">
            {r.groupNote}
          </p>
        </div>
      </Container>
    </>
  );
}
