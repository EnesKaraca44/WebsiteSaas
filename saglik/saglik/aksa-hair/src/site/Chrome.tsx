import Link from "next/link";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { siteConfig } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";

export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/95 shadow-[0_8px_24px_-22px_rgba(27,36,48,0.55)] backdrop-blur-xl">
      <div className="bg-ink text-white">
        <div className="mx-auto flex h-8 max-w-[1400px] items-center justify-between gap-4 px-4 text-[9px] font-bold uppercase tracking-[0.18em] sm:text-[10px]">
          <span className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal ring-4 ring-signal/20" />
            {lang === "tr" ? "Saç ekimi · Kişiye özel değerlendirme" : "Hair restoration · Personal assessment"}
          </span>
          <span className="hidden text-white/70 sm:inline">{siteConfig.address.city} · Türkiye</span>
        </div>
      </div>
      <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between gap-4 px-4">
        <Link href={`/${lang}`} aria-label="Aksa Hair ana sayfa" className="group flex shrink-0 items-center gap-3">
          <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-xl bg-signal font-display text-2xl font-black text-white shadow-lg shadow-signal/20 transition group-hover:-rotate-3 group-hover:scale-105">A</span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[27px] font-black tracking-[-0.07em] text-ink">aksa<span className="text-signal">.</span></span>
            <span className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.24em] text-steel">Hair restoration</span>
          </span>
        </Link>
        <div className="flex min-w-0 items-center gap-3 xl:gap-5">
          <nav aria-label={lang === "tr" ? "Ana menü" : "Main navigation"} className="hidden items-center gap-2 text-[12px] font-semibold 2xl:flex">
            {c.nav.items.map((l) => (
              <Link key={l.slug} href={`/${lang}/${l.slug}`} className="whitespace-nowrap rounded-md border border-line bg-white px-3 py-2.5 text-steel shadow-sm transition-all hover:border-signal hover:bg-mist hover:text-signal">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="rounded-full border border-line bg-mist/70 px-3 py-2">
            <LanguageSwitcher current={lang} label={dict.common.language} />
          </div>
          <Link
            href={`/${lang}/iletisim`}
            className="group hidden h-11 items-center gap-3 whitespace-nowrap rounded-full bg-signal pl-5 pr-4 text-[13px] font-bold text-white shadow-lg shadow-signal/15 transition hover:-translate-y-0.5 hover:bg-ink lg:inline-flex"
          >
            {c.nav.cta}
            <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-full bg-white/15 transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
          <MobileMenu className="relative 2xl:hidden">
            <summary className="flex h-11 cursor-pointer list-none items-center gap-2 rounded-full border border-line bg-white px-4 text-[13px] font-semibold text-ink shadow-sm transition hover:border-signal hover:text-signal">
              <span aria-hidden="true" className="flex flex-col gap-1"><span className="h-0.5 w-4 rounded-full bg-current" /><span className="h-0.5 w-3 rounded-full bg-current" /></span>
              {c.nav.menu}
            </summary>
            <nav aria-label={lang === "tr" ? "Mobil menü" : "Mobile navigation"} className="absolute right-0 mt-3 w-64 rounded-2xl border border-line bg-white p-2 shadow-2xl shadow-ink/15">
              {c.nav.items.map((l) => (
                <Link key={l.slug} href={`/${lang}/${l.slug}`} className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium text-steel transition hover:bg-mist hover:text-ink">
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
