import type { Metadata } from "next";
import { Container, PageHero, photoFor } from "@/site/blocks";
import { loadPage, pageMeta } from "@/site/page";
import { GalleryGrid } from "@/site/GalleryGrid";

export function generateMetadata({ params }: PageProps<"/[lang]/galeri">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.gallery, "/galeri");
}

// Ritim: geniş, dar, dar, geniş... (12 sütunlu ızgarada karışık oranlar)
const layout = [
  "md:col-span-8 aspect-[16/10]",
  "md:col-span-4 aspect-[4/5]",
  "md:col-span-4 aspect-[4/5]",
  "md:col-span-8 aspect-[16/10]",
  "md:col-span-6 aspect-[4/3]",
  "md:col-span-6 aspect-[4/3]",
];

export default async function Gallery({ params }: PageProps<"/[lang]/galeri">) {
  const { lang, c } = await loadPage(params);

  return (
    <>
      <PageHero title={c.gallery.title} lead={c.gallery.lead} photo="sunset" position="50% 60%" />
      <Container className="py-24">
        <GalleryGrid
          items={c.gallery.items.map((g, i) => {
            const l = layout[i % layout.length].split(" ");
            return {
              photo: photoFor[g.variant],
              caption: g.caption,
              cell: l.filter((x) => x.startsWith("md:")).join(" "),
              ratio: l.filter((x) => x.startsWith("aspect")).join(" "),
            };
          })}
          close={lang === "tr" ? "Kapat" : "Close"}
          prev={lang === "tr" ? "Önceki" : "Previous"}
          next={lang === "tr" ? "Sonraki" : "Next"}
        />
        <p className="mt-10 text-sm text-ink/65">{c.legal.render}</p>
      </Container>
    </>
  );
}
