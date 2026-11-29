import { planShapes, unitTypes, type PlanRect, type RoomKey, type UnitType } from "./content";

type Key = RoomKey | "balcony";

// Mimari çizim görünümlü kat planı (100 x 70 birimlik şema).
// Dış duvarlar kalın, pencereler çift çizgi, balkon taralı, korkuluk kesikli çizilir.
// Hook kullanmaz: hem sunucuda (önizleme, baskı sayfası) hem tarayıcıda (etkileşimli plan) çalışır.
const W = 100;
const H = 70;
const INK = "#24211d";
const PAPER = "#fbf9f5";
const ACTIVE = "#ead8bd";
const BRONZE = "#9a7650";

type Edge = { x1: number; y1: number; x2: number; y2: number; outer: boolean };

function edgesOf(r: PlanRect): Edge[] {
  return [
    { x1: r.x, y1: r.y, x2: r.x + r.w, y2: r.y, outer: r.y === 0 },
    { x1: r.x, y1: r.y + r.h, x2: r.x + r.w, y2: r.y + r.h, outer: r.y + r.h === H },
    { x1: r.x, y1: r.y, x2: r.x, y2: r.y + r.h, outer: r.x === 0 },
    { x1: r.x + r.w, y1: r.y, x2: r.x + r.w, y2: r.y + r.h, outer: r.x + r.w === W },
  ];
}

// Bir kenarın, komşu odayla ortak olan parçası (yoksa null).
function overlap(e: Edge, n: PlanRect): Edge | null {
  if (e.x1 === e.x2) {
    const touches = n.x + n.w === e.x1 || n.x === e.x1;
    const a = Math.max(e.y1, n.y);
    const b = Math.min(e.y2, n.y + n.h);
    return touches && b - a > 1 ? { x1: e.x1, y1: a, x2: e.x1, y2: b, outer: false } : null;
  }
  const touches = n.y + n.h === e.y1 || n.y === e.y1;
  const a = Math.max(e.x1, n.x);
  const b = Math.min(e.x2, n.x + n.w);
  return touches && b - a > 1 ? { x1: a, y1: e.y1, x2: b, y2: e.y1, outer: false } : null;
}

// Duvarın ortasına pencere: kalın duvarı kesen açık renkli şerit + ortasında ince cam çizgisi.
function Window({ e, length, thick }: { e: Edge; length: number; thick: number }) {
  const horizontal = e.y1 === e.y2;
  const mx = (e.x1 + e.x2) / 2;
  const my = (e.y1 + e.y2) / 2;
  const w = horizontal ? length : thick;
  const h = horizontal ? thick : length;
  return (
    <g>
      <rect x={mx - w / 2} y={my - h / 2} width={w} height={h} fill={PAPER} stroke={INK} strokeWidth={0.25} />
      {horizontal ? (
        <line x1={mx - w / 2} y1={my} x2={mx + w / 2} y2={my} stroke={INK} strokeWidth={0.25} />
      ) : (
        <line x1={mx} y1={my - h / 2} x2={mx} y2={my + h / 2} stroke={INK} strokeWidth={0.25} />
      )}
    </g>
  );
}

export function PlanDrawing({
  type,
  labels,
  north,
  active = null,
  onEnter,
  className = "",
  title,
}: {
  type: UnitType;
  labels?: Record<Key, string>; // yoksa oda adları yazılmaz (küçük önizleme)
  north?: string; // pusula harfi; yoksa pusula çizilmez
  active?: Key | null;
  onEnter?: (key: Key | null) => void;
  className?: string;
  title?: string;
}) {
  const shapes = planShapes[type];
  const data = unitTypes[type];
  const hatch = `nara-hatch-${data.slug}`;
  const areaOf = (key: Key) => (key === "balcony" ? data.balcony : data.rooms[key]);
  const viewBox = north ? "-3 -4 121 78" : "-1.5 -1.5 103 73";

  return (
    <svg
      viewBox={viewBox}
      className={className}
      role="img"
      aria-label={title ?? `${type}`}
      style={{ fontFamily: "var(--font-albert), system-ui, sans-serif" }}
    >
      <defs>
        <pattern id={hatch} width="2.2" height="2.2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="2.2" stroke={BRONZE} strokeWidth="0.35" opacity="0.55" />
        </pattern>
      </defs>

      {/* Odalar: zemin + iç duvarlar */}
      {shapes.map((r) => {
        const isBalcony = r.key === "balcony";
        const on = active === r.key;
        return (
          <g
            key={r.key}
            onMouseEnter={onEnter ? () => onEnter(r.key) : undefined}
            onMouseLeave={onEnter ? () => onEnter(null) : undefined}
            style={onEnter ? { cursor: "pointer" } : undefined}
          >
            <rect
              x={r.x}
              y={r.y}
              width={r.w}
              height={r.h}
              fill={on ? ACTIVE : isBalcony ? "#f1e9dc" : PAPER}
              stroke={INK}
              strokeWidth={0.45}
              style={{ transition: "fill .25s ease" }}
            />
            {isBalcony ? <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={`url(#${hatch})`} pointerEvents="none" /> : null}
          </g>
        );
      })}

      {/* Dış duvarlar ve pencereler; balkon kenarında korkuluk */}
      {shapes.flatMap((r) => {
        const isBalcony = r.key === "balcony";
        return edgesOf(r).map((e, i) => {
          const len = Math.hypot(e.x2 - e.x1, e.y2 - e.y1);
          if (isBalcony && e.outer) {
            return (
              <line key={`${r.key}-${i}`} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke={INK} strokeWidth={0.55} strokeDasharray="1.4 0.9" />
            );
          }
          if (isBalcony) {
            // Balkon ile daire arasındaki duvar. Cam kapı yalnızca salon ve yatak odalarından açılır.
            const doors = shapes
              .filter((n) => n.key === "living" || n.key.startsWith("bed"))
              .map((n) => overlap(e, n))
              .filter((o): o is Edge => o !== null);
            return (
              <g key={`${r.key}-${i}`}>
                <line x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke={INK} strokeWidth={1.4} strokeLinecap="square" />
                {doors.map((d, j) => (
                  <Window key={j} e={d} length={Math.min(Math.hypot(d.x2 - d.x1, d.y2 - d.y1) * 0.6, 14)} thick={1.4} />
                ))}
              </g>
            );
          }
          if (!e.outer) return null;
          const winLen = r.key === "bath" ? Math.min(len * 0.3, 5) : Math.min(len * 0.42, 14);
          return (
            <g key={`${r.key}-${i}`}>
              <line x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke={INK} strokeWidth={1.8} strokeLinecap="square" />
              <Window e={e} length={winLen} thick={1.8} />
            </g>
          );
        });
      })}

      {/* Oda adları ve alanları */}
      {labels
        ? shapes.map((r) => {
            const small = r.w < 24;
            const cx = r.x + r.w / 2;
            const cy = r.y + r.h / 2;
            return (
              <g key={`t-${r.key}`} pointerEvents="none">
                <text x={cx} y={cy - 0.6} textAnchor="middle" fontSize={small ? 2.5 : 3.1} fill={INK}>
                  {labels[r.key]}
                </text>
                <text x={cx} y={cy + 3.4} textAnchor="middle" fontSize={small ? 2.2 : 2.5} fill={BRONZE} letterSpacing="0.05">
                  {areaOf(r.key)} m²
                </text>
              </g>
            );
          })
        : null}

      {/* Pusula */}
      {north ? (
        <g transform="translate(111.5 5)" pointerEvents="none">
          <circle r="4.6" fill="none" stroke={INK} strokeWidth="0.3" />
          <path d="M0 -3.6 L1.7 2.4 L0 1.3 L-1.7 2.4 Z" fill={INK} />
          <text y="10.6" textAnchor="middle" fontSize="3" fill={INK} letterSpacing="0.3">
            {north}
          </text>
        </g>
      ) : null}
    </svg>
  );
}
