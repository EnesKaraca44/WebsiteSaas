"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Ana sayfada üst menü fotoğrafın üstünde şeffaf ve beyaz yazılı durur,
// diğer sayfalarda açık zeminli ve sabit olur.
export function HeaderFrame({ lang, children }: { lang: string; children: ReactNode }) {
  const pathname = usePathname();
  const overHero = pathname === `/${lang}`;
  return (
    <header
      className={
        overHero
          ? "absolute inset-x-0 top-0 z-40 text-white"
          : "sticky top-0 z-40 border-b border-ink/10 bg-sand/95 text-ink backdrop-blur"
      }
    >
      {children}
    </header>
  );
}
