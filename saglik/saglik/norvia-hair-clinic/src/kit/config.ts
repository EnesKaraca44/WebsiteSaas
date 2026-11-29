import type { SiteConfig } from "./config-type";

// Norvia Hair Clinic bir KONSEPT ÇALIŞMADIR. Marka, adres ve telefon örnektir.
export const siteConfig: SiteConfig = {
  name: "Norvia Hair Clinic",
  url: "http://localhost:3000",
  defaultLocale: "tr",
  whatsapp: "905550000000",
  phone: "+905550000000",
  email: "info@norvia-hair.example",
  address: {
    street: "Örnek Cad. No: 21, Şişli",
    city: "İstanbul",
    country: "TR",
  },
  geo: { lat: 41.0586, lng: 28.9879 },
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
