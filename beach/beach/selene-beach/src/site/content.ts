// Selene Beach: veri ve tüm metinler. KONSEPT ÇALIŞMA, her bilgi örnektir.
// Yasal kurallar (plan, bölüm 9): menüde servis, kuver veya masa ücreti ifadesi yok;
// sitedeki fiyat işletmedekiyle aynı olmalıdır.
import type { Locale } from "@/kit/locales";

export type L = Record<Locale, string>;
export type ArtVariant = "fire" | "cocktail" | "dj" | "table" | "sea";

export const events: { date: string; title: L; act: string; time: string }[] = [
  { date: "2027-06-19", title: { tr: "Açılış gecesi", en: "Opening night" }, act: "Mira Okay", time: "20:00" },
  { date: "2027-07-03", title: { tr: "Ateş ve deniz", en: "Fire and sea" }, act: "DJ Kuzey", time: "21:00" },
  { date: "2027-07-17", title: { tr: "Dolunay seti", en: "Full moon set" }, act: "Selin & Arda", time: "21:30" },
  { date: "2027-07-31", title: { tr: "Beyaz gece", en: "White night" }, act: "DJ Mira", time: "21:00" },
  { date: "2027-08-14", title: { tr: "Canlı perküsyon", en: "Live percussion" }, act: "Toprak Ritim", time: "20:30" },
  { date: "2027-09-04", title: { tr: "Sezon kapanışı", en: "Season closing" }, act: "Konuk DJ", time: "21:00" },
];

export type MenuItem = { name: L; note?: L; price: number };
export type MenuCategory = { id: string; title: L; items: MenuItem[] };

export const menu: MenuCategory[] = [
  {
    id: "kokteyl",
    title: { tr: "İmza kokteyller", en: "Signature cocktails" },
    items: [
      { name: { tr: "Selene", en: "Selene" }, note: { tr: "Mezcal, nar, kırmızı biber", en: "Mezcal, pomegranate, red pepper" }, price: 560 },
      { name: { tr: "Gün batımı", en: "Sunset" }, note: { tr: "Rom, mango, lime", en: "Rum, mango, lime" }, price: 520 },
      { name: { tr: "Ateş çukuru", en: "Fire pit" }, note: { tr: "Viski, dumanlı şeker", en: "Whisky, smoked sugar" }, price: 580 },
      { name: { tr: "Deniz tuzu", en: "Sea salt" }, note: { tr: "Cin, hıyar, deniz tuzu", en: "Gin, cucumber, sea salt" }, price: 520 },
    ],
  },
  {
    id: "klasik",
    title: { tr: "Klasikler", en: "Classics" },
    items: [
      { name: { tr: "Negroni", en: "Negroni" }, price: 520 },
      { name: { tr: "Old fashioned", en: "Old fashioned" }, price: 540 },
      { name: { tr: "Espresso martini", en: "Espresso martini" }, price: 520 },
    ],
  },
  {
    id: "atistirmalik",
    title: { tr: "Paylaşmalık", en: "To share" },
    items: [
      { name: { tr: "Meze tabağı", en: "Meze plate" }, price: 540 },
      { name: { tr: "Karides ve limon", en: "Prawns and lemon" }, price: 680 },
      { name: { tr: "Peynir tahtası", en: "Cheese board" }, price: 620 },
      { name: { tr: "Közlenmiş sebze", en: "Charred vegetables" }, price: 360 },
    ],
  },
  {
    id: "alkolsuz",
    title: { tr: "Alkolsüz", en: "Alcohol-free" },
    items: [
      { name: { tr: "Karpuz ve nane", en: "Watermelon and mint" }, price: 280 },
      { name: { tr: "Zencefilli limonata", en: "Ginger lemonade" }, price: 260 },
      { name: { tr: "Soda", en: "Soda" }, price: 90 },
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
  nav: { items: { slug: string; label: string }[]; cta: string; menu: string; close: string };
  hero: { eyebrow: string; title: string; text: string; cta: string; secondary: string };
  facts: { value: string; label: string }[];
  eventsPage: { title: string; lead: string; next: string; doors: string };
  tables: {
    title: string;
    lead: string;
    formTitle: string;
    submit: string;
    date: string;
    time: string;
    times: string[];
    guests: string;
    area: string;
    areas: string[];
    note: string;
    areaCards: { title: string; text: string }[];
  };
  menuPage: { title: string; lead: string; priceNote: string; ageNote: string };
  contact: { title: string; lead: string };
  legal: { prices: string; concept: string; render: string };
};

const tr: Texts = {
  whatsappMessage: "Merhaba, siteden yazıyorum. Selene Beach için masa ayırtmak istiyorum.",
  nav: {
    items: [
      { slug: "etkinlikler", label: "Etkinlikler" },
      { slug: "masa", label: "Masa ayırt" },
      { slug: "menu", label: "Menü ve kokteyller" },
      { slug: "iletisim", label: "İletişim" },
    ],
    cta: "Masa ayırt",
    menu: "Menü",
    close: "Kapat",
  },
  hero: {
    eyebrow: "Yalıkavak, Bodrum · 16:00'dan gece yarısına",
    title: "Gün batımından sonra.",
    text: "Kor kâselerin, kandillerin ve denizin yanında bir akşam. Önce gün batımı, sonra müzik.",
    cta: "Masa ayırt",
    secondary: "Etkinlikler",
  },
  facts: [
    { value: "16:00", label: "Kapılar açılır" },
    { value: "Gün batımı", label: "İlk set" },
    { value: "24:00", label: "Son sipariş" },
  ],
  eventsPage: {
    title: "Etkinlikler",
    lead: "2027 yaz sezonu. Tarihler ve isimler değişebilir.",
    next: "Sıradaki",
    doors: "Saat",
  },
  tables: {
    title: "Masa ayırt",
    lead: "Üç alan: deniz kenarı, ateş çukuru ve bar. Talebin WhatsApp'tan onaylanır.",
    formTitle: "Masa talebi",
    submit: "Talep gönder",
    date: "Tarih",
    time: "Saat",
    times: ["16:00", "18:00", "19:30", "21:00", "22:30"],
    guests: "Kişi sayısı",
    area: "Alan",
    areas: ["Deniz kenarı masa", "Ateş çukuru lounge", "Bar"],
    note: "Bu bir talep formudur. Rezervasyon, onay mesajı geldiğinde kesinleşir.",
    areaCards: [
      { title: "Deniz kenarı", text: "Suya en yakın masalar. Gün batımını en iyi buradan izlersin." },
      { title: "Ateş çukuru", text: "Kor kâselerin etrafında alçak koltuklar, akşam serinliğinde sıcak köşe." },
      { title: "Bar", text: "Barmenin karşısında, kokteylin hazırlanışını izleyerek." },
    ],
  },
  menuPage: {
    title: "Menü ve kokteyller",
    lead: "Kokteyller tek tek hazırlanır, paylaşmalıklar mutfaktan çıkar çıkmaz servis edilir.",
    priceNote: "Fiyatlar TL cinsindendir ve işletmedeki fiyatlarla aynıdır.",
    ageNote: "Alkollü içecekler yalnızca 18 yaş üzeri içindir.",
  },
  contact: { title: "İletişim", lead: "Adres, saatler ve yol tarifi." },
  legal: {
    prices: "Fiyatlar TL cinsindendir ve işletmedekilerle aynıdır.",
    concept: "Selene Beach bir konsept çalışmadır. İsim, adres ve fiyatlar örnektir.",
    render: "Görseller temsilidir.",
  },
};

const en: Texts = {
  whatsappMessage: "Hello, I am writing from your website. I would like to reserve a table at Selene Beach.",
  nav: {
    items: [
      { slug: "etkinlikler", label: "Events" },
      { slug: "masa", label: "Book a table" },
      { slug: "menu", label: "Menu and cocktails" },
      { slug: "iletisim", label: "Contact" },
    ],
    cta: "Book a table",
    menu: "Menu",
    close: "Close",
  },
  hero: {
    eyebrow: "Yalıkavak, Bodrum · From 4 pm to midnight",
    title: "After the sunset.",
    text: "An evening beside fire bowls, lanterns and the sea. First the sunset, then the music.",
    cta: "Book a table",
    secondary: "Events",
  },
  facts: [
    { value: "4 pm", label: "Doors open" },
    { value: "Sunset", label: "First set" },
    { value: "12 am", label: "Last orders" },
  ],
  eventsPage: {
    title: "Events",
    lead: "The 2027 summer season. Dates and names may change.",
    next: "Next up",
    doors: "Time",
  },
  tables: {
    title: "Book a table",
    lead: "Three areas: the shoreline, the fire pit and the bar. Your request is confirmed on WhatsApp.",
    formTitle: "Table request",
    submit: "Send request",
    date: "Date",
    time: "Time",
    times: ["4 pm", "6 pm", "7:30 pm", "9 pm", "10:30 pm"],
    guests: "Guests",
    area: "Area",
    areas: ["Shoreline table", "Fire pit lounge", "Bar"],
    note: "This is a request form. The booking is confirmed when the confirmation message arrives.",
    areaCards: [
      { title: "Shoreline", text: "The tables closest to the water. The best place to watch the sunset." },
      { title: "Fire pit", text: "Low seats around the fire bowls, a warm corner in the evening chill." },
      { title: "The bar", text: "Across from the bartender, watching each cocktail being made." },
    ],
  },
  menuPage: {
    title: "Menu and cocktails",
    lead: "Cocktails are made one at a time, and plates to share are served as they leave the kitchen.",
    priceNote: "Prices are in Turkish lira and the same as at the venue.",
    ageNote: "Alcoholic drinks are for guests aged 18 and over only.",
  },
  contact: { title: "Contact", lead: "Address, opening hours and directions." },
  legal: {
    prices: "Prices are in Turkish lira and the same as at the venue.",
    concept: "Selene Beach is a concept work. The name, address and prices are examples.",
    render: "Images are representative.",
  },
};

export const content: Record<Locale, Texts> = { tr, en };
