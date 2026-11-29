export type OpeningHours = { days: string; opens: string; closes: string };

export type SiteConfig = {
  name: string;
  url: string; // Yayın adresi, sonunda "/" yok
  defaultLocale: "tr" | "en";
  whatsapp: string; // Ülke kodlu, + işaretsiz, boşluksuz. Örn: 905551112233
  // Birden çok WhatsApp hattı varsa: her ziyaretçi bunlardan birine rastgele yönlenir (bkz. WhatsAppSplit).
  whatsappNumbers?: string[];
  phone: string; // tel: bağlantısı için. Örn: +905551112233
  phones?: string[]; // Sitede gösterilen tüm telefonlar; yoksa yalnızca phone gösterilir
  email: string;
  address: { street: string; city: string; country: string };
  geo?: { lat: number; lng: number };
  hours: OpeningHours[];
  schemaType: string; // schema.org türü: Dentist, Restaurant, Hotel, LocalBusiness ...
  analyticsId?: string; // Örn: G-XXXXXXX. Sadece çerez izniyle yüklenir.
  isConcept: boolean; // true ise köşede "Konsept çalışma" etiketi görünür
  aiVideoNote: boolean; // true ise açılış videosunda "Yapay zekâ ile üretilmiştir" notu görünür
  sector: string; // Form kaydında görünür (müşteri takibi için)
};
