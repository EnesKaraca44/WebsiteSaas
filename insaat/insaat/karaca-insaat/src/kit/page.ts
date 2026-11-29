import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "./dictionaries";
import { isLocale, locales, type Locale } from "./locales";

// Her projede aynı iki yardımcı: dil kontrolü + sayfa başlığı / hreflang.
// Kullanım (projede src/site/page.ts):  export const { loadPage, pageMeta } = makePage(content);
export function makePage<C>(content: Record<Locale, C>) {
  async function loadPage(params: Promise<{ lang: string }>) {
    const { lang } = await params;
    if (!isLocale(lang)) notFound();
    return { lang, dict: await getDictionary(lang), c: content[lang] };
  }

  // onlyIn: sayfa sadece bazı dillerde varsa (örn. fiyat sayfası sadece EN) belirtilir.
  async function pageMeta(
    params: Promise<{ lang: string }>,
    title: (c: C) => string,
    path: string,
    onlyIn: readonly Locale[] = locales,
  ): Promise<Metadata> {
    const { lang } = await params;
    if (!isLocale(lang)) return {};
    return {
      title: title(content[lang]),
      alternates: {
        canonical: `/${lang}${path}`,
        languages: Object.fromEntries(onlyIn.map((l) => [l, `/${l}${path}`])),
      },
    };
  }

  return { loadPage, pageMeta };
}
