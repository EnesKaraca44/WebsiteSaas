import type { ArtVariant } from "./content";

// Gerçek fotoğraf ve video gelene kadar yer tutan karanlık, sinematik çizimler.
// Hepsi "temsilidir" etiketi taşır. Gerçek görseller gelince <ArtTile> yerine <Image> konur.

function Flame({
  x,
  y,
  h,
  w,
  fill,
}: {
  x: number;
  y: number;
  h: number;
  w: number;
  fill: string;
}) {
  const d = `M ${x} ${y} C ${x - w} ${y - h * 0.4}, ${x - w * 0.3} ${y - h * 0.7}, ${x} ${y - h} C ${x + w * 0.3} ${y - h * 0.7}, ${x + w} ${y - h * 0.4}, ${x} ${y}Z`;
  return <path className="flame" d={d} fill={fill} />;
}

export function FlameScene() {
  const outer = [
    [470, 190, 70], [560, 260, 80], [650, 330, 90], [740, 380, 100],
    [830, 330, 90], [920, 260, 80], [1010, 190, 70],
  ];
  const mid = [
    [520, 150, 50], [620, 220, 60], [720, 280, 70], [820, 220, 60], [920, 150, 50],
  ];
  const core = [
    [640, 130, 38], [740, 170, 44], [840, 130, 38],
  ];
  return (
    <svg
      viewBox="0 0 1440 800"
      preserveAspectRatio="xMidYMax slice"
      className="h-full w-full"
      role="presentation"
    >
      <defs>
        <radialGradient id="ates-glow" cx="50%" cy="100%" r="75%">
          <stop offset="0" stopColor="#7a2f10" stopOpacity="0.9" />
          <stop offset="0.45" stopColor="#2a1409" stopOpacity="0.9" />
          <stop offset="1" stopColor="#120f0d" />
        </radialGradient>
      </defs>
      <rect width="1440" height="800" fill="url(#ates-glow)" />
      {outer.map(([x, h, w]) => (
        <Flame key={`o${x}`} x={x} y={790} h={h * 1.5} w={w} fill="#b8451a" />
      ))}
      {mid.map(([x, h, w]) => (
        <Flame key={`m${x}`} x={x} y={790} h={h * 1.5} w={w} fill="#e8672a" />
      ))}
      {core.map(([x, h, w]) => (
        <Flame key={`c${x}`} x={x} y={790} h={h * 1.4} w={w} fill="#f6b25a" />
      ))}
      {/* Izgara çubukları */}
      {Array.from({ length: 17 }, (_, i) => (
        <rect key={i} x={380 + i * 42} y="640" width="5" height="160" fill="#0b0908" />
      ))}
      <rect x="360" y="636" width="720" height="8" fill="#0b0908" />
      {/* Kıvılcımlar */}
      {[
        [600, 420], [700, 360], [790, 300], [880, 400], [660, 250], [760, 200], [850, 280], [560, 330],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#f6b25a" opacity="0.8" />
      ))}
    </svg>
  );
}

const bg: Record<ArtVariant, [string, string]> = {
  steak: ["#2a1d16", "#120f0d"],
  wine: ["#2a1218", "#120f0d"],
  knife: ["#241f1a", "#120f0d"],
  room: ["#2d2118", "#120f0d"],
  fire: ["#4a1d0a", "#120f0d"],
  dessert: ["#2b2018", "#120f0d"],
};

function Scene({ variant }: { variant: ArtVariant }) {
  switch (variant) {
    case "steak":
      return (
        <>
          <ellipse cx="200" cy="170" rx="130" ry="70" fill="#d9d0c3" />
          <ellipse cx="200" cy="165" rx="105" ry="52" fill="#7a2a1c" />
          {[-60, -30, 0, 30, 60].map((dx) => (
            <path key={dx} d={`M ${200 + dx - 14} 140 L ${200 + dx + 14} 190`} stroke="#2a0f09" strokeWidth="6" />
          ))}
          <circle cx="290" cy="150" r="9" fill="#5a7a3a" />
        </>
      );
    case "wine":
      return (
        <>
          <path d="M165 70 H235 Q235 140 200 150 Q165 140 165 70Z" fill="#5a1426" opacity="0.95" />
          <path d="M165 70 H235 Q237 98 228 116 H172 Q163 98 165 70Z" fill="#8a2038" />
          <rect x="198" y="150" width="4" height="70" fill="#cfc6b8" />
          <ellipse cx="200" cy="224" rx="38" ry="7" fill="#cfc6b8" />
        </>
      );
    case "knife":
      return (
        <>
          <rect x="60" y="130" width="280" height="90" rx="8" fill="#6b4a30" />
          <path d="M90 170 L270 150 L270 164 L90 184Z" fill="#cfd4d8" />
          <rect x="270" y="150" width="60" height="14" rx="4" fill="#2a1d16" />
          <ellipse cx="170" cy="190" rx="40" ry="14" fill="#7a2a1c" />
        </>
      );
    case "room":
      return (
        <>
          {[90, 200, 310].map((x) => (
            <g key={x}>
              <line x1={x} y1="0" x2={x} y2="60" stroke="#6b5a48" strokeWidth="2" />
              <path d={`M ${x - 22} 90 Q ${x} 40 ${x + 22} 90Z`} fill="#d08445" />
              <circle cx={x} cy="96" r="14" fill="#f6b25a" opacity="0.35" />
            </g>
          ))}
          <rect x="40" y="190" width="320" height="10" fill="#3a2a1d" />
          <rect x="60" y="200" width="8" height="70" fill="#3a2a1d" />
          <rect x="332" y="200" width="8" height="70" fill="#3a2a1d" />
        </>
      );
    case "fire":
      return (
        <>
          {[130, 170, 210, 250, 290].map((x, i) => (
            <Flame key={x} x={x} y={260} h={[90, 140, 190, 140, 90][i]} w={34} fill={i % 2 ? "#e8672a" : "#b8451a"} />
          ))}
          <Flame x={210} y={260} h={110} w={26} fill="#f6b25a" />
        </>
      );
    case "dessert":
      return (
        <>
          <ellipse cx="200" cy="200" rx="120" ry="30" fill="#d9d0c3" />
          <path d="M140 200 Q145 120 200 118 Q255 120 260 200Z" fill="#6b3b1f" />
          <path d="M150 150 Q200 130 250 150" stroke="#d08445" strokeWidth="6" fill="none" />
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
  const [from, to] = bg[variant];
  const id = `ates-${variant}`;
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
          <radialGradient id={id} cx="50%" cy="40%" r="80%">
            <stop offset="0" stopColor={from} />
            <stop offset="1" stopColor={to} />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#${id})`} />
        <Scene variant={variant} />
      </svg>
      {badge ? (
        <span className="absolute bottom-2 right-2 bg-coal/80 px-2 py-0.5 text-[11px] text-muted">
          {badge}
        </span>
      ) : null}
    </div>
  );
}
