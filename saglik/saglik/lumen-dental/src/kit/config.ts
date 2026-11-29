// Her projede değişen tek dosya: işletme bilgileri burada durur.
// Lumen Dental İstanbul bir KONSEPT ÇALIŞMADIR. Marka, adres ve telefon örnektir.

export type OpeningHours = { days: string; opens: string; closes: string };

export type SiteConfig = {
  name: string;
  url: string; // Yayın adresi, sonunda "/" yok
  defaultLocale: "tr" | "en";
  whatsapp: string; // Ülke kodlu, + işaretsiz, boşluksuz
  phone: string; // tel: bağlantısı için
  email: string;
  address: { street: string; city: string; country: string };
  geo?: { lat: number; lng: number };
  hours: OpeningHours[];
  schemaType: string; // schema.org türü
  analyticsId?: string; // Örn: G-XXXXXXX. Sadece çerez izniyle yüklenir.
  isConcept: boolean; // true ise "Konsept çalışma" etiketi görünür
  aiVideoNote: boolean; // true ise videoda "Yapay zekâ ile üretilmiştir" notu görünür
  sector: string; // Form kaydında görünür (müşteri takibi için)
};

export const siteConfig: SiteConfig = {
  name: "Lumen Dental İstanbul",
  url: "http://localhost:3000",
  defaultLocale: "tr",
  whatsapp: "905550000000",
  phone: "+905550000000",
  email: "hello@lumen-dental.example",
  address: {
    street: "Örnek Cad. No: 12, Şişli",
    city: "İstanbul",
    country: "TR",
  },
  geo: { lat: 41.0602, lng: 28.9877 },
  hours: [
    { days: "Mo-Fr", opens: "09:00", closes: "19:00" },
    { days: "Sa", opens: "10:00", closes: "17:00" },
  ],
  schemaType: "Dentist",
  analyticsId: undefined,
  isConcept: true,
  aiVideoNote: false, // Açılışta yapay zekâ görseli yok: hero gerçek (Unsplash) fotoğraf.
  sector: "dis-klinigi",
};
