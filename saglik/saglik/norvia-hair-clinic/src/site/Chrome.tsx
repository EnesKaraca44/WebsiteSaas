import Link from "next/link";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { siteConfig } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";

// Üstte teknik durum çubuğu (yetki bilgisi), altında logo ve menü.
export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <header className="sticky top-0 z-40">
      <p className="bg-ink px-4 py-1.5 text-center font-mono text-[11px] uppercase tracking-widest text-steel">
        <span aria-hidden="true" className="mr-2 text-signal">
          ●
        </span>
        {c.statusBar}
      </p>
      <div className="border-b border-line bg-navy/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
          <Link href={`/${lang}`} className="font-display text-2xl font-bold uppercase tracking-[0.2em]">
            Norvia
            <span className="ml-2 hidden font-mono text-[10px] font-normal tracking-[0.3em] text-signal sm:inline">
              HAIR CLINIC
            </span>
          </Link>
          <nav aria-label="Ana menü" className="hidden items-center gap-5 text-sm xl:flex">
            {c.nav.items.slice(0, 6).map((l) => (
              <Link key={l.slug} href={`/${lang}/${l.slug}`} className="whitespace-nowrap text-steel hover:text-signal">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <LanguageSwitcher current={lang} label={dict.common.language} />
            <Link
              href={`/${lang}/iletisim`}
              className="hidden h-10 items-center whitespace-nowrap rounded-md bg-signal px-5 font-display text-sm font-bold uppercase tracking-widest text-ink hover:bg-silver sm:inline-flex"
            >
              {c.nav.cta}
            </Link>
            <MobileMenu className="relative xl:hidden">
              <summary className="flex h-10 cursor-pointer list-none items-center rounded-md border border-line px-4 text-sm">
                {c.nav.menu}
              </summary>
              <nav aria-label="Telefon menüsü" className="absolute right-0 mt-2 w-64 rounded-lg border border-line bg-panel p-2 shadow-2xl">
                {c.nav.items.map((l) => (
                  <Link key={l.slug} href={`/${lang}/${l.slug}`} className="block rounded-md px-3 py-3 hover:bg-line">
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
    <footer className="mt-24 border-t border-line bg-ink">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-[1.2fr_1fr_1.6fr]">
        <div>
          <p className="font-display text-3xl font-bold uppercase tracking-[0.2em]">Norvia</p>
          <p className="font-mono text-[10px] tracking-[0.3em] text-signal">HAIR CLINIC</p>
          <address className="mt-4 not-italic text-steel">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.city}
          </address>
        </div>
        <ul className="space-y-2 text-steel">
          {c.nav.items.map((l) => (
            <li key={l.slug}>
              <Link href={`/${lang}/${l.slug}`} className="hover:text-signal">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="space-y-1 text-sm text-steel">
          <p>{c.legal.disclaimer}</p>
          {c.legal.authorization ? <p>{c.legal.authorization}</p> : null}
          <p>{c.legal.updated}</p>
          <p>{c.legal.editor}</p>
          <p className="italic">{c.legal.concept}</p>
          <ConsentReopenButton label={dict.consent.reopen} className="mt-2 underline underline-offset-4 hover:text-signal" />
        </div>
      </div>
    </footer>
  );
}
