import Link from "next/link";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { siteConfig } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";

// Küçük, kraft kâğıdı bir şerit: solda el yazısı logo, sağda üç bağlantı.
// Telefonda üç bağlantı sığmıyor: logo + dil + menü düğmesi (açılır liste) kalır.
export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <header className="kraft border-b-2 border-dashed border-bean/40">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4">
        <Link href={`/${lang}`} className="shrink-0 whitespace-nowrap font-display text-4xl font-bold">
          <span aria-hidden="true">☕ </span>Mola
        </Link>
        <div className="flex items-center gap-4 sm:gap-5">
          <nav aria-label="Ana menü" className="hidden items-center gap-5 text-base font-bold sm:flex">
            {c.nav.items.map((l) => (
              <Link key={l.slug} href={`/${lang}/${l.slug}`} className="underline-offset-4 hover:underline">
                {l.label}
              </Link>
            ))}
          </nav>
          <LanguageSwitcher current={lang} label={dict.common.language} />
          <MobileMenu className="relative sm:hidden">
            {/* "Menü" bağlantısıyla karışmasın diye düğmede yazı değil, üç çizgi var. */}
            <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border-2 border-bean/60 hover:bg-bean/10">
              <span aria-hidden="true" className="flex flex-col gap-[4px]">
                <span className="block h-0.5 w-4 rounded bg-bean" />
                <span className="block h-0.5 w-4 rounded bg-bean" />
                <span className="block h-0.5 w-4 rounded bg-bean" />
              </span>
              <span className="sr-only">{c.nav.menu}</span>
            </summary>
            <nav
              aria-label="Telefon menüsü"
              className="kraft absolute right-0 z-50 mt-3 w-56 rounded-2xl border-2 border-dashed border-bean/40 p-2 shadow-xl"
            >
              {c.nav.items.map((l) => (
                <Link key={l.slug} href={`/${lang}/${l.slug}`} className="block rounded-xl px-3 py-3 text-lg font-bold hover:bg-bean/10">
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
    <footer className="mt-24 bg-board text-chalk">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-5xl font-bold">☕ Mola</p>
          <address className="mt-3 not-italic text-chalk/80">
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
        <div className="space-y-1 text-sm text-chalk/80">
          <p>{c.legal.prices}</p>
          <p>{c.legal.render}</p>
          <p className="italic">{c.legal.concept}</p>
          <ConsentReopenButton label={dict.consent.reopen} className="mt-2 underline underline-offset-4" />
        </div>
      </div>
    </footer>
  );
}
