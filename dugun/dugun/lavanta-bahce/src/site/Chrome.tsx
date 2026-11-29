import Link from "next/link";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { siteConfig } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";

// Ortalı, iki katlı başlık: üstte logo ve dil, altında ortalı menü.
// Telefonda ortalı logo dil seçicinin altına giriyordu: orada logo sola yaslanır ve biraz küçülür.
export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <header className="sticky top-0 z-40 border-b border-lav/25 bg-cream/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4">
        <div className="relative flex h-16 items-center justify-between gap-3 md:justify-center">
          <Link href={`/${lang}`} className="shrink-0 whitespace-nowrap md:text-center">
            <span className="font-script text-3xl leading-none text-lav-dark sm:text-4xl">Lavanta</span>
            <span className="ml-2 font-display text-base uppercase tracking-[0.25em] sm:text-lg sm:tracking-[0.3em]">Bahçe</span>
          </Link>
          <div className="flex items-center gap-3 md:absolute md:right-0 md:gap-4">
            <LanguageSwitcher current={lang} label={dict.common.language} />
            <MobileMenu className="relative xl:hidden">
              <summary className="flex h-10 cursor-pointer list-none items-center rounded-full border border-lav/50 px-4 text-sm font-bold">
                {c.nav.menu}
              </summary>
              <nav aria-label="Telefon menüsü" className="absolute right-0 mt-2 w-60 rounded-2xl border border-lav/25 bg-cream p-2 shadow-xl">
                {c.nav.items.map((l) => (
                  <Link key={l.slug} href={`/${lang}/${l.slug}`} className="block rounded-xl px-3 py-3 hover:bg-lilac">
                    {l.label}
                  </Link>
                ))}
              </nav>
            </MobileMenu>
          </div>
        </div>
        <nav aria-label="Ana menü" className="hidden justify-center gap-8 pb-3 text-sm xl:flex">
          {c.nav.items.map((l) => (
            <Link key={l.slug} href={`/${lang}/${l.slug}`} className="whitespace-nowrap font-bold uppercase tracking-widest text-plum/80 hover:text-lav-dark">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function Footer({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <footer className="mt-28 bg-plum text-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 text-center">
        <p className="font-script text-6xl text-lilac">Lavanta Bahçe</p>
        <address className="mt-3 not-italic text-cream/80">
          {siteConfig.address.street}, {siteConfig.address.city}
        </address>
        <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm uppercase tracking-widest">
          {c.nav.items.map((l) => (
            <li key={l.slug}>
              <Link href={`/${lang}/${l.slug}`} className="hover:text-lilac">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mx-auto mt-10 max-w-2xl space-y-1 text-sm text-cream/75">
          <p>{c.legal.prices}</p>
          <p>{c.legal.render}</p>
          <p className="italic">{c.legal.concept}</p>
          <ConsentReopenButton label={dict.consent.reopen} className="mt-2 underline underline-offset-4" />
        </div>
      </div>
    </footer>
  );
}
