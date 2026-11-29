import Link from "next/link";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { siteConfig } from "@/kit/config";
import type { Locale } from "@/kit/locales";
import { phoneLabel } from "./blocks";
import type { Texts } from "./content";

function links(lang: Locale, t: Texts) {
  return [
    { href: `/${lang}/menu`, label: t.nav.menu },
    { href: `/${lang}/hikaye`, label: t.nav.story },
    { href: `/${lang}/ozel-davetler`, label: t.nav.events },
    { href: `/${lang}/galeri`, label: t.nav.gallery },
    { href: `/${lang}/iletisim`, label: t.nav.contact },
  ];
}

// Alev işareti: logo ve favicon aynı biçimi kullanır.
export function FlameMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 32" className={className}>
      <path
        d="M12 1c1.2 5.4 7.8 8.6 7.8 17.2A7.8 7.8 0 0 1 12 26a7.8 7.8 0 0 1-7.8-7.8c0-4 2-6.4 3.6-8.2.3 2.6 1.5 4.2 3 4.9C10 10 10.6 5 12 1Z"
        fill="currentColor"
      />
      <path d="M12 15.5c.6 2.6 3.6 3.8 3.6 7.1a3.6 3.6 0 0 1-7.2 0c0-2 1.2-3 2.1-4 .2 1 .7 1.6 1.3 1.9-.3-1.7 0-3.4.2-5Z" fill="#0d0b0a" opacity=".55" />
      <rect x="2" y="29" width="20" height="1.6" fill="currentColor" opacity=".6" />
    </svg>
  );
}

function Logo({ lang }: { lang: Locale }) {
  return (
    <Link href={`/${lang}`} className="flex items-center gap-3" aria-label={siteConfig.name}>
      <FlameMark className="h-8 w-6 text-copper" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[28px] font-semibold tracking-[0.22em]">ATEŞ</span>
        <span className="mt-1 text-[9px] font-semibold tracking-[0.62em] text-muted">STEAKHOUSE</span>
      </span>
    </Link>
  );
}

export function Header({ lang, t, languageLabel }: { lang: Locale; t: Texts; languageLabel: string }) {
  const items = links(lang, t);
  return (
    <header className="sticky top-0 z-40 border-b border-cream/10 bg-coal/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        <Logo lang={lang} />

        <nav aria-label="Ana menü" className="hidden items-center gap-9 lg:flex">
          {items.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.22em] text-cream/70 transition hover:text-cream"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <div className="text-[12px] tracking-[0.15em] text-cream/80">
            <LanguageSwitcher current={lang} label={languageLabel} />
          </div>
          <Link
            href={`/${lang}/rezervasyon`}
            className="hidden h-11 items-center whitespace-nowrap bg-copper px-6 text-[12px] font-semibold uppercase tracking-[0.2em] text-coal transition hover:bg-ember sm:inline-flex"
          >
            {t.nav.cta}
          </Link>
          <MobileMenu className="group lg:hidden">
            <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center border border-cream/20">
              <span aria-hidden="true" className="flex flex-col gap-1.5 group-open:hidden">
                <span className="block h-px w-5 bg-cream" />
                <span className="block h-px w-5 bg-cream" />
                <span className="block h-px w-3.5 bg-cream" />
              </span>
              <span aria-hidden="true" className="hidden text-xl leading-none group-open:block">
                ×
              </span>
              <span className="sr-only">{t.nav.open}</span>
            </summary>
            <nav
              aria-label="Telefon menüsü"
              className="absolute inset-x-0 top-full border-b border-cream/10 bg-char px-5 pb-8 pt-4 shadow-2xl"
            >
              {items.map((l) => (
                <Link key={l.href} href={l.href} className="block border-b border-smoke/60 py-4 font-display text-3xl">
                  {l.label}
                </Link>
              ))}
              <Link
                href={`/${lang}/rezervasyon`}
                className="mt-6 flex h-13 items-center justify-center bg-copper text-[13px] font-semibold uppercase tracking-[0.2em] text-coal"
              >
                {t.nav.cta}
              </Link>
            </nav>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}

export function Footer({ lang, t, consentLabel }: { lang: Locale; t: Texts; consentLabel: string }) {
  const label = "text-[11px] font-semibold uppercase tracking-[0.24em] text-copper";
  return (
    <footer className="border-t border-cream/10 bg-char">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-20 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo lang={lang} />
            <p className="mt-6 max-w-xs font-display text-2xl leading-snug text-cream/80">{t.footer.tagline}</p>
            <Link
              href={`/${lang}/rezervasyon`}
              className="mt-8 inline-flex h-12 items-center bg-copper px-6 text-[12px] font-semibold uppercase tracking-[0.2em] text-coal transition hover:bg-ember"
            >
              {t.nav.cta}
            </Link>
          </div>
          <div>
            <h2 className={label}>{t.footer.hoursTitle}</h2>
            <dl className="mt-5 space-y-3 text-sm">
              {t.info.hours.map((h) => (
                <div key={h.day}>
                  <dt className="text-muted">{h.day}</dt>
                  <dd className="tabular-nums text-cream/90">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className={label}>{t.footer.pagesTitle}</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {[{ href: `/${lang}/rezervasyon`, label: t.nav.reservation }, ...links(lang, t)].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-cream/80 hover:text-copper">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={label}>{t.footer.contactTitle}</h2>
            <address className="mt-5 space-y-3 text-sm not-italic text-cream/80">
              <p>
                {siteConfig.address.street}
                <br />
                {siteConfig.address.city}
              </p>
              <p>
                <a href={`tel:${siteConfig.phone}`} className="tabular-nums hover:text-copper">
                  {phoneLabel}
                </a>
              </p>
              <p>
                <a href={`mailto:${siteConfig.email}`} className="break-all hover:text-copper">
                  {siteConfig.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <p aria-hidden="true" className="mt-20 select-none text-center font-display text-[24vw] font-semibold leading-[0.75] tracking-[0.08em] text-smoke/50 lg:text-[15rem]">
          ATEŞ
        </p>

        <div className="mt-10 flex flex-col gap-3 border-t border-smoke/70 pt-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>
            {t.legal.prices} {t.legal.representative}
          </p>
          <p className="flex flex-wrap items-center gap-4">
            <span className="italic">{t.legal.concept}</span>
            <ConsentReopenButton label={consentLabel} className="underline underline-offset-4 hover:text-cream" />
          </p>
        </div>
      </div>
    </footer>
  );
}
