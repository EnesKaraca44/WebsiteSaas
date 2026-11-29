import type { SiteConfig } from "./config-type";

// Defne Ağız ve Diş bir KONSEPT ÇALIŞMADIR. Marka, adres ve telefon örnektir.
export const siteConfig: SiteConfig = {
  name: "Defne Ağız ve Diş",
  url: "http://localhost:3000",
  defaultLocale: "tr",
  whatsapp: "905550000000",
  phone: "+905550000000",
  email: "randevu@defne-dis.example",
  address: {
    street: "Çınar Sok. No: 6/2, Moda",
    city: "Kadıköy, İstanbul",
    country: "TR",
  },
  geo: { lat: 40.9877, lng: 29.0265 },
  hours: [
    { days: "Mo-Fr", opens: "09:00", closes: "18:30" },
    { days: "Sa", opens: "09:30", closes: "14:00" },
  ],
  schemaType: "Dentist",
  analyticsId: undefined,
  isConcept: true,
  aiVideoNote: false, // Açılışta yapay zekâ görseli yok: hero gerçek (Unsplash) fotoğraf.
  sector: "dis-klinigi",
};
