import Link from "next/link";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { siteConfig } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";

// Ortalı marka ve dengeli navigasyon; randevu bağlantısı masaüstünde daima görünür.
export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  const half = Math.ceil(c.nav.items.length / 2);
  const left = c.nav.items.slice(0, half);
  const right = c.nav.items.slice(half);
  const link = "text-[10px] uppercase tracking-[0.2em] text-steel transition hover:text-signal";
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-noir/95 backdrop-blur-xl">
      <div className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4">
        <nav aria-label="Ana menü" className="hidden gap-6 xl:flex">
          {left.map((l) => (
            <Link key={l.slug} href={`/${lang}/${l.slug}`} className={link}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href={`/${lang}`} className="col-start-2 text-center font-display text-[27px] italic leading-none tracking-wide">
          Noir<span className="ml-1 text-signal">.</span>
          <span className="mt-1 block font-sans text-[8px] not-italic uppercase tracking-[0.38em] text-steel">Dental Studio</span>
        </Link>
        <div className="col-start-3 flex items-center justify-end gap-8">
          <nav aria-label="İkinci menü" className="hidden gap-6 xl:flex">
            {right.map((l) => (
              <Link key={l.slug} href={`/${lang}/${l.slug}`} className={link}>
                {l.label}
              </Link>
            ))}
          </nav>
          <Link href={`/${lang}/iletisim`} className="hidden min-h-10 items-center border border-signal px-4 text-[9px] uppercase tracking-[0.18em] text-signal transition hover:bg-signal hover:text-noir lg:inline-flex">{c.nav.cta}</Link>
          <LanguageSwitcher current={lang} label={dict.common.language} />
          <MobileMenu className="relative xl:hidden">
            <summary className="cursor-pointer list-none text-xs uppercase tracking-[0.3em] underline underline-offset-4">{c.nav.menu}</summary>
            <nav aria-label="Telefon menüsü" className="absolute right-0 mt-3 w-60 border border-line bg-marble p-2 shadow-2xl">
              {c.nav.items.map((l) => (
                <Link key={l.slug} href={`/${lang}/${l.slug}`} className="block px-3 py-3 uppercase tracking-widest hover:bg-line">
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
    <footer className="mt-0 border-t border-line bg-marble">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-3">
        <div>
          <p className="font-display text-4xl italic">Noir</p>
          <p className="text-[10px] uppercase tracking-[0.5em] text-signal">Dental Studio</p>
          <address className="mt-4 not-italic text-steel">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.city}
          </address>
        </div>
        <ul className="space-y-2 text-steel">
          {c.nav.items.map((l) => (
            <li key={l.slug}>
              <Link href={`/${lang}/${l.slug}`} className="hover:text-signal">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="space-y-2 text-xs leading-6 text-steel">
          <p>{c.legal.disclaimer}</p>
          {c.legal.authorization ? <p>{c.legal.authorization}</p> : null}
          <p>{c.legal.updated}</p>
          <p>{c.legal.editor}</p>
          <p className="italic">{c.legal.concept}</p>
          <ConsentReopenButton label={dict.consent.reopen} className="mt-2 underline underline-offset-4 hover:text-signal" />
        </div>
      </div>
    </footer>
  );
}
