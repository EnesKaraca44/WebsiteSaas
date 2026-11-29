import type { Metadata } from "next";
import { siteConfig } from "@/kit/config";
import { ButtonLink, Container, InfoPanel, PageHero, ReservationForm, phoneLabel, waHref } from "@/site/blocks";
import { PrefillFromQuery } from "@/site/Live";
import { loadPage, pageMeta } from "@/site/page";

export function generateMetadata({ params }: PageProps<"/[lang]/rezervasyon">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.reservation, "/rezervasyon");
}

export default async function Reservation({ params }: PageProps<"/[lang]/rezervasyon">) {
  const { lang, dict, c } = await loadPage(params);
  const r = c.reservation;

  return (
    <>
      <PageHero title={r.title} lead={r.lead} kicker={c.booking.kicker} photo="salon" position="50% 55%" badge={c.legal.representative} />

      <Container className="grid gap-16 py-20 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <ReservationForm lang={lang} dict={dict} t={r} />
          <PrefillFromQuery />
        </div>

        <aside className="space-y-12 lg:border-l lg:border-cream/10 lg:pl-16">
          <div className="border border-copper/40 bg-char p-6">
            <h2 className="font-display text-3xl font-medium">{r.altTitle}</h2>
            <p className="mt-2 text-muted">{r.altText}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={waHref(c.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center bg-[#25D366] px-5 text-sm font-semibold text-black"
              >
                WhatsApp
              </a>
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex h-12 items-center border border-cream/30 px-5 text-sm font-semibold tabular-nums hover:border-copper hover:text-copper"
              >
                {phoneLabel}
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-display text-4xl font-medium">{r.rulesTitle}</h2>
            <dl className="mt-6 divide-y divide-smoke/70 border-y border-smoke/70">
              {r.rules.map((rule) => (
                <div key={rule.title} className="py-5">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.24em] text-copper">{rule.title}</dt>
                  <dd className="mt-2 text-cream/85">{rule.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-muted">{r.groupNote}</p>
            <ButtonLink href={`/${lang}/ozel-davetler`} variant="text" className="mt-3">
              {r.groupCta}
            </ButtonLink>
          </div>

          <InfoPanel c={c} />
        </aside>
      </Container>
    </>
  );
}
