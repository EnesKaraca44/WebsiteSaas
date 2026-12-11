"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { locales, localeLabels, type Locale } from "@/kit/locales";

// Üst menünün tarayıcıda çalışan parçaları: kaydırınca küçülen çerçeve,
// bulunulan sayfayı işaretleyen menü ve dil seçici.

export function HeaderFrame({ className, scrolledClassName, children }: { className: string; scrolledClassName: string; children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header data-scrolled={scrolled ? "true" : undefined} className={`group/header ${className} ${scrolled ? scrolledClassName : ""}`}>
      {children}
    </header>
  );
}

export function NavLinks({
  lang,
  items,
  linkClassName,
  activeClassName,
  idleClassName,
}: {
  lang: string;
  items: { slug: string; label: string }[];
  linkClassName: string;
  activeClassName: string;
  idleClassName: string;
}) {
  const pathname = usePathname();
  return (
    <>
      {items.map((l) => {
        const href = `/${lang}/${l.slug}`;
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link key={l.slug} href={href} aria-current={active ? "page" : undefined} className={`${linkClassName} ${active ? activeClassName : idleClassName}`}>
            {l.label}
          </Link>
        );
      })}
    </>
  );
}

export function LangToggle({
  current,
  label,
  className,
  activeClassName,
  idleClassName,
}: {
  current: Locale;
  label: string;
  className: string;
  activeClassName: string;
  idleClassName: string;
}) {
  const pathname = usePathname();
  const hrefFor = (target: Locale) => {
    const parts = pathname.split("/");
    parts[1] = target;
    return parts.join("/") || `/${target}`;
  };
  return (
    <nav aria-label={label} className={className}>
      {locales.map((locale) => (
        <Link
          key={locale}
          href={hrefFor(locale)}
          hrefLang={locale}
          lang={locale}
          aria-current={locale === current ? "true" : undefined}
          className={locale === current ? activeClassName : idleClassName}
        >
          {locale.toUpperCase()}
          <span className="sr-only"> {localeLabels[locale]}</span>
        </Link>
      ))}
    </nav>
  );
}

