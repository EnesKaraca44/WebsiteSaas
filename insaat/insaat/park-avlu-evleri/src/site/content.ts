// Park Avlu Evleri: tüm veri ve metinler. KONSEPT ÇALIŞMA, her bilgi örnektir.
// Yasal kurallar (plan, bölüm 9): fiyat TL, brüt ve net m² birlikte, render'larda "temsilidir".
import type { Locale } from "@/kit/locales";

export type Home = {
  key: string;
  net: number;
  gross: number;
  price: number; // başlayan fiyat, TL
  rooms: number;
  color: string; // kart rengi (Tailwind sınıfı)
};

export const homes: Home[] = [
  { key: "t2", net: 95, gross: 115, price: 4_350_000, rooms: 2, color: "bg-mint" },
  { key: "t3", net: 128, gross: 154, price: 5_650_000, rooms: 3, color: "bg-sky" },
  { key: "t4", net: 172, gross: 205, price: 7_900_000, rooms: 4, color: "bg-[#fde9a8]" },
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
  badges: { icon: string; label: string }[];
  homes: {
    title: string;
    lead: string;
    from: string;
    net: string;
    gross: string;
    rooms: string;
    names: Record<string, { name: string; text: string }>;
    note: string;
  };
  family: {
    title: string;
    lead: string;
    items: { icon: string; title: string; text: string }[];
    distances: { place: string; time: string }[];
    distTitle: string;
    distNote: string;
  };
  payment: {
    title: string;
    lead: string;
    type: string;
    down: string;
    term: string;
    months: string;
    downAmount: string;
    financed: string;
    monthly: string;
    price: string;
    note: string;
  };
  contact: {
    title: string;
    lead: string;
    formTitle: string;
    submit: string;
    typeLabel: string;
    types: string[];
    familyLabel: string;
    dayLabel: string;
  };
  legal: { render: string; price: string; concept: string };
};

const tr: Texts = {
  whatsappMessage: "Merhaba, siteden yazıyorum. Park Avlu Evleri hakkında bilgi almak istiyorum.",
  nav: {
    items: [
      { slug: "daireler", label: "Daireler" },
      { slug: "aileler-icin", label: "Aileler için" },
      { slug: "odeme-plani", label: "Ödeme planı" },
      { slug: "iletisim", label: "İletişim" },
    ],
    cta: "Randevu al",
    menu: "Menü",
  },
  hero: {
    eyebrow: "Nilüfer, Bursa · Aile sitesi",
    title: "Çocukların koştuğu, komşuların selam verdiği bir avlu.",
    text: "Ortasında büyük bir park olan, arabasız bir iç avlu etrafında dizilmiş evler. Okul, market ve park yürüme mesafesinde.",
    cta: "Evleri incele",
    secondary: "Randevu al",
  },
  badges: [
    { icon: "🌳", label: "Büyük iç avlu" },
    { icon: "🏫", label: "Okul 5 dk" },
    { icon: "🛡️", label: "7/24 güvenlik" },
    { icon: "🚲", label: "Araçsız avlu" },
  ],
  homes: {
    title: "Evler",
    lead: "Üç ev tipi. Hepsinde ayrı mutfak, geniş balkon ve depolama alanı var.",
    from: "Başlayan fiyat",
    net: "Net",
    gross: "Brüt",
    rooms: "oda",
    names: {
      t2: { name: "2+1", text: "Yeni evli çiftler ve küçük aileler için." },
      t3: { name: "3+1", text: "Çocuklu aileler için ayrı çocuk odalı, geniş plan." },
      t4: { name: "4+1 dubleks", text: "Kalabalık aileler için iki katlı, teraslı ev." },
    },
    note: "Fiyatlar TL cinsinden başlangıç fiyatıdır; kat ve cepheye göre değişir. Alanlar brüt ve net olarak birlikte verilmiştir.",
  },
  family: {
    title: "Aileler için",
    lead: "Günlük hayatı kolaylaştıran, çocuk dostu bir yerleşim.",
    items: [
      { icon: "🏫", title: "Okul yakın", text: "İlkokul ve anaokulu yürüyerek ulaşılabilir mesafede." },
      { icon: "🛝", title: "Oyun alanı", text: "Yaşa göre ayrılmış, gölgeli ve yumuşak zeminli parklar." },
      { icon: "🛡️", title: "Güvenlik", text: "7/24 güvenlik ve kontrollü giriş. Avlu araç trafiğine kapalı." },
      { icon: "🛒", title: "Market", text: "Sitenin içinde küçük market ve fırın." },
      { icon: "🅿️", title: "Kapalı otopark", text: "Her eve en az bir kapalı otopark yeri." },
      { icon: "🌿", title: "Sebze bahçesi", text: "Aileler için ortak, çocuklarla ekilen bahçe." },
    ],
    distTitle: "Çevre",
    distances: [
      { place: "İlkokul", time: "5 dk" },
      { place: "Anaokulu", time: "4 dk" },
      { place: "Sağlık ocağı", time: "7 dk" },
      { place: "Büyük park", time: "3 dk" },
      { place: "Tramvay durağı", time: "9 dk" },
    ],
    distNote: "Süreler yürüyerek ve yaklaşıktır.",
  },
  payment: {
    title: "Ödeme planı",
    lead: "Ev tipini, peşinatı ve vadeyi seç, aylık taksiti gör.",
    type: "Ev tipi",
    down: "Peşinat",
    term: "Vade",
    months: "ay",
    downAmount: "Peşinat tutarı",
    financed: "Taksitlendirilen tutar",
    monthly: "Aylık taksit",
    price: "Fiyat",
    note: "Örnek hesaptır, faizsiz taksit varsayılmıştır. Gerçek ödeme planı satış ofisinde belirlenir.",
  },
  contact: {
    title: "İletişim",
    lead: "Satış ofisini ziyaret etmek için formu doldur ya da WhatsApp'tan yaz.",
    formTitle: "Randevu talebi",
    submit: "Randevu iste",
    typeLabel: "İlgilendiğin ev tipi",
    types: ["2+1", "3+1", "4+1 dubleks"],
    familyLabel: "Aile büyüklüğü",
    dayLabel: "Uygun gün",
  },
  legal: {
    render: "Görseller temsilidir.",
    price: "Fiyatlar TL cinsinden başlangıç fiyatıdır; kat ve cepheye göre değişir. Alanlar brüt ve net olarak birlikte verilmiştir.",
    concept: "Park Avlu Evleri bir konsept çalışmadır. İsim, adres ve rakamlar örnektir.",
  },
};

const en: Texts = {
  whatsappMessage: "Hello, I am writing from your website. I would like information about Park Avlu Homes.",
  nav: {
    items: [
      { slug: "daireler", label: "Homes" },
      { slug: "aileler-icin", label: "For families" },
      { slug: "odeme-plani", label: "Payment plan" },
      { slug: "iletisim", label: "Contact" },
    ],
    cta: "Book a visit",
    menu: "Menu",
  },
  hero: {
    eyebrow: "Nilüfer, Bursa · A family community",
    title: "A courtyard where children run and neighbours say hello.",
    text: "Homes arranged around a car-free inner courtyard with a big park in the middle. School, shop and park are all within walking distance.",
    cta: "See the homes",
    secondary: "Book a visit",
  },
  badges: [
    { icon: "🌳", label: "Big inner courtyard" },
    { icon: "🏫", label: "School 5 min" },
    { icon: "🛡️", label: "24/7 security" },
    { icon: "🚲", label: "Car-free courtyard" },
  ],
  homes: {
    title: "The homes",
    lead: "Three home types. All have a separate kitchen, a wide balcony and storage.",
    from: "Starting price",
    net: "Net",
    gross: "Gross",
    rooms: "rooms",
    names: {
      t2: { name: "2+1", text: "For young couples and small families." },
      t3: { name: "3+1", text: "A wide plan with separate children's rooms." },
      t4: { name: "4+1 duplex", text: "A two-storey home with a terrace for larger families." },
    },
    note: "Prices are starting prices in Turkish lira and vary by floor and facing. Gross and net areas are shown together.",
  },
  family: {
    title: "For families",
    lead: "A child-friendly layout that makes daily life easier.",
    items: [
      { icon: "🏫", title: "School nearby", text: "Primary school and nursery within walking distance." },
      { icon: "🛝", title: "Play areas", text: "Shaded parks with soft ground, split by age group." },
      { icon: "🛡️", title: "Security", text: "24/7 security and controlled entry. The courtyard is closed to cars." },
      { icon: "🛒", title: "Shop", text: "A small shop and bakery inside the community." },
      { icon: "🅿️", title: "Covered parking", text: "At least one covered parking space for every home." },
      { icon: "🌿", title: "Vegetable garden", text: "A shared garden that families plant together with children." },
    ],
    distTitle: "Around the site",
    distances: [
      { place: "Primary school", time: "5 min" },
      { place: "Nursery", time: "4 min" },
      { place: "Health centre", time: "7 min" },
      { place: "Big park", time: "3 min" },
      { place: "Tram stop", time: "9 min" },
    ],
    distNote: "Times are approximate, on foot.",
  },
  payment: {
    title: "Payment plan",
    lead: "Pick the home type, the down payment and the term to see the monthly instalment.",
    type: "Home type",
    down: "Down payment",
    term: "Term",
    months: "months",
    downAmount: "Down payment amount",
    financed: "Amount in instalments",
    monthly: "Monthly instalment",
    price: "Price",
    note: "A sample calculation assuming interest-free instalments. The real payment plan is set at the sales office.",
  },
  contact: {
    title: "Contact",
    lead: "Fill in the form or write on WhatsApp to visit the sales office.",
    formTitle: "Visit request",
    submit: "Request a visit",
    typeLabel: "Home type you are interested in",
    types: ["2+1", "3+1", "4+1 duplex"],
    familyLabel: "Family size",
    dayLabel: "Preferred day",
  },
  legal: {
    render: "Images are representative.",
    price: "Prices are starting prices in Turkish lira and vary by floor and facing. Gross and net areas are shown together.",
    concept: "Park Avlu Homes is a concept work. The name, address and figures are examples.",
  },
};

export const content: Record<Locale, Texts> = { tr, en };
