// Ova: tadım menüsü ve tüm metinler. KONSEPT ÇALIŞMA, her bilgi örnektir.
// Yasal kurallar (plan, bölüm 9): menüde servis, kuver veya masa ücreti ifadesi yok;
// sitedeki fiyat işletmedekiyle aynı olmalıdır.
import type { Locale } from "@/kit/locales";
import type { PhotoKey } from "./Photo";

export type L = Record<Locale, string>;

export const courses: { name: L; desc: L; photo?: PhotoKey }[] = [
  {
    name: { tr: "Ekmek ve tereyağı", en: "Bread and butter" },
    desc: { tr: "Ekşi mayalı köy ekmeği, kaymaktan çırpılmış tereyağı.", en: "Country sourdough, butter whipped from clotted cream." },
  },
  {
    name: { tr: "Çiğ levrek", en: "Raw sea bass" },
    desc: { tr: "Limon kabuğu, kereviz, erken hasat zeytinyağı.", en: "Lemon zest, celeriac, early harvest olive oil." },
    photo: "dish-greens",
  },
  {
    name: { tr: "Közlenmiş pancar", en: "Roasted beetroot" },
    desc: { tr: "Keçi peyniri, ceviz, kırmızı üzüm sirkesi.", en: "Goat's cheese, walnut, red grape vinegar." },
    photo: "dish-starter",
  },
  {
    name: { tr: "Mantar çorbası", en: "Mushroom broth" },
    desc: { tr: "Berrak, uzun demlenmiş, ince dilimlenmiş mantar.", en: "Clear, slow-brewed, with thinly sliced mushroom." },
  },
  {
    name: { tr: "Karides ve kereviz", en: "Prawn and celeriac" },
    desc: { tr: "Tereyağında karides, kereviz kreması, mor fesleğen.", en: "Butter-poached prawn, celeriac cream, purple basil." },
    photo: "dish-seafood",
  },
  {
    name: { tr: "Kuzu bonfile", en: "Lamb fillet" },
    desc: { tr: "Ege otları, nohut püresi, kısa sos.", en: "Aegean herbs, chickpea purée, short jus." },
  },
  {
    name: { tr: "Yoğurt ve nar", en: "Yoghurt and pomegranate" },
    desc: { tr: "Süzme yoğurt köpüğü, nar, kızarmış fındık, bal.", en: "Strained yoghurt mousse, pomegranate, toasted hazelnut, honey." },
    photo: "dish-dessert",
  },
];

export const prices = { seven: 4800, five: 3600, wine: 2400 };

export const formatTRY = (v: number, lang: Locale) =>
  new Intl.NumberFormat(lang === "tr" ? "tr-TR" : "en-GB", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(v);

type Titled = { title: string; text: string };

export type Texts = {
  whatsappMessage: string;
  nav: { items: { slug: string; label: string }[]; cta: string; menu: string };
  hero: { eyebrow: string; title: string; text: string; cta: string; secondary: string; season: string; seasonText: string; facts: string[] };
  intro: string;
  evening: { kicker: string; title: string; steps: (Titled & { time: string; photo: PhotoKey })[] };
  menu: {
    title: string;
    lead: string;
    season: string;
    options: { label: string; note: string; price: number; value: string }[];
    perPerson: string;
    choose: string;
    wineNote: string;
    veg: string;
    ageNote: string;
    priceNote: string;
    preview: string;
    all: string;
    pairing: Titled & { kicker: string };
  };
  chef: {
    title: string;
    lead: string;
    name: string;
    role: string;
    text: string;
    quote: string;
    note: string;
    link: string;
    principles: Titled[];
    producersTitle: string;
    producersLead: string;
    producers: { name: string; place: string; text: string }[];
  };
  gift: {
    kicker: string;
    title: string;
    text: string;
    points: string[];
    formTitle: string;
    submit: string;
    menuLabel: string;
    recipient: string;
    success: string;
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
    guests: string[];
    menuLabel: string;
    menuOptions: string[];
    notes: string;
    success: string;
    rulesTitle: string;
    rules: string[];
    note: string;
    groupNote: string;
  };
  info: {
    hoursTitle: string;
    hours: { day: string; time: string; closed?: boolean }[];
    addressTitle: string;
    phoneTitle: string;
    emailTitle: string;
    directions: string;
    whatsapp: string;
  };
  contact: { title: string; lead: string; formTitle: string };
  legal: { prices: string; concept: string; render: string };
  // Fotoğrafların alternatif metinleri (ekran okuyucular için)
  photos: { dishes: [string, string, string]; plating: string; seafood: string; table: string; kitchen: string; producers: string; wine: string };
};

const tr: Texts = {
  whatsappMessage: "Merhaba, Ova'da masa ayırtmak istiyorum.",
  nav: {
    items: [
      { slug: "tadim-menusu", label: "Tadım menüsü" },
      { slug: "sef", label: "Şef ve mutfak" },
      { slug: "rezervasyon", label: "Rezervasyon" },
      { slug: "iletisim", label: "İletişim" },
    ],
    cta: "Masa ayırtın",
    menu: "Menü",
  },
  hero: {
    eyebrow: "Cihangir, İstanbul · Mevsim tadım menüsü",
    title: "Sessiz bir akşam, yedi kurs.",
    text: "Gün ışığı alan yirmi kişilik bir salon. Yakın üreticilerden gelen mevsim ürünleri, sade tabaklar ve acelesiz bir tempo.",
    cta: "Masa ayırtın",
    secondary: "Menüyü inceleyin",
    season: "Kış menüsü",
    seasonText: "Yedi kurs · kişi başı",
    facts: ["Salı – Cumartesi", "20 koltuk", "Şarap eşliği"],
  },
  intro:
    "Ova'da menü tek: mevsime göre değişen bir tadım menüsü. Az malzeme, çok dikkat. Her kurs, bir öncekinin bıraktığı yerden devam eder.",
  evening: {
    kicker: "Bir akşam Ova'da",
    title: "Üç saatlik, acelesiz bir yolculuk.",
    steps: [
      { time: "19:00", title: "Karşılama", text: "Masanız hazır. Bir kadeh köpüklü, sıcak ekmek ve kaymaklı tereyağıyla başlıyoruz.", photo: "table-setting" },
      { time: "19:30", title: "Yedi kurs", text: "Şef her tabağı mutfaktan son dokunuşla çıkarır. İsterseniz her kursa bir kadeh eşlik eder.", photo: "plating" },
      { time: "22:00", title: "Kapanış", text: "Tatlı, bitki çayı ve küçük ikramlar. Masanız akşamın sonuna kadar sizin.", photo: "dish-dessert" },
    ],
  },
  menu: {
    title: "Tadım menüsü",
    lead: "Menü mevsime göre değişir. Aşağıdaki liste kış menümüzdür; bazı tabaklar o sabah gelen ürüne göre küçük değişiklikler gösterebilir.",
    season: "Kış menüsü · Aralık – Şubat",
    options: [
      { label: "Yedi kurs", note: "Tam tadım menüsü, yaklaşık 3 saat", price: prices.seven, value: "Yedi kurs" },
      { label: "Beş kurs", note: "Kısa tadım menüsü, yaklaşık 2 saat", price: prices.five, value: "Beş kurs" },
      { label: "Şarap eşliği", note: "Her kursa uygun kadeh, menüye eklenir", price: prices.wine, value: "Yedi kurs + şarap eşliği" },
    ],
    perPerson: "kişi başı",
    choose: "Bu menüyle masa ayırtın",
    wineNote: "Şarap eşliği, menü fiyatına eklenir. Alkolsüz eşlik de hazırlıyoruz.",
    veg: "Vejetaryen ve glütensiz menü için rezervasyonda belirtmeniz yeterli.",
    ageNote: "Alkollü içecekler 18 yaş üzeri misafirlerimize servis edilir.",
    priceNote: "Fiyatlar kişi başı, TL cinsindendir ve restorandaki fiyatlarla aynıdır.",
    preview: "Kış menüsünden",
    all: "Menünün tamamı",
    pairing: {
      kicker: "Şarap eşliği",
      title: "Her kursa bir kadeh.",
      text: "Sommelier'imiz menüyü Anadolu'nun küçük bağlarından seçtiği şaraplarla eşleştirir. Alkol almıyorsanız ev yapımı şuruplar ve fermente içeceklerle alkolsüz eşlik hazırlıyoruz.",
    },
  },
  chef: {
    title: "Şef ve mutfak",
    lead: "Küçük bir mutfak, tek bir menü, az sayıda masa.",
    name: "Şef Defne Aral",
    role: "Mutfak şefi",
    text: "Kopenhag ve İstanbul'daki mutfaklardan sonra üç yıl boyunca Ege'deki küçük üreticilerle çalıştı. Menüyü her sabah gelen ürüne göre son kez ayarlar.",
    quote: "İyi bir tabakta üç dört lezzet yeter. Gerisi gürültü.",
    note: "Örnek profil. Gerçek restoranda şefin kendi fotoğrafı ve özgeçmişi yer alır.",
    link: "Şefi ve mutfağı tanıyın",
    principles: [
      { title: "Az malzeme", text: "Bir tabakta üç dört lezzet. Fazlası gürültü olur." },
      { title: "Yakın üretici", text: "Sebze, balık ve süt ürünleri tanıdığımız küçük üreticilerden gelir." },
      { title: "Sessiz salon", text: "Yirmi koltuk, yumuşak ışık, alçak sesle konuşulabilen bir ortam." },
    ],
    producersTitle: "Tabaktaki her şeyin bir adresi var",
    producersLead: "Ürünlerimizin çoğu İstanbul'a 300 kilometreden yakın, tanıdığımız üreticilerden gelir.",
    producers: [
      { name: "Kara Bahçe", place: "Şile", text: "Pancar, kereviz ve kök sebzeler" },
      { name: "Yörük Mandırası", place: "Balıkesir", text: "Keçi peyniri ve kaymak" },
      { name: "Kıyı Balıkçılık", place: "Rumelifeneri", text: "Günlük levrek ve karides" },
      { name: "Zeytin Evi", place: "Ayvalık", text: "Erken hasat zeytinyağı" },
    ],
  },
  gift: {
    kicker: "Hediye kartı",
    title: "Ova'yı hediye edin.",
    text: "Sevdiklerinize sessiz bir akşam hediye edin. İsme özel hazırlanan kart, 6 ay boyunca dilediği akşam geçerli.",
    points: ["Yedi ya da beş kurs seçeneği", "İsme özel, basılı ya da dijital", "6 ay geçerli, tarih esnek"],
    formTitle: "Hediye kartı talebi",
    submit: "Hediye kartı isteyin",
    menuLabel: "Menü",
    recipient: "Hediye edilecek kişinin adı",
    success: "Teşekkürler! Hediye kartınızı hazırlamak için sizi kısa süre içinde arayacağız.",
  },
  reservation: {
    title: "Rezervasyon",
    lead: "Tarih, saat ve menüyü seçin. Talebiniz bize ulaştığında masanızı WhatsApp ya da e-postayla onaylıyoruz.",
    formTitle: "Masa talebi",
    submit: "Rezervasyon talebi gönder",
    date: "Tarih",
    time: "Saat",
    times: ["12:30", "19:00", "19:30", "20:00", "20:30", "21:00"],
    people: "Kişi sayısı",
    guests: ["1", "2", "3", "4", "5", "6"],
    menuLabel: "Menü",
    menuOptions: ["Yedi kurs", "Beş kurs", "Yedi kurs + şarap eşliği"],
    notes: "Alerji, diyet ya da özel gün notu",
    success: "Teşekkürler! Talebiniz bize ulaştı. Masanızı kısa süre içinde WhatsApp'tan onaylayacağız.",
    rulesTitle: "Bilmeniz gerekenler",
    rules: [
      "Masanızı 15 dakika boyunca tutuyoruz.",
      "İptal veya değişiklik için en az 24 saat önce haber vermenizi rica ederiz.",
      "Tadım menüsü bütün masa için aynı seçilir.",
      "Öğle servisi yalnızca cumartesi 12:30'dadır.",
    ],
    note: "Bu bir talep formudur. Rezervasyonunuz, onay mesajımızla kesinleşir.",
    groupNote: "7 kişi ve üzeri gruplar ya da salonun tamamı için bize WhatsApp'tan yazın.",
  },
  info: {
    hoursTitle: "Çalışma saatleri",
    hours: [
      { day: "Salı – Cuma", time: "19:00 – 23:00" },
      { day: "Cumartesi", time: "12:30 – 23:00" },
      { day: "Pazar – Pazartesi", time: "Kapalı", closed: true },
    ],
    addressTitle: "Adres",
    phoneTitle: "Telefon",
    emailTitle: "E-posta",
    directions: "Yol tarifi alın",
    whatsapp: "WhatsApp'tan yazın",
  },
  contact: { title: "İletişim", lead: "Adres, saatler ve ulaşım. Sorularınız için bize yazabilirsiniz.", formTitle: "Bize yazın" },
  legal: {
    prices: "Fiyatlar kişi başı, TL cinsindendir ve restorandaki fiyatlarla aynıdır.",
    concept: "Ova bir konsept çalışmadır. İsim, adres ve fiyatlar örnektir.",
    render: "Görseller temsilidir.",
  },
  photos: {
    dishes: ["Sade beyaz tabakta yeşillikli kurs", "Derin tabakta sebzeli başlangıç", "Yoğurtlu tatlı kursu"],
    plating: "Servisten önce tabağa son dokunuş",
    seafood: "Karidesli kurs, dokulu beyaz tabakta",
    table: "Servise hazır masa",
    kitchen: "Şef cımbızla tabağa son dokunuşu yapıyor",
    producers: "Pazarda taze pancar ve havuç",
    wine: "Karafla kadehlere şarap dökülüyor",
  },
};

const en: Texts = {
  whatsappMessage: "Hello, I would like to book a table at Ova.",
  nav: {
    items: [
      { slug: "tadim-menusu", label: "Tasting menu" },
      { slug: "sef", label: "Chef and kitchen" },
      { slug: "rezervasyon", label: "Reservations" },
      { slug: "iletisim", label: "Contact" },
    ],
    cta: "Book a table",
    menu: "Menu",
  },
  hero: {
    eyebrow: "Cihangir, Istanbul · Seasonal tasting menu",
    title: "A quiet evening, seven courses.",
    text: "A twenty-seat room that takes in daylight. Seasonal produce from nearby growers, simple plates and an unhurried pace.",
    cta: "Book a table",
    secondary: "See the menu",
    season: "Winter menu",
    seasonText: "Seven courses · per guest",
    facts: ["Tuesday – Saturday", "20 seats", "Wine pairing"],
  },
  intro:
    "At Ova there is one menu: a tasting menu that changes with the season. Few ingredients, close attention. Each course picks up where the last one left off.",
  evening: {
    kicker: "An evening at Ova",
    title: "Three unhurried hours.",
    steps: [
      { time: "19:00", title: "Welcome", text: "Your table is ready. We begin with a glass of sparkling, warm bread and cultured butter.", photo: "table-setting" },
      { time: "19:30", title: "Seven courses", text: "The chef sends out every plate with a final touch. A glass can accompany each course if you wish.", photo: "plating" },
      { time: "22:00", title: "Farewell", text: "Dessert, herbal tea and small sweets. The table is yours until the end of the evening.", photo: "dish-dessert" },
    ],
  },
  menu: {
    title: "Tasting menu",
    lead: "The menu changes with the season. Below is our winter menu; some plates may change slightly with what arrives that morning.",
    season: "Winter menu · December – February",
    options: [
      { label: "Seven courses", note: "The full tasting menu, about 3 hours", price: prices.seven, value: "Seven courses" },
      { label: "Five courses", note: "The shorter tasting menu, about 2 hours", price: prices.five, value: "Five courses" },
      { label: "Wine pairing", note: "A glass for each course, added to the menu", price: prices.wine, value: "Seven courses + wine pairing" },
    ],
    perPerson: "per guest",
    choose: "Book with this menu",
    wineNote: "The wine pairing is added to the menu price. We also prepare a non-alcoholic pairing.",
    veg: "For a vegetarian or gluten-free menu, just mention it when you book.",
    ageNote: "Alcoholic drinks are served to guests aged 18 and over.",
    priceNote: "Prices are per person, in Turkish lira, and the same as in the restaurant.",
    preview: "From the winter menu",
    all: "The full menu",
    pairing: {
      kicker: "Wine pairing",
      title: "A glass for every course.",
      text: "Our sommelier pairs the menu with wines from small Anatolian vineyards. If you do not drink, we prepare a non-alcoholic pairing of house syrups and fermented drinks.",
    },
  },
  chef: {
    title: "Chef and kitchen",
    lead: "A small kitchen, a single menu, a handful of tables.",
    name: "Chef Defne Aral",
    role: "Head chef",
    text: "After kitchens in Copenhagen and Istanbul, she spent three years working with small Aegean producers. She makes the last adjustments to the menu each morning, based on what arrives.",
    quote: "Three or four flavours are enough on a good plate. The rest is noise.",
    note: "Sample profile. A real restaurant shows the chef's own photo and background.",
    link: "Meet the chef and kitchen",
    principles: [
      { title: "Few ingredients", text: "Three or four flavours on a plate. More than that is noise." },
      { title: "Close producers", text: "Vegetables, fish and dairy come from small producers we know." },
      { title: "A quiet room", text: "Twenty seats, soft light, a place where you can talk softly." },
    ],
    producersTitle: "Everything on the plate has an address",
    producersLead: "Most of our produce comes from growers we know, less than 300 kilometres from Istanbul.",
    producers: [
      { name: "Kara Bahçe", place: "Şile", text: "Beetroot, celeriac and root vegetables" },
      { name: "Yörük Dairy", place: "Balıkesir", text: "Goat's cheese and clotted cream" },
      { name: "Kıyı Fisheries", place: "Rumelifeneri", text: "Daily sea bass and prawns" },
      { name: "Zeytin Evi", place: "Ayvalık", text: "Early harvest olive oil" },
    ],
  },
  gift: {
    kicker: "Gift card",
    title: "Give an evening at Ova.",
    text: "Give someone a quiet evening. A personalised card, valid for any evening within 6 months.",
    points: ["Seven or five courses", "Personalised, printed or digital", "Valid for 6 months, flexible date"],
    formTitle: "Gift card request",
    submit: "Request a gift card",
    menuLabel: "Menu",
    recipient: "Recipient's name",
    success: "Thank you! We will call you shortly to prepare your gift card.",
  },
  reservation: {
    title: "Reservations",
    lead: "Choose a date, time and menu. Once your request reaches us, we confirm your table by WhatsApp or email.",
    formTitle: "Table request",
    submit: "Send booking request",
    date: "Date",
    time: "Time",
    times: ["12:30", "19:00", "19:30", "20:00", "20:30", "21:00"],
    people: "Guests",
    guests: ["1", "2", "3", "4", "5", "6"],
    menuLabel: "Menu",
    menuOptions: ["Seven courses", "Five courses", "Seven courses + wine pairing"],
    notes: "Allergies, diet or a special occasion",
    success: "Thank you! Your request has reached us. We will confirm your table on WhatsApp shortly.",
    rulesTitle: "Good to know",
    rules: [
      "We hold your table for 15 minutes.",
      "Please let us know at least 24 hours ahead to cancel or change.",
      "The whole table chooses the same tasting menu.",
      "Lunch is served on Saturdays only, at 12:30.",
    ],
    note: "This is a request form. Your booking is confirmed by our reply.",
    groupNote: "For groups of 7 or more, or the whole room, please write to us on WhatsApp.",
  },
  info: {
    hoursTitle: "Opening hours",
    hours: [
      { day: "Tuesday – Friday", time: "7 pm – 11 pm" },
      { day: "Saturday", time: "12:30 pm – 11 pm" },
      { day: "Sunday – Monday", time: "Closed", closed: true },
    ],
    addressTitle: "Address",
    phoneTitle: "Phone",
    emailTitle: "Email",
    directions: "Get directions",
    whatsapp: "Message us on WhatsApp",
  },
  contact: { title: "Contact", lead: "Address, opening hours and how to find us. Write to us with any question.", formTitle: "Write to us" },
  legal: {
    prices: "Prices are per person, in Turkish lira, and the same as in the restaurant.",
    concept: "Ova is a concept work. The name, address and prices are examples.",
    render: "Images are representative.",
  },
  photos: {
    dishes: ["A course of greens on a plain white plate", "A vegetable starter in a deep plate", "A yoghurt dessert course"],
    plating: "The final touch on a plate before service",
    seafood: "A prawn course on a textured white plate",
    table: "A table set for service",
    kitchen: "The chef finishing a plate with tweezers",
    producers: "Fresh beetroot and carrots at the market",
    wine: "Wine poured from a carafe into glasses",
  },
};

export const content: Record<Locale, Texts> = { tr, en };
