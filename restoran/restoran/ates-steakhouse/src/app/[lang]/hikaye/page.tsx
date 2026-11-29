import type { Metadata } from "next";
import { ArtTile } from "@/site/Art";
import { Container, PageHero } from "@/site/blocks";
import { loadPage, pageMeta } from "@/site/page";

export function generateMetadata({
  params,
}: PageProps<"/[lang]/hikaye">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.story, "/hikaye");
}

export default async function Story({ params }: PageProps<"/[lang]/hikaye">) {
  const { c } = await loadPage(params);
  const s = c.storyPage;

  return (
    <>
      <PageHero title={s.title} lead={s.lead} />
      <Container className="grid gap-14 py-16 md:grid-cols-2 md:items-center">
        <ArtTile
          variant="fire"
          label={s.title}
          badge={c.legal.representative}
          className="aspect-[4/3]"
        />
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-ember">
            {s.chefTitle}
          </p>
          <div className="mt-4 flex items-center gap-5">
            {/* Şef fotoğrafı yerine baş harfler: yapay zekâ ile sahte kişi görseli yapılmaz. */}
            <div
              aria-hidden="true"
              className="flex h-20 w-20 items-center justify-center border border-copper font-display text-3xl text-copper"
            >
              MK
            </div>
            <div>
              <h2 className="font-display text-4xl uppercase">{s.chefName}</h2>
              <p className="text-muted">{s.chefRole}</p>
            </div>
          </div>
          <p className="mt-6 text-lg text-muted">{s.chefText}</p>
          <p className="mt-3 text-sm italic text-muted">{s.chefNote}</p>
        </div>
      </Container>

      <Container className="pb-16">
        <ul className="grid gap-px bg-smoke md:grid-cols-3">
          {s.values.map((v, i) => (
            <li key={v.title} className="bg-coal p-8">
              <span className="font-display text-4xl text-ember">0{i + 1}</span>
              <h3 className="mt-3 font-display text-2xl uppercase tracking-widest">
                {v.title}
              </h3>
              <p className="mt-2 text-muted">{v.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
