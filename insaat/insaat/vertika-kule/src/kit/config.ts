import type { SiteConfig } from "./config-type";

// Vertika Kule bir KONSEPT ÇALIŞMADIR. Marka, adres ve telefon örnektir.
export const siteConfig: SiteConfig = {
  name: "Vertika Kule",
  url: "http://localhost:3000",
  defaultLocale: "tr",
  whatsapp: "905550000000",
  phone: "+905550000000",
  email: "satis@vertika-kule.example",
  address: {
    street: "Büyükdere Cad. No: 120, Levent",
    city: "İstanbul",
    country: "TR",
  },
  geo: { lat: 41.0817, lng: 29.0114 },
  hours: [{ days: "Mo-Su", opens: "10:00", closes: "19:00" }],
  schemaType: "ApartmentComplex",
  analyticsId: undefined,
  isConcept: true,
  aiVideoNote: true,
  sector: "konut-projesi",
};
