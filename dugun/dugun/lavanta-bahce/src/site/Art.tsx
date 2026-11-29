import type { ArtVariant } from "./content";

// Gerçek video ve fotoğraflar gelene kadar yer tutan çizimler: lavanta sıraları, ışık dizileri.

function Olive({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-6 60 Q-10 20 0 0 Q10 20 6 60Z" fill="#6b5a45" />
      <ellipse cx="0" cy="-10" rx="46" ry="30" fill="#7d8a55" />
      <ellipse cx="-26" cy="4" rx="30" ry="20" fill="#66723f" />
      <ellipse cx="28" cy="2" rx="32" ry="22" fill="#8a9663" />
    </g>
  );
}

function Lights({ y, count = 16, width = 1440 }: { y: number; count?: number; width?: number }) {
  const pts = Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    return { x: t * width, y: y + Math.sin(t * Math.PI) * 46 };
  });
  return (
    <g>
      <path d={`M0 ${y} Q${width / 2} ${y + 92} ${width} ${y}`} stroke="#6b5a45" strokeWidth="2" fill="none" />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y + 8} r="14" fill="#ffe9a6" opacity="0.28" />
          <circle cx={p.x} cy={p.y + 8} r="5" fill="#ffe9a6" />
        </g>
      ))}
    </g>
  );
}

export function LavenderField() {
  const rows = Array.from({ length: 11 }, (_, i) => i);
  return (
    <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="presentation">
      <defs>
        <linearGradient id="lav-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9a7d8" />
          <stop offset="0.55" stopColor="#f3c9c4" />
          <stop offset="1" stopColor="#fbe6c8" />
        </linearGradient>
      </defs>
      <rect width="1440" height="760" fill="url(#lav-sky)" />
      <circle cx="720" cy="360" r="70" fill="#fff1c9" opacity="0.9" />
      <path d="M0 400 Q360 360 720 392 T1440 380 V760 H0Z" fill="#9a8a5e" />
      {/* Lavanta sıraları: ufuk noktasına doğru daralan şeritler */}
      {rows.map((i) => {
        const x = -400 + i * 220;
        return (
          <g key={i}>
            <path d={`M720 392 L${x - 50} 760 L${x + 50} 760Z`} fill={i % 2 ? "#8570b5" : "#6f5aa3"} opacity="0.95" />
            <path d={`M720 392 L${x - 8} 760 L${x + 8} 760Z`} fill="#b7a5dc" opacity="0.7" />
          </g>
        );
      })}
      <Olive x={170} y={420} s={1.5} />
      <Olive x={1290} y={430} s={1.6} />
      <Lights y={180} />
    </svg>
  );
}

const palette: Record<ArtVariant, [string, string]> = {
  field: ["#cbb9e8", "#8570b5"],
  table: ["#3d3454", "#7b6aa6"],
  hall: ["#f3e4e6", "#e8d6c0"],
  flowers: ["#f3e4e6", "#e8e1f2"],
  lights: ["#2d2640", "#5a4a85"],
  arch: ["#efe3d0", "#d9c8a6"],
};

function Scene({ variant }: { variant: ArtVariant }) {
  switch (variant) {
    case "field":
      return (
        <>
          <circle cx="200" cy="90" r="30" fill="#fff1c9" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M200 140 L${20 + i * 90} 300 L${50 + i * 90} 300Z`} fill={i % 2 ? "#6f5aa3" : "#8570b5"} />
          ))}
        </>
      );
    case "table":
      return (
        <>
          <rect x="30" y="150" width="340" height="16" rx="4" fill="#f5efe2" />
          {[70, 130, 190, 250, 310].map((x) => (
            <g key={x}>
              <rect x={x} y="120" width="6" height="30" fill="#fff" />
              <ellipse cx={x + 3} cy="116" rx="4" ry="7" fill="#ffd36e" />
            </g>
          ))}
          <rect x="60" y="166" width="6" height="80" fill="#5a4a85" />
          <rect x="334" y="166" width="6" height="80" fill="#5a4a85" />
          <Lights y={30} count={9} width={400} />
        </>
      );
    case "hall":
      return (
        <>
          <rect x="40" y="60" width="320" height="10" fill="#8a6a45" />
          <rect x="50" y="70" width="8" height="150" fill="#8a6a45" />
          <rect x="342" y="70" width="8" height="150" fill="#8a6a45" />
          <rect y="220" width="400" height="80" fill="#d9c8a6" />
          <Olive x={100} y={130} s={0.6} />
          <Olive x={300} y={130} s={0.6} />
        </>
      );
    case "flowers":
      return (
        <>
          {[
            [150, 120, "#c97b9a"], [200, 100, "#7b6aa6"], [250, 120, "#e8a5b8"], [175, 150, "#f4d1da"], [225, 150, "#c97b9a"],
          ].map(([x, y, c]) => (
            <circle key={`${x}-${y}`} cx={Number(x)} cy={Number(y)} r="26" fill={String(c)} />
          ))}
          <path d="M200 170 V260" stroke="#66723f" strokeWidth="6" />
          <path d="M200 220 q-30 -10 -34 -40" stroke="#66723f" strokeWidth="5" fill="none" />
        </>
      );
    case "lights":
      return (
        <>
          <Lights y={70} count={10} width={400} />
          <Lights y={140} count={10} width={400} />
        </>
      );
    case "arch":
      return (
        <>
          <path d="M100 280 V150 Q100 60 200 60 Q300 60 300 150 V280" stroke="#a98f63" strokeWidth="26" fill="none" />
          <rect y="270" width="400" height="30" fill="#c2ae82" />
          {[130, 200, 270].map((x) => (
            <circle key={x} cx={x} cy="80" r="12" fill="#c97b9a" />
          ))}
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
  const id = `lav-${variant}`;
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
      {badge ? <span className="absolute bottom-2 right-2 rounded bg-plum/75 px-2 py-0.5 text-[11px] text-cream">{badge}</span> : null}
    </div>
  );
}
