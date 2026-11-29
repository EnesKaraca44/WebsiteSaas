import type { SiteConfig } from "./config-type";

// Ateş Steakhouse bir KONSEPT ÇALIŞMADIR. Marka, adres ve telefon örnektir.
export const siteConfig: SiteConfig = {
  name: "Ateş Steakhouse",
  url: "http://localhost:3000",
  defaultLocale: "tr",
  whatsapp: "905550000000",
  phone: "+905550000000",
  email: "rezervasyon@ates-steakhouse.example",
  address: {
    street: "Örnek Sok. No: 5, Karaköy",
    city: "İstanbul",
    country: "TR",
  },
  geo: { lat: 41.0226, lng: 28.9774 },
  hours: [{ days: "Tu-Su", opens: "18:00", closes: "23:30" }],
  schemaType: "Restaurant",
  analyticsId: undefined,
  isConcept: true,
  aiVideoNote: true,
  sector: "restoran",
};
