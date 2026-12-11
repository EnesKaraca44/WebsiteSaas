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

function Logo() {
  return (
    <span className="flex items-center gap-3">
      <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-[14px] bg-signal text-white shadow-md shadow-signal/25 transition duration-300 group-hover:rotate-[-4deg]">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M7 20c0-6 1.5-11 5-15" />
          <path d="M12 20c0-5 1-9 3.5-12" />
          <path d="M17 20c0-3.5.5-6.5 2-9" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[25px] font-black tracking-[-0.06em] text-ink">
          aksa<span className="text-signal">.</span>
        </span>
        <span className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.26em] text-steel">Hair restoration</span>
      </span>
    </span>
  );
}

export function Header({ lang, dict, c }: ChromeProps<Texts>) {
  const tr = lang === "tr";
  const desktopItems = c.nav.items.filter((l) => l.slug !== "iletisim");
  const phoneLabel = formatPhone(siteConfig.phone);
  const wa = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(c.whatsappMessage)}`;
  return (
    <HeaderFrame
      className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl transition-shadow duration-300"
      scrolledClassName="shadow-[0_10px_30px_-18px_rgba(27,36,48,0.35)]"
    >
      {/* İnce bilgi şeridi: yalnızca masaüstünde, kaydırınca gizlenir */}
      <div className="hidden overflow-hidden border-b border-line/70 bg-mist/70 transition-all duration-300 md:block md:max-h-9 group-data-[scrolled]/header:max-h-0 group-data-[scrolled]/header:border-transparent">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-6 px-5 text-[12px] text-steel">
          <p className="flex items-center gap-2">
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal/50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            {tr ? "Ücretsiz ön değerlendirme · Fotoğraflarını WhatsApp'tan gönder" : "Free first assessment · Send your photos on WhatsApp"}
          </p>
          <div className="flex items-center gap-5">
            <span>{tr ? "Pzt–Cum 09:00–19:00 · Cmt 10:00–16:00" : "Mon–Fri 09:00–19:00 · Sat 10:00–16:00"}</span>
            <span aria-hidden="true" className="h-3 w-px bg-line" />
            <a href={`tel:${siteConfig.phone}`} className="font-semibold text-ink transition hover:text-signal">{phoneLabel}</a>
          </div>
        </div>
      </div>

      <div className="border-b border-line/80">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-8 px-5 transition-all duration-300 group-data-[scrolled]/header:h-16">
          <Link href={`/${lang}`} aria-label={tr ? "Aksa Hair ana sayfa" : "Aksa Hair home"} className="group shrink-0">
            <Logo />
          </Link>

          <nav aria-label={tr ? "Ana menü" : "Main navigation"} className="hidden flex-1 items-center justify-center gap-1 xl:flex">
            <NavLinks
              lang={lang}
              items={desktopItems}
              linkClassName="relative whitespace-nowrap rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors after:absolute after:inset-x-3.5 after:bottom-0.5 after:h-[2px] after:origin-left after:rounded-full after:bg-signal after:transition-transform after:duration-300"
              activeClassName="text-ink after:scale-x-100"
              idleClassName="text-steel hover:bg-mist hover:text-ink after:scale-x-0"
            />
          </nav>

          <div className="ml-auto flex items-center gap-2.5 xl:ml-0">
            <LangToggle
              current={lang}
              label={dict.common.language}
              className="flex items-center rounded-full bg-mist p-1 text-[12px] font-bold"
              activeClassName="rounded-full bg-white px-2.5 py-1 text-ink shadow-sm"
              idleClassName="rounded-full px-2.5 py-1 text-steel transition hover:text-ink"
            />
            <a
              href={`tel:${siteConfig.phone}`}
              aria-label={tr ? `Ara: ${phoneLabel}` : `Call: ${phoneLabel}`}
              className="hidden h-10 w-10 place-items-center rounded-full border border-line text-ink transition hover:border-signal hover:text-signal lg:grid xl:hidden"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
            </a>
            <Link
              href={`/${lang}/iletisim`}
              className="group/cta hidden h-10 items-center gap-2 whitespace-nowrap rounded-full bg-ink pl-5 pr-1.5 text-[13.5px] font-semibold text-white transition hover:bg-signal sm:inline-flex"
            >
              {c.nav.cta}
              <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-full bg-white/15 text-[13px] transition-transform group-hover/cta:translate-x-0.5">→</span>
            </Link>

            <MobileMenu className="group xl:hidden">
              <summary
                aria-label={c.nav.menu}
                className="grid h-10 w-10 cursor-pointer list-none place-items-center rounded-full border border-line text-ink transition hover:border-signal hover:text-signal [&::-webkit-details-marker]:hidden"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 group-open:hidden" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M10 17h10" /></svg>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="hidden h-5 w-5 group-open:block" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </summary>
              <div className="absolute inset-x-0 top-full border-b border-line bg-white shadow-2xl shadow-ink/10">
                <nav aria-label={tr ? "Mobil menü" : "Mobile navigation"} className="mx-auto grid max-w-7xl gap-1 px-5 py-4 sm:grid-cols-2">
                  <NavLinks
                    lang={lang}
                    items={c.nav.items}
                    linkClassName="flex items-center justify-between rounded-2xl px-4 py-3.5 text-[15px] font-semibold transition"
                    activeClassName="bg-soft/70 text-signal"
                    idleClassName="text-ink hover:bg-mist"
                  />
                </nav>
                <div className="mx-auto grid max-w-7xl gap-3 border-t border-line px-5 py-4 min-[420px]:grid-cols-2">
                  <Link href={`/${lang}/iletisim`} className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-full bg-signal px-5 text-sm font-bold text-white">{c.nav.cta}</Link>
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center justify-center rounded-full border border-line px-5 text-sm font-bold text-ink">WhatsApp</a>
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
    <footer className="mt-24 border-t border-line bg-mist">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1fr_1fr_1.6fr]">
        <div>
          <p className="font-display text-3xl font-black lowercase">
            aksa<span className="text-signal">.</span>
          </p>
          <address className="mt-3 not-italic text-steel">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.city}
          </address>
        </div>
        <ul className="space-y-2 text-steel">
          {c.nav.items.map((l) => (
            <li key={l.slug}>
              <Link href={`/${lang}/${l.slug}`} className="hover:text-ink">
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
          <ConsentReopenButton label={dict.consent.reopen} className="mt-2 underline underline-offset-4 hover:text-ink" />
        </div>
      </div>
    </footer>
  );
}
