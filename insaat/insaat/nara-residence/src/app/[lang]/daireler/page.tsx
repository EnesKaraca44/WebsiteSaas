import type { Metadata } from "next";
import { loadPage, pageMeta } from "@/site/page";
import { Container, Heading, PageHero } from "@/site/blocks";
import { FloorPlans } from "@/site/FloorPlans";
import { PaymentCalc } from "@/site/PaymentCalc";
import { UnitSelector } from "@/site/UnitSelector";

export function generateMetadata({ params }: PageProps<"/[lang]/daireler">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.units, "/daireler");
}

export default async function Units({ params }: PageProps<"/[lang]/daireler">) {
  const { lang, c } = await loadPage(params);

  return (
    <>
      <PageHero title={c.unitsPage.title} lead={c.unitsPage.lead} photo="arch" position="50% 40%" />
      <Container className="py-24">
        <Heading title={c.selector.title} lead={c.selector.lead} className="mb-12" />
        <UnitSelector t={c.selector} lang={lang} />
      </Container>
      <div className="bg-chalk py-24">
        <Container>
          <Heading title={c.unitCards.planTitle} className="mb-12" />
          <FloorPlans t={c.unitCards} lang={lang} />
          <p className="mt-10 max-w-2xl text-sm text-ink/65">{c.legal.price}</p>
        </Container>
      </div>
      <Container className="py-24">
        <Heading title={c.payment.title} lead={c.payment.lead} className="mb-12" />
        <PaymentCalc t={c.payment} lang={lang} />
      </Container>
    </>
  );
}
