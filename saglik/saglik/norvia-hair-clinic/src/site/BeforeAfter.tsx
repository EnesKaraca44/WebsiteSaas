import Image from "next/image";

type Props = {
  title: string;
  before: string;
  after: string;
  beforeSrc?: string;
  afterSrc?: string;
  procedureDate?: string;
  photoDate?: string;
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

function PhotoFrame({ src, label, locale }: { src?: string; label: string; locale: string }) {
  return (
    <figure className="min-w-0 text-center">
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#101e30]">
        {src ? (
          <Image src={src} alt={`${label} · ${locale === "tr" ? "yapay zekâ konsept görseli, gerçek hasta değildir" : "AI concept image, not a real patient"}`} fill sizes="(min-width: 768px) 24vw, 46vw" className="object-cover" />
        ) : (
          <div className="grid-bg absolute inset-0 flex flex-col items-center justify-center gap-4 p-4 text-center">
            <div aria-hidden="true" className="flex h-14 w-14 items-center justify-center rounded-full border border-signal/25 bg-navy/70 text-signal/70">
              <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="4" y="7" width="24" height="19" rx="3" />
                <circle cx="16" cy="16" r="4" />
                <path d="m9 7 2-3h7l2 3M22 11h2" />
              </svg>
            </div>
            <p className="max-w-40 font-mono text-[9px] uppercase leading-relaxed tracking-[0.13em] text-steel">
              {locale === "tr" ? "Vaka fotoğrafı" : "Case photo"}
            </p>
          </div>
        )}
      </div>
      <figcaption className="mt-3 font-display text-sm font-bold uppercase tracking-[0.22em] text-silver">{label}</figcaption>
    </figure>
  );
}

// Real before/after patient imagery is shown only when both photos and dates are provided.
export function BeforeAfter({ title, before, after, beforeSrc, afterSrc, procedureDate, photoDate, procedureLabel, photoLabel, placeholder, locale }: Props) {
  const hasPhotoPair = Boolean(beforeSrc && afterSrc);
  const hasDates = Boolean(procedureDate && photoDate);
  const showCaseDates = hasPhotoPair && hasDates;

  return (
    <figure className="space-y-3">
      <div className="grid grid-cols-2 gap-3 rounded-2xl border border-line bg-ink/55 p-3 sm:gap-4 sm:p-4">
        <PhotoFrame src={beforeSrc} label={before} locale={locale} />
        <PhotoFrame src={afterSrc} label={after} locale={locale} />
        <div className="col-span-2 flex flex-col gap-1 border-t border-line pt-3 text-xs text-steel sm:flex-row sm:items-center sm:justify-between">
          <span className="font-display font-bold uppercase tracking-[0.16em] text-silver">{title}</span>
          {showCaseDates ? (
            <span className="font-mono text-[10px] uppercase tracking-wider">
              {procedureLabel}: {formatDate(procedureDate!, locale)} · {photoLabel}: {formatDate(photoDate!, locale)}
            </span>
          ) : placeholder ? <span>{placeholder}</span> : null}
        </div>
      </div>
    </figure>
  );
}
