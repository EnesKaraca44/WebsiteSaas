import Link from "next/link";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { siteConfig } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";

export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/95 shadow-[0_12px_32px_-26px_rgba(0,0,0,0.9)] backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between gap-5 px-4 sm:px-6">
        <Link href={`/${lang}`} aria-label="Norvia Hair Clinic ana sayfa" className="group flex shrink-0 items-center gap-3">
          <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full border border-signal/70 font-display text-base font-semibold text-signal transition group-hover:bg-signal group-hover:text-ink">N</span>
          <span className="font-display text-[22px] font-bold uppercase tracking-[0.15em] text-white">Norvia</span>
          <span className="hidden border-l border-white/15 pl-4 font-mono text-[10px] font-medium tracking-[0.28em] text-signal sm:inline">HAIR CLINIC</span>
        </Link>
        <nav aria-label={lang === "tr" ? "Ana menü" : "Main navigation"} className="hidden items-center gap-2.5 2xl:flex">
            {c.nav.items.slice(0, 6).map((l) => (
              <Link key={l.slug} href={`/${lang}/${l.slug}`} className="whitespace-nowrap rounded-md border border-white/15 bg-panel/70 px-3.5 py-3 text-[13px] font-semibold tracking-[0.01em] text-steel shadow-[inset_0_1px_0_rgba(255,255,255,0.045)] transition-all duration-200 hover:-translate-y-0.5 hover:border-signal/70 hover:bg-signal/10 hover:text-white hover:shadow-[0_6px_18px_-12px_rgba(92,200,255,0.55)]">
                {l.label}
              </Link>
            ))}
        </nav>
        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          <LanguageSwitcher current={lang} label={dict.common.language} />
          <Link
            href={`/${lang}/iletisim`}
            className="group hidden h-10 items-center gap-3 whitespace-nowrap rounded-md bg-signal px-5 font-display text-[12px] font-bold uppercase tracking-[0.12em] text-ink shadow-lg shadow-signal/10 transition hover:-translate-y-0.5 hover:bg-white sm:inline-flex"
          >
            {c.nav.cta}
            <span aria-hidden="true" className="text-sm transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
          <MobileMenu className="relative xl:hidden">
            <summary className="flex h-10 cursor-pointer list-none items-center rounded-md border border-white/15 px-4 text-sm font-medium text-white transition hover:border-signal/60 hover:text-signal">
              {c.nav.menu}
            </summary>
            <nav aria-label={lang === "tr" ? "Mobil menü" : "Mobile navigation"} className="absolute right-0 mt-3 w-64 rounded-lg border border-line bg-panel p-2 shadow-2xl shadow-ink/40">
              {c.nav.items.map((l) => (
                <Link key={l.slug} href={`/${lang}/${l.slug}`} className="flex items-center justify-between rounded-md border border-transparent px-3 py-3 text-sm text-steel transition hover:border-line hover:bg-line/50 hover:text-white">
                  {l.label}
                  <span aria-hidden="true" className="text-signal">→</span>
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
    <footer className="mt-24 border-t border-line bg-ink">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-[1.2fr_1fr_1.6fr]">
        <div>
          <p className="flex items-center gap-3 font-display text-3xl font-bold uppercase tracking-[0.2em]"><span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full border border-signal/60 text-base text-signal">N</span>Norvia</p>
          <p className="font-mono text-[10px] tracking-[0.3em] text-signal">HAIR CLINIC</p>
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
        <div className="space-y-1 text-sm text-steel">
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
