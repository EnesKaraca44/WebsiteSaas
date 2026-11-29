import Link from "next/link";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { siteConfig, tourismLicense } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";

function Wordmark({ lang }: { lang: string }) {
  return (
    <Link href={`/${lang}`} className="flex flex-col items-center leading-none" aria-label="Kayra Butik Otel">
      <span className="pl-[0.32em] font-display text-[24px] tracking-[0.32em] [font-variation-settings:'SOFT'_100] sm:text-[26px]">KAYRA</span>
      <span className="mt-1 whitespace-nowrap text-[8px] font-medium uppercase tracking-[0.3em] text-soft sm:text-[9px] sm:tracking-[0.42em]">
        Butik Otel · Gümüşlük
      </span>
    </Link>
  );
}

// Ortada harf aralıklı logo, solda üç ana bağlantı, sağda dil ve rezervasyon.
export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  const left = c.nav.items.slice(0, 3);
  const right = c.nav.items.slice(3, 4);
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-stone/90 backdrop-blur-md">
      <div className="mx-auto grid h-[72px] max-w-[88rem] grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 md:px-8">
        <nav aria-label="Ana menü" className="hidden items-center gap-8 text-[13px] uppercase tracking-[0.16em] xl:flex">
          {left.map((l) => (
            <Link key={l.slug} href={`/${lang}/${l.slug}`} className="whitespace-nowrap transition hover:text-sea">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="col-start-1 justify-self-start xl:col-start-2 xl:justify-self-center">
          <Wordmark lang={lang} />
        </div>
        <div className="col-start-3 flex items-center justify-end gap-5">
          {right.map((l) => (
            <Link
              key={l.slug}
              href={`/${lang}/${l.slug}`}
              className="hidden whitespace-nowrap text-[13px] uppercase tracking-[0.16em] transition hover:text-sea xl:inline"
            >
              {l.label}
            </Link>
          ))}
          <LanguageSwitcher current={lang} label={dict.common.language} />
          <Link
            href={`/${lang}/rezervasyon`}
            className="hidden h-11 items-center whitespace-nowrap rounded-full bg-ink px-6 text-[12px] font-medium uppercase tracking-[0.2em] text-stone transition hover:bg-sea-dark sm:inline-flex"
          >
            {c.nav.cta}
          </Link>
          <MobileMenu className="relative xl:hidden">
            <summary className="flex h-11 cursor-pointer list-none items-center gap-2 rounded-full border border-ink/20 px-4 text-[12px] uppercase tracking-[0.18em]">
              <span aria-hidden="true" className="flex flex-col gap-[3px]">
                <span className="block h-px w-4 bg-ink" />
                <span className="block h-px w-4 bg-ink" />
              </span>
              {c.nav.menu}
            </summary>
            <nav
              aria-label="Telefon menüsü"
              className="absolute right-0 mt-3 w-64 rounded-2xl border border-ink/10 bg-shell p-2 shadow-[0_24px_60px_-24px_rgba(20,35,45,0.4)]"
            >
              {c.nav.items.map((l) => (
                <Link key={l.slug} href={`/${lang}/${l.slug}`} className="block rounded-xl px-4 py-3 font-display text-lg hover:bg-sand">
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
    <footer className="bg-ink text-stone">
      <div className="mx-auto max-w-[88rem] px-4 pt-20 pb-10 md:px-8">
        <div className="grid gap-12 border-b border-stone/15 pb-14 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <p className="font-display text-6xl italic leading-none [font-variation-settings:'SOFT'_100]">Kayra</p>
            <p className="mt-4 max-w-xs text-stone/70">{c.hero.text}</p>
          </div>
          <div className="space-y-3 text-stone/80">
            <p className="text-[11px] uppercase tracking-[0.28em] text-stone/50">{dict.map.address}</p>
            <address className="not-italic leading-relaxed">
              {siteConfig.address.street}
              <br />
              {siteConfig.address.city}
            </address>
            <p>
              <a href={`tel:${siteConfig.phone}`} className="hover:text-white">
                {siteConfig.phone}
              </a>
              <br />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                {siteConfig.email}
              </a>
            </p>
          </div>
          <ul className="space-y-2 text-stone/80">
            {c.nav.items.map((l) => (
              <li key={l.slug}>
                <Link href={`/${lang}/${l.slug}`} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-stone/50">{c.direct.title}</p>
            <ul className="mt-3 space-y-2 text-stone/80">
              {c.direct.items.map((i) => (
                <li key={i} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[9px] h-px w-3 shrink-0 bg-bougain" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-2 pt-8 text-xs text-stone/55 md:flex-row md:flex-wrap md:items-center md:gap-x-6">
          {/* YASAL: turizm belge numarası görünür */}
          <p className="font-medium text-stone/80">{tourismLicense}</p>
          <p>{c.legal.prices}</p>
          <p>{c.legal.render}</p>
          <p className="italic">{c.legal.concept}</p>
          <ConsentReopenButton label={dict.consent.reopen} className="underline underline-offset-4 hover:text-white md:ml-auto" />
        </div>
      </div>
    </footer>
  );
}
