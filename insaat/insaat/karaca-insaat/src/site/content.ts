// Karaca İnşaat: tüm veri ve metinler. KONSEPT ÇALIŞMA, firma ve rakamların hepsi örnektir.
// Devam eden üç proje, ajans sitesindeki konut demolarıdır (Nara Residence, Vertika Kule, Park Avlu Evleri);
// kartlardaki "Proje sitesi" bağlantısı o demoları açar.
// Türkçe metinlerde okura "siz" diye hitap edilir.
import type { Locale } from "@/kit/locales";
import type { IconName } from "./Icons";
import type { PhotoKey } from "./Photo";

// ---------- Paylaşılan veri ----------

export type ProjectStatus = "ongoing" | "presale" | "done";
export type ProjectKind = "housing" | "commercial" | "renewal" | "contract";

export type Project = {
  slug: string;
  name: string;
  city: string;
  kind: ProjectKind;
  status: ProjectStatus;
  progress: number; // %
  delivery: string; // "2028-06" ya da "2022"
  photo: PhotoKey | null;
  demo?: string; // ajans sitesindeki satış sitesi: /demo/<slug>/<dil>
  size: { value: string; unit: "homes" | "m2" | "units" };
  floors?: number;
};

export const projects: Project[] = [
  {
    slug: "nara-residence",
    name: "Nara Residence",
    city: "Urla, İzmir",
    kind: "housing",
    status: "ongoing",
    progress: 41,
    delivery: "2028-06",
    photo: "proje-nara",
    demo: "nara-residence",
    size: { value: "24", unit: "homes" },
    floors: 3,
  },
  {
    slug: "park-avlu-evleri",
    name: "Park Avlu Evleri",
    city: "Nilüfer, Bursa",
    kind: "housing",
    status: "ongoing",
    progress: 78,
    delivery: "2027-09",
    photo: "proje-park-avlu",
    demo: "park-avlu-evleri",
    size: { value: "168", unit: "homes" },
    floors: 6,
  },
  {
    slug: "vertika-kule",
    name: "Vertika Kule",
    city: "Levent, İstanbul",
    kind: "housing",
    status: "presale",
    progress: 12,
    delivery: "2029-12",
    photo: "proje-vertika",
    demo: "vertika-kule",
    size: { value: "212", unit: "homes" },
    floors: 46,
  },
  {
    slug: "bayrakli-ofis",
    name: "Bayraklı Ofis Kulesi",
    city: "Bayraklı, İzmir",
    kind: "commercial",
    status: "done",
    progress: 100,
    delivery: "2022",
    photo: "cam-cephe",
    size: { value: "24.000", unit: "m2" },
    floors: 28,
  },
  {
    slug: "konak-ticaret",
    name: "Konak Ticaret Merkezi",
    city: "Konak, İzmir",
    kind: "commercial",
    status: "done",
    progress: 100,
    delivery: "2019",
    photo: "ticari-cephe",
    size: { value: "18.500", unit: "m2" },
    floors: 9,
  },
  {
    slug: "yildiz-apartmani",
    name: "Yıldız Apartmanı Dönüşümü",
    city: "Bornova, İzmir",
    kind: "renewal",
    status: "done",
    progress: 100,
    delivery: "2024",
    photo: "kentsel-havadan",
    size: { value: "32", unit: "units" },
    floors: 8,
  },
  {
    slug: "kordon-teras",
    name: "Kordon Teras Evleri",
    city: "Karşıyaka, İzmir",
    kind: "housing",
    status: "done",
    progress: 100,
    delivery: "2024",
    photo: null,
    size: { value: "86", unit: "homes" },
  },
  {
    slug: "nilufer-bahce",
    name: "Nilüfer Bahçe Konutları",
    city: "Nilüfer, Bursa",
    kind: "housing",
    status: "done",
    progress: 100,
    delivery: "2021",
    photo: null,
    size: { value: "220", unit: "homes" },
  },
  {
    slug: "cigli-lojistik",
    name: "Çiğli Lojistik Merkezi",
    city: "Çiğli, İzmir",
    kind: "contract",
    status: "done",
    progress: 100,
    delivery: "2020",
    photo: null,
    size: { value: "31.000", unit: "m2" },
  },
  {
    slug: "gaziemir-kampus",
    name: "Gaziemir Eğitim Kampüsü",
    city: "Gaziemir, İzmir",
    kind: "contract",
    status: "done",
    progress: 100,
    delivery: "2018",
    photo: null,
    size: { value: "9.800", unit: "m2" },
  },
  {
    slug: "goztepe-sahil",
    name: "Göztepe Sahil Konakları",
    city: "Konak, İzmir",
    kind: "housing",
    status: "done",
    progress: 100,
    delivery: "2016",
    photo: null,
    size: { value: "140", unit: "homes" },
  },
];

// ---------- Metinler ----------

type Service = { icon: IconName; title: string; text: string; points: string[] };
type Value = { icon: IconName; title: string; text: string };
type Step = { title: string; text: string; time: string };

const tr = {
  nav: {
    home: "Ana sayfa",
    about: "Kurumsal",
    projects: "Projeler",
    renewal: "Kentsel dönüşüm",
    contact: "İletişim",
    cta: "Teklif alın",
    menu: "Menü",
  },
  hero: {
    eyebrow: "1998'den beri · İzmir · Bursa · İstanbul",
    title: "Söz verdiğimiz tarihte, söz verdiğimiz kalitede.",
    text: "Konut projeleri, ticari yapılar ve kentsel dönüşümde 28 yıllık deneyim. Arsadan anahtara kadar tek muhatap.",
    cta: "Projelerimiz",
    secondary: "Binanızı dönüştürelim",
  },
  stats: [
    { value: "28", label: "Yıllık deneyim" },
    { value: "42", label: "Tamamlanan proje" },
    { value: "3.400+", label: "Teslim edilen konut" },
    { value: "1,2 mn m²", label: "İnşaat alanı" },
  ],
  labels: {
    status: { ongoing: "İnşaat sürüyor", presale: "Ön satışta", done: "Tamamlandı" } as Record<ProjectStatus, string>,
    kind: { housing: "Konut", commercial: "Ticari", renewal: "Kentsel dönüşüm", contract: "Taahhüt" } as Record<ProjectKind, string>,
    unit: { homes: "konut", m2: "m²", units: "bağımsız bölüm" },
    delivery: "Teslim",
    progress: "İlerleme",
    floors: "kat",
    site: "Proje sitesi",
    all: "Tümü",
    city: "Konum",
    year: "Yıl",
    type: "Tür",
    size: "Büyüklük",
  },
  current: {
    eyebrow: "Devam eden projeler",
    title: "Şu an sahada olan projelerimiz.",
    lead: "Her projenin kendi satış sitesi var: daire planları, güncel stok ve şantiye ilerlemesi orada.",
    more: "Tüm projeler",
  },
  services: {
    eyebrow: "Ne yapıyoruz",
    title: "Arsadan anahtara, tek elden.",
    lead: "Projeyi tasarlayan, inşa eden ve satış sonrasında da arayabileceğiniz aynı ekip.",
    items: [
      {
        icon: "office",
        title: "Konut projeleri",
        text: "Arsa geliştirmeden satış sonrası hizmete kadar kendi markamızla konut üretiyoruz.",
        points: ["Arsa ve fizibilite", "Mimari ve mühendislik", "Satış ve teslim"],
      },
      {
        icon: "renew",
        title: "Kentsel dönüşüm",
        text: "Riskli yapı tespitinden tapuya kadar kat maliklerinin tek muhatabıyız.",
        points: ["Ücretsiz ön değerlendirme", "Kira yardımı başvurusu", "Aylık ilerleme raporu"],
      },
      {
        icon: "handshake",
        title: "Kat karşılığı",
        text: "Arsa sahipleriyle şeffaf paylaşım oranlarıyla ortak proje geliştiriyoruz.",
        points: ["İmar ve emsal analizi", "Noter onaylı sözleşme", "Teminat mektubu"],
      },
      {
        icon: "crane",
        title: "Taahhüt ve ticari yapılar",
        text: "Ofis, lojistik ve eğitim yapılarını anahtar teslim inşa ediyoruz.",
        points: ["Anahtar teslim yapım", "Proje yönetimi", "Kamu ve özel sektör"],
      },
    ] as Service[],
  },
  renewal: {
    eyebrow: "Kentsel dönüşüm",
    title: "Binanız yenilensin, siz yorulmayın.",
    lead: "Kat maliklerinin onayından tapuya kadar bütün süreci biz yürütüyoruz. Siz her ay fotoğraflı rapor alıyorsunuz.",
    cta: "Binanızı değerlendirelim",
    steps: [
      { title: "Ücretsiz ön değerlendirme", text: "Adres, tapu ve imar durumuna bakar, 7 gün içinde yazılı ön teklif veririz.", time: "1. hafta" },
      { title: "Malik toplantısı ve sözleşme", text: "Daire paylaşımını ve kat karşılığı oranını açıkça konuşur, noter onaylı sözleşme yaparız.", time: "1–2. ay" },
      { title: "Tespit, ruhsat ve tahliye", text: "Lisanslı kuruluşla riskli yapı tespiti, ruhsat ve kira yardımı başvurularını biz yaparız.", time: "2–4. ay" },
      { title: "Yıkım ve inşaat", text: "Her ay maliklere fotoğraflı ilerleme raporu ve şantiye ziyareti.", time: "4–22. ay" },
      { title: "Teslim ve tapu", text: "İskân, kat mülkiyetli tapu ve anahtar teslimi. Satış sonrası ekibimiz sizinle kalır.", time: "22–24. ay" },
    ] as Step[],
    benefits: [
      { icon: "users", title: "Tek muhatap", text: "Belediye, banka ve tespit kuruluşuyla yazışmaları biz yürütürüz." },
      { icon: "doc", title: "Şeffaf sözleşme", text: "Paylaşım oranı, teslim tarihi ve gecikme cezası sözleşmede yazar." },
      { icon: "chart", title: "Aylık rapor", text: "Her ay fotoğraf ve yüzdeyle ilerleme raporu maliklere gönderilir." },
      { icon: "shield", title: "Teminat", text: "Sözleşmeyle birlikte banka teminat mektubu veririz." },
    ] as Value[],
    formTitle: "Binanızı değerlendirelim",
    formLead: "Bilgileri gönderin, 7 gün içinde ücretsiz ön değerlendirme ile dönelim.",
    form: {
      district: "İl / ilçe",
      districtPh: "örn. Bornova, İzmir",
      age: "Bina yaşı",
      ages: ["20 yıldan az", "20–30 yıl", "30–40 yıl", "40 yıldan fazla"],
      units: "Daire sayısı",
      role: "Rolünüz",
      roles: ["Kat maliki", "Bina yöneticisi", "Arsa sahibi", "Diğer"],
      submit: "Ön değerlendirme iste",
    },
    faq: [
      { q: "Kaç malikin onayı gerekiyor?", a: "6306 sayılı Kanun'a göre riskli yapılarda hisselerin en az üçte iki çoğunluğuyla karar alınabilir. Toplantıları ve tutanakları biz hazırlarız." },
      { q: "Kira yardımı alabilir miyim?", a: "Riskli yapı tespiti yapılan binalarda maliklere ve kiracılara kira yardımı yapılabilir. Başvuruyu sizin adınıza takip ederiz." },
      { q: "Süreç ne kadar sürer?", a: "Binanın büyüklüğüne göre değişmekle birlikte sözleşmeden anahtar teslimine ortalama 20–24 ay sürer." },
      { q: "Dairem büyür mü?", a: "İmar durumu ve emsale bağlıdır. Ön değerlendirmede yeni daire büyüklüklerini yazılı olarak paylaşırız." },
      { q: "Masrafları kim karşılıyor?", a: "Kat karşılığı modelinde yıkım, proje, ruhsat ve inşaat masrafları firmamıza aittir. Ayrıntılar sözleşmede yazar." },
    ],
  },
  why: {
    eyebrow: "Neden Karaca",
    title: "28 yılda öğrendiğimiz dört şey.",
    items: [
      { icon: "calendar", title: "Zamanında teslim", text: "Teslim tarihini sözleşmeye yazarız; gecikmenin bedelini biz öderiz." },
      { icon: "helmet", title: "Önce iş güvenliği", text: "Her şantiyede tam zamanlı İSG uzmanı ve günlük saha denetimi." },
      { icon: "ruler", title: "Kendi mühendislik ekibimiz", text: "Statik, mimari ve elektrik-mekanik ekibimiz şirket içinde." },
      { icon: "key", title: "Satış sonrası hizmet", text: "Teslimden sonra da ulaşabileceğiniz müşteri hizmetleri ekibi." },
    ] as Value[],
    safety: { value: "1,8 milyon", label: "Kazasız çalışma saati" },
  },
  references: {
    eyebrow: "Referanslar",
    title: "Tamamladığımız projeler.",
    more: "Tüm referanslar",
  },
  news: {
    eyebrow: "Haberler",
    title: "Sahadan son gelişmeler.",
    items: [
      { date: "2026-11-24", title: "Nara Residence'ta A Blok'ta duvar örümü başladı", text: "Urla'daki projemizde kaba inşaat %41'e ulaştı." },
      { date: "2026-10-15", title: "Park Avlu Evleri'nde cephe çalışmaları sürüyor", text: "Bursa Nilüfer'deki projemizde ilk etap teslimine 10 ay kaldı." },
      { date: "2026-09-02", title: "Vertika Kule ön satışa açıldı", text: "Levent'teki 46 katlı projemizin satış ofisi ziyaretçilerini bekliyor." },
    ],
  },
  about: {
    eyebrow: "Kurumsal",
    title: "Kurumsal",
    lead: "1998'de İzmir'de küçük bir taahhüt firması olarak kurulduk. Bugün üç şehirde konut, ticari yapı ve kentsel dönüşüm projeleri yürütüyoruz.",
    storyTitle: "Bir aile şirketinden, üç şehirde bir yapı firmasına.",
    story: [
      "Karaca İnşaat, ilk yıllarında kamu binaları ve sanayi yapıları için taahhüt işleri yaptı. 2004'te ilk konut projemizi teslim ettik; o günden beri 3.400'den fazla aileye anahtar verdik.",
      "Bugün İzmir'deki genel merkezimizde mimari, statik ve elektrik-mekanik ekiplerimiz bir arada çalışıyor. Bursa ve İstanbul'daki ofislerimizle projelerimizi yerinde yönetiyoruz.",
    ],
    values: [
      { icon: "calendar", title: "Söz", text: "Teslim tarihi bir hedef değil, sözleşme maddesidir." },
      { icon: "doc", title: "Şeffaflık", text: "Alıcı ve maliklere şantiyeyi her ay raporlarız." },
      { icon: "helmet", title: "Güvenlik", text: "Sahada herkes eve sağ salim döner." },
      { icon: "leaf", title: "Sorumluluk", text: "Enerji verimli, uzun ömürlü yapılar üretiriz." },
    ] as Value[],
    timelineTitle: "Kilometre taşları",
    timeline: [
      { year: "1998", text: "İzmir'de taahhüt firması olarak kuruluş." },
      { year: "2004", text: "İlk konut projesi: Göztepe'de 48 konut teslim edildi." },
      { year: "2011", text: "Ticari yapılara geçiş; ilk ofis binası tamamlandı." },
      { year: "2016", text: "Bursa ofisinin açılışı." },
      { year: "2019", text: "İstanbul ofisi ve Konak Ticaret Merkezi teslimi." },
      { year: "2023", text: "Kentsel dönüşüm biriminin kurulması." },
      { year: "2026", text: "Nara Residence, Park Avlu Evleri ve Vertika Kule sahada." },
    ],
    qualityTitle: "Kalite ve iş güvenliği",
    qualityText: "Her şantiyede tam zamanlı iş sağlığı ve güvenliği uzmanı, haftalık kalite denetimi ve malzeme kabul testleri. Yapı denetim kuruluşlarıyla tüm süreç kayıt altında.",
    docs: ["Müteahhitlik yetki belgesi (A grubu)", "Kalite yönetim sistemi", "İş sağlığı ve güvenliği yönetim sistemi", "Çevre yönetim sistemi"],
    officesTitle: "Ofislerimiz",
    offices: [
      { city: "İzmir · Genel merkez", address: "Ankara Cad. No: 81, Karaca Plaza Kat 9, Bayraklı" },
      { city: "Bursa", address: "Fatih Sultan Mehmet Bulv. No: 214, Nilüfer" },
      { city: "İstanbul", address: "Büyükdere Cad. No: 120, Levent" },
    ],
    careerTitle: "Bizimle çalışın",
    careerText: "Saha mühendisi, mimar ve İSG uzmanı arıyoruz. Özgeçmişinizi gönderin, uygun pozisyon açıldığında size ulaşalım.",
    careerCta: "Özgeçmiş gönderin",
  },
  projectsPage: {
    eyebrow: "Projeler",
    title: "Projeler",
    lead: "Devam eden konut projelerimiz, tamamladığımız ticari yapılar ve kentsel dönüşümler.",
    currentTitle: "Devam eden projeler",
    doneTitle: "Tüm projeler",
    tableTitle: "Referans listesi",
  },
  cta: {
    eyebrow: "Birlikte çalışalım",
    title: "Arsanız ya da binanız için konuşalım.",
    text: "Kat karşılığı, kentsel dönüşüm ya da taahhüt; ilk görüşme ve ön değerlendirme ücretsiz.",
    primary: "Teklif alın",
  },
  contact: {
    eyebrow: "İletişim",
    title: "İletişim",
    lead: "Konut satışı, kentsel dönüşüm, kat karşılığı ya da iş birliği için yazın; aynı gün dönüş yapalım.",
    formTitle: "Bize yazın",
    formLead: "Konuyu seçin, ilgili ekibimiz sizi arasın.",
    topic: "Konu",
    topics: ["Konut satış", "Kentsel dönüşüm", "Arsa / kat karşılığı", "Taahhüt / iş birliği", "İnsan kaynakları", "Diğer"],
    email: "E-posta",
    submit: "Gönder",
    hoursTitle: "Çalışma saatleri",
    hours: [
      { days: "Pazartesi – Cuma", time: "08:30 – 18:00" },
      { days: "Cumartesi", time: "09:00 – 14:00" },
    ],
    directions: "Yol tarifi al",
    call: "Arayın",
  },
  footer: {
    tagline: "1998'den beri konut, ticari yapı ve kentsel dönüşüm. İzmir · Bursa · İstanbul.",
    projects: "Projeler",
    company: "Firma",
    rights: "Tüm hakları saklıdır.",
  },
  legal: {
    render: "Görseller temsilidir.",
    concept: "Karaca İnşaat bir konsept çalışmadır. Firma adı, adres, belgeler ve rakamlar örnektir.",
  },
};

export type Texts = typeof tr;

const en: Texts = {
  nav: {
    home: "Home",
    about: "About",
    projects: "Projects",
    renewal: "Urban renewal",
    contact: "Contact",
    cta: "Get a quote",
    menu: "Menu",
  },
  hero: {
    eyebrow: "Since 1998 · İzmir · Bursa · İstanbul",
    title: "On the date we promise, at the quality we promise.",
    text: "28 years of housing projects, commercial buildings and urban renewal. One partner from land to keys.",
    cta: "Our projects",
    secondary: "Renew your building",
  },
  stats: [
    { value: "28", label: "Years of experience" },
    { value: "42", label: "Projects completed" },
    { value: "3,400+", label: "Homes delivered" },
    { value: "1.2 mn m²", label: "Built area" },
  ],
  labels: {
    status: { ongoing: "Under construction", presale: "Pre-sale", done: "Completed" },
    kind: { housing: "Housing", commercial: "Commercial", renewal: "Urban renewal", contract: "Contracting" },
    unit: { homes: "homes", m2: "m²", units: "units" },
    delivery: "Delivery",
    progress: "Progress",
    floors: "floors",
    site: "Project site",
    all: "All",
    city: "Location",
    year: "Year",
    type: "Type",
    size: "Size",
  },
  current: {
    eyebrow: "Current projects",
    title: "Our projects on site right now.",
    lead: "Each project has its own sales site, with floor plans, live availability and construction progress.",
    more: "All projects",
  },
  services: {
    eyebrow: "What we do",
    title: "From land to keys, in one hand.",
    lead: "The same team designs it, builds it, and answers your call after handover.",
    items: [
      {
        icon: "office",
        title: "Housing projects",
        text: "We develop homes under our own brand, from land acquisition to after-sales service.",
        points: ["Land and feasibility", "Architecture and engineering", "Sales and handover"],
      },
      {
        icon: "renew",
        title: "Urban renewal",
        text: "From the seismic risk report to the title deed, we are the owners' single point of contact.",
        points: ["Free first assessment", "Rent support application", "Monthly progress report"],
      },
      {
        icon: "handshake",
        title: "Land partnerships",
        text: "We develop projects with landowners on clear, written sharing ratios.",
        points: ["Zoning and density analysis", "Notarised agreement", "Bank guarantee"],
      },
      {
        icon: "crane",
        title: "Contracting and commercial",
        text: "We build offices, logistics and education buildings on a turnkey basis.",
        points: ["Turnkey construction", "Project management", "Public and private clients"],
      },
    ],
  },
  renewal: {
    eyebrow: "Urban renewal",
    title: "Renew your building, without the hassle.",
    lead: "We run the whole process, from the owners' approval to the title deeds. You get a photo report every month.",
    cta: "Get your building assessed",
    steps: [
      { title: "Free first assessment", text: "We check the address, title and zoning, and send a written proposal within 7 days.", time: "Week 1" },
      { title: "Owners' meeting and agreement", text: "We agree the flat allocation and sharing ratio openly, then sign a notarised contract.", time: "Months 1–2" },
      { title: "Survey, permits and move-out", text: "We handle the risk survey with a licensed firm, the permit and rent support applications.", time: "Months 2–4" },
      { title: "Demolition and construction", text: "A monthly photo report and site visit for the owners.", time: "Months 4–22" },
      { title: "Handover and title deeds", text: "Occupancy permit, individual title deeds and keys. Our after-sales team stays with you.", time: "Months 22–24" },
    ],
    benefits: [
      { icon: "users", title: "One contact", text: "We handle the paperwork with the municipality, bank and survey firm." },
      { icon: "doc", title: "Clear contract", text: "Sharing ratio, delivery date and delay penalty are all in writing." },
      { icon: "chart", title: "Monthly report", text: "Owners receive progress with photos and percentages every month." },
      { icon: "shield", title: "Guarantee", text: "We provide a bank guarantee letter with the contract." },
    ],
    formTitle: "Get your building assessed",
    formLead: "Send us the details and we will come back with a free first assessment within 7 days.",
    form: {
      district: "City / district",
      districtPh: "e.g. Bornova, İzmir",
      age: "Building age",
      ages: ["Under 20 years", "20–30 years", "30–40 years", "Over 40 years"],
      units: "Number of flats",
      role: "Your role",
      roles: ["Flat owner", "Building manager", "Landowner", "Other"],
      submit: "Request an assessment",
    },
    faq: [
      { q: "How many owners need to agree?", a: "Under Law No. 6306, owners holding at least two thirds of the shares can decide for buildings found to be at risk. We prepare the meetings and minutes." },
      { q: "Can I get rent support?", a: "Owners and tenants of buildings found to be at risk may receive rent support. We follow the application on your behalf." },
      { q: "How long does it take?", a: "It depends on the building, but from contract to keys takes around 20–24 months on average." },
      { q: "Will my flat get bigger?", a: "That depends on zoning and density. We share the new flat sizes in writing in the first assessment." },
      { q: "Who pays the costs?", a: "In the land-share model, demolition, design, permits and construction are paid by us. Details are in the contract." },
    ],
  },
  why: {
    eyebrow: "Why Karaca",
    title: "Four things 28 years taught us.",
    items: [
      { icon: "calendar", title: "On-time delivery", text: "The delivery date is in the contract, and we pay if we are late." },
      { icon: "helmet", title: "Safety first", text: "A full-time health and safety specialist and daily inspections on every site." },
      { icon: "ruler", title: "Our own engineers", text: "Structural, architectural and MEP teams work in-house." },
      { icon: "key", title: "After-sales care", text: "A customer care team you can reach long after handover." },
    ],
    safety: { value: "1.8 million", label: "Hours without lost-time accidents" },
  },
  references: {
    eyebrow: "References",
    title: "Projects we have completed.",
    more: "All references",
  },
  news: {
    eyebrow: "News",
    title: "Latest from our sites.",
    items: [
      { date: "2026-11-24", title: "Block A walls are going up at Nara Residence", text: "Our Urla project has reached 41% structural progress." },
      { date: "2026-10-15", title: "Façade works under way at Park Avlu Evleri", text: "Ten months to go until the first phase handover in Nilüfer, Bursa." },
      { date: "2026-09-02", title: "Vertika Kule opens for pre-sale", text: "The sales office of our 46-storey project in Levent is open to visitors." },
    ],
  },
  about: {
    eyebrow: "About us",
    title: "About",
    lead: "We were founded in İzmir in 1998 as a small contracting firm. Today we run housing, commercial and urban renewal projects in three cities.",
    storyTitle: "From a family business to a builder in three cities.",
    story: [
      "In its early years Karaca İnşaat built public and industrial buildings as a contractor. We delivered our first housing project in 2004, and have handed keys to more than 3,400 families since.",
      "Today our architecture, structural and MEP teams work together at our head office in İzmir, and our Bursa and İstanbul offices manage projects on the ground.",
    ],
    values: [
      { icon: "calendar", title: "Our word", text: "A delivery date is a contract clause, not a target." },
      { icon: "doc", title: "Transparency", text: "Buyers and owners get a site report every month." },
      { icon: "helmet", title: "Safety", text: "Everyone on site goes home safe." },
      { icon: "leaf", title: "Responsibility", text: "We build energy-efficient, long-lasting buildings." },
    ],
    timelineTitle: "Milestones",
    timeline: [
      { year: "1998", text: "Founded in İzmir as a contracting firm." },
      { year: "2004", text: "First housing project: 48 homes delivered in Göztepe." },
      { year: "2011", text: "Move into commercial buildings; first office building completed." },
      { year: "2016", text: "Bursa office opens." },
      { year: "2019", text: "İstanbul office and Konak Trade Centre delivered." },
      { year: "2023", text: "Urban renewal unit established." },
      { year: "2026", text: "Nara Residence, Park Avlu Evleri and Vertika Kule on site." },
    ],
    qualityTitle: "Quality and safety",
    qualityText: "A full-time health and safety specialist on every site, weekly quality audits and material acceptance tests. Every stage is recorded with the building inspection firms.",
    docs: ["Contractor licence (Group A)", "Quality management system", "Occupational health and safety system", "Environmental management system"],
    officesTitle: "Our offices",
    offices: [
      { city: "İzmir · Head office", address: "Ankara Cad. No: 81, Karaca Plaza Floor 9, Bayraklı" },
      { city: "Bursa", address: "Fatih Sultan Mehmet Bulv. No: 214, Nilüfer" },
      { city: "İstanbul", address: "Büyükdere Cad. No: 120, Levent" },
    ],
    careerTitle: "Work with us",
    careerText: "We are looking for site engineers, architects and safety specialists. Send your CV and we will reach out when a role opens.",
    careerCta: "Send your CV",
  },
  projectsPage: {
    eyebrow: "Projects",
    title: "Projects",
    lead: "Our ongoing housing projects, completed commercial buildings and urban renewals.",
    currentTitle: "Ongoing projects",
    doneTitle: "All projects",
    tableTitle: "Reference list",
  },
  cta: {
    eyebrow: "Let's work together",
    title: "Let's talk about your land or building.",
    text: "Land partnership, urban renewal or contracting: the first meeting and assessment are free.",
    primary: "Get a quote",
  },
  contact: {
    eyebrow: "Contact",
    title: "Contact",
    lead: "Write to us about home sales, urban renewal, land partnerships or collaboration; we reply the same day.",
    formTitle: "Write to us",
    formLead: "Pick a topic and the right team will call you.",
    topic: "Topic",
    topics: ["Home sales", "Urban renewal", "Land partnership", "Contracting / partnership", "Careers", "Other"],
    email: "Email",
    submit: "Send",
    hoursTitle: "Office hours",
    hours: [
      { days: "Monday – Friday", time: "08:30 – 18:00" },
      { days: "Saturday", time: "09:00 – 14:00" },
    ],
    directions: "Get directions",
    call: "Call",
  },
  footer: {
    tagline: "Homes, commercial buildings and urban renewal since 1998. İzmir · Bursa · İstanbul.",
    projects: "Projects",
    company: "Company",
    rights: "All rights reserved.",
  },
  legal: {
    render: "Images are representative.",
    concept: "Karaca İnşaat is a concept work. The company name, address, certificates and figures are examples.",
  },
};

export const content: Record<Locale, Texts> = { tr, en };

// "+902320000000" → "+90 232 000 00 00"
export function displayPhone(phone: string) {
  return phone.replace(/^\+90(\d{3})(\d{3})(\d{2})(\d{2})$/, "+90 $1 $2 $3 $4");
}

export function waLink(number: string, message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

// "2028-06" → "Haziran 2028", "2026-11-24" → "24 Kasım 2026", "2022" → "2022"
export function formatDate(iso: string, lang: Locale) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!m) return String(y);
  const date = new Date(Date.UTC(y, m - 1, d ?? 1));
  return date.toLocaleDateString(lang === "tr" ? "tr-TR" : "en-GB", {
    ...(d ? { day: "numeric" } : {}),
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

// Projenin ajans sitesindeki satış sitesi. Demo kopyalarında hepsi /demo/<slug>/ altında durur.
export const demoHref = (slug: string, lang: Locale) => `/demo/${slug}/${lang}`;

export const pct = (n: number, lang: Locale) => (lang === "tr" ? `%${n}` : `${n}%`);
