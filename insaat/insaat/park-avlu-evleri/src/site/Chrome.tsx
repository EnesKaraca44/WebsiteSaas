import Link from "next/link";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { siteConfig } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";

export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-[88rem] items-center justify-between gap-6 px-5 lg:px-10">
        <Link href={`/${lang}`} className="font-display text-3xl font-medium tracking-tight text-forest">
          Park Avlu
        </Link>

        <nav aria-label="Ana menü" className="hidden items-center gap-9 text-[16px] font-medium lg:flex">
          {c.nav.items.map((l) => (
            <Link key={l.slug} href={`/${lang}/${l.slug}`} className="hover:text-meadow">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a href={`tel:${siteConfig.phone}`} className="hidden whitespace-nowrap font-medium hover:text-meadow xl:inline">
            {siteConfig.phone}
          </a>
          <LanguageSwitcher current={lang} label={dict.common.language} />
          <Link
            href={`/${lang}/iletisim`}
            className="hidden h-11 items-center whitespace-nowrap rounded-sm bg-forest px-6 font-semibold text-paper transition hover:bg-ink sm:inline-flex"
          >
            {c.nav.cta}
          </Link>
          <MobileMenu className="relative lg:hidden">
            <summary className="flex h-11 cursor-pointer list-none items-center rounded-sm border border-ink/30 px-5 font-medium">
              {c.nav.menu}
            </summary>
            <nav aria-label="Telefon menüsü" className="absolute right-0 mt-2 w-64 rounded-md bg-cream p-2 shadow-2xl ring-1 ring-ink/10">
              {c.nav.items.map((l) => (
                <Link key={l.slug} href={`/${lang}/${l.slug}`} className="block rounded-sm px-4 py-3 font-medium hover:bg-sage">
                  {l.label}
                </Link>
              ))}
              <Link href={`/${lang}/iletisim`} className="mt-1 block rounded-sm bg-forest px-4 py-3 text-center font-semibold text-paper">
                {c.nav.cta}
              </Link>
            </nav>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}

export function Footer({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <footer className="mt-32 bg-forest text-paper">
      <div className="mx-auto max-w-[88rem] px-5 pb-10 pt-20 lg:px-10">
        <p className="font-display text-[clamp(4rem,14vw,12rem)] leading-[0.9] tracking-tight">Park Avlu</p>
        <div className="mt-14 grid gap-12 md:grid-cols-[1.2fr_1fr_1.4fr]">
          <address className="not-italic text-paper/80">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.city}
            <br />
            <a href={`tel:${siteConfig.phone}`} className="mt-3 inline-block underline underline-offset-4">
              {siteConfig.phone}
            </a>
          </address>
          <ul className="space-y-2">
            {c.nav.items.map((l) => (
              <li key={l.slug}>
                <Link href={`/${lang}/${l.slug}`} className="hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="space-y-2 text-sm text-paper/70">
            <p>{c.legal.price}</p>
            <p>{c.legal.render}</p>
            <p>{c.legal.concept}</p>
            <ConsentReopenButton label={dict.consent.reopen} className="pt-2 underline underline-offset-4" />
          </div>
        </div>
      </div>
    </footer>
  );
}
