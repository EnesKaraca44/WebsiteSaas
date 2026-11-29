import Link from "next/link";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { siteConfig } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";

// Sarı şerit (sezon bilgisi) + beyaz üst menü. Logo solda büyük, dalga çizgili.
export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <header className="sticky top-0 z-40">
      <p className="bg-sun px-4 py-1.5 text-center text-xs font-bold tracking-wide text-deep">{c.ticker}</p>
      <div className="border-b-4 border-aqua bg-shell/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
          <Link href={`/${lang}`} className="font-display text-2xl font-bold uppercase tracking-tight text-teal">
            Mavra
            <span aria-hidden="true" className="text-coral">
              ~
            </span>
          </Link>
          <nav aria-label="Ana menü" className="hidden items-center gap-7 text-sm font-semibold xl:flex">
            {c.nav.items.map((l) => (
              <Link key={l.slug} href={`/${lang}/${l.slug}`} className="whitespace-nowrap hover:text-coral">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <LanguageSwitcher current={lang} label={dict.common.language} />
            <Link
              href={`/${lang}/sezlong-cabana`}
              className="hidden h-10 items-center whitespace-nowrap rounded-full bg-coral px-6 text-sm font-bold text-shell hover:bg-deep sm:inline-flex"
            >
              {c.nav.cta}
            </Link>
            <MobileMenu className="relative xl:hidden">
              <summary className="flex h-10 cursor-pointer list-none items-center rounded-full border-2 border-deep/30 px-4 text-sm font-semibold">
                {c.nav.menu}
              </summary>
              <nav aria-label="Telefon menüsü" className="absolute right-0 mt-2 w-60 rounded-2xl bg-shell p-2 shadow-xl ring-2 ring-aqua">
                {c.nav.items.map((l) => (
                  <Link key={l.slug} href={`/${lang}/${l.slug}`} className="block rounded-xl px-3 py-3 font-semibold hover:bg-foam">
                    {l.label}
                  </Link>
                ))}
              </nav>
            </MobileMenu>
          </div>
        </div>
      </div>
    </header>
  );
}

export function Footer({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <footer className="mt-28">
      <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="block h-12 w-full text-teal" aria-hidden="true">
        <path d="M0 30 q50 -30 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 V60 H0Z" fill="currentColor" />
      </svg>
      <div className="bg-teal text-shell">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-3">
          <div>
            <p className="font-display text-3xl font-bold uppercase">Mavra Beach Club</p>
            <address className="mt-4 not-italic text-shell/85">
              {siteConfig.address.street}
              <br />
              {siteConfig.address.city}
            </address>
          </div>
          <ul className="space-y-2">
            {c.nav.items.map((l) => (
              <li key={l.slug}>
                <Link href={`/${lang}/${l.slug}`} className="hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="space-y-1 text-sm text-shell/85">
            <p>{c.legal.prices}</p>
            <p>{c.legal.render}</p>
            <p className="italic">{c.legal.concept}</p>
            <ConsentReopenButton label={dict.consent.reopen} className="mt-2 underline underline-offset-4" />
          </div>
        </div>
      </div>
    </footer>
  );
}
