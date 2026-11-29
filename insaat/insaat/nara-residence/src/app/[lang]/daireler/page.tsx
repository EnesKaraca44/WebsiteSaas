import type { Metadata } from "next";
import { loadPage, pageMeta } from "@/site/page";
import { Container, CtaBand, PageHero, SectionHead, Specs } from "@/site/blocks";
import { FloorPlans } from "@/site/FloorPlans";
import { PaymentCalc, PaymentOptions } from "@/site/PaymentCalc";
import { UnitSelector } from "@/site/UnitSelector";

export function generateMetadata({ params }: PageProps<"/[lang]/daireler">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.units, "/daireler");
}

export default async function Units({ params }: PageProps<"/[lang]/daireler">) {
  const { lang, dict, c } = await loadPage(params);

  return (
    <>
      <PageHero eyebrow={c.unitsPage.eyebrow} title={c.unitsPage.title} lead={c.unitsPage.lead} photo="living" position="50% 50%" />

      <section className="py-24">
        <Container>
          <SectionHead split eyebrow={c.unitsPage.eyebrow} title={c.unitCards.planTitle} lead={c.unitCards.planLead} className="mb-12" />
          <FloorPlans t={c.unitCards} lang={lang} />
          <p className="mt-10 max-w-3xl text-sm text-ink/60">
            {c.legal.plan} {c.legal.price}
          </p>
        </Container>
      </section>

      <section id="daire-sec" className="scroll-mt-20 bg-chalk py-24">
        <Container>
          <SectionHead split eyebrow={c.selector.eyebrow} title={c.selector.title} lead={c.selector.lead} className="mb-12" />
          <UnitSelector t={c.selector} units={c.unitCards} lang={lang} />
        </Container>
      </section>

      <Container className="py-24">
        <SectionHead split eyebrow={c.specs.eyebrow} title={c.specs.title} className="mb-12" />
        <Specs t={c.specs} />
      </Container>

      <section className="bg-stone/40 py-24">
        <Container>
          <SectionHead split eyebrow={c.payment.eyebrow} title={c.payment.title} lead={c.payment.lead} className="mb-12" />
          <PaymentCalc t={c.payment} lang={lang} />
          <div className="mt-12">
            <PaymentOptions t={c.payment} />
          </div>
        </Container>
      </section>

      <CtaBand lang={lang} c={c} whatsappMessage={dict.whatsappMessage} photo="dining" position="50% 60%" />
    </>
  );
}
