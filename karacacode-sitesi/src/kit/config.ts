import type { SiteConfig } from "./config-type";

// KaracaCode ajans sitesi. İletişim bilgileri yalnızca burada değiştirilir, tüm site güncellenir.
// Alan adı (url) henüz yer tutucu.
export const siteConfig: SiteConfig = {
  name: "KaracaCode",
  url: "http://localhost:3000",
  defaultLocale: "tr",
  whatsapp: "905059841711",
  // WhatsApp'a yazan her ziyaretçi bu iki hattan birine rastgele düşer (aynı kişi hep aynı hatta).
  whatsappNumbers: ["905059841711", "905323595414"],
  phone: "+905059841711",
  phones: ["+905059841711", "+905323595414"],
  email: "enes4421@hotmail.com",
  address: {
    street: "İnönü Mah. Mavigöz Sok. No: 4/A",
    city: "Yeşilyurt, Malatya",
    country: "TR",
  },
  hours: [{ days: "Mo-Fr", opens: "09:30", closes: "18:30" }],
  schemaType: "ProfessionalService",
  analyticsId: undefined,
  isConcept: false, // Ajans sitesi gerçek sitedir; demolar "konsept çalışma" etiketi taşır
  aiVideoNote: true,
  sector: "ajans",
};
