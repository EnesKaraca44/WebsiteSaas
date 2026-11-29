"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Menüde bulunulan sayfayı mavi gösterir (şablondaki "aktif" durum).
export function ActiveLink({
  href,
  children,
  className = "",
  activeClassName = "text-sky font-semibold",
  idleClassName = "text-mute hover:text-ink",
  exact = false,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  activeClassName?: string;
  idleClassName?: string;
  exact?: boolean;
}) {
  const pathname = usePathname();
  const active = exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={`${className} ${active ? activeClassName : idleClassName}`}>
      {children}
    </Link>
  );
}
