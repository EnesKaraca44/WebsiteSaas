// Gerçek video ve fotoğraf gelene kadar yer tutan sade çizim: gün ışığı alan yüksek bir pencere.

export function WindowLight() {
  return (
    <svg
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMaxYMid slice"
      className="h-full w-full"
      role="presentation"
    >
      <defs>
        <linearGradient id="ova-wall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f1f1ec" />
        </linearGradient>
        <linearGradient id="ova-ray" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff8e6" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff8e6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1200" height="700" fill="url(#ova-wall)" />
      {/* Pencere */}
      <path d="M820 640 V260 Q820 140 930 140 Q1040 140 1040 260 V640Z" fill="#e9efe9" stroke="#cfd5cc" strokeWidth="2" />
      <line x1="930" y1="140" x2="930" y2="640" stroke="#cfd5cc" strokeWidth="2" />
      <line x1="820" y1="360" x2="1040" y2="360" stroke="#cfd5cc" strokeWidth="2" />
      {/* Işık huzmesi */}
      <path d="M820 300 L260 700 H640 L1040 300Z" fill="url(#ova-ray)" />
      {/* Masa ve tabak */}
      <rect x="300" y="590" width="520" height="8" fill="#d9d9d3" />
      <rect x="330" y="598" width="6" height="90" fill="#d9d9d3" />
      <rect x="780" y="598" width="6" height="90" fill="#d9d9d3" />
      <ellipse cx="560" cy="584" rx="70" ry="10" fill="#f6f6f2" stroke="#d9d9d3" />
      <circle cx="560" cy="580" r="12" fill="#5a6b55" opacity="0.8" />
    </svg>
  );
}
