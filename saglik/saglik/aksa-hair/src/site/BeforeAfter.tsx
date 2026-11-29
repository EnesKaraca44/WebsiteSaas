import Image from "next/image";

type Props = {
  title: string;
  before: string;
  after: string;
  beforeSrc?: string;
  afterSrc?: string;
  procedureDate: string;
  photoDate: string;
  procedureLabel: string;
  photoLabel: string;
  placeholder?: string;
  locale: string;
};

function formatDate(iso: string, locale: string) {
  return new Date(iso).toLocaleDateString(locale === "tr" ? "tr-TR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function PhotoCard({ src, label, locale }: { src?: string; label: string; locale: string }) {
  return (
    <figure className="min-w-0 text-center">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-mist shadow-sm">
        {src ? (
          <Image src={src} alt={`${label} · ${locale === "tr" ? "yapay zekâ konsept görseli" : "AI concept visual"}`} fill sizes="(min-width: 768px) 22vw, 46vw" className="object-cover" />
        ) : (
          <div className="grid-bg absolute inset-0 flex items-center justify-center font-mono text-[10px] uppercase tracking-widest text-steel">
            {locale === "tr" ? "Fotoğraf" : "Photo"}
          </div>
        )}
      </div>
      <figcaption className="mt-3 font-display text-sm font-bold uppercase tracking-[0.2em] text-ink">{label}</figcaption>
    </figure>
  );
}

// Concept pairs are prominently disclosed; real clinic cases require authentic photos and dates.
export function BeforeAfter({ title, before, after, beforeSrc, afterSrc, procedureDate, photoDate, procedureLabel, photoLabel, placeholder, locale }: Props) {
  const hasDates = Boolean(procedureDate && photoDate);
  return (
    <figure className="overflow-hidden rounded-3xl border border-line bg-white p-3 shadow-lg shadow-ink/5 sm:p-4">
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <PhotoCard src={beforeSrc} label={before} locale={locale} />
        <PhotoCard src={afterSrc} label={after} locale={locale} />
      </div>
      <figcaption className="mt-4 border-t border-line pt-3">
        <p className="font-display text-sm font-bold uppercase tracking-[0.13em] text-ink">{title}</p>
        {hasDates ? (
          <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-steel">
            {procedureLabel}: {formatDate(procedureDate, locale)} · {photoLabel}: {formatDate(photoDate, locale)}
          </p>
        ) : null}
        {!hasDates && placeholder ? <p className="mt-1 text-xs leading-relaxed text-steel">{placeholder}</p> : null}
      </figcaption>
    </figure>
  );
}
