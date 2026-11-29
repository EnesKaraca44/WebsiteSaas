import type { ArtVariant } from "./content";

// Gerçek video ve fotoğraflar gelene kadar yer tutan, gravür tadında konak çizimleri.

function Lantern({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <line x1="0" y1="-40" x2="0" y2="0" stroke="#2e2118" strokeWidth="2" />
      <rect x="-10" y="0" width="20" height="30" rx="4" fill="#a8823a" />
      <rect x="-6" y="5" width="12" height="20" fill="#ffd98a" />
      <circle cx="0" cy="15" r="26" fill="#ffd98a" opacity="0.22" />
    </g>
  );
}

export function CourtyardDusk() {
  return (
    <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="presentation">
      <defs>
        <linearGradient id="tas-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b2a3f" />
          <stop offset="0.5" stopColor="#8a4a4a" />
          <stop offset="1" stopColor="#d9a86a" />
        </linearGradient>
      </defs>
      <rect width="1440" height="760" fill="url(#tas-sky)" />
      {/* Taş duvarlar */}
      <rect y="180" width="1440" height="580" fill="#8a7358" />
      {Array.from({ length: 9 }, (_, r) =>
        Array.from({ length: 24 }, (_, c) => (
          <rect key={`${r}-${c}`} x={c * 62 + (r % 2) * 31 - 20} y={200 + r * 48} width="58" height="44" rx="3" fill={(r + c) % 3 ? "#9a8266" : "#8a7358"} stroke="#6b5640" strokeWidth="2" />
        )),
      )}
      {/* Kemerli pencereler */}
      {[260, 640, 1020].map((x) => (
        <g key={x}>
          <path d={`M${x} 480 V360 Q${x} 300 ${x + 60} 300 Q${x + 120} 300 ${x + 120} 360 V480Z`} fill="#2a1d18" />
          <path d={`M${x + 12} 480 V362 Q${x + 12} 314 ${x + 60} 314 Q${x + 108} 314 ${x + 108} 362 V480Z`} fill="#ffcf7a" opacity="0.85" />
        </g>
      ))}
      {/* Avlu zemini */}
      <rect y="560" width="1440" height="200" fill="#5b4a37" />
      {/* Çeşme */}
      <g transform="translate(720 560)">
        <ellipse cx="0" cy="80" rx="150" ry="30" fill="#6b5640" />
        <ellipse cx="0" cy="72" rx="130" ry="22" fill="#7fa3a8" />
        <rect x="-14" y="-20" width="28" height="90" fill="#cdbfa4" />
        <ellipse cx="0" cy="-20" rx="40" ry="10" fill="#cdbfa4" />
        <path d="M0 -20 Q-40 -50 -60 20 M0 -20 Q40 -50 60 20" stroke="#cfe6ea" strokeWidth="4" fill="none" opacity="0.85" />
      </g>
      <Lantern x={180} y={260} />
      <Lantern x={520} y={250} />
      <Lantern x={920} y={250} />
      <Lantern x={1260} y={260} />
    </svg>
  );
}

const palette: Record<ArtVariant, [string, string]> = {
  courtyard: ["#8a4a4a", "#d9a86a"],
  room: ["#e8dcc2", "#cdbfa4"],
  dining: ["#3b2a3f", "#a8823a"],
  door: ["#d9c7a0", "#a8823a"],
};

function Scene({ variant }: { variant: ArtVariant }) {
  switch (variant) {
    case "courtyard":
      return (
        <>
          <rect y="170" width="400" height="130" fill="#5b4a37" />
          <ellipse cx="200" cy="230" rx="90" ry="18" fill="#7fa3a8" />
          <rect x="190" y="150" width="20" height="80" fill="#cdbfa4" />
          <Lantern x={80} y={60} />
          <Lantern x={320} y={60} />
        </>
      );
    case "room":
      return (
        <>
          <rect y="210" width="400" height="90" fill="#7a5a3a" />
          <path d="M110 210 V120 Q110 70 160 70 Q210 70 210 120 V210Z" fill="#ffe3a8" opacity="0.8" />
          <rect x="80" y="180" width="240" height="50" rx="8" fill="#7a2430" />
          <rect x="80" y="170" width="240" height="16" rx="8" fill="#a8823a" />
        </>
      );
    case "dining":
      return (
        <>
          <rect y="210" width="400" height="90" fill="#5b4a37" />
          <rect x="70" y="170" width="260" height="10" fill="#f8f1e2" />
          <Lantern x={130} y={40} />
          <Lantern x={270} y={40} />
        </>
      );
    case "door":
      return (
        <>
          <path d="M120 300 V120 Q120 50 200 50 Q280 50 280 120 V300Z" fill="#5b3a22" />
          <path d="M136 300 V124 Q136 66 200 66 Q264 66 264 124 V300Z" fill="#7a5230" />
          <circle cx="240" cy="190" r="6" fill="#a8823a" />
          <line x1="200" y1="66" x2="200" y2="300" stroke="#5b3a22" strokeWidth="3" />
        </>
      );
  }
}

export function ArtTile({ variant, label, badge, className = "" }: { variant: ArtVariant; label?: string; badge?: string; className?: string }) {
  const [from, to] = palette[variant];
  const id = `tas-${variant}`;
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
      {badge ? <span className="absolute bottom-2 right-2 bg-ink/75 px-2 py-0.5 text-[11px] text-vellum">{badge}</span> : null}
    </div>
  );
}
