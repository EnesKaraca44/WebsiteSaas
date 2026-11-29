import type { Metadata } from "next";
import { Container, CtaBand, PageHero } from "@/site/blocks";
import { loadPage, pageMeta } from "@/site/page";
import { GalleryGrid } from "@/site/GalleryGrid";

export function generateMetadata({ params }: PageProps<"/[lang]/galeri">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.gallery, "/galeri");
}

// Ritim: geniş + dar, dar + geniş, iki eşit, sonda tam genişlik panorama (12 sütunlu ızgara).
const layout = [
  "md:col-span-8 aspect-[16/10]",
  "md:col-span-4 aspect-[4/5]",
  "md:col-span-4 aspect-[4/5]",
  "md:col-span-8 aspect-[16/10]",
  "md:col-span-6 aspect-[4/3]",
  "md:col-span-6 aspect-[4/3]",
  "md:col-span-12 aspect-[4/3] md:aspect-[21/9]",
];

export default async function Gallery({ params }: PageProps<"/[lang]/galeri">) {
  const { lang, dict, c } = await loadPage(params);

  return (
    <>
      <PageHero eyebrow={c.gallery.eyebrow} title={c.gallery.title} lead={c.gallery.lead} photo="sunset" position="50% 60%" />
      <Container className="py-24">
        <GalleryGrid
          items={c.gallery.items.map((g, i) => {
            const l = layout[i % layout.length].split(" ");
            return {
              photo: g.photo,
              caption: g.caption,
              cell: l.filter((x) => x.startsWith("md:col")).join(" "),
              ratio: l.filter((x) => !x.startsWith("md:col")).join(" "),
            };
          })}
          close={lang === "tr" ? "Kapat" : "Close"}
          prev={lang === "tr" ? "Önceki" : "Previous"}
          next={lang === "tr" ? "Sonraki" : "Next"}
        />
        <p className="mt-10 text-sm text-ink/60">{c.legal.render}</p>
      </Container>
      <CtaBand lang={lang} c={c} whatsappMessage={dict.whatsappMessage} photo="pool" position="50% 60%" />
    </>
  );
}
