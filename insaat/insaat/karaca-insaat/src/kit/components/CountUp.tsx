"use client";

import { useEffect, useRef, useState } from "react";

// "5.200 m²", "24", "46" gibi değerlerdeki sayıyı ekrana girince 0'dan sayar.
// Sayı ile başlamayan ya da "/" içeren değerler (örn. "7/24", "Haziran 2028") olduğu gibi kalır.
export function CountUp({ value, duration = 1600, locale = "tr-TR" }: { value: string; duration?: number; locale?: string }) {
  const match = /^(\d[\d.,]*)(.*)$/.exec(value);
  const parsed = match ? Number(match[1].replace(/[.,](?=\d{3}\b)/g, "").replace(",", ".")) : NaN;
  // Ondalıklı değerler ("1,2 mn m²") sayılmaz: tam sayıya yuvarlanınca yanlış görünür.
  const animatable = match !== null && !value.includes("/") && Number.isInteger(parsed);
  const target = animatable ? parsed : 0;
  const suffix = match && animatable ? match[2] : "";
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!animatable || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setShown(Math.round(target * eased));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [animatable, target, duration]);

  return <span ref={ref}>{animatable && shown !== null ? `${shown.toLocaleString(locale)}${suffix}` : value}</span>;
}
