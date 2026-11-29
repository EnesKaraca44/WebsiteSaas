import type { MetadataRoute } from "next";
import { siteConfig } from "./config";
import { locales, type Locale } from "./locales";

// shared: iki dilde de var olan yollar. only: sadece belirli dillerde var olanlar.
export function buildSitemap(
  shared: string[],
  only: Partial<Record<Locale, string[]>> = {},
): MetadataRoute.Sitemap {
  const both = shared.flatMap((route) =>
    locales.map((locale) => ({
      url: `${siteConfig.url}/${locale}${route}`,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, `${siteConfig.url}/${l}${route}`]),
        ),
      },
    })),
  );
  const single = (Object.entries(only) as [Locale, string[]][]).flatMap(
    ([locale, routes]) =>
      routes.map((route) => ({ url: `${siteConfig.url}/${locale}${route}` })),
  );
  return [...both, ...single];
}
