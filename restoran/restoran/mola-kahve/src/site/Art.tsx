// Gerçek makro video gelene kadar yer tutan çizim: tezgâhta bir fincan, buhar, kahve çekirdekleri.

export function CupScene() {
  return (
    <svg
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMaxYMid slice"
      className="h-full w-full"
      role="presentation"
    >
      <rect width="1200" height="700" fill="#e3cfa9" />
      {/* Ahşap tezgâh */}
      <rect y="470" width="1200" height="230" fill="#9b6b3f" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} y={470 + i * 38} width="1200" height="3" fill="#7d5430" opacity="0.5" />
      ))}
      {/* Fincan ve tabak */}
      <ellipse cx="860" cy="500" rx="190" ry="36" fill="#f6ecd9" />
      <ellipse cx="860" cy="492" rx="150" ry="26" fill="#efe2c8" />
      <path d="M740 380 H980 V450 Q980 520 860 520 Q740 520 740 450Z" fill="#fbf5e8" />
      <ellipse cx="860" cy="380" rx="120" ry="22" fill="#6b4426" />
      <ellipse cx="860" cy="378" rx="96" ry="15" fill="#8b5a33" />
      <path d="M980 400 Q1050 400 1040 450 Q1030 490 975 480" stroke="#fbf5e8" strokeWidth="20" fill="none" strokeLinecap="round" />
      {/* Buhar */}
      {[800, 860, 920].map((x, i) => (
        <path
          key={x}
          d={`M ${x} 340 q -20 -40 0 -70 q 20 -30 0 -70`}
          stroke="#fbf5e8"
          strokeWidth="9"
          strokeLinecap="round"
          fill="none"
          opacity={0.55 - i * 0.1}
        />
      ))}
      {/* Kahve çekirdekleri */}
      {[
        [560, 560, 20], [610, 600, -30], [520, 620, 40], [650, 540, 10], [700, 585, -15],
      ].map(([x, y, r]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
          <ellipse rx="22" ry="14" fill="#4a2c18" />
          <path d="M-18 0 Q0 -6 18 0" stroke="#2a180c" strokeWidth="3" fill="none" />
        </g>
      ))}
    </svg>
  );
}
