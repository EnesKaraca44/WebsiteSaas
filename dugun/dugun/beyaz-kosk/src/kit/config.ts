import type { SiteConfig } from "./config-type";

// Beyaz Köşk bir KONSEPT ÇALIŞMADIR. Marka, adres ve telefon örnektir.
export const siteConfig: SiteConfig = {
  name: "Beyaz Köşk",
  url: "http://localhost:3000",
  defaultLocale: "tr",
  whatsapp: "905550000000",
  phone: "+905550000000",
  email: "dugun@beyaz-kosk.example",
  address: {
    street: "Yalı Boyu Cad. No: 44, Kandilli",
    city: "Üsküdar, İstanbul",
    country: "TR",
  },
  geo: { lat: 41.0745, lng: 29.0605 },
  hours: [{ days: "Mo-Sa", opens: "10:00", closes: "18:00" }],
  schemaType: "EventVenue",
  analyticsId: undefined,
  isConcept: true,
  aiVideoNote: false,
  sector: "dugun-mekani",
};
