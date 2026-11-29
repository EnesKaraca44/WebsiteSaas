"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Slide = { src: string; position?: string };

// Açılış slaytı: fotoğraflar yavaşça yakınlaşarak birbirine geçer (Ken Burns).
// Gerçek video gelene kadar "hareketli açılış" etkisini verir. Hareket azaltma açıksa sadece ilk kare durur.
export function KenBurns({ slides, interval = 6500, counter = true }: { slides: Slide[]; interval?: number; counter?: boolean }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), interval);
    return () => window.clearInterval(t);
  }, [slides.length, interval]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {slides.map((s, i) => (
        <div
          key={s.src}
          className="absolute inset-0 transition-opacity duration-[1800ms] ease-out"
          style={{ opacity: i === index ? 1 : 0 }}
        >
          <Image
            src={s.src}
            alt=""
            fill
            sizes="100vw"
            priority={i === 0}
            quality={75}
            className={`object-cover ${i === index ? "kb-zoom" : ""}`}
            style={{ objectPosition: s.position ?? "center", animationDuration: `${interval + 2000}ms` }}
          />
        </div>
      ))}
      {counter && slides.length > 1 ? (
        <div className="absolute right-5 top-1/2 hidden -translate-y-1/2 flex-col gap-2 md:flex lg:right-8">
          {slides.map((s, i) => (
            <span key={s.src} className="relative block h-12 w-[2px] overflow-hidden bg-white/25">
              {i === index ? (
                <span className="kb-progress absolute inset-x-0 top-0 block bg-white" style={{ animationDuration: `${interval}ms` }} />
              ) : null}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
