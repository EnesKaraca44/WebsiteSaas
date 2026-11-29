import type { ArtVariant } from "./content";

// Gerçek drone videosu ve fotoğraflar gelene kadar yer tutan, Ege koyu temalı çizimler.

function Bougain({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="26" fill="#c2417b" opacity="0.92" />
      <circle cx="-22" cy="10" r="18" fill="#d65c97" opacity="0.9" />
      <circle cx="22" cy="12" r="20" fill="#a02f64" opacity="0.9" />
      <circle cx="4" cy="-18" r="14" fill="#e27aa9" opacity="0.9" />
    </g>
  );
}

export function BayScene() {
  return (
    <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="presentation">
      <defs>
        <linearGradient id="kay-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfe0ee" />
          <stop offset="1" stopColor="#eaf5f6" />
        </linearGradient>
        <linearGradient id="kay-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4fb3c6" />
          <stop offset="1" stopColor="#1f7f9b" />
        </linearGradient>
      </defs>
      <rect width="1440" height="760" fill="url(#kay-sky)" />
      <circle cx="1180" cy="170" r="54" fill="#fff4d6" />
      <path d="M0 380 Q200 340 380 372 T760 360 V560 H0Z" fill="#d9cdb4" />
      <rect y="420" width="1440" height="340" fill="url(#kay-sea)" />
      <path d="M0 470 q60 -14 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0" stroke="#fff" strokeWidth="3" fill="none" opacity="0.35" />
      <path d="M0 540 q60 -14 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0" stroke="#fff" strokeWidth="3" fill="none" opacity="0.25" />
      {/* Yamaçtaki otel */}
      <path d="M760 420 Q900 330 1100 370 Q1300 340 1440 400 V460 H760Z" fill="#c9bb9c" />
      <g transform="translate(900 300)">
        <rect width="190" height="96" fill="#fbfaf7" />
        <rect x="-10" y="-8" width="210" height="12" fill="#efe7da" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={16 + i * 56} y="30" width="30" height="40" fill="#8cc3d4" />
        ))}
      </g>
      <g transform="translate(1110 330)">
        <rect width="130" height="72" fill="#f4efe4" />
        <rect x="-8" y="-6" width="146" height="10" fill="#e4d9c4" />
        {[0, 1].map((i) => (
          <rect key={i} x={18 + i * 52} y="22" width="26" height="30" fill="#8cc3d4" />
        ))}
      </g>
      <Bougain x={880} y={420} />
      <Bougain x={1090} y={410} s={0.8} />
      <Bougain x={1260} y={415} s={1.1} />
      {/* Tekne */}
      <path d="M300 520 h120 l-18 22 h-84z" fill="#fbfaf7" />
      <path d="M360 520 V440 L410 520Z" fill="#fff" />
    </svg>
  );
}

const palette: Record<ArtVariant, [string, string]> = {
  bay: ["#bfe0ee", "#4fb3c6"],
  room: ["#f3ece0", "#e4d8c3"],
  pool: ["#d7eef4", "#7cc6d6"],
  breakfast: ["#f6ead5", "#e6cfa6"],
  spa: ["#e8e2d6", "#c9c0ae"],
  town: ["#f3e4cf", "#d9bb90"],
  beach: ["#fbe9c4", "#7cc6d6"],
};

function Scene({ variant }: { variant: ArtVariant }) {
  switch (variant) {
    case "bay":
      return (
        <>
          <rect y="170" width="400" height="130" fill="#2c8aa6" />
          <rect x="230" y="110" width="110" height="70" fill="#fbfaf7" />
          <rect x="220" y="104" width="130" height="8" fill="#efe7da" />
          <Bougain x={250} y={180} s={0.6} />
        </>
      );
    case "room":
      return (
        <>
          <rect y="210" width="400" height="90" fill="#d8c9ad" />
          <rect x="120" y="60" width="160" height="120" fill="#bfe0ee" />
          <rect x="120" y="60" width="160" height="120" fill="none" stroke="#fbfaf7" strokeWidth="6" />
          <rect x="60" y="170" width="280" height="60" rx="8" fill="#fbfaf7" />
          <rect x="60" y="160" width="280" height="20" rx="8" fill="#e7dcc8" />
        </>
      );
    case "pool":
      return (
        <>
          <rect y="160" width="400" height="140" fill="#efe7da" />
          <rect x="50" y="180" width="300" height="90" rx="12" fill="#5fb9cc" />
          <path d="M70 215 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0" stroke="#d7eef4" strokeWidth="3" fill="none" />
          <Bougain x={40} y={150} s={0.7} />
        </>
      );
    case "breakfast":
      return (
        <>
          <rect y="200" width="400" height="100" fill="#8a6a45" />
          <ellipse cx="200" cy="205" rx="150" ry="30" fill="#fbfaf7" />
          {[110, 160, 210, 260, 300].map((x, i) => (
            <circle key={x} cx={x} cy={200 + (i % 2) * 6} r="14" fill={["#e8a23a", "#c2417b", "#8bb35a", "#e8a23a", "#c2417b"][i]} />
          ))}
        </>
      );
    case "spa":
      return (
        <>
          <rect y="190" width="400" height="110" fill="#b9ae98" />
          <path d="M100 190 Q200 40 300 190Z" fill="#e8e2d6" />
          <circle cx="200" cy="150" r="14" fill="#8cc3d4" />
        </>
      );
    case "town":
      return (
        <>
          <rect y="210" width="400" height="90" fill="#cda877" />
          {[40, 130, 220, 300].map((x, i) => (
            <g key={x}>
              <rect x={x} y={110 + (i % 2) * 20} width="70" height={100 - (i % 2) * 20} fill="#fbfaf7" />
              <rect x={x + 22} y={150 + (i % 2) * 20} width="26" height="40" fill="#2c6f8f" />
            </g>
          ))}
        </>
      );
    case "beach":
      return (
        <>
          <rect y="130" width="400" height="90" fill="#5fb9cc" />
          <rect y="220" width="400" height="80" fill="#efd9a6" />
          <circle cx="320" cy="80" r="34" fill="#fff0c4" />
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
  const id = `kay-${variant}`;
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="block h-full w-full"
        role={label ? "img" : "presentation"}
        aria-label={label}
      >
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={from} />
            <stop offset="1" stopColor={to} />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#${id})`} />
        <Scene variant={variant} />
      </svg>
      {badge ? (
        <span className="absolute bottom-2 right-2 rounded bg-ink/70 px-2 py-0.5 text-[11px] text-stone">{badge}</span>
      ) : null}
    </div>
  );
}
