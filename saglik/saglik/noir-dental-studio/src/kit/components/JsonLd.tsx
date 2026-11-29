import type { SiteConfig } from "../config-type";

const DAY_MAP: Record<string, string[]> = {
  Mo: ["Monday"],
  Tu: ["Tuesday"],
  We: ["Wednesday"],
  Th: ["Thursday"],
  Fr: ["Friday"],
  Sa: ["Saturday"],
  Su: ["Sunday"],
};
const ORDER = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

function expandDays(range: string): string[] {
  const [start, end] = range.split("-");
  if (!end) return DAY_MAP[start] ?? [];
  const from = ORDER.indexOf(start);
  const to = ORDER.indexOf(end);
  if (from < 0 || to < from) return [];
  return ORDER.slice(from, to + 1).flatMap((d) => DAY_MAP[d]);
}

// Google için işletme bilgisi (schema.org).
export function JsonLd({ site }: { site: SiteConfig }) {
  const data = {
    "@context": "https://schema.org",
    "@type": site.schemaType,
    name: site.name,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressCountry: site.address.country,
    },
    ...(site.geo
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: site.geo.lat,
            longitude: site.geo.lng,
          },
        }
      : {}),
    openingHoursSpecification: site.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: expandDays(h.days),
      opens: h.opens,
      closes: h.closes,
    })),
  };

  return (
    <script
      type="application/ld+json"
      // "<" kaçırılır ki içerikteki bir metin script etiketini kapatamasın.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
