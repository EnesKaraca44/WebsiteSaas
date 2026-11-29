import type { SiteConfig } from "./config-type";

// Ajans sitesi. "Ajans Adı" bir YER TUTUCUDUR: ad ve alan adı belli olunca burada değiştirilir.
export const siteConfig: SiteConfig = {
  name: "Ajans Adı",
  url: "http://localhost:3000",
  defaultLocale: "tr",
  whatsapp: "905550000000",
  phone: "+905550000000",
  email: "merhaba@ajans.example",
  address: {
    street: "Örnek Mah. Örnek Sok. No: 1",
    city: "İstanbul",
    country: "TR",
  },
  geo: { lat: 41.0082, lng: 28.9784 },
  hours: [{ days: "Mo-Fr", opens: "09:30", closes: "18:30" }],
  schemaType: "ProfessionalService",
  analyticsId: undefined,
  isConcept: false, // Ajans sitesi gerçek sitedir; demolar "konsept çalışma" etiketi taşır
  aiVideoNote: true,
  sector: "ajans",
};
