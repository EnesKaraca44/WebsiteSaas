import Link from "next/link";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { siteConfig } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";
import { HeaderFrame } from "./HeaderFrame";

export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <HeaderFrame lang={lang}>
      <div className="mx-auto flex h-20 max-w-[90rem] items-center justify-between gap-6 px-5 lg:px-10">
        <Link href={`/${lang}`} className="font-display text-2xl tracking-[0.32em]">
          VERTİKA
        </Link>

        <nav aria-label="Ana menü" className="hidden items-center gap-10 text-[13px] uppercase tracking-[0.16em] md:flex">
          {c.nav.items.map((l) => (
            <Link key={l.slug} href={`/${lang}/${l.slug}`} className="opacity-85 hover:opacity-100">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <a href={`tel:${siteConfig.phone}`} className="hidden whitespace-nowrap text-[15px] opacity-85 hover:opacity-100 xl:inline">
            {siteConfig.phone}
          </a>
          <LanguageSwitcher current={lang} label={dict.common.language} />
          <Link
            href={`/${lang}/randevu`}
            className="hidden h-10 items-center whitespace-nowrap bg-champagne px-6 text-[15px] font-normal text-night hover:bg-snow sm:inline-flex"
          >
            {c.nav.cta}
          </Link>
          <MobileMenu className="relative md:hidden">
            <summary className="flex h-10 cursor-pointer list-none items-center border border-snow/50 px-4 text-[15px]">{c.nav.menu}</summary>
            <nav aria-label="Telefon menüsü" className="absolute right-0 mt-2 w-60 border border-line bg-deep p-2 shadow-2xl">
              {c.nav.items.map((l) => (
                <Link key={l.slug} href={`/${lang}/${l.slug}`} className="block px-3 py-3 hover:bg-panel">
                  {l.label}
                </Link>
              ))}
            </nav>
          </MobileMenu>
        </div>
      </div>
    </HeaderFrame>
  );
}

export function Footer({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <footer className="mt-32 border-t border-line bg-deep">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1.4fr] lg:px-10">
        <div>
          <p className="font-display text-3xl tracking-[0.32em]">VERTİKA</p>
          <address className="mt-6 not-italic text-mist">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.city}
            <br />
            <a href={`tel:${siteConfig.phone}`} className="mt-3 inline-block underline underline-offset-4">
              {siteConfig.phone}
            </a>
          </address>
        </div>
        <ul className="space-y-2 text-mist">
          {c.nav.items.map((l) => (
            <li key={l.slug}>
              <Link href={`/${lang}/${l.slug}`} className="hover:text-snow">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="space-y-2 text-sm text-mist">
          <p>{c.legal.price}</p>
          <p>{c.legal.render}</p>
          <p>{c.legal.concept}</p>
          <ConsentReopenButton label={dict.consent.reopen} className="pt-2 underline underline-offset-4 hover:text-snow" />
        </div>
      </div>
    </footer>
  );
}
