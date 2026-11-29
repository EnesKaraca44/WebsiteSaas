import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cormorant_Garamond, Geist } from "next/font/google";
import "../globals.css";
import { siteConfig } from "@/kit/config";
import { getDictionary } from "@/kit/dictionaries";
import { isLocale, locales, rtlLocales } from "@/kit/locales";
import { AnalyticsGate, ConsentBanner } from "@/kit/components/ConsentBanner";
import { ConceptNote } from "@/kit/components/ConceptNote";
import { JsonLd } from "@/kit/components/JsonLd";
import { WhatsAppBar } from "@/kit/components/WhatsAppBar";
import { SiteFooter } from "@/lumen/components/SiteFooter";
import { SiteHeader } from "@/lumen/components/SiteHeader";
import { content } from "@/lumen/content";

// latin-ext şart: ğ, ş, ı, İ gibi Türkçe harfler bu alt kümede.
const sans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});
const display = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const c = content[lang];

  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: siteConfig.name, template: `%s · ${siteConfig.name}` },
    description: c.hero.text,
    alternates: {
      canonical: `/${lang}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])),
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const c = content[lang];

  return (
    <html
      lang={lang}
      dir={rtlLocales.includes(lang) ? "rtl" : "ltr"}
      className={`${sans.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full pb-20 md:pb-0">
        <SiteHeader lang={lang} c={c} languageLabel={dict.common.language} />
        <main>{children}</main>
        <SiteFooter c={c} consentLabel={dict.consent.reopen} />
        {siteConfig.isConcept ? (
          <ConceptNote label={dict.notes.concept} />
        ) : null}
        <WhatsAppBar
          whatsapp={siteConfig.whatsapp}
          phone={siteConfig.phone}
          message={dict.whatsappMessage}
          labels={dict.common}
        />
        <ConsentBanner labels={dict.consent} />
        <AnalyticsGate analyticsId={siteConfig.analyticsId} />
        <JsonLd site={siteConfig} />
      </body>
    </html>
  );
}
