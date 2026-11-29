import type { SiteConfig } from "./config-type";

// Lavanta Bahçe bir KONSEPT ÇALIŞMADIR. Marka, adres ve telefon örnektir.
export const siteConfig: SiteConfig = {
  name: "Lavanta Bahçe",
  url: "http://localhost:3000",
  defaultLocale: "tr",
  whatsapp: "905550000000",
  phone: "+905550000000",
  email: "dugun@lavanta-bahce.example",
  address: {
    street: "Zeytinlik Yolu No: 7, Urla",
    city: "İzmir",
    country: "TR",
  },
  geo: { lat: 38.3304, lng: 26.7622 },
  hours: [{ days: "Mo-Sa", opens: "10:00", closes: "18:00" }],
  schemaType: "EventVenue",
  analyticsId: undefined,
  isConcept: true,
  aiVideoNote: false,
  sector: "dugun-mekani",
};
