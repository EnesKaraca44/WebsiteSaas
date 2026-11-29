// Ajans sitesi: tüm metinler. "Ajans Adı" yer tutucudur.
// Sitenin tek işi: aradığımız işletmeye link atınca "bunlar iş biliyor" dedirtmek
// ve "ücretsiz demo iste" formunu doldurtmak. Fiyat yazılmaz (plan: "fiyat yazmak size kalmış").
import type { Locale } from "@/kit/locales";
import type { SectorKey, StyleKey } from "./works";

export const sectorSlugs: Record<SectorKey, string> = {
  dis: "dis-klinigi",
  sac: "sac-ekimi",
  konut: "konut-projesi",
  restoran: "restoran",
  otel: "otel",
  beach: "beach-club",
  dugun: "dugun-mekani",
};

export type SectorText = {
  title: string; // menü ve sayfa adı
  headline: string;
  pitch: string;
  standard: string[];
  premium: string[];
  legal: string[];
};

export type Texts = {
  whatsappMessage: string;
  nav: { items: { slug: string; label: string }[]; cta: string; menu: string };
  hero: { eyebrow: string; title: string; text: string; cta: string; secondary: string };
  marquee: string[];
  sectorsSection: { title: string; lead: string; open: string };
  sectors: Record<SectorKey, SectorText>;
  sectorPage: { standard: string; premium: string; legal: string; demos: string; cta: string; legalNote: string };
  works: {
    title: string;
    lead: string;
    all: string;
    sector: string;
    style: string;
    main: string;
    variation: string;
    concept: string;
    live: string;
    soon: string;
    pages: string;
    styles: Record<StyleKey, string>;
    count: string;
    featured: string;
  };
  packages: {
    title: string;
    lead: string;
    note: string;
    items: { name: string; text: string; includes: string[]; highlight?: boolean }[];
  };
  process: { title: string; lead: string; steps: { title: string; text: string; day: string }[] };
  faq: { title: string; items: { q: string; a: string }[] };
  demo: {
    title: string;
    lead: string;
    formTitle: string;
    submit: string;
    business: string;
    sector: string;
    sectorOptions: string[];
    site: string;
    promise: string;
  };
  contact: { title: string; lead: string };
  legal: { disclaimer: string; concept: string };
};

const tr: Texts = {
  whatsappMessage: "Merhaba, siteden yazıyorum. Ücretsiz demo istiyorum.",
  nav: {
    items: [
      { slug: "calismalar", label: "Çalışmalar" },
      { slug: "paketler", label: "Paketler" },
      { slug: "surec", label: "Süreç" },
      { slug: "iletisim", label: "Ücretsiz demo" },
    ],
    cta: "Ücretsiz demo iste",
    menu: "Menü",
  },
  hero: {
    eyebrow: "Sektöre özel web siteleri",
    title: "Önce sizin için yapıp gösteriyoruz.",
    text: "Klinik, konut projesi, restoran, otel, beach club ve düğün mekânları için video açılışlı, hızlı ve mevzuata uygun siteler. Beğenirseniz yayına alırız.",
    cta: "Ücretsiz demo iste",
    secondary: "Çalışmalarımıza bakın",
  },
  marquee: ["Diş kliniği", "Saç ekimi", "Konut projesi", "Restoran", "Otel", "Beach club", "Düğün mekânı"],
  sectorsSection: {
    title: "Sektörünüze özel",
    lead: "Her sektörün ihtiyacı, mevzuatı ve müşteri yolculuğu farklı. Sitelerimiz bunlara göre baştan kurulur.",
    open: "Sektör sayfasına git",
  },
  sectors: {
    dis: {
      title: "Diş kliniği",
      headline: "Randevu getiren, mevzuata uygun diş kliniği sitesi.",
      pitch: "Tedavi sayfaları, doktor profilleri, önce/sonra ve randevu formu. Türkçe ve yabancı dil sürümleri farklı kurallara göre ayrı çalışır.",
      standard: ["Tedavi sayfaları ve doktor profilleri", "Randevu formu ve WhatsApp", "Önce/sonra slider'ı", "Süreç ve seyahat zaman çizelgesi (yabancı hastalar)", "Yönetim ve müşteri takibi"],
      premium: ["Gülüş önizleme (yapay zekâ destekli)", "Çok dilli yapı (Arapça dahil)", "Scroll animasyonları"],
      legal: ["Türkçe sürümde fiyat, kampanya ve hasta yorumu yok", "Önce/sonra'da işlem ve çekim tarihi zorunlu", "\"Sonuçlar kişiden kişiye değişir\" uyarısı", "Yabancı dilde yetki belgesi alanı"],
    },
    sac: {
      title: "Saç ekimi",
      headline: "Fotoğrafla başlayan, güven veren saç ekimi sitesi.",
      pitch: "Hasta, saç fotoğraflarını yollar; klinik yazılı bir ön değerlendirme hazırlar. Site bu akışı kolaylaştırır.",
      standard: ["Teknik sayfaları (FUE, DHI)", "Fotoğraf rehberi ve WhatsApp'a yönlendirme", "Önce/sonra slider'ı", "Paket kartları (yabancı dil)", "Süreç ve seyahat"],
      premium: ["Greft hesaplayıcı", "Çok dilli yapı", "Scroll animasyonları"],
      legal: ["Türkçe sürümde fiyat ve kampanya yok", "Yapay zekâ ile sahte hasta görseli yok", "Önce/sonra'da tarih zorunlu", "Yetki belgesi ve son güncelleme tarihi"],
    },
    konut: {
      title: "Konut projesi",
      headline: "Daireyi seçtiren, randevu aldıran konut sitesi.",
      pitch: "Kat planları, daire seçici ve ödeme planı ile müşteri daha ilk ziyarette neyi nerede arayacağını bilir.",
      standard: ["Kat planı kartları ve PDF indirme", "Konum ve çevre bilgisi", "Randevu formu ve WhatsApp", "Şantiyeden günlüğü"],
      premium: ["Binaya tıklayıp daire seçme", "Ödeme planı hesaplayıcı", "360° tur ve 3D bina (ek ücretli)"],
      legal: ["Fiyat TL cinsinden", "Brüt ve net m² birlikte", "Render'larda \"temsilidir\" notu"],
    },
    restoran: {
      title: "Restoran",
      headline: "Masa dolduran restoran ve kafe siteleri.",
      pitch: "Fiyatlı menü, QR menü ve rezervasyon talebi bir arada. Video açılışı atmosferi ilk saniyede anlatır.",
      standard: ["Fiyatlı menü ve QR menü", "Rezervasyon talebi (WhatsApp veya e-posta)", "Özel davet / grup formu", "Rezervasyon kuralları"],
      premium: ["Saat seçmeli anlık rezervasyon", "Hediye kartı (online ödeme)", "Online sipariş"],
      legal: ["Menüde servis, kuver veya masa ücreti ifadesi yok", "Sitedeki fiyat işletmedekiyle aynı"],
    },
    otel: {
      title: "Otel",
      headline: "Doğrudan rezervasyon getiren butik otel sitesi.",
      pitch: "Odalar, çevre rehberi ve otelin kendi rezervasyon motoruna gömülü bağlantı. Komisyona gitmeyen rezervasyonu artırır.",
      standard: ["Oda sayfaları", "Otelin rezervasyon motorunu gömme", "Direkt rezervasyon avantajları bandı", "Çevre rehberi, restoran ve spa"],
      premium: ["Hediye çeki (online ödeme)", "Dört ve üzeri dil"],
      legal: ["Turizm belge numarası sitede görünür"],
    },
    beach: {
      title: "Beach club",
      headline: "Şezlong ve cabana dolduran beach club sitesi.",
      pitch: "Yer talebi, minimum harcama, etkinlik takvimi ve menü. Telefonda hızlı açılır, WhatsApp ile onaylanır.",
      standard: ["Şezlong, cabana ve masa talebi", "Fiyat veya minimum harcama", "Etkinlik ve DJ takvimi", "Menü ve kurallar, iptal koşulları"],
      premium: ["Plan üzerinden yer seçme", "Kapora ile ön ödeme"],
      legal: ["Menüde servis, kuver veya masa ücreti ifadesi yok", "Sitedeki fiyat işletmedekiyle aynı"],
    },
    dugun: {
      title: "Düğün mekânı",
      headline: "Gezi randevusu aldıran düğün mekânı sitesi.",
      pitch: "Salonlar, paketler ve fiyat rehberi açıkça görünür. Çiftler fiyatı aramak yerine geziye gelir.",
      standard: ["Salonlar ve kapasiteler", "Paketler ve kişi başı başlayan fiyat", "Gezi randevusu", "İndirilebilir fiyat rehberi"],
      premium: ["\"Tarihim boş mu?\" doluluk takvimi", "360° tur"],
      legal: ["Online ödeme varsa ETBİS kaydı"],
    },
  },
  sectorPage: {
    standard: "Standart pakette",
    premium: "Premium pakette",
    legal: "Mevzuata uygun",
    demos: "Bu sektörde hazır demolar",
    cta: "Bu sektör için ücretsiz demo iste",
    legalNote: "Bu liste hukuki danışmanlık değildir. Gerçek müşteri öncesinde bir avukata kontrol ettirilir.",
  },
  works: {
    title: "Çalışmalar",
    lead: "17 tasarım. Sektöre ve stile göre süzebilirsiniz. Hepsi konsept çalışmadır.",
    all: "Tümü",
    sector: "Sektör",
    style: "Stil",
    main: "Ana demo",
    variation: "Varyasyon",
    concept: "Konsept çalışma",
    live: "Canlı demoyu aç",
    soon: "Yayına alınınca",
    pages: "sayfa",
    styles: { dark: "Koyu ve lüks", light: "Aydınlık ve modern", warm: "Sıcak ve doğal" },
    count: "tasarım",
    featured: "Öne çıkan demolar",
  },
  packages: {
    title: "Paketler",
    lead: "İki paket ve aylık bakım. Fiyatı görüşmede, işinize göre birlikte belirleriz.",
    note: "Ağır animasyon, 3D ve yapay zekâ araçları ek ücretli olarak verilir.",
    items: [
      {
        name: "Standart",
        text: "Sektörünüzün tüm temel ihtiyaçlarını karşılayan, hızlı bir site.",
        includes: ["Sektörün standart özelliklerinin tamamı", "Açılışta video (iki oranda)", "Türkçe ve İngilizce", "Mevzuata uygun şablon", "WhatsApp, form ve müşteri takibi"],
      },
      {
        name: "Premium",
        text: "Standart paket, bir de sektörünüze özel vitrin özellikleri.",
        includes: ["Standart pakettekilerin hepsi", "Sektörün premium araçları", "Scroll animasyonları, bir vitrin sahnesi", "Dört ila altı video", "Dört ve üzeri dil"],
        highlight: true,
      },
      {
        name: "Bakım (aylık)",
        text: "Siteniz bizde güvende, her ay biraz daha iyi.",
        includes: ["Barındırma ve güncellemeler", "Küçük değişiklikler", "Yeni video", "Aylık \"siteden gelen müşteri\" raporu"],
      },
    ],
  },
  process: {
    title: "Süreç",
    lead: "Dört adım. Siz yalnızca \"evet\" ya da \"şunu değiştirelim\" dersiniz.",
    steps: [
      { title: "Görüşme", text: "İşletmenizi dinler, ne istediğinizi yazıya döker, size özel bir demo sözü veririz.", day: "1. gün" },
      { title: "Demo", text: "Sektörünüzün şablonundan, markanıza uyarlanmış bir demo hazırlarız. İncelersiniz.", day: "1–2. gün" },
      { title: "İçerik", text: "Onayınızdan sonra metin, fotoğraf ve video yerleştirilir. Yasal alanlar doldurulur.", day: "3–5. gün" },
      { title: "Yayın", text: "Kendi alan adınızda yayına alır, formları test eder ve takibi açarız.", day: "6–7. gün" },
    ],
  },
  faq: {
    title: "Sık sorulan sorular",
    items: [
      { q: "Demo gerçekten ücretsiz mi?", a: "Evet. Formu doldurursanız, işletmenize özel bir demo hazırlar, ilginizi çekerse paketleri konuşuruz." },
      { q: "Ne kadar sürede teslim edersiniz?", a: "Şablonumuz hazır olduğu için, içerik eksiksiz geldiğinde bir hafta içinde yayına alırız." },
      { q: "Siteyi kendim güncelleyebilir miyim?", a: "Bakım paketinde güncellemeleri biz yaparız. Panel isteyen işletmeler için ayrıca kurulum yapılır." },
      { q: "Videoları nasıl yapıyorsunuz?", a: "Yapay zekâ ile üretilen kısa klipler kullanırız ve sitede yazar. Sağlıkta sahte hasta ya da sonuç görseli kullanmayız." },
      { q: "Telefonda hızlı açılır mı?", a: "Evet. Hedefimiz telefonda 2–3 saniye. Videolar telefon için ayrıca küçültülür." },
    ],
  },
  demo: {
    title: "Ücretsiz demo iste",
    lead: "İşletmenizi ve sektörünüzü yazın. Size özel bir demo hazırlayıp geri dönelim.",
    formTitle: "Demo isteği",
    submit: "Demo iste",
    business: "İşletme adı",
    sector: "Sektör",
    sectorOptions: ["Diş kliniği", "Saç ekimi", "Konut projesi", "Restoran / kafe", "Otel", "Beach club", "Düğün mekânı", "Diğer"],
    site: "Mevcut siteniz (varsa)",
    promise: "Form sonrası, 1–2 saat içinde kişiye özel demo hazırlanır.",
  },
  contact: { title: "Ücretsiz demo", lead: "İşletmenizi yazın, size özel demo hazırlayalım." },
  legal: {
    disclaimer: "Bu sitedeki demolar, gerçek işletmeleri temsil etmez.",
    concept: "Ajans Adı bir yer tutucudur. Ad ve alan adı belli olunca değiştirilecektir.",
  },
};

const en: Texts = {
  whatsappMessage: "Hello, I am writing from your website. I would like a free demo.",
  nav: {
    items: [
      { slug: "calismalar", label: "Work" },
      { slug: "paketler", label: "Packages" },
      { slug: "surec", label: "Process" },
      { slug: "iletisim", label: "Free demo" },
    ],
    cta: "Request a free demo",
    menu: "Menu",
  },
  hero: {
    eyebrow: "Websites built for your sector",
    title: "We build it for you first, then show you.",
    text: "Fast, compliant websites with a video opening for clinics, housing projects, restaurants, hotels, beach clubs and wedding venues. If you like it, we put it live.",
    cta: "Request a free demo",
    secondary: "See our work",
  },
  marquee: ["Dental clinic", "Hair transplant", "Housing project", "Restaurant", "Hotel", "Beach club", "Wedding venue"],
  sectorsSection: {
    title: "Made for your sector",
    lead: "Every sector has different needs, rules and customer journeys. Our sites are built around them from the start.",
    open: "Go to the sector page",
  },
  sectors: {
    dis: {
      title: "Dental clinic",
      headline: "A compliant dental clinic website that brings appointments.",
      pitch: "Treatment pages, doctor profiles, before and after, and an appointment form. The Turkish and foreign-language versions run separately under different rules.",
      standard: ["Treatment pages and doctor profiles", "Appointment form and WhatsApp", "Before/after slider", "Process and travel timeline (international patients)", "Management and lead tracking"],
      premium: ["Smile preview (AI-assisted)", "Multilingual build (including Arabic)", "Scroll animations"],
      legal: ["No prices, campaigns or patient reviews in the Turkish version", "Treatment and photo dates required on before/after", "\"Results vary from person to person\" notice", "An authorisation certificate area in foreign languages"],
    },
    sac: {
      title: "Hair transplant",
      headline: "A photo-first hair transplant website that builds trust.",
      pitch: "Patients send photos of their hair and the clinic prepares a written first assessment. The site makes that flow easy.",
      standard: ["Technique pages (FUE, DHI)", "Photo guide and WhatsApp hand-off", "Before/after slider", "Package cards (foreign languages)", "Process and travel"],
      premium: ["Graft calculator", "Multilingual build", "Scroll animations"],
      legal: ["No prices or campaigns in the Turkish version", "No AI-generated fake patient images", "Dates required on before/after", "Authorisation certificate and last-updated date"],
    },
    konut: {
      title: "Housing project",
      headline: "A housing site that lets buyers pick a home and book a visit.",
      pitch: "Floor plans, an apartment selector and a payment plan mean buyers know what to look for from the first visit.",
      standard: ["Floor plan cards and PDF download", "Location and surroundings", "Appointment form and WhatsApp", "Site progress journal"],
      premium: ["Click the building to pick an apartment", "Payment plan calculator", "360° tour and 3D building (extra cost)"],
      legal: ["Prices in Turkish lira", "Gross and net m² shown together", "\"Representative\" note on renders"],
    },
    restoran: {
      title: "Restaurant",
      headline: "Restaurant and café sites that fill tables.",
      pitch: "A priced menu, a QR menu and table requests in one place. The video opening sets the mood in the first second.",
      standard: ["A priced menu and QR menu", "Table requests (WhatsApp or email)", "Private event / group form", "Booking rules"],
      premium: ["Instant booking with time slots", "Gift cards (online payment)", "Online ordering"],
      legal: ["No service, cover or table charge wording on the menu", "Prices on the site match the venue"],
    },
    otel: {
      title: "Hotel",
      headline: "A boutique hotel site that brings direct bookings.",
      pitch: "Rooms, an area guide and a link embedded into the hotel's own booking engine. It grows the bookings that skip commission.",
      standard: ["Room pages", "Embed the hotel's booking engine", "A direct-booking benefits band", "Area guide, restaurant and spa"],
      premium: ["Gift vouchers (online payment)", "Four or more languages"],
      legal: ["The tourism licence number is shown on the site"],
    },
    beach: {
      title: "Beach club",
      headline: "A beach club site that fills sunbeds and cabanas.",
      pitch: "Spot requests, minimum spend, an events calendar and a menu. It loads quickly on a phone and is confirmed on WhatsApp.",
      standard: ["Sunbed, cabana and table requests", "Price or minimum spend", "Events and DJ calendar", "Menu, rules and cancellation terms"],
      premium: ["Choose a spot on a plan", "A deposit as pre-payment"],
      legal: ["No service, cover or table charge wording on the menu", "Prices on the site match the venue"],
    },
    dugun: {
      title: "Wedding venue",
      headline: "A wedding venue site that gets tours booked.",
      pitch: "Halls, packages and a price guide are plain to see. Couples come for a tour instead of hunting for a price.",
      standard: ["Halls and capacities", "Packages and starting price per guest", "Tour booking", "A downloadable price guide"],
      premium: ["An \"Is my date free?\" availability calendar", "360° tour"],
      legal: ["An ETBİS registration if there is online payment"],
    },
  },
  sectorPage: {
    standard: "In the Standard package",
    premium: "In the Premium package",
    legal: "Compliance built in",
    demos: "Demos ready in this sector",
    cta: "Request a free demo for this sector",
    legalNote: "This list is not legal advice. A lawyer reviews it before the first real client.",
  },
  works: {
    title: "Work",
    lead: "17 designs. Filter by sector and style. All of them are concept works.",
    all: "All",
    sector: "Sector",
    style: "Style",
    main: "Main demo",
    variation: "Variation",
    concept: "Concept work",
    live: "Open the live demo",
    soon: "When it goes live",
    pages: "pages",
    styles: { dark: "Dark and luxurious", light: "Light and modern", warm: "Warm and natural" },
    count: "designs",
    featured: "Featured demos",
  },
  packages: {
    title: "Packages",
    lead: "Two packages and monthly care. We set the price together in a call, based on your business.",
    note: "Heavy animation, 3D and AI tools are offered at an extra cost.",
    items: [
      {
        name: "Standard",
        text: "A fast site that covers all the core needs of your sector.",
        includes: ["All the Standard features of your sector", "A video opening (in two ratios)", "Turkish and English", "A compliant template", "WhatsApp, forms and lead tracking"],
      },
      {
        name: "Premium",
        text: "The Standard package, plus showcase features for your sector.",
        includes: ["Everything in Standard", "The premium tools of your sector", "Scroll animations, one showcase scene", "Four to six videos", "Four or more languages"],
        highlight: true,
      },
      {
        name: "Care (monthly)",
        text: "Your site is safe with us, and a little better each month.",
        includes: ["Hosting and updates", "Small changes", "New video", "A monthly \"leads from the site\" report"],
      },
    ],
  },
  process: {
    title: "Process",
    lead: "Four steps. All you say is \"yes\" or \"let us change this\".",
    steps: [
      { title: "A conversation", text: "We listen to your business, write down what you want and promise you a demo of your own.", day: "Day 1" },
      { title: "The demo", text: "We prepare a demo from your sector's template, adapted to your brand. You review it.", day: "Days 1–2" },
      { title: "Content", text: "Once you approve, text, photos and video go in. The legal areas are filled.", day: "Days 3–5" },
      { title: "Launch", text: "We put it live on your own domain, test the forms and switch on tracking.", day: "Days 6–7" },
    ],
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      { q: "Is the demo really free?", a: "Yes. Fill in the form and we prepare a demo for your business. If you like it, we talk packages." },
      { q: "How fast do you deliver?", a: "Because our template is ready, we can go live within a week once the content is complete." },
      { q: "Can I update the site myself?", a: "On the care plan we make the updates. A panel can be set up separately for businesses that want one." },
      { q: "How do you make the videos?", a: "We use short AI-generated clips and say so on the site. In healthcare we never use fake patient or result images." },
      { q: "Does it load fast on a phone?", a: "Yes. We aim for 2–3 seconds on a phone. Videos are compressed separately for phones." },
    ],
  },
  demo: {
    title: "Request a free demo",
    lead: "Tell us your business and sector. We will prepare a demo of your own and get back to you.",
    formTitle: "Demo request",
    submit: "Request a demo",
    business: "Business name",
    sector: "Sector",
    sectorOptions: ["Dental clinic", "Hair transplant", "Housing project", "Restaurant / café", "Hotel", "Beach club", "Wedding venue", "Other"],
    site: "Your current website (if any)",
    promise: "After you submit the form, a demo of your own is prepared within 1–2 hours.",
  },
  contact: { title: "Free demo", lead: "Tell us about your business and we will prepare a demo of your own." },
  legal: {
    disclaimer: "The demos on this site do not represent real businesses.",
    concept: "Ajans Adı is a placeholder. The name and domain will be changed once decided.",
  },
};

export const content: Record<Locale, Texts> = { tr, en };
