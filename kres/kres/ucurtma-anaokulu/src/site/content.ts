// Uçurtma Kreş & Anaokulu: sınıf, günlük program, yemek listesi verisi ve tüm metinler.
// KONSEPT ÇALIŞMA: isim, adres, kontenjan, kurum kodu ve diğer bilgiler örnektir.
// Kurallar: kurum izin bilgisi sitede görünür; çocuk fotoğrafı yalnızca veli izniyle kullanılır
// (bu demoda yüzü öne çıkan çocuk fotoğrafı yok); ücret yazılmaz, okul gezisinde yazılı verilir.
import type { Locale } from "@/kit/locales";
import type { PhotoKey } from "./Photo";

export type L = Record<Locale, string>;

// ---------- Sınıflar ----------
// Yaş aralığı ay cinsinden: [min, max). Sınıf bulucu çocuğun yaşını bu aralıklarla eşleştirir.
export type ClassKey = "tomurcuk" | "kelebek" | "yildiz" | "ucurtma";
export type Tone = "sun" | "coral" | "leaf" | "sky";
export type ClassInfo = {
  key: ClassKey;
  minMonths: number;
  maxMonths: number;
  tone: Tone;
  size: number; // sınıfta en fazla çocuk
  teachers: number; // sınıftaki öğretmen sayısı
  seats: number; // gelecek dönem için kalan yer (örnek); 0 ise bekleme listesi
  photo: PhotoKey;
};

export const classes: ClassInfo[] = [
  { key: "tomurcuk", minMonths: 18, maxMonths: 36, tone: "sun", size: 10, teachers: 2, seats: 2, photo: "bloklar" },
  { key: "kelebek", minMonths: 36, maxMonths: 48, tone: "coral", size: 12, teachers: 2, seats: 4, photo: "boya-kalemleri" },
  { key: "yildiz", minMonths: 48, maxMonths: 60, tone: "leaf", size: 14, teachers: 2, seats: 0, photo: "boyama" },
  { key: "ucurtma", minMonths: 60, maxMonths: 72, tone: "sky", size: 14, teachers: 2, seats: 3, photo: "kitap" },
];

// ---------- Bir günümüz ----------
// Saatler İstanbul saatidir, hafta içi geçerlidir. Metinler: c.day.slots (aynı sırayla).
export type SlotIcon = "door" | "cup" | "circle" | "brush" | "tree" | "bowl" | "moon" | "apple" | "blocks" | "book" | "wave";
export const daySlots: { time: string; icon: SlotIcon }[] = [
  { time: "07:30", icon: "door" },
  { time: "08:45", icon: "cup" },
  { time: "09:30", icon: "circle" },
  { time: "10:00", icon: "brush" },
  { time: "11:00", icon: "tree" },
  { time: "12:00", icon: "bowl" },
  { time: "12:45", icon: "moon" },
  { time: "14:30", icon: "apple" },
  { time: "15:00", icon: "blocks" },
  { time: "16:00", icon: "book" },
  { time: "16:30", icon: "wave" },
];
export const schoolHours = { days: [1, 2, 3, 4, 5], opens: "07:30", closes: "18:30" };

// ---------- Yemek listesi ----------
// Haftalık menü (Pazartesi–Cuma). Diyetisyen onaylı örnek menüdür.
export type MenuDay = { breakfast: L; lunch: L; snack: L };
export const weekMenu: MenuDay[] = [
  {
    breakfast: { tr: "Haşlanmış yumurta, beyaz peynir, zeytin, domates ve salatalık, tam buğday ekmeği, süt", en: "Boiled egg, white cheese, olives, tomato and cucumber, wholewheat bread, milk" },
    lunch: { tr: "Mercimek çorbası, fırında tavuk sote, bulgur pilavı, yoğurt", en: "Lentil soup, oven-baked chicken sauté, bulgur pilaf, yoghurt" },
    snack: { tr: "Ev yapımı elmalı tarçınlı kek, ayran", en: "Homemade apple cinnamon cake, ayran" },
  },
  {
    breakfast: { tr: "Menemen, kaşar peyniri, salatalık, tam buğday ekmeği, ıhlamur", en: "Menemen (eggs with tomato and pepper), kashar cheese, cucumber, wholewheat bread, linden tea" },
    lunch: { tr: "Ezogelin çorbası, etli nohut, pirinç pilavı, cacık", en: "Ezogelin soup, chickpeas with meat, rice pilaf, cacık" },
    snack: { tr: "Mevsim meyvesi tabağı, süt", en: "Seasonal fruit plate, milk" },
  },
  {
    breakfast: { tr: "Peynirli omlet, zeytin, havuç dilimleri, ekmek, süt", en: "Cheese omelette, olives, carrot sticks, bread, milk" },
    lunch: { tr: "Domates çorbası, fırında köfte, patates püresi, mevsim salatası", en: "Tomato soup, oven-baked meatballs, mashed potatoes, seasonal salad" },
    snack: { tr: "Mandalina, ev yapımı galeta", en: "Mandarin, homemade crackers" },
  },
  {
    breakfast: { tr: "Simit, beyaz peynir, domates, salatalık, süt", en: "Simit, white cheese, tomato, cucumber, milk" },
    lunch: { tr: "Tarhana çorbası, sebzeli tavuk haşlama, bulgur pilavı, yoğurt", en: "Tarhana soup, poached chicken with vegetables, bulgur pilaf, yoghurt" },
    snack: { tr: "Muzlu yulaf lapası", en: "Banana oat porridge" },
  },
  {
    breakfast: { tr: "Krep, lor peyniri, mevsim meyvesi, süt", en: "Crêpes, curd cheese, seasonal fruit, milk" },
    lunch: { tr: "Yayla çorbası, fırında balık, haşlanmış patates, havuç salatası", en: "Yoghurt soup, oven-baked fish, boiled potatoes, carrot salad" },
    snack: { tr: "Ev yapımı az şekerli sütlü puding", en: "Homemade low-sugar milk pudding" },
  },
];

type Titled = { title: string; text: string };

export type Texts = {
  whatsappMessage: string;
  nav: { items: { slug: string; label: string }[]; cta: string; menu: string };
  hero: {
    eyebrow: string;
    title: string;
    text: string;
    cta: string;
    secondary: string;
    sticker: string;
    facts: { value: string; label: string }[];
  };
  live: {
    now: string;
    closedToday: string;
    closedTomorrow: string;
    closedMonday: string;
    badge: string;
  };
  classNames: Record<ClassKey, { name: string; ages: string; tagline: string; focus: string[] }>;
  classesSection: { kicker: string; title: string; lead: string; ratio: string; more: string };
  finder: {
    kicker: string;
    title: string;
    lead: string;
    month: string;
    year: string;
    when: string;
    whenNow: string;
    whenNext: string; // {year} yerine yıl gelir
    months: string[];
    age: string; // {y} ve {m}
    ageOnlyMonths: string; // {m}
    resultFor: string; // {when}
    seats: string; // {n}
    full: string;
    cta: string;
    ctaWaitlist: string;
    write: string;
    tooYoung: Titled;
    tooOld: Titled;
    seatsNote: string;
    placeholder: string;
  };
  day: {
    kicker: string;
    title: string;
    lead: string;
    slots: Titled[];
    more: string;
    smallNote: Titled;
    pickup: Titled;
  };
  workshops: { kicker: string; title: string; lead: string; items: (Titled & { photo: PhotoKey })[] };
  outdoor: { quote: string; text: string };
  menu: {
    kicker: string;
    title: string;
    lead: string;
    days: string[];
    breakfast: string;
    lunch: string;
    snack: string;
    today: string;
    next: string;
    more: string;
    principlesTitle: string;
    principles: Titled[];
    allergyTitle: string;
    allergyText: string;
  };
  parents: { kicker: string; title: string; lead: string; items: Titled[] };
  enroll: {
    kicker: string;
    title: string;
    lead: string;
    steps: Titled[];
    cta: string;
    docsTitle: string;
    docs: string[];
    faqTitle: string;
    faq: { q: string; a: string }[];
  };
  tour: {
    title: string;
    lead: string;
    klass: string;
    unsure: string;
    start: string;
    startOptions: [string, string];
    childAge: string;
    childAgePlaceholder: string;
    date: string;
    time: string;
    times: string[];
    submit: string;
    privacy: string;
  };
  about: {
    title: string;
    lead: string;
    paragraphs: string[];
    quote: string;
    valuesTitle: string;
    values: Titled[];
    teamTitle: string;
    teamHeadline: string;
    teamLead: string;
    team: { value: string; label: string }[];
    safetyTitle: string;
    safety: string[];
  };
  contact: { title: string; lead: string; formTitle: string; submit: string; hoursTitle: string };
  info: {
    hoursTitle: string;
    hours: { day: string; time: string }[];
    addressTitle: string;
    phoneTitle: string;
    directions: string;
    whatsapp: string;
    transport: string;
  };
  legal: { license: string; photos: string; concept: string };
  photos: Record<PhotoKey, string>; // alternatif metinler (ekran okuyucular için)
};

const tr: Texts = {
  whatsappMessage: "Merhaba, Uçurtma Kreş & Anaokulu'na siteden yazıyorum.",
  nav: {
    items: [
      { slug: "siniflar", label: "Sınıflar" },
      { slug: "bir-gunumuz", label: "Bir Günümüz" },
      { slug: "yemek-listesi", label: "Yemek Listesi" },
      { slug: "kayit", label: "Kayıt" },
      { slug: "hakkimizda", label: "Hakkımızda" },
      { slug: "iletisim", label: "İletişim" },
    ],
    cta: "Okul gezisi planlayın",
    menu: "Menü",
  },
  hero: {
    eyebrow: "Bahçelievler, Ankara · 18 ay – 6 yaş",
    title: "Merak burada uçar.",
    text: "Bahçeli, küçük sınıflı bir kreş ve anaokulu. Çocuğunuz oyunla öğrenir, her gün açık havada vakit geçirir ve kendini güvende hisseder.",
    cta: "Okul gezisi planlayın",
    secondary: "Sınıflarımızı görün",
    sticker: "Her gün en az 1 saat bahçede",
    facts: [
      { value: "14", label: "Sınıfta en fazla çocuk" },
      { value: "2", label: "Her sınıfta öğretmen" },
      { value: "1.200 m²", label: "Oyun bahçesi" },
      { value: "07:30–18:30", label: "Hafta içi açığız" },
    ],
  },
  live: {
    now: "Şu an okulda",
    closedToday: "Okul henüz açılmadı · bugün 07:30'da kapılarımız açılıyor",
    closedTomorrow: "Okul şu an kapalı · yarın 07:30'da kapılarımız açılıyor",
    closedMonday: "Okul şu an kapalı · pazartesi 07:30'da kapılarımız açılıyor",
    badge: "Şu an",
  },
  classNames: {
    tomurcuk: {
      name: "Tomurcuklar",
      ages: "18–36 ay",
      tagline: "İlk arkadaşlıklar, ilk kelimeler, ilk adımlar.",
      focus: ["Duyu oyunları ve müzik", "Tuvalet eğitimine aileyle birlikte destek", "Günde iki dinlenme, sık ara öğün"],
    },
    kelebek: {
      name: "Kelebekler",
      ages: "3–4 yaş",
      tagline: "Kendi başına yapmanın keyfi.",
      focus: ["Sırayla oynama, paylaşma", "Parmak boyası, kil, kolaj", "Kısa hikâyeler ve tekerlemeler"],
    },
    yildiz: {
      name: "Yıldızlar",
      ages: "4–5 yaş",
      tagline: "Soruların bitmediği yaş.",
      focus: ["Küçük deneyler ve doğa gözlemi", "Oyunla İngilizce", "Drama ve hareket"],
    },
    ucurtma: {
      name: "Uçurtmalar",
      ages: "5–6 yaş",
      tagline: "İlkokula hazır, kendine güvenen çocuklar.",
      focus: ["Okuma-yazmaya hazırlık", "Sayılar ve örüntüler", "Proje çalışmaları ve sunum"],
    },
  },
  classesSection: {
    kicker: "Sınıflarımız",
    title: "Her yaşın kendi sınıfı, kendi ritmi.",
    lead: "Çocuklar yaşlarına göre dört sınıfta. Sınıflar küçük, her sınıfta iki öğretmen var.",
    ratio: "{t} öğretmen · en fazla {n} çocuk",
    more: "Sınıfları ayrıntılı görün",
  },
  finder: {
    kicker: "Sınıf bulucu",
    title: "Çocuğunuz hangi sınıfa uygun?",
    lead: "Doğum ayını ve yılını seçin; uygun sınıfı ve kontenjan durumunu hemen görün.",
    month: "Doğum ayı",
    year: "Doğum yılı",
    when: "Ne zaman başlasın?",
    whenNow: "Hemen",
    whenNext: "Eylül {year}",
    months: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
    age: "{y} yaş {m} ay",
    ageOnlyMonths: "{m} aylık",
    resultFor: "{when} başlarsa",
    seats: "{n} yer kaldı",
    full: "Kontenjan dolu · bekleme listesi açık",
    cta: "Bu sınıf için okul gezisi planlayın",
    ctaWaitlist: "Bekleme listesi için gezi planlayın",
    write: "Bize yazın",
    tooYoung: { title: "Biraz erken", text: "Tomurcuklar sınıfımız 18 aylıktan itibaren çocuk kabul ediyor. Yine de okulu görmek isterseniz sizi gezimize bekleriz." },
    tooOld: { title: "İlkokul çağı", text: "Çocuğunuz bu tarihte ilkokula başlayacak yaşta görünüyor. Yaz okulumuz için bize yazabilirsiniz." },
    seatsNote: "Kontenjanlar her pazartesi güncellenir.",
    placeholder: "Doğum ayını ve yılını seçin",
  },
  day: {
    kicker: "Bir günümüz",
    title: "Sabah kapıdan girişten akşam teslime kadar.",
    lead: "Çocuklar günün akışını bildiğinde kendini güvende hisseder. Programımız her gün aynı ritimde ilerler.",
    slots: [
      { title: "Karşılama ve serbest oyun", text: "Öğretmenimiz kapıda karşılar, çocuk oyuna yavaşça katılır." },
      { title: "Kahvaltı", text: "Birlikte sofraya oturulur; masayı çocuklar hazırlar." },
      { title: "Günaydın çemberi", text: "Şarkı, takvim, hava durumu ve günün planı." },
      { title: "Atölye saati", text: "Güne göre sanat, müzik ya da oyunla İngilizce." },
      { title: "Bahçe saati", text: "Kum havuzu, bisiklet yolu, sebze bahçesi. Yağmurda kapalı oyun salonu." },
      { title: "Öğle yemeği", text: "Mutfağımızda o sabah pişen sıcak yemek." },
      { title: "Dinlenme", text: "Küçükler uyur; büyükler sessiz kitap ve yapboz saatinde." },
      { title: "İkindi ara öğünü", text: "Meyve, süt ya da ev yapımı bir atıştırmalık." },
      { title: "Proje grupları", text: "Doğa, drama ve yapı oyunları; küçük gruplarla." },
      { title: "Hikâye saati", text: "Kitap köşesinde, minderlerin üstünde." },
      { title: "Serbest oyun ve teslim", text: "Veliler 16:30 ile 18:30 arasında çocuklarını alır." },
    ],
    more: "Günün tamamını görün",
    smallNote: { title: "Tomurcukların günü biraz farklı", text: "En küçüklerimiz gün içinde iki kez dinlenir, ara öğünleri daha sıktır. Bez değişimi ve uyku saatleri günlük rapora yazılır." },
    pickup: { title: "Güvenli teslim", text: "Çocuğunuz yalnızca sizin bildirdiğiniz kişilere, kimlik kontrolüyle teslim edilir. Farklı biri alacaksa uygulamadan haber vermeniz yeterli." },
  },
  workshops: {
    kicker: "Atölyeler",
    title: "Elleri boyalı, aklı meraklı.",
    lead: "Her hafta dört atölye. Amaç güzel bir resim değil, denemek, karıştırmak, keşfetmek.",
    items: [
      { title: "Sanat", text: "Parmak boyası, kil, kolaj ve doğadan topladıklarımız.", photo: "boyali-eller" },
      { title: "Müzik ve ritim", text: "Zil, ksilofon, tef ve bol bol şarkı.", photo: "muzik" },
      { title: "Doğa ve bahçe", text: "Kendi fidemizi dikip büyümesini izliyoruz.", photo: "fide" },
      { title: "Hareket ve oyun", text: "Paraşüt oyunu, denge parkuru, dans.", photo: "parasut" },
    ],
  },
  outdoor: {
    quote: "Yağmur da yağsa, kar da yağsa: her gün bahçeye çıkıyoruz.",
    text: "1.200 metrekarelik bahçemizde ahşap oyun parkı, kum havuzu, bisiklet yolu ve çocukların kendi sebze tarhları var.",
  },
  menu: {
    kicker: "Yemek listesi",
    title: "Bu hafta sofrada ne var?",
    lead: "Yemeklerimiz her sabah okulun mutfağında pişer. Menüyü diyetisyenimiz her ay hazırlar.",
    days: ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma"],
    breakfast: "Kahvaltı",
    lunch: "Öğle yemeği",
    snack: "İkindi",
    today: "Bugün",
    next: "Sıradaki",
    more: "Haftanın menüsünü görün",
    principlesTitle: "Mutfağımızın kuralları",
    principles: [
      { title: "Her gün taze", text: "Hazır yemek yok; her şey o sabah okulun mutfağında pişer." },
      { title: "Az şeker, az tuz", text: "Şekerli içecek ve paketli atıştırmalık yok. Tatlılar ev yapımı." },
      { title: "Kuruyemiş yok", text: "Okulumuzda fındık, fıstık ve ceviz kullanılmaz." },
    ],
    allergyTitle: "Alerjisi olan çocuklar",
    allergyText: "Kayıtta bildirdiğiniz alerji ve beslenme tercihleri mutfağa ve öğretmene yazılı verilir; çocuğunuza ayrı tabak hazırlanır.",
  },
  parents: {
    kicker: "Veliler için",
    title: "Gün içinde içiniz rahat olsun.",
    lead: "Çocuğunuzla aranızdaki köprüyü biz kuruyoruz.",
    items: [
      { title: "Günlük rapor", text: "Her akşam veli uygulamasında: ne yedi, ne kadar uyudu, günü nasıl geçti." },
      { title: "Uyum haftası", text: "İlk hafta sizinle birlikte; süreyi çocuğunuza göre kısaltıp uzatıyoruz." },
      { title: "Okul hemşiresi", text: "Hemşiremiz her gün okulda. İlaçlar yalnızca yazılı talimatınızla verilir." },
      { title: "Gelişim görüşmeleri", text: "Her dönem yazılı gelişim raporu ve öğretmenle birebir görüşme." },
    ],
  },
  enroll: {
    kicker: "Kayıt",
    title: "2027–2028 kayıtları başladı.",
    lead: "Kayıt süreci okul gezisiyle başlar. Çocuğunuzla birlikte gelin, sınıfları ve bahçeyi görün, öğretmenlerle tanışın.",
    steps: [
      { title: "Okul gezisi", text: "45 dakika. Çocuğunuzla birlikte gelin." },
      { title: "Tanışma görüşmesi", text: "Rehber öğretmenimizle çocuğunuzu konuşuruz." },
      { title: "Kayıt", text: "Sözleşme ve belgeler; ücretler yazılı verilir." },
      { title: "Uyum haftası", text: "İlk günler sizinle birlikte, adım adım." },
    ],
    cta: "Okul gezisi planlayın",
    docsTitle: "Kayıt için gerekenler",
    docs: [
      "Çocuğun kimlik kartı fotokopisi",
      "Aşı kartı fotokopisi",
      "Okul öncesi eğitime engel durumu olmadığını gösteren sağlık raporu",
      "2 adet vesikalık fotoğraf",
      "Anne ve babanın kimlik fotokopileri",
    ],
    faqTitle: "Velilerin sık sorduğu sorular",
    faq: [
      { q: "Okul saatleri nedir?", a: "Hafta içi 07:30 – 18:30. Yarım gün seçeneği de var: sabah 08:00 – 12:30 ya da öğleden sonra 13:00 – 17:30." },
      { q: "Servis var mı?", a: "Bahçelievler, Emek, Balgat ve Çukurambar'a sabah ve akşam servisimiz var. Her serviste bir rehber öğretmen bulunur." },
      { q: "Tuvalet eğitimi şart mı?", a: "Hayır. Tomurcuklar sınıfında tuvalet eğitimini aileyle birlikte, çocuğun hazır olduğu zamanda yürütüyoruz." },
      { q: "Ücretler ne kadar?", a: "Ücret tam gün ya da yarım gün seçimine ve servise göre değişir. Güncel ücretleri okul gezisinde yazılı olarak veriyoruz. Kardeş indirimi var." },
      { q: "Yazın açık mısınız?", a: "Temmuz ve ağustosta yaz okulumuz açık. Ağustosun son haftası bakım ve hazırlık için kapalıyız." },
      { q: "Çocuğum hastalanırsa ne oluyor?", a: "Ateşi 38 °C'yi geçerse sizi hemen arıyoruz. Diğer çocukları korumak için ateşsiz 24 saat geçmeden okula dönmemesini rica ediyoruz." },
    ],
  },
  tour: {
    title: "Okul gezisi planlayın",
    lead: "Uygun bir gün ve saat seçin, sizi arayıp gezinizi onaylayalım.",
    klass: "Hangi sınıf?",
    unsure: "Henüz bilmiyorum",
    start: "Ne zaman başlasın?",
    startOptions: ["Bu dönem", "Gelecek dönem (Eylül)"],
    childAge: "Çocuğunuzun yaşı",
    childAgePlaceholder: "Örn. 3 yaş 2 ay",
    date: "Gezi günü",
    time: "Saat",
    times: ["09:30", "11:00", "14:00", "16:00"],
    submit: "Gezi talebini gönder",
    privacy: "Çocuğunuzun adını sormuyoruz; yalnızca yaşını bilmemiz yeterli.",
  },
  about: {
    title: "Hakkımızda",
    lead: "Bahçeli bir evde, iki okul öncesi öğretmeninin hayaliyle başladı.",
    paragraphs: [
      "Uçurtma, 2014'te çocukların hem özgür hem güvende olabileceği bir okul olsun diye açıldı. Adımız da buradan geliyor: uçurtma ne kadar yükseğe çıkarsa çıksın, ipi sağlam bir elde durur.",
      "Bugün dört sınıfta 50 çocuk ve 18 kişilik bir ekibiz. Sınıflarımızı bilerek küçük tutuyoruz; çünkü her çocuğu tanımak, adını, sevdiği oyunu ve kötü gününü bilmek istiyoruz.",
    ],
    quote: "Uçurtma ne kadar yükselirse yükselsin, ipi sağlam bir elde durur.",
    valuesTitle: "Neye inanıyoruz?",
    values: [
      { title: "Oyun ciddi iştir", text: "Çocuk en iyi oynarken öğrenir. Programımız oyunun etrafında kurulu." },
      { title: "Doğa her gün", text: "Bahçe bir ödül değil, günün bir parçası. Her havada dışarı çıkıyoruz." },
      { title: "Küçük sınıf, büyük ilgi", text: "Her sınıfta iki öğretmen; hiçbir çocuk kalabalıkta kaybolmaz." },
    ],
    teamTitle: "Ekibimiz",
    teamHeadline: "Çocuğunuzu adıyla tanıyan 18 kişi.",
    teamLead: "Öğretmenlerimizin tamamı okul öncesi öğretmenliği mezunu. Her yıl ilk yardım ve çocuk gelişimi eğitimlerini yeniliyorlar.",
    team: [
      { value: "8", label: "Okul öncesi öğretmeni" },
      { value: "4", label: "Yardımcı öğretmen" },
      { value: "1", label: "Psikolojik danışman" },
      { value: "1", label: "Okul hemşiresi" },
      { value: "1", label: "Diyetisyen" },
      { value: "3", label: "Mutfak ve temizlik ekibi" },
    ],
    safetyTitle: "Güvenlik",
    safety: [
      "Kartlı giriş; ziyaretçiler kayıtla içeri alınır",
      "Ortak alanlarda güvenlik kamerası",
      "Tüm çalışanlar ilk yardım sertifikalı",
      "Yılda iki kez yangın ve deprem tatbikatı",
    ],
  },
  contact: {
    title: "İletişim",
    lead: "Adres, saatler ve bize not bırakmak için form. Okul gezisi için kayıt sayfasını kullanabilirsiniz.",
    formTitle: "Bize yazın",
    submit: "Gönder",
    hoursTitle: "Saatler ve adres",
  },
  info: {
    hoursTitle: "Çalışma saatleri",
    hours: [
      { day: "Pazartesi – Cuma", time: "07:30 – 18:30" },
      { day: "Cumartesi", time: "Okul gezisi (randevuyla)" },
      { day: "Pazar", time: "Kapalı" },
    ],
    addressTitle: "Adres",
    phoneTitle: "Telefon",
    directions: "Yol tarifi alın",
    whatsapp: "WhatsApp'tan yazın",
    transport: "Bahçelievler 7. Cadde'ye 3 dakika yürüme mesafesinde. Kapıda veli otoparkı var.",
  },
  legal: {
    license: "Millî Eğitim Bakanlığına bağlı özel okul öncesi eğitim kurumu · Kurum kodu: 000000 (örnek)",
    photos: "Görseller temsilidir. Çocuk fotoğrafları yalnızca velilerin yazılı izniyle paylaşılır.",
    concept: "Uçurtma Kreş & Anaokulu bir konsept çalışmadır. İsim, adres ve kontenjanlar örnektir.",
  },
  photos: {
    sinif: "Ahşap ev biçimli raflar, küçük beyaz masalar ve sandalyelerle aydınlık bir sınıf",
    "oyun-salonu": "Minderli köşeleri ve küçük masalarıyla geniş, ışıklı oyun salonu",
    orman: "Ağaçların arasında çimenlerde top oynayan çocuklar",
    parasut: "Bahçede renkli paraşüt oyunu oynayan çocuklar",
    "resim-duvari": "Duvara asılmış gökkuşağı ve çiçek resimleri",
    boyama: "Pastel boyayla kelebek boyayan küçük eller",
    "el-izi": "Turuncu el izleri ve aralarında kırmızı bir kalp",
    "boyali-eller": "Boyalı ellerle resim yapan bir çocuk",
    "boya-kalemleri": "Elinde bir avuç rengârenk pastel boya tutan çocuk",
    kitap: "Ahşap zeminde oturup resimli kitap inceleyen çocuk",
    bloklar: "Rakamlı ahşap oyun blokları",
    muzik: "Renkli el zilleri ve ksilofonlar",
    yemek: "Ahşap tepside meyve, sebze ve ana yemekten oluşan çocuk tabağı",
    beslenme: "Sandviç, meyve ve sebzelerle dolu beslenme kutuları",
    fide: "Toprağa küçük bir fide diken eller",
    "oyun-parki": "Ağaçların arasında ahşap oyun parkı ve kaydırak",
  },
};

const en: Texts = {
  whatsappMessage: "Hello Uçurtma Nursery & Preschool, I am writing from your website.",
  nav: {
    items: [
      { slug: "siniflar", label: "Classes" },
      { slug: "bir-gunumuz", label: "Our Day" },
      { slug: "yemek-listesi", label: "Menu" },
      { slug: "kayit", label: "Admissions" },
      { slug: "hakkimizda", label: "About" },
      { slug: "iletisim", label: "Contact" },
    ],
    cta: "Book a school tour",
    menu: "Menu",
  },
  hero: {
    eyebrow: "Bahçelievler, Ankara · 18 months – 6 years",
    title: "Where curiosity takes off.",
    text: "A nursery and preschool with small classes and a big garden. Your child learns through play, spends time outdoors every day and feels safe.",
    cta: "Book a school tour",
    secondary: "See our classes",
    sticker: "At least 1 hour outside, every day",
    facts: [
      { value: "14", label: "Children per class, at most" },
      { value: "2", label: "Teachers in every class" },
      { value: "1,200 m²", label: "Play garden" },
      { value: "7:30–18:30", label: "Open on weekdays" },
    ],
  },
  live: {
    now: "At school right now",
    closedToday: "School hasn't opened yet · doors open today at 7:30",
    closedTomorrow: "School is closed now · doors open tomorrow at 7:30",
    closedMonday: "School is closed now · doors open on Monday at 7:30",
    badge: "Now",
  },
  classNames: {
    tomurcuk: {
      name: "Buds",
      ages: "18–36 months",
      tagline: "First friends, first words, first steps.",
      focus: ["Sensory play and music", "Potty training, together with the family", "Two rest times, frequent snacks"],
    },
    kelebek: {
      name: "Butterflies",
      ages: "3–4 years",
      tagline: "The joy of doing it yourself.",
      focus: ["Taking turns and sharing", "Finger paint, clay, collage", "Short stories and rhymes"],
    },
    yildiz: {
      name: "Stars",
      ages: "4–5 years",
      tagline: "The age of endless questions.",
      focus: ["Small experiments and nature walks", "English through play", "Drama and movement"],
    },
    ucurtma: {
      name: "Kites",
      ages: "5–6 years",
      tagline: "Confident children, ready for school.",
      focus: ["Getting ready to read and write", "Numbers and patterns", "Projects and presentations"],
    },
  },
  classesSection: {
    kicker: "Our classes",
    title: "Every age has its own class and rhythm.",
    lead: "Children are grouped into four classes by age. Classes are small, with two teachers in each.",
    ratio: "{t} teachers · up to {n} children",
    more: "See the classes in detail",
  },
  finder: {
    kicker: "Class finder",
    title: "Which class suits your child?",
    lead: "Choose the month and year of birth to see the right class and whether there is a place.",
    month: "Birth month",
    year: "Birth year",
    when: "When should they start?",
    whenNow: "Right away",
    whenNext: "September {year}",
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    age: "{y} yr {m} mo",
    ageOnlyMonths: "{m} months old",
    resultFor: "Starting {when}",
    seats: "{n} places left",
    full: "Class full · waiting list open",
    cta: "Book a tour for this class",
    ctaWaitlist: "Book a tour for the waiting list",
    write: "Write to us",
    tooYoung: { title: "A little early", text: "Our Buds class welcomes children from 18 months. You are still welcome to come and see the school." },
    tooOld: { title: "School age", text: "Your child looks ready to start primary school by then. Write to us about our summer school." },
    seatsNote: "Places are updated every Monday.",
    placeholder: "Choose the birth month and year",
  },
  day: {
    kicker: "Our day",
    title: "From the morning welcome to evening pick-up.",
    lead: "Children feel safe when they know how the day goes. Our day follows the same rhythm every day.",
    slots: [
      { title: "Welcome and free play", text: "A teacher greets each child at the door; they join the play at their own pace." },
      { title: "Breakfast", text: "We sit down together; the children set the table." },
      { title: "Good morning circle", text: "A song, the calendar, the weather and the plan for the day." },
      { title: "Workshop time", text: "Art, music or English through play, depending on the day." },
      { title: "Garden time", text: "Sandpit, bike path, vegetable patch. Indoor playroom on rainy days." },
      { title: "Lunch", text: "A hot meal cooked in our kitchen that morning." },
      { title: "Rest", text: "The little ones nap; older children enjoy quiet books and puzzles." },
      { title: "Afternoon snack", text: "Fruit, milk or a homemade snack." },
      { title: "Project groups", text: "Nature, drama and building play in small groups." },
      { title: "Story time", text: "In the book corner, on the cushions." },
      { title: "Free play and pick-up", text: "Parents pick up their children between 16:30 and 18:30." },
    ],
    more: "See the whole day",
    smallNote: { title: "The Buds have a slightly different day", text: "Our youngest rest twice a day and have snacks more often. Nappy changes and naps go into the daily report." },
    pickup: { title: "Safe pick-up", text: "Your child is only handed over to the people you name, with an ID check. If someone else is coming, just let us know in the app." },
  },
  workshops: {
    kicker: "Workshops",
    title: "Painted hands, curious minds.",
    lead: "Four workshops every week. The goal isn't a pretty picture; it's to try, mix and discover.",
    items: [
      { title: "Art", text: "Finger paint, clay, collage and things we collect outside.", photo: "boyali-eller" },
      { title: "Music and rhythm", text: "Bells, xylophone, tambourine and plenty of songs.", photo: "muzik" },
      { title: "Nature and garden", text: "We plant our own seedlings and watch them grow.", photo: "fide" },
      { title: "Movement and play", text: "Parachute games, balance course, dance.", photo: "parasut" },
    ],
  },
  outdoor: {
    quote: "Rain or snow, we go out to the garden every day.",
    text: "Our 1,200 m² garden has a wooden play park, a sandpit, a bike path and the children's own vegetable beds.",
  },
  menu: {
    kicker: "Menu",
    title: "What's on the table this week?",
    lead: "Our meals are cooked every morning in the school kitchen. Our dietitian plans the menu every month.",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    breakfast: "Breakfast",
    lunch: "Lunch",
    snack: "Snack",
    today: "Today",
    next: "Up next",
    more: "See this week's menu",
    principlesTitle: "Our kitchen rules",
    principles: [
      { title: "Fresh every day", text: "No ready meals; everything is cooked that morning in our kitchen." },
      { title: "Less sugar, less salt", text: "No sugary drinks or packaged snacks. Desserts are homemade." },
      { title: "Nut-free", text: "No hazelnuts, peanuts or walnuts are used at our school." },
    ],
    allergyTitle: "Children with allergies",
    allergyText: "Allergies and dietary needs you share at enrolment are given to the kitchen and the teacher in writing; your child gets a separate plate.",
  },
  parents: {
    kicker: "For parents",
    title: "Peace of mind during the day.",
    lead: "We build the bridge between you and your child.",
    items: [
      { title: "Daily report", text: "Every evening in the parent app: what they ate, how long they slept, how the day went." },
      { title: "Settling-in week", text: "The first week together with you; we adjust it to your child." },
      { title: "School nurse", text: "Our nurse is at school every day. Medicine is only given with your written instructions." },
      { title: "Progress meetings", text: "A written progress report every term and a one-to-one meeting with the teacher." },
    ],
  },
  enroll: {
    kicker: "Admissions",
    title: "2027–2028 admissions are open.",
    lead: "Admissions start with a school tour. Come with your child, see the classes and the garden, and meet the teachers.",
    steps: [
      { title: "School tour", text: "45 minutes. Bring your child along." },
      { title: "Getting to know you", text: "We talk about your child with our guidance teacher." },
      { title: "Enrolment", text: "Contract and documents; fees are given in writing." },
      { title: "Settling-in week", text: "The first days with you, step by step." },
    ],
    cta: "Book a school tour",
    docsTitle: "What you need to enrol",
    docs: [
      "Copy of the child's ID card",
      "Copy of the vaccination card",
      "Health report confirming the child can attend preschool",
      "2 passport photos",
      "Copies of both parents' ID cards",
    ],
    faqTitle: "Questions parents often ask",
    faq: [
      { q: "What are the school hours?", a: "Weekdays 7:30 – 18:30. Half-day options are available too: mornings 8:00 – 12:30 or afternoons 13:00 – 17:30." },
      { q: "Is there a school bus?", a: "We run morning and evening buses to Bahçelievler, Emek, Balgat and Çukurambar, each with a teacher on board." },
      { q: "Does my child need to be potty trained?", a: "No. In the Buds class we work on potty training together with the family, when the child is ready." },
      { q: "How much are the fees?", a: "Fees depend on full or half day and the bus service. We give current fees in writing during the school tour. There is a sibling discount." },
      { q: "Are you open in summer?", a: "Our summer school runs in July and August. We close for the last week of August for maintenance and preparation." },
      { q: "What if my child gets ill?", a: "If their temperature goes above 38 °C we call you right away. To protect the other children, please keep them home until they have been fever-free for 24 hours." },
    ],
  },
  tour: {
    title: "Book a school tour",
    lead: "Choose a day and time that suit you; we will call to confirm your tour.",
    klass: "Which class?",
    unsure: "Not sure yet",
    start: "When should they start?",
    startOptions: ["This term", "Next term (September)"],
    childAge: "Your child's age",
    childAgePlaceholder: "E.g. 3 years 2 months",
    date: "Tour day",
    time: "Time",
    times: ["09:30", "11:00", "14:00", "16:00"],
    submit: "Send tour request",
    privacy: "We don't ask for your child's name; their age is all we need.",
  },
  about: {
    title: "About",
    lead: "It started in a house with a garden, as the dream of two preschool teachers.",
    paragraphs: [
      "Uçurtma opened in 2014 to be a school where children can be both free and safe. That is where our name comes from: uçurtma means kite, and however high a kite flies, its string stays in a steady hand.",
      "Today we are 50 children in four classes and a team of 18. We keep our classes small on purpose, because we want to know every child: their name, their favourite game and their bad days.",
    ],
    quote: "However high a kite flies, its string stays in a steady hand.",
    valuesTitle: "What we believe",
    values: [
      { title: "Play is serious work", text: "Children learn best while playing. Our programme is built around play." },
      { title: "Nature, every day", text: "The garden isn't a reward; it's part of the day. We go out in all weather." },
      { title: "Small classes, big attention", text: "Two teachers in every class; no child gets lost in the crowd." },
    ],
    teamTitle: "Our team",
    teamHeadline: "18 people who know your child by name.",
    teamLead: "All our teachers hold degrees in early childhood education and renew their first aid and child development training every year.",
    team: [
      { value: "8", label: "Preschool teachers" },
      { value: "4", label: "Teaching assistants" },
      { value: "1", label: "School counsellor" },
      { value: "1", label: "School nurse" },
      { value: "1", label: "Dietitian" },
      { value: "3", label: "Kitchen and cleaning staff" },
    ],
    safetyTitle: "Safety",
    safety: [
      "Card entry; visitors are signed in",
      "Security cameras in shared areas",
      "All staff hold first aid certificates",
      "Fire and earthquake drills twice a year",
    ],
  },
  contact: {
    title: "Contact",
    lead: "Address, hours and a form to leave us a note. To book a school tour, use the admissions page.",
    formTitle: "Write to us",
    submit: "Send",
    hoursTitle: "Hours and address",
  },
  info: {
    hoursTitle: "Opening hours",
    hours: [
      { day: "Monday – Friday", time: "7:30 – 18:30" },
      { day: "Saturday", time: "School tours (by appointment)" },
      { day: "Sunday", time: "Closed" },
    ],
    addressTitle: "Address",
    phoneTitle: "Phone",
    directions: "Get directions",
    whatsapp: "Message us on WhatsApp",
    transport: "A 3-minute walk from 7th Street in Bahçelievler. Parent parking at the gate.",
  },
  legal: {
    license: "Private preschool licensed by the Ministry of National Education · Institution code: 000000 (example)",
    photos: "Images are representative. Photos of children are only shared with parents' written consent.",
    concept: "Uçurtma Nursery & Preschool is a concept work. The name, address and places are examples.",
  },
  photos: {
    sinif: "A bright classroom with house-shaped wooden shelves and small white tables and chairs",
    "oyun-salonu": "A large, light playroom with cushioned corners and small tables",
    orman: "Children playing ball on the grass among the trees",
    parasut: "Children playing with a colourful parachute in the garden",
    "resim-duvari": "Rainbow and flower drawings hung on a wall",
    boyama: "Small hands colouring a butterfly with crayons",
    "el-izi": "Orange handprints with a red heart between them",
    "boyali-eller": "A child painting with paint-covered hands",
    "boya-kalemleri": "A child holding a handful of colourful crayons",
    kitap: "A child sitting on a wooden floor looking at a picture book",
    bloklar: "Wooden toy blocks with numbers",
    muzik: "Colourful hand bells and xylophones",
    yemek: "A child's plate of fruit, vegetables and a main dish on a wooden tray",
    beslenme: "Lunch boxes filled with sandwiches, fruit and vegetables",
    fide: "Hands planting a small seedling in the soil",
    "oyun-parki": "A wooden play park and slide among the trees",
  },
};

export const content: Record<Locale, Texts> = { tr, en };

// Form ve sınıf bulucu aynı seçenek metnini kullanır: "Kelebekler (3–4 yaş)"
export const classOption = (c: Texts, key: ClassKey) => `${c.classNames[key].name} (${c.classNames[key].ages})`;
