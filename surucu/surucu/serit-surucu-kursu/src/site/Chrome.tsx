import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { LanguageSwitcher } from "@/kit/components/LanguageSwitcher";
import { siteConfig } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";
import { AnchorMenu, Ribbon } from "./Live";
import { LogoMark } from "./ui";

// Tek sayfa: menüdeki bağlantılar sayfanın bölümlerine (#ehliyetler, #donemler …) gider.

function Logo({ lang }: { lang: string }) {
  return (
    <a href="#" className="flex shrink-0 items-center gap-2.5" aria-label={siteConfig.name}>
      <LogoMark className="h-10 w-10" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.7rem] font-bold uppercase tracking-[0.04em]">Şerit</span>
        <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-fog">{lang === "tr" ? "Sürücü Kursu" : "Driving School"}</span>
      </span>
    </a>
  );
}

// Üstte sarı dönem şeridi, altında koyu menü. Kaydırınca üstte kalır.
export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <header className="sticky top-0 z-40">
      <Ribbon lang={lang} t={c.ribbon} groupNames={c.groupNames} />
      <div className="border-b border-white/10 bg-asphalt/95 text-white backdrop-blur-md">
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
          <Logo lang={lang} />
          <nav aria-label={c.nav.menu} className="hidden items-center gap-1 text-[15px] font-semibold lg:flex">
            {c.nav.items.map((l) => (
              <a key={l.id} href={`#${l.id}`} className="rounded-full px-3.5 py-2 text-white/80 transition hover:bg-white/10 hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <div className="text-sm font-semibold text-white/90">
              <LanguageSwitcher current={lang} label={dict.common.language} />
            </div>
            <a href="#on-kayit" className="hidden h-11 items-center rounded-full bg-lane px-5 text-[15px] font-bold text-ink transition hover:bg-white sm:inline-flex">
              {c.nav.cta}
            </a>
            <AnchorMenu className="group lg:hidden">
              <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl border border-white/20 hover:bg-white/10">
                <span aria-hidden="true" className="flex flex-col gap-[5px] group-open:hidden">
                  <span className="block h-0.5 w-5 rounded bg-white" />
                  <span className="block h-0.5 w-3.5 rounded bg-lane" />
                  <span className="block h-0.5 w-5 rounded bg-white" />
                </span>
                <span aria-hidden="true" className="hidden text-2xl leading-none group-open:block">
                  ×
                </span>
                <span className="sr-only">{c.nav.menu}</span>
              </summary>
              <nav aria-label={c.nav.menu} className="absolute inset-x-0 top-full max-h-[80svh] overflow-y-auto border-b border-white/10 bg-asphalt px-5 pb-7 pt-2 shadow-2xl">
                {c.nav.items.map((l, i) => (
                  <a key={l.id} href={`#${l.id}`} className="flex items-center gap-4 border-b border-white/10 py-3.5 font-display text-2xl font-semibold uppercase tracking-wide">
                    <span className="font-mono text-sm text-lane">{String(i + 1).padStart(2, "0")}</span>
                    {l.label}
                  </a>
                ))}
                <a href="#on-kayit" className="mt-6 flex h-13 items-center justify-center rounded-full bg-lane font-bold text-ink">
                  {c.nav.cta}
                </a>
              </nav>
            </AnchorMenu>
          </div>
        </div>
      </div>
    </header>
  );
}

export function Footer({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <footer className="asphalt relative overflow-hidden text-white">
      <div aria-hidden="true" className="lane-line text-lane" />
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-14 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo lang={lang} />
            <p className="mt-6 max-w-sm font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight">{c.footer.quote}</p>
          </div>
          <div>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-fog">{c.info.hoursTitle}</h2>
            <dl className="mt-4 space-y-2">
              {c.info.hours.map((h) => (
                <div key={h.day} className="flex justify-between gap-6 border-b border-white/10 pb-2">
                  <dt className="text-white/70">{h.day}</dt>
                  <dd className="font-semibold tabular-nums">{h.time}</dd>
                </div>
              ))}
            </dl>
            <address className="mt-5 not-italic text-white/75">
              {siteConfig.address.street}, {siteConfig.address.city}
            </address>
          </div>
          <div>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-fog">{c.footer.links}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 md:grid-cols-1">
              {c.nav.items.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="font-semibold text-white/85 hover:text-lane">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-14 space-y-2 border-t border-white/10 pt-6 text-xs text-fog">
          <p className="font-semibold text-white/75">{c.legal.license}</p>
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
