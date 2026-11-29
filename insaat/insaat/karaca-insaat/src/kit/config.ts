import type { SiteConfig } from "./config-type";

// Karaca İnşaat bir KONSEPT ÇALIŞMADIR. Firma, adres, telefon ve rakamlar örnektir.
export const siteConfig: SiteConfig = {
  name: "Karaca İnşaat",
  url: "http://localhost:3000",
  defaultLocale: "tr",
  whatsapp: "905550000000",
  phone: "+902320000000",
  email: "info@karacainsaat.example",
  address: {
    street: "Ankara Cad. No: 81, Karaca Plaza Kat 9, Bayraklı",
    city: "İzmir",
    country: "TR",
  },
  geo: { lat: 38.4561, lng: 27.1734 },
  hours: [{ days: "Mo-Fr", opens: "08:30", closes: "18:00" }, { days: "Sa", opens: "09:00", closes: "14:00" }],
  schemaType: "GeneralContractor",
  analyticsId: undefined,
  isConcept: true,
  aiVideoNote: false, // Açılışta yapay zekâ görseli yok: fotoğraflar Unsplash.
  sector: "insaat-firmasi",
};
