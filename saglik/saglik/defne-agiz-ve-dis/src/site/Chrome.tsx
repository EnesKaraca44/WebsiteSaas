import Link from "next/link";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { siteConfig } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";

// "Defne" = defne yaprağı: logo işareti bir yaprak.
export function LeafMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 19C5 10 10 5 19 5c0 9-5 14-14 14Z" />
      <path d="M5 19 13 11" />
    </svg>
  );
}

export function PhoneIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

// Telefon numarasını okunur yazar: +905550000000 → 0555 000 00 00
export function prettyPhone(phone: string) {
  const d = phone.replace(/\D/g, "").replace(/^90/, "0");
  return d.length === 11 ? `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7, 9)} ${d.slice(9)}` : phone;
}

function Logo({ lang, light = false }: { lang: string; light?: boolean }) {
  return (
    <Link href={`/${lang}`} className="flex items-center gap-3">
      <span className={`flex h-11 w-11 items-center justify-center rounded-full ${light ? "bg-cream text-clay" : "bg-clay text-cream"}`}>
        <LeafMark className="h-5 w-5" />
      </span>
      <span className="leading-none">
        <span className="block font-display text-[26px]">Defne</span>
        <span className={`mt-1 block whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.12em] sm:text-[11px] sm:tracking-[0.18em] ${light ? "text-cream/60" : "text-muted"}`}>
          Ağız ve Diş · Moda
        </span>
      </span>
    </Link>
  );
}

export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 md:px-6">
        <Logo lang={lang} />
        <nav aria-label="Ana menü" className="hidden items-center gap-1 lg:flex">
          {c.nav.items.map((l) => (
            <Link key={l.slug} href={`/${lang}/${l.slug}`} className="rounded-full px-4 py-2 font-semibold transition hover:bg-blush/70">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3 md:gap-4">
          <a href={`tel:${siteConfig.phone}`} className="hidden items-center gap-2 font-semibold transition hover:text-clay xl:inline-flex">
            <PhoneIcon />
            {prettyPhone(siteConfig.phone)}
          </a>
          <LanguageSwitcher current={lang} label={dict.common.language} />
          <Link
            href={`/${lang}/iletisim#randevu`}
            className="hidden h-12 items-center whitespace-nowrap rounded-full bg-clay px-6 font-bold text-cream shadow-[0_8px_20px_-8px_rgba(196,87,47,0.7)] transition hover:bg-clay-dark sm:inline-flex"
          >
            {c.nav.cta}
          </Link>
          <MobileMenu className="relative lg:hidden">
            <summary className="flex h-12 cursor-pointer list-none items-center rounded-full border-2 border-ink/15 px-5 font-semibold">{c.nav.menu}</summary>
            <nav aria-label="Telefon menüsü" className="absolute right-0 mt-3 w-64 rounded-3xl border border-ink/10 bg-cream p-2 shadow-[0_24px_50px_-20px_rgba(43,33,27,0.35)]">
              {c.nav.items.map((l) => (
                <Link key={l.slug} href={`/${lang}/${l.slug}`} className="block rounded-2xl px-4 py-3 font-semibold hover:bg-blush/60">
                  {l.label}
                </Link>
              ))}
              <a href={`tel:${siteConfig.phone}`} className="mt-1 flex items-center gap-2 rounded-2xl bg-sage px-4 py-3 font-semibold text-olive">
                <PhoneIcon />
                {prettyPhone(siteConfig.phone)}
              </a>
            </nav>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}

export function Footer({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 md:px-6">
        <div className="grid gap-12 border-b border-cream/15 pb-12 md:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Logo lang={lang} light />
            <p className="mt-6 max-w-xs text-cream/70">{c.hero.text}</p>
          </div>
          <div className="space-y-3 text-cream/80">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-butter">{dict.map.address}</p>
            <address className="not-italic leading-relaxed">
              {siteConfig.address.street}
              <br />
              {siteConfig.address.city}
            </address>
            <a href={`tel:${siteConfig.phone}`} className="block font-semibold text-cream hover:text-butter">
              {prettyPhone(siteConfig.phone)}
            </a>
          </div>
          <div className="space-y-3">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-butter">{c.open.title}</p>
            <ul className="space-y-1 text-cream/80">
              {c.open.rows.map(([day, time]) => (
                <li key={day} className="flex justify-between gap-4">
                  <span>{day}</span>
                  <span className="text-cream">{time}</span>
                </li>
              ))}
            </ul>
          </div>
          <ul className="space-y-2 md:pl-8">
            {c.nav.items.map((l) => (
              <li key={l.slug}>
                <Link href={`/${lang}/${l.slug}`} className="font-semibold hover:text-butter">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-2 pt-8 text-sm text-cream/60 md:grid-cols-2 md:gap-x-10">
          <p>{c.legal.disclaimer}</p>
          <div className="space-y-1">
            <p>{c.legal.updated}</p>
            <p>{c.legal.editor}</p>
            <p>{c.legal.photos}</p>
            <p className="italic">{c.legal.concept}</p>
            <ConsentReopenButton label={dict.consent.reopen} className="mt-2 underline underline-offset-4 hover:text-cream" />
          </div>
        </div>
      </div>
    </footer>
  );
}
