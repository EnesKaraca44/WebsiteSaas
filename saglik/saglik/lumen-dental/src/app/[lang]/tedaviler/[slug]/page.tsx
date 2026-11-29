import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/kit/locales";
import { content } from "@/lumen/content";
import { ButtonLink, Container, PageTitle } from "@/lumen/components/sections";
import type { PhotoKey } from "@/lumen/components/Photo";
import { loadPage } from "@/lumen/page-helpers";

export function generateStaticParams() {
  // Slug'lar iki dilde aynı.
  return content.tr.treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/tedaviler/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const treatment = content[lang].treatments.find((t) => t.slug === slug);
  if (!treatment) return {};

  return {
    title: treatment.title,
    description: treatment.summary,
    alternates: {
      canonical: `/${lang}/tedaviler/${slug}`,
      languages: Object.fromEntries(
        locales.map((l) => [l, `/${l}/tedaviler/${slug}`]),
      ),
    },
  };
}

export default async function Treatment({
  params,
}: PageProps<"/[lang]/tedaviler/[slug]">) {
  const { slug } = await params;
  const { lang, c } = await loadPage(params);
  const treatment = c.treatments.find((t) => t.slug === slug);
  if (!treatment) notFound();
  const treatmentPhoto: Record<string, PhotoKey> = {
    implant: "implant",
    "gulus-tasarimi": "smile",
    beyazlatma: "whitening",
    "seffaf-plak": "aligner",
    dolgu: "filling",
  };

  return (
    <>
      <PageTitle
        title={treatment.title}
        lead={treatment.summary}
        photo={treatmentPhoto[slug] ?? "klinik"}
        photoLabel={lang === "tr" ? "Temsili 3D konsept" : "Illustrative 3D concept"}
      />
      <Container className="grid gap-14 py-16 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-10">
          <p className="text-lg leading-relaxed text-ink/85">
            {treatment.intro}
          </p>

          <section>
            <h2 className="font-display text-3xl font-semibold">
              {c.sections.stepsTitle}
            </h2>
            <ol className="mt-5 space-y-3">
              {treatment.steps.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-cream"
                  >
                    {i + 1}
                  </span>
                  <span className="pt-1">{step}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="space-y-8 rounded-2xl bg-sand p-7 md:self-start">
          <section>
            <h2 className="font-display text-2xl font-semibold">
              {c.sections.suitableFor}
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-ink/80">
              {treatment.goodFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <p className="text-sm text-ink/75">{treatment.note}</p>
          <p className="text-sm italic text-ink/65">{c.legal.disclaimer}</p>
          <ButtonLink href={`/${lang}/iletisim`}>{c.hero.cta}</ButtonLink>
        </aside>
      </Container>
    </>
  );
}
