import type { Metadata } from "next";
import { ButtonLink, Container, PageHero } from "@/site/blocks";
import { loadPage, pageMeta } from "@/site/page";
import { Photo } from "@/site/Photo";

export function generateMetadata({ params }: PageProps<"/[lang]/galeri">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.gallery, "/galeri");
}

// Düzen: her altı karede bir büyük kare, geri kalanı farklı oranlarda (dergi sayfası hissi).
// Altı karelik bir tur dört sütunu tam üç satır doldurur, sonda boşluk kalmaz.
const shapes = ["md:col-span-2 md:row-span-2", "", "md:row-span-2", "", "md:col-span-2", "md:col-span-2"];

export default async function Gallery({ params }: PageProps<"/[lang]/galeri">) {
  const { lang, c } = await loadPage(params);

  return (
    <>
      <PageHero title={c.gallery.title} lead={c.gallery.lead} kicker={c.room.quote} photo="salon" position="50% 55%" badge={c.legal.representative} />
      <Container className="py-20">
        <ul className="grid grid-flow-dense auto-rows-[220px] grid-cols-2 gap-3 md:auto-rows-[260px] md:grid-cols-4">
          {c.gallery.items.map((g, i) => (
            <li key={g.caption} className={`group relative overflow-hidden bg-ash ${shapes[i % shapes.length]}`}>
              <Photo name={g.photo} alt={g.caption} sizes="(min-width: 768px) 50vw, 50vw" className="transition duration-700 group-hover:scale-105" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-coal/80 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
              <p className="absolute bottom-3 left-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-cream/90">{g.caption}</p>
            </li>
          ))}
        </ul>
        <div className="mt-20 text-center">
          <p className="font-display text-4xl font-medium italic md:text-5xl">{c.gallery.cta}</p>
          <ButtonLink href={`/${lang}/rezervasyon`} className="mt-8">
            {c.nav.cta}
          </ButtonLink>
        </div>
      </Container>
    </>
  );
}
