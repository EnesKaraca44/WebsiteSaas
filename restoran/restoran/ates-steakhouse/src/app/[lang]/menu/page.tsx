import type { Metadata } from "next";
import { menu, pick } from "@/site/content";
import { Container, MenuList, PageHero, QrMenu } from "@/site/blocks";
import { loadPage, pageMeta } from "@/site/page";

export function generateMetadata({
  params,
}: PageProps<"/[lang]/menu">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.menu, "/menu");
}

export default async function MenuPage({ params }: PageProps<"/[lang]/menu">) {
  const { lang, c } = await loadPage(params);

  return (
    <>
      <PageHero title={c.menuPage.title} lead={c.menuPage.lead} />
      <Container className="grid gap-12 py-16 lg:grid-cols-[220px_1fr]">
        {/* Kategori bağlantıları: sayfa içinde atlar, kaydırırken görünür kalır */}
        <nav aria-label={c.menuPage.title} className="lg:sticky lg:top-24 lg:self-start">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 lg:flex-col lg:gap-3">
            {menu.map((cat) => (
              <li key={cat.id}>
                <a
                  href={`#${cat.id}`}
                  className="font-display text-lg uppercase tracking-widest text-muted hover:text-ember"
                >
                  {pick(cat.title, lang)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="max-w-3xl space-y-14">
          <MenuList lang={lang} t={c.menuPage} />
          <p className="text-sm text-muted">
            {c.menuPage.price} {c.menuPage.ageNote}
          </p>
          <QrMenu lang={lang} t={c.menuPage} />
        </div>
      </Container>
    </>
  );
}
