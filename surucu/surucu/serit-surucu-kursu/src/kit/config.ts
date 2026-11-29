import type { SiteConfig } from "./config-type";

// Şerit Sürücü Kursu bir KONSEPT ÇALIŞMADIR. Marka, adres, telefon ve kurum kodu örnektir.
export const siteConfig: SiteConfig = {
  name: "Şerit Sürücü Kursu",
  url: "http://localhost:3000",
  defaultLocale: "tr",
  whatsapp: "905550000000",
  phone: "+905550000000",
  email: "merhaba@serit-surucu.example",
  address: {
    street: "Kazımdirik Mah. 372/4 Sok. No: 12, Bornova",
    city: "İzmir",
    country: "TR",
  },
  geo: { lat: 38.4572, lng: 27.2128 },
  hours: [
    { days: "Mo-Fr", opens: "09:00", closes: "21:00" },
    { days: "Sa", opens: "09:00", closes: "18:00" },
    { days: "Su", opens: "10:00", closes: "16:00" },
  ],
  schemaType: "DrivingSchool",
  analyticsId: undefined,
  isConcept: true,
  aiVideoNote: false,
  sector: "surucu",
};
