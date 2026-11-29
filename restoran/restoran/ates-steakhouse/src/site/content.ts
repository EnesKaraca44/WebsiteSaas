// Ateş Steakhouse: menü verisi ve tüm metinler. KONSEPT ÇALIŞMA, her bilgi örnektir.
// Yasal kurallar (plan, bölüm 9): menüde servis, kuver veya masa ücreti ifadesi yok.
// Sitedeki fiyat işletmedekiyle aynı olmalıdır.
import type { Locale } from "@/kit/locales";

export type L = Record<Locale, string>;
export const pick = (l: L, lang: Locale) => l[lang];

export type ArtVariant =
  | "steak"
  | "wine"
  | "knife"
  | "room"
  | "fire"
  | "dessert";

// ---------- Menü (iki dilde, fiyat TL) ----------
export type MenuItem = { name: L; desc: L; price: number; signature?: boolean };
export type MenuCategory = { id: string; title: L; items: MenuItem[] };

export const menu: MenuCategory[] = [
  {
    id: "baslangic",
    title: { tr: "Başlangıçlar", en: "Starters" },
    items: [
      {
        name: { tr: "Közlenmiş patlıcan", en: "Charred aubergine" },
        desc: { tr: "Tereyağı, ceviz, kekik", en: "Butter, walnut, thyme" },
        price: 320,
      },
      {
        name: { tr: "Dana tartar", en: "Beef tartare" },
        desc: {
          tr: "Közlenmiş soğan, yumurta sarısı, kapari",
          en: "Charred onion, egg yolk, capers",
        },
        price: 520,
      },
      {
        name: { tr: "Közde ahtapot", en: "Charcoal octopus" },
        desc: { tr: "Fava, limon yağı", en: "Fava, lemon oil" },
        price: 640,
      },
    ],
  },
  {
    id: "et",
    title: { tr: "Közde et", en: "From the coals" },
    items: [
      {
        name: { tr: "Dry-aged ribeye, 400 g", en: "Dry-aged ribeye, 400 g" },
        desc: {
          tr: "45 gün olgunlaştırılmış, odun közünde",
          en: "Aged 45 days, cooked over wood embers",
        },
        price: 2450,
        signature: true,
      },
      {
        name: { tr: "Dry-aged bonfile, 250 g", en: "Dry-aged fillet, 250 g" },
        desc: {
          tr: "Tuzlu tereyağı ve kömür tuzu",
          en: "Salted butter and charcoal salt",
        },
        price: 2150,
        signature: true,
      },
      {
        name: { tr: "Kuzu pirzola", en: "Lamb chops" },
        desc: { tr: "Kekik, közlenmiş sarımsak", en: "Thyme, roasted garlic" },
        price: 1850,
      },
      {
        name: { tr: "Tomahawk, 1 kg (iki kişilik)", en: "Tomahawk, 1 kg (for two)" },
        desc: {
          tr: "Masada dilimlenir, üç sos ile",
          en: "Carved at the table, with three sauces",
        },
        price: 5900,
        signature: true,
      },
    ],
  },
  {
    id: "yan",
    title: { tr: "Yanlar", en: "Sides" },
    items: [
      {
        name: { tr: "Közlenmiş sebzeler", en: "Charred vegetables" },
        desc: { tr: "Mevsimine göre", en: "Seasonal" },
        price: 280,
      },
      {
        name: { tr: "Trüflü patates püresi", en: "Truffle mash" },
        desc: { tr: "Tereyağlı, ipeksi", en: "Buttery and silky" },
        price: 340,
      },
      {
        name: { tr: "Mevsim yeşillikleri", en: "Seasonal greens" },
        desc: { tr: "Limon ve zeytinyağı", en: "Lemon and olive oil" },
        price: 260,
      },
    ],
  },
  {
    id: "tatli",
    title: { tr: "Tatlılar", en: "Desserts" },
    items: [
      {
        name: { tr: "Közlenmiş süt kreması", en: "Charred milk custard" },
        desc: { tr: "Karamelize şeker, fındık", en: "Caramelised sugar, hazelnut" },
        price: 360,
      },
      {
        name: { tr: "Çikolata ve tuzlu karamel", en: "Chocolate and salted caramel" },
        desc: { tr: "Sıcak servis", en: "Served warm" },
        price: 380,
      },
    ],
  },
  {
    id: "icecek",
    title: { tr: "Şarap ve içecekler", en: "Wine and drinks" },
    items: [
      {
        name: { tr: "Kırmızı şarap, kadeh", en: "Red wine, glass" },
        desc: { tr: "Ege bağlarından", en: "From Aegean vineyards" },
        price: 420,
      },
      {
        name: { tr: "Beyaz şarap, kadeh", en: "White wine, glass" },
        desc: { tr: "Taze ve kuru", en: "Fresh and dry" },
        price: 380,
      },
      {
        name: { tr: "Craft bira", en: "Craft beer" },
        desc: { tr: "Şişe, 330 ml", en: "Bottle, 330 ml" },
        price: 260,
      },
      {
        name: { tr: "Ev yapımı limonata", en: "Homemade lemonade" },
        desc: { tr: "Nane ile", en: "With mint" },
        price: 180,
      },
      {
        name: { tr: "Türk kahvesi", en: "Turkish coffee" },
        desc: { tr: "Közde pişirilir", en: "Brewed on the embers" },
        price: 140,
      },
    ],
  },
];

export const formatTRY = (v: number, lang: Locale) =>
  new Intl.NumberFormat(lang === "tr" ? "tr-TR" : "en-GB", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(v);

// ---------- Metinler ----------
export type Texts = {
  nav: {
    menu: string;
    reservation: string;
    story: string;
    events: string;
    gallery: string;
    contact: string;
    cta: string;
    open: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    text: string;
    cta: string;
    secondary: string;
  };
  facts: { value: string; label: string }[];
  story: { title: string; paragraphs: string[] };
  highlights: { title: string; lead: string; all: string };
  atmosphere: { title: string; items: { caption: string; variant: ArtVariant }[] };
  press: { title: string; note: string; items: string[] };
  menuPage: {
    title: string;
    lead: string;
    qrTitle: string;
    qrText: string;
    price: string;
    ageNote: string;
    signature: string;
  };
  reservation: {
    title: string;
    lead: string;
    formTitle: string;
    submit: string;
    date: string;
    time: string;
    people: string;
    note: string;
    times: string[];
    rulesTitle: string;
    rules: { title: string; text: string }[];
    groupNote: string;
  };
  storyPage: {
    title: string;
    lead: string;
    chefTitle: string;
    chefName: string;
    chefRole: string;
    chefText: string;
    chefNote: string;
    values: { title: string; text: string }[];
  };
  events: {
    title: string;
    lead: string;
    types: { title: string; text: string }[];
    formTitle: string;
    submit: string;
    occasion: string;
    occasions: string[];
    people: string;
    budget: string;
    budgets: string[];
  };
  gallery: { title: string; lead: string; items: { caption: string; variant: ArtVariant }[] };
  contact: { title: string; lead: string };
  legal: { prices: string; concept: string; representative: string };
};

const tr: Texts = {
  nav: {
    menu: "Menü",
    reservation: "Rezervasyon",
    story: "Hikâyemiz",
    events: "Özel davetler",
    gallery: "Galeri",
    contact: "İletişim",
    cta: "Masa ayırt",
    open: "Menü",
  },
  hero: {
    eyebrow: "Karaköy, İstanbul · Salı–Pazar 18:00'den itibaren",
    title: "Közün ritmi.",
    text: "Kuru olgunlaştırılmış dana, odun közünde. Az masa, sabırlı bir mutfak, yavaş geçen bir akşam.",
    cta: "Masa ayırt",
    secondary: "Menüye bak",
  },
  facts: [
    { value: "45 gün", label: "Kuru olgunlaştırma" },
    { value: "Odun közü", label: "Tek ocak, tek ateş" },
    { value: "32 kişi", label: "Küçük salon" },
  ],
  story: {
    title: "Ateş acele etmez",
    paragraphs: [
      "Mutfağımızın tek ısı kaynağı odun közü. Et, ocağa girmeden önce haftalarca dinlenir; ocakta ise yalnızca ihtiyacı kadar kalır.",
      "Salon küçük, ışık alçak. Gürültüsüz bir akşam için tasarladık.",
    ],
  },
  highlights: {
    title: "İmza tabaklar",
    lead: "Her akşam közde pişen üç klasik.",
    all: "Tüm menü",
  },
  atmosphere: {
    title: "Atmosfer",
    items: [
      { caption: "Köz", variant: "fire" },
      { caption: "Salon", variant: "room" },
      { caption: "Ribeye", variant: "steak" },
      { caption: "Şarap", variant: "wine" },
      { caption: "Kesim", variant: "knife" },
    ],
  },
  press: {
    title: "Basında ve ödüller",
    note: "Örnek yayın adlarıdır, gerçek müşteride gerçek kaynaklar yazılır.",
    items: ["Lezzet Notları, 2026", "Sofra Rehberi, 2026", "Şehir Mutfağı Ödülleri, finalist"],
  },
  menuPage: {
    title: "Menü",
    lead: "Menü mevsime göre değişir. Fiyatlar restorandaki fiyatlarla aynıdır.",
    qrTitle: "QR menü",
    qrText: "Masada telefonundan okut, bu menü açılsın.",
    price: "Fiyatlar TL cinsindendir.",
    ageNote: "Alkollü içecekler yalnızca 18 yaş üzeri içindir.",
    signature: "İmza",
  },
  reservation: {
    title: "Rezervasyon",
    lead: "Talebini ilet, restoran onaylasın. Onay WhatsApp veya e-posta ile gelir.",
    formTitle: "Masa talebi",
    submit: "Talep gönder",
    date: "Tarih",
    time: "Saat",
    people: "Kişi sayısı",
    note: "Bu bir talep formudur. Rezervasyon, restoran onayladığında kesinleşir.",
    times: ["18:00", "19:00", "20:00", "21:00", "22:00"],
    rulesTitle: "Rezervasyon kuralları",
    rules: [
      { title: "Gecikme", text: "Masan 15 dakika boyunca tutulur." },
      { title: "İptal", text: "İptal veya değişiklik için en az 4 saat önce haber ver." },
      { title: "Kıyafet", text: "Şık ve rahat (smart casual)." },
    ],
    groupNote: "8 kişi ve üzeri için özel davet formunu kullan.",
  },
  storyPage: {
    title: "Hikâyemiz",
    lead: "Bir ocak, bir ateş ve acele etmeyen bir mutfak.",
    chefTitle: "Şef",
    chefName: "Şef Murat Kaya",
    chefRole: "Mutfak şefi",
    chefText:
      "Ateşle pişirmeyi ailesinden öğrendi. Menüyü kısa tutar: az şey, ama iyi.",
    chefNote: "Örnek profil. Gerçek restoranda şef fotoğrafı ve özgeçmişi eklenir.",
    values: [
      { title: "Az masa", text: "Her masaya zaman ve dikkat kalsın diye salonu küçük tuttuk." },
      { title: "Mevsim", text: "Garnitürler mevsime göre değişir, et her zaman aynı özenle." },
      { title: "Sabır", text: "Olgunlaştırma, dinlendirme, közleme. Hiçbiri acele edilmez." },
    ],
  },
  events: {
    title: "Özel davetler",
    lead: "Doğum günü, şirket yemeği ya da tüm salonu kapatma.",
    types: [
      { title: "Doğum günü ve kutlama", text: "Masaya özel menü ve düzen." },
      { title: "Şirket yemeği", text: "Sessiz salon, kısa konuşmalara uygun düzen." },
      { title: "Salonu kapatma", text: "32 kişiye kadar tüm salon sana ait." },
    ],
    formTitle: "Davet talebi",
    submit: "Talep gönder",
    occasion: "Davet türü",
    occasions: ["Doğum günü", "Şirket yemeği", "Salonu kapatma", "Diğer"],
    people: "Kişi sayısı",
    budget: "Kişi başı bütçe",
    budgets: ["3.000–4.500 TL", "4.500–6.500 TL", "6.500 TL ve üzeri"],
  },
  gallery: {
    title: "Galeri",
    lead: "Akşamdan kareler.",
    items: [
      { caption: "Odun közü", variant: "fire" },
      { caption: "Ana salon", variant: "room" },
      { caption: "Ribeye", variant: "steak" },
      { caption: "Kadeh", variant: "wine" },
      { caption: "Kesim anı", variant: "knife" },
      { caption: "Tatlı", variant: "dessert" },
    ],
  },
  contact: { title: "İletişim", lead: "Adres, saatler ve yol tarifi." },
  legal: {
    prices: "Fiyatlar TL cinsindendir ve restorandaki fiyatlarla aynıdır.",
    concept: "Ateş Steakhouse bir konsept çalışmadır. İsim, adres ve fiyatlar örnektir.",
    representative: "Görseller temsilidir.",
  },
};

const en: Texts = {
  nav: {
    menu: "Menu",
    reservation: "Reservations",
    story: "Our story",
    events: "Private events",
    gallery: "Gallery",
    contact: "Contact",
    cta: "Book a table",
    open: "Menu",
  },
  hero: {
    eyebrow: "Karaköy, Istanbul · Tuesday–Sunday from 6 pm",
    title: "The rhythm of embers.",
    text: "Dry-aged beef over wood embers. Few tables, a patient kitchen, a slow evening.",
    cta: "Book a table",
    secondary: "See the menu",
  },
  facts: [
    { value: "45 days", label: "Dry ageing" },
    { value: "Wood embers", label: "One hearth, one fire" },
    { value: "32 guests", label: "A small room" },
  ],
  story: {
    title: "Fire does not hurry",
    paragraphs: [
      "The only heat in our kitchen is wood embers. The meat rests for weeks before it reaches the hearth, and stays there only as long as it needs.",
      "The room is small and the light is low. We designed it for a quiet evening.",
    ],
  },
  highlights: {
    title: "Signature plates",
    lead: "Three classics cooked on the embers every night.",
    all: "Full menu",
  },
  atmosphere: {
    title: "Atmosphere",
    items: [
      { caption: "Embers", variant: "fire" },
      { caption: "The room", variant: "room" },
      { caption: "Ribeye", variant: "steak" },
      { caption: "Wine", variant: "wine" },
      { caption: "Carving", variant: "knife" },
    ],
  },
  press: {
    title: "Press and awards",
    note: "Sample publication names. A real client lists real sources.",
    items: ["Taste Notes, 2026", "Table Guide, 2026", "City Kitchen Awards, finalist"],
  },
  menuPage: {
    title: "Menu",
    lead: "The menu changes with the season. Prices are the same as in the restaurant.",
    qrTitle: "QR menu",
    qrText: "Scan it at your table to open this menu on your phone.",
    price: "Prices are in Turkish lira.",
    ageNote: "Alcoholic drinks are for guests aged 18 and over only.",
    signature: "Signature",
  },
  reservation: {
    title: "Reservations",
    lead: "Send your request and the restaurant will confirm. Confirmation comes by WhatsApp or email.",
    formTitle: "Table request",
    submit: "Send request",
    date: "Date",
    time: "Time",
    people: "Guests",
    note: "This is a request form. The booking is confirmed when the restaurant approves it.",
    times: ["18:00", "19:00", "20:00", "21:00", "22:00"],
    rulesTitle: "Booking rules",
    rules: [
      { title: "Late arrival", text: "We hold your table for 15 minutes." },
      { title: "Cancellation", text: "Please tell us at least 4 hours ahead to cancel or change." },
      { title: "Dress code", text: "Smart casual." },
    ],
    groupNote: "For 8 guests or more, please use the private event form.",
  },
  storyPage: {
    title: "Our story",
    lead: "One hearth, one fire and a kitchen that does not hurry.",
    chefTitle: "The chef",
    chefName: "Chef Murat Kaya",
    chefRole: "Head chef",
    chefText:
      "He learned to cook with fire from his family. He keeps the menu short: a few things, done well.",
    chefNote: "Sample profile. A real restaurant adds the chef's photo and background.",
    values: [
      { title: "Few tables", text: "We kept the room small so every table gets time and attention." },
      { title: "Season", text: "Sides change with the season. The meat always gets the same care." },
      { title: "Patience", text: "Ageing, resting, charring. None of it is rushed." },
    ],
  },
  events: {
    title: "Private events",
    lead: "A birthday, a company dinner, or the whole room to yourselves.",
    types: [
      { title: "Birthdays and celebrations", text: "A set menu and layout made for your table." },
      { title: "Company dinners", text: "A quiet room that suits short speeches." },
      { title: "Full room hire", text: "The whole room for up to 32 guests." },
    ],
    formTitle: "Event request",
    submit: "Send request",
    occasion: "Type of event",
    occasions: ["Birthday", "Company dinner", "Full room hire", "Other"],
    people: "Guests",
    budget: "Budget per guest",
    budgets: ["3,000–4,500 TRY", "4,500–6,500 TRY", "6,500 TRY and above"],
  },
  gallery: {
    title: "Gallery",
    lead: "Moments from an evening.",
    items: [
      { caption: "Wood embers", variant: "fire" },
      { caption: "Main room", variant: "room" },
      { caption: "Ribeye", variant: "steak" },
      { caption: "A glass", variant: "wine" },
      { caption: "Carving", variant: "knife" },
      { caption: "Dessert", variant: "dessert" },
    ],
  },
  contact: { title: "Contact", lead: "Address, opening hours and directions." },
  legal: {
    prices: "Prices are in Turkish lira and are the same as in the restaurant.",
    concept: "Ateş Steakhouse is a concept work. The name, address and prices are examples.",
    representative: "Images are representative.",
  },
};

export const content: Record<Locale, Texts> = { tr, en };
