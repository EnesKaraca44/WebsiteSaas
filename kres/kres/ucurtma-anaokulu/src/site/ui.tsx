import type { ReactNode } from "react";
import type { SlotIcon, Tone } from "./content";

// Sunucu ve tarayıcı bileşenlerinin ortak kullandığı küçük görsel parçalar.

// Sınıf renkleri. Tailwind sınıfları burada açıkça yazılı olmalı (dinamik üretilemez).
export const tones: Record<Tone, { solid: string; soft: string; border: string; shadow: string; hex: string }> = {
  sun: { solid: "bg-sun text-ink", soft: "bg-[#fff1c9]", border: "border-sun", shadow: "shadow-[6px_6px_0_#ffc93c]", hex: "#ffc93c" },
  coral: { solid: "bg-coral text-ink", soft: "bg-[#ffe4dc]", border: "border-coral", shadow: "shadow-[6px_6px_0_#ff7a59]", hex: "#ff7a59" },
  leaf: { solid: "bg-leaf text-ink", soft: "bg-[#dcf2e4]", border: "border-leaf", shadow: "shadow-[6px_6px_0_#3fa66b]", hex: "#3fa66b" },
  sky: { solid: "bg-sky text-white", soft: "bg-mist", border: "border-sky", shadow: "shadow-[6px_6px_0_#2f5fd0]", hex: "#2f5fd0" },
};

// Uçurtma: dört renkli baklava dilimi ve fiyonklu kuyruk. Logo, süs ve madde işaretlerinde kullanılır.
export function Kite({ className = "", tail = true }: { className?: string; tail?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 56" className={className}>
      <path d="M20 2 6 18h14Z" fill="#2f5fd0" />
      <path d="M20 2l14 16H20Z" fill="#ffc93c" />
      <path d="M34 18 20 38V18Z" fill="#ff7a59" />
      <path d="M6 18l14 20V18Z" fill="#3fa66b" />
      <path d="M20 2v36M6 18h28" stroke="#1f2b45" strokeOpacity=".25" strokeWidth=".8" />
      {tail ? (
        <>
          <path d="M20 38c-4 4 4 6 0 10s3 5 1 7" fill="none" stroke="#1f2b45" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M17 44l3 1.5-3 1.5ZM23 44l-3 1.5 3 1.5Z" fill="#ff7a59" />
          <path d="M17.5 50.5l3 1.4-3 1.4ZM23.5 50.5l-3 1.4 3 1.4Z" fill="#2f5fd0" />
        </>
      ) : null}
    </svg>
  );
}

// Bölüm arası dalga. Rengi üstteki ya da alttaki bölümle aynı verilir.
export function Wave({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 60" preserveAspectRatio="none" className={`block h-8 w-full md:h-12 ${flip ? "rotate-180" : ""} ${className}`}>
      <path d="M0 60V30c120-24 240-24 360 0s240 24 360 0 240-24 360 0 240 24 360 0v30Z" fill="currentColor" />
    </svg>
  );
}

const slotPaths: Record<SlotIcon, ReactNode> = {
  door: <path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M3 21h18M14 12h.01" />,
  cup: <path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9ZM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3" />,
  circle: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM9 10h.01M15 10h.01M8.5 14.5a4.5 4.5 0 0 0 7 0" />,
  brush: <path d="M14 4l6 6-8.5 8.5a3 3 0 0 1-2.1.9H6v-3.4a3 3 0 0 1 .9-2.1L14 4ZM12 6l6 6M3 21c1.5 0 3-1 3-2.5" />,
  tree: <path d="M12 21v-6M12 15c-4 0-6-2.5-6-5.5S8.5 3 12 3s6 3.5 6 6.5-2 5.5-6 5.5ZM9 21h6" />,
  bowl: <path d="M3 11h18a9 9 0 0 1-18 0ZM8 7c0-1.5 1-2 1-3.5M12 7c0-1.5 1-2 1-3.5M16 7c0-1.5 1-2 1-3.5" />,
  moon: <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5ZM16 3l.5 1.5L18 5l-1.5.5L16 7l-.5-1.5L14 5l1.5-.5Z" />,
  apple: <path d="M12 7c-2-1.5-6-1-6 4 0 4 2.5 9 4.5 9 .8 0 1-.5 1.5-.5s.7.5 1.5.5c2 0 4.5-5 4.5-9 0-5-4-5.5-6-4ZM12 7c0-2 1-3.5 3-4" />,
  blocks: <path d="M4 13h7v7H4ZM13 13h7v7h-7ZM8.5 4h7v7h-7Z" />,
  book: <path d="M12 6c-2-1.5-5-2-8-1.5V19c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V4.5C17 4 14 4.5 12 6ZM12 6v14.5" />,
  wave: <path d="M7 11V6.5a1.5 1.5 0 0 1 3 0V11M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10V5.5a1.5 1.5 0 0 1 3 0v6M16 9.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-.5a6 6 0 0 1-5-2.7L4 14.5a1.5 1.5 0 0 1 2.5-1.7L7 13.5" />,
};

export function SlotGlyph({ icon, className = "h-5 w-5" }: { icon: SlotIcon; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`fill-none stroke-current ${className}`} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {slotPaths[icon]}
    </svg>
  );
}

// "{n} yer kaldı" gibi metinlerde yer tutucuları doldurur.
export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ""));
