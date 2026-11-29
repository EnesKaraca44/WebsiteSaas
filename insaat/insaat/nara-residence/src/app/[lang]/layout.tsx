import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Albert_Sans, Instrument_Serif } from "next/font/google";
import "../globals.css";
import { siteConfig } from "@/kit/config";
import { getDictionary } from "@/kit/dictionaries";
import { isLocale, locales, rtlLocales } from "@/kit/locales";
import { KitShell } from "@/kit/components/KitShell";
import { Footer, Header } from "@/site/Chrome";
import { content } from "@/site/content";

// latin-ext şart: ğ, ş, ı, İ gibi Türkçe harfler bu alt kümede.
const display = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext"],
});
const sans = Albert_Sans({
  variable: "--font-albert",
  subsets: ["latin", "latin-ext"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: `${siteConfig.name} · ${lang === "tr" ? "Urla'da denize bakan daireler" : "Sea-view homes in Urla"}`,
      template: `%s · ${siteConfig.name}`,
    },
    description: content[lang].hero.text,
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: siteConfig.name,
      description: content[lang].hero.text,
      locale: lang === "tr" ? "tr_TR" : "en_GB",
    },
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
  const t = content[lang];

  return (
    <html
      lang={lang}
      dir={rtlLocales.includes(lang) ? "rtl" : "ltr"}
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full pb-20 md:pb-0">
        <Header lang={lang} t={t} languageLabel={dict.common.language} whatsappMessage={dict.whatsappMessage} />
        <main>{children}</main>
        <Footer lang={lang} t={t} consentLabel={dict.consent.reopen} whatsappMessage={dict.whatsappMessage} />
        <KitShell dict={dict} />
      </body>
    </html>
  );
}
