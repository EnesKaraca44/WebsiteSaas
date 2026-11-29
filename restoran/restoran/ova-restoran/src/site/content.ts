// Ova: tadım menüsü ve tüm metinler. KONSEPT ÇALIŞMA, her bilgi örnektir.
// Yasal kurallar (plan, bölüm 9): menüde servis, kuver veya masa ücreti ifadesi yok;
// sitedeki fiyat işletmedekiyle aynı olmalıdır.
import type { Locale } from "@/kit/locales";

export type L = Record<Locale, string>;

export const courses: { name: L; desc: L }[] = [
  {
    name: { tr: "Ekmek ve tereyağı", en: "Bread and butter" },
    desc: { tr: "Mayalı ekmek, kaymaktan çırpılmış tereyağı.", en: "Sourdough, butter whipped from cream." },
  },
  {
    name: { tr: "Çiğ levrek", en: "Raw sea bass" },
    desc: { tr: "Limon kabuğu, kereviz, taze zeytinyağı.", en: "Lemon zest, celeriac, fresh olive oil." },
  },
  {
    name: { tr: "Közlenmiş pancar", en: "Roasted beetroot" },
    desc: { tr: "Keçi peyniri, ceviz, kırmızı üzüm sirkesi.", en: "Goat's cheese, walnut, red grape vinegar." },
  },
  {
    name: { tr: "Mantar çorbası", en: "Mushroom broth" },
    desc: { tr: "Berrak, uzun demlenmiş, ince dilimlenmiş mantar.", en: "Clear, slow-brewed, with thinly sliced mushroom." },
  },
  {
    name: { tr: "Kuzu bonfile", en: "Lamb fillet" },
    desc: { tr: "Ege otları, nohut püresi, kısa sos.", en: "Aegean herbs, chickpea purée, short jus." },
  },
  {
    name: { tr: "Yoğurt sorbesi", en: "Yoghurt sorbet" },
    desc: { tr: "Nar, nane, bal.", en: "Pomegranate, mint, honey." },
  },
  {
    name: { tr: "Bitter çikolata", en: "Dark chocolate" },
    desc: { tr: "Tuzlu fındık, zeytinyağı, deniz tuzu.", en: "Salted hazelnut, olive oil, sea salt." },
  },
];

export const prices = { seven: 4800, five: 3600, wine: 2400 };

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
  intro: string;
  menu: {
    title: string;
    lead: string;
    course: string;
    options: { label: string; note: string; price: number }[];
    wineNote: string;
    veg: string;
    ageNote: string;
    priceNote: string;
    preview: string;
    all: string;
  };
  chef: {
    title: string;
    lead: string;
    name: string;
    role: string;
    text: string;
    note: string;
    principles: { title: string; text: string }[];
  };
  reservation: {
    title: string;
    lead: string;
    formTitle: string;
    submit: string;
    date: string;
    time: string;
    times: string[];
    people: string;
    menuLabel: string;
    menuOptions: string[];
    notes: string;
    rulesTitle: string;
    rules: string[];
    note: string;
  };
  contact: { title: string; lead: string };
  legal: { prices: string; concept: string; render: string };
  // Fotoğrafların alternatif metinleri (ekran okuyucular için)
  photos: { dishes: [string, string, string]; plating: string; seafood: string; table: string };
};

const tr: Texts = {
  whatsappMessage: "Merhaba, siteden yazıyorum. Ova için rezervasyon yapmak istiyorum.",
  nav: {
    items: [
      { slug: "tadim-menusu", label: "Tadım menüsü" },
      { slug: "sef", label: "Şef ve mutfak" },
      { slug: "rezervasyon", label: "Rezervasyon" },
      { slug: "iletisim", label: "İletişim" },
    ],
    cta: "Rezervasyon",
    menu: "Menü",
  },
  hero: {
    eyebrow: "Cihangir, İstanbul",
    title: "Sessiz bir akşam, yedi kurs.",
    text: "Gün ışığı alan küçük bir salon. Mevsimin ürünleri, sade tabaklar, acelesiz bir tempo.",
    cta: "Rezervasyon yap",
  },
  intro:
    "Ova'da menü tek: mevsime göre değişen bir tadım menüsü. Az malzeme, çok dikkat. Her kurs, bir öncekinin bıraktığı yerden devam eder.",
  menu: {
    title: "Tadım menüsü",
    lead: "Menü mevsime göre değişir. Aşağıdaki liste bu ayın menüsüdür.",
    course: "Kurs",
    options: [
      { label: "Yedi kurs", note: "Tam tadım menüsü", price: prices.seven },
      { label: "Beş kurs", note: "Kısa tadım menüsü", price: prices.five },
      { label: "Şarap eşliği", note: "Her kursa uygun kadehler", price: prices.wine },
    ],
    wineNote: "Şarap eşliği, menü fiyatına eklenir.",
    veg: "Vejetaryen ve glütensiz seçenekler için rezervasyonda belirt.",
    ageNote: "Alkollü içecekler yalnızca 18 yaş üzeri içindir.",
    priceNote: "Fiyatlar kişi başı, TL cinsindendir ve restorandaki fiyatlarla aynıdır.",
    preview: "Bu ayın menüsünden",
    all: "Tüm menü",
  },
  chef: {
    title: "Şef ve mutfak",
    lead: "Küçük bir mutfak, tek bir menü, az sayıda masa.",
    name: "Şef Defne Aral",
    role: "Mutfak şefi",
    text: "Üç yıl boyunca Ege'deki küçük üreticilerle çalıştı. Menüyü her sabah gelen ürüne göre son kez ayarlar.",
    note: "Örnek profil. Gerçek restoranda şef fotoğrafı ve özgeçmişi eklenir.",
    principles: [
      { title: "Az malzeme", text: "Bir tabakta üç dört lezzet. Fazlası gürültü olur." },
      { title: "Yakın üretici", text: "Sebze, balık ve süt ürünleri küçük üreticilerden gelir." },
      { title: "Sessiz salon", text: "Yirmi koltuk, yumuşak ışık, fısıltıyla konuşulabilen bir ortam." },
    ],
  },
  reservation: {
    title: "Rezervasyon",
    lead: "Talebini ilet, restoran onaylasın. Onay WhatsApp veya e-posta ile gelir.",
    formTitle: "Masa talebi",
    submit: "Talep gönder",
    date: "Tarih",
    time: "Saat",
    times: ["12:30", "19:00", "19:30", "20:00", "20:30", "21:00"],
    people: "Kişi sayısı",
    menuLabel: "Menü",
    menuOptions: ["Yedi kurs", "Beş kurs", "Yedi kurs + şarap eşliği"],
    notes: "Alerji, diyet ya da özel gün notu",
    rulesTitle: "Rezervasyon kuralları",
    rules: [
      "Masan 15 dakika boyunca tutulur.",
      "İptal veya değişiklik için en az 24 saat önce haber ver.",
      "Tadım menüsü bütün masa için aynı seçilir.",
    ],
    note: "Bu bir talep formudur. Rezervasyon, restoran onayladığında kesinleşir.",
  },
  contact: { title: "İletişim", lead: "Adres, saatler ve yol tarifi." },
  legal: {
    prices: "Fiyatlar kişi başı, TL cinsindendir ve restorandaki fiyatlarla aynıdır.",
    concept: "Ova bir konsept çalışmadır. İsim, adres ve fiyatlar örnektir.",
    render: "Görseller temsilidir.",
  },
  photos: {
    dishes: ["Sade beyaz tabakta yeşillikli kurs", "Derin tabakta sebzeli başlangıç", "Kremalı tatlı kursu"],
    plating: "Servisten önce tabağa son dokunuş",
    seafood: "Karidesli kurs, dokulu beyaz tabakta",
    table: "Servise hazır masa",
  },
};

const en: Texts = {
  whatsappMessage: "Hello, I am writing from your website. I would like to book a table at Ova.",
  nav: {
    items: [
      { slug: "tadim-menusu", label: "Tasting menu" },
      { slug: "sef", label: "Chef and kitchen" },
      { slug: "rezervasyon", label: "Reservations" },
      { slug: "iletisim", label: "Contact" },
    ],
    cta: "Reservations",
    menu: "Menu",
  },
  hero: {
    eyebrow: "Cihangir, Istanbul",
    title: "A quiet evening, seven courses.",
    text: "A small room that takes in daylight. Seasonal produce, simple plates, an unhurried pace.",
    cta: "Make a reservation",
  },
  intro:
    "At Ova there is one menu: a tasting menu that changes with the season. Few ingredients, close attention. Each course picks up where the last one left off.",
  menu: {
    title: "Tasting menu",
    lead: "The menu changes with the season. The list below is this month's menu.",
    course: "Course",
    options: [
      { label: "Seven courses", note: "The full tasting menu", price: prices.seven },
      { label: "Five courses", note: "The shorter tasting menu", price: prices.five },
      { label: "Wine pairing", note: "A glass chosen for each course", price: prices.wine },
    ],
    wineNote: "The wine pairing is added to the menu price.",
    veg: "For vegetarian and gluten-free options, mention it when you book.",
    ageNote: "Alcoholic drinks are for guests aged 18 and over only.",
    priceNote: "Prices are per person, in Turkish lira, and the same as in the restaurant.",
    preview: "From this month's menu",
    all: "Full menu",
  },
  chef: {
    title: "Chef and kitchen",
    lead: "A small kitchen, a single menu, a handful of tables.",
    name: "Chef Defne Aral",
    role: "Head chef",
    text: "She spent three years working with small Aegean producers. She makes the last adjustments to the menu each morning, based on what arrives.",
    note: "Sample profile. A real restaurant adds the chef's photo and background.",
    principles: [
      { title: "Few ingredients", text: "Three or four flavours on a plate. More than that is noise." },
      { title: "Close producers", text: "Vegetables, fish and dairy come from small producers." },
      { title: "A quiet room", text: "Twenty seats, soft light, a place where you can talk in whispers." },
    ],
  },
  reservation: {
    title: "Reservations",
    lead: "Send your request and the restaurant will confirm. Confirmation comes by WhatsApp or email.",
    formTitle: "Table request",
    submit: "Send request",
    date: "Date",
    time: "Time",
    times: ["12:30", "19:00", "19:30", "20:00", "20:30", "21:00"],
    people: "Guests",
    menuLabel: "Menu",
    menuOptions: ["Seven courses", "Five courses", "Seven courses + wine pairing"],
    notes: "Allergies, diet or a special occasion",
    rulesTitle: "Booking rules",
    rules: [
      "We hold your table for 15 minutes.",
      "Please tell us at least 24 hours ahead to cancel or change.",
      "The whole table chooses the same tasting menu.",
    ],
    note: "This is a request form. The booking is confirmed when the restaurant approves it.",
  },
  contact: { title: "Contact", lead: "Address, opening hours and directions." },
  legal: {
    prices: "Prices are per person, in Turkish lira, and the same as in the restaurant.",
    concept: "Ova is a concept work. The name, address and prices are examples.",
    render: "Images are representative.",
  },
  photos: {
    dishes: ["A course of greens on a plain white plate", "A vegetable starter in a deep plate", "A creamy dessert course"],
    plating: "The final touch on a plate before service",
    seafood: "A prawn course on a textured white plate",
    table: "A table set for service",
  },
};

export const content: Record<Locale, Texts> = { tr, en };
