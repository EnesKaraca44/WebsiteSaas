"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Premium animasyonlar (GSAP). Hepsi "hareketi azalt" ayarına saygı gösterir:
// kullanıcı hareket istemiyorsa animasyon hiç çalışmaz, içerik olduğu gibi görünür.

const NO_MOTION = "(prefers-reduced-motion: no-preference)";

// İçindeki çocukları kaydırınca sırayla yukarı kaydırarak gösterir.
export function Reveal({
  children,
  className = "",
  stagger = 0.08,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(NO_MOTION, () => {
      gsap.from(el.children, {
        y: 36,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });
    return () => mm.revert();
  }, [stagger]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

// Başlığı kelime kelime aşağıdan yukarı açar. Metin sunucuda da düz yazı olarak gelir.
export function HeadlineReveal({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(NO_MOTION, () => {
      gsap.from(el.querySelectorAll("[data-word]"), {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        ease: "power4.out",
        stagger: 0.07,
        delay: 0.1,
      });
    });
    return () => mm.revert();
  }, [text]);

  return (
    <h1 ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-2 align-top" aria-hidden="true">
          <span data-word className="inline-block">
            {word}&nbsp;
          </span>
        </span>
      ))}
    </h1>
  );
}

// Arka planda yavaşça süzülen parıltılar.
export function FloatingOrbs() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(NO_MOTION, () => {
      gsap.to(el.querySelectorAll("[data-orb]"), {
        y: "random(-40, 40)",
        x: "random(-30, 30)",
        duration: "random(5, 8)",
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.6,
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div data-orb className="absolute -right-24 top-10 h-96 w-96 rounded-full bg-flame/30 blur-3xl" />
      <div data-orb className="absolute left-1/4 top-1/2 h-72 w-72 rounded-full bg-[#2b4a8f]/40 blur-3xl" />
      <div data-orb className="absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-amber/20 blur-3xl" />
    </div>
  );
}

// Sonsuz kayan sektör şeridi.
export function Marquee({ items }: { items: string[] }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(NO_MOTION, () => {
      gsap.to(el, { xPercent: -50, ease: "none", duration: 28, repeat: -1 });
    });
    return () => mm.revert();
  }, []);

  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-line bg-deep py-5" aria-hidden="true">
      <div ref={track} className="flex w-max gap-12 whitespace-nowrap">
        {[...row, ...row].map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-12 font-display text-3xl font-bold uppercase text-snow/80">
            {item}
            <span className="text-flame">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
