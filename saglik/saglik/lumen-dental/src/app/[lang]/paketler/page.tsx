import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ButtonLink,
  Container,
  PackageCards,
  PageTitle,
} from "@/lumen/components/sections";
import { loadPage, pageMeta } from "@/lumen/page-helpers";

export function generateMetadata({
  params,
}: PageProps<"/[lang]/paketler">): Promise<Metadata> {
  return pageMeta(params, (c) => c.nav.packages, "/paketler", ["en"]);
}

export default async function Packages({
  params,
}: PageProps<"/[lang]/paketler">) {
  const { lang, c } = await loadPage(params);
  // Yasal kural: Türkçe sürümde fiyat ve paket sayfası yoktur.
  if (!c.packages) notFound();

  return (
    <>
      <PageTitle
        title={c.sections.packagesTitle}
        lead={c.sections.packagesLead}
      />
      <Container className="py-16">
        <PackageCards tiers={c.packages.tiers} popular={c.packages.popular} />
        <p className="mt-8 max-w-2xl text-sm italic text-ink/65">
          {c.packages.note}
        </p>
        <div className="mt-8">
          <ButtonLink href={`/${lang}/iletisim`}>{c.hero.cta}</ButtonLink>
        </div>
      </Container>
    </>
  );
}
