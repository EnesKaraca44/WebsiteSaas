import Link from "next/link";
import type { ReactNode } from "react";

// Ortak parçalar: ikonlar, etiketler, tarayıcı penceresi, butonlar, sayfa üstü.
// Dış ikon fontu yerine satır içi SVG: daha hızlı, çerezsiz.

const paths: Record<string, ReactNode> = {
  terminal: (
    <>
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </>
  ),
  code: (
    <>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </>
  ),
  check: <polyline points="20 6 9 17 4 12" />,
  arrow: (
    <>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </>
  ),
  bolt: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  layers: (
    <>
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </>
  ),
  chat: <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z" />,
  pin: (
    <>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </>
  ),
  lock: (
    <>
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </>
  ),
  building: (
    <>
      <rect x="4" y="2" width="16" height="20" rx="1" />
      <path d="M9 22v-4h6v4" />
      <path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01" />
    </>
  ),
  utensils: (
    <>
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
      <path d="M7 2v20" />
      <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7" />
    </>
  ),
  bed: (
    <>
      <path d="M2 4v16" />
      <path d="M2 8h18a2 2 0 0 1 2 2v10" />
      <path d="M2 17h20" />
      <path d="M6 8v9" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </>
  ),
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z" />,
  tooth: <path d="M7 3C4.5 3 3 5 3 7.5c0 2 1 3.5 1.5 5.5.6 2.5.8 8 2.8 8 1.7 0 1.7-5 4.7-5s3 5 4.7 5c2 0 2.2-5.5 2.8-8 .5-2 1.5-3.5 1.5-5.5C21 5 19.5 3 17 3c-2 0-3 1-5 1S9 3 7 3z" />,
  sparkle: <path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z" />,
  kite: <path d="M12 2 5 9.5l7 8.5 7-8.5L12 2ZM5 9.5h14M12 2v16M12 18c-1.2 1.2 1.2 2 0 3.5" />,
  wheel: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="2.2" />
      <path d="M3.5 10.5c3-1 5.5-1 8.5-1s5.5 0 8.5 1M10.3 13.6 7 20M13.7 13.6 17 20" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
    </>
  ),
  send: (
    <>
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </>
  ),
  activity: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />,
  database: (
    <>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </>
  ),
  eye: (
    <>
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  plus: (
    <>
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </>
  ),
  smartphone: (
    <>
      <rect x="6" y="2" width="12" height="20" rx="2.5" />
      <line x1="11" y1="18" x2="13" y2="18" />
    </>
  ),
  dashboard: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="9" y1="21" x2="9" y2="9" />
      <path d="M13 17l2-3 2 2 2-4" />
    </>
  ),
  cpu: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="1.5" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="0.5" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </>
  ),
  workflow: (
    <>
      <rect x="3" y="3" width="6" height="6" rx="1" />
      <rect x="15" y="15" width="6" height="6" rx="1" />
      <path d="M9 6h5a3 3 0 0 1 3 3v6" />
      <polyline points="14.5 12.5 17 15 19.5 12.5" />
    </>
  ),
  cloud: <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </>
  ),
  pen: (
    <>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
    </>
  ),
  rocket: (
    <>
      <path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z" />
      <path d="M12 15l-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z" />
      <path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5" />
    </>
  ),
};

export type IconName = keyof typeof paths;

export function Icon({ name, className = "h-4 w-4" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {paths[name]}
    </svg>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1440px] px-5 lg:px-16 ${className}`}>{children}</div>;
}

// Mono etiket: [ SEKTÖR_MOTORLARI ] gibi
export function Tag({ children, className = "", tone = "sky" }: { children: ReactNode; className?: string; tone?: "sky" | "mint" | "dim" }) {
  const color = tone === "sky" ? "text-sky" : tone === "mint" ? "text-mint" : "text-dim";
  return <p className={`label ${color} ${className}`}>{children}</p>;
}

// Kare ikon + mono etiket: bölüm başlıklarının üstünde
export function SectionTag({ icon = "layers", children }: { icon?: IconName; children: ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-2">
      <span className="flex h-6 w-6 items-center justify-center rounded bg-sky/10 text-sky">
        <Icon name={icon} className="h-3.5 w-3.5" />
      </span>
      <Tag>{children}</Tag>
    </div>
  );
}

export function SectionHead({ tag, icon, title, lead, aside }: { tag: string; icon?: IconName; title: string; lead?: string; aside?: ReactNode }) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
      <div className="max-w-3xl">
        <SectionTag icon={icon}>{tag}</SectionTag>
        <h2 className="font-display text-[28px] font-semibold leading-9 tracking-[-0.02em] text-ink md:text-[40px] md:leading-[48px]">{title}</h2>
        {lead ? <p className="mt-3 max-w-2xl text-[17px] leading-7 text-mute">{lead}</p> : null}
      </div>
      {aside ? <div className="shrink-0">{aside}</div> : null}
    </div>
  );
}

// Yeşil yanıp sönen nokta
export function Dot({ tone = "mint" }: { tone?: "mint" | "sky" }) {
  return <span aria-hidden="true" className={`pulse-dot inline-block h-1.5 w-1.5 shrink-0 rounded-full ${tone === "mint" ? "bg-mint" : "bg-sky"}`} />;
}

// Durum rozeti: ● CANLI
export function Chip({ children, tone = "mint", className = "" }: { children: ReactNode; tone?: "mint" | "sky" | "dim"; className?: string }) {
  const color = tone === "mint" ? "text-mint border-mint/25 bg-mint/5" : tone === "sky" ? "text-sky border-sky/25 bg-sky/5" : "text-mute border-white/10 bg-white/[0.04]";
  return (
    <span className={`label inline-flex items-center gap-1.5 rounded border px-2 py-1 ${color} ${className}`}>
      {tone !== "dim" ? <Dot tone={tone} /> : null}
      {children}
    </span>
  );
}

// Konum göstergesi: Ana sayfa › Sektörler › Diş kliniği
export type CrumbItem = { label: string; href?: string };
export function Breadcrumbs({ items }: { items: CrumbItem[] }) {
  return (
    <nav aria-label="Konum" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-dim">
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-1.5">
            {i > 0 ? <span aria-hidden="true">›</span> : null}
            {it.href ? (
              <Link href={it.href} className="hover:text-ink hover:underline">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-mute">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

// macOS tarzı pencere: kod, terminal, form ve ekran görüntüleri için
export function Window({
  title,
  right,
  children,
  className = "",
  bodyClassName = "",
}: {
  title: string;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-lg border border-white/[0.08] bg-code shadow-[0_8px_32px_-4px_rgba(0,0,0,0.6)] ${className}`}>
      <div className="flex h-9 items-center justify-between gap-3 border-b border-white/[0.06] bg-low/80 px-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex shrink-0 gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
          </span>
          <span className="truncate text-[12px] text-dim">{title}</span>
        </div>
        {right ? <div className="shrink-0 text-[12px] font-semibold text-sky">{right}</div> : null}
      </div>
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}

export function Button({
  href,
  children,
  variant = "primary",
  icon,
  external = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "whatsapp";
  icon?: IconName;
  external?: boolean;
  className?: string;
}) {
  const base = "inline-flex h-12 items-center justify-center gap-2 rounded px-6 text-[15px] font-semibold transition-all duration-200";
  const look =
    variant === "primary"
      ? "glow bg-sky text-on-sky hover:bg-sky-soft"
      : variant === "whatsapp"
        ? "bg-[#25D366] text-[#04150c] hover:brightness-110"
        : "border border-white/[0.18] text-ink hover:border-sky hover:bg-sky/5";
  const inner = (
    <>
      {icon ? <Icon name={icon} className="h-4 w-4" /> : null}
      {children}
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} ${look} ${className}`}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={`${base} ${look} ${className}`}>
      {inner}
    </Link>
  );
}

// Onay işaretli kısa maddeler: "Ücret yok, taahhüt yok" gibi
export function CheckPoints({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-2 ${className}`}>
      {items.map((p) => (
        <li key={p} className="flex items-center gap-2 text-[15px] text-mute">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint/15 text-mint">
            <Icon name="check" className="h-3.5 w-3.5" />
          </span>
          {p}
        </li>
      ))}
    </ul>
  );
}

// Sayfa üstü: konum göstergesi + başlık + açıklama + sağ kutu
export function PageHero({
  crumbs,
  chip,
  title,
  lead,
  aside,
  children,
}: {
  crumbs: CrumbItem[];
  chip?: string;
  title: ReactNode;
  lead?: string;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/[0.06]">
      <div aria-hidden="true" className="top-glow absolute inset-0 -z-10" />
      <div aria-hidden="true" className="grid-bg absolute inset-0 -z-10" />
      <Container className="pb-12 pt-8 md:pb-16 md:pt-10">
        <Breadcrumbs items={crumbs} />
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            {chip ? (
              <Chip tone="mint" className="mb-5">
                {chip}
              </Chip>
            ) : null}
            <h1 className="font-display text-[34px] font-bold leading-[42px] tracking-[-0.02em] text-ink md:text-[52px] md:leading-[60px]">{title}</h1>
            {lead ? <p className="mt-5 max-w-2xl text-lg leading-8 text-mute">{lead}</p> : null}
          </div>
          {aside ? <div className="shrink-0 lg:max-w-sm">{aside}</div> : null}
        </div>
        {children}
      </Container>
    </section>
  );
}
