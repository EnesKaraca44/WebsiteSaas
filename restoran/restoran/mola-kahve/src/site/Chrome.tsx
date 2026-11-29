import Link from "next/link";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { siteConfig } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";

// Fincan işareti: logo ve favicon aynı biçimi kullanır.
function CupMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className={className}>
      <circle cx="16" cy="16" r="16" fill="#b24a28" />
      <path d="M9 13h12v4.5a6 6 0 0 1-12 0V13Z" fill="#f6ecd9" />
      <path d="M21 14.5h1.6a2.4 2.4 0 0 1 0 4.8H20.6" fill="none" stroke="#f6ecd9" strokeWidth="1.8" />
      <path d="M12.5 7.5c-.8 1 .8 1.8 0 3M16 7c-.8 1 .8 1.8 0 3" fill="none" stroke="#f6ecd9" strokeWidth="1.4" strokeLinecap="round" />
      <rect x="8" y="24" width="15" height="1.6" rx=".8" fill="#f6ecd9" />
    </svg>
  );
}

function Logo({ lang }: { lang: string }) {
  return (
    <Link href={`/${lang}`} className="flex shrink-0 items-center gap-2.5" aria-label={siteConfig.name}>
      <CupMark className="h-10 w-10" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-3xl">Mola</span>
        <span className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.3em] text-roast">Kahve · Moda</span>
      </span>
    </Link>
  );
}

// Kraft kâğıdı şerit: solda logo, ortada bağlantılar, sağda sipariş düğmesi. Kaydırınca üstte kalır.
export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-dashed border-bean/25 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <Logo lang={lang} />
        <nav aria-label="Ana menü" className="hidden items-center gap-7 text-base font-bold md:flex">
          {c.nav.items.map((l) => (
            <Link key={l.slug} href={`/${lang}/${l.slug}`} className="underline-offset-[6px] hover:underline">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <div className="text-sm">
            <LanguageSwitcher current={lang} label={dict.common.language} />
          </div>
          <Link
            href={`/${lang}/siparis`}
            className="hidden h-11 items-center rounded-full bg-tomato px-5 text-sm font-bold text-paper shadow-[2px_2px_0_#3b2616] transition hover:translate-x-px hover:translate-y-px hover:shadow-none lg:inline-flex"
          >
            {c.nav.cta}
          </Link>
          <MobileMenu className="group md:hidden">
            {/* "Menü" bağlantısıyla karışmasın diye düğmede yazı değil, üç çizgi var. */}
            <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border-2 border-bean/40 hover:bg-bean/10">
              <span aria-hidden="true" className="flex flex-col gap-[4px] group-open:hidden">
                <span className="block h-0.5 w-4 rounded bg-bean" />
                <span className="block h-0.5 w-4 rounded bg-bean" />
                <span className="block h-0.5 w-4 rounded bg-bean" />
              </span>
              <span aria-hidden="true" className="hidden text-xl leading-none group-open:block">
                ×
              </span>
              <span className="sr-only">{c.nav.menu}</span>
            </summary>
            <nav aria-label="Telefon menüsü" className="absolute inset-x-0 top-full border-b-2 border-dashed border-bean/25 bg-paper px-5 pb-7 pt-2 shadow-xl">
              {c.nav.items.map((l) => (
                <Link key={l.slug} href={`/${lang}/${l.slug}`} className="block border-b border-bean/10 py-4 font-display text-3xl">
                  {l.label}
                </Link>
              ))}
              <Link href={`/${lang}/siparis`} className="mt-6 flex h-12 items-center justify-center rounded-full bg-tomato font-bold text-paper">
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
    <footer className="bg-board text-chalk">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <CupMark className="h-12 w-12" />
              <p className="font-display text-5xl">Mola</p>
            </div>
            <p className="mt-5 max-w-sm font-hand text-3xl leading-tight text-[#f3c97a]">{c.about.quote}</p>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-chalk/60">{c.info.hoursTitle}</h2>
            <dl className="mt-4 space-y-2">
              {c.info.hours.map((h) => (
                <div key={h.day}>
                  <dt className="text-chalk/60">{h.day}</dt>
                  <dd className="font-bold tabular-nums">{h.time}</dd>
                </div>
              ))}
            </dl>
            <address className="mt-5 not-italic text-chalk/80">
              {siteConfig.address.street}, {siteConfig.address.city}
            </address>
          </div>
          <ul className="space-y-2">
            {c.nav.items.map((l) => (
              <li key={l.slug}>
                <Link href={`/${lang}/${l.slug}`} className="font-bold hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-chalk/15 pt-6 text-xs text-chalk/60 md:flex-row md:items-center md:justify-between">
          <p>
            {c.legal.prices} {c.legal.render}
          </p>
          <p className="flex flex-wrap items-center gap-4">
            <span className="italic">{c.legal.concept}</span>
            <ConsentReopenButton label={dict.consent.reopen} className="underline underline-offset-4" />
          </p>
        </div>
      </div>
    </footer>
  );
}
