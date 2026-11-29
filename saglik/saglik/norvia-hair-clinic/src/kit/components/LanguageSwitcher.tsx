"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeLabels, type Locale } from "../locales";

// Adres çubuğundaki dil kısmını değiştirir: /tr/hakkimizda -> /en/hakkimizda
export function LanguageSwitcher({
  current,
  label,
}: {
  current: Locale;
  label: string;
}) {
  const pathname = usePathname();

  const hrefFor = (target: Locale) => {
    const parts = pathname.split("/");
    parts[1] = target;
    return parts.join("/") || `/${target}`;
  };

  return (
    <nav aria-label={label} className="flex gap-2 text-sm">
      {locales.map((locale) => (
        <Link
          key={locale}
          href={hrefFor(locale)}
          hrefLang={locale}
          lang={locale}
          aria-current={locale === current ? "true" : undefined}
          className={
            locale === current
              ? "font-semibold underline underline-offset-4"
              : "opacity-70 hover:opacity-100"
          }
        >
          {locale.toUpperCase()}
          <span className="sr-only"> {localeLabels[locale]}</span>
        </Link>
      ))}
    </nav>
  );
}
