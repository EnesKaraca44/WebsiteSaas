import type { SiteConfig } from "./config-type";

// Nara Residence bir KONSEPT ÇALIŞMADIR. Marka, adres ve telefon örnektir.
export const siteConfig: SiteConfig = {
  name: "Nara Residence",
  url: "http://localhost:3000",
  defaultLocale: "tr",
  whatsapp: "905550000000",
  phone: "+905550000000",
  email: "satis@nara-residence.example",
  address: {
    street: "Zeytinlik Mah. Sahil Yolu No: 8",
    city: "Urla, İzmir",
    country: "TR",
  },
  geo: { lat: 38.3225, lng: 26.764 },
  hours: [
    { days: "Mo-Sa", opens: "10:00", closes: "18:00" },
    { days: "Su", opens: "11:00", closes: "17:00" },
  ],
  schemaType: "ApartmentComplex",
  analyticsId: undefined,
  isConcept: true,
  aiVideoNote: false, // Açılışta yapay zekâ videosu yok: slaytlar gerçek (Unsplash) fotoğraf.
  sector: "konut-projesi",
};
