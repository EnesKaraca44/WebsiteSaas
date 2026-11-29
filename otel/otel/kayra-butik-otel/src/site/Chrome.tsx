import Link from "next/link";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { siteConfig, tourismLicense } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";

// Üstte pembe duyuru bandı (direkt rezervasyon avantajları), altında ince menü.
export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  const links = c.nav.items.slice(0, 5);
  return (
    <header className="sticky top-0 z-40">
      <div className="bg-bougain-dark text-stone">
        <p className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-6 gap-y-0 px-4 py-2 text-center text-xs tracking-wide">
          <strong className="font-semibold">{c.direct.title}:</strong>
          {c.direct.items.slice(0, 2).map((i) => (
            <span key={i}>{i}</span>
          ))}
        </p>
      </div>
      <div className="border-b border-sand bg-stone/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
          <Link href={`/${lang}`} className="font-display text-2xl italic">
            Kayra
            <span className="ml-2 hidden font-sans text-[11px] not-italic uppercase tracking-[0.3em] text-soft sm:inline">
              Butik Otel
            </span>
          </Link>
          <nav aria-label="Ana menü" className="hidden items-center gap-7 text-sm xl:flex">
            {links.map((l) => (
              <Link key={l.slug} href={`/${lang}/${l.slug}`} className="whitespace-nowrap hover:text-bougain">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <LanguageSwitcher current={lang} label={dict.common.language} />
            <Link
              href={`/${lang}/rezervasyon`}
              className="hidden h-10 items-center whitespace-nowrap rounded-full bg-bougain px-6 text-sm font-medium text-stone hover:bg-bougain-dark sm:inline-flex"
            >
              {c.nav.cta}
            </Link>
            <MobileMenu className="relative xl:hidden">
              <summary className="flex h-10 cursor-pointer list-none items-center rounded-full border border-ink/25 px-4 text-sm">
                {c.nav.menu}
              </summary>
              <nav aria-label="Telefon menüsü" className="absolute right-0 mt-2 w-60 rounded-2xl border border-sand bg-stone p-2 shadow-xl">
                {c.nav.items.map((l) => (
                  <Link key={l.slug} href={`/${lang}/${l.slug}`} className="block rounded-xl px-3 py-3 hover:bg-sand">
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
    <footer className="mt-28 bg-sand">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-[1.3fr_1fr_1.3fr]">
        <div>
          <p className="font-display text-3xl italic">Kayra</p>
          <p className="text-xs uppercase tracking-[0.3em] text-soft">Butik Otel</p>
          <address className="mt-4 not-italic text-soft">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.city}
          </address>
        </div>
        <ul className="space-y-2 text-soft">
          {c.nav.items.map((l) => (
            <li key={l.slug}>
              <Link href={`/${lang}/${l.slug}`} className="hover:text-bougain">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="space-y-1 text-sm text-soft">
          {/* YASAL: turizm belge numarası görünür */}
          <p className="font-medium text-ink">{tourismLicense}</p>
          <p>{c.legal.prices}</p>
          <p>{c.legal.render}</p>
          <p className="italic">{c.legal.concept}</p>
          <ConsentReopenButton label={dict.consent.reopen} className="mt-2 underline underline-offset-4 hover:text-bougain" />
        </div>
      </div>
    </footer>
  );
}
