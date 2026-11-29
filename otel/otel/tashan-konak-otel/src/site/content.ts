// Taşhan Konak Otel: veri ve tüm metinler. KONSEPT ÇALIŞMA, tarihler ve bilgiler örnektir.
import type { Locale } from "@/kit/locales";

export type RoomKey = "divan" | "kemer" | "avlu" | "hamam";
export type ArtVariant = "courtyard" | "room" | "dining" | "door";

export const rooms: { key: RoomKey; size: number; guests: number; price: number; variant: ArtVariant }[] = [
  { key: "divan", size: 26, guests: 2, price: 4600, variant: "room" },
  { key: "kemer", size: 32, guests: 2, price: 5400, variant: "door" },
  { key: "avlu", size: 38, guests: 3, price: 6300, variant: "courtyard" },
  { key: "hamam", size: 46, guests: 4, price: 7800, variant: "room" },
];

export const formatTRY = (v: number, lang: Locale) =>
  new Intl.NumberFormat(lang === "tr" ? "tr-TR" : "en-GB", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(v);

export type Texts = {
  whatsappMessage: string;
  nav: { items: { slug: string; label: string }[]; cta: string; menu: string };
  hero: { eyebrow: string; title: string; text: string; cta: string; secondary: string };
  intro: { title: string; text: string };
  story: { title: string; lead: string; timeline: { year: string; title: string; text: string }[]; note: string };
  rooms: {
    title: string;
    lead: string;
    from: string;
    perNight: string;
    guests: string;
    names: Record<RoomKey, { name: string; text: string }>;
    note: string;
  };
  dining: { title: string; lead: string; items: { title: string; text: string }[]; hours: string[] };
  booking: {
    title: string;
    lead: string;
    formTitle: string;
    submit: string;
    checkIn: string;
    checkOut: string;
    guests: string;
    room: string;
    rooms: string[];
    note: string;
  };
  contact: { title: string; lead: string };
  legal: { render: string; concept: string; prices: string };
};

const tr: Texts = {
  whatsappMessage: "Merhaba, siteden yazıyorum. Taşhan Konak için müsaitlik sormak istiyorum.",
  nav: {
    items: [
      { slug: "hikaye", label: "Konağın hikâyesi" },
      { slug: "odalar", label: "Odalar" },
      { slug: "avlu-restoran", label: "Avlu ve restoran" },
      { slug: "iletisim", label: "Rezervasyon ve iletişim" },
    ],
    cta: "Rezervasyon",
    menu: "Menü",
  },
  hero: {
    eyebrow: "Safranbolu · 9 oda · Yüz yıllık konak",
    title: "Taş duvarların arasında, bir çeşmenin sesine uyanmak.",
    text: "Eski çarşının içinde, avlusunda çeşmesi olan yüz yıllık bir taş konak. Dokuz oda, kandil ışığı ve acele etmeyen bir kahvaltı.",
    cta: "Rezervasyon",
    secondary: "Konağın hikâyesi",
  },
  intro: {
    title: "Bir konak, bir otel",
    text: "Taşhan, bir tüccar ailesinin konağıydı. Restorasyonda taşlar, tavan işlemeleri ve ahşap kapılar yerinde korundu. Bugün dokuz odalı, avlusu canlı bir butik otel.",
  },
  story: {
    title: "Konağın hikâyesi",
    lead: "Taşhan'ın yüz yılı, birkaç tarihle.",
    timeline: [
      { year: "1921", title: "Konak yapılır", text: "Bir tüccar ailesi, çarşının köşesinde taştan iki katlı konağı yaptırır." },
      { year: "1950'ler", title: "Aile konağı", text: "Avluda her yaz komşular ve akrabalar ağırlanır. Çeşme bu yıllarda eklenir." },
      { year: "1990'lar", title: "Boş kalır", text: "Aile şehir dışına taşınır, konak yıllarca kapalı kalır." },
      { year: "2023", title: "Restorasyon", text: "Taşlar, tavan işlemeleri ve ahşap kapılar korunarak restorasyon başlar." },
      { year: "2025", title: "Otel olarak açılış", text: "Dokuz odalı butik otel misafirlerini ağırlamaya başlar." },
    ],
    note: "Konsept çalışmadır. Tarihler ve olaylar örnektir, gerçek bir yapıyı anlatmaz.",
  },
  rooms: {
    title: "Odalar",
    lead: "Dokuz odanın dördü, dört farklı karakter.",
    from: "Gecelik başlayan fiyat",
    perNight: "gece",
    guests: "kişi",
    names: {
      divan: { name: "Divan odası", text: "Pencere önünde divanı olan, tavanı el işlemeli oda." },
      kemer: { name: "Kemerli oda", text: "Taş kemerli girişi ve geniş ahşap yatağıyla sakin bir oda." },
      avlu: { name: "Avlu odası", text: "Doğrudan avluya açılan, çeşme sesini duyan oda." },
      hamam: { name: "Hamam süiti", text: "Odanın içinde özel taş hamamı olan en geniş süit." },
    },
    note: "Fiyatlar TL, iki kişilik konaklama içindir ve sezona göre değişir.",
  },
  dining: {
    title: "Avlu ve restoran",
    lead: "Konağın kalbi avlu: sabah kahvaltı, akşam yemek.",
    items: [
      { title: "Avlu kahvaltısı", text: "Çeşmenin yanında serpme kahvaltı: yöresel peynirler, bal, pekmez ve sıcak ekmek." },
      { title: "Akşam yemeği", text: "Yöresel mutfaktan kısa bir menü, kandil ışığında avluda servis edilir." },
      { title: "Çay saati", text: "Öğleden sonra ev yapımı lokum ve Türk kahvesi." },
    ],
    hours: ["Kahvaltı 08:00–11:00", "Çay saati 15:00–18:00", "Akşam yemeği 19:00–21:30"],
  },
  booking: {
    title: "Rezervasyon",
    lead: "Tarihlerini yaz, müsaitliği sana WhatsApp ya da e-postayla bildirelim.",
    formTitle: "Müsaitlik talebi",
    submit: "Talep gönder",
    checkIn: "Giriş tarihi",
    checkOut: "Çıkış tarihi",
    guests: "Kişi sayısı",
    room: "Oda tipi",
    rooms: ["Divan odası", "Kemerli oda", "Avlu odası", "Hamam süiti"],
    note: "Bu bir müsaitlik talebidir. Rezervasyon, otel onayladığında kesinleşir.",
  },
  contact: { title: "Rezervasyon ve iletişim", lead: "Müsaitlik talebi, adres ve yol tarifi." },
  legal: {
    render: "Görseller temsilidir.",
    concept: "Taşhan Konak Otel bir konsept çalışmadır. İsim, adres, tarih ve fiyatlar örnektir.",
    prices: "Fiyatlar TL, iki kişilik konaklama içindir ve sezona göre değişir.",
  },
};

const en: Texts = {
  whatsappMessage: "Hello, I am writing from your website. I would like to check availability at Taşhan Mansion.",
  nav: {
    items: [
      { slug: "hikaye", label: "The mansion's story" },
      { slug: "odalar", label: "Rooms" },
      { slug: "avlu-restoran", label: "Courtyard and dining" },
      { slug: "iletisim", label: "Book and contact" },
    ],
    cta: "Book",
    menu: "Menu",
  },
  hero: {
    eyebrow: "Safranbolu · 9 rooms · A hundred-year-old mansion",
    title: "Between stone walls, waking to the sound of a fountain.",
    text: "In the old market quarter, a hundred-year-old stone mansion with a fountain in its courtyard. Nine rooms, lantern light and a breakfast that does not hurry.",
    cta: "Book",
    secondary: "The mansion's story",
  },
  intro: {
    title: "A mansion, a hotel",
    text: "Taşhan was a merchant family's mansion. In the restoration the stones, the ceiling carvings and the wooden doors were kept in place. Today it is a nine-room boutique hotel with a lively courtyard.",
  },
  story: {
    title: "The mansion's story",
    lead: "A hundred years of Taşhan, in a few dates.",
    timeline: [
      { year: "1921", title: "The mansion is built", text: "A merchant family has a two-storey stone mansion built on a corner of the market." },
      { year: "1950s", title: "A family home", text: "Every summer the courtyard hosts neighbours and relatives. The fountain is added in these years." },
      { year: "1990s", title: "Left empty", text: "The family moves away and the mansion stays closed for years." },
      { year: "2023", title: "Restoration", text: "Restoration begins, keeping the stones, ceiling carvings and wooden doors." },
      { year: "2025", title: "Opens as a hotel", text: "The nine-room boutique hotel begins to welcome guests." },
    ],
    note: "A concept work. The dates and events are examples and do not describe a real building.",
  },
  rooms: {
    title: "Rooms",
    lead: "Four of the nine rooms, four different characters.",
    from: "Starting price per night",
    perNight: "night",
    guests: "guests",
    names: {
      divan: { name: "Divan room", text: "A room with a window divan and a hand-carved ceiling." },
      kemer: { name: "Arched room", text: "A calm room with a stone-arched entrance and a wide wooden bed." },
      avlu: { name: "Courtyard room", text: "A room that opens straight onto the courtyard, with the sound of the fountain." },
      hamam: { name: "Hamam suite", text: "The largest suite, with a private stone hamam inside the room." },
    },
    note: "Prices are in Turkish lira, for two guests, and vary by season.",
  },
  dining: {
    title: "Courtyard and dining",
    lead: "The heart of the mansion is the courtyard: breakfast by morning, dinner by night.",
    items: [
      { title: "Courtyard breakfast", text: "A spread breakfast beside the fountain: local cheeses, honey, molasses and warm bread." },
      { title: "Dinner", text: "A short menu from the local kitchen, served in the courtyard by lantern light." },
      { title: "Tea hour", text: "Homemade Turkish delight and Turkish coffee in the afternoon." },
    ],
    hours: ["Breakfast 8–11 am", "Tea hour 3–6 pm", "Dinner 7–9:30 pm"],
  },
  booking: {
    title: "Book",
    lead: "Tell us your dates and we will confirm availability by WhatsApp or email.",
    formTitle: "Availability request",
    submit: "Send request",
    checkIn: "Check-in date",
    checkOut: "Check-out date",
    guests: "Guests",
    room: "Room type",
    rooms: ["Divan room", "Arched room", "Courtyard room", "Hamam suite"],
    note: "This is an availability request. The booking is confirmed when the hotel approves it.",
  },
  contact: { title: "Book and contact", lead: "Availability request, address and directions." },
  legal: {
    render: "Images are representative.",
    concept: "Taşhan Mansion Hotel is a concept work. The name, address, dates and prices are examples.",
    prices: "Prices are in Turkish lira, for two guests, and vary by season.",
  },
};

export const content: Record<Locale, Texts> = { tr, en };
