import type { SiteConfig } from "./config-type";

// Kayra Butik Otel bir KONSEPT ÇALIŞMADIR. Marka, adres ve telefon örnektir.
export const siteConfig: SiteConfig = {
  name: "Kayra Butik Otel",
  url: "http://localhost:3000",
  defaultLocale: "tr",
  whatsapp: "905550000000",
  phone: "+905550000000",
  email: "rezervasyon@kayra-otel.example",
  address: {
    street: "Koy Yolu No: 3, Gümüşlük",
    city: "Bodrum, Muğla",
    country: "TR",
  },
  geo: { lat: 37.0553, lng: 27.2325 },
  hours: [{ days: "Mo-Su", opens: "08:00", closes: "22:00" }],
  schemaType: "Hotel",
  analyticsId: undefined,
  isConcept: true,
  aiVideoNote: false, // Açılışta yapay zekâ görseli yok: hero gerçek (Unsplash) fotoğraf.
  sector: "otel",
};

// YASAL: Otelde turizm işletme belge numarası sitede görünür olmalıdır.
// Gerçek müşteride burası resmî belge numarasıyla değiştirilir.
export const tourismLicense = "Turizm İşletme Belgesi No: 0000 (örnek)";
