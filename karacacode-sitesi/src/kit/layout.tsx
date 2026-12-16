import Script from "next/script";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentType, ReactNode } from "react";
import { KitShell } from "./components/KitShell";
import { siteConfig } from "./config";
import { getDictionary, type Dictionary } from "./dictionaries";
import { isLocale, locales, ogLocales, rtlLocales, type Locale } from "./locales";

export type ChromeProps<C> = { lang: Locale; dict: Dictionary; c: C };

// Her projenin layout'u: yazı tipleri, üst menü, alt bilgi projeden gelir;
// WhatsApp çubuğu, çerez kutusu, SEO bilgisi kitten gelir.
export function makeLayout<C>({
  content,
  fontClass,
  Header,
  Footer,
  description,
  title,
  bodyClass = "min-h-full pb-20 md:pb-0",
  whatsappMessage,
  headScript,
}: {
  content: Record<Locale, C>;
  fontClass: string; // next/font değişken sınıfları: `${a.variable} ${b.variable}`
  Header: ComponentType<ChromeProps<C>>;
  Footer: ComponentType<ChromeProps<C>>;
  description: (c: C) => string;
  title?: (c: C) => string; // ana sayfanın Google başlığı (verilmezse site adı)
  bodyClass?: string;
  whatsappMessage?: (c: C) => string;
  headScript?: string; // sayfa boyanmadan önce çalışır (ör. kayıtlı temayı uygulamak)
}) {
  function generateStaticParams() {
    return locales.map((lang) => ({ lang }));
  }

  async function generateMetadata({
    params,
  }: {
    params: Promise<{ lang: string }>;
  }): Promise<Metadata> {
    const { lang } = await params;
    if (!isLocale(lang)) return {};
    return {
      metadataBase: new URL(siteConfig.url),
      title: { default: title?.(content[lang]) ?? siteConfig.name, template: `%s | ${siteConfig.name}` },
      description: description(content[lang]),
      openGraph: {
        type: "website",
        siteName: siteConfig.name,
        locale: ogLocales[lang],
        url: `/${lang}`,
        title: title?.(content[lang]) ?? siteConfig.name,
        description: description(content[lang]),
      },
      alternates: {
        canonical: `/${lang}`,
        languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])),
      },
    };
  }

  async function Layout({
    children,
    params,
  }: {
    children: ReactNode;
    params: Promise<{ lang: string }>;
  }) {
    const { lang } = await params;
    if (!isLocale(lang)) notFound();
    const dict = await getDictionary(lang);
    const c = content[lang];

    return (
      <html
        lang={lang}
        dir={rtlLocales.includes(lang) ? "rtl" : "ltr"}
        className={`${fontClass} h-full antialiased`}
        suppressHydrationWarning={Boolean(headScript)}
      >
        <body className={bodyClass}>
          {headScript ? (
            // App Router kök layout içinde beforeInteractive desteklenir; kural eski pages/_document içindir
            // eslint-disable-next-line @next/next/no-before-interactive-script-outside-document
            <Script id="kit-head-script" strategy="beforeInteractive">
              {headScript}
            </Script>
          ) : null}
          <Header lang={lang} dict={dict} c={c} />
          <main>{children}</main>
          <Footer lang={lang} dict={dict} c={c} />
          <KitShell dict={dict} whatsappMessage={whatsappMessage?.(c)} />
        </body>
      </html>
    );
  }

  return { generateStaticParams, generateMetadata, Layout };
}
