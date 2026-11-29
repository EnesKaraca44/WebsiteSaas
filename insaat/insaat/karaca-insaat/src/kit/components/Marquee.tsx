// Sonsuz kayan yazı bandı. Üzerine gelince ve hareket azaltma açıkken durur.
export function Marquee({ items, className = "", separator = "·" }: { items: string[]; className?: string; separator?: string }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <li key={`${t}-${i}`} className="flex items-center whitespace-nowrap">
          <span className="px-8">{t}</span>
          <span aria-hidden="true" className="opacity-50">
            {separator}
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`marquee overflow-hidden ${className}`}>
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
