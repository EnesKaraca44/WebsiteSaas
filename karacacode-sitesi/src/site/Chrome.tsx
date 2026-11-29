import Image from "next/image";
import Link from "next/link";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { siteConfig } from "@/kit/config";
import { formatPhone } from "@/kit/phone";
import type { ChromeProps } from "@/kit/layout";
import { ActiveLink } from "./ActiveLink";
import { sectorSlugs, type Texts } from "./content";
import { Container, Icon } from "./ui";
import type { SectorKey } from "./works";

const sectorKeys = Object.keys(sectorSlugs) as SectorKey[];

// Logo: public/brand/karaca-code-logo-koyu-zemin.svg (koyu zemin için açık renkli, kenar boşluğu kırpılmış kopya).
// Açık zemin için orijinali: public/brand/karaca-code-logo-acik-zemin.svg
function Logo({ lang, className = "h-9 sm:h-11 md:h-14" }: { lang: string; className?: string }) {
  return (
    <Link href={`/${lang}`} className="flex shrink-0 items-center" aria-label={`${siteConfig.name} — ana sayfa`}>
      <Image
        src="/brand/karaca-code-logo-koyu-zemin.svg"
        alt={siteConfig.name}
        width={571}
        height={132}
        unoptimized
        priority
        className={`w-auto ${className}`}
      />
    </Link>
  );
}

const waHref = (c: Texts) => `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(c.whatsappMessage)}`;

export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  const link = "whitespace-nowrap text-[15px] transition-colors";
  return (
    <header className="sticky top-0 z-40 bg-canvas/90 shadow-[0_1px_8px_rgba(0,0,0,0.35)] backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-4 md:h-20">
        <Logo lang={lang} />

        <nav aria-label="Ana menü" className="hidden items-center gap-7 xl:flex">
          {/* Sektörler: üzerine gelince ya da klavyeyle odaklanınca açılır */}
          <div className="group relative">
            <Link href={`/${lang}#sektorler`} className={`${link} inline-flex items-center gap-1 text-mute hover:text-ink`}>
              {c.nav.sectors}
              <span aria-hidden="true" className="text-[11px]">
                ▾
              </span>
            </Link>
            <div className="invisible absolute left-0 top-full w-80 pt-4 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="rounded-lg border border-white/10 bg-high p-2 shadow-[0_8px_32px_-4px_rgba(0,0,0,0.6)]">
                {sectorKeys.map((k) => (
                  <li key={k}>
                    <Link href={`/${lang}/${sectorSlugs[k]}`} className="block rounded px-3 py-2.5 hover:bg-white/5">
                      <span className="block text-[15px] text-ink">{c.sectors[k].title}</span>
                      <span className="block text-[13px] text-dim">{c.sectors[k].short}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {c.nav.items.map((l) => (
            <ActiveLink key={l.slug} href={`/${lang}/${l.slug}`} className={link}>
              {l.label}
            </ActiveLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 md:gap-4">
          <div className="text-sm text-mute">
            <LanguageSwitcher current={lang} label={dict.common.language} />
          </div>
          <Link
            href={`/${lang}/iletisim`}
            className="glow hidden h-11 items-center whitespace-nowrap rounded bg-sky px-5 text-[15px] font-semibold text-on-sky transition-all hover:bg-sky-soft md:inline-flex"
          >
            {c.nav.cta}
          </Link>
          <MobileMenu className="relative xl:hidden">
            <summary className="flex h-11 cursor-pointer list-none items-center gap-2 rounded border border-white/20 px-4 text-[15px] font-medium text-ink">
              <span aria-hidden="true" className="text-lg leading-none">
                ☰
              </span>
              {/* Çok dar telefonlarda logo sığsın diye yazı gizlenir, ekran okuyucu yine okur */}
              <span className="max-[389px]:sr-only">{c.nav.menu}</span>
            </summary>
            <nav
              aria-label="Telefon menüsü"
              className="absolute right-0 mt-2 max-h-[75svh] w-[min(20rem,calc(100vw-2.5rem))] overflow-auto rounded-lg border border-white/10 bg-high p-2 shadow-[0_8px_32px_-4px_rgba(0,0,0,0.6)]"
            >
              {c.nav.items.map((l) => (
                <Link key={l.slug} href={`/${lang}/${l.slug}`} className="block rounded px-3 py-3 text-[16px] text-ink hover:bg-white/5">
                  {l.label}
                </Link>
              ))}
              <p className="label px-3 pb-1 pt-4 text-dim">{c.nav.sectors}</p>
              {sectorKeys.map((k) => (
                <Link key={k} href={`/${lang}/${sectorSlugs[k]}`} className="block rounded px-3 py-2.5 text-[15px] text-mute hover:bg-white/5">
                  {c.sectors[k].title}
                </Link>
              ))}
              <Link href={`/${lang}/iletisim`} className="mt-2 flex h-12 items-center justify-center rounded bg-sky font-semibold text-on-sky">
                {c.nav.cta}
              </Link>
            </nav>
          </MobileMenu>
        </div>
      </Container>
    </header>
  );
}

export function Footer({ lang, dict, c }: ChromeProps<Texts>) {
  const f = c.footer;
  const info = c.contact.info;
  const linkCls = "text-[15px] text-mute hover:text-ink";
  return (
    <footer className="mt-24 border-t border-white/[0.07] bg-lowest">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.1fr_0.8fr_0.8fr_1fr]">
        <div>
          <Logo lang={lang} className="h-14" />
          <p className="mt-4 max-w-xs text-[15px] text-mute">{f.tagline}</p>
          <Link href={`/${lang}/iletisim`} className="mt-5 inline-flex h-11 items-center rounded bg-sky px-5 text-[15px] font-semibold text-on-sky hover:bg-sky-soft">
            {c.nav.cta}
          </Link>
        </div>

        <div>
          <p className="label text-dim">{f.contactTag}</p>
          <ul className="mt-4 space-y-3 text-[15px] text-mute">
            <li>
              <a href={waHref(c)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-ink">
                <Icon name="chat" className="h-4 w-4 text-mint" />
                WhatsApp
              </a>
            </li>
            <li>
              <span className="text-dim">{info.phone}:</span>{" "}
              {(siteConfig.phones ?? [siteConfig.phone]).map((p, i) => (
                <span key={p}>
                  {i > 0 ? " · " : null}
                  <a href={`tel:${p}`} className="whitespace-nowrap hover:text-ink">
                    {formatPhone(p)}
                  </a>
                </span>
              ))}
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-ink">
                <span className="text-dim">{info.email}:</span> {siteConfig.email}
              </a>
            </li>
            <li>
              <span className="text-dim">{info.address}:</span> {siteConfig.address.street}, {siteConfig.address.city}
            </li>
            <li>
              <span className="text-dim">{info.hours}:</span> {info.hoursValue}
            </li>
          </ul>
        </div>

        <div>
          <p className="label text-dim">{f.pagesTag}</p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link href={`/${lang}`} className={linkCls}>
                {c.common.home}
              </Link>
            </li>
            {c.nav.items.map((l) => (
              <li key={l.slug}>
                <Link href={`/${lang}/${l.slug}`} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="label text-dim">{f.sectorsTag}</p>
          <ul className="mt-4 space-y-2.5">
            {sectorKeys.map((k) => (
              <li key={k}>
                <Link href={`/${lang}/${sectorSlugs[k]}`} className={linkCls}>
                  {c.sectors[k].title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="label text-dim">{f.legalTag}</p>
          <p className="mt-4 text-[15px] text-mute">{c.legal.disclaimer}</p>
          <ConsentReopenButton label={dict.consent.reopen} className="mt-3 text-[15px] text-mute underline underline-offset-4 hover:text-ink" />
        </div>
      </Container>
      <div className="border-t border-white/[0.06]">
        <Container className="py-5 text-sm text-dim">
          <p>
            © {siteConfig.name}. {f.rights}
          </p>
        </Container>
      </div>
    </footer>
  );
}
