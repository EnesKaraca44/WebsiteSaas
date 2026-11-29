import Link from "next/link";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { siteConfig } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";

// Masaüstünde sol kenar çubuğu (sabit), telefonda üst çubuk + açılır menü.
export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col justify-between border-r border-gold/40 bg-ivory px-8 pb-16 pt-10 lg:flex">
        <div>
          <Link href={`/${lang}`} className="block text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold font-display text-2xl italic">BK</span>
            <span className="mt-4 block font-display text-3xl italic">Beyaz Köşk</span>
            <span className="block text-[10px] uppercase tracking-[0.4em] text-slate">Kandilli</span>
          </Link>
          <div aria-hidden="true" className="mx-auto my-8 h-px w-12 bg-gold" />
          <nav aria-label="Ana menü" className="space-y-1">
            {c.nav.items.map((l) => (
              <Link key={l.slug} href={`/${lang}/${l.slug}`} className="block py-2 text-center text-sm uppercase tracking-[0.2em] text-slate hover:text-navy">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="space-y-5 text-center">
          <LanguageSwitcher current={lang} label={dict.common.language} />
          <Link
            href={`/${lang}/iletisim`}
            className="inline-flex h-11 w-full items-center justify-center bg-navy text-xs uppercase tracking-[0.25em] text-ivory hover:bg-gold"
          >
            {c.nav.cta}
          </Link>
        </div>
      </aside>

      <header className="sticky top-0 z-40 border-b border-gold/40 bg-ivory/95 backdrop-blur lg:hidden">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <Link href={`/${lang}`} className="font-display text-2xl italic">
            Beyaz Köşk
          </Link>
          <div className="flex items-center gap-4">
            <LanguageSwitcher current={lang} label={dict.common.language} />
            <MobileMenu className="relative">
              <summary className="flex h-10 cursor-pointer list-none items-center border border-navy/30 px-4 text-xs uppercase tracking-[0.2em]">{c.nav.menu}</summary>
              <nav aria-label="Telefon menüsü" className="absolute right-0 mt-2 w-64 border border-gold/40 bg-ivory p-2 shadow-xl">
                {c.nav.items.map((l) => (
                  <Link key={l.slug} href={`/${lang}/${l.slug}`} className="block px-3 py-3 uppercase tracking-widest hover:bg-mist">
                    {l.label}
                  </Link>
                ))}
              </nav>
            </MobileMenu>
          </div>
        </div>
      </header>
    </>
  );
}

export function Footer({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <footer className="mt-24 border-t border-gold/40 bg-ivory">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-14 text-sm text-slate md:grid-cols-2">
        <div>
          <p className="font-display text-3xl italic text-navy">Beyaz Köşk</p>
          <address className="mt-3 not-italic">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.city}
          </address>
          <ul className="mt-4 space-y-1">
            {c.nav.items.map((l) => (
              <li key={l.slug}>
                <Link href={`/${lang}/${l.slug}`} className="hover:text-navy">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-1">
          <p>{c.legal.prices}</p>
          <p>{c.legal.render}</p>
          <p className="italic">{c.legal.concept}</p>
          <ConsentReopenButton label={dict.consent.reopen} className="mt-2 underline underline-offset-4 hover:text-navy" />
        </div>
      </div>
    </footer>
  );
}
