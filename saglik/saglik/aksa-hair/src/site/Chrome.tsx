import Link from "next/link";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { siteConfig } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";

// Çok sade: küçük harfli logo solda, bağlantılar ve tek vurgulu düğme sağda.
export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href={`/${lang}`} className="font-display text-3xl font-black lowercase tracking-tight">
          aksa<span className="text-signal">.</span>
          <span className="ml-2 hidden text-xs font-bold uppercase tracking-[0.25em] text-steel sm:inline">hair</span>
        </Link>
        <div className="flex items-center gap-7">
          <nav aria-label="Ana menü" className="hidden items-center gap-7 text-sm font-medium lg:flex">
            {c.nav.items.map((l) => (
              <Link key={l.slug} href={`/${lang}/${l.slug}`} className="whitespace-nowrap text-steel hover:text-ink">
                {l.label}
              </Link>
            ))}
          </nav>
          <LanguageSwitcher current={lang} label={dict.common.language} />
          <Link
            href={`/${lang}`}
            className="hidden h-10 items-center whitespace-nowrap rounded-full bg-signal px-5 text-sm font-bold text-white hover:bg-ink sm:inline-flex"
          >
            {c.nav.cta}
          </Link>
          <MobileMenu className="relative lg:hidden">
            <summary className="flex h-10 cursor-pointer list-none items-center rounded-full border border-line px-4 text-sm font-medium">{c.nav.menu}</summary>
            <nav aria-label="Telefon menüsü" className="absolute right-0 mt-2 w-56 rounded-2xl border border-line bg-paper p-2 shadow-xl">
              {c.nav.items.map((l) => (
                <Link key={l.slug} href={`/${lang}/${l.slug}`} className="block rounded-xl px-3 py-3 hover:bg-mist">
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
    <footer className="mt-24 border-t border-line bg-mist">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1fr_1fr_1.6fr]">
        <div>
          <p className="font-display text-3xl font-black lowercase">
            aksa<span className="text-signal">.</span>
          </p>
          <address className="mt-3 not-italic text-steel">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.city}
          </address>
        </div>
        <ul className="space-y-2 text-steel">
          {c.nav.items.map((l) => (
            <li key={l.slug}>
              <Link href={`/${lang}/${l.slug}`} className="hover:text-ink">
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
          <ConsentReopenButton label={dict.consent.reopen} className="mt-2 underline underline-offset-4 hover:text-ink" />
        </div>
      </div>
    </footer>
  );
}
