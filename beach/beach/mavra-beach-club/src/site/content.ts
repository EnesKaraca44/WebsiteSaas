// Mavra Beach Club: veri ve tüm metinler. KONSEPT ÇALIŞMA, her bilgi örnektir.
// Yasal kurallar (plan, bölüm 9): menüde servis, kuver veya masa ücreti ifadesi yok;
// sitedeki fiyat işletmedekiyle aynı olmalıdır.
import type { Locale } from "@/kit/locales";

export type L = Record<Locale, string>;
export type ArtVariant = "sunbed" | "cocktail" | "cabana" | "dj" | "food" | "sea";

export const spots: {
  key: "sunbed" | "cabana" | "vip";
  guests: string;
  minSpend: number;
  variant: ArtVariant;
}[] = [
  { key: "sunbed", guests: "2", minSpend: 1500, variant: "sunbed" },
  { key: "cabana", guests: "4–6", minSpend: 6000, variant: "cabana" },
  { key: "vip", guests: "8–10", minSpend: 12000, variant: "cabana" },
];

// Etkinlik takvimi (2027 yaz sezonu, örnek)
export const events: { date: string; title: L; act: string; variant: ArtVariant }[] = [
  { date: "2027-06-12", title: { tr: "Sezon açılışı", en: "Season opening" }, act: "DJ Naz", variant: "dj" },
  { date: "2027-06-26", title: { tr: "Gün batımı seti", en: "Sunset set" }, act: "Deniz & Kaan", variant: "dj" },
  { date: "2027-07-10", title: { tr: "Beyaz parti", en: "White party" }, act: "DJ Mert", variant: "dj" },
  { date: "2027-07-24", title: { tr: "Canlı saksafon gecesi", en: "Live saxophone night" }, act: "Elif Toprak", variant: "dj" },
  { date: "2027-08-07", title: { tr: "Dolunay buluşması", en: "Full moon gathering" }, act: "DJ Naz", variant: "dj" },
  { date: "2027-08-28", title: { tr: "Sezon kapanışı", en: "Season closing" }, act: "Konuk DJ", variant: "dj" },
];

export type MenuItem = { name: L; note?: L; price: number };
export type MenuCategory = { id: string; title: L; items: MenuItem[] };

export const menu: MenuCategory[] = [
  {
    id: "kokteyl",
    title: { tr: "Kokteyller", en: "Cocktails" },
    items: [
      { name: { tr: "Mavra Spritz", en: "Mavra Spritz" }, note: { tr: "Turunçgil ve köpük", en: "Citrus and bubbles" }, price: 480 },
      { name: { tr: "Mojito", en: "Mojito" }, price: 460 },
      { name: { tr: "Margarita", en: "Margarita" }, price: 480 },
      { name: { tr: "Karpuzlu serinletici", en: "Watermelon cooler" }, note: { tr: "Alkolsüz seçenek mevcut", en: "Non-alcoholic option available" }, price: 420 },
    ],
  },
  {
    id: "yemek",
    title: { tr: "Yemekler", en: "Food" },
    items: [
      { name: { tr: "Karides tava", en: "Pan-fried prawns" }, price: 620 },
      { name: { tr: "Sezar salata", en: "Caesar salad" }, price: 420 },
      { name: { tr: "Beach burger", en: "Beach burger" }, price: 520 },
      { name: { tr: "Tavuklu wrap", en: "Chicken wrap" }, price: 380 },
    ],
  },
  {
    id: "soguk",
    title: { tr: "Soğuk içecekler", en: "Cold drinks" },
    items: [
      { name: { tr: "Ev yapımı limonata", en: "Homemade lemonade" }, price: 150 },
      { name: { tr: "Taze sıkım portakal", en: "Fresh orange juice" }, price: 190 },
      { name: { tr: "Soda", en: "Soda" }, price: 90 },
    ],
  },
  {
    id: "tatli",
    title: { tr: "Tatlılar", en: "Sweets" },
    items: [
      { name: { tr: "Dondurma, üç top", en: "Ice cream, three scoops" }, price: 220 },
      { name: { tr: "Meyve tabağı", en: "Fruit plate" }, price: 380 },
    ],
  },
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
  ticker: string;
  hero: { eyebrow: string; title: string; text: string; cta: string; secondary: string };
  stats: { value: string; label: string }[];
  spots: {
    title: string;
    lead: string;
    minSpend: string;
    guests: string;
    note: string;
    names: Record<"sunbed" | "cabana" | "vip", { name: string; text: string }>;
  };
  request: {
    title: string;
    formTitle: string;
    submit: string;
    date: string;
    type: string;
    types: string[];
    guests: string;
    arrival: string;
    arrivals: string[];
    note: string;
  };
  eventsPage: { title: string; lead: string; next: string; free: string };
  menuPage: { title: string; lead: string; priceNote: string; ageNote: string };
  rules: { title: string; lead: string; items: { title: string; text: string }[] };
  contact: { title: string; lead: string };
  legal: { prices: string; concept: string; render: string };
};

const tr: Texts = {
  whatsappMessage: "Merhaba, siteden yazıyorum. Şezlong / cabana için yer sormak istiyorum.",
  nav: {
    items: [
      { slug: "sezlong-cabana", label: "Şezlong ve cabana" },
      { slug: "menu", label: "Menü" },
      { slug: "etkinlikler", label: "Etkinlikler" },
      { slug: "kurallar", label: "Kurallar" },
      { slug: "iletisim", label: "İletişim" },
    ],
    cta: "Yer ayır",
    menu: "Menü",
  },
  ticker: "Her gün 10:00 – gece yarısı · Sezon: Haziran – Eylül",
  hero: {
    eyebrow: "Çeşme, İzmir · Sezon 2027",
    title: "Gün boyu deniz, akşam müzik.",
    text: "Beyaz şezlonglar, berrak bir koy ve gün batımında başlayan setler. Yerini önceden ayır, suya doğrudan yürü.",
    cta: "Yer ayır",
    secondary: "Etkinlikler",
  },
  stats: [
    { value: "60", label: "Şezlong" },
    { value: "12", label: "Cabana" },
    { value: "10:00", label: "Açılış" },
    { value: "Gün batımı", label: "Set başlangıcı" },
  ],
  spots: {
    title: "Şezlong ve cabana",
    lead: "Her yer için minimum harcama belirlenir. Bu tutar menüdeki yiyecek ve içeceklere harcanır.",
    minSpend: "Minimum harcama",
    guests: "Kişi",
    note: "Minimum harcama TL cinsindendir, gün ve sezona göre değişebilir.",
    names: {
      sunbed: { name: "Şezlong", text: "İki kişilik, şemsiyeli, denize yakın sıralarda." },
      cabana: { name: "Cabana", text: "Dört ila altı kişilik, gölgeli, kendi masalı özel alan." },
      vip: { name: "VIP cabana", text: "Sekiz ila on kişilik, denize ilk sırada, kendi servis noktalı alan." },
    },
  },
  request: {
    title: "Yer talebi",
    formTitle: "Şezlong / cabana talebi",
    submit: "Talep gönder",
    date: "Tarih",
    type: "Yer tipi",
    types: ["Şezlong", "Cabana", "VIP cabana", "Sadece masa (restoran)"],
    guests: "Kişi sayısı",
    arrival: "Geliş saati",
    arrivals: ["10:00–12:00", "12:00–15:00", "15:00–18:00", "Gün batımı"],
    note: "Talebin WhatsApp üzerinden onaylanır. Onay gelmeden yer kesinleşmez.",
  },
  eventsPage: {
    title: "Etkinlikler",
    lead: "2027 yaz sezonu takvimi. Tarihler ve isimler değişebilir.",
    next: "Sıradaki",
    free: "Giriş: yer ayıranlara serbest",
  },
  menuPage: {
    title: "Menü",
    lead: "Yiyecek ve içecekler gün boyu servis edilir.",
    priceNote: "Fiyatlar TL cinsindendir ve işletmedeki fiyatlarla aynıdır.",
    ageNote: "Alkollü içecekler yalnızca 18 yaş üzeri içindir.",
  },
  rules: {
    title: "Kurallar ve iptal koşulları",
    lead: "Herkesin rahat bir gün geçirmesi için kısa kurallar.",
    items: [
      { title: "Rezervasyon onayı", text: "Talebin WhatsApp'tan onaylandığında yer ayrılmış olur." },
      { title: "İptal", text: "En az 24 saat öncesine kadar ücretsiz iptal edilir." },
      { title: "Geç gelme", text: "Yerin, belirtilen geliş saatinden sonra 90 dakika tutulur." },
      { title: "Çocuklar", text: "On iki yaş altı çocuklar, yanlarında bir yetişkinle suya girebilir." },
      { title: "Dışarıdan yiyecek", text: "Dışarıdan yiyecek ve içecek getirilemez." },
      { title: "Alkol", text: "Alkollü içecekler 18 yaş üzeri içindir." },
    ],
  },
  contact: { title: "İletişim", lead: "Adres, saatler ve yol tarifi." },
  legal: {
    prices: "Fiyatlar ve minimum harcamalar TL cinsindendir ve işletmedekilerle aynıdır.",
    concept: "Mavra Beach Club bir konsept çalışmadır. İsim, adres ve fiyatlar örnektir.",
    render: "Görseller temsilidir.",
  },
};

const en: Texts = {
  whatsappMessage: "Hello, I am writing from your website. I would like to ask about a sunbed or cabana.",
  nav: {
    items: [
      { slug: "sezlong-cabana", label: "Sunbeds and cabanas" },
      { slug: "menu", label: "Menu" },
      { slug: "etkinlikler", label: "Events" },
      { slug: "kurallar", label: "Rules" },
      { slug: "iletisim", label: "Contact" },
    ],
    cta: "Reserve",
    menu: "Menu",
  },
  ticker: "Every day 10 am – midnight · Season: June – September",
  hero: {
    eyebrow: "Çeşme, İzmir · Season 2027",
    title: "Sea all day, music at night.",
    text: "White sunbeds, a clear bay and sets that start at sunset. Reserve your spot and walk straight to the water.",
    cta: "Reserve a spot",
    secondary: "Events",
  },
  stats: [
    { value: "60", label: "Sunbeds" },
    { value: "12", label: "Cabanas" },
    { value: "10 am", label: "Opening" },
    { value: "Sunset", label: "Sets begin" },
  ],
  spots: {
    title: "Sunbeds and cabanas",
    lead: "Each spot has a minimum spend. The amount goes toward food and drinks from the menu.",
    minSpend: "Minimum spend",
    guests: "Guests",
    note: "Minimum spends are in Turkish lira and may vary by day and season.",
    names: {
      sunbed: { name: "Sunbed", text: "For two, with an umbrella, in the rows nearest the sea." },
      cabana: { name: "Cabana", text: "For four to six, shaded, a private area with its own table." },
      vip: { name: "VIP cabana", text: "For eight to ten, front row by the sea, with its own service point." },
    },
  },
  request: {
    title: "Spot request",
    formTitle: "Sunbed / cabana request",
    submit: "Send request",
    date: "Date",
    type: "Type of spot",
    types: ["Sunbed", "Cabana", "VIP cabana", "Table only (restaurant)"],
    guests: "Guests",
    arrival: "Arrival time",
    arrivals: ["10 am–12 pm", "12 pm–3 pm", "3 pm–6 pm", "Sunset"],
    note: "Your request is confirmed on WhatsApp. The spot is not held until you get the confirmation.",
  },
  eventsPage: {
    title: "Events",
    lead: "The 2027 summer season calendar. Dates and names may change.",
    next: "Next up",
    free: "Entry: free for guests with a reservation",
  },
  menuPage: {
    title: "Menu",
    lead: "Food and drinks are served all day.",
    priceNote: "Prices are in Turkish lira and the same as at the venue.",
    ageNote: "Alcoholic drinks are for guests aged 18 and over only.",
  },
  rules: {
    title: "Rules and cancellation",
    lead: "A few short rules so everyone has an easy day.",
    items: [
      { title: "Booking confirmation", text: "Your spot is held once your request is confirmed on WhatsApp." },
      { title: "Cancellation", text: "Free cancellation up to 24 hours before." },
      { title: "Late arrival", text: "Your spot is held for 90 minutes after your arrival time." },
      { title: "Children", text: "Children under twelve may swim with an adult beside them." },
      { title: "Outside food", text: "Outside food and drinks cannot be brought in." },
      { title: "Alcohol", text: "Alcoholic drinks are for guests aged 18 and over." },
    ],
  },
  contact: { title: "Contact", lead: "Address, opening hours and directions." },
  legal: {
    prices: "Prices and minimum spends are in Turkish lira and the same as at the venue.",
    concept: "Mavra Beach Club is a concept work. The name, address and prices are examples.",
    render: "Images are representative.",
  },
};

export const content: Record<Locale, Texts> = { tr, en };
