import type { Metadata } from "next";
import { formatTRY } from "@/site/content";
import { Container, EventForm, Heading, PageHero } from "@/site/blocks";
import { loadPage, pageMeta } from "@/site/page";
import { Photo } from "@/site/Photo";

export function generateMetadata({ params }: PageProps<"/[lang]/ozel-davetler">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.events, "/ozel-davetler");
}

export default async function Events({ params }: PageProps<"/[lang]/ozel-davetler">) {
  const { lang, dict, c } = await loadPage(params);
  const e = c.events;

  return (
    <>
      <PageHero title={e.title} lead={e.lead} kicker={c.eventsTeaser.kicker} photo="ozel-salon" position="50% 60%" badge={c.legal.representative} />

      {/* Davet türleri */}
      <Container className="py-24">
        <ul className="grid gap-8 md:grid-cols-3">
          {e.types.map((type) => (
            <li key={type.title} className="group">
              <div className="relative aspect-[4/3] overflow-hidden bg-ash">
                <Photo name={type.photo} alt="" sizes="(min-width: 768px) 30vw, 100vw" className="transition duration-700 group-hover:scale-105" />
                <span className="absolute left-4 top-4 bg-coal/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-copper backdrop-blur">
                  {type.capacity}
                </span>
              </div>
              <h2 className="mt-6 font-display text-3xl font-medium">{type.title}</h2>
              <p className="mt-2 leading-relaxed text-muted">{type.text}</p>
            </li>
          ))}
        </ul>
      </Container>

      {/* Set menüler */}
      <section className="bg-char py-24">
        <Container>
          <Heading title={e.menusTitle} lead={e.menusLead} />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {e.menus.map((m, i) => (
              <article key={m.name} className={`border p-8 md:p-10 ${i === 1 ? "border-copper" : "border-smoke"}`}>
                <div className="flex items-baseline justify-between gap-4 border-b border-smoke/70 pb-6">
                  <h3 className="font-display text-4xl font-medium">{m.name}</h3>
                  <p className="text-right">
                    <span className="font-display text-3xl text-copper tabular-nums">{formatTRY(m.price, lang)}</span>
                    <span className="block text-xs uppercase tracking-[0.2em] text-muted">{e.perPerson}</span>
                  </p>
                </div>
                <ul className="mt-6 space-y-3">
                  {m.items.map((it) => (
                    <li key={it} className="flex items-center gap-3 text-cream/90">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-copper" />
                      {it}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">{c.legal.prices}</p>
        </Container>
      </section>

      {/* Talep formu */}
      <Container className="grid gap-16 py-24 lg:grid-cols-[1fr_1.1fr]">
        <div className="relative hidden min-h-[520px] overflow-hidden bg-ash lg:block">
          <Photo name="tomahawk" alt="" sizes="45vw" position="40% 50%" />
        </div>
        <EventForm lang={lang} dict={dict} t={e} />
      </Container>
    </>
  );
}
