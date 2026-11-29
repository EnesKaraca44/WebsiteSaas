import Link from "next/link";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { siteConfig } from "@/kit/config";
import type { Locale } from "@/kit/locales";
import { demoHref, displayPhone, projects, waLink, type Texts } from "./content";
import { HeaderFrame, NavLink } from "./HeaderFrame";
import { Icon } from "./Icons";

type NavProps = { lang: Locale; t: Texts; languageLabel: string; whatsappMessage: string };

function links(lang: Locale, t: Texts) {
  return [
    { href: `/${lang}/kurumsal`, label: t.nav.about },
    { href: `/${lang}/projeler`, label: t.nav.projects },
    { href: `/${lang}/kentsel-donusum`, label: t.nav.renewal },
    { href: `/${lang}/iletisim`, label: t.nav.contact },
  ];
}

// Logo: sarı kare içinde kiriş çizgilerinden "K" + KARACA / İNŞAAT
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 40 40" aria-hidden="true" className="h-10 w-10 shrink-0">
        <rect width="40" height="40" fill="#f2a007" />
        <path d="M12 9v22M12 21 26 9M17 17l10 14" stroke="#0c1722" strokeWidth="4.2" fill="none" strokeLinecap="square" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="display text-[22px] font-extrabold tracking-[0.06em]">KARACA</span>
        <span className="mt-1 text-[9.5px] font-semibold tracking-[0.42em] opacity-70">İNŞAAT · 1998</span>
      </span>
    </span>
  );
}

export function Header({ lang, t, languageLabel, whatsappMessage }: NavProps) {
  const items = links(lang, t);
  return (
    <HeaderFrame lang={lang}>
      <div className="mx-auto flex h-20 max-w-[90rem] items-center justify-between gap-6 px-5 lg:px-10">
        <Link href={`/${lang}`} aria-label="Karaca İnşaat" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label={lang === "tr" ? "Ana menü" : "Main menu"} className="hidden items-center gap-9 text-[15px] font-medium lg:flex">
          {items.map((l) => (
            <NavLink key={l.href} href={l.href}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <a href={`tel:${siteConfig.phone}`} className="hidden items-center gap-2 whitespace-nowrap text-[14px] font-medium xl:inline-flex">
            <Icon name="phone" className="h-4 w-4 text-signal" />
            {displayPhone(siteConfig.phone)}
          </a>
          <LanguageSwitcher current={lang} label={languageLabel} />
          <Link
            href={`/${lang}/iletisim#form`}
            className="hidden h-11 items-center gap-2 whitespace-nowrap bg-signal px-5 text-[14px] font-semibold text-ink transition hover:bg-white sm:inline-flex group-data-[solid=true]/hdr:hover:bg-ink group-data-[solid=true]/hdr:hover:text-white"
          >
            {t.nav.cta}
            <Icon name="arrow" className="h-4 w-4" />
          </Link>
          <MobileMenu className="relative lg:hidden">
            <summary className="flex h-11 cursor-pointer list-none items-center gap-2.5 border border-current/30 px-4 text-[14px] font-medium">
              <span aria-hidden="true" className="flex flex-col gap-[4px]">
                <span className="block h-[2px] w-4 bg-current" />
                <span className="block h-[2px] w-4 bg-current" />
              </span>
              {t.nav.menu}
            </summary>
            <nav
              aria-label={lang === "tr" ? "Telefon menüsü" : "Phone menu"}
              className="absolute right-0 mt-3 w-[min(20rem,calc(100vw-2.5rem))] border-t-4 border-signal bg-white p-3 text-ink shadow-[0_30px_70px_-25px_rgba(12,23,34,0.6)]"
            >
              <Link href={`/${lang}`} className="display block px-3 py-2.5 text-2xl hover:bg-paper">
                {t.nav.home}
              </Link>
              {items.map((l) => (
                <Link key={l.href} href={l.href} className="display block px-3 py-2.5 text-2xl hover:bg-paper">
                  {l.label}
                </Link>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-ink/10 pt-3">
                <a href={`tel:${siteConfig.phone}`} className="flex h-11 items-center justify-center gap-2 border border-ink/20 text-sm font-medium">
                  <Icon name="phone" className="h-4 w-4" />
                  {t.contact.call}
                </a>
                <a
                  href={waLink(siteConfig.whatsapp, whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 items-center justify-center gap-2 border border-ink/20 text-sm font-medium"
                >
                  <Icon name="whatsapp" className="h-4 w-4" />
                  WhatsApp
                </a>
                <Link href={`/${lang}/iletisim#form`} className="col-span-2 flex h-12 items-center justify-center bg-signal text-[15px] font-semibold text-ink">
                  {t.nav.cta}
                </Link>
              </div>
            </nav>
          </MobileMenu>
        </div>
      </div>
    </HeaderFrame>
  );
}

export function Footer({ lang, t, consentLabel, whatsappMessage }: { lang: Locale; t: Texts; consentLabel: string; whatsappMessage: string }) {
  const items = links(lang, t);
  const label = "text-[12px] font-semibold uppercase tracking-[0.2em] text-white/45";
  const current = projects.filter((p) => p.demo);
  return (
    <footer className="bg-navy-deep text-white">
      <div className="h-1.5 bg-signal" />
      <div className="mx-auto max-w-[90rem] px-5 pb-10 pt-20 lg:px-10">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_0.8fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-sm text-white/65">{t.footer.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/${lang}/iletisim#form`} className="inline-flex h-11 items-center gap-2 bg-signal px-5 text-[14px] font-semibold text-ink transition hover:bg-white">
                {t.nav.cta}
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <a
                href={waLink(siteConfig.whatsapp, whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 border border-white/25 px-5 text-[14px] font-medium transition hover:border-white"
              >
                <Icon name="whatsapp" className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>

          <div>
            <p className={label}>{t.footer.projects}</p>
            <ul className="mt-5 space-y-2.5 text-white/75">
              {current.map((p) => (
                <li key={p.slug}>
                  <a href={demoHref(p.demo!, lang)} className="group inline-flex items-center gap-2 hover:text-white">
                    {p.name}
                    <span className="text-xs text-white/40">· {p.city.split(",")[1]?.trim() ?? p.city}</span>
                  </a>
                </li>
              ))}
              <li>
                <Link href={`/${lang}/projeler`} className="inline-flex items-center gap-2 text-signal hover:text-white">
                  {t.current.more}
                  <Icon name="arrow" className="h-4 w-4" />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className={label}>{t.footer.company}</p>
            <ul className="mt-5 space-y-2.5 text-white/75">
              {items.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 text-white/75">
            <p className={label}>{t.contact.title}</p>
            <address className="not-italic leading-relaxed">
              {siteConfig.address.street}
              <br />
              {siteConfig.address.city}
            </address>
            <p className="leading-relaxed">
              <a href={`tel:${siteConfig.phone}`} className="hover:text-white">
                {displayPhone(siteConfig.phone)}
              </a>
              <br />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                {siteConfig.email}
              </a>
            </p>
            <ul className="text-sm text-white/55">
              {t.contact.hours.map((h) => (
                <li key={h.days}>
                  {h.days}: {h.time}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-8 text-xs text-white/45 md:flex-row md:items-center md:gap-8">
          <p>
            © 2026 Karaca İnşaat. {t.footer.rights}
          </p>
          <p className="italic">{t.legal.concept}</p>
          <ConsentReopenButton label={consentLabel} className="text-left underline underline-offset-4 hover:text-white md:ml-auto" />
        </div>
      </div>
    </footer>
  );
}
