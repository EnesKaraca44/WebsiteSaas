import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/kit/dictionaries";
import { isLocale, locales, type Locale } from "@/kit/locales";
import { content, type Content } from "./content";

// Her sayfanın başındaki ortak iş: dil geçerli mi, sözlük ve metinler hazır mı.
export async function loadPage(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return { lang, dict: await getDictionary(lang), c: content[lang] };
}

// Her sayfanın başlığı ve dil bağlantıları (hreflang).
// onlyIn: sayfa sadece bazı dillerde varsa (örn. Paketler sadece EN) burada belirtilir.
export async function pageMeta(
  params: Promise<{ lang: string }>,
  title: (c: Content) => string,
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
