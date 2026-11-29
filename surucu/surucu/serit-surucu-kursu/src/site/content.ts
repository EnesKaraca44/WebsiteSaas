// Şerit Sürücü Kursu: ehliyet sınıfları, dönem takvimi, deneme sınavı verisi ve tüm metinler.
// KONSEPT ÇALIŞMA: isim, adres, kontenjan, kurum kodu ve diğer bilgiler örnektir.
// Kurallar: MEB kurum izin bilgisi sitede görünür; "sınav garantisi" gibi yanıltıcı vaat yazılmaz;
// formda T.C. kimlik numarası istenmez (kesin kayıtta yüz yüze alınır); ücret yazılmaz.
import type { Locale } from "@/kit/locales";
import type { PhotoKey } from "./Photo";

// ---------- Ehliyet sınıfları ----------
export type LicenseKey = "b" | "bOto" | "a2" | "a1";
export type LicenseInfo = { key: LicenseKey; code: string; minAge: number; photo: PhotoKey; position?: string };

export const licenses: LicenseInfo[] = [
  { key: "b", code: "B", minAge: 18, photo: "arkadan", position: "50% 40%" },
  { key: "bOto", code: "B", minAge: 18, photo: "otomatik" },
  { key: "a2", code: "A2", minAge: 18, photo: "motosiklet", position: "60% 40%" },
  { key: "a1", code: "A1", minAge: 16, photo: "motosiklet-pist" },
];

// ---------- Dönemler ----------
// Teorik dersler her ayın 1. ve 3. pazartesisi başlar (İstanbul saati). Takvim tarayıcıda
// bugüne göre hesaplanır, böylece site hiç eskimez. Kontenjanlar örnektir: sıradaki üç dönem için
// her grupta kalan yer (0 ise "doldu, bekleme listesi").
export type GroupKey = "aksam" | "haftasonu" | "gunduz";
export const groupKeys: GroupKey[] = ["aksam", "haftasonu", "gunduz"];
export const termMondays = [1, 3];
export const classSize = 20;
export const seatPlan: Record<GroupKey, [number, number, number]> = {
  aksam: [3, 9, 15],
  haftasonu: [0, 4, 12],
  gunduz: [6, 11, 17],
};

// Ofis saatleri (0 = pazar … 6 = cumartesi). "Şu an açığız" rozeti bunu kullanır.
export const officeHours: { days: number[]; opens: string; closes: string }[] = [
  { days: [1, 2, 3, 4, 5], opens: "09:00", closes: "21:00" },
  { days: [6], opens: "09:00", closes: "18:00" },
  { days: [0], opens: "10:00", closes: "16:00" },
];

// ---------- Deneme sınavı ----------
// Levha çizimleri ui.tsx içinde. answer: doğru şıkkın sırası (0'dan başlar). Metinler: c.quiz.questions.
export type SignKind = "stop" | "noEntry" | "crossing" | "priority" | "dashed" | "speed";
export const quiz: { sign: SignKind; answer: number }[] = [
  { sign: "stop", answer: 1 },
  { sign: "noEntry", answer: 2 },
  { sign: "crossing", answer: 0 },
  { sign: "priority", answer: 3 },
  { sign: "dashed", answer: 1 },
  { sign: "speed", answer: 2 },
];

// ---------- Neden Şerit? ----------
export type FeatureIcon = "wheel" | "pin" | "person" | "cone" | "flag" | "car";
export const features: { icon: FeatureIcon; photo: PhotoKey; position?: string }[] = [
  { icon: "wheel", photo: "direksiyon" },
  { icon: "pin", photo: "kavsak" },
  { icon: "person", photo: "surucu", position: "35% 50%" },
  { icon: "cone", photo: "dubalar" },
  { icon: "flag", photo: "sinav", position: "50% 35%" },
  { icon: "car", photo: "yol", position: "50% 45%" },
];

type Titled = { title: string; text: string };

export type Texts = {
  whatsappMessage: string;
  nav: { items: { id: string; label: string }[]; cta: string; menu: string };
  ribbon: { open: string; starts: string; seats: string; cta: string };
  office: { open: string; closedToday: string; closedTomorrow: string };
  hero: {
    eyebrow: string;
    title: string; // son kelime sarı vurgulanır
    text: string;
    cta: string;
    secondary: string;
    light: string;
    lightSub: string;
    facts: { value: string; label: string }[];
  };
  licensesSection: { kicker: string; title: string; lead: string; age: string; cta: string; others: string; auto: string };
  licenseNames: Record<LicenseKey, { name: string; tag: string; text: string; points: string[]; option: string }>;
  road: { kicker: string; title: string; lead: string; steps: Titled[]; note: string };
  terms: {
    kicker: string;
    title: string;
    lead: string;
    board: string;
    live: string;
    cols: { start: string; group: string; time: string; seats: string };
    seats: string; // {n}
    last: string; // {n}
    full: string;
    pick: string;
    picked: string;
    waitlist: string;
    closesIn: string;
    day: string;
    hour: string;
    minute: string;
    next: string;
    note: string;
  };
  groupNames: Record<GroupKey, { name: string; days: string; time: string }>;
  quiz: {
    kicker: string;
    title: string;
    lead: string;
    counter: string; // {i} {n}
    correct: string;
    wrong: string; // {a}
    next: string;
    finish: string;
    score: string; // {s} {n}
    great: string;
    good: string;
    low: string;
    retry: string;
    cta: string;
    asideTitle: string;
    aside: string[];
    questions: { q: string; options: string[]; why: string }[];
  };
  why: { kicker: string; title: string; lead: string; items: Titled[] };
  faq: { kicker: string; title: string; docsTitle: string; docs: string[]; items: { q: string; a: string }[] };
  contact: {
    kicker: string;
    title: string;
    lead: string;
    formTitle: string;
    license: string;
    unsure: string;
    group: string;
    term: string;
    termFirst: string;
    submit: string;
    privacy: string;
    filled: string;
  };
  info: {
    hoursTitle: string;
    hours: { day: string; time: string }[];
    addressTitle: string;
    transport: string;
    phoneTitle: string;
    whatsapp: string;
    directions: string;
  };
  photos: Record<PhotoKey, string>;
  footer: { quote: string; links: string };
  legal: { license: string; photos: string; concept: string };
};

const tr: Texts = {
  whatsappMessage: "Merhaba, ehliyet kursu hakkında bilgi almak istiyorum.",
  nav: {
    items: [
      { id: "ehliyetler", label: "Ehliyetler" },
      { id: "surec", label: "Süreç" },
      { id: "donemler", label: "Dönemler" },
      { id: "deneme", label: "Deneme sınavı" },
      { id: "sss", label: "SSS" },
      { id: "iletisim", label: "İletişim" },
    ],
    cta: "Ön kayıt",
    menu: "Menü",
  },
  ribbon: {
    open: "Yeni dönem kayıtları açık",
    starts: "Yeni dönem {date} başlıyor",
    seats: "{group} grubunda son {n} yer",
    cta: "Yerinizi ayırtın",
  },
  office: {
    open: "Şu an açığız · kapanış {time}",
    closedToday: "Şu an kapalıyız · açılış bugün {time}",
    closedTomorrow: "Şu an kapalıyız · açılış yarın {time}",
  },
  hero: {
    eyebrow: "MEB izinli sürücü kursu · Bornova, İzmir",
    title: "Ehliyetinize giden en kısa şerit",
    text: "B, otomatik vites ve motosiklet ehliyeti için akşam, hafta sonu ve gündüz grupları. Direksiyon derslerinde sizi kapınızdan alıyor, sınav gününe kadar birebir takip ediyoruz.",
    cta: "Ön kayıt yapın",
    secondary: "Deneme sınavını çözün",
    light: "Yeşil ışık",
    lightSub: "Yeni dönem kayıtları açık",
    facts: [
      { value: "4 sınıf", label: "B, B otomatik, A2 ve A1" },
      { value: "3 grup", label: "Akşam, hafta sonu, gündüz" },
      { value: "Birebir", label: "Her direksiyon dersinde" },
      { value: "Kapıdan", label: "Alma ve bırakma servisi" },
    ],
  },
  licensesSection: {
    kicker: "Ehliyet sınıfları",
    title: "Hangi ehliyeti alacaksınız?",
    lead: "Otomobil mi, motosiklet mi? Sınıfınızı seçin; ön kayıt formu o sınıf seçili olarak açılsın.",
    age: "En az {n} yaş",
    cta: "Bu sınıfa ön kayıt",
    others: "C, D, BE ve diğer sınıflar için bizi arayın.",
    auto: "OTO",
  },
  licenseNames: {
    b: {
      name: "Otomobil",
      tag: "Manuel vites",
      text: "Otomobil ve 3.500 kg'a kadar kamyonet kullanırsınız. En çok tercih edilen ehliyet.",
      points: ["Hem manuel hem otomatik araç kullanabilirsiniz", "Kapalı alanda başlayan direksiyon dersleri", "Akşam, hafta sonu ve gündüz grupları"],
      option: "B · Otomobil (manuel)",
    },
    bOto: {
      name: "Otomatik vites",
      tag: "Otomatik",
      text: "Debriyaj ve vites derdi olmadan; eğitim ve sınav otomatik vitesli araçla yapılır.",
      points: ["Ehliyetinize \"yalnızca otomatik vites\" kısıtı işlenir", "Trafikte daha rahat ilk sürüşler", "Yeni, çift pedallı otomatik eğitim araçları"],
      option: "B · Otomatik vites",
    },
    a2: {
      name: "Motosiklet",
      tag: "35 kW'a kadar",
      text: "Gücü 35 kW'ı geçmeyen motosikletler için. Kapalı pistte denge, fren ve slalomla başlarsınız.",
      points: ["Kask ve koruma ekipmanı kurstan", "Kapalı motosiklet pisti", "Hafta sonu grubuyla rahat program"],
      option: "A2 · Motosiklet",
    },
    a1: {
      name: "Hafif motosiklet",
      tag: "125 cc'ye kadar",
      text: "125 cc'ye kadar motosiklet ve scooter için. 16 yaşını dolduran herkes başvurabilir.",
      points: ["Okul çıkışına uygun ders saatleri", "Kask ve koruma ekipmanı kurstan", "Velilere ders takvimi bilgisi"],
      option: "A1 · Hafif motosiklet",
    },
  },
  road: {
    kicker: "Süreç",
    title: "Ehliyete giden yol: 6 durak",
    lead: "Kayıttan ehliyetinizi elinize alana kadar her adımda yanınızdayız. Evrak işlerini biz takip ederiz.",
    steps: [
      { title: "Ön kayıt", text: "Formu doldurun ya da WhatsApp'tan yazın; size uygun grubu ve dönemi birlikte seçelim." },
      { title: "Sağlık raporu ve belgeler", text: "Aile hekiminizden sürücü sağlık raporunu alın; kaydınızı kurs ofisinde tamamlayalım." },
      { title: "Teorik dersler", text: "Trafik ve çevre, ilk yardım, araç tekniği ve trafik adabı. Akşam, hafta sonu ya da gündüz." },
      { title: "e-Sınav", text: "MEB'in elektronik sınavı: 50 soru, 45 dakika. Deneme sınavlarıyla hazır girersiniz." },
      { title: "Direksiyon dersleri", text: "Birebir eğitmenle; önce kapalı alanda, sonra trafikte. Sizi evinizden ya da işinizden alırız." },
      { title: "Direksiyon sınavı", text: "Sınav günü eğitmeniniz yanınızda. Sınavı geçince ehliyetinizi nüfus müdürlüğünden alırsınız." },
    ],
    note: "Kursiyerlerimizin çoğu kayıttan 6–10 hafta sonra direksiyon sınavına girer.",
  },
  terms: {
    kicker: "Dönemler",
    title: "Sıradaki dönemler",
    lead: "Teorik dersler her ayın 1. ve 3. pazartesisi başlar. Size uyan grubu seçin; ön kayıt formu o dönemle dolsun.",
    board: "Dönem panosu",
    live: "Canlı",
    cols: { start: "Başlangıç", group: "Grup", time: "Gün ve saat", seats: "Kontenjan" },
    seats: "{n} yer",
    last: "Son {n} yer",
    full: "Doldu",
    pick: "Seç",
    picked: "Seçildi ✓",
    waitlist: "Bekleme listesi",
    closesIn: "Sıradaki dönemin kayıtları kapanıyor:",
    day: "gün",
    hour: "saat",
    minute: "dk",
    next: "Sıradaki",
    note: "Her sınıf en fazla 20 kişi. Kontenjanlar her gün güncellenir.",
  },
  groupNames: {
    aksam: { name: "Hafta içi akşam", days: "Pzt–Per", time: "19:00–22:00" },
    haftasonu: { name: "Hafta sonu", days: "Cmt–Paz", time: "10:00–15:00" },
    gunduz: { name: "Hafta içi gündüz", days: "Pzt–Cum", time: "10:00–13:00" },
  },
  quiz: {
    kicker: "Deneme sınavı",
    title: "Kendinizi deneyin: 6 soru",
    lead: "Gerçek e-Sınav 50 sorudur ve 45 dakika sürer. Isınmak için birkaç levha ve kural sorusu:",
    counter: "Soru {i} / {n}",
    correct: "Doğru!",
    wrong: "Yanlış. Doğru cevap: {a}",
    next: "Sıradaki soru",
    finish: "Sonucu gör",
    score: "{s} / {n} doğru",
    great: "Harika, yol sizin! Gerisini direksiyon başında halledelim.",
    good: "Fena değil! Eksikleri kursta birlikte tamamlarız.",
    low: "Merak etmeyin, herkes buradan başlıyor. Gerisini birlikte çalışalım.",
    retry: "Tekrar çöz",
    cta: "Ön kayıt yapın",
    asideTitle: "Kursta sınava nasıl hazırlanırsınız?",
    aside: ["Her konunun sonunda deneme sınavı", "e-Sınav öncesi toplu tekrar dersi", "Telefonunuzdan çözebileceğiniz soru bankası", "Takıldığınız konuyu eğitmeninize WhatsApp'tan sorun"],
    questions: [
      {
        q: "Bu levhayı gören sürücü ne yapmalıdır?",
        options: ["Yavaşlayıp geçmeli", "Tam durmalı, geçiş hakkını vermeli", "Yalnızca gece durmalı", "Korna çalıp geçmeli"],
        why: "DUR levhasında araç tamamen durdurulur; geçiş hakkı kavşaktaki diğer araçlara verilir.",
      },
      {
        q: "Bu levha ne anlama gelir?",
        options: ["Park etmek yasaktır", "Taşıt trafiğine kapalı yol", "Girişi olmayan yol", "Yol çalışması var"],
        why: "Kırmızı daire içindeki beyaz yatay çizgi, o yöne girişin yasak olduğunu gösterir.",
      },
      {
        q: "Bu levha neyi bildirir?",
        options: ["Yaya geçidi", "Okul geçidi", "Yayalar giremez", "Bisiklet yolu"],
        why: "Mavi kare levhalar bilgi verir; bu levha yaya geçidinin yerini gösterir.",
      },
      {
        q: "Bu levhayı gören sürücü hangi yolda olduğunu anlar?",
        options: ["Tali yol", "Çıkmaz yol", "Tek yönlü yol", "Ana yol"],
        why: "Sarı baklava dilimi \"ana yol\" levhasıdır: kavşaklarda geçiş üstünlüğü sizdedir.",
      },
      {
        q: "Yoldaki kesik beyaz çizgi sürücüye ne söyler?",
        options: ["Şerit değiştirmek yasaktır", "Dikkatli olmak şartıyla geçilebilir", "Yalnızca toplu taşıma içindir", "Park yeri sınırıdır"],
        why: "Kesik çizgi dikkatle geçilebilir; devamlı (düz) çizgi ise geçilemez.",
      },
      {
        q: "Aksi belirtilmedikçe yerleşim yeri içinde otomobillerin azami hızı kaçtır?",
        options: ["30 km/sa", "40 km/sa", "50 km/sa", "70 km/sa"],
        why: "Yerleşim yeri içinde otomobiller için genel hız sınırı saatte 50 km'dir; levhayla farklı bir sınır konabilir.",
      },
    ],
  },
  why: {
    kicker: "Neden Şerit?",
    title: "Direksiyon başında yalnız değilsiniz",
    lead: "İlk kez direksiyona geçenler de, yıllardır erteleyenler de rahat etsin diye kurduk.",
    items: [
      { title: "Birebir direksiyon dersi", text: "Her derste yalnızca siz ve eğitmeniniz. Ders saatini haftalık programınıza göre seçersiniz." },
      { title: "Kapıdan alma servisi", text: "Direksiyon derslerinde sizi evinizden, okulunuzdan ya da işinizden alıp bırakırız." },
      { title: "Kadın eğitmen seçeneği", text: "İsterseniz tüm direksiyon derslerinizi kadın eğitmenimizle yaparsınız." },
      { title: "Kapalı eğitim alanı", text: "İlk derslerde trafiğe çıkmadan kalkış, park ve manevra çalışırsınız." },
      { title: "Sınav günü yanınızda", text: "Sınavdan önce parkuru birlikte yürür, son provayı yaparız." },
      { title: "Gerçek trafikte pratik", text: "Kavşak, döner kavşak ve yoğun saat trafiğini eğitmeninizle adım adım öğrenirsiniz." },
    ],
  },
  faq: {
    kicker: "Sık sorulanlar",
    title: "Aklınıza takılanlar",
    docsTitle: "Kayıt için gerekenler",
    docs: ["T.C. kimlik kartı", "Öğrenim belgesi (en az ilkokul)", "Sürücü sağlık raporu", "Biyometrik fotoğraf"],
    items: [
      { q: "Sağlık raporunu nereden alırım?", a: "Aile hekiminizden ya da yetkili hastanelerden \"sürücü sağlık raporu\" alabilirsiniz. Nereye gideceğinizi kayıtta birlikte netleştiririz." },
      { q: "Kurs ne kadar sürer?", a: "Teorik dersler yaklaşık bir ay sürer. e-Sınav ve direksiyon sınavı tarihlerine göre kursiyerlerimizin çoğu 6–10 hafta içinde direksiyon sınavına girer." },
      { q: "Otomatik vitesle ehliyet alırsam manuel araç kullanabilir miyim?", a: "Hayır. Otomatik vitesle alınan ehliyete \"yalnızca otomatik vites\" kısıtı işlenir. İleride manuel araç kullanmak isterseniz izlemeniz gereken yolu kayıtta anlatırız." },
      { q: "Sınavı geçemezsem ne olur?", a: "Önce nerede zorlandığınıza birlikte bakarız. Gerekirse ek direksiyon dersi planlar, sıradaki sınav tarihine birlikte hazırlanırız." },
      { q: "Ücret ne kadar, taksit var mı?", a: "Ücret ehliyet sınıfına göre değişir. Ön kaydınızdan sonra güncel ücreti ve kredi kartına taksit seçeneklerini size yazılı olarak iletiriz." },
      { q: "16 yaşındayım, kayıt olabilir miyim?", a: "A1 sınıfı (125 cc'ye kadar motosiklet) için 16 yaşını doldurmuş olmanız yeterli. B sınıfı otomobil ehliyeti için 18 yaşını doldurmanız gerekir." },
    ],
  },
  contact: {
    kicker: "Ön kayıt",
    title: "Yerinizi ayırtın",
    lead: "Formu doldurun, en geç bir iş günü içinde sizi arayalım. Ücret ve taksit seçeneklerini WhatsApp'tan yazılı olarak iletiriz.",
    formTitle: "Ön kayıt formu",
    license: "Ehliyet sınıfı",
    unsure: "Henüz karar vermedim",
    group: "Grup",
    term: "Dönem",
    termFirst: "İlk uygun dönem",
    submit: "Ön kaydımı gönder",
    privacy: "T.C. kimlik numaranızı formda istemiyoruz; kesin kayıtta yüz yüze alınır.",
    filled: "Seçiminiz forma eklendi",
  },
  info: {
    hoursTitle: "Ofis saatleri",
    hours: [
      { day: "Pazartesi – Cuma", time: "09:00 – 21:00" },
      { day: "Cumartesi", time: "09:00 – 18:00" },
      { day: "Pazar", time: "10:00 – 16:00" },
    ],
    addressTitle: "Adres",
    transport: "Bornova Metro'ya 5 dakika yürüme mesafesinde",
    phoneTitle: "Telefon",
    whatsapp: "WhatsApp'tan yazın",
    directions: "Yol tarifi al",
  },
  photos: {
    ders: "Direksiyon dersinde eğitmen ve kursiyer",
    sinav: "Direksiyon sınavında eğitmen, dubalı parkur",
    "motosiklet-pist": "Kapalı pistte motosiklet eğitimi",
    arkadan: "Eğitim aracında direksiyon dersi",
    direksiyon: "Direksiyonu iki eliyle tutan sürücü",
    surucu: "Direksiyon başında kadın sürücü",
    "test-kagidi": "Deneme sınavı kâğıdı",
    dubalar: "Dubalarla ayrılmış eğitim alanı",
    yol: "Ağaçlı yolda direksiyon başında sürücü",
    kavsak: "Yukarıdan bir kavşak",
    motosiklet: "Kask takmış motosiklet sürücüsü",
    otomatik: "Otomatik vitesli eğitim aracının ön paneli",
  },
  footer: { quote: "Direksiyona güvenle geçin.", links: "Sayfada" },
  legal: {
    license: "Millî Eğitim Bakanlığı izniyle faaliyet gösteren Özel Şerit Motorlu Taşıt Sürücüleri Kursu · Kurum kodu: 000000",
    photos: "Fotoğraflar temsilidir.",
    concept: "Konsept çalışma: kurs adı, adres, kontenjan ve kurum kodu örnektir.",
  },
};

const en: Texts = {
  whatsappMessage: "Hello, I'd like some information about driving courses.",
  nav: {
    items: [
      { id: "ehliyetler", label: "Licences" },
      { id: "surec", label: "How it works" },
      { id: "donemler", label: "Start dates" },
      { id: "deneme", label: "Practice test" },
      { id: "sss", label: "FAQ" },
      { id: "iletisim", label: "Contact" },
    ],
    cta: "Pre-register",
    menu: "Menu",
  },
  ribbon: {
    open: "Enrolment for the new term is open",
    starts: "New term starts {date}",
    seats: "last {n} places in the {group} group",
    cta: "Save your place",
  },
  office: {
    open: "Open now · until {time}",
    closedToday: "Closed now · opens today at {time}",
    closedTomorrow: "Closed now · opens tomorrow at {time}",
  },
  hero: {
    eyebrow: "Licensed driving school · Bornova, İzmir",
    title: "The shortest lane to your licence",
    text: "Evening, weekend and daytime groups for car, automatic and motorcycle licences. We pick you up for every driving lesson and stay with you one-to-one until test day.",
    cta: "Pre-register",
    secondary: "Try the practice test",
    light: "Green light",
    lightSub: "Enrolment for the new term is open",
    facts: [
      { value: "4 classes", label: "B, B automatic, A2 and A1" },
      { value: "3 groups", label: "Evening, weekend, daytime" },
      { value: "1-to-1", label: "Every driving lesson" },
      { value: "Door to door", label: "Pick-up and drop-off" },
    ],
  },
  licensesSection: {
    kicker: "Licence classes",
    title: "Which licence are you after?",
    lead: "Car or motorcycle? Pick your class and the pre-registration form opens with it selected.",
    age: "Minimum age {n}",
    cta: "Pre-register for this class",
    others: "Call us for C, D, BE and other classes.",
    auto: "AUTO",
  },
  licenseNames: {
    b: {
      name: "Car",
      tag: "Manual",
      text: "Drive cars and vans up to 3,500 kg. Our most popular licence.",
      points: ["Drive both manual and automatic cars", "Driving lessons start in a closed area", "Evening, weekend and daytime groups"],
      option: "B · Car (manual)",
    },
    bOto: {
      name: "Automatic",
      tag: "Automatic",
      text: "No clutch, no gear changes: lessons and the test are in an automatic car.",
      points: ["Your licence is restricted to automatic cars", "A calmer start in traffic", "New dual-control automatic training cars"],
      option: "B · Automatic",
    },
    a2: {
      name: "Motorcycle",
      tag: "Up to 35 kW",
      text: "For motorcycles up to 35 kW. You start with balance, braking and slalom on a closed track.",
      points: ["Helmet and protective gear provided", "Closed motorcycle track", "Easy schedule with the weekend group"],
      option: "A2 · Motorcycle",
    },
    a1: {
      name: "Light motorcycle",
      tag: "Up to 125 cc",
      text: "For motorcycles and scooters up to 125 cc. Open to anyone aged 16 or over.",
      points: ["Lesson times that fit after school", "Helmet and protective gear provided", "Lesson schedule shared with parents"],
      option: "A1 · Light motorcycle",
    },
  },
  road: {
    kicker: "How it works",
    title: "The road to your licence: 6 stops",
    lead: "From enrolment until the licence is in your hand, we're with you at every step and handle the paperwork.",
    steps: [
      { title: "Pre-register", text: "Fill in the form or message us on WhatsApp; we'll pick the right group and term together." },
      { title: "Health report and documents", text: "Get a driver's health report from your family doctor; we complete enrolment at our office." },
      { title: "Theory lessons", text: "Traffic and environment, first aid, vehicle basics and road etiquette. Evening, weekend or daytime." },
      { title: "e-Exam", text: "The Ministry's computer-based exam: 50 questions, 45 minutes. Practice tests get you ready." },
      { title: "Driving lessons", text: "One-to-one with your instructor; first in a closed area, then in traffic. We pick you up from home or work." },
      { title: "Driving test", text: "Your instructor is there on test day. Once you pass, you collect your licence from the civil registry office." },
    ],
    note: "Most of our students take their driving test 6–10 weeks after enrolling.",
  },
  terms: {
    kicker: "Start dates",
    title: "Upcoming terms",
    lead: "Theory lessons start on the 1st and 3rd Monday of every month. Pick a group and the pre-registration form fills in with that term.",
    board: "Term board",
    live: "Live",
    cols: { start: "Starts", group: "Group", time: "Days and time", seats: "Places" },
    seats: "{n} places",
    last: "Last {n}",
    full: "Full",
    pick: "Select",
    picked: "Selected ✓",
    waitlist: "Waiting list",
    closesIn: "Enrolment for the next term closes in:",
    day: "d",
    hour: "h",
    minute: "min",
    next: "Next",
    note: "Classes of up to 20 people. Places are updated daily.",
  },
  groupNames: {
    aksam: { name: "Weekday evening", days: "Mon–Thu", time: "19:00–22:00" },
    haftasonu: { name: "Weekend", days: "Sat–Sun", time: "10:00–15:00" },
    gunduz: { name: "Weekday daytime", days: "Mon–Fri", time: "10:00–13:00" },
  },
  quiz: {
    kicker: "Practice test",
    title: "Test yourself: 6 questions",
    lead: "The real e-Exam has 50 questions and lasts 45 minutes. Warm up with a few sign and rule questions (Turkish traffic rules):",
    counter: "Question {i} / {n}",
    correct: "Correct!",
    wrong: "Not quite. The answer is: {a}",
    next: "Next question",
    finish: "See your score",
    score: "{s} / {n} correct",
    great: "Brilliant, the road is yours! Let's handle the rest behind the wheel.",
    good: "Not bad! We'll fill the gaps together on the course.",
    low: "Don't worry, everyone starts here. We'll work through the rest together.",
    retry: "Try again",
    cta: "Pre-register",
    asideTitle: "How the course gets you exam-ready",
    aside: ["A practice test at the end of every topic", "A full revision class before the e-Exam", "A question bank you can use on your phone", "Ask your instructor on WhatsApp when you're stuck"],
    questions: [
      {
        q: "What must a driver do at this sign?",
        options: ["Slow down and continue", "Stop completely and give way", "Stop only at night", "Sound the horn and continue"],
        why: "At a STOP sign you must come to a complete stop and give way to traffic at the junction.",
      },
      {
        q: "What does this sign mean?",
        options: ["No parking", "Closed to all vehicles", "No entry", "Roadworks ahead"],
        why: "A white horizontal bar on a red circle means entry in that direction is forbidden.",
      },
      {
        q: "What does this sign tell you?",
        options: ["Pedestrian crossing", "School crossing", "No pedestrians", "Cycle lane"],
        why: "Square blue signs give information; this one marks a pedestrian crossing.",
      },
      {
        q: "What does this sign tell the driver about the road?",
        options: ["Minor road", "Dead end", "One-way road", "Priority road"],
        why: "The yellow diamond is the priority road sign: you have right of way at junctions.",
      },
      {
        q: "What does a broken white line on the road tell you?",
        options: ["Changing lanes is forbidden", "You may cross it with care", "Public transport only", "Edge of a parking bay"],
        why: "A broken line may be crossed with care; a solid line must not be crossed.",
      },
      {
        q: "Unless signed otherwise, what is the speed limit for cars in built-up areas in Türkiye?",
        options: ["30 km/h", "40 km/h", "50 km/h", "70 km/h"],
        why: "The general limit for cars in built-up areas is 50 km/h; signs may set a different limit.",
      },
    ],
  },
  why: {
    kicker: "Why Şerit?",
    title: "You're never alone behind the wheel",
    lead: "Built for first-time drivers and for anyone who has been putting it off for years.",
    items: [
      { title: "One-to-one driving lessons", text: "Every lesson is just you and your instructor, at a time that fits your week." },
      { title: "Door-to-door pick-up", text: "We pick you up and drop you off at home, school or work for every driving lesson." },
      { title: "Female instructor option", text: "If you prefer, all your driving lessons can be with our female instructor." },
      { title: "Closed training area", text: "Practise pulling away, parking and manoeuvres before you go into traffic." },
      { title: "With you on test day", text: "We walk the test route together and do a final run-through beforehand." },
      { title: "Real-traffic practice", text: "Junctions, roundabouts and rush hour, step by step with your instructor." },
    ],
  },
  faq: {
    kicker: "FAQ",
    title: "Common questions",
    docsTitle: "What you need to enrol",
    docs: ["Turkish ID card", "School certificate (primary school or above)", "Driver's health report", "Biometric photo"],
    items: [
      { q: "Where do I get the health report?", a: "From your family doctor or an authorised hospital: ask for a \"driver's health report\". We'll help you work out where to go when you enrol." },
      { q: "How long does the course take?", a: "Theory lessons take about a month. Depending on exam dates, most students take their driving test within 6–10 weeks." },
      { q: "If I get an automatic licence, can I drive a manual car?", a: "No. A licence obtained in an automatic car is restricted to automatics. If you want to drive manual cars later, we'll explain the steps when you enrol." },
      { q: "What if I fail the test?", a: "First we look at where you struggled. If needed, we add extra driving lessons and prepare together for the next test date." },
      { q: "How much does it cost? Can I pay in instalments?", a: "The fee depends on the licence class. After you pre-register, we send you the current fee and credit card instalment options in writing." },
      { q: "I'm 16. Can I enrol?", a: "Yes for class A1 (motorcycles up to 125 cc), which needs you to be 16 or over. For a class B car licence you need to be 18." },
    ],
  },
  contact: {
    kicker: "Pre-registration",
    title: "Save your place",
    lead: "Fill in the form and we'll call you within one working day. We send the fee and instalment options in writing on WhatsApp.",
    formTitle: "Pre-registration form",
    license: "Licence class",
    unsure: "Not sure yet",
    group: "Group",
    term: "Term",
    termFirst: "First available term",
    submit: "Send pre-registration",
    privacy: "We never ask for your ID number on this form; it's taken in person when you enrol.",
    filled: "Your choice has been added to the form",
  },
  info: {
    hoursTitle: "Office hours",
    hours: [
      { day: "Monday – Friday", time: "09:00 – 21:00" },
      { day: "Saturday", time: "09:00 – 18:00" },
      { day: "Sunday", time: "10:00 – 16:00" },
    ],
    addressTitle: "Address",
    transport: "5 minutes' walk from Bornova metro station",
    phoneTitle: "Phone",
    whatsapp: "Message us on WhatsApp",
    directions: "Get directions",
  },
  photos: {
    ders: "Instructor and student during a driving lesson",
    sinav: "Examiner at a driving test with cones",
    "motosiklet-pist": "Motorcycle training on a closed track",
    arkadan: "Driving lesson in a training car",
    direksiyon: "Driver holding the wheel with both hands",
    surucu: "Woman at the wheel",
    "test-kagidi": "Practice test answer sheet",
    dubalar: "Training area marked with cones",
    yol: "Driver at the wheel on a tree-lined road",
    kavsak: "Junction seen from above",
    motosiklet: "Motorcyclist wearing a helmet",
    otomatik: "Dashboard of an automatic training car",
  },
  footer: { quote: "Take the wheel with confidence.", links: "On this page" },
  legal: {
    license: "Şerit Private Driving School, operating under licence from the Turkish Ministry of National Education · Institution code: 000000",
    photos: "Photos are illustrative.",
    concept: "Concept work: the school name, address, places and institution code are examples.",
  },
};

export const content: Record<Locale, Texts> = { tr, en };
