import Link from "next/link";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { siteConfig } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";
import { Kite } from "./ui";

function Logo({ lang, light = false }: { lang: string; light?: boolean }) {
  return (
    <Link href={`/${lang}`} className="flex shrink-0 items-center gap-2" aria-label={siteConfig.name}>
      <Kite className="h-12 w-9 -rotate-12" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.9rem] font-semibold tracking-tight">Uçurtma</span>
        <span className={`mt-0.5 text-[10px] font-extrabold uppercase tracking-[0.22em] ${light ? "text-paper/60" : "text-slate"}`}>
          {lang === "tr" ? "Kreş & Anaokulu" : "Nursery & Preschool"}
        </span>
      </span>
    </Link>
  );
}

// Üstte kayıt duyurusu şeridi, altında beyaz menü. Kaydırınca üstte kalır.
export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <header className="sticky top-0 z-40">
      <Link href={`/${lang}/kayit#gezi`} className="block bg-sky px-5 py-2 text-center text-sm font-bold text-white hover:underline">
        <span className="font-hand text-lg font-normal text-sun">{c.enroll.kicker} · </span>
        {c.enroll.title} <span className="hidden sm:inline">{c.nav.cta} →</span>
      </Link>
      <div className="border-b-2 border-ink/10 bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
          <Logo lang={lang} />
          <nav aria-label="Ana menü" className="hidden items-center gap-1 text-[15px] font-extrabold lg:flex">
            {c.nav.items.map((l) => (
              <Link key={l.slug} href={`/${lang}/${l.slug}`} className="rounded-full px-3 py-2 transition hover:bg-sun/40">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <div className="text-sm font-bold">
              <LanguageSwitcher current={lang} label={dict.common.language} />
            </div>
            <Link
              href={`/${lang}/kayit#gezi`}
              className="hidden h-11 items-center rounded-full bg-coral px-5 text-sm font-extrabold text-ink shadow-[0_3px_0_#1f2b45] transition hover:translate-y-0.5 hover:shadow-[0_1px_0_#1f2b45] xl:inline-flex"
            >
              {c.nav.cta}
            </Link>
            <MobileMenu className="group lg:hidden">
              <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-2xl border-2 border-ink/20 hover:bg-sun/40">
                <span aria-hidden="true" className="flex flex-col gap-[4px] group-open:hidden">
                  <span className="block h-0.5 w-5 rounded bg-ink" />
                  <span className="block h-0.5 w-5 rounded bg-ink" />
                  <span className="block h-0.5 w-5 rounded bg-ink" />
                </span>
                <span aria-hidden="true" className="hidden text-2xl leading-none group-open:block">
                  ×
                </span>
                <span className="sr-only">{c.nav.menu}</span>
              </summary>
              <nav aria-label="Telefon menüsü" className="absolute inset-x-0 top-full max-h-[80svh] overflow-y-auto border-b-2 border-ink/10 bg-paper px-5 pb-7 pt-2 shadow-xl">
                {c.nav.items.map((l, i) => (
                  <Link key={l.slug} href={`/${lang}/${l.slug}`} className="flex items-center gap-3 border-b border-ink/10 py-3.5 font-display text-2xl font-semibold">
                    <span aria-hidden="true" className={`h-3 w-3 rotate-45 ${["bg-sky", "bg-sun", "bg-coral", "bg-leaf"][i % 4]}`} />
                    {l.label}
                  </Link>
                ))}
                <Link href={`/${lang}/kayit#gezi`} className="mt-6 flex h-13 items-center justify-center rounded-full bg-coral font-extrabold text-ink shadow-[0_3px_0_#1f2b45]">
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
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <Kite className="pointer-events-none absolute -right-6 top-10 h-48 w-36 rotate-12 opacity-15" />
      <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo lang={lang} light />
            <p className="mt-6 max-w-sm font-hand text-3xl leading-tight text-sun">{c.about.quote}</p>
          </div>
          <div>
            <h2 className="text-sm font-extrabold uppercase tracking-[0.18em] text-paper/60">{c.info.hoursTitle}</h2>
            <dl className="mt-4 space-y-2">
              {c.info.hours.map((h) => (
                <div key={h.day}>
                  <dt className="text-paper/60">{h.day}</dt>
                  <dd className="font-bold tabular-nums">{h.time}</dd>
                </div>
              ))}
            </dl>
            <address className="mt-5 not-italic text-paper/80">
              {siteConfig.address.street}, {siteConfig.address.city}
            </address>
          </div>
          <ul className="space-y-2.5">
            {c.nav.items.map((l) => (
              <li key={l.slug}>
                <Link href={`/${lang}/${l.slug}`} className="font-bold hover:text-sun">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-14 space-y-2 border-t border-paper/15 pt-6 text-xs text-paper/60">
          <p className="font-bold text-paper/75">{c.legal.license}</p>
          <p>{c.legal.photos}</p>
          <p className="flex flex-wrap items-center gap-4">
            <span className="italic">{c.legal.concept}</span>
            <ConsentReopenButton label={dict.consent.reopen} className="underline underline-offset-4" />
          </p>
        </div>
      </div>
    </footer>
  );
}
