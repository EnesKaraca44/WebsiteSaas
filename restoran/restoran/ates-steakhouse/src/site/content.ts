// Ateş Steakhouse: menü verisi ve tüm metinler. KONSEPT ÇALIŞMA, her bilgi örnektir.
// Yasal kurallar (plan, bölüm 9): menüde servis, kuver veya masa ücreti ifadesi yok.
// Sitedeki fiyat işletmedekiyle aynı olmalıdır.
import type { Locale } from "@/kit/locales";
import type { PhotoKey } from "./Photo";

export type L = Record<Locale, string>;
export const pick = (l: L, lang: Locale) => l[lang];

// ---------- Çalışma saatleri ----------
// "Şu an açık mı?" rozeti için. Gün: 0 = Pazar … 6 = Cumartesi. Saatler İstanbul saatidir.
export const schedule = { days: [2, 3, 4, 5, 6, 0], opens: "18:00", closes: "23:30" };

// ---------- Menü (iki dilde, fiyat TL) ----------
export type MenuItem = { name: L; desc: L; price: number; signature?: boolean; photo?: PhotoKey };
export type MenuCategory = { id: string; title: L; note?: L; items: MenuItem[] };

export const menu: MenuCategory[] = [
  {
    id: "baslangic",
    title: { tr: "Başlangıçlar", en: "Starters" },
    items: [
      {
        name: { tr: "Közlenmiş patlıcan", en: "Charred aubergine" },
        desc: { tr: "Kahverengi tereyağı, ceviz, taze kekik", en: "Brown butter, walnut, fresh thyme" },
        price: 320,
      },
      {
        name: { tr: "Dana tartar", en: "Beef tartare" },
        desc: { tr: "Közlenmiş soğan, yumurta sarısı, kapari, ekşi maya ekmek", en: "Charred onion, egg yolk, capers, sourdough" },
        price: 520,
      },
      {
        name: { tr: "Közde ahtapot", en: "Charcoal octopus" },
        desc: { tr: "Fava, limon yağı, közlenmiş biber", en: "Fava, lemon oil, charred pepper" },
        price: 640,
      },
      {
        name: { tr: "Kemik iliği", en: "Roasted bone marrow" },
        desc: { tr: "Maydanoz salatası, kızarmış ekmek", en: "Parsley salad, toasted bread" },
        price: 480,
      },
    ],
  },
  {
    id: "et",
    title: { tr: "Közde et", en: "From the coals" },
    note: {
      tr: "Tüm etler 45 gün kuru dinlendirilir ve meşe közünde pişirilir. Pişirme derecesini siz seçersiniz.",
      en: "All beef is dry-aged for 45 days and cooked over oak embers. You choose how it is cooked.",
    },
    items: [
      {
        name: { tr: "Dry-aged ribeye, 400 g", en: "Dry-aged ribeye, 400 g" },
        desc: { tr: "Mermer dokulu antrikot, kömür tuzu, közlenmiş sarımsak", en: "Marbled rib, charcoal salt, roasted garlic" },
        price: 2450,
        signature: true,
        photo: "ribeye",
      },
      {
        name: { tr: "Dry-aged bonfile, 250 g", en: "Dry-aged fillet, 250 g" },
        desc: { tr: "Tuzlu tereyağı, biberiye, et suyu sosu", en: "Salted butter, rosemary, beef jus" },
        price: 2150,
        signature: true,
        photo: "bonfile",
      },
      {
        name: { tr: "Tomahawk, 1 kg (iki kişilik)", en: "Tomahawk, 1 kg (for two)" },
        desc: { tr: "Masada dilimlenir, üç sos ve iki yan ile", en: "Carved at the table, with three sauces and two sides" },
        price: 5900,
        signature: true,
        photo: "tomahawk",
      },
      {
        name: { tr: "Dana antrikot, 300 g", en: "Sirloin, 300 g" },
        desc: { tr: "Közlenmiş arpacık soğan, chimichurri", en: "Charred shallots, chimichurri" },
        price: 1950,
      },
      {
        name: { tr: "Kuzu pirzola", en: "Lamb chops" },
        desc: { tr: "Kekik, közlenmiş sarımsak, yoğurt", en: "Thyme, roasted garlic, yoghurt" },
        price: 1850,
      },
    ],
  },
  {
    id: "yan",
    title: { tr: "Yanlar ve soslar", en: "Sides and sauces" },
    items: [
      {
        name: { tr: "Trüflü patates püresi", en: "Truffle mash" },
        desc: { tr: "Tereyağlı, ipeksi", en: "Buttery and silky" },
        price: 340,
      },
      {
        name: { tr: "Közlenmiş mevsim sebzeleri", en: "Charred seasonal vegetables" },
        desc: { tr: "Zeytinyağı, deniz tuzu", en: "Olive oil, sea salt" },
        price: 280,
      },
      {
        name: { tr: "Mevsim yeşillikleri", en: "Seasonal greens" },
        desc: { tr: "Limon ve sızma zeytinyağı", en: "Lemon and extra virgin olive oil" },
        price: 260,
      },
      {
        name: { tr: "Üç sos tabağı", en: "Trio of sauces" },
        desc: { tr: "Chimichurri, karabiber, közlenmiş sarımsaklı tereyağı", en: "Chimichurri, peppercorn, roasted garlic butter" },
        price: 220,
      },
    ],
  },
  {
    id: "tatli",
    title: { tr: "Tatlılar", en: "Desserts" },
    items: [
      {
        name: { tr: "Sıcak çikolatalı kek", en: "Warm chocolate cake" },
        desc: { tr: "Tuzlu karamel, vanilyalı dondurma", en: "Salted caramel, vanilla ice cream" },
        price: 380,
        photo: "tatli",
      },
      {
        name: { tr: "Közlenmiş süt kreması", en: "Charred milk custard" },
        desc: { tr: "Karamelize şeker, fındık", en: "Caramelised sugar, hazelnut" },
        price: 360,
      },
      {
        name: { tr: "Mevsim meyveleri", en: "Seasonal fruit" },
        desc: { tr: "Bal ve kaymak ile", en: "With honey and clotted cream" },
        price: 300,
      },
    ],
  },
  {
    id: "icecek",
    title: { tr: "Şarap ve bar", en: "Wine and bar" },
    note: {
      tr: "Şişe şarap listemizi masada sommelier'imiz sunar.",
      en: "Our sommelier presents the full bottle list at your table.",
    },
    items: [
      {
        name: { tr: "Kırmızı şarap, kadeh", en: "Red wine, glass" },
        desc: { tr: "Öküzgözü – Boğazkere, Elazığ", en: "Öküzgözü – Boğazkere, Elazığ" },
        price: 420,
      },
      {
        name: { tr: "Beyaz şarap, kadeh", en: "White wine, glass" },
        desc: { tr: "Narince, Tokat", en: "Narince, Tokat" },
        price: 380,
      },
      {
        name: { tr: "Ateş Old Fashioned", en: "Ateş Old Fashioned" },
        desc: { tr: "Bourbon, isli şurup, portakal kabuğu", en: "Bourbon, smoked syrup, orange peel" },
        price: 520,
      },
      {
        name: { tr: "Craft bira", en: "Craft beer" },
        desc: { tr: "Şişe, 330 ml", en: "Bottle, 330 ml" },
        price: 260,
      },
      {
        name: { tr: "Ev yapımı limonata", en: "Homemade lemonade" },
        desc: { tr: "Taze nane ile", en: "With fresh mint" },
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
type Titled = { title: string; text: string };

export type Texts = {
  whatsappMessage: string;
  nav: {
    menu: string;
    reservation: string;
    story: string;
    events: string;
    gallery: string;
    contact: string;
    cta: string;
    open: string;
    close: string;
  };
  status: { open: string; opensToday: string; opensTomorrow: string; opensTuesday: string };
  hero: { eyebrow: string; title: string; text: string; cta: string; secondary: string };
  quick: { date: string; time: string; guests: string; submit: string; group: string };
  facts: { value: string; label: string }[];
  intro: { kicker: string; title: string; paragraphs: string[]; link: string };
  signatures: { kicker: string; title: string; lead: string; all: string };
  process: { kicker: string; title: string; steps: (Titled & { photo: PhotoKey })[] };
  room: { quote: string; text: string; cta: string };
  bar: { kicker: string; title: string; text: string; items: Titled[]; cta: string };
  eventsTeaser: { kicker: string; title: string; text: string; points: string[]; cta: string };
  press: { title: string; note: string; items: string[] };
  booking: { kicker: string; title: string; lead: string };
  info: {
    hoursTitle: string;
    hours: { day: string; time: string; closed?: boolean }[];
    addressTitle: string;
    phoneTitle: string;
    emailTitle: string;
    whatsapp: string;
    directions: string;
    parkingTitle: string;
    parking: string;
    transportTitle: string;
    transport: string[];
  };
  menuPage: {
    title: string;
    lead: string;
    qrTitle: string;
    qrText: string;
    price: string;
    ageNote: string;
    allergy: string;
    signature: string;
    doneness: { title: string; lead: string; levels: { name: string; temp: string; text: string; pick?: boolean }[]; pick: string };
    cta: { title: string; text: string; button: string };
  };
  reservation: {
    title: string;
    lead: string;
    formTitle: string;
    submit: string;
    date: string;
    time: string;
    people: string;
    message: string;
    note: string;
    success: string;
    times: string[];
    guests: string[];
    rulesTitle: string;
    rules: Titled[];
    groupNote: string;
    groupCta: string;
    altTitle: string;
    altText: string;
  };
  storyPage: {
    title: string;
    lead: string;
    chapters: Titled[];
    chefTitle: string;
    chefName: string;
    chefRole: string;
    chefText: string;
    chefQuote: string;
    chefNote: string;
    values: Titled[];
    suppliersTitle: string;
    suppliers: Titled[];
  };
  events: {
    title: string;
    lead: string;
    types: (Titled & { capacity: string; photo: PhotoKey })[];
    menusTitle: string;
    menusLead: string;
    menus: { name: string; price: number; items: string[] }[];
    perPerson: string;
    formTitle: string;
    submit: string;
    occasion: string;
    occasions: string[];
    date: string;
    people: string;
    menuChoice: string;
    menuChoices: string[];
    message: string;
    success: string;
  };
  gallery: { title: string; lead: string; items: { caption: string; photo: PhotoKey }[]; cta: string };
  contact: { title: string; lead: string; formTitle: string };
  footer: { tagline: string; hoursTitle: string; pagesTitle: string; contactTitle: string };
  legal: { prices: string; concept: string; representative: string };
};

const tr: Texts = {
  whatsappMessage: "Merhaba, Ateş Steakhouse için masa ayırtmak istiyorum.",
  nav: {
    menu: "Menü",
    reservation: "Rezervasyon",
    story: "Hikâyemiz",
    events: "Özel davetler",
    gallery: "Galeri",
    contact: "İletişim",
    cta: "Masa ayırtın",
    open: "Menüyü aç",
    close: "Kapat",
  },
  status: {
    open: "Şu an açığız · 23:30'a kadar",
    opensToday: "Bugün 18:00'de açılıyoruz",
    opensTomorrow: "Yarın 18:00'de açılıyoruz",
    opensTuesday: "Pazartesi kapalıyız · Salı 18:00'de açılıyoruz",
  },
  hero: {
    eyebrow: "Karaköy, İstanbul · Dry-aged steakhouse",
    title: "Közün ritmi.",
    text: "45 gün dinlendirilmiş dana, meşe közünde. Otuz iki kişilik loş bir salon, acele etmeyen bir mutfak.",
    cta: "Masa ayırtın",
    secondary: "Menüyü inceleyin",
  },
  quick: {
    date: "Tarih",
    time: "Saat",
    guests: "Kişi",
    submit: "Masa bul",
    group: "8 kişi ve üzeri için özel davet",
  },
  facts: [
    { value: "45 gün", label: "Kuru dinlendirme" },
    { value: "Meşe közü", label: "Tek ocak, tek ateş" },
    { value: "32 kişi", label: "Küçük, loş salon" },
    { value: "18:00", label: "Salı–Pazar açığız" },
  ],
  intro: {
    kicker: "Ateş acele etmez",
    title: "Az masa, sabırlı bir mutfak, yavaş geçen bir akşam.",
    paragraphs: [
      "Mutfağımızın tek ısı kaynağı meşe közü. Et, ocağa girmeden önce haftalarca dinlenir; ocakta ise yalnızca ihtiyacı kadar kalır.",
      "Salonu bilerek küçük tuttuk. Her masaya zaman ayırabilmek, her tabağı sıcağı sıcağına çıkarabilmek için.",
    ],
    link: "Hikâyemizi okuyun",
  },
  signatures: {
    kicker: "Her akşam közde",
    title: "İmza tabaklar",
    lead: "Misafirlerimizin en çok tercih ettiği üç kesim. Pişirme derecesini siz seçersiniz, gerisini köz halleder.",
    all: "Tüm menüyü görün",
  },
  process: {
    kicker: "Tabağa gelene kadar",
    title: "Üç adım, hiçbiri aceleye gelmez.",
    steps: [
      {
        title: "Seçim ve dinlendirme",
        text: "Mermer dokusu yüksek yerli besi dana, 2 °C'de ve kontrollü nemde 45 gün dinlenir. Lezzet yoğunlaşır, et yumuşar.",
        photo: "mermer-et",
      },
      {
        title: "Meşe közü",
        text: "Gaz yok, elektrik yok. Gün boyu yanan meşe odunu közünde, her kesim kendi süresinde pişer.",
        photo: "izgara-ates",
      },
      {
        title: "Masada dilim",
        text: "Et dinlendirilir, masanızda dilimlenir. Yanında tuzlu tereyağı, kömür tuzu ve üç sos.",
        photo: "kesim",
      },
    ],
  },
  room: {
    quote: "Alçak ışık, sıcak taş, yavaş bir akşam.",
    text: "Otuz iki kişilik salonumuzda her masa közün sıcaklığını hisseder. Özel günleriniz için tüm salonu kapatabilirsiniz.",
    cta: "Salonu görün",
  },
  bar: {
    kicker: "Şarap ve bar",
    title: "Ete eşlik eden kadehler.",
    text: "Anadolu bağlarından seçtiğimiz şaraplar ve közün isini taşıyan klasik kokteyller. Sommelier'imiz tabağınıza uygun kadehi önerir.",
    items: [
      { title: "Anadolu ağırlıklı şarap listesi", text: "Öküzgözü, Boğazkere, Kalecik Karası, Narince" },
      { title: "İmza kokteyller", text: "İsli Old Fashioned, közlenmiş biberli Bloody Mary" },
    ],
    cta: "Şarap ve bar menüsü",
  },
  eventsTeaser: {
    kicker: "Özel davetler",
    title: "Kutlamanız için tüm salon sizin.",
    text: "Doğum günü, iş yemeği ya da yakın bir kutlama. Size özel set menü, karşılama içkisi ve masada dilimlenen tomahawk.",
    points: ["12 kişiye kadar özel oda", "32 kişiyle salonu kapatma", "Kişi başı set menüler"],
    cta: "Davet talebi oluşturun",
  },
  press: {
    title: "Basında Ateş",
    note: "Örnek yayın adlarıdır; gerçek restoranda gerçek kaynaklar yazılır.",
    items: ["Lezzet Notları", "Sofra Rehberi", "Şehir Mutfağı Ödülleri"],
  },
  booking: {
    kicker: "Rezervasyon",
    title: "Bu akşam için bir masa?",
    lead: "Tarihi, saati ve kişi sayısını seçin. Talebinizi aldığımızda WhatsApp'tan onaylıyoruz.",
  },
  info: {
    hoursTitle: "Çalışma saatleri",
    hours: [
      { day: "Salı – Pazar", time: "18:00 – 23:30" },
      { day: "Mutfak son sipariş", time: "22:45" },
      { day: "Pazartesi", time: "Kapalı", closed: true },
    ],
    addressTitle: "Adres",
    phoneTitle: "Telefon",
    emailTitle: "E-posta",
    whatsapp: "WhatsApp'tan yazın",
    directions: "Yol tarifi alın",
    parkingTitle: "Vale",
    parking: "Akşam 18:00'den itibaren kapıda vale hizmetimiz var.",
    transportTitle: "Nasıl gelinir?",
    transport: ["Karaköy tramvay durağına 4 dakika yürüme", "Karaköy iskelesine 6 dakika yürüme"],
  },
  menuPage: {
    title: "Menü",
    lead: "Kısa bir menü, iyi yapılmış tabaklar. Menü mevsime göre değişir; fiyatlar restorandaki fiyatlarla aynıdır.",
    qrTitle: "Masadaki QR menü",
    qrText: "Masanızdaki kodu telefonunuzla okutun, bu menü açılsın. Fiyat değişiklikleri buraya anında yansır.",
    price: "Fiyatlar TL cinsindendir.",
    ageNote: "Alkollü içecekler 18 yaş üzeri misafirlerimize servis edilir.",
    allergy: "Alerjiniz ya da özel bir diyetiniz varsa lütfen sipariş öncesi bize söyleyin.",
    signature: "İmza",
    doneness: {
      title: "Pişirme dereceleri",
      lead: "Etin iç sıcaklığına göre dört derece. Kararsızsanız şefin önerisiyle başlayın.",
      levels: [
        { name: "Az pişmiş", temp: "50 °C", text: "Kırmızı, serin bir merkez" },
        { name: "Orta az", temp: "55 °C", text: "Pembe, sulu, en yumuşak hali", pick: true },
        { name: "Orta", temp: "60 °C", text: "Açık pembe, daha sıkı doku" },
        { name: "Orta iyi", temp: "65 °C", text: "Hafif pembe, iyice mühürlü" },
      ],
      pick: "Şefin önerisi",
    },
    cta: {
      title: "Menüyü beğendiniz mi?",
      text: "Masanızı şimdiden ayırtın; tomahawk gibi sınırlı kesimleri rezervasyonda not edebilirsiniz.",
      button: "Masa ayırtın",
    },
  },
  reservation: {
    title: "Rezervasyon",
    lead: "Tarih, saat ve kişi sayısını seçin. Talebiniz bize ulaştığında masanızı WhatsApp veya telefonla onaylıyoruz.",
    formTitle: "Masa talebi",
    submit: "Rezervasyon talebi gönder",
    date: "Tarih",
    time: "Saat",
    people: "Kişi sayısı",
    message: "Özel bir not (doğum günü, alerji, tomahawk ayırma…)",
    note: "Bu bir talep formudur. Rezervasyonunuz, onay mesajımızla kesinleşir.",
    success: "Teşekkürler! Talebiniz bize ulaştı. Masanızı kısa süre içinde WhatsApp'tan onaylayacağız.",
    times: ["18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00"],
    guests: ["1", "2", "3", "4", "5", "6", "7"],
    rulesTitle: "Bilmeniz gerekenler",
    rules: [
      { title: "Gecikme", text: "Masanızı 15 dakika boyunca tutuyoruz. Gecikecekseniz lütfen arayın." },
      { title: "İptal ve değişiklik", text: "En az 4 saat önce haber vermeniz yeterli." },
      { title: "Kıyafet", text: "Şık ve rahat (smart casual)." },
      { title: "Tomahawk", text: "Her akşam sınırlı sayıda; rezervasyonda belirtirseniz sizin için ayırırız." },
    ],
    groupNote: "8 kişi ve üzeri gruplar için özel davet formumuzu kullanın.",
    groupCta: "Özel davet talebi",
    altTitle: "Hemen konuşmak ister misiniz?",
    altText: "Aynı gün rezervasyonları için en hızlı yol WhatsApp ya da telefon.",
  },
  storyPage: {
    title: "Hikâyemiz",
    lead: "Bir ocak, bir ateş ve acele etmeyen bir mutfak.",
    chapters: [
      {
        title: "Bir ocakla başladı",
        text: "Ateş, Karaköy'ün arka sokaklarında eski bir taş depoda açıldı. İlk günden beri tek bir kuralımız var: et, yalnızca meşe közünde pişer.",
      },
      {
        title: "Sabrın lezzeti",
        text: "Kendi dinlendirme dolabımızda her kesim 45 gün bekler. Bu süre eti yumuşatır, lezzetini derinleştirir. Kısayolu yok.",
      },
    ],
    chefTitle: "Mutfakta",
    chefName: "Şef Murat Kaya",
    chefRole: "Mutfak şefi",
    chefText:
      "Ateşle pişirmeyi ailesinden öğrendi, yıllarca İstanbul ve Londra'daki ızgara mutfaklarında çalıştı. Menüyü kısa tutar: az şey, ama iyi.",
    chefQuote: "Köz size ne zaman hazır olduğunu söyler. Bizim işimiz onu dinlemek.",
    chefNote: "Örnek profil. Gerçek restoranda şefin kendi fotoğrafı ve özgeçmişi yer alır.",
    values: [
      { title: "Az masa", text: "Her masaya zaman ve dikkat kalsın diye salonu küçük tuttuk." },
      { title: "Mevsim", text: "Yanlar mevsime göre değişir; et her zaman aynı özenle." },
      { title: "Sabır", text: "Dinlendirme, mühürleme, dilimleme. Hiçbiri aceleye gelmez." },
    ],
    suppliersTitle: "Birlikte çalıştığımız üreticiler",
    suppliers: [
      { title: "Trakya'dan besi dana", text: "Meralarda büyüyen, mermer dokusu yüksek yerli ırklar." },
      { title: "Istranca'dan meşe odunu", text: "Kurutulmuş, sertifikalı ve sürdürülebilir kesim." },
      { title: "Ege'den zeytinyağı", text: "Küçük bir aile işletmesinin erken hasat yağı." },
    ],
  },
  events: {
    title: "Özel davetler",
    lead: "Doğum günü, iş yemeği ya da tüm salonu kapatacağınız bir kutlama. Menüyü ve düzeni birlikte planlıyoruz.",
    types: [
      { title: "Özel oda", text: "Ana salondan ayrı, kapısı kapanan bir oda. İş yemekleri ve aile kutlamaları için.", capacity: "8–12 kişi", photo: "ozel-salon" },
      { title: "Salonu kapatma", text: "Tüm salon ve bar sizin. Karşılama içkisi, set menü ve size özel müzik.", capacity: "20–32 kişi", photo: "salon" },
      { title: "Şefin masası", text: "Ocağın karşısında, şefin her tabağı anlattığı yedi kurs bir akşam.", capacity: "4–6 kişi", photo: "mutfak" },
    ],
    menusTitle: "Set menüler",
    menusLead: "Fiyatlar kişi başıdır. İçecekler ve şarap eşleştirmesi ayrıca planlanır.",
    menus: [
      { name: "Köz menüsü", price: 3900, items: ["Paylaşımlı başlangıç tabağı", "Dry-aged bonfile, 250 g", "İki yan ve üç sos", "Sıcak çikolatalı kek"] },
      { name: "Ateş menüsü", price: 5400, items: ["Karşılama içkisi", "Tartar ve közde ahtapot", "Masada dilimlenen tomahawk", "Üç yan, üç sos", "Tatlı tabağı"] },
    ],
    perPerson: "kişi başı",
    formTitle: "Davet talebi",
    submit: "Teklif isteyin",
    occasion: "Davet türü",
    occasions: ["Doğum günü", "İş yemeği", "Özel oda", "Salonu kapatma", "Diğer"],
    date: "Tarih",
    people: "Kişi sayısı",
    menuChoice: "Menü tercihi",
    menuChoices: ["Köz menüsü", "Ateş menüsü", "Şefle konuşmak istiyorum"],
    message: "Davetinizden kısaca bahsedin",
    success: "Teşekkürler! Etkinlik ekibimiz 24 saat içinde size bir teklifle dönecek.",
  },
  gallery: {
    title: "Galeri",
    lead: "Közden salona, bir akşamdan kareler.",
    items: [
      { caption: "Meşe közü", photo: "koz" },
      { caption: "Ana salon", photo: "salon" },
      { caption: "Dry-aged ribeye", photo: "ribeye" },
      { caption: "Kadehte Öküzgözü", photo: "sarap" },
      { caption: "Masada dilim", photo: "kesim" },
      { caption: "Tomahawk ocakta", photo: "tomahawk" },
      { caption: "Özel oda", photo: "ozel-salon" },
      { caption: "Son dokunuş", photo: "sos" },
      { caption: "Bonfile", photo: "bonfile" },
      { caption: "İsli Old Fashioned", photo: "kokteyl" },
      { caption: "Mutfakta", photo: "mutfak" },
      { caption: "Sıcak çikolatalı kek", photo: "tatli" },
    ],
    cta: "Bu akşam sizi de bekleriz",
  },
  contact: {
    title: "İletişim",
    lead: "Adres, saatler ve ulaşım. Sorularınız için bize yazabilir ya da arayabilirsiniz.",
    formTitle: "Bize yazın",
  },
  footer: {
    tagline: "Dry-aged et, meşe közü, yavaş bir akşam.",
    hoursTitle: "Saatler",
    pagesTitle: "Sayfalar",
    contactTitle: "İletişim",
  },
  legal: {
    prices: "Fiyatlar TL cinsindendir ve restorandaki fiyatlarla aynıdır.",
    concept: "Ateş Steakhouse bir konsept çalışmadır. İsim, adres ve fiyatlar örnektir.",
    representative: "Görseller temsilidir.",
  },
};

const en: Texts = {
  whatsappMessage: "Hello, I would like to book a table at Ateş Steakhouse.",
  nav: {
    menu: "Menu",
    reservation: "Reservations",
    story: "Our story",
    events: "Private dining",
    gallery: "Gallery",
    contact: "Contact",
    cta: "Book a table",
    open: "Open menu",
    close: "Close",
  },
  status: {
    open: "Open now · until 11:30 pm",
    opensToday: "Opening today at 6 pm",
    opensTomorrow: "Opening tomorrow at 6 pm",
    opensTuesday: "Closed on Mondays · Opening Tuesday at 6 pm",
  },
  hero: {
    eyebrow: "Karaköy, Istanbul · Dry-aged steakhouse",
    title: "The rhythm of embers.",
    text: "Beef dry-aged for 45 days, cooked over oak embers. A low-lit room of thirty-two seats and a kitchen that never hurries.",
    cta: "Book a table",
    secondary: "See the menu",
  },
  quick: {
    date: "Date",
    time: "Time",
    guests: "Guests",
    submit: "Find a table",
    group: "Private dining for 8 or more",
  },
  facts: [
    { value: "45 days", label: "Dry ageing" },
    { value: "Oak embers", label: "One hearth, one fire" },
    { value: "32 seats", label: "A small, low-lit room" },
    { value: "6 pm", label: "Open Tuesday to Sunday" },
  ],
  intro: {
    kicker: "Fire does not hurry",
    title: "Few tables, a patient kitchen, a slow evening.",
    paragraphs: [
      "The only heat in our kitchen is oak embers. The meat rests for weeks before it reaches the hearth, and stays there only as long as it needs.",
      "We kept the room small on purpose, so every table gets our time and every plate leaves the kitchen hot.",
    ],
    link: "Read our story",
  },
  signatures: {
    kicker: "On the embers every night",
    title: "Signature cuts",
    lead: "The three cuts our guests order most. You choose how it is cooked; the embers do the rest.",
    all: "See the full menu",
  },
  process: {
    kicker: "Before it reaches your plate",
    title: "Three steps, none of them rushed.",
    steps: [
      {
        title: "Selection and ageing",
        text: "Highly marbled local beef rests for 45 days at 2 °C with controlled humidity. The flavour deepens and the meat turns tender.",
        photo: "mermer-et",
      },
      {
        title: "Oak embers",
        text: "No gas, no electricity. Every cut cooks in its own time over oak that burns all day.",
        photo: "izgara-ates",
      },
      {
        title: "Carved at the table",
        text: "The meat rests, then is carved at your table. With salted butter, charcoal salt and three sauces.",
        photo: "kesim",
      },
    ],
  },
  room: {
    quote: "Low light, warm stone, a slow evening.",
    text: "In our thirty-two seat room every table feels the warmth of the embers. For special occasions you can have the whole room.",
    cta: "See the room",
  },
  bar: {
    kicker: "Wine and bar",
    title: "Glasses that suit the meat.",
    text: "Wines from Anatolian vineyards and classic cocktails carrying a hint of smoke. Our sommelier suggests the right glass for your plate.",
    items: [
      { title: "An Anatolian wine list", text: "Öküzgözü, Boğazkere, Kalecik Karası, Narince" },
      { title: "Signature cocktails", text: "Smoked Old Fashioned, charred-pepper Bloody Mary" },
    ],
    cta: "Wine and bar menu",
  },
  eventsTeaser: {
    kicker: "Private dining",
    title: "The whole room for your celebration.",
    text: "A birthday, a business dinner or a close celebration. A set menu made for you, a welcome drink and a tomahawk carved at the table.",
    points: ["A private room for up to 12", "Full room hire for 32", "Set menus per guest"],
    cta: "Plan an event",
  },
  press: {
    title: "Ateş in the press",
    note: "Sample publication names; a real restaurant lists real sources.",
    items: ["Taste Notes", "Table Guide", "City Kitchen Awards"],
  },
  booking: {
    kicker: "Reservations",
    title: "A table for tonight?",
    lead: "Choose a date, time and party size. We confirm your table on WhatsApp once your request reaches us.",
  },
  info: {
    hoursTitle: "Opening hours",
    hours: [
      { day: "Tuesday – Sunday", time: "6 pm – 11:30 pm" },
      { day: "Last kitchen order", time: "10:45 pm" },
      { day: "Monday", time: "Closed", closed: true },
    ],
    addressTitle: "Address",
    phoneTitle: "Phone",
    emailTitle: "Email",
    whatsapp: "Message us on WhatsApp",
    directions: "Get directions",
    parkingTitle: "Valet",
    parking: "Valet parking at the door from 6 pm.",
    transportTitle: "Getting here",
    transport: ["4 minutes' walk from Karaköy tram stop", "6 minutes' walk from Karaköy ferry pier"],
  },
  menuPage: {
    title: "Menu",
    lead: "A short menu of plates done well. It changes with the season; prices are the same as in the restaurant.",
    qrTitle: "QR menu at your table",
    qrText: "Scan the code on your table to open this menu. Price changes appear here instantly.",
    price: "Prices are in Turkish lira.",
    ageNote: "Alcoholic drinks are served to guests aged 18 and over.",
    allergy: "If you have an allergy or a special diet, please tell us before you order.",
    signature: "Signature",
    doneness: {
      title: "How it is cooked",
      lead: "Four levels by core temperature. If you are unsure, start with the chef's choice.",
      levels: [
        { name: "Rare", temp: "50 °C", text: "A red, cool centre" },
        { name: "Medium rare", temp: "55 °C", text: "Pink, juicy, at its most tender", pick: true },
        { name: "Medium", temp: "60 °C", text: "Light pink, firmer texture" },
        { name: "Medium well", temp: "65 °C", text: "A hint of pink, well seared" },
      ],
      pick: "Chef's choice",
    },
    cta: {
      title: "Like what you see?",
      text: "Book your table now; you can reserve limited cuts such as the tomahawk in your booking note.",
      button: "Book a table",
    },
  },
  reservation: {
    title: "Reservations",
    lead: "Choose a date, time and party size. Once your request reaches us, we confirm your table by WhatsApp or phone.",
    formTitle: "Table request",
    submit: "Send booking request",
    date: "Date",
    time: "Time",
    people: "Guests",
    message: "A note for us (birthday, allergy, reserve a tomahawk…)",
    note: "This is a request form. Your booking is confirmed by our reply.",
    success: "Thank you! Your request has reached us. We will confirm your table on WhatsApp shortly.",
    times: ["18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00"],
    guests: ["1", "2", "3", "4", "5", "6", "7"],
    rulesTitle: "Good to know",
    rules: [
      { title: "Late arrival", text: "We hold your table for 15 minutes. Please call if you are running late." },
      { title: "Cancellations", text: "Just let us know at least 4 hours ahead." },
      { title: "Dress code", text: "Smart casual." },
      { title: "Tomahawk", text: "Limited every night; mention it in your booking and we will set one aside." },
    ],
    groupNote: "For groups of 8 or more, please use our private dining form.",
    groupCta: "Private dining request",
    altTitle: "Prefer to talk now?",
    altText: "For same-day bookings, WhatsApp or a call is the quickest way.",
  },
  storyPage: {
    title: "Our story",
    lead: "One hearth, one fire and a kitchen that does not hurry.",
    chapters: [
      {
        title: "It started with a hearth",
        text: "Ateş opened in an old stone warehouse in the back streets of Karaköy. Since day one we have had one rule: the meat is cooked over oak embers only.",
      },
      {
        title: "The taste of patience",
        text: "In our own ageing cabinet every cut waits 45 days. Time makes it tender and deepens the flavour. There is no shortcut.",
      },
    ],
    chefTitle: "In the kitchen",
    chefName: "Chef Murat Kaya",
    chefRole: "Head chef",
    chefText:
      "He learned to cook with fire from his family and spent years in grill kitchens in Istanbul and London. He keeps the menu short: a few things, done well.",
    chefQuote: "The embers tell you when they are ready. Our job is to listen.",
    chefNote: "Sample profile. A real restaurant shows the chef's own photo and background.",
    values: [
      { title: "Few tables", text: "We kept the room small so every table gets time and attention." },
      { title: "Season", text: "Sides change with the season; the meat always gets the same care." },
      { title: "Patience", text: "Ageing, searing, carving. None of it is rushed." },
    ],
    suppliersTitle: "The producers we work with",
    suppliers: [
      { title: "Beef from Thrace", text: "Pasture-raised local breeds with rich marbling." },
      { title: "Oak from the Istranca forests", text: "Seasoned, certified and sustainably cut." },
      { title: "Olive oil from the Aegean", text: "Early harvest oil from a small family farm." },
    ],
  },
  events: {
    title: "Private dining",
    lead: "A birthday, a business dinner or a celebration with the whole room to yourselves. We plan the menu and layout with you.",
    types: [
      { title: "Private room", text: "A separate room with its own door, for business dinners and family celebrations.", capacity: "8–12 guests", photo: "ozel-salon" },
      { title: "Full room hire", text: "The whole room and bar are yours. Welcome drinks, a set menu and your own music.", capacity: "20–32 guests", photo: "salon" },
      { title: "Chef's table", text: "Facing the hearth, a seven-course evening with the chef presenting every plate.", capacity: "4–6 guests", photo: "mutfak" },
    ],
    menusTitle: "Set menus",
    menusLead: "Prices are per guest. Drinks and wine pairing are planned separately.",
    menus: [
      { name: "Embers menu", price: 3900, items: ["Sharing starter plate", "Dry-aged fillet, 250 g", "Two sides and three sauces", "Warm chocolate cake"] },
      { name: "Ateş menu", price: 5400, items: ["Welcome drink", "Tartare and charcoal octopus", "Tomahawk carved at the table", "Three sides, three sauces", "Dessert platter"] },
    ],
    perPerson: "per guest",
    formTitle: "Event request",
    submit: "Ask for a quote",
    occasion: "Type of event",
    occasions: ["Birthday", "Business dinner", "Private room", "Full room hire", "Other"],
    date: "Date",
    people: "Guests",
    menuChoice: "Menu preference",
    menuChoices: ["Embers menu", "Ateş menu", "I would like to talk to the chef"],
    message: "Tell us a little about your event",
    success: "Thank you! Our events team will send you a quote within 24 hours.",
  },
  gallery: {
    title: "Gallery",
    lead: "From the embers to the room, moments from an evening.",
    items: [
      { caption: "Oak embers", photo: "koz" },
      { caption: "The main room", photo: "salon" },
      { caption: "Dry-aged ribeye", photo: "ribeye" },
      { caption: "A glass of Öküzgözü", photo: "sarap" },
      { caption: "Carved at the table", photo: "kesim" },
      { caption: "Tomahawk on the hearth", photo: "tomahawk" },
      { caption: "The private room", photo: "ozel-salon" },
      { caption: "The final touch", photo: "sos" },
      { caption: "Fillet", photo: "bonfile" },
      { caption: "Smoked Old Fashioned", photo: "kokteyl" },
      { caption: "In the kitchen", photo: "mutfak" },
      { caption: "Warm chocolate cake", photo: "tatli" },
    ],
    cta: "We would love to see you tonight",
  },
  contact: {
    title: "Contact",
    lead: "Address, opening hours and how to find us. Write or call us with any question.",
    formTitle: "Write to us",
  },
  footer: {
    tagline: "Dry-aged beef, oak embers, a slow evening.",
    hoursTitle: "Hours",
    pagesTitle: "Pages",
    contactTitle: "Contact",
  },
  legal: {
    prices: "Prices are in Turkish lira and are the same as in the restaurant.",
    concept: "Ateş Steakhouse is a concept work. The name, address and prices are examples.",
    representative: "Images are representative.",
  },
};

export const content: Record<Locale, Texts> = { tr, en };
