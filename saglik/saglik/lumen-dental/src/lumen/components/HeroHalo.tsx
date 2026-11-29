// Açılış videosu gelene kadar hero'nun yarısı boş kalmasın diye çizim:
// "Lumen" (ışık) adına uygun ışık halkaları ve ortada ince çizgili bir diş.
// Kişi, hasta yüzü ya da "önce / sonra" sonucu YOK: sağlık reklamı kuralları gereği.
// Gerçek video eklenince bu çizim sayfadan kaldırılabilir.

const GOLD = "#b08d3c";
const OAK = "#7a5230";

// Diş silüeti (200 x 240 kutu içinde çizildi)
const TOOTH =
  "M60 30C40 30 25 50 25 80c0 35 15 55 23 90 6 30 10 55 24 55s16-30 20-50c3-15 6-23 8-23s5 8 8 23c4 20 6 50 20 50s18-25 24-55c8-35 23-55 23-90 0-30-15-50-35-50-15 0-25 8-40 8S75 30 60 30Z";

// Dört köşeli küçük parıltı
const SPARK = "M0-14C1.6-3.6 3.6-1.6 14 0 3.6 1.6 1.6 3.6 0 14-1.6 3.6-3.6 1.6-14 0-3.6-1.6-1.6-3.6 0-14Z";

const RAYS = Array.from({ length: 24 }, (_, i) => i * 15);

function onRing(r: number, deg: number) {
  const a = (deg * Math.PI) / 180;
  return { cx: 300 + r * Math.cos(a), cy: 300 + r * Math.sin(a) };
}

export function HeroHalo({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none relative aspect-square select-none ${className}`}>
      {/* Yumuşak ışık: ortası sıcak beyaz, kenara doğru kum rengine karışır */}
      <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle,#fffbf3_0%,rgba(243,230,205,0.9)_36%,rgba(243,230,205,0)_70%)]" />
      <svg viewBox="0 0 600 600" fill="none" className="absolute inset-0 h-full w-full">
        {/* Işınlar: biri uzun biri kısa */}
        <g stroke={GOLD} strokeLinecap="round" strokeOpacity="0.22">
          {RAYS.map((deg, i) => (
            <line
              key={deg}
              x1="300"
              y1={300 - 140}
              x2="300"
              y2={300 - (i % 2 ? 200 : 236)}
              transform={`rotate(${deg} 300 300)`}
            />
          ))}
        </g>

        {/* Halkalar */}
        <circle cx="300" cy="300" r="122" stroke={GOLD} strokeOpacity="0.5" strokeWidth="1.25" />
        <circle cx="300" cy="300" r="190" stroke={GOLD} strokeOpacity="0.3" />
        <circle cx="300" cy="300" r="252" stroke={GOLD} strokeOpacity="0.2" />
        <circle cx="300" cy="300" r="292" stroke={GOLD} strokeOpacity="0.16" strokeDasharray="2 7" />

        {/* Halkalar üstünde dönen küçük noktalar */}
        <circle {...onRing(190, -38)} r="5" fill={GOLD} />
        <circle {...onRing(252, 148)} r="3.5" fill={OAK} fillOpacity="0.7" />
        <circle {...onRing(122, 205)} r="3" fill={GOLD} fillOpacity="0.8" />

        {/* Diş */}
        <g transform="translate(200 172)">
          <path d={TOOTH} fill="#fffdf8" stroke={OAK} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M57 62c-8 11-10 25-7 39" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
        </g>
        <path d={SPARK} transform="translate(392 196)" fill={GOLD} />
        <path d={SPARK} transform="translate(414 236) scale(0.5)" fill={GOLD} fillOpacity="0.7" />
      </svg>
    </div>
  );
}
