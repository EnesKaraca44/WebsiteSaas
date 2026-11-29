import Link from "next/link";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { siteConfig, tourismLicense } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";

// Ortada büyük harfli logo, çift çizgi, altında menü: eski bir kitap sayfası gibi.
export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <header className="paper sticky top-0 z-40 border-b border-brass/60">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-14 items-center justify-between">
          <span className="hidden text-xs uppercase tracking-[0.3em] text-sepia md:inline">Safranbolu</span>
          <Link href={`/${lang}`} className="mx-auto font-display text-2xl font-bold uppercase tracking-[0.25em] md:mx-0">
            Taşhan
          </Link>
          <div className="flex items-center gap-4">
            <LanguageSwitcher current={lang} label={dict.common.language} />
            <MobileMenu className="relative lg:hidden">
              <summary className="cursor-pointer list-none border border-sepia/50 px-3 py-1 text-sm uppercase tracking-widest">
                {c.nav.menu}
              </summary>
              <nav aria-label="Telefon menüsü" className="paper absolute right-0 mt-2 w-64 border border-brass/60 p-2 shadow-xl">
                {c.nav.items.map((l) => (
                  <Link key={l.slug} href={`/${lang}/${l.slug}`} className="block px-3 py-3 hover:bg-stone/40">
                    {l.label}
                  </Link>
                ))}
              </nav>
            </MobileMenu>
          </div>
        </div>
        <nav aria-label="Ana menü" className="rule-double hidden justify-center gap-10 py-2 text-sm uppercase tracking-[0.2em] lg:flex">
          {c.nav.items.map((l) => (
            <Link key={l.slug} href={`/${lang}/${l.slug}`} className="whitespace-nowrap text-sepia hover:text-burgundy">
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
    <footer className="mt-24 bg-ink text-vellum">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl font-bold uppercase tracking-[0.25em]">Taşhan</p>
          <p className="text-xs uppercase tracking-[0.3em] text-brass">Konak Otel</p>
          <address className="mt-4 not-italic text-vellum/80">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.city}
          </address>
        </div>
        <ul className="space-y-2 text-vellum/85">
          {c.nav.items.map((l) => (
            <li key={l.slug}>
              <Link href={`/${lang}/${l.slug}`} className="hover:text-brass">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="space-y-1 text-sm text-vellum/80">
          {/* YASAL: turizm belge numarası görünür */}
          <p className="font-semibold text-vellum">{tourismLicense}</p>
          <p>{c.legal.prices}</p>
          <p>{c.legal.render}</p>
          <p className="italic">{c.legal.concept}</p>
          <ConsentReopenButton label={dict.consent.reopen} className="mt-2 underline underline-offset-4 hover:text-brass" />
        </div>
      </div>
    </footer>
  );
}
