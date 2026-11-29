import Link from "next/link";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { siteConfig } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";

const link = "text-sm tracking-wide text-quiet hover:text-ink";

// Çok sade: iki yanda menü, ortada küçük harfli italik logo. Telefonda logo + menü düğmesi.
export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  const left = c.nav.items.slice(0, 2);
  const right = c.nav.items.slice(2);
  return (
    <header className="border-b border-hair bg-paper">
      <div className="mx-auto grid h-20 max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-4">
        <nav aria-label="Ana menü" className="hidden gap-8 lg:flex">
          {left.map((l) => (
            <Link key={l.slug} href={`/${lang}/${l.slug}`} className={link}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          href={`/${lang}`}
          className="col-start-2 font-display text-4xl font-light italic tracking-tight"
        >
          ova
        </Link>
        <div className="col-start-3 flex items-center justify-end gap-8">
          <nav aria-label="İkinci menü" className="hidden gap-8 lg:flex">
            {right.map((l) => (
              <Link key={l.slug} href={`/${lang}/${l.slug}`} className={link}>
                {l.label}
              </Link>
            ))}
          </nav>
          <LanguageSwitcher current={lang} label={dict.common.language} />
          <MobileMenu className="relative lg:hidden">
            <summary className="cursor-pointer list-none text-sm tracking-wide underline underline-offset-4">
              {c.nav.menu}
            </summary>
            <nav aria-label="Telefon menüsü" className="absolute right-0 mt-3 w-56 border border-hair bg-paper p-2 shadow-lg">
              {c.nav.items.map((l) => (
                <Link key={l.slug} href={`/${lang}/${l.slug}`} className="block px-3 py-3 hover:bg-hair/50">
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
    <footer className="mt-32 border-t border-hair">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 text-sm text-quiet md:grid-cols-3">
        <div>
          <p className="font-display text-3xl font-light italic text-ink">ova</p>
          <address className="mt-3 not-italic">
            {siteConfig.address.street}, {siteConfig.address.city}
          </address>
        </div>
        <ul className="space-y-2">
          {c.nav.items.map((l) => (
            <li key={l.slug}>
              <Link href={`/${lang}/${l.slug}`} className="hover:text-ink">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="space-y-1">
          <p>{c.legal.prices}</p>
          <p>{c.legal.render}</p>
          <p className="italic">{c.legal.concept}</p>
          <ConsentReopenButton label={dict.consent.reopen} className="mt-2 underline underline-offset-4 hover:text-ink" />
        </div>
      </div>
    </footer>
  );
}
