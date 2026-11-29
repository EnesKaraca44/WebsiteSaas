// Nara Residence: tüm veri ve metinler. KONSEPT ÇALIŞMA, her bilgi örnektir.
// Yasal kurallar (plan, bölüm 9): fiyat TL, brüt ve net m² birlikte, render'larda "temsilidir".
import type { Locale } from "@/kit/locales";

export type UnitType = "1+1" | "2+1" | "3+1";
export type UnitStatus = "available" | "reserved" | "sold";
export type RoomKey =
  | "living"
  | "kitchen"
  | "bath"
  | "bed1"
  | "bed2"
  | "bed3"
  | "hall";
export type ArtVariant =
  | "pool"
  | "garden"
  | "sea"
  | "building"
  | "interior"
  | "path"
  | "gym"
  | "play";

// ---------- Paylaşılan veri (iki dilde aynı) ----------

export const unitTypes: Record<
  UnitType,
  {
    net: number;
    gross: number;
    balcony: number;
    price: number; // başlayan fiyat, TL
    rooms: Partial<Record<RoomKey, number>>;
    pdf: string;
  }
> = {
  "1+1": {
    net: 62,
    gross: 78,
    balcony: 8,
    price: 6_450_000,
    rooms: { living: 26, kitchen: 9, bath: 5, bed1: 15 },
    pdf: "/pdf/nara-1plus1.pdf",
  },
  "2+1": {
    net: 98,
    gross: 118,
    balcony: 14,
    price: 9_800_000,
    rooms: { living: 32, kitchen: 12, bath: 6, bed1: 17, bed2: 14, hall: 8 },
    pdf: "/pdf/nara-2plus1.pdf",
  },
  "3+1": {
    net: 142,
    gross: 170,
    balcony: 18,
    price: 14_200_000,
    rooms: {
      living: 40,
      kitchen: 15,
      bath: 8,
      bed1: 20,
      bed2: 17,
      bed3: 15,
      hall: 12,
    },
    pdf: "/pdf/nara-3plus1.pdf",
  },
};

export type Unit = {
  id: string;
  block: "A" | "B";
  floor: number; // 0 = zemin
  col: number;
  type: UnitType;
  price: number;
  status: UnitStatus;
};

// Her blokta 3 kat x 4 daire. Aşağıdan yukarı.
const layout: UnitType[][] = [
  ["1+1", "2+1", "2+1", "1+1"],
  ["2+1", "3+1", "3+1", "2+1"],
  ["3+1", "3+1", "3+1", "3+1"],
];

function statusFor(blockIndex: number, floor: number, col: number): UnitStatus {
  const n = (blockIndex * 5 + floor * 4 + col * 3) % 7;
  if (n === 0 || n === 3) return "sold";
  if (n === 5) return "reserved";
  return "available";
}

export const units: Unit[] = (["A", "B"] as const).flatMap((block, bi) =>
  layout.flatMap((row, floor) =>
    row.map((type, col) => ({
      id: `${block}-${floor + 1}-${col + 1}`,
      block,
      floor,
      col,
      type,
      // Üst katlar %3 daha pahalı. Binlik yuvarlama.
      price:
        Math.round((unitTypes[type].price * (1 + 0.03 * floor)) / 10_000) *
        10_000,
      status: statusFor(bi, floor, col),
    })),
  ),
);

// Kat planı çizimi: 100 x 70 birimlik şema. Odalar birbirini kaplamayacak şekilde dizilir.
export type PlanRect = {
  key: RoomKey | "balcony";
  x: number;
  y: number;
  w: number;
  h: number;
};
export const planShapes: Record<UnitType, PlanRect[]> = {
  "1+1": [
    { key: "living", x: 0, y: 0, w: 55, h: 40 },
    { key: "kitchen", x: 55, y: 0, w: 45, h: 24 },
    { key: "bath", x: 55, y: 24, w: 45, h: 16 },
    { key: "bed1", x: 0, y: 40, w: 55, h: 30 },
    { key: "balcony", x: 55, y: 40, w: 45, h: 30 },
  ],
  "2+1": [
    { key: "living", x: 0, y: 0, w: 45, h: 38 },
    { key: "kitchen", x: 45, y: 0, w: 30, h: 24 },
    { key: "bath", x: 75, y: 0, w: 25, h: 24 },
    { key: "hall", x: 45, y: 24, w: 27, h: 14 },
    { key: "bed1", x: 0, y: 38, w: 40, h: 32 },
    { key: "bed2", x: 40, y: 38, w: 32, h: 32 },
    { key: "balcony", x: 72, y: 24, w: 28, h: 46 },
  ],
  "3+1": [
    { key: "living", x: 0, y: 0, w: 40, h: 36 },
    { key: "kitchen", x: 40, y: 0, w: 28, h: 24 },
    { key: "bath", x: 68, y: 0, w: 16, h: 24 },
    { key: "hall", x: 40, y: 24, w: 44, h: 12 },
    { key: "bed1", x: 0, y: 36, w: 34, h: 34 },
    { key: "bed2", x: 34, y: 36, w: 28, h: 34 },
    { key: "bed3", x: 62, y: 36, w: 22, h: 34 },
    { key: "balcony", x: 84, y: 0, w: 16, h: 70 },
  ],
};

// ---------- Metinler ----------

type Fact = { value: string; label: string };

export type Texts = {
  nav: {
    units: string;
    amenities: string;
    location: string;
    gallery: string;
    site: string;
    contact: string;
    cta: string;
    menu: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    text: string;
    cta: string;
    secondary: string;
  };
  facts: Fact[];
  story: { title: string; paragraphs: string[] };
  unitsPage: { title: string; lead: string };
  unitCards: {
    from: string;
    net: string;
    gross: string;
    balcony: string;
    pdf: string;
    rooms: Record<RoomKey, string>;
    other: string;
    totalNet: string;
    totalGross: string;
    planTitle: string;
  };
  selector: {
    title: string;
    lead: string;
    block: string;
    floors: string[];
    legend: Record<UnitStatus, string>;
    detailsTitle: string;
    empty: string;
    labels: {
      unit: string;
      type: string;
      floor: string;
      net: string;
      gross: string;
      price: string;
      status: string;
    };
    cta: string;
    roof: string;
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
  amenities: {
    title: string;
    lead: string;
    items: { title: string; text: string; variant: ArtVariant }[];
  };
  location: {
    title: string;
    lead: string;
    items: { place: string; time: string }[];
    note: string;
  };
  gallery: {
    title: string;
    lead: string;
    items: { caption: string; variant: ArtVariant }[];
  };
  site: {
    title: string;
    lead: string;
    progress: string;
    entries: {
      date: string; // ISO
      title: string;
      text: string;
      percent: number;
      variant: ArtVariant;
    }[];
  };
  contact: {
    title: string;
    lead: string;
    formTitle: string;
    submit: string;
    typeLabel: string;
    budgetLabel: string;
    dayLabel: string;
    budgets: string[];
  };
  legal: { render: string; price: string; concept: string };
};

const tr: Texts = {
  nav: {
    units: "Daireler",
    amenities: "Sosyal alanlar",
    location: "Konum",
    gallery: "Galeri",
    site: "Şantiyeden",
    contact: "Randevu",
    cta: "Randevu al",
    menu: "Menü",
  },
  hero: {
    eyebrow: "Urla, İzmir · 24 daire · Teslim Haziran 2028",
    title: "Denize bakan, az katlı bir yaşam.",
    text: "Zeytin ağaçları arasında, iki blokta toplam 24 daire. Taş, beyaz ve geniş balkonlarla Ege'nin ritmine uyan bir proje.",
    cta: "Daireleri incele",
    secondary: "Randevu al",
  },
  facts: [
    { value: "2", label: "Blok" },
    { value: "24", label: "Daire" },
    { value: "5.200 m²", label: "Yeşil alan" },
    { value: "Haziran 2028", label: "Teslim" },
  ],
  story: {
    title: "Acele etmeyen bir yer",
    paragraphs: [
      "Nara, Urla'nın zeytinlikleri ile deniz arasında, yalnızca üç kata kadar yükselen iki bloktan oluşuyor. Her dairede deniz ya da bahçe manzarası var.",
      "Dairelerin çoğu iki yöne açılıyor, balkonlar geniş tutuldu. Ortak alanlarda havuz, yürüyüş yolu ve çocuklar için oyun bahçesi yer alıyor.",
    ],
  },
  unitsPage: {
    title: "Daireler",
    lead: "Üç daire tipi. Fiyatlar başlangıç fiyatıdır; kat ve cepheye göre değişir.",
  },
  unitCards: {
    from: "Başlayan fiyat",
    net: "Net",
    gross: "Brüt",
    balcony: "Balkon",
    pdf: "Kat planını indir (PDF)",
    rooms: {
      living: "Salon",
      kitchen: "Mutfak",
      bath: "Banyo",
      bed1: "Yatak odası 1",
      bed2: "Yatak odası 2",
      bed3: "Yatak odası 3",
      hall: "Hol",
    },
    other: "Antre, koridor ve diğer",
    totalNet: "Net alan",
    totalGross: "Brüt alan",
    planTitle: "Kat planı",
  },
  selector: {
    title: "Daireni seç",
    lead: "Blok ve kat üzerinde bir daireye tıkla. Renk, dairenin durumunu gösterir.",
    block: "Blok",
    floors: ["Zemin kat", "1. kat", "2. kat"],
    legend: { available: "Müsait", reserved: "Opsiyonlu", sold: "Satıldı" },
    detailsTitle: "Daire bilgisi",
    empty: "Ayrıntıları görmek için bir daire seç.",
    labels: {
      unit: "Daire",
      type: "Tip",
      floor: "Kat",
      net: "Net",
      gross: "Brüt",
      price: "Fiyat",
      status: "Durum",
    },
    cta: "Bu daire için randevu al",
    roof: "Çatı",
  },
  payment: {
    title: "Ödeme planı hesapla",
    lead: "Peşinatı ve vadeyi kaydır, aylık taksiti gör.",
    type: "Daire tipi",
    down: "Peşinat",
    term: "Vade",
    months: "ay",
    downAmount: "Peşinat tutarı",
    financed: "Taksitlendirilen tutar",
    monthly: "Aylık taksit",
    price: "Fiyat",
    note: "Örnek hesaptır, faizsiz taksit varsayılmıştır. Gerçek ödeme planı satış ofisinde belirlenir.",
  },
  amenities: {
    title: "Sosyal alanlar",
    lead: "Ortak yaşamı kolaylaştıran, sade ve doğaya yakın alanlar.",
    items: [
      {
        title: "Havuz",
        text: "Güneşlenme terası ve çocuk havuzuyla ortak havuz.",
        variant: "pool",
      },
      {
        title: "Zeytinlik bahçe",
        text: "Eski zeytin ağaçları korunarak tasarlanan peyzaj.",
        variant: "garden",
      },
      {
        title: "Yürüyüş yolu",
        text: "Site içinde, denize kadar uzanan gölgeli patika.",
        variant: "path",
      },
      {
        title: "Deniz terası",
        text: "Gün batımı için ortak seyir terası.",
        variant: "sea",
      },
    ],
  },
  location: {
    title: "Konum ve çevre",
    lead: "Sakin bir bölgede, günlük ihtiyaçlara yakın.",
    items: [
      { place: "Plaj", time: "4 dk" },
      { place: "Urla çarşısı", time: "6 dk" },
      { place: "Okul", time: "8 dk" },
      { place: "Hastane", time: "12 dk" },
      { place: "Marina", time: "15 dk" },
      { place: "Havalimanı", time: "35 dk" },
    ],
    note: "Süreler araçla ve yaklaşıktır.",
  },
  gallery: {
    title: "Galeri",
    lead: "Proje görselleri.",
    items: [
      { caption: "Bloklar, gün batımı", variant: "building" },
      { caption: "Ortak havuz", variant: "pool" },
      { caption: "Salon ve deniz manzarası", variant: "interior" },
      { caption: "Zeytinlik bahçe", variant: "garden" },
      { caption: "Yürüyüş yolu", variant: "path" },
      { caption: "Deniz terası", variant: "sea" },
    ],
  },
  site: {
    title: "Şantiyeden",
    lead: "İnşaatın ilerleyişi, tarihleriyle.",
    progress: "Genel ilerleme",
    entries: [
      {
        date: "2026-11-02",
        title: "A Blok kaba inşaat",
        text: "A Blok'un ikinci kat betonu döküldü.",
        percent: 38,
        variant: "building",
      },
      {
        date: "2026-09-14",
        title: "Temel çalışmaları",
        text: "Her iki bloğun temelleri tamamlandı.",
        percent: 22,
        variant: "path",
      },
      {
        date: "2026-06-20",
        title: "Zemin etüdü ve kazı",
        text: "Hafriyat ve zemin iyileştirme çalışmaları bitti.",
        percent: 8,
        variant: "garden",
      },
    ],
  },
  contact: {
    title: "Randevu",
    lead: "Satış ofisini ziyaret etmek için formu doldur ya da WhatsApp'tan yaz.",
    formTitle: "Randevu talebi",
    submit: "Randevu iste",
    typeLabel: "İlgilendiğin daire tipi",
    budgetLabel: "Bütçe aralığı",
    dayLabel: "Uygun gün",
    budgets: ["6–9 milyon TL", "9–13 milyon TL", "13 milyon TL ve üzeri"],
  },
  legal: {
    render: "Görseller temsilidir.",
    price:
      "Fiyatlar TL cinsinden başlangıç fiyatıdır; kat ve cepheye göre değişir. Alanlar brüt ve net olarak birlikte verilmiştir.",
    concept:
      "Nara Residence bir konsept çalışmadır. İsim, adres ve rakamlar örnektir.",
  },
};

const en: Texts = {
  nav: {
    units: "Apartments",
    amenities: "Amenities",
    location: "Location",
    gallery: "Gallery",
    site: "Site progress",
    contact: "Book a visit",
    cta: "Book a visit",
    menu: "Menu",
  },
  hero: {
    eyebrow: "Urla, İzmir · 24 homes · Delivery June 2028",
    title: "Low-rise living, facing the sea.",
    text: "Twenty-four homes in two blocks, set among olive trees. Stone, white and wide balconies, made to match the pace of the Aegean.",
    cta: "Explore the apartments",
    secondary: "Book a visit",
  },
  facts: [
    { value: "2", label: "Blocks" },
    { value: "24", label: "Homes" },
    { value: "5,200 m²", label: "Green area" },
    { value: "June 2028", label: "Delivery" },
  ],
  story: {
    title: "A place that does not rush",
    paragraphs: [
      "Nara sits between the olive groves and the sea in Urla: two blocks that rise to three floors at most. Every home has a sea or garden view.",
      "Most apartments open to two sides, and the balconies are generous. Shared areas include a pool, a walking path and a playground for children.",
    ],
  },
  unitsPage: {
    title: "Apartments",
    lead: "Three apartment types. Prices are starting prices and vary by floor and facing.",
  },
  unitCards: {
    from: "Starting price",
    net: "Net",
    gross: "Gross",
    balcony: "Balcony",
    pdf: "Download floor plan (PDF)",
    rooms: {
      living: "Living room",
      kitchen: "Kitchen",
      bath: "Bathroom",
      bed1: "Bedroom 1",
      bed2: "Bedroom 2",
      bed3: "Bedroom 3",
      hall: "Hall",
    },
    other: "Entrance, corridor and other",
    totalNet: "Net area",
    totalGross: "Gross area",
    planTitle: "Floor plan",
  },
  selector: {
    title: "Choose your apartment",
    lead: "Click an apartment on the block. The colour shows its status.",
    block: "Block",
    floors: ["Ground floor", "1st floor", "2nd floor"],
    legend: { available: "Available", reserved: "Reserved", sold: "Sold" },
    detailsTitle: "Apartment details",
    empty: "Select an apartment to see its details.",
    labels: {
      unit: "Apartment",
      type: "Type",
      floor: "Floor",
      net: "Net",
      gross: "Gross",
      price: "Price",
      status: "Status",
    },
    cta: "Book a visit for this apartment",
    roof: "Roof",
  },
  payment: {
    title: "Payment plan calculator",
    lead: "Slide the down payment and the term to see the monthly instalment.",
    type: "Apartment type",
    down: "Down payment",
    term: "Term",
    months: "months",
    downAmount: "Down payment amount",
    financed: "Amount in instalments",
    monthly: "Monthly instalment",
    price: "Price",
    note: "A sample calculation assuming interest-free instalments. The real payment plan is set at the sales office.",
  },
  amenities: {
    title: "Amenities",
    lead: "Simple shared spaces that stay close to nature.",
    items: [
      {
        title: "Pool",
        text: "A shared pool with a sun terrace and a children's pool.",
        variant: "pool",
      },
      {
        title: "Olive garden",
        text: "Landscaping designed around the existing old olive trees.",
        variant: "garden",
      },
      {
        title: "Walking path",
        text: "A shaded path inside the site that leads down to the sea.",
        variant: "path",
      },
      {
        title: "Sea terrace",
        text: "A shared lookout terrace for the sunset.",
        variant: "sea",
      },
    ],
  },
  location: {
    title: "Location",
    lead: "A quiet area, close to daily needs.",
    items: [
      { place: "Beach", time: "4 min" },
      { place: "Urla town centre", time: "6 min" },
      { place: "School", time: "8 min" },
      { place: "Hospital", time: "12 min" },
      { place: "Marina", time: "15 min" },
      { place: "Airport", time: "35 min" },
    ],
    note: "Times are approximate, by car.",
  },
  gallery: {
    title: "Gallery",
    lead: "Project images.",
    items: [
      { caption: "The blocks at sunset", variant: "building" },
      { caption: "Shared pool", variant: "pool" },
      { caption: "Living room and sea view", variant: "interior" },
      { caption: "Olive garden", variant: "garden" },
      { caption: "Walking path", variant: "path" },
      { caption: "Sea terrace", variant: "sea" },
    ],
  },
  site: {
    title: "Site progress",
    lead: "How construction is going, with dates.",
    progress: "Overall progress",
    entries: [
      {
        date: "2026-11-02",
        title: "Block A rough construction",
        text: "The second-floor slab of Block A has been poured.",
        percent: 38,
        variant: "building",
      },
      {
        date: "2026-09-14",
        title: "Foundation works",
        text: "The foundations of both blocks are complete.",
        percent: 22,
        variant: "path",
      },
      {
        date: "2026-06-20",
        title: "Ground survey and excavation",
        text: "Excavation and ground improvement are finished.",
        percent: 8,
        variant: "garden",
      },
    ],
  },
  contact: {
    title: "Book a visit",
    lead: "Fill in the form or write on WhatsApp to visit the sales office.",
    formTitle: "Visit request",
    submit: "Request a visit",
    typeLabel: "Apartment type you are interested in",
    budgetLabel: "Budget range",
    dayLabel: "Preferred day",
    budgets: ["6–9 million TRY", "9–13 million TRY", "13 million TRY and above"],
  },
  legal: {
    render: "Images are representative.",
    price:
      "Prices are starting prices in Turkish lira and vary by floor and facing. Gross and net areas are shown together.",
    concept:
      "Nara Residence is a concept work. The name, address and figures are examples.",
  },
};

export const content: Record<Locale, Texts> = { tr, en };

// TL biçimi: 6.450.000 ₺ (sunucu ve tarayıcıda aynı çıkar)
export function formatTRY(value: number, locale: Locale) {
  return new Intl.NumberFormat(locale === "tr" ? "tr-TR" : "en-GB", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(value);
}
