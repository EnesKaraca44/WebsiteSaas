import Link from "next/link";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { siteConfig } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import { sectorSlugs, type Texts } from "./content";
import type { SectorKey } from "./works";

const sectorKeys = Object.keys(sectorSlugs) as SectorKey[];

export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  const link = "whitespace-nowrap text-sm font-medium text-fog hover:text-snow";
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-night/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <Link href={`/${lang}`} className="font-display text-xl font-extrabold tracking-tight">
          <span aria-hidden="true" className="mr-2 text-flame">
            ◐
          </span>
          {siteConfig.name}
        </Link>

        <nav aria-label="Ana menü" className="hidden items-center gap-7 lg:flex">
          {/* Sektörler: üzerine gelince ya da odaklanınca açılır */}
          <div className="group relative">
            <Link href={`/${lang}#sektorler`} className={`${link} inline-flex items-center gap-1`}>
              {c.sectorsSection.title}
              <span aria-hidden="true" className="text-xs">
                ▾
              </span>
            </Link>
            <div className="invisible absolute left-0 top-full w-64 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="rounded-2xl border border-line bg-deep p-2 shadow-2xl">
                {sectorKeys.map((k) => (
                  <li key={k}>
                    <Link href={`/${lang}/${sectorSlugs[k]}`} className="block rounded-xl px-3 py-2.5 text-sm hover:bg-panel">
                      {c.sectors[k].title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {c.nav.items.slice(0, 3).map((l) => (
            <Link key={l.slug} href={`/${lang}/${l.slug}`} className={link}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <LanguageSwitcher current={lang} label={dict.common.language} />
          <Link
            href={`/${lang}/iletisim`}
            className="hidden h-10 items-center whitespace-nowrap rounded-full bg-flame px-5 text-sm font-bold text-night hover:bg-amber sm:inline-flex"
          >
            {c.nav.cta}
          </Link>
          <MobileMenu className="relative lg:hidden">
            <summary className="flex h-10 cursor-pointer list-none items-center rounded-full border border-line px-4 text-sm">{c.nav.menu}</summary>
            <nav aria-label="Telefon menüsü" className="absolute right-0 mt-2 max-h-[70svh] w-64 overflow-auto rounded-2xl border border-line bg-deep p-2 shadow-2xl">
              {c.nav.items.map((l) => (
                <Link key={l.slug} href={`/${lang}/${l.slug}`} className="block rounded-xl px-3 py-3 hover:bg-panel">
                  {l.label}
                </Link>
              ))}
              <p className="px-3 pt-3 text-xs font-bold uppercase tracking-widest text-fog">{c.sectorsSection.title}</p>
              {sectorKeys.map((k) => (
                <Link key={k} href={`/${lang}/${sectorSlugs[k]}`} className="block rounded-xl px-3 py-2.5 text-fog hover:bg-panel">
                  {c.sectors[k].title}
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
    <footer className="mt-24 border-t border-line bg-deep">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-[1.2fr_1fr_1fr_1.2fr]">
        <div>
          <p className="font-display text-2xl font-extrabold">
            <span aria-hidden="true" className="mr-2 text-flame">
              ◐
            </span>
            {siteConfig.name}
          </p>
          <p className="mt-3 text-sm text-fog">{c.hero.eyebrow}</p>
        </div>
        <ul className="space-y-2 text-sm text-fog">
          {c.nav.items.map((l) => (
            <li key={l.slug}>
              <Link href={`/${lang}/${l.slug}`} className="hover:text-snow">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-2 text-sm text-fog">
          {sectorKeys.map((k) => (
            <li key={k}>
              <Link href={`/${lang}/${sectorSlugs[k]}`} className="hover:text-snow">
                {c.sectors[k].title}
              </Link>
            </li>
          ))}
        </ul>
        <div className="space-y-1 text-sm text-fog">
          <p>{c.legal.disclaimer}</p>
          <p className="italic">{c.legal.concept}</p>
          <ConsentReopenButton label={dict.consent.reopen} className="mt-2 underline underline-offset-4 hover:text-snow" />
        </div>
      </div>
    </footer>
  );
}
