// Nara Residence: tüm veri ve metinler. KONSEPT ÇALIŞMA, her bilgi örnektir.
// Yasal kurallar (plan, bölüm 9): fiyat TL, brüt ve net m² birlikte, render'larda "temsilidir".
// Türkçe metinlerde okura "siz" diye hitap edilir (gayrimenkulde beklenen ton).
import type { Locale } from "@/kit/locales";
import type { IconName } from "./Icons";
import type { PhotoKey } from "./Photo";

export type UnitType = "1+1" | "2+1" | "3+1";
export type UnitStatus = "available" | "reserved" | "sold";
export type RoomKey = "living" | "kitchen" | "bath" | "bed1" | "bed2" | "bed3" | "hall";
export type PlaceKey = "beach" | "town" | "school" | "hospital" | "marina" | "airport";

// ---------- Paylaşılan veri (iki dilde aynı) ----------

export const typeKeys: UnitType[] = ["1+1", "2+1", "3+1"];

export const unitTypes: Record<
  UnitType,
  {
    slug: string; // adreslerde: 1-1, 2-1, 3-1
    net: number;
    gross: number;
    balcony: number;
    price: number; // başlayan fiyat, TL
    rooms: Partial<Record<RoomKey, number>>;
  }
> = {
  "1+1": {
    slug: "1-1",
    net: 62,
    gross: 78,
    balcony: 8,
    price: 6_450_000,
    rooms: { living: 26, kitchen: 9, bath: 5, bed1: 15 },
  },
  "2+1": {
    slug: "2-1",
    net: 98,
    gross: 118,
    balcony: 14,
    price: 9_800_000,
    rooms: { living: 32, kitchen: 12, bath: 6, bed1: 17, bed2: 14, hall: 8 },
  },
  "3+1": {
    slug: "3-1",
    net: 142,
    gross: 170,
    balcony: 18,
    price: 14_200_000,
    rooms: { living: 40, kitchen: 15, bath: 8, bed1: 20, bed2: 17, bed3: 15, hall: 12 },
  },
};

export const typeFromSlug = (slug: string) => typeKeys.find((k) => unitTypes[k].slug === slug);

// Basılabilir kat planı (PDF). Dosyalar public/pdf/<dil>/ içinde, /<dil>/plan/<tip> sayfasından üretilir.
export const planPdf = (type: UnitType, lang: Locale) => `/pdf/${lang}/nara-${unitTypes[type].slug}.pdf`;

export const deliveryISO = "2028-06";

export type Unit = {
  id: string; // "A-9": blok + daire no
  block: "A" | "B";
  no: number; // blokta 1–12, zeminden yukarı
  floor: number; // 0 = zemin
  col: number;
  type: UnitType;
  price: number;
  status: UnitStatus;
  view: "sea" | "garden";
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
    row.map((type, col) => {
      const no = floor * 4 + col + 1;
      return {
        id: `${block}-${no}`,
        block,
        no,
        floor,
        col,
        type,
        // Üst katlar %3 daha pahalı. On binlik yuvarlama.
        price: Math.round((unitTypes[type].price * (1 + 0.03 * floor)) / 10_000) * 10_000,
        status: statusFor(bi, floor, col),
        // Zemin katlar bahçeye, üst katlar denize bakar.
        view: floor === 0 ? "garden" : "sea",
      };
    }),
  ),
);

export const availableCount = (type?: UnitType) =>
  units.filter((u) => u.status === "available" && (!type || u.type === type)).length;

// Kat planı çizimi: 100 x 70 birimlik şema. Odalar birbirini kaplamayacak şekilde dizilir.
export type PlanRect = { key: RoomKey | "balcony"; x: number; y: number; w: number; h: number };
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

// Konum şeması: süre (dk) ve merkeze göre yön (derece, doğudan saat yönünde).
export const places: { key: PlaceKey; minutes: number; angle: number; icon: IconName }[] = [
  { key: "beach", minutes: 4, angle: 205, icon: "beach" },
  { key: "town", minutes: 6, angle: 120, icon: "town" },
  { key: "school", minutes: 8, angle: 25, icon: "school" },
  { key: "hospital", minutes: 12, angle: 70, icon: "hospital" },
  { key: "marina", minutes: 15, angle: 160, icon: "marina" },
  { key: "airport", minutes: 35, angle: 300, icon: "plane" },
];

// Şantiye: genel ve blok bazında ilerleme (%).
export const progress = { overall: 41, blocks: [{ block: "A", percent: 46 }, { block: "B", percent: 36 }] };

// Daire seçicideki örnek ödeme: %30 peşinat, 24 ay.
export const sampleDown = 0.3;
export const sampleMonths = 24;

// ---------- Metinler ----------

type Feature = { icon: IconName; title: string; text: string };
type Service = { icon: IconName; label: string };
type Shot = { photo: PhotoKey; caption: string };
type Amenity = { photo: PhotoKey; title: string; text: string };
type SiteEntry = { date: string; title: string; text: string; photo: PhotoKey | null };
type Milestone = { date: string; title: string; text: string };

const tr = {
  nav: {
    home: "Ana sayfa",
    units: "Daireler",
    amenities: "Sosyal alanlar",
    location: "Konum",
    gallery: "Galeri",
    site: "Şantiyeden",
    contact: "İletişim",
    cta: "Randevu al",
    menu: "Menü",
  },
  hero: {
    eyebrow: "Urla, İzmir · 2 blok · 24 daire",
    title: "Denize bakan, az katlı bir yaşam.",
    text: "Zeytin ağaçları arasında, en fazla üç katlı iki blok. Taş, beyaz ve geniş balkonlarla Ege'nin ritmine uyan 24 daire.",
    cta: "Daireleri inceleyin",
    secondary: "Randevu alın",
    strip: { from: "Başlayan fiyat", types: "Daire tipleri", delivery: "Teslim", available: "Müsait daire" },
    delivery: "Haziran 2028",
  },
  facts: [
    { value: "2", label: "Blok" },
    { value: "24", label: "Daire" },
    { value: "5.200 m²", label: "Yeşil alan" },
    { value: "3", label: "En fazla kat" },
  ],
  story: {
    eyebrow: "Proje",
    title: "Acele etmeyen bir yer",
    paragraphs: [
      "Nara, Urla'nın zeytinlikleri ile deniz arasında, yalnızca üç kata kadar yükselen iki bloktan oluşuyor. Her dairede deniz ya da bahçe manzarası var.",
      "Dairelerin çoğu iki yöne açılıyor, balkonlar geniş tutuldu. Arazideki yaşlı zeytin ağaçları yerinde korundu; ortak alanlar onların gölgesine yerleşti.",
    ],
  },
  highlights: {
    eyebrow: "Neden Nara",
    title: "Küçük bir proje, büyük ayrıntılar.",
    lead: "Yalnızca 24 daire yapmamızın nedeni basit: her dairenin manzarası, ışığı ve sessizliği korunsun.",
    items: [
      { icon: "sea", title: "Her dairede manzara", text: "Bloklar araziye kademeli yerleşti; her daire denize ya da zeytinliğe bakıyor." },
      { icon: "layers", title: "En fazla üç kat", text: "Kalabalık yok, asansör kuyruğu yok. Komşunuzu tanıdığınız bir ölçek." },
      { icon: "shield", title: "Depreme dayanıklı yapı", text: "Güncel deprem yönetmeliğine göre projelendirildi, radye temel üzerine oturuyor." },
      { icon: "leaf", title: "A sınıfı enerji", text: "Isı pompası, yalıtımlı doğrama ve çatıda güneş panelleriyle düşük faturalar." },
      { icon: "smart", title: "Akıllı ev altyapısı", text: "Aydınlatma, iklimlendirme ve görüntülü diyafon telefonunuzdan yönetilir." },
      { icon: "car", title: "Kapalı otopark", text: "Her daireye bir park yeri; elektrikli araç şarj noktası hazır." },
    ] as Feature[],
  },
  unitsPage: {
    eyebrow: "3 tip · 24 daire",
    title: "Daireler",
    lead: "Fiyatlar başlangıç fiyatıdır; kat ve cepheye göre değişir.",
    homeEyebrow: "Daireler",
    homeTitle: "1+1'den 3+1'e, her ihtiyaca bir daire.",
    homeLead: "Üç daire tipi, hepsinde geniş balkon. Fiyatlar başlangıç fiyatıdır; kat ve cepheye göre değişir.",
  },
  unitCards: {
    from: "Başlayan fiyat",
    net: "Net",
    gross: "Brüt",
    balcony: "Balkon",
    pdf: "Kat planını indir (PDF)",
    print: "Yazdırılabilir plan",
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
    planTitle: "Kat planları",
    planLead: "Bir odanın üzerine gelin; ölçüsü tabloda işaretlensin.",
    viewPlan: "Planı incele",
    available: "müsait",
    lastOne: "Son daire",
    soldOut: "Tükendi",
    north: "K",
  },
  selector: {
    eyebrow: "Canlı stok",
    title: "Dairenizi seçin",
    lead: "Blok ve kat üzerinde bir daireye dokunun. Renk, dairenin durumunu gösterir.",
    counter: "{free} / {total} daire müsait",
    block: "Blok",
    all: "Tümü",
    floors: ["Zemin kat", "1. kat", "2. kat"],
    legend: { available: "Müsait", reserved: "Opsiyonlu", sold: "Satıldı" },
    labels: {
      unit: "Daire",
      floor: "Kat",
      net: "Net alan",
      gross: "Brüt alan",
      balcony: "Balkon",
      view: "Manzara",
      price: "Liste fiyatı",
    },
    views: { sea: "Deniz", garden: "Bahçe, zeytinlik" },
    example: "%30 peşinat, 24 ay taksit",
    perMonth: "/ ay",
    reservedNote: "Bu daire için opsiyon var. Bekleme listesine yazılabilirsiniz.",
    cta: "Bu daire için randevu alın",
    whatsapp: "WhatsApp'tan sorun",
    waMessage: "Merhaba, Nara Residence {unit} ({type}) hakkında bilgi almak istiyorum.",
    blockLabel: "{block} Blok",
    unitLabel: "Daire {no}",
  },
  payment: {
    eyebrow: "Ödeme",
    title: "Ödeme planınızı hesaplayın",
    lead: "Peşinatı ve vadeyi seçin, aylık taksiti hemen görün.",
    type: "Daire tipi",
    down: "Peşinat",
    term: "Vade",
    months: "ay",
    downAmount: "Peşinat",
    financed: "Taksitlendirilen tutar",
    monthly: "Aylık taksit",
    price: "Başlangıç fiyatı",
    note: "Örnek hesaptır, faizsiz taksit varsayılmıştır. Kesin ödeme planı satış ofisinde belirlenir.",
    optionsTitle: "Ödeme seçenekleri",
    options: [
      { title: "Peşin alım", value: "%8 indirim", text: "Tek seferde ödemede liste fiyatı üzerinden indirim." },
      { title: "Taksitli alım", value: "%30 + 36 ay", text: "Peşinatın ardından teslime kadar faizsiz, eşit taksitler." },
      { title: "Konut kredisi", value: "Uygun", text: "Anlaşmalı bankalarla kredi başvurusunu satış ofisinde birlikte yapalım." },
    ],
  },
  amenities: {
    eyebrow: "Sosyal alanlar",
    title: "Sosyal alanlar",
    homeTitle: "Site içinde, doğanın içinde.",
    lead: "Ortak yaşamı kolaylaştıran, sade ve doğaya yakın alanlar.",
    items: [
      { photo: "pool", title: "Havuz", text: "Güneşlenme terası ve çocuk havuzuyla, denize bakan ortak havuz." },
      { photo: "olive", title: "Zeytinlik bahçe", text: "Arazideki yaşlı zeytin ağaçları korunarak tasarlanan peyzaj." },
      { photo: "olive-tree", title: "Yürüyüş yolu", text: "Site içinde, taş duvarlar boyunca uzanan gölgeli patika." },
      { photo: "dining", title: "Deniz terası", text: "Gün batımı için ortak seyir terası ve açık hava mutfağı." },
    ] as Amenity[],
    servicesTitle: "Sitede ayrıca",
    services: [
      { icon: "shield", label: "7/24 güvenlik ve kamera" },
      { icon: "car", label: "Kapalı otopark" },
      { icon: "plug", label: "Elektrikli araç şarjı" },
      { icon: "gym", label: "Fitness salonu" },
      { icon: "kids", label: "Çocuk oyun bahçesi" },
      { icon: "bolt", label: "Jeneratör" },
      { icon: "bike", label: "Bisiklet parkı" },
      { icon: "drop", label: "Su deposu" },
    ] as Service[],
  },
  location: {
    eyebrow: "Konum",
    title: "Konum ve çevre",
    homeTitle: "Urla'nın sakin tarafında.",
    lead: "Sakin bir bölgede, günlük ihtiyaçlara yakın.",
    intro: [
      "Urla; bağları, taş sokakları ve iskelesiyle İzmir'in en sakin ilçelerinden biri. Nara, çarşıya 6, en yakın plaja 4 dakika uzaklıkta.",
      "Hafta içi İzmir'e, hafta sonu bağ yollarına ve koylara kolayca ulaşırsınız. Havalimanı otoyoldan 35 dakika.",
    ],
    places: {
      beach: "Plaj",
      town: "Urla çarşısı",
      school: "Okul",
      hospital: "Hastane",
      marina: "Marina",
      airport: "Havalimanı",
    } as Record<PlaceKey, string>,
    minutes: "dk",
    mapTitle: "Araçla uzaklıklar",
    center: "NARA",
    note: "Süreler araçla ve yaklaşıktır.",
  },
  gallery: {
    eyebrow: "Galeri",
    title: "Galeri",
    lead: "Proje ve çevresinden kareler.",
    items: [
      { photo: "sunset", caption: "Teraslardan gün batımı" },
      { photo: "olive-tree", caption: "Yürüyüş yolu" },
      { photo: "arch", caption: "Bahçe katı daireler" },
      { photo: "living", caption: "Salon ve deniz manzarası" },
      { photo: "pool", caption: "Ortak havuz" },
      { photo: "dining", caption: "Deniz terası" },
      { photo: "olive", caption: "Korunan zeytinlik" },
    ] as Shot[],
    open: "Tüm galeri",
  },
  site: {
    eyebrow: "İnşaat",
    title: "Şantiyeden",
    lead: "İnşaatın ilerleyişi, tarihleri ve fotoğraflarıyla.",
    progress: "Genel ilerleme",
    blockLabel: "{block} Blok",
    lastUpdate: "Son güncelleme",
    doneTitle: "Tamamlananlar",
    nextTitle: "Sıradaki adımlar",
    planned: "Planlanan",
    entries: [
      {
        date: "2026-11-24",
        title: "A Blok'ta duvar örümü",
        text: "Zemin ve birinci katta iç duvarlar örülüyor, tesisat hatları çekilmeye başladı.",
        photo: "site-ic",
      },
      {
        date: "2026-11-02",
        title: "A Blok kaba inşaat",
        text: "A Blok'un ikinci kat döşeme betonu döküldü.",
        photo: "site-kaba",
      },
      {
        date: "2026-09-14",
        title: "Temel çalışmaları",
        text: "Her iki bloğun radye temelleri tamamlandı.",
        photo: "site-temel",
      },
      {
        date: "2026-06-20",
        title: "Zemin etüdü ve kazı",
        text: "Hafriyat ve zemin iyileştirme çalışmaları bitti.",
        photo: null,
      },
    ] as SiteEntry[],
    milestones: [
      { date: "2027-03", title: "Kaba inşaatın bitişi", text: "İki blokta taşıyıcı sistem ve çatı tamamlanır." },
      { date: "2027-09", title: "Cephe ve ince işler", text: "Taş cephe, doğramalar ve iç mekân işleri." },
      { date: "2028-03", title: "Peyzaj ve sosyal alanlar", text: "Havuz, yürüyüş yolu ve zeytinlik bahçe." },
      { date: "2028-06", title: "Anahtar teslim", text: "İskân ve kat mülkiyetli tapu ile teslim." },
    ] as Milestone[],
    ctaTitle: "Şantiyeyi yerinde görün.",
    ctaText: "Cumartesi günleri, randevuyla şantiye gezisi düzenliyoruz.",
  },
  developer: {
    eyebrow: "Geliştirici",
    name: "Karaca İnşaat",
    title: "1998'den beri, söz verdiği tarihte.",
    link: "Karaca İnşaat'ı tanıyın",
    text: "Nara, Karaca İnşaat'ın İzmir'deki en yeni projesi. 28 yılda 42 proje ve 3.400'den fazla konut teslim ettik; tamamlanan projelerimizi isterseniz birlikte gezelim.",
    stats: [
      { value: "28", label: "Yıllık deneyim" },
      { value: "42", label: "Tamamlanan proje" },
      { value: "3.400+", label: "Teslim edilen konut" },
    ],
  },
  specs: {
    eyebrow: "Teknik şartname",
    title: "Görünmeyen yerde de özen.",
    groups: [
      {
        icon: "shield",
        title: "Yapı",
        items: [
          "Betonarme karkas, radye temel",
          "Doğal taş ve mineral sıva cephe",
          "Taş yünü dış cephe yalıtımı",
          "Isı yalıtımlı alüminyum doğrama, çift cam",
        ],
      },
      {
        icon: "key",
        title: "İç mekân",
        items: [
          "Salon ve odalarda lamine parke",
          "Lake mutfak dolapları, kuvars tezgâh",
          "Ankastre fırın, ocak ve davlumbaz",
          "Gömme rezervuar, cam duşakabin",
        ],
      },
      {
        icon: "smart",
        title: "Teknoloji",
        items: [
          "Isı pompası ve yerden ısıtma",
          "Akıllı ev: aydınlatma, iklim, diyafon",
          "Fiber internet altyapısı",
          "Ortak alanlarda güneş enerjisi",
        ],
      },
      {
        icon: "layers",
        title: "Site",
        items: [
          "7/24 güvenlik ve kamera sistemi",
          "Kapalı otopark, araç şarj noktası",
          "Jeneratör ve su deposu",
          "Engelsiz giriş ve asansör",
        ],
      },
    ] as { icon: IconName; title: string; items: string[] }[],
  },
  faq: {
    eyebrow: "Sıkça sorulanlar",
    title: "Aklınıza takılanlar",
    items: [
      {
        q: "Tapu ve ruhsat durumu nedir?",
        a: "Arsa tapusu ve yapı ruhsatı alınmıştır. Teslimde iskânı alınmış, kat mülkiyetli tapu verilir.",
      },
      {
        q: "Konut kredisi kullanabilir miyim?",
        a: "Evet. Proje anlaşmalı bankaların konut kredisine uygundur; başvuruyu satış ofisinde birlikte yapabiliriz.",
      },
      {
        q: "Teslim tarihi ne zaman?",
        a: "Planlanan teslim Haziran 2028. İnşaatın ilerleyişini Şantiyeden sayfasında tarihleri ve fotoğraflarıyla paylaşıyoruz.",
      },
      {
        q: "Aidat ne kadar olacak?",
        a: "Tahmini aylık aidat 1+1 için 2.400 ₺, 3+1 için 3.900 ₺ civarındadır. Havuz, güvenlik, peyzaj ve ortak alan giderleri dahildir.",
      },
      {
        q: "Yabancı uyruklu alıcılar satın alabilir mi?",
        a: "Evet, yasal şartlar çerçevesinde satış yapılabilir. Tapu ve ekspertiz sürecinde satış ofisimiz destek verir.",
      },
      {
        q: "Satış ofisini ne zaman ziyaret edebilirim?",
        a: "Pazartesi–cumartesi 10:00–18:00, pazar 11:00–17:00. Randevu alırsanız maket ve malzeme numunelerini sizin için hazırlarız.",
      },
    ],
  },
  cta: {
    eyebrow: "Satış ofisi",
    title: "Maketi ve malzemeleri yerinde görün.",
    text: "Satış ofisinde proje maketi, malzeme numuneleri ve güncel fiyat listesi sizi bekliyor.",
    primary: "Randevu alın",
    whatsapp: "WhatsApp'tan yazın",
  },
  contact: {
    eyebrow: "Randevu",
    title: "İletişim",
    homeTitle: "Satış ofisinde görüşelim.",
    lead: "Satış ofisini ziyaret etmek için formu doldurun ya da WhatsApp'tan yazın.",
    formTitle: "Randevu talebi",
    formLead: "Formu gönderin, çalışma saatleri içinde aynı gün sizi arayalım.",
    submit: "Randevu iste",
    typeLabel: "İlgilendiğiniz daire tipi",
    unitLabel: "Daire no (varsa)",
    unitPlaceholder: "örn. A-9",
    budgetLabel: "Bütçe aralığı",
    dayLabel: "Uygun gün",
    budgets: ["6–9 milyon TL", "9–13 milyon TL", "13 milyon TL ve üzeri"],
    office: {
      title: "Satış ofisi",
      hoursTitle: "Ziyaret saatleri",
      hours: [
        { days: "Pazartesi – Cumartesi", time: "10:00 – 18:00" },
        { days: "Pazar", time: "11:00 – 17:00" },
      ],
      directions: "Yol tarifi al",
      call: "Arayın",
      whatsapp: "WhatsApp",
      email: "E-posta",
      visitTitle: "Ziyaretinizde",
      visit: ["Proje maketi", "Malzeme ve renk numuneleri", "Güncel fiyat ve ödeme planı", "Basılı kat planları"],
    },
  },
  footer: {
    tagline: "Urla'da zeytinlikler ile deniz arasında, 24 daireli az katlı konut projesi.",
    project: "Proje",
    office: "Satış ofisi",
    rights: "Tüm hakları saklıdır.",
  },
  print: {
    title: "Kat planı",
    button: "Yazdır / PDF olarak kaydet",
    back: "Dairelere dön",
    where: "Bu tip",
  },
  legal: {
    render: "Görseller temsilidir.",
    price:
      "Fiyatlar TL cinsinden başlangıç fiyatıdır; kat ve cepheye göre değişir. Alanlar brüt ve net olarak birlikte verilmiştir.",
    plan: "Planlar temsilidir; ölçüler uygulama projesinde küçük farklılıklar gösterebilir.",
    concept: "Nara Residence bir konsept çalışmadır. İsim, adres ve rakamlar örnektir.",
  },
};

export type Texts = typeof tr;

const en: Texts = {
  nav: {
    home: "Home",
    units: "Apartments",
    amenities: "Amenities",
    location: "Location",
    gallery: "Gallery",
    site: "Site progress",
    contact: "Contact",
    cta: "Book a visit",
    menu: "Menu",
  },
  hero: {
    eyebrow: "Urla, İzmir · 2 blocks · 24 homes",
    title: "Low-rise living, facing the sea.",
    text: "Two blocks of no more than three floors, set among olive trees. Twenty-four homes in stone and white, with wide balconies made for the pace of the Aegean.",
    cta: "Explore the apartments",
    secondary: "Book a visit",
    strip: { from: "Prices from", types: "Apartment types", delivery: "Delivery", available: "Available homes" },
    delivery: "June 2028",
  },
  facts: [
    { value: "2", label: "Blocks" },
    { value: "24", label: "Homes" },
    { value: "5,200 m²", label: "Green area" },
    { value: "3", label: "Floors at most" },
  ],
  story: {
    eyebrow: "The project",
    title: "A place that does not rush",
    paragraphs: [
      "Nara sits between the olive groves and the sea in Urla: two blocks that rise to three floors at most. Every home has a sea or garden view.",
      "Most apartments open to two sides, and the balconies are generous. The old olive trees on the land were kept in place; the shared spaces sit in their shade.",
    ],
  },
  highlights: {
    eyebrow: "Why Nara",
    title: "A small project, big on detail.",
    lead: "We are building only 24 homes for a simple reason: so that every one keeps its view, its light and its quiet.",
    items: [
      { icon: "sea", title: "A view from every home", text: "The blocks step down the land, so every home looks at the sea or the olive grove." },
      { icon: "layers", title: "Three floors at most", text: "No crowds, no lift queues. A scale where you know your neighbours." },
      { icon: "shield", title: "Earthquake-resistant", text: "Designed to the current seismic code, on a raft foundation." },
      { icon: "leaf", title: "A-class energy", text: "Heat pumps, insulated frames and rooftop solar keep bills low." },
      { icon: "smart", title: "Smart-home ready", text: "Lighting, climate and video intercom, all from your phone." },
      { icon: "car", title: "Covered parking", text: "One space per home, with EV charging ready." },
    ],
  },
  unitsPage: {
    eyebrow: "3 types · 24 homes",
    title: "Apartments",
    lead: "Prices are starting prices and vary by floor and facing.",
    homeEyebrow: "Apartments",
    homeTitle: "From one bedroom to three, a home for every need.",
    homeLead: "Three apartment types, all with wide balconies. Prices are starting prices and vary by floor and facing.",
  },
  unitCards: {
    from: "Starting price",
    net: "Net",
    gross: "Gross",
    balcony: "Balcony",
    pdf: "Download floor plan (PDF)",
    print: "Printable plan",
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
    planTitle: "Floor plans",
    planLead: "Hover over a room to see its size in the table.",
    viewPlan: "View plan",
    available: "available",
    lastOne: "Last one",
    soldOut: "Sold out",
    north: "N",
  },
  selector: {
    eyebrow: "Live availability",
    title: "Choose your apartment",
    lead: "Tap an apartment on the block. The colour shows its status.",
    counter: "{free} of {total} homes available",
    block: "Block",
    all: "All",
    floors: ["Ground floor", "1st floor", "2nd floor"],
    legend: { available: "Available", reserved: "Reserved", sold: "Sold" },
    labels: {
      unit: "Apartment",
      floor: "Floor",
      net: "Net area",
      gross: "Gross area",
      balcony: "Balcony",
      view: "View",
      price: "List price",
    },
    views: { sea: "Sea", garden: "Garden, olive grove" },
    example: "30% down, 24 monthly instalments",
    perMonth: "/ month",
    reservedNote: "This apartment is on hold. You can join the waiting list.",
    cta: "Book a visit for this apartment",
    whatsapp: "Ask on WhatsApp",
    waMessage: "Hello, I would like information about Nara Residence {unit} ({type}).",
    blockLabel: "Block {block}",
    unitLabel: "No. {no}",
  },
  payment: {
    eyebrow: "Payment",
    title: "Work out your payment plan",
    lead: "Pick the down payment and the term to see the monthly instalment.",
    type: "Apartment type",
    down: "Down payment",
    term: "Term",
    months: "months",
    downAmount: "Down payment",
    financed: "Amount in instalments",
    monthly: "Monthly instalment",
    price: "Starting price",
    note: "A sample calculation assuming interest-free instalments. The final plan is set at the sales office.",
    optionsTitle: "Ways to pay",
    options: [
      { title: "Cash purchase", value: "8% off", text: "A discount on the list price when you pay in one go." },
      { title: "Instalments", value: "30% + 36 mo.", text: "After the down payment, equal interest-free instalments until delivery." },
      { title: "Mortgage", value: "Eligible", text: "We can apply with our partner banks together at the sales office." },
    ],
  },
  amenities: {
    eyebrow: "Amenities",
    title: "Amenities",
    homeTitle: "Inside the site, close to nature.",
    lead: "Simple shared spaces that make life easier and stay close to nature.",
    items: [
      { photo: "pool", title: "Pool", text: "A shared pool facing the sea, with a sun terrace and a children's pool." },
      { photo: "olive", title: "Olive garden", text: "Landscaping designed around the old olive trees already on the land." },
      { photo: "olive-tree", title: "Walking path", text: "A shaded path inside the site, along the old stone walls." },
      { photo: "dining", title: "Sea terrace", text: "A shared lookout for the sunset, with an outdoor kitchen." },
    ],
    servicesTitle: "Also on site",
    services: [
      { icon: "shield", label: "24/7 security and CCTV" },
      { icon: "car", label: "Covered parking" },
      { icon: "plug", label: "EV charging" },
      { icon: "gym", label: "Fitness room" },
      { icon: "kids", label: "Children's playground" },
      { icon: "bolt", label: "Backup generator" },
      { icon: "bike", label: "Bike storage" },
      { icon: "drop", label: "Water reservoir" },
    ],
  },
  location: {
    eyebrow: "Location",
    title: "Location",
    homeTitle: "On the quiet side of Urla.",
    lead: "A quiet area, close to daily needs.",
    intro: [
      "With its vineyards, stone streets and pier, Urla is one of the calmest towns around İzmir. Nara is 6 minutes from the town centre and 4 minutes from the nearest beach.",
      "İzmir is easy to reach on weekdays, the vineyard roads and coves at weekends. The airport is 35 minutes by motorway.",
    ],
    places: {
      beach: "Beach",
      town: "Urla centre",
      school: "School",
      hospital: "Hospital",
      marina: "Marina",
      airport: "Airport",
    },
    minutes: "min",
    mapTitle: "Distances by car",
    center: "NARA",
    note: "Times are approximate, by car.",
  },
  gallery: {
    eyebrow: "Gallery",
    title: "Gallery",
    lead: "Moments from the project and around it.",
    items: [
      { photo: "sunset", caption: "Sunset from the terraces" },
      { photo: "olive-tree", caption: "Walking path" },
      { photo: "arch", caption: "Garden-level homes" },
      { photo: "living", caption: "Living room and sea view" },
      { photo: "pool", caption: "Shared pool" },
      { photo: "dining", caption: "Sea terrace" },
      { photo: "olive", caption: "The preserved olive grove" },
    ],
    open: "Full gallery",
  },
  site: {
    eyebrow: "Construction",
    title: "Site progress",
    lead: "How construction is going, with dates and photos.",
    progress: "Overall progress",
    blockLabel: "Block {block}",
    lastUpdate: "Last update",
    doneTitle: "Completed",
    nextTitle: "What comes next",
    planned: "Planned",
    entries: [
      {
        date: "2026-11-24",
        title: "Block A walls",
        text: "Interior walls are going up on the ground and first floors, and services are being laid.",
        photo: "site-ic",
      },
      {
        date: "2026-11-02",
        title: "Block A structure",
        text: "The second-floor slab of Block A has been poured.",
        photo: "site-kaba",
      },
      {
        date: "2026-09-14",
        title: "Foundation works",
        text: "The raft foundations of both blocks are complete.",
        photo: "site-temel",
      },
      {
        date: "2026-06-20",
        title: "Ground survey and excavation",
        text: "Excavation and ground improvement are finished.",
        photo: null,
      },
    ],
    milestones: [
      { date: "2027-03", title: "Structure complete", text: "Frame and roof finished on both blocks." },
      { date: "2027-09", title: "Façade and finishes", text: "Stone façade, window frames and interior works." },
      { date: "2028-03", title: "Landscaping and amenities", text: "Pool, walking path and the olive garden." },
      { date: "2028-06", title: "Handover", text: "Delivery with occupancy permit and individual title deeds." },
    ],
    ctaTitle: "See the site for yourself.",
    ctaText: "We run site tours on Saturdays, by appointment.",
  },
  developer: {
    eyebrow: "Developer",
    name: "Karaca İnşaat",
    title: "Since 1998, on the date we promise.",
    link: "Meet Karaca İnşaat",
    text: "Nara is Karaca İnşaat's newest project in İzmir. In 28 years we have completed 42 projects and delivered more than 3,400 homes, and we are happy to show you our finished projects in person.",
    stats: [
      { value: "28", label: "Years of experience" },
      { value: "42", label: "Projects completed" },
      { value: "3,400+", label: "Homes delivered" },
    ],
  },
  specs: {
    eyebrow: "Specifications",
    title: "Care where you cannot see it, too.",
    groups: [
      {
        icon: "shield",
        title: "Structure",
        items: [
          "Reinforced concrete frame, raft foundation",
          "Natural stone and mineral render façade",
          "Stone wool external insulation",
          "Insulated aluminium frames, double glazing",
        ],
      },
      {
        icon: "key",
        title: "Interiors",
        items: [
          "Laminate parquet in living areas",
          "Lacquered kitchen units, quartz worktop",
          "Built-in oven, hob and extractor",
          "Concealed cistern, glass shower enclosure",
        ],
      },
      {
        icon: "smart",
        title: "Technology",
        items: [
          "Heat pump and underfloor heating",
          "Smart home: lighting, climate, intercom",
          "Fibre internet",
          "Solar power for shared areas",
        ],
      },
      {
        icon: "layers",
        title: "On site",
        items: [
          "24/7 security and CCTV",
          "Covered parking, EV charging",
          "Backup generator and water reservoir",
          "Step-free entrance and lift",
        ],
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions buyers ask",
    items: [
      {
        q: "What is the title deed and permit status?",
        a: "The land title and building permit are in place. Homes are delivered with an occupancy permit and individual title deeds.",
      },
      {
        q: "Can I use a mortgage?",
        a: "Yes. The project is eligible for mortgages from our partner banks, and we can apply together at the sales office.",
      },
      {
        q: "When is delivery?",
        a: "Delivery is planned for June 2028. We share progress with dates and photos on the Site progress page.",
      },
      {
        q: "What will the service charge be?",
        a: "Estimated at around 2,400 TRY a month for a 1+1 and 3,900 TRY for a 3+1, covering the pool, security, landscaping and shared areas.",
      },
      {
        q: "Can foreign nationals buy?",
        a: "Yes, within the legal requirements. Our sales office supports you through the title deed and valuation process.",
      },
      {
        q: "When can I visit the sales office?",
        a: "Monday to Saturday 10:00–18:00, Sunday 11:00–17:00. Book ahead and we will have the model and material samples ready for you.",
      },
    ],
  },
  cta: {
    eyebrow: "Sales office",
    title: "See the model and materials in person.",
    text: "The project model, material samples and the current price list are waiting for you at the sales office.",
    primary: "Book a visit",
    whatsapp: "Write on WhatsApp",
  },
  contact: {
    eyebrow: "Book a visit",
    title: "Contact",
    homeTitle: "Let's meet at the sales office.",
    lead: "Fill in the form or write on WhatsApp to visit the sales office.",
    formTitle: "Visit request",
    formLead: "Send the form and we will call you back the same day during office hours.",
    submit: "Request a visit",
    typeLabel: "Apartment type you are interested in",
    unitLabel: "Apartment no. (if any)",
    unitPlaceholder: "e.g. A-9",
    budgetLabel: "Budget range",
    dayLabel: "Preferred day",
    budgets: ["6–9 million TRY", "9–13 million TRY", "13 million TRY and above"],
    office: {
      title: "Sales office",
      hoursTitle: "Visiting hours",
      hours: [
        { days: "Monday – Saturday", time: "10:00 – 18:00" },
        { days: "Sunday", time: "11:00 – 17:00" },
      ],
      directions: "Get directions",
      call: "Call",
      whatsapp: "WhatsApp",
      email: "Email",
      visitTitle: "At your visit",
      visit: ["The project model", "Material and colour samples", "Current prices and payment plan", "Printed floor plans"],
    },
  },
  footer: {
    tagline: "A low-rise project of 24 homes between the olive groves and the sea in Urla.",
    project: "Project",
    office: "Sales office",
    rights: "All rights reserved.",
  },
  print: {
    title: "Floor plan",
    button: "Print / save as PDF",
    back: "Back to apartments",
    where: "This type",
  },
  legal: {
    render: "Images are representative.",
    price:
      "Prices are starting prices in Turkish lira and vary by floor and facing. Gross and net areas are shown together.",
    plan: "Plans are representative; final dimensions may differ slightly in the construction drawings.",
    concept: "Nara Residence is a concept work. The name, address and figures are examples.",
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

// "+905550000000" → "+90 555 000 00 00"
export function displayPhone(phone: string) {
  return phone.replace(/^\+90(\d{3})(\d{3})(\d{2})(\d{2})$/, "+90 $1 $2 $3 $4");
}

// WhatsApp bağlantısı, hazır mesajla.
export function waLink(number: string, message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

// "{free} / {total}" gibi yer tutucuları doldurur.
export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ""));
}

// "2028-06" → "Haziran 2028", "2026-11-24" → "24 Kasım 2026"
export function formatDate(iso: string, lang: Locale) {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, (m ?? 1) - 1, d ?? 1));
  return date.toLocaleDateString(lang === "tr" ? "tr-TR" : "en-GB", {
    ...(d ? { day: "numeric" } : {}),
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
