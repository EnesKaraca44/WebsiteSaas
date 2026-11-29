"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Telefon menüsü: <details> ile JavaScript'siz açılır. Üst menü sayfalar arasında
// kalıcı olduğu için, sayfa değişince menü kendiliğinden kapanmalı: key = adres.
export function MobileMenu({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  return (
    <details key={pathname} className={className}>
      {children}
    </details>
  );
}
