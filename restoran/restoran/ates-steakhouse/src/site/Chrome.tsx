import Link from "next/link";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { siteConfig } from "@/kit/config";
import type { Locale } from "@/kit/locales";
import type { Texts } from "./content";

function links(lang: Locale, t: Texts) {
  return [
    { href: `/${lang}/menu`, label: t.nav.menu },
    { href: `/${lang}/rezervasyon`, label: t.nav.reservation },
    { href: `/${lang}/hikaye`, label: t.nav.story },
    { href: `/${lang}/ozel-davetler`, label: t.nav.events },
    { href: `/${lang}/galeri`, label: t.nav.gallery },
    { href: `/${lang}/iletisim`, label: t.nav.contact },
  ];
}

// Solda logo, sağda menü ve bakır "Masa ayırt" düğmesi.
export function Header({
  lang,
  t,
  languageLabel,
}: {
  lang: Locale;
  t: Texts;
  languageLabel: string;
}) {
  const items = links(lang, t);
  return (
    <header className="sticky top-0 z-40 border-b border-smoke/70 bg-coal/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4">
        <Link
          href={`/${lang}`}
          className="flex items-baseline gap-2 font-display text-3xl uppercase tracking-[0.18em]"
        >
          <span aria-hidden="true" className="text-ember">
            ▲
          </span>
          Ateş
          <span className="hidden text-xs tracking-[0.4em] text-muted sm:inline">
            Steakhouse
          </span>
        </Link>

        <nav aria-label="Ana menü" className="hidden items-center gap-7 text-sm uppercase tracking-widest xl:flex">
          {items.map((l) => (
            <Link key={l.href} href={l.href} className="whitespace-nowrap text-muted hover:text-cream">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <LanguageSwitcher current={lang} label={languageLabel} />
          <Link
            href={`/${lang}/rezervasyon`}
            className="hidden h-10 items-center whitespace-nowrap bg-copper px-5 font-display text-sm uppercase tracking-widest text-coal hover:bg-ember sm:inline-flex"
          >
            {t.nav.cta}
          </Link>
          <MobileMenu className="relative xl:hidden">
            <summary className="flex h-10 cursor-pointer list-none items-center border border-smoke px-4 text-sm uppercase tracking-widest">
              {t.nav.open}
            </summary>
            <nav aria-label="Telefon menüsü" className="absolute right-0 mt-2 w-64 border border-smoke bg-ash p-2 shadow-2xl">
              {items.map((l) => (
                <Link key={l.href} href={l.href} className="block px-3 py-3 uppercase tracking-widest hover:bg-smoke">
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

export function Footer({
  lang,
  t,
  consentLabel,
}: {
  lang: Locale;
  t: Texts;
  consentLabel: string;
}) {
  return (
    <footer className="mt-28 border-t border-smoke bg-ash">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <p
          aria-hidden="true"
          className="font-display text-[22vw] uppercase leading-none tracking-tight text-smoke/60 md:text-[14rem]"
        >
          Ateş
        </p>
        <div className="mt-8 grid gap-10 md:grid-cols-3">
          <address className="not-italic text-muted">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.city}
          </address>
          <ul className="space-y-2 text-muted">
            {links(lang, t).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-cream">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="space-y-1 text-sm text-muted">
            <p>{t.legal.prices}</p>
            <p>{t.legal.representative}</p>
            <p className="italic">{t.legal.concept}</p>
            <ConsentReopenButton
              label={consentLabel}
              className="mt-3 underline underline-offset-4 hover:text-cream"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
