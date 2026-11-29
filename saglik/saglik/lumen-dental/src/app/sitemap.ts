import type { MetadataRoute } from "next";
import { siteConfig } from "@/kit/config";
import { locales } from "@/kit/locales";
import { content } from "@/lumen/content";

// Her iki dilde de bulunan sayfalar.
const common = [
  "",
  "/tedaviler",
  ...content.tr.treatments.map((t) => `/tedaviler/${t.slug}`),
  "/doktorlar",
  "/once-sonra",
  "/surec",
  "/sss",
  "/iletisim",
];
// Sadece yabancı dilde bulunan sayfa (Türkçe sürümde fiyat yok).
const enOnly = ["/paketler"];

export default function sitemap(): MetadataRoute.Sitemap {
  const shared = common.flatMap((route) =>
    locales.map((locale) => ({
      url: `${siteConfig.url}/${locale}${route}`,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, `${siteConfig.url}/${l}${route}`]),
        ),
      },
    })),
  );
  const foreign = enOnly.map((route) => ({
    url: `${siteConfig.url}/en${route}`,
  }));
  return [...shared, ...foreign];
}
