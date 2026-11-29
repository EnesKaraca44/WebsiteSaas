import Link from "next/link";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { siteConfig } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";

// Üst çubukta sadece logo ve "Menü": her ekranda tam ekran menü açılır.
export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4">
        <Link href={`/${lang}`} className="relative z-50 font-display text-2xl font-extrabold uppercase tracking-[0.3em]">
          Selene
        </Link>
        <div className="flex items-center gap-5">
          <div className="relative z-50">
            <LanguageSwitcher current={lang} label={dict.common.language} />
          </div>
          <Link
            href={`/${lang}/masa`}
            className="relative z-50 hidden h-10 items-center whitespace-nowrap rounded-full bg-ember px-6 text-sm font-bold uppercase tracking-widest text-dusk hover:bg-sunset sm:inline-flex"
          >
            {c.nav.cta}
          </Link>
          <MobileMenu className="group">
            <summary className="relative z-50 flex h-10 cursor-pointer list-none items-center rounded-full border border-bone/50 px-5 text-sm font-bold uppercase tracking-widest">
              <span className="group-open:hidden">{c.nav.menu}</span>
              <span className="hidden group-open:inline">{c.nav.close}</span>
            </summary>
            {/* Tam ekran menü */}
            <nav
              aria-label="Menü"
              className="fixed inset-0 z-40 flex flex-col items-start justify-center gap-4 bg-plum/97 px-8 md:px-24"
            >
              {c.nav.items.map((l) => (
                <Link
                  key={l.slug}
                  href={`/${lang}/${l.slug}`}
                  className="font-display text-5xl font-extrabold uppercase leading-none transition hover:text-ember md:text-8xl"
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

export function Footer({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <footer className="mt-24 border-t border-mauve/50 bg-plum">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <p className="font-display text-6xl font-extrabold uppercase tracking-[0.15em] text-mauve md:text-8xl">Selene</p>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <address className="not-italic text-haze">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.city}
          </address>
          <ul className="space-y-2 text-haze">
            {c.nav.items.map((l) => (
              <li key={l.slug}>
                <Link href={`/${lang}/${l.slug}`} className="hover:text-ember">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="space-y-1 text-sm text-haze">
            <p>{c.legal.prices}</p>
            <p>{c.legal.render}</p>
            <p className="italic">{c.legal.concept}</p>
            <ConsentReopenButton label={dict.consent.reopen} className="mt-2 underline underline-offset-4 hover:text-ember" />
          </div>
        </div>
      </div>
    </footer>
  );
}
