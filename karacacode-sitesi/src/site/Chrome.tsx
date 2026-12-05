import Image from "next/image";
import Link from "next/link";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { siteConfig } from "@/kit/config";
import { formatPhone } from "@/kit/phone";
import type { ChromeProps } from "@/kit/layout";
import { ActiveLink } from "./ActiveLink";
import { ThemeToggle } from "./ThemeToggle";
import { sectorSlugs, type Texts } from "./content";
import { Container, Icon } from "./ui";
import type { SectorKey } from "./works";

const sectorKeys = Object.keys(sectorSlugs) as SectorKey[];

// Logo temaya göre değişir: açık temada karaca-code-logo-acik-zemin-kirpik.svg (lacivert yazı),
// koyu temada karaca-code-logo-koyu-zemin.svg (beyaz yazı). İkisi de kenar boşluğu kırpılmış kopyadır.
function Logo({ lang, className = "h-10 sm:h-12 md:h-[60px] xl:h-14 2xl:h-[60px]" }: { lang: string; className?: string }) {
  return (
    <Link href={`/${lang}`} className="flex shrink-0 items-center" aria-label={`${siteConfig.name} — ana sayfa`}>
      <Image
        src="/brand/karaca-code-logo-acik-zemin-kirpik.svg"
        alt={siteConfig.name}
        width={571}
        height={132}
        unoptimized
        priority
        className={`w-auto dark:hidden ${className}`}
      />
      <Image
        src="/brand/karaca-code-logo-koyu-zemin.svg"
        alt={siteConfig.name}
        width={571}
        height={132}
        unoptimized
        priority
        className={`hidden w-auto dark:block ${className}`}
      />
    </Link>
  );
}

const waHref = (c: Texts) => `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(c.whatsappMessage)}`;

type DropItem = { href: string; title: string; sub: string };

// Üst menüde açılır başlık: üzerine gelince ya da klavyeyle odaklanınca açılır
function Dropdown({ href, label, items, link, width = "w-80" }: { href: string; label: string; items: DropItem[]; link: string; width?: string }) {
  return (
    <div className="group relative">
      <Link href={href} className={`${link} inline-flex items-center gap-1.5 text-ink/85 hover:text-ink group-hover:text-ink`}>
        {label}
        <span aria-hidden="true" className="text-[11px] transition-transform duration-300 group-hover:rotate-180">
          ▾
        </span>
      </Link>
      <div className={`invisible absolute left-0 top-full ${width} pt-4 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100`}>
        <ul className="rounded-lg border border-line/10 bg-high p-2 shadow-[0_8px_32px_-4px_rgba(11,31,58,0.12)]">
          {items.map((it) => (
            <li key={it.href}>
              <Link href={it.href} className="block rounded px-3 py-2.5 hover:bg-line/5">
                <span className="block text-[15px] text-ink">{it.title}</span>
                <span className="block text-[13px] text-dim">{it.sub}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  const link = "nav-link whitespace-nowrap text-[16px] font-medium tracking-[0.005em]";
  const idle = "text-ink/85 hover:text-ink";
  const [worksItem, howItem, packagesItem, contactItem] = c.nav.items;
  const sectorItems: DropItem[] = sectorKeys.map((k) => ({ href: `/${lang}/${sectorSlugs[k]}`, title: c.sectors[k].title, sub: c.sectors[k].short }));
  const companyItems: DropItem[] = [
    { href: `/${lang}#neden-karacacode`, title: c.nav.why, sub: c.nav.companySubs[0] },
    { href: `/${lang}/${howItem.slug}`, title: howItem.label, sub: c.nav.companySubs[1] },
    { href: `/${lang}/${packagesItem.slug}`, title: packagesItem.label, sub: c.nav.companySubs[2] },
  ];
  const mobileLink = "block rounded px-3 py-3 text-[16px] text-ink hover:bg-line/5";
  const mobileSub = "block rounded px-3 py-2.5 text-[15px] text-mute hover:bg-line/5";
  return (
    <header className="sticky top-0 z-40 bg-canvas/90 shadow-[0_1px_8px_rgba(11,31,58,0.07)] backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between gap-4 px-5 md:h-[88px] lg:px-8 2xl:px-10">
        <Logo lang={lang} />

        {/* Menü ve "Teklif Al" sağda yan yana durur */}
        <div className="flex items-center gap-3 md:gap-4 xl:gap-8">
          <nav aria-label="Ana menü" className="hidden items-center gap-7 xl:flex 2xl:gap-8">
            <ActiveLink href={`/${lang}`} exact className={link} activeClassName="text-sky" idleClassName={idle}>
              {c.nav.home}
            </ActiveLink>
            <Link href={`/${lang}#hizmetler`} className={`${link} ${idle}`}>
              {c.nav.services}
            </Link>
            <Dropdown href={`/${lang}#sektorler`} label={c.nav.sectors} items={sectorItems} link={link} />
            <ActiveLink href={`/${lang}/${worksItem.slug}`} className={link} activeClassName="text-sky" idleClassName={idle}>
              {c.nav.works}
            </ActiveLink>
            <Dropdown href={`/${lang}#neden-karacacode`} label={c.nav.company} items={companyItems} link={link} width="w-72" />
            <ActiveLink href={`/${lang}/${contactItem.slug}`} className={link} activeClassName="text-sky" idleClassName={idle}>
              {contactItem.label}
            </ActiveLink>
          </nav>

          <div className="flex items-center gap-3 md:gap-4">
            <div className="text-sm text-mute">
              <LanguageSwitcher current={lang} label={dict.common.language} />
            </div>
            <ThemeToggle label={c.nav.theme} />
            <Link
              href={`/${lang}/iletisim`}
              className="glow hidden h-12 items-center whitespace-nowrap rounded bg-sky px-6 text-[16px] font-semibold text-on-sky transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-soft md:inline-flex"
            >
              {c.nav.cta}
            </Link>
            <MobileMenu className="relative xl:hidden">
              <summary className="flex h-11 cursor-pointer list-none items-center gap-2 rounded border border-line/20 px-4 text-[15px] font-medium text-ink">
                <span aria-hidden="true" className="text-lg leading-none">
                  ☰
                </span>
                {/* Çok dar telefonlarda logo sığsın diye yazı gizlenir, ekran okuyucu yine okur */}
                <span className="max-[389px]:sr-only">{c.nav.menu}</span>
              </summary>
              <nav
                aria-label="Telefon menüsü"
                className="absolute right-0 mt-2 max-h-[75svh] w-[min(20rem,calc(100vw-2.5rem))] overflow-auto rounded-lg border border-line/10 bg-high p-2 shadow-[0_8px_32px_-4px_rgba(11,31,58,0.12)]"
              >
                <Link href={`/${lang}`} className={mobileLink}>
                  {c.nav.home}
                </Link>
                <Link href={`/${lang}#hizmetler`} className={mobileLink}>
                  {c.nav.services}
                </Link>
                <Link href={`/${lang}/${worksItem.slug}`} className={mobileLink}>
                  {c.nav.works}
                </Link>
                <Link href={`/${lang}/${contactItem.slug}`} className={mobileLink}>
                  {contactItem.label}
                </Link>
                <p className="label px-3 pb-1 pt-4 text-dim">{c.nav.company}</p>
                {companyItems.map((it) => (
                  <Link key={it.href} href={it.href} className={mobileSub}>
                    {it.title}
                  </Link>
                ))}
                <p className="label px-3 pb-1 pt-4 text-dim">{c.nav.sectors}</p>
                {sectorItems.map((it) => (
                  <Link key={it.href} href={it.href} className={mobileSub}>
                    {it.title}
                  </Link>
                ))}
                <Link href={`/${lang}/iletisim`} className="mt-2 flex h-12 items-center justify-center rounded bg-sky font-semibold text-on-sky">
                  {c.nav.cta}
                </Link>
              </nav>
            </MobileMenu>
          </div>
        </div>
      </div>
    </header>
  );
}

export function Footer({ lang, dict, c }: ChromeProps<Texts>) {
  const f = c.footer;
  const info = c.contact.info;
  const linkCls = "text-[15px] text-mute hover:text-ink";
  return (
    <footer className="mt-24 border-t border-line/[0.07] bg-lowest">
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
      <div className="border-t border-line/[0.06]">
        <Container className="py-5 text-sm text-dim">
          <p>
            © {siteConfig.name}. {f.rights}
          </p>
        </Container>
      </div>
    </footer>
  );
}
