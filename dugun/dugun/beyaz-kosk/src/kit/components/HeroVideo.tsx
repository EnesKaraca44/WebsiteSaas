"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";

type Props = {
  desktopSrc?: string; // Yatay video, 1080p, 8 MB altı
  mobileSrc?: string; // Dikey video, 720p, 3 MB altı
  poster?: string; // Video yüklenene kadar görünen fotoğraf
  aiNote?: string; // Köşedeki "yapay zekâ ile üretilmiştir" notu
  children?: ReactNode; // Başlık, buton gibi üstte duran HTML
  className?: string;
  heightClassName?: string; // Varsayılan: tam ekran
  fallbackClassName?: string; // Video yokken görünen zemin
  backdrop?: ReactNode; // Videonun arkasında duran sahne (örn. SVG çizim)
};

function useMediaQuery(query: string, serverValue: boolean) {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

// Tam ekran, sessiz, dönen video. Sayfa ilk açılırken sadece poster yüklenir,
// video hydration'dan sonra telefon / bilgisayara göre seçilir. Ekrandan çıkınca durur.
export function HeroVideo({
  desktopSrc,
  mobileSrc,
  poster,
  aiNote,
  children,
  className = "",
  heightClassName = "min-h-[100svh]",
  fallbackClassName = "bg-neutral-900",
  backdrop,
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const isMobile = useMediaQuery("(max-width: 767px)", false);
  // Sunucuda "hareket azaltma açık" varsayılır, böylece ilk HTML'de video yoktur.
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)", true);

  const src = reduceMotion
    ? undefined
    : ((isMobile ? mobileSrc : desktopSrc) ?? desktopSrc ?? mobileSrc);

  useEffect(() => {
    const video = ref.current;
    if (!video || !src) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.1 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return (
    <section
      className={`relative isolate flex items-end overflow-hidden ${heightClassName} ${fallbackClassName} ${className}`}
    >
      {backdrop ? (
        <div aria-hidden="true" className="absolute inset-0 -z-20">
          {backdrop}
        </div>
      ) : null}
      <video
        key={src ?? "poster"}
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      {children}
      {aiNote ? (
        <span className="absolute bottom-3 right-3 rounded bg-black/55 px-2 py-1 text-[11px] text-white">
          {aiNote}
        </span>
      ) : null}
    </section>
  );
}
