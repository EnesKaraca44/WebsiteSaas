import type { Metadata, MetadataRoute } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { getDictionary, type Dictionary } from "./dictionaries";
import { isLocale, locales, ogLocales, type Locale } from "./locales";
import { buildSitemap } from "./sitemap";
import { siteConfig } from "./config";

export type PageCtx<C> = { lang: Locale; dict: Dictionary; c: C };

export type PageDef<C> = {
  slug: string; // adres: /tr/<slug>
  title: (c: C) => string;
  description?: (c: C) => string; // Google'da başlığın altında görünen açıklama
  render: (ctx: PageCtx<C>) => ReactNode;
  only?: readonly Locale[]; // sadece bazı dillerde varsa (örn. fiyat sayfası sadece EN)
};

// Sayfaları bir listeden üretir: ana sayfa + tek segmentli iç sayfalar.
// Projede route dosyaları 3 satırdır, asıl tasarım site/pages.tsx içinde yazılır.
export function makeSite<C>(
  content: Record<Locale, C>,
  home: (ctx: PageCtx<C>) => ReactNode,
  defs: PageDef<C>[],
) {
  async function ctxFor(langParam: string): Promise<PageCtx<C>> {
    if (!isLocale(langParam)) notFound();
    return {
      lang: langParam,
      dict: await getDictionary(langParam),
      c: content[langParam],
    };
  }

  async function Home({ params }: { params: Promise<{ lang: string }> }) {
    const { lang } = await params;
    return home(await ctxFor(lang));
  }

  async function Page({
    params,
  }: {
    params: Promise<{ lang: string; page: string }>;
  }) {
    const { lang, page } = await params;
    const def = defs.find((d) => d.slug === page);
    if (!def) notFound();
    const ctx = await ctxFor(lang);
    if (def.only && !def.only.includes(ctx.lang)) notFound();
    return def.render(ctx);
  }

  function generateStaticParams() {
    return defs.map((d) => ({ page: d.slug }));
  }

  async function generateMetadata({
    params,
  }: {
    params: Promise<{ lang: string; page: string }>;
  }): Promise<Metadata> {
    const { lang, page } = await params;
    const def = defs.find((d) => d.slug === page);
    if (!isLocale(lang) || !def) return {};
    const langs = def.only ?? locales;
    const title = def.title(content[lang]);
    const description = def.description?.(content[lang]);
    return {
      title,
      ...(description ? { description } : {}),
      openGraph: {
        type: "website",
        siteName: siteConfig.name,
        locale: ogLocales[lang],
        url: `/${lang}/${def.slug}`,
        title: `${title} | ${siteConfig.name}`,
        ...(description ? { description } : {}),
      },
      alternates: {
        canonical: `/${lang}/${def.slug}`,
        languages: Object.fromEntries(
          langs.map((l) => [l, `/${l}/${def.slug}`]),
        ),
      },
    };
  }

  function sitemap(): MetadataRoute.Sitemap {
    const shared = ["", ...defs.filter((d) => !d.only).map((d) => `/${d.slug}`)];
    const only: Partial<Record<Locale, string[]>> = {};
    for (const d of defs.filter((x) => x.only)) {
      for (const l of d.only!) (only[l] ??= []).push(`/${d.slug}`);
    }
    return buildSitemap(shared, only);
  }

  return { Home, Page, generateStaticParams, generateMetadata, sitemap };
}
