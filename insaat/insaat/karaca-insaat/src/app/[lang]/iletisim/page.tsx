import type { Metadata } from "next";
import { ContactForm, Container, OfficeCard, PageHero, SectionHead } from "@/site/blocks";
import { Icon } from "@/site/Icons";
import { loadPage, pageMeta } from "@/site/page";

export function generateMetadata({ params }: PageProps<"/[lang]/iletisim">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.contact, "/iletisim");
}

export default async function Contact({ params }: PageProps<"/[lang]/iletisim">) {
  const { lang, dict, c } = await loadPage(params);

  return (
    <>
      <PageHero eyebrow={c.contact.eyebrow} title={c.contact.title} lead={c.contact.lead} photo="genel-merkez" position="50% 50%" />

      <Container id="form" className="grid scroll-mt-20 gap-10 py-28 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm lang={lang} dict={dict} c={c} />
        </div>
        <div className="lg:col-span-5">
          <OfficeCard c={c} />
        </div>
      </Container>

      <section className="bg-white py-24">
        <Container>
          <SectionHead eyebrow={c.about.officesTitle} title={c.about.officesTitle} className="mb-10" />
          <ul className="grid gap-px bg-ink/10 ring-1 ring-ink/10 md:grid-cols-3">
            {c.about.offices.map((o, i) => (
              <li key={o.city} className={`p-7 ${i === 0 ? "bg-signal" : "bg-white"}`}>
                <Icon name="pin" className="h-6 w-6" />
                <p className="display mt-5 text-2xl">{o.city}</p>
                <p className={`mt-2 text-[15px] ${i === 0 ? "text-ink/80" : "text-steel"}`}>{o.address}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
