import type { Metadata } from "next";
import { menu, pick } from "@/site/content";
import { ButtonLink, Container, Doneness, MenuList, PageHero, QrMenu } from "@/site/blocks";
import { loadPage, pageMeta } from "@/site/page";

export function generateMetadata({ params }: PageProps<"/[lang]/menu">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.menu, "/menu");
}

export default async function MenuPage({ params }: PageProps<"/[lang]/menu">) {
  const { lang, c } = await loadPage(params);
  const m = c.menuPage;

  return (
    <>
      <PageHero title={m.title} lead={m.lead} kicker={c.hero.eyebrow} photo="ribeye" position="50% 45%" badge={c.legal.representative} />

      {/* Kategori bağlantıları: kaydırırken üstte kalır, telefonda yana kayar */}
      <nav aria-label={m.title} className="sticky top-18 z-30 border-b border-cream/10 bg-coal/90 backdrop-blur-md">
        <Container>
          <ul className="-mx-5 flex gap-1 overflow-x-auto px-5 py-3 [scrollbar-width:none] md:mx-0 md:px-0">
            {menu.map((cat) => (
              <li key={cat.id} className="shrink-0">
                <a
                  href={`#${cat.id}`}
                  className="inline-flex h-10 items-center whitespace-nowrap border border-transparent px-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-cream/70 transition hover:border-copper hover:text-copper"
                >
                  {pick(cat.title, lang)}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <Container className="grid gap-16 py-20 lg:grid-cols-[1fr_340px]">
        <div className="max-w-3xl">
          <MenuList lang={lang} t={m} />
          <div className="mt-16 space-y-1 text-sm text-muted">
            <p>{m.price} {c.legal.prices}</p>
            <p>{m.allergy}</p>
            <p>{m.ageNote}</p>
          </div>
        </div>

        <aside className="space-y-8 lg:sticky lg:top-40 lg:self-start">
          <QrMenu lang={lang} t={m} />
          <div className="border border-copper/40 p-6">
            <h2 className="font-display text-3xl font-medium">{m.cta.title}</h2>
            <p className="mt-2 text-muted">{m.cta.text}</p>
            <ButtonLink href={`/${lang}/rezervasyon`} className="mt-6">
              {m.cta.button}
            </ButtonLink>
          </div>
        </aside>
      </Container>

      <Container className="pb-8">
        <Doneness t={m.doneness} />
      </Container>
    </>
  );
}
