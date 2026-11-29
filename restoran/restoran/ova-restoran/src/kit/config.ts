import type { SiteConfig } from "./config-type";

// Ova bir KONSEPT ÇALIŞMADIR. Marka, adres ve telefon örnektir.
export const siteConfig: SiteConfig = {
  name: "Ova",
  url: "http://localhost:3000",
  defaultLocale: "tr",
  whatsapp: "905550000000",
  phone: "+905550000000",
  email: "rezervasyon@ova.example",
  address: {
    street: "Örnek Sok. No: 9, Cihangir",
    city: "İstanbul",
    country: "TR",
  },
  geo: { lat: 41.0315, lng: 28.9835 },
  hours: [
    { days: "Tu-Fr", opens: "19:00", closes: "23:00" },
    { days: "Sa", opens: "12:30", closes: "23:00" },
  ],
  schemaType: "Restaurant",
  analyticsId: undefined,
  isConcept: true,
  aiVideoNote: false,
  sector: "restoran",
};
