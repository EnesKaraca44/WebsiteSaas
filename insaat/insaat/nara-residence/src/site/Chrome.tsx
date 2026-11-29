import Link from "next/link";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { siteConfig } from "@/kit/config";
import type { Locale } from "@/kit/locales";
import { displayPhone, waLink, type Texts } from "./content";
import { HeaderFrame, NavLink } from "./HeaderFrame";
import { Icon } from "./Icons";

type NavProps = { lang: Locale; t: Texts; languageLabel: string; whatsappMessage: string };

function links(lang: Locale, t: Texts) {
  return [
    { href: `/${lang}/daireler`, label: t.nav.units },
    { href: `/${lang}/sosyal-alanlar`, label: t.nav.amenities },
    { href: `/${lang}/konum`, label: t.nav.location },
    { href: `/${lang}/galeri`, label: t.nav.gallery },
    { href: `/${lang}/santiye`, label: t.nav.site },
    { href: `/${lang}/iletisim`, label: t.nav.contact },
  ];
}

// Harf aralıklı logo: NARA + altında küçük "Residence · Urla"
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex flex-col leading-none ${className}`}>
      <span className="pl-[0.22em] font-display text-[30px] tracking-[0.22em]">NARA</span>
      {/* Büyük harf elle yazıldı: Türkçe sayfada CSS "uppercase" Residence'ı "RESİDENCE" yapar. */}
      <span className="mt-1 whitespace-nowrap pl-[0.42em] text-[9px] font-medium tracking-[0.42em] opacity-75">
        RESIDENCE · URLA
      </span>
    </span>
  );
}

export function Header({ lang, t, languageLabel, whatsappMessage }: NavProps) {
  const items = links(lang, t);
  return (
    <HeaderFrame lang={lang}>
      <div className="mx-auto flex h-20 max-w-[88rem] items-center justify-between gap-6 px-5 lg:px-10">
        <Link href={`/${lang}`} aria-label="Nara Residence" className="shrink-0">
          <Wordmark />
        </Link>

        <nav aria-label={lang === "tr" ? "Ana menü" : "Main menu"} className="hidden items-center gap-8 text-[14px] tracking-[0.02em] xl:flex">
          {items.map((l) => (
            <NavLink key={l.href} href={l.href}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <a
            href={`tel:${siteConfig.phone}`}
            className="hidden items-center gap-2 whitespace-nowrap text-[14px] opacity-90 hover:opacity-100 2xl:inline-flex"
          >
            <Icon name="phone" className="h-4 w-4" />
            {displayPhone(siteConfig.phone)}
          </a>
          <LanguageSwitcher current={lang} label={languageLabel} />
          <Link
            href={`/${lang}/iletisim#randevu`}
            className="hidden h-11 items-center whitespace-nowrap bg-white px-6 text-[13px] font-medium uppercase tracking-[0.16em] text-ink transition hover:bg-terra hover:text-white group-data-[solid=true]/hdr:bg-ink group-data-[solid=true]/hdr:text-chalk group-data-[solid=true]/hdr:hover:bg-terra sm:inline-flex"
          >
            {t.nav.cta}
          </Link>
          <MobileMenu className="relative xl:hidden">
            <summary className="flex h-11 cursor-pointer list-none items-center gap-2.5 border border-current/40 px-4 text-[13px] uppercase tracking-[0.16em]">
              <span aria-hidden="true" className="flex flex-col gap-[4px]">
                <span className="block h-px w-4 bg-current" />
                <span className="block h-px w-4 bg-current" />
              </span>
              {t.nav.menu}
            </summary>
            <nav
              aria-label={lang === "tr" ? "Telefon menüsü" : "Phone menu"}
              className="absolute right-0 mt-3 w-[min(20rem,calc(100vw-2.5rem))] bg-sand p-3 text-ink shadow-[0_30px_70px_-25px_rgba(36,33,29,0.55)] ring-1 ring-ink/10"
            >
              <Link href={`/${lang}`} className="block px-3 py-2.5 font-display text-2xl hover:bg-stone">
                {t.nav.home}
              </Link>
              {items.map((l) => (
                <Link key={l.href} href={l.href} className="block px-3 py-2.5 font-display text-2xl hover:bg-stone">
                  {l.label}
                </Link>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-ink/10 pt-3">
                <a href={`tel:${siteConfig.phone}`} className="flex h-11 items-center justify-center gap-2 border border-ink/25 text-sm">
                  <Icon name="phone" className="h-4 w-4" />
                  {t.contact.office.call}
                </a>
                <a
                  href={waLink(siteConfig.whatsapp, whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 items-center justify-center gap-2 border border-ink/25 text-sm"
                >
                  <Icon name="whatsapp" className="h-4 w-4" />
                  WhatsApp
                </a>
                <Link
                  href={`/${lang}/iletisim#randevu`}
                  className="col-span-2 flex h-12 items-center justify-center bg-ink text-[13px] font-medium uppercase tracking-[0.16em] text-chalk"
                >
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
  const label = "text-[11px] font-medium uppercase tracking-[0.26em] text-chalk/50";
  return (
    <footer className="border-t border-chalk/10 bg-olive-dark text-chalk">
      <div className="mx-auto max-w-[88rem] px-5 pb-10 pt-20 lg:px-10">
        <div className="grid gap-12 border-b border-chalk/15 pb-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_0.8fr_1.1fr]">
          <div>
            <Wordmark />
            <p className="mt-6 max-w-xs text-chalk/70">{t.footer.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/${lang}/iletisim#randevu`}
                className="inline-flex h-11 items-center bg-chalk px-6 text-[13px] font-medium uppercase tracking-[0.16em] text-ink transition hover:bg-bronze-light"
              >
                {t.nav.cta}
              </Link>
              <a
                href={waLink(siteConfig.whatsapp, whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 border border-chalk/40 px-5 text-[13px] font-medium uppercase tracking-[0.16em] transition hover:border-chalk"
              >
                <Icon name="whatsapp" className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="space-y-5 text-chalk/80">
            <p className={label}>{t.footer.office}</p>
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
            <ul className="text-sm text-chalk/65">
              {t.contact.office.hours.map((h) => (
                <li key={h.days}>
                  {h.days}: {h.time}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={label}>{t.footer.project}</p>
            <ul className="mt-5 space-y-2.5 text-chalk/80">
              {items.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 text-sm text-chalk/60">
            <p className={label}>{t.developer.eyebrow}</p>
            <p className="font-display text-3xl text-chalk">{t.developer.name}</p>
            <p>{t.legal.price}</p>
            <p>{t.legal.render}</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-8 text-xs text-chalk/55 md:flex-row md:items-center md:gap-8">
          <p>
            © 2026 Nara Residence. {t.footer.rights}
          </p>
          <p className="italic">{t.legal.concept}</p>
          <ConsentReopenButton label={consentLabel} className="text-left underline underline-offset-4 hover:text-white md:ml-auto" />
        </div>
      </div>
    </footer>
  );
}
