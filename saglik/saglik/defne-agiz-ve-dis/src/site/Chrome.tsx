import Link from "next/link";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { siteConfig } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";

// El çizimi hissi veren diş simgesi (basit SVG).
export function ToothIcon({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 6c-4 0-6 3-6 7 0 5 3 7 3 13 0 4 2 8 4 8 3 0 2-8 7-8s4 8 7 8c2 0 4-4 4-8 0-6 3-8 3-13 0-4-2-7-6-7-4 0-4 2-8 2s-4-2-8-2z" />
    </svg>
  );
}

// Solda logo, sağda kalın "Randevu al"; menü sade, altı çizgili bağlantılar.
export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-dashed border-clay/40 bg-linen/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href={`/${lang}`} className="flex items-center gap-3 font-display text-2xl font-bold text-clay-dark">
          <ToothIcon className="h-9 w-9 text-olive" />
          <span>
            Defne
            <span className="block font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-bark/70">Ağız ve Diş</span>
          </span>
        </Link>
        <nav aria-label="Ana menü" className="hidden items-center gap-7 text-base font-semibold lg:flex">
          {c.nav.items.map((l) => (
            <Link key={l.slug} href={`/${lang}/${l.slug}`} className="underline-offset-8 hover:text-clay hover:underline">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <LanguageSwitcher current={lang} label={dict.common.language} />
          <Link
            href={`/${lang}/iletisim`}
            className="hidden h-11 items-center whitespace-nowrap rounded-full bg-clay px-6 font-bold text-cream hover:bg-clay-dark sm:inline-flex"
          >
            {c.nav.cta}
          </Link>
          <MobileMenu className="relative lg:hidden">
            <summary className="flex h-11 cursor-pointer list-none items-center rounded-full border-2 border-bark/30 px-5 font-semibold">{c.nav.menu}</summary>
            <nav aria-label="Telefon menüsü" className="absolute right-0 mt-2 w-60 rounded-2xl border border-bark/15 bg-cream p-2 shadow-xl">
              {c.nav.items.map((l) => (
                <Link key={l.slug} href={`/${lang}/${l.slug}`} className="block rounded-xl px-3 py-3 font-semibold hover:bg-sand">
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

export function Footer({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <footer className="mt-24 bg-bark text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-3 font-display text-3xl font-bold">
            <ToothIcon className="h-9 w-9 text-sand" />
            Defne Ağız ve Diş
          </p>
          <address className="mt-4 not-italic text-cream/80">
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
        <div className="space-y-1 text-sm text-cream/80">
          <p>{c.legal.disclaimer}</p>
          <p>{c.legal.updated}</p>
          <p>{c.legal.editor}</p>
          <p className="italic">{c.legal.concept}</p>
          <ConsentReopenButton label={dict.consent.reopen} className="mt-2 underline underline-offset-4" />
        </div>
      </div>
    </footer>
  );
}
