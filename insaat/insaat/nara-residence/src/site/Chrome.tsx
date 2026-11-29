import Link from "next/link";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { siteConfig } from "@/kit/config";
import type { Locale } from "@/kit/locales";
import type { Texts } from "./content";
import { HeaderFrame } from "./HeaderFrame";

type NavProps = { lang: Locale; t: Texts; languageLabel: string };

function links(lang: Locale, t: Texts) {
  return [
    { href: `/${lang}/daireler`, label: t.nav.units },
    { href: `/${lang}/sosyal-alanlar`, label: t.nav.amenities },
    { href: `/${lang}/konum`, label: t.nav.location },
    { href: `/${lang}/galeri`, label: t.nav.gallery },
    { href: `/${lang}/santiye`, label: t.nav.site },
  ];
}

export function Header({ lang, t, languageLabel }: NavProps) {
  const items = links(lang, t);
  return (
    <HeaderFrame lang={lang}>
      <div className="mx-auto flex h-20 max-w-[88rem] items-center justify-between gap-6 px-5 lg:px-10">
        <Link href={`/${lang}`} className="font-display text-4xl leading-none">
          Nara
        </Link>

        <nav aria-label="Ana menü" className="hidden items-center gap-9 text-[15px] xl:flex">
          {items.map((l) => (
            <Link key={l.href} href={l.href} className="whitespace-nowrap opacity-90 hover:opacity-100 hover:underline hover:underline-offset-8">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <a href={`tel:${siteConfig.phone}`} className="hidden whitespace-nowrap text-[15px] opacity-90 hover:opacity-100 2xl:inline">
            {siteConfig.phone}
          </a>
          <LanguageSwitcher current={lang} label={languageLabel} />
          <Link
            href={`/${lang}/iletisim`}
            className="hidden h-10 items-center whitespace-nowrap border border-current px-5 text-[15px] hover:bg-white hover:text-ink sm:inline-flex"
          >
            {t.nav.cta}
          </Link>
          <MobileMenu className="relative xl:hidden">
            <summary className="flex h-10 cursor-pointer list-none items-center border border-current px-4 text-[15px]">{t.nav.menu}</summary>
            <nav aria-label="Telefon menüsü" className="absolute right-0 mt-2 w-64 bg-sand p-2 text-ink shadow-2xl ring-1 ring-ink/10">
              {items.map((l) => (
                <Link key={l.href} href={l.href} className="block px-3 py-3 hover:bg-stone">
                  {l.label}
                </Link>
              ))}
              <Link href={`/${lang}/iletisim`} className="mt-1 block bg-olive px-3 py-3 text-white">
                {t.nav.cta}
              </Link>
            </nav>
          </MobileMenu>
        </div>
      </div>
    </HeaderFrame>
  );
}

export function Footer({ lang, t, consentLabel }: { lang: Locale; t: Texts; consentLabel: string }) {
  const items = links(lang, t);
  return (
    <footer className="mt-32 bg-olive-dark text-chalk">
      <div className="mx-auto max-w-[88rem] px-5 pb-10 pt-20 lg:px-10">
        <p className="font-display text-[clamp(5rem,18vw,16rem)] leading-[0.85]">Nara</p>
        <div className="mt-16 grid gap-12 md:grid-cols-[1.2fr_1fr_1.4fr]">
          <address className="not-italic text-chalk/80">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.city}
            <br />
            <a href={`tel:${siteConfig.phone}`} className="mt-3 inline-block underline underline-offset-4">
              {siteConfig.phone}
            </a>
          </address>
          <ul className="space-y-2">
            {items.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="space-y-2 text-sm text-chalk/70">
            <p>{t.legal.price}</p>
            <p>{t.legal.render}</p>
            <p>{t.legal.concept}</p>
            <ConsentReopenButton label={consentLabel} className="pt-2 underline underline-offset-4" />
          </div>
        </div>
      </div>
    </footer>
  );
}
