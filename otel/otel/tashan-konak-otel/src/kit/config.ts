import type { SiteConfig } from "./config-type";

// Taşhan Konak Otel bir KONSEPT ÇALIŞMADIR. Marka, adres ve telefon örnektir.
export const siteConfig: SiteConfig = {
  name: "Taşhan Konak Otel",
  url: "http://localhost:3000",
  defaultLocale: "tr",
  whatsapp: "905550000000",
  phone: "+905550000000",
  email: "rezervasyon@tashan-konak.example",
  address: {
    street: "Arasta Sok. No: 14, Eski Şehir",
    city: "Safranbolu, Karabük",
    country: "TR",
  },
  geo: { lat: 41.2503, lng: 32.6944 },
  hours: [{ days: "Mo-Su", opens: "08:00", closes: "22:00" }],
  schemaType: "Hotel",
  analyticsId: undefined,
  isConcept: true,
  aiVideoNote: false,
  sector: "otel",
};

// YASAL: Otelde turizm işletme belge numarası sitede görünür olmalıdır.
export const tourismLicense = "Turizm İşletme Belgesi No: 0000 (örnek)";
