import Link from "next/link";
import { ConsentReopenButton } from "@/kit/components/ConsentBanner";
import { MobileMenu } from "@/kit/components/MobileMenu";
import { siteConfig } from "@/kit/config";
import type { ChromeProps } from "@/kit/layout";
import type { Texts } from "./content";
import { HeaderFrame, LangToggle, NavLinks } from "./HeaderParts";

function formatPhone(phone: string) {
  const m = phone.match(/^\+90(\d{3})(\d{3})(\d{2})(\d{2})$/);
  return m ? `+90 ${m[1]} ${m[2]} ${m[3]} ${m[4]}` : phone;
}

export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  const tr = lang === "tr";
  const desktopItems = c.nav.items.filter((l) => l.slug !== "iletisim");
  const phoneLabel = formatPhone(siteConfig.phone);
  const wa = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(c.whatsappMessage)}`;
  return (
    <HeaderFrame
      className="sticky top-0 z-40 bg-ink/85 backdrop-blur-xl transition-[background-color,box-shadow] duration-300"
      scrolledClassName="bg-ink/95 shadow-[0_16px_40px_-24px_rgba(0,0,0,0.9)]"
    >
      {/* İnce teknik bilgi şeridi: masaüstünde, kaydırınca gizlenir */}
      <div className="hidden overflow-hidden border-b border-white/[0.06] transition-all duration-300 md:block md:max-h-9 group-data-[scrolled]/header:max-h-0 group-data-[scrolled]/header:border-transparent">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-6 px-5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-steel">
          <p className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal shadow-[0_0_10px_2px_rgba(92,200,255,0.6)]" />
            {tr ? "Ücretsiz saç analizi · FUE & DHI" : "Free hair analysis · FUE & DHI"}
          </p>
          <div className="flex items-center gap-5">
            <span>{siteConfig.address.street.split(",").pop()?.trim()} · {siteConfig.address.city}</span>
            <span aria-hidden="true" className="h-3 w-px bg-white/15" />
            <span>{tr ? "Pzt–Cum 09–19 · Cmt 10–16" : "Mon–Fri 09–19 · Sat 10–16"}</span>
            <span aria-hidden="true" className="h-3 w-px bg-white/15" />
            <a href={`tel:${siteConfig.phone}`} className="text-silver transition hover:text-signal">{phoneLabel}</a>
          </div>
        </div>
      </div>

      <div className="relative border-b border-white/10">
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-px bg-gradient-to-r from-transparent via-signal/40 to-transparent" />
        <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-8 px-5 transition-all duration-300 group-data-[scrolled]/header:h-16">
          <Link href={`/${lang}`} aria-label={tr ? "Norvia Hair Clinic ana sayfa" : "Norvia Hair Clinic home"} className="group flex shrink-0 items-center gap-3">
            <span aria-hidden="true" className="relative grid h-10 w-10 place-items-center rounded-full border border-signal/60 font-display text-base font-semibold text-signal transition duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-ink">
              N
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-signal" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[21px] font-bold uppercase tracking-[0.2em] text-white">Norvia</span>
              <span className="mt-1 font-mono text-[9px] tracking-[0.42em] text-signal">HAIR CLINIC</span>
            </span>
          </Link>

          <nav aria-label={tr ? "Ana menü" : "Main navigation"} className="hidden flex-1 items-center justify-center gap-0.5 xl:flex">
            <NavLinks
              lang={lang}
              items={desktopItems}
              linkClassName="relative whitespace-nowrap rounded-md px-3 py-2 text-[13.5px] font-medium transition-colors after:absolute after:inset-x-3 after:bottom-0.5 after:h-px after:origin-center after:bg-signal after:shadow-[0_0_8px_rgba(92,200,255,0.8)] after:transition-transform after:duration-300"
              activeClassName="text-white after:scale-x-100"
              idleClassName="text-steel hover:bg-white/[0.04] hover:text-white after:scale-x-0"
            />
          </nav>

          <div className="ml-auto flex items-center gap-2.5 xl:ml-0">
            <LangToggle
              current={lang}
              label={dict.common.language}
              className="flex items-center rounded-md border border-white/10 p-0.5 font-mono text-[11px]"
              activeClassName="rounded bg-signal/15 px-2 py-1 text-signal"
              idleClassName="rounded px-2 py-1 text-steel transition hover:text-white"
            />
            <Link
              href={`/${lang}/iletisim`}
              className="group/cta hidden h-10 items-center gap-2.5 whitespace-nowrap rounded-md bg-signal px-5 font-display text-[12px] font-bold uppercase tracking-[0.14em] text-ink shadow-[0_0_24px_-6px_rgba(92,200,255,0.6)] transition hover:bg-white sm:inline-flex"
            >
              {c.nav.cta}
              <span aria-hidden="true" className="transition-transform group-hover/cta:translate-x-0.5">→</span>
            </Link>

            <MobileMenu className="group xl:hidden">
              <summary
                aria-label={c.nav.menu}
                className="grid h-10 w-10 cursor-pointer list-none place-items-center rounded-md border border-white/15 text-white transition hover:border-signal/60 hover:text-signal [&::-webkit-details-marker]:hidden"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 group-open:hidden" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 7h16M4 12h16M10 17h10" /></svg>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="hidden h-5 w-5 group-open:block" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </summary>
              <div className="absolute inset-x-0 top-full border-b border-line bg-navy shadow-2xl shadow-black/60">
                <nav aria-label={tr ? "Mobil menü" : "Mobile navigation"} className="mx-auto grid max-w-7xl gap-1 px-5 py-4 sm:grid-cols-2">
                  <NavLinks
                    lang={lang}
                    items={c.nav.items}
                    linkClassName="flex items-center justify-between rounded-md border px-4 py-3.5 font-display text-[15px] font-bold uppercase tracking-[0.1em] transition"
                    activeClassName="border-signal/40 bg-signal/10 text-signal"
                    idleClassName="border-transparent text-silver hover:border-line hover:bg-panel"
                  />
                </nav>
                <div className="mx-auto grid max-w-7xl gap-3 border-t border-line px-5 py-4 min-[420px]:grid-cols-2">
                  <Link href={`/${lang}/iletisim`} className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-md bg-signal px-5 font-display text-xs font-bold uppercase tracking-[0.14em] text-ink">{c.nav.cta}</Link>
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center justify-center rounded-md border border-line px-5 font-display text-xs font-bold uppercase tracking-[0.14em] text-silver">WhatsApp</a>
                </div>
              </div>
            </MobileMenu>
          </div>
        </div>
      </div>
    </HeaderFrame>
  );
}

export function Footer({ lang, dict, c }: ChromeProps<Texts>) {
  return (
    <footer className="mt-24 border-t border-line bg-ink">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-[1.2fr_1fr_1.6fr]">
        <div>
          <p className="flex items-center gap-3 font-display text-3xl font-bold uppercase tracking-[0.2em]"><span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full border border-signal/60 text-base text-signal">N</span>Norvia</p>
          <p className="font-mono text-[10px] tracking-[0.3em] text-signal">HAIR CLINIC</p>
          <address className="mt-4 not-italic text-steel">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.city}
          </address>
        </div>
        <ul className="space-y-2 text-steel">
          {c.nav.items.map((l) => (
            <li key={l.slug}>
              <Link href={`/${lang}/${l.slug}`} className="hover:text-signal">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="space-y-1 text-sm text-steel">
          <p>{c.legal.disclaimer}</p>
          {c.legal.authorization ? <p>{c.legal.authorization}</p> : null}
          <p>{c.legal.updated}</p>
          <p>{c.legal.editor}</p>
          <p className="italic">{c.legal.concept}</p>
          <ConsentReopenButton label={dict.consent.reopen} className="mt-2 underline underline-offset-4 hover:text-signal" />
        </div>
      </div>
    </footer>
  );
}
