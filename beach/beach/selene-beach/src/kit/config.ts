import type { SiteConfig } from "./config-type";

// Selene Beach bir KONSEPT ÇALIŞMADIR. Marka, adres ve telefon örnektir.
export const siteConfig: SiteConfig = {
  name: "Selene Beach",
  url: "http://localhost:3000",
  defaultLocale: "tr",
  whatsapp: "905550000000",
  phone: "+905550000000",
  email: "rezervasyon@selene-beach.example",
  address: {
    street: "Gün Batımı Sok. No: 2, Yalıkavak",
    city: "Bodrum, Muğla",
    country: "TR",
  },
  geo: { lat: 37.1017, lng: 27.2891 },
  hours: [{ days: "Mo-Su", opens: "16:00", closes: "23:59" }],
  schemaType: "BarOrPub",
  analyticsId: undefined,
  isConcept: true,
  aiVideoNote: false,
  sector: "beach-club",
};
