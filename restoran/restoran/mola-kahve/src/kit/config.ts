import type { SiteConfig } from "./config-type";

// Mola Kahve bir KONSEPT ÇALIŞMADIR. Marka, adres ve telefon örnektir.
export const siteConfig: SiteConfig = {
  name: "Mola Kahve",
  url: "http://localhost:3000",
  defaultLocale: "tr",
  whatsapp: "905550000000",
  phone: "+905550000000",
  email: "merhaba@mola-kahve.example",
  address: {
    street: "Moda Cad. No: 41, Kadıköy",
    city: "İstanbul",
    country: "TR",
  },
  geo: { lat: 40.9867, lng: 29.0252 },
  hours: [{ days: "Mo-Su", opens: "08:00", closes: "20:00" }],
  schemaType: "CafeOrCoffeeShop",
  analyticsId: undefined,
  isConcept: true,
  aiVideoNote: false,
  sector: "kafe",
};
