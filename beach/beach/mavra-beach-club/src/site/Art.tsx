import type { ArtVariant } from "./content";

// Gerçek plaj videosu gelene kadar yer tutan çizimler: sıra sıra şezlong ve şemsiyeler.

function Umbrella({ x, y, c, s = 1 }: { x: number; y: number; c: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-2" y="0" width="4" height="70" fill="#8a6a45" />
      <path d="M-60 6 Q0 -50 60 6Z" fill={c} />
      <path d="M-20 6 Q-10 -36 0 -34 Q10 -36 20 6Z" fill="#fff" opacity="0.5" />
    </g>
  );
}

function Sunbed({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="64" height="12" rx="6" fill="#fff" />
      <path d="M0 6 L-14 -14 L2 -16 L16 4Z" fill="#fff" />
      <rect x="6" y="12" width="4" height="10" fill="#c9b99a" />
      <rect x="54" y="12" width="4" height="10" fill="#c9b99a" />
    </g>
  );
}

export function BeachScene() {
  const colors = ["#e5533d", "#ffc83d", "#e5533d", "#ffc83d", "#e5533d"];
  return (
    <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="presentation">
      <defs>
        <linearGradient id="mav-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8ddcea" />
          <stop offset="1" stopColor="#d8f3f3" />
        </linearGradient>
        <linearGradient id="mav-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#36c2cf" />
          <stop offset="1" stopColor="#0b7a88" />
        </linearGradient>
      </defs>
      <rect width="1440" height="760" fill="url(#mav-sky)" />
      <circle cx="1180" cy="150" r="70" fill="#ffe27a" />
      <rect y="300" width="1440" height="190" fill="url(#mav-sea)" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M0 ${340 + i * 50} q60 -16 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0`} stroke="#fff" strokeWidth="4" fill="none" opacity={0.45 - i * 0.1} />
      ))}
      <path d="M0 490 Q360 470 720 492 T1440 480 V760 H0Z" fill="#f6e2b0" />
      {/* Ön sıra şemsiye ve şezlonglar */}
      {colors.map((c, i) => (
        <g key={i}>
          <Umbrella x={160 + i * 290} y={520} c={c} />
          <Sunbed x={120 + i * 290} y={620} />
          <Sunbed x={200 + i * 290} y={640} />
        </g>
      ))}
      {colors.slice(0, 4).map((c, i) => (
        <Umbrella key={`b${i}`} x={300 + i * 290} y={470} c={c} s={0.7} />
      ))}
    </svg>
  );
}

const palette: Record<ArtVariant, [string, string]> = {
  sunbed: ["#8ddcea", "#f6e2b0"],
  cocktail: ["#ffe9b0", "#ffc4a6"],
  cabana: ["#d8f3f3", "#f6e2b0"],
  dj: ["#3a2a6b", "#e5533d"],
  food: ["#fff0d0", "#ffd48a"],
  sea: ["#8ddcea", "#0b7a88"],
};

function Scene({ variant }: { variant: ArtVariant }) {
  switch (variant) {
    case "sunbed":
      return (
        <>
          <rect y="170" width="400" height="130" fill="#f6e2b0" />
          <Umbrella x={120} y={100} c="#e5533d" s={0.9} />
          <Sunbed x={90} y={215} />
          <Sunbed x={230} y={230} />
        </>
      );
    case "cocktail":
      return (
        <>
          <path d="M150 90 H250 L200 170Z" fill="#ff8a5c" />
          <rect x="198" y="170" width="4" height="60" fill="#fff" />
          <ellipse cx="200" cy="232" rx="40" ry="7" fill="#fff" />
          <circle cx="252" cy="88" r="16" fill="#ffc83d" />
          <line x1="200" y1="60" x2="230" y2="84" stroke="#2f9e44" strokeWidth="5" />
        </>
      );
    case "cabana":
      return (
        <>
          <rect y="200" width="400" height="100" fill="#f6e2b0" />
          <rect x="90" y="90" width="220" height="12" fill="#fff" />
          <rect x="98" y="102" width="6" height="100" fill="#c9b99a" />
          <rect x="296" y="102" width="6" height="100" fill="#c9b99a" />
          <path d="M90 102 H310 L290 130 H110Z" fill="#e5533d" opacity="0.85" />
          <rect x="140" y="170" width="120" height="34" rx="8" fill="#fff" />
        </>
      );
    case "dj":
      return (
        <>
          <circle cx="200" cy="140" r="60" fill="#ffc83d" opacity="0.9" />
          <rect x="120" y="190" width="160" height="40" rx="6" fill="#1b1340" />
          <circle cx="160" cy="210" r="14" fill="#6a5acd" />
          <circle cx="240" cy="210" r="14" fill="#6a5acd" />
          {[60, 100, 300, 340].map((x) => (
            <circle key={x} cx={x} cy={80 + (x % 3) * 20} r="6" fill="#fff" opacity="0.7" />
          ))}
        </>
      );
    case "food":
      return (
        <>
          <rect y="200" width="400" height="100" fill="#c98a4a" />
          <ellipse cx="200" cy="200" rx="110" ry="26" fill="#fff" />
          <circle cx="170" cy="192" r="18" fill="#e5533d" />
          <circle cx="215" cy="190" r="16" fill="#ffc83d" />
          <circle cx="245" cy="198" r="14" fill="#7cc576" />
        </>
      );
    case "sea":
      return (
        <>
          <rect y="140" width="400" height="160" fill="#36c2cf" />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M0 ${170 + i * 36} q50 -14 100 0 t100 0 t100 0 t100 0`} stroke="#fff" strokeWidth="4" fill="none" opacity="0.5" />
          ))}
          <circle cx="320" cy="76" r="34" fill="#ffe27a" />
        </>
      );
  }
}

export function ArtTile({
  variant,
  label,
  badge,
  className = "",
}: {
  variant: ArtVariant;
  label?: string;
  badge?: string;
  className?: string;
}) {
  const [from, to] = palette[variant];
  const id = `mav-${variant}`;
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" role={label ? "img" : "presentation"} aria-label={label}>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={from} />
            <stop offset="1" stopColor={to} />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#${id})`} />
        <Scene variant={variant} />
      </svg>
      {badge ? <span className="absolute bottom-2 right-2 rounded bg-deep/70 px-2 py-0.5 text-[11px] text-shell">{badge}</span> : null}
    </div>
  );
}
