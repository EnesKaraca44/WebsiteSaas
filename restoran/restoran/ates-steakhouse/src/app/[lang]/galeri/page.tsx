import type { Metadata } from "next";
import { ArtTile } from "@/site/Art";
import { Container, PageHero } from "@/site/blocks";
import { loadPage, pageMeta } from "@/site/page";

export function generateMetadata({
  params,
}: PageProps<"/[lang]/galeri">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.gallery, "/galeri");
}

export default async function Gallery({
  params,
}: PageProps<"/[lang]/galeri">) {
  const { c } = await loadPage(params);

  return (
    <>
      <PageHero title={c.gallery.title} lead={c.gallery.lead} />
      <Container className="py-16">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {c.gallery.items.map((g) => (
            <li key={g.caption}>
              <ArtTile
                variant={g.variant}
                label={g.caption}
                badge={c.legal.representative}
                className="aspect-[4/3]"
              />
              <p className="mt-2 text-sm uppercase tracking-widest text-muted">
                {g.caption}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
