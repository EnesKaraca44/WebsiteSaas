import type { SiteConfig } from "./config-type";

// Park Avlu Evleri bir KONSEPT ÇALIŞMADIR. Marka, adres ve telefon örnektir.
export const siteConfig: SiteConfig = {
  name: "Park Avlu Evleri",
  url: "http://localhost:3000",
  defaultLocale: "tr",
  whatsapp: "905550000000",
  phone: "+905550000000",
  email: "satis@park-avlu.example",
  address: {
    street: "Park Cad. No: 24, Nilüfer",
    city: "Bursa",
    country: "TR",
  },
  geo: { lat: 40.2131, lng: 28.9344 },
  hours: [{ days: "Mo-Su", opens: "09:30", closes: "18:30" }],
  schemaType: "ApartmentComplex",
  analyticsId: undefined,
  isConcept: true,
  aiVideoNote: true,
  sector: "konut-projesi",
};
