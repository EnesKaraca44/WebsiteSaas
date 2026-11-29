import type { SiteConfig } from "../config-type";

type Props = {
  site: SiteConfig;
  labels: { address: string; hours: string; directions: string };
};

// Harita iframe'i bilerek yok: üçüncü taraf çerezi ve yavaşlık getirmez.
// Telefonda "Yol tarifi al" doğrudan harita uygulamasını açar.
export function MapBlock({ site, labels }: Props) {
  const { street, city } = site.address;
  const destination = site.geo
    ? `${site.geo.lat},${site.geo.lng}`
    : `${street}, ${city}`;
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;

  return (
    <div className="space-y-4 text-sm">
      <div>
        <h3 className="font-semibold">{labels.address}</h3>
        <address className="not-italic">
          {street}, {city}
        </address>
      </div>
      <div>
        <h3 className="font-semibold">{labels.hours}</h3>
        <ul>
          {site.hours.map((h) => (
            <li key={h.days}>
              {h.days}: {h.opens} – {h.closes}
            </li>
          ))}
        </ul>
      </div>
      <a
        href={directionsHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 items-center rounded-md border border-black/30 px-4 font-semibold"
      >
        {labels.directions}
      </a>
    </div>
  );
}
