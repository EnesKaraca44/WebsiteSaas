import type { ReactNode } from "react";
import type { FeatureIcon, SignKind } from "./content";

// Sunucu ve tarayıcı bileşenlerinin ortak kullandığı küçük görsel parçalar.

// Logo işareti: perspektifte bir yol, ortasında sarı kesik şerit.
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={className}>
      <rect width="40" height="40" rx="9" fill="#ffc400" />
      <path d="M16 7h8l9 26H7Z" fill="#14161b" />
      <path d="M16 7 7 33M24 7l9 26" stroke="#ffffff" strokeWidth="1.6" />
      <path d="M20 8.5v4M20 16v5M20 24.5v7" stroke="#ffc400" strokeWidth="2.6" />
    </svg>
  );
}

// Plaka görünümünde küçük etiket: "35 ŞRT 01" gibi. Sol şerit mavi, üzerinde TR.
export function Plate({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`inline-flex items-stretch overflow-hidden rounded-md border-2 border-ink bg-white text-ink shadow-[0_10px_24px_-10px_rgba(0,0,0,0.6)] ${className}`}>
      <span className="flex w-6 flex-col items-center justify-end bg-sign pb-1 text-[9px] font-bold leading-none text-white">TR</span>
      <span className="px-3 py-1 font-mono text-xl font-semibold tracking-[0.12em] md:text-2xl">{text}</span>
    </span>
  );
}

// Trafik ışığı: yeşil yanar.
export function TrafficLight({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-flex flex-col gap-1.5 rounded-xl bg-ink p-2 ring-1 ring-white/15 ${className}`}>
      <span className="h-3.5 w-3.5 rounded-full bg-stop/25" />
      <span className="h-3.5 w-3.5 rounded-full bg-lane/25" />
      <span className="glow-go h-3.5 w-3.5 rounded-full bg-go" />
    </span>
  );
}

// Deneme sınavındaki levhalar. Gerçek levhaların sade çizimleri.
export function RoadSign({ kind, className = "" }: { kind: SignKind; className?: string }) {
  const svg = (children: ReactNode) => (
    <svg aria-hidden="true" viewBox="0 0 120 120" className={className}>
      {children}
    </svg>
  );
  switch (kind) {
    case "stop":
      return svg(
        <>
          <path d="M38 6h44l32 32v44l-32 32H38L6 82V38Z" fill="#ffffff" />
          <path d="M40 11h40l29 29v40l-29 29H40L11 80V40Z" fill="#d8262c" />
          <text x="60" y="71" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="30" fill="#ffffff" letterSpacing="1">
            DUR
          </text>
        </>,
      );
    case "noEntry":
      return svg(
        <>
          <circle cx="60" cy="60" r="54" fill="#ffffff" />
          <circle cx="60" cy="60" r="50" fill="#d8262c" />
          <rect x="22" y="51" width="76" height="18" fill="#ffffff" />
        </>,
      );
    case "crossing":
      return svg(
        <>
          <rect x="6" y="6" width="108" height="108" rx="8" fill="#ffffff" />
          <rect x="10" y="10" width="100" height="100" rx="6" fill="#1f5fbf" />
          <path d="M60 18 103 96H17Z" fill="#ffffff" />
          <g fill="#14161b">
            <rect x="34" y="86" width="8" height="5" />
            <rect x="46" y="86" width="8" height="5" />
            <rect x="58" y="86" width="8" height="5" />
            <rect x="70" y="86" width="8" height="5" />
            <circle cx="62" cy="44" r="5" />
          </g>
          <path d="M61 51 57 66l-8 14M58 63l9 3 4 14M59 55l-8 7M61 55l9 4" fill="none" stroke="#14161b" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </>,
      );
    case "priority":
      return svg(
        <>
          <path d="M60 4 116 60 60 116 4 60Z" fill="#14161b" />
          <path d="M60 7 113 60 60 113 7 60Z" fill="#ffffff" />
          <path d="M60 26 94 60 60 94 26 60Z" fill="#ffc400" />
        </>,
      );
    case "dashed":
      return svg(
        <>
          <rect x="6" y="6" width="108" height="108" rx="14" fill="#2a2e37" />
          <path d="M14 6v108M106 6v108" stroke="#ffffff" strokeWidth="4" />
          <path d="M60 10v100" stroke="#ffffff" strokeWidth="6" strokeDasharray="16 12" />
        </>,
      );
    case "speed":
      return svg(
        <>
          <circle cx="60" cy="60" r="54" fill="#d8262c" />
          <circle cx="60" cy="60" r="42" fill="#ffffff" />
          <text x="60" y="76" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="46" fill="#14161b">
            ?
          </text>
        </>,
      );
  }
}

type IconName = FeatureIcon | "check" | "arrow" | "phone" | "clock" | "doc" | "plus" | "calendar";

const iconPaths: Record<IconName, ReactNode> = {
  wheel: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="2.2" />
      <path d="M3.5 10.5c3-1 5.5-1 8.5-1s5.5 0 8.5 1M10.3 13.6 7 20M13.7 13.6 17 20" />
    </>
  ),
  pin: <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
  person: <path d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0" />,
  cone: <path d="M10 3h4l5.5 16h-15ZM7.6 10h8.8M6 15h12M3 21h18" />,
  flag: <path d="M5 21V4M5 4h12l-2.5 4L17 12H5" />,
  car: <path d="M5 16V11l2-5h10l2 5v5M3 16h18v3h-3v-3M6 16v3H3M7.5 13h.01M16.5 13h.01M5 11h14" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  clock: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2" />,
  doc: <path d="M7 3h7l5 5v13H7ZM14 3v5h5M10 13h6M10 17h6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  calendar: <path d="M4 6h16v14H4ZM4 10h16M8 3v5M16 3v5" />,
};

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`fill-none stroke-current ${className}`} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      {iconPaths[name]}
    </svg>
  );
}

// "{n} yer kaldı" gibi metinlerde yer tutucuları doldurur.
export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ""));
