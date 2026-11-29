import Link from "next/link";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { siteConfig } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";

const link = "text-[13px] tracking-[0.08em] text-quiet transition hover:text-ink";

// Sade ve ortalı: iki yanda menü, ortada küçük harfli italik logo. Kaydırınca üstte kalır.
export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  const left = c.nav.items.slice(0, 2);
  const right = c.nav.items.slice(3); // "Rezervasyon" sağdaki düğmede
  return (
    <header className="sticky top-0 z-40 border-b border-hair bg-paper/90 backdrop-blur-md">
      <div className="mx-auto grid h-20 max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-5 md:px-8">
        <nav aria-label="Ana menü" className="hidden gap-9 lg:flex">
          {left.map((l) => (
            <Link key={l.slug} href={`/${lang}/${l.slug}`} className={link}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href={`/${lang}`} className="col-start-2 flex flex-col items-center leading-none" aria-label={siteConfig.name}>
          <span className="font-display text-[44px] font-light italic tracking-tight">ova</span>
          <span className="-mt-1 text-[8px] font-medium uppercase tracking-[0.5em] text-sage">Cihangir</span>
        </Link>
        <div className="col-start-3 flex items-center justify-end gap-6">
          <nav aria-label="İkinci menü" className="hidden gap-9 lg:flex">
            {right.map((l) => (
              <Link key={l.slug} href={`/${lang}/${l.slug}`} className={link}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="text-[13px] text-quiet">
            <LanguageSwitcher current={lang} label={dict.common.language} />
          </div>
          <Link
            href={`/${lang}/rezervasyon`}
            className="hidden h-10 items-center bg-ink px-5 text-[11px] font-medium uppercase tracking-[0.22em] text-paper transition hover:bg-sage sm:inline-flex"
          >
            {c.nav.cta}
          </Link>
          <MobileMenu className="group lg:hidden">
            <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center border border-hair">
              <span aria-hidden="true" className="flex flex-col gap-1.5 group-open:hidden">
                <span className="block h-px w-5 bg-ink" />
                <span className="block h-px w-5 bg-ink" />
              </span>
              <span aria-hidden="true" className="hidden text-xl leading-none group-open:block">
                ×
              </span>
              <span className="sr-only">{c.nav.menu}</span>
            </summary>
            <nav aria-label="Telefon menüsü" className="absolute inset-x-0 top-full border-b border-hair bg-paper px-5 pb-8 pt-2 shadow-lg">
              {c.nav.items.map((l) => (
                <Link key={l.slug} href={`/${lang}/${l.slug}`} className="block border-b border-hair py-4 font-display text-3xl font-light italic">
                  {l.label}
                </Link>
              ))}
              <Link
                href={`/${lang}/rezervasyon`}
                className="mt-6 flex h-12 items-center justify-center bg-ink text-[12px] font-medium uppercase tracking-[0.24em] text-paper"
              >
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
  const label = "text-[11px] font-medium uppercase tracking-[0.3em] text-sage";
  return (
    <footer className="mt-32 border-t border-hair bg-paper">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-20 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-6xl font-light italic leading-none">ova</p>
            <p className="mt-5 max-w-xs text-quiet">{c.hero.text}</p>
          </div>
          <div>
            <h2 className={label}>{c.info.hoursTitle}</h2>
            <dl className="mt-5 space-y-3 text-sm">
              {c.info.hours.map((h) => (
                <div key={h.day}>
                  <dt className="text-quiet">{h.day}</dt>
                  <dd className="tabular-nums">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className={label}>{c.nav.menu}</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {c.nav.items.map((l) => (
                <li key={l.slug}>
                  <Link href={`/${lang}/${l.slug}`} className="hover:text-sage">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={label}>{c.info.addressTitle}</h2>
            <address className="mt-5 space-y-3 text-sm not-italic">
              <p>
                {siteConfig.address.street}
                <br />
                {siteConfig.address.city}
              </p>
              <p>
                <a href={`tel:${siteConfig.phone}`} className="tabular-nums hover:text-sage">
                  {siteConfig.phone.replace(/^\+90(\d{3})(\d{3})(\d{2})(\d{2})$/, "0$1 $2 $3 $4")}
                </a>
              </p>
              <p>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-sage">
                  {siteConfig.email}
                </a>
              </p>
            </address>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-hair pt-6 text-xs text-quiet md:flex-row md:items-center md:justify-between">
          <p>
            {c.legal.prices} {c.legal.render}
          </p>
          <p className="flex flex-wrap items-center gap-4">
            <span className="italic">{c.legal.concept}</span>
            <ConsentReopenButton label={dict.consent.reopen} className="underline underline-offset-4 hover:text-ink" />
          </p>
        </div>
      </div>
    </footer>
  );
}
