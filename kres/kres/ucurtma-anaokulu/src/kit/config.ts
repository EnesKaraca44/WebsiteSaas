import type { SiteConfig } from "./config-type";

// Uçurtma Kreş & Anaokulu bir KONSEPT ÇALIŞMADIR. Marka, adres, telefon ve kurum kodu örnektir.
export const siteConfig: SiteConfig = {
  name: "Uçurtma Kreş & Anaokulu",
  url: "http://localhost:3000",
  defaultLocale: "tr",
  whatsapp: "905550000000",
  phone: "+905550000000",
  email: "merhaba@ucurtma-anaokulu.example",
  address: {
    street: "Ihlamur Sok. No: 7, Bahçelievler, Çankaya",
    city: "Ankara",
    country: "TR",
  },
  geo: { lat: 39.9227, lng: 32.827 },
  hours: [{ days: "Mo-Fr", opens: "07:30", closes: "18:30" }],
  schemaType: "Preschool",
  analyticsId: undefined,
  isConcept: true,
  aiVideoNote: false,
  sector: "kres",
};
