import type { SiteConfig } from "./config-type";

// Mavra Beach Club bir KONSEPT ÇALIŞMADIR. Marka, adres ve telefon örnektir.
export const siteConfig: SiteConfig = {
  name: "Mavra Beach Club",
  url: "http://localhost:3000",
  defaultLocale: "tr",
  whatsapp: "905550000000",
  phone: "+905550000000",
  email: "rezervasyon@mavra-beach.example",
  address: {
    street: "Sahil Yolu No: 18, Çeşmealtı",
    city: "Çeşme, İzmir",
    country: "TR",
  },
  geo: { lat: 38.2977, lng: 26.3735 },
  hours: [{ days: "Mo-Su", opens: "10:00", closes: "23:59" }],
  schemaType: "BeachClub",
  analyticsId: undefined,
  isConcept: true,
  aiVideoNote: false,
  sector: "beach-club",
};
