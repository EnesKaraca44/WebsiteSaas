// Vertika Kule: tüm veri ve metinler. KONSEPT ÇALIŞMA, her bilgi örnektir.
// Yasal kurallar (plan, bölüm 9): fiyat TL, brüt ve net m² birlikte, render'larda "temsilidir".
import type { Locale } from "@/kit/locales";

export type Residence = {
  key: string;
  net: number;
  gross: number;
  price: number; // başlayan fiyat, TL
  floors: string;
};

export const residences: Residence[] = [
  { key: "loft", net: 68, gross: 84, price: 11_900_000, floors: "8–24" },
  { key: "sky", net: 112, gross: 136, price: 19_500_000, floors: "25–40" },
  { key: "penthouse", net: 186, gross: 224, price: 42_000_000, floors: "41–46" },
];

export const formatTRY = (v: number, lang: Locale) =>
  new Intl.NumberFormat(lang === "tr" ? "tr-TR" : "en-GB", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(v);

export type Texts = {
  whatsappMessage: string;
  nav: {
    items: { slug: string; label: string }[];
    cta: string;
    menu: string;
  };
  hero: { eyebrow: string; title: string; text: string; cta: string; secondary: string };
  facts: { value: string; label: string }[];
  intro: { title: string; text: string };
  residence: {
    title: string;
    lead: string;
    from: string;
    net: string;
    gross: string;
    floors: string;
    names: Record<string, { name: string; text: string }>;
    note: string;
  };
  services: {
    title: string;
    lead: string;
    items: { title: string; text: string }[];
  };
  view: {
    title: string;
    lead: string;
    floorLabel: string;
    captions: string[];
    rulerLabel: string;
  };
  contact: {
    title: string;
    lead: string;
    formTitle: string;
    submit: string;
    typeLabel: string;
    types: string[];
    budgetLabel: string;
    budgets: string[];
    dayLabel: string;
  };
  legal: { render: string; price: string; concept: string };
};

const tr: Texts = {
  whatsappMessage: "Merhaba, siteden yazıyorum. Vertika Kule için bilgi almak istiyorum.",
  nav: {
    items: [
      { slug: "rezidans", label: "Rezidans" },
      { slug: "hizmetler", label: "Hizmetler" },
      { slug: "manzara", label: "Manzara" },
      { slug: "randevu", label: "Randevu" },
    ],
    cta: "Randevu al",
    menu: "Menü",
  },
  hero: {
    eyebrow: "Levent, İstanbul · 46 kat",
    title: "Şehri yukarıdan okumak.",
    text: "46 katlı bir kulede, her katın kendine ait bir manzarası. Gece ışıkları, boğaz ve gökyüzü aynı çerçevede.",
    cta: "Rezidansı incele",
    secondary: "Randevu al",
  },
  facts: [
    { value: "46", label: "Kat" },
    { value: "212", label: "Rezidans" },
    { value: "7/24", label: "Concierge" },
    { value: "2029", label: "Teslim" },
  ],
  intro: {
    title: "Yüksekte, ama ulaşılabilir",
    text: "Vertika Kule, Levent'in iş ve yaşam hattında, metroya yürüyerek ulaşılan bir noktada yükseliyor. Her katta cepheye uygun cam yüzeyler ve geniş açıklıklar var.",
  },
  residence: {
    title: "Rezidans tipleri",
    lead: "Üç tip. Kat yükseldikçe manzara ve alan büyür.",
    from: "Başlayan fiyat",
    net: "Net",
    gross: "Brüt",
    floors: "Katlar",
    names: {
      loft: { name: "Loft", text: "Tek yatak odalı, yüksek tavanlı, açık planlı yaşam alanı." },
      sky: { name: "Sky", text: "İki yatak odalı, iki yöne açılan geniş cam cephe." },
      penthouse: { name: "Penthouse", text: "Üç yatak odalı, teraslı, tüm katı kullanan çatı katı." },
    },
    note: "Fiyatlar TL cinsinden başlangıç fiyatıdır; kat ve cepheye göre değişir. Alanlar brüt ve net olarak birlikte verilmiştir.",
  },
  services: {
    title: "Hizmetler",
    lead: "Kule yaşamını kolaylaştıran, her gün işleyen hizmetler.",
    items: [
      { title: "Concierge", text: "7/24 karşılama, paket, araç ve rezervasyon desteği." },
      { title: "Spa ve fitness", text: "Kapalı havuz, sauna ve ekipmanlı spor alanı." },
      { title: "Sky lounge", text: "Üst katta, şehri gören ortak oturma ve toplantı salonu." },
      { title: "Vale ve otopark", text: "Kapalı, güvenlikli otopark ve vale hizmeti." },
      { title: "Güvenlik", text: "Kontrollü giriş, kat bazlı kart sistemi, 7/24 izleme." },
      { title: "Çalışma alanı", text: "Sessiz çalışma ve toplantı odaları." },
    ],
  },
  view: {
    title: "Kat kat manzara",
    lead: "Sağdaki kat cetvelinden bir kat seç. Yükseldikçe şehir küçülür, gökyüzü açılır.",
    floorLabel: "Kat",
    captions: [
      "Şehrin ritmi hâlâ yakında: sokaklar ve ışıklar.",
      "Komşu kuleler gözünüzün hizasına gelir.",
      "Şehir bir harita gibi açılır, boğaz belirir.",
      "Gökyüzü ve gece ışıkları. Şehrin üstündesiniz.",
    ],
    rulerLabel: "Kat seçici",
  },
  contact: {
    title: "Randevu",
    lead: "Satış galerisini ziyaret etmek için formu doldur ya da WhatsApp'tan yaz.",
    formTitle: "Randevu talebi",
    submit: "Randevu iste",
    typeLabel: "İlgilendiğin rezidans",
    types: ["Loft", "Sky", "Penthouse"],
    budgetLabel: "Bütçe aralığı",
    budgets: ["10–20 milyon TL", "20–40 milyon TL", "40 milyon TL ve üzeri"],
    dayLabel: "Uygun gün",
  },
  legal: {
    render: "Görseller temsilidir.",
    price: "Fiyatlar TL cinsinden başlangıç fiyatıdır; kat ve cepheye göre değişir. Alanlar brüt ve net olarak birlikte verilmiştir.",
    concept: "Vertika Kule bir konsept çalışmadır. İsim, adres ve rakamlar örnektir.",
  },
};

const en: Texts = {
  whatsappMessage: "Hello, I am writing from your website. I would like information about Vertika Tower.",
  nav: {
    items: [
      { slug: "rezidans", label: "Residences" },
      { slug: "hizmetler", label: "Services" },
      { slug: "manzara", label: "Views" },
      { slug: "randevu", label: "Book a visit" },
    ],
    cta: "Book a visit",
    menu: "Menu",
  },
  hero: {
    eyebrow: "Levent, Istanbul · 46 floors",
    title: "Reading the city from above.",
    text: "A 46-storey tower where every floor has a view of its own. City lights, the Bosphorus and the sky in one frame.",
    cta: "Explore the residences",
    secondary: "Book a visit",
  },
  facts: [
    { value: "46", label: "Floors" },
    { value: "212", label: "Residences" },
    { value: "24/7", label: "Concierge" },
    { value: "2029", label: "Delivery" },
  ],
  intro: {
    title: "High up, yet easy to reach",
    text: "Vertika Tower rises on Levent's business and living axis, a walk from the metro. Every floor has glass suited to its facing and wide openings.",
  },
  residence: {
    title: "Residence types",
    lead: "Three types. The higher the floor, the larger the view and the space.",
    from: "Starting price",
    net: "Net",
    gross: "Gross",
    floors: "Floors",
    names: {
      loft: { name: "Loft", text: "One bedroom, high ceilings and an open-plan living area." },
      sky: { name: "Sky", text: "Two bedrooms and a wide glass facade opening to two sides." },
      penthouse: { name: "Penthouse", text: "Three bedrooms, a terrace, and a whole floor to yourself." },
    },
    note: "Prices are starting prices in Turkish lira and vary by floor and facing. Gross and net areas are shown together.",
  },
  services: {
    title: "Services",
    lead: "Services that make tower living easy, every day.",
    items: [
      { title: "Concierge", text: "24/7 reception, parcels, cars and booking support." },
      { title: "Spa and fitness", text: "An indoor pool, sauna and an equipped gym." },
      { title: "Sky lounge", text: "A shared lounge and meeting room high up, facing the city." },
      { title: "Valet and parking", text: "Secure indoor parking with valet service." },
      { title: "Security", text: "Controlled entry, floor-level card access, 24/7 monitoring." },
      { title: "Work space", text: "Quiet work areas and meeting rooms." },
    ],
  },
  view: {
    title: "Floor by floor",
    lead: "Choose a floor on the ruler at the right. The higher you go, the smaller the city and the wider the sky.",
    floorLabel: "Floor",
    captions: [
      "The city's rhythm is still close: streets and lights.",
      "Neighbouring towers come to eye level.",
      "The city opens like a map and the Bosphorus appears.",
      "Sky and night lights. You are above the city.",
    ],
    rulerLabel: "Floor selector",
  },
  contact: {
    title: "Book a visit",
    lead: "Fill in the form or write on WhatsApp to visit the sales gallery.",
    formTitle: "Visit request",
    submit: "Request a visit",
    typeLabel: "Residence you are interested in",
    types: ["Loft", "Sky", "Penthouse"],
    budgetLabel: "Budget range",
    budgets: ["10–20 million TRY", "20–40 million TRY", "40 million TRY and above"],
    dayLabel: "Preferred day",
  },
  legal: {
    render: "Images are representative.",
    price: "Prices are starting prices in Turkish lira and vary by floor and facing. Gross and net areas are shown together.",
    concept: "Vertika Tower is a concept work. The name, address and figures are examples.",
  },
};

export const content: Record<Locale, Texts> = { tr, en };
