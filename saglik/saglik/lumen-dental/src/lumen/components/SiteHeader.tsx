import Link from "next/link";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import type { Locale } from "@/kit/locales";
import type { Content } from "../content";

type Props = { lang: Locale; c: Content; languageLabel: string };

export function SiteHeader({ lang, c, languageLabel }: Props) {
  const links = [
    { href: `/${lang}/tedaviler`, label: c.nav.treatments },
    { href: `/${lang}/doktorlar`, label: c.nav.doctors },
    { href: `/${lang}/once-sonra`, label: c.nav.beforeAfter },
    // Paketler (fiyat) sadece yabancı dil sürümünde yer alır.
    ...(c.packages
      ? [{ href: `/${lang}/paketler`, label: c.nav.packages }]
      : []),
    { href: `/${lang}/surec`, label: c.nav.process },
    { href: `/${lang}/sss`, label: c.nav.faq },
    { href: `/${lang}/iletisim`, label: c.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link
          href={`/${lang}`}
          className="font-display text-2xl font-semibold tracking-wide"
        >
          Lumen
          <span aria-hidden="true" className="text-gold">
            .
          </span>
          <span className="ml-2 hidden whitespace-nowrap text-xs font-sans font-normal uppercase tracking-[0.2em] text-oak sm:inline">
            Dental İstanbul
          </span>
        </Link>

        <nav
          aria-label="Ana menü"
          className="hidden items-center gap-6 whitespace-nowrap text-sm xl:flex"
        >
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="whitespace-nowrap hover:text-oak">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <LanguageSwitcher current={lang} label={languageLabel} />
          <Link
            href={`/${lang}/iletisim`}
            className="hidden h-10 items-center whitespace-nowrap rounded-full bg-ink px-5 text-sm font-semibold text-cream sm:inline-flex"
          >
            {c.nav.cta}
          </Link>

          {/* Telefon menüsü: JavaScript gerektirmez. */}
          <MobileMenu className="relative xl:hidden">
            <summary className="flex h-10 cursor-pointer list-none items-center rounded-full border border-ink/25 px-4 text-sm font-semibold">
              {c.nav.menu}
            </summary>
            <nav
              aria-label="Telefon menüsü"
              className="absolute right-0 mt-2 w-64 rounded-2xl border border-ink/10 bg-cream p-3 shadow-xl"
            >
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block rounded-lg px-3 py-3 hover:bg-sand"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
