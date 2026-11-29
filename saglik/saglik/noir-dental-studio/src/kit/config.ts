import type { SiteConfig } from "./config-type";

// Noir Dental Studio bir KONSEPT ÇALIŞMADIR. Marka, adres ve telefon örnektir.
export const siteConfig: SiteConfig = {
  name: "Noir Dental Studio",
  url: "http://localhost:3000",
  defaultLocale: "tr",
  whatsapp: "905550000000",
  phone: "+905550000000",
  email: "hello@noir-dental.example",
  address: {
    street: "Abdi İpekçi Cad. No: 30, Nişantaşı",
    city: "İstanbul",
    country: "TR",
  },
  geo: { lat: 41.0489, lng: 28.9937 },
  hours: [
    { days: "Mo-Fr", opens: "10:00", closes: "20:00" },
    { days: "Sa", opens: "11:00", closes: "17:00" },
  ],
  schemaType: "Dentist",
  analyticsId: undefined,
  isConcept: true,
  aiVideoNote: false, // Açılışta yapay zekâ görseli yok: hero gerçek (Unsplash) fotoğraf.
  sector: "dis-klinigi",
};
