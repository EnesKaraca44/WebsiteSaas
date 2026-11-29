// Beyaz Köşk: veri ve tüm metinler. KONSEPT ÇALIŞMA, her bilgi örnektir.
import type { Locale } from "@/kit/locales";

export type HallKey = "glass" | "garden" | "crystal";

export const halls: { key: HallKey; capacity: number; perGuest: number }[] = [
  { key: "glass", capacity: 300, perGuest: 3200 },
  { key: "garden", capacity: 180, perGuest: 2700 },
  { key: "crystal", capacity: 120, perGuest: 3800 },
];

export const pricePdf = "/pdf/beyaz-kosk-fiyat-rehberi.pdf";

// Doluluk takvimi: 2027 sezonu (Nisan–Eylül). Örnek veri; gerçek müşteride müşterinin takviminden gelir.
export const seasonYear = 2027;
export const seasonMonths = [3, 4, 5, 6, 7, 8]; // 0 = Ocak

export function isBooked(month: number, day: number, weekday: number) {
  const weekend = weekday === 5 || weekday === 6 || weekday === 0;
  if (weekend) return (day * 3 + month * 2) % 5 !== 0;
  return (day * 5 + month) % 13 === 0;
}

export const formatTRY = (v: number, lang: Locale) =>
  new Intl.NumberFormat(lang === "tr" ? "tr-TR" : "en-GB", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(v);

export type Texts = {
  whatsappMessage: string;
  nav: { items: { slug: string; label: string }[]; cta: string; menu: string };
  hero: { eyebrow: string; title: string; text: string; cta: string };
  facts: { value: string; label: string }[];
  halls: {
    title: string;
    lead: string;
    capacity: string;
    guests: string;
    from: string;
    perGuest: string;
    names: Record<HallKey, { name: string; text: string }>;
    note: string;
  };
  menus: {
    title: string;
    lead: string;
    items: { title: string; courses: string[] }[];
    download: string;
    downloadText: string;
  };
  calendar: {
    title: string;
    lead: string;
    available: string;
    booked: string;
    selected: string;
    prompt: string;
    cta: string;
    prev: string;
    next: string;
    note: string;
  };
  contact: {
    title: string;
    lead: string;
    formTitle: string;
    submit: string;
    date: string;
    time: string;
    times: string[];
    weddingDate: string;
    guests: string;
    note: string;
  };
  legal: { prices: string; concept: string; render: string };
};

const tr: Texts = {
  whatsappMessage: "Merhaba, siteden yazıyorum. Beyaz Köşk için düğün tarihi ve fiyat bilgisi almak istiyorum.",
  nav: {
    items: [
      { slug: "salonlar", label: "Salonlar" },
      { slug: "paketler", label: "Menü ve fiyat rehberi" },
      { slug: "takvim", label: "Tarihim boş mu?" },
      { slug: "iletisim", label: "Gezi randevusu" },
    ],
    cta: "Gezi randevusu",
    menu: "Menü",
  },
  hero: {
    eyebrow: "Kandilli, İstanbul · Boğaz kıyısında köşk",
    title: "Boğaz'a bakan beyaz bir salonda.",
    text: "Avizeler, uzun pencereler ve suya açılan bir bahçe. Üç yüz kişiye kadar şık bir düğün için, boğaz manzarasıyla.",
    cta: "Gezi randevusu al",
  },
  facts: [
    { value: "3", label: "Salon" },
    { value: "300", label: "Kişiye kadar" },
    { value: "Boğaz", label: "Manzara" },
  ],
  halls: {
    title: "Salonlar",
    lead: "Üç salon. Hepsi aynı köşkün içinde, suya açılan bir bahçeyle bağlantılı.",
    capacity: "Kapasite",
    guests: "kişi",
    from: "Kişi başı başlayan fiyat",
    perGuest: "kişi başı",
    names: {
      glass: { name: "Cam Salon", text: "Üç yüz kişilik, tavandan zemine pencereli, avizeli ana salon." },
      garden: { name: "Yalı Bahçesi", text: "Boğaza yüzü dönük, açık hava törenine uygun bahçe." },
      crystal: { name: "Kristal Salon", text: "Yüz yirmi kişilik, daha samimi ve kristal avizeli salon." },
    },
    note: "Fiyatlar TL cinsinden başlangıç fiyatıdır; tarihe ve gün sayısına göre değişir.",
  },
  menus: {
    title: "Menü ve fiyat rehberi",
    lead: "Menü, düğünün akışına göre birlikte hazırlanır. Aşağıda örnek bir akış var.",
    items: [
      { title: "Karşılama", courses: ["Kokteyl ve kanepeler", "Soğuk mezeler"] },
      { title: "Ana yemek", courses: ["Ara sıcak", "Dana veya levrek", "Mevsim garnitürü"] },
      { title: "Tatlı ve pasta", courses: ["Düğün pastası", "Meyve ve tatlı büfesi"] },
    ],
    download: "Fiyat rehberini indir (PDF)",
    downloadText: "Salon, kapasite ve kişi başı başlayan fiyatlar tek sayfada.",
  },
  calendar: {
    title: "Tarihim boş mu?",
    lead: "2027 sezonu için güncel doluluk. Bir güne tıkla, durumunu gör.",
    available: "Müsait",
    booked: "Dolu",
    selected: "Seçilen tarih",
    prompt: "Bir tarih seç.",
    cta: "Bu tarih için gezi randevusu al",
    prev: "Önceki ay",
    next: "Sonraki ay",
    note: "Takvim bilgilendirme amaçlıdır. Tarih, görüşme ve sözleşme ile kesinleşir.",
  },
  contact: {
    title: "Gezi randevusu",
    lead: "Köşkü yerinde görmek için bir gün seç. Gezi yaklaşık bir saat sürer.",
    formTitle: "Gezi randevusu talebi",
    submit: "Randevu iste",
    date: "Gezi tarihi",
    time: "Saat",
    times: ["10:30", "12:00", "14:00", "15:30", "17:00"],
    weddingDate: "Düşündüğünüz düğün tarihi (varsa)",
    guests: "Tahmini davetli sayısı",
    note: "Randevun WhatsApp veya e-posta ile onaylanır.",
  },
  legal: {
    prices: "Fiyatlar TL cinsinden başlangıç fiyatıdır; tarihe ve gün sayısına göre değişir.",
    concept: "Beyaz Köşk bir konsept çalışmadır. İsim, adres ve fiyatlar örnektir.",
    render: "Görseller temsilidir.",
  },
};

const en: Texts = {
  whatsappMessage: "Hello, I am writing from your website. I would like dates and prices for a wedding at Beyaz Köşk.",
  nav: {
    items: [
      { slug: "salonlar", label: "Halls" },
      { slug: "paketler", label: "Menus and price guide" },
      { slug: "takvim", label: "Is my date free?" },
      { slug: "iletisim", label: "Book a tour" },
    ],
    cta: "Book a tour",
    menu: "Menu",
  },
  hero: {
    eyebrow: "Kandilli, Istanbul · A mansion on the Bosphorus",
    title: "In a white hall above the Bosphorus.",
    text: "Chandeliers, tall windows and a garden that opens to the water. For an elegant wedding of up to three hundred guests, with a view of the Bosphorus.",
    cta: "Book a tour",
  },
  facts: [
    { value: "3", label: "Halls" },
    { value: "300", label: "Guests, up to" },
    { value: "Bosphorus", label: "View" },
  ],
  halls: {
    title: "The halls",
    lead: "Three halls. All inside the same mansion, linked to a garden that opens to the water.",
    capacity: "Capacity",
    guests: "guests",
    from: "Starting price per guest",
    perGuest: "per guest",
    names: {
      glass: { name: "The Glass Hall", text: "The main hall for three hundred guests, with floor-to-ceiling windows and chandeliers." },
      garden: { name: "The Waterside Garden", text: "A garden facing the Bosphorus, suited to an open-air ceremony." },
      crystal: { name: "The Crystal Hall", text: "A more intimate hall for one hundred and twenty guests, with a crystal chandelier." },
    },
    note: "Prices are starting prices in Turkish lira and vary by date and number of days.",
  },
  menus: {
    title: "Menus and price guide",
    lead: "The menu is prepared with you around the flow of the wedding. Below is a sample.",
    items: [
      { title: "Welcome", courses: ["Cocktails and canapés", "Cold meze"] },
      { title: "Main course", courses: ["A warm starter", "Beef or sea bass", "Seasonal sides"] },
      { title: "Dessert and cake", courses: ["The wedding cake", "A fruit and dessert buffet"] },
    ],
    download: "Download the price guide (PDF)",
    downloadText: "Halls, capacities and starting prices per guest on one page.",
  },
  calendar: {
    title: "Is my date free?",
    lead: "Current availability for the 2027 season. Tap a day to see its status.",
    available: "Available",
    booked: "Booked",
    selected: "Selected date",
    prompt: "Choose a date.",
    cta: "Book a tour for this date",
    prev: "Previous month",
    next: "Next month",
    note: "The calendar is for guidance only. A date is secured through a meeting and a contract.",
  },
  contact: {
    title: "Book a tour",
    lead: "Choose a day to see the mansion in person. A tour takes about an hour.",
    formTitle: "Tour request",
    submit: "Request a tour",
    date: "Tour date",
    time: "Time",
    times: ["10:30", "12:00", "14:00", "15:30", "17:00"],
    weddingDate: "Wedding date you have in mind (if any)",
    guests: "Estimated number of guests",
    note: "Your appointment is confirmed by WhatsApp or email.",
  },
  legal: {
    prices: "Prices are starting prices in Turkish lira and vary by date and number of days.",
    concept: "Beyaz Köşk is a concept work. The name, address and prices are examples.",
    render: "Images are representative.",
  },
};

export const content: Record<Locale, Texts> = { tr, en };
