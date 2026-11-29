"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Masaüstünde: bölüm ekrana sabitlenir, aşağı kaydırdıkça içerik yana kayar.
// Telefonda ve hareket azaltma açıkken: parmakla yana kaydırılan normal şerit.
export function HorizontalScroll({ children, className = "" }: { children: ReactNode; className?: string }) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const o = outer.current;
    const t = track.current;
    if (!o || !t) return;
    const desktop = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");

    const update = () => {
      if (!desktop.matches) return;
      const distance = Math.max(0, t.scrollWidth - window.innerWidth);
      const top = o.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, -top / Math.max(1, distance)));
      t.style.transform = `translate3d(${-p * distance}px,0,0)`;
    };
    const layout = () => {
      if (!desktop.matches) {
        o.style.height = "";
        t.style.transform = "";
        return;
      }
      const distance = Math.max(0, t.scrollWidth - window.innerWidth);
      o.style.height = `${window.innerHeight + distance}px`;
      update();
    };
    const onScroll = () => update();

    layout();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    desktop.addEventListener("change", layout);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", layout);
      desktop.removeEventListener("change", layout);
    };
  }, []);

  return (
    <div ref={outer} className={`relative ${className}`}>
      <div className="overflow-x-auto lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:overflow-hidden">
        <div ref={track} className="flex w-max gap-6 px-5 will-change-transform lg:gap-10 lg:px-10">
          {children}
        </div>
      </div>
    </div>
  );
}
