import type { ArtVariant } from "./content";

// Gerçek gün batımı videosu gelene kadar yer tutan çizimler: kor kâseler, kandiller, turuncu gökyüzü.

function FireBowl({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-34 0 H34 L24 26 H-24Z" fill="#2a1722" />
      <path d="M-22 0 Q-30 -40 -6 -70 Q-4 -44 10 -50 Q30 -26 22 0Z" fill="#ff6a3d" />
      <path d="M-10 0 Q-14 -24 0 -42 Q8 -22 12 0Z" fill="#ffd27a" />
      <circle cx="0" cy="-10" r="46" fill="#ff8a3d" opacity="0.18" />
    </g>
  );
}

export function SunsetScene() {
  return (
    <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="presentation">
      <defs>
        <linearGradient id="sel-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a0f45" />
          <stop offset="0.45" stopColor="#8a2f6b" />
          <stop offset="0.75" stopColor="#ff6a3d" />
          <stop offset="1" stopColor="#ffb25a" />
        </linearGradient>
        <linearGradient id="sel-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c0507a" />
          <stop offset="1" stopColor="#26103a" />
        </linearGradient>
      </defs>
      <rect width="1440" height="760" fill="url(#sel-sky)" />
      <circle cx="720" cy="400" r="110" fill="#ffd27a" opacity="0.95" />
      <rect y="420" width="1440" height="340" fill="url(#sel-sea)" />
      {/* Güneşin deniz yansıması */}
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={720 - (140 - i * 14)} y={440 + i * 30} width={(140 - i * 14) * 2} height="6" rx="3" fill="#ffd27a" opacity={0.6 - i * 0.06} />
      ))}
      <rect y="640" width="1440" height="120" fill="#14081f" />
      {/* Kor kâseler */}
      <FireBowl x={240} y={640} s={1.3} />
      <FireBowl x={540} y={660} />
      <FireBowl x={900} y={660} />
      <FireBowl x={1200} y={640} s={1.3} />
      {/* Kandiller */}
      {[120, 420, 1020, 1320].map((x) => (
        <g key={x}>
          <line x1={x} y1="0" x2={x} y2="150" stroke="#14081f" strokeWidth="2" />
          <rect x={x - 12} y="150" width="24" height="36" rx="6" fill="#ffb25a" />
          <circle cx={x} cy="168" r="30" fill="#ffd27a" opacity="0.25" />
        </g>
      ))}
    </svg>
  );
}

const palette: Record<ArtVariant, [string, string]> = {
  fire: ["#3a1450", "#ff6a3d"],
  cocktail: ["#26103a", "#ff8a5c"],
  dj: ["#14081f", "#6b3a78"],
  table: ["#26103a", "#ffb25a"],
  sea: ["#8a2f6b", "#ffb25a"],
};

function Scene({ variant }: { variant: ArtVariant }) {
  switch (variant) {
    case "fire":
      return <FireBowl x={200} y={230} s={1.6} />;
    case "cocktail":
      return (
        <>
          <path d="M140 90 H260 L200 170Z" fill="#ff6a3d" />
          <rect x="198" y="170" width="4" height="64" fill="#f6ece1" />
          <ellipse cx="200" cy="236" rx="42" ry="7" fill="#f6ece1" />
          <circle cx="262" cy="84" r="14" fill="#ffd27a" />
        </>
      );
    case "dj":
      return (
        <>
          <circle cx="200" cy="130" r="56" fill="#ffb25a" opacity="0.9" />
          <rect x="110" y="190" width="180" height="46" rx="6" fill="#0a0410" />
          <circle cx="156" cy="213" r="16" fill="#6b3a78" />
          <circle cx="244" cy="213" r="16" fill="#6b3a78" />
        </>
      );
    case "table":
      return (
        <>
          <rect x="80" y="170" width="240" height="10" fill="#f6ece1" />
          <rect x="94" y="180" width="6" height="60" fill="#c9b6c9" />
          <rect x="300" y="180" width="6" height="60" fill="#c9b6c9" />
          <FireBowl x={200} y={160} s={0.6} />
        </>
      );
    case "sea":
      return (
        <>
          <circle cx="200" cy="140" r="50" fill="#ffd27a" />
          <rect y="170" width="400" height="130" fill="#6b2a5a" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={200 - (46 - i * 9)} y={182 + i * 22} width={(46 - i * 9) * 2} height="5" rx="2" fill="#ffd27a" opacity="0.6" />
          ))}
        </>
      );
  }
}

export function ArtTile({ variant, label, badge, className = "" }: { variant: ArtVariant; label?: string; badge?: string; className?: string }) {
  const [from, to] = palette[variant];
  const id = `sel-${variant}`;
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
      {badge ? <span className="absolute bottom-2 right-2 bg-dusk/80 px-2 py-0.5 text-[11px] text-haze">{badge}</span> : null}
    </div>
  );
}
