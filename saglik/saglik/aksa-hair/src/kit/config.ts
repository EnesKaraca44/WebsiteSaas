import type { SiteConfig } from "./config-type";

// Aksa Hair bir KONSEPT ÇALIŞMADIR. Marka, adres ve telefon örnektir.
export const siteConfig: SiteConfig = {
  name: "Aksa Hair",
  url: "http://localhost:3000",
  defaultLocale: "tr",
  whatsapp: "905550000000",
  phone: "+905550000000",
  email: "hello@aksa-hair.example",
  address: {
    street: "Bağdat Cad. No: 210, Caddebostan",
    city: "İstanbul",
    country: "TR",
  },
  geo: { lat: 40.9633, lng: 29.0661 },
  hours: [
    { days: "Mo-Fr", opens: "09:00", closes: "19:00" },
    { days: "Sa", opens: "10:00", closes: "16:00" },
  ],
  schemaType: "MedicalClinic",
  analyticsId: undefined,
  isConcept: true,
  aiVideoNote: true,
  sector: "sac-ekimi",
};
