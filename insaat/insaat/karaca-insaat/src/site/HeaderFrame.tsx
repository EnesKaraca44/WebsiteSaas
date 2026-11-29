"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore, type ReactNode } from "react";

// Üst menü bağlantısı: bulunulan sayfada altı çizili durur.
export function NavLink({ href, children }: { href: string; children: ReactNode }) {
  const pathname = usePathname();
  const current = pathname === href;
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className="relative whitespace-nowrap py-2 opacity-90 transition hover:opacity-100 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-signal after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:opacity-100 aria-[current=page]:after:scale-x-100"
    >
      {children}
    </Link>
  );
}

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

// Ana sayfada üst menü fotoğrafın üstünde şeffaf ve beyaz yazılıdır; aşağı inince açık zemine döner
// ve ekranın üstünde kalır. Diğer sayfalarda baştan açık zeminli ve sabittir.
// İçerideki öğeler `group-data-[solid=true]/hdr:` ile bu iki duruma göre renk değiştirir.
export function HeaderFrame({ lang, children }: { lang: string; children: ReactNode }) {
  const pathname = usePathname();
  const overHero = pathname === `/${lang}`;
  const scrolled = useSyncExternalStore(
    subscribe,
    () => window.scrollY > 48,
    () => false,
  );
  const solid = !overHero || scrolled;

  return (
    <header
      data-solid={solid}
      className={`group/hdr top-0 z-40 transition-[background-color,color,box-shadow,border-color] duration-500 ${
        overHero ? "fixed inset-x-0" : "sticky"
      } ${
        solid
          ? "border-b border-ink/10 bg-white/95 text-ink shadow-[0_10px_30px_-22px_rgba(12,23,34,0.45)] backdrop-blur"
          : "border-b border-transparent text-white"
      }`}
    >
      {children}
    </header>
  );
}
