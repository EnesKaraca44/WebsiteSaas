// KaracaCode ajans sitesi: tüm metinler (TR + EN).
// Hedef kitle: teknolojiden anlamayan işletme sahipleri. Kural: sade dil, teknik terim yok,
// her sayfada "ne yapıyorsunuz, ne kadar sürer, nasıl başlarım" sorusunun cevabı görünür.
// Görsel dil şablon2'den (koyu tema); şablondaki teknik etiketler bilerek kaldırıldı.
// Not: Sahte müşteri yorumları, sertifikalar ve ofisler bilerek konmadı. Fiyat yazılmaz.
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
  kres: "kres-anaokulu",
  surucu: "surucu-kursu",
};

// Rezervasyon komisyonu hesaplayıcısı yalnızca bu sektörlerin sayfasında görünür.
export const calcSectors: SectorKey[] = ["restoran", "otel", "beach"];

type TitleText = { title: string; text: string };

export type SectorText = {
  title: string; // menü ve sayfa adı
  short: string; // kartlarda ve formda tek satırlık açıklama
  headline: string;
  pitch: string;
  standard: string[];
  premium: string[];
  legal: string[];
};

export type CaseText = {
  slug: string; // works.ts içindeki örnek site
  title: string;
  text: string;
  problem: string;
  solution: string;
};

export type CorpText = {
  hero: { badge: string; titleA: string; titleAccent: string; titleB: string; text: string; cta: string; secondary: string; points: string[] };
  stats: string[]; // sırayla: hizmet alanı, sektör, proje, özel kod
  stackTag: string;
  services: { tag: string; title: string; lead: string; items: { title: string; text: string; bullets: string[]; link?: string }[] };
  web: { tag: string; title: string; lead: string; points: string[]; cta: string; secondary: string };
  works: { tag: string; title: string; lead: string };
  why: { tag: string; title: string; lead: string; items: TitleText[] };
  process: { tag: string; title: string; lead: string; steps: TitleText[] };
  faq: { tag: string; title: string; lead: string; items: { q: string; a: string }[] };
  contact: { tag: string; title: string; lead: string; formTitle: string; submit: string };
};

// Google'da görünen sayfa başlığı ve açıklaması. Başlıklara " | KaracaCode" otomatik eklenir,
// o yüzden ~50 karakteri geçmesin; açıklamalar ~155 karakteri geçmesin (Google gerisini keser).
type SeoText = { title: string; description: string };

export type Texts = {
  seo: { home: SeoText; pages: Record<string, SeoText> };
  corp: CorpText;
  whatsappMessage: string;
  common: { home: string; orWhatsapp: string; examples: string; pages: string; newTab: string };
  nav: { theme: string; home: string; why: string; works: string; company: string; companySubs: [string, string, string]; services: string; sectors: string; items: { slug: string; label: string }[]; cta: string; menu: string };
  hero: {
    badge: string;
    titleA: string;
    titleAccent: string;
    titleB: string;
    text: string;
    cta: string;
    secondary: string;
    points: string[];
    showcaseLabel: string;
    browse: string;
  };
  sectorsSection: { tag: string; title: string; lead: string };
  steps: { tag: string; title: string; lead: string; cta: string };
  showcase: { tag: string; title: string; lead: string; button: string };
  benefits: { tag: string; title: string; lead: string; items: TitleText[] };
  promises: { tag: string; title: string; items: TitleText[] };
  faq: { tag: string; title: string; lead: string; items: { q: string; a: string }[] };
  contactBlock: { tag: string; title: string; lead: string };
  intake: {
    title: string;
    hint: string;
    s1: string;
    other: { title: string; short: string };
    s2: string;
    name: string;
    business: string;
    phone: string;
    email: string;
    site: string;
    note: string;
    notePlaceholder: string;
    optional: string;
    consent: string;
    submit: string;
    sending: string;
    success: string;
    error: string;
    invalid: string;
    pickSector: string;
    privacy: string;
    chosenDesign: string;
  };
  sectors: Record<SectorKey, SectorText>;
  sectorPage: {
    crumb: string;
    demoCta: string;
    examplesCta: string;
    standard: string;
    premium: string;
    legal: string;
    demos: string;
    formTitle: string;
    formLead: string;
    legalNote: string;
  };
  works: {
    title: string;
    lead: string;
    note: string;
    sector: string;
    style: string;
    all: string;
    styles: Record<StyleKey, string>;
    count: string;
    onePage: string;
    live: string;
    appLive: string;
    appDemo: string;
    familyAppDemo: string;
    want: string;
    phone: string;
    desktop: string;
    main: string;
    storiesTag: string;
    storiesTitle: string;
    storiesLead: string;
    problem: string;
    solution: string;
    standardTag: string;
    standardTitle: string;
    standardItems: TitleText[];
    ctaTitle: string;
    ctaText: string;
    ctaButton: string;
    ctaSecondary: string;
  };
  cases: CaseText[];
  how: {
    title: string;
    lead: string;
    stepsTag: string;
    stepsTitle: string;
    deliverables: string;
    needsTag: string;
    needsTitle: string;
    needsLead: string;
    needs: string[];
    compareTag: string;
    compareTitle: string;
    compareCols: [string, string, string];
    compareRows: [string, string, string][];
    techTitle: string;
    techText: string;
    ctaTitle: string;
    ctaText: string;
  };
  process: { steps: { title: string; text: string; day: string; outputs: string[] }[] };
  calc: {
    tag: string;
    title: string;
    lead: string;
    bookings: string;
    avg: string;
    commission: string;
    shift: string;
    resultTag: string;
    resultSub: string;
    monthly: string;
    yearlyBookings: string;
    unit: string;
    note: string;
    cta: string;
  };
  packages: {
    title: string;
    lead: string;
    note: string;
    scope: string;
    recommended: string;
    forWho: string;
    items: { name: string; text: string; who: string; includes: string[]; highlight?: boolean }[];
  };
  contact: {
    title: string;
    lead: string;
    points: string[];
    wa: { title: string; text: string; button: string };
    info: { title: string; phone: string; email: string; address: string; hours: string; hoursValue: string };
  };
  footer: { tagline: string; contactTag: string; pagesTag: string; sectorsTag: string; legalTag: string; rights: string };
  legal: { disclaimer: string };
};

const tr: Texts = {
  seo: {
    home: {
      title: "KaracaCode | Yazılım ve Web Tasarım Şirketi",
      description: "Türkiye genelinde kurumsal web sitesi, web ve mobil uygulama, yönetim paneli ve özel yazılım geliştiren yazılım şirketi. Ücretsiz demo ile başlayın.",
    },
    pages: {
      "dis-klinigi": {
        title: "Diş Kliniği Web Sitesi ve Online Randevu",
        description: "Randevu formu, tedavi ve doktor sayfalarıyla diş kliniklerine özel, kurallara uygun web sitesi. İşletmenize özel ücretsiz demo hazırlıyoruz.",
      },
      "sac-ekimi": {
        title: "Saç Ekimi Kliniği Web Sitesi",
        description: "Fotoğrafla ön değerlendirme formuyla hasta getiren, güven veren saç ekimi kliniği web sitesi. Kliniğinize özel ücretsiz demo hazırlıyoruz.",
      },
      "konut-projesi": {
        title: "Konut Projesi Web Sitesi ve Daire Planları",
        description: "Daire planları ve satış ofisi randevu formuyla konut projelerine özel tanıtım sitesi. Projenize özel ücretsiz demo hazırlıyoruz.",
      },
      restoran: {
        title: "Restoran ve Kafe Web Sitesi, QR Menü",
        description: "Menü, QR menü ve rezervasyon özellikli restoran ve kafe web sitesi. İşletmenize özel ücretsiz demo hazırlıyoruz.",
      },
      otel: {
        title: "Otel Web Sitesi ve Komisyonsuz Rezervasyon",
        description: "Oda sayfaları ve doğrudan rezervasyonla komisyonsuz satış getiren otel web sitesi. Otelinize özel ücretsiz demo hazırlıyoruz.",
      },
      "beach-club": {
        title: "Beach Club Web Sitesi ve Şezlong Rezervasyonu",
        description: "Şezlong, cabana ve etkinlik rezervasyonu alan beach club web sitesi. İşletmenize özel ücretsiz demo hazırlıyoruz.",
      },
      "dugun-mekani": {
        title: "Düğün Mekânı Web Sitesi",
        description: "Salonlar, paketler ve gezi randevusu formuyla çiftleri mekânınıza getiren düğün salonu web sitesi. Ücretsiz demo hazırlıyoruz.",
      },
      "kres-anaokulu": {
        title: "Kreş ve Anaokulu Web Sitesi",
        description: "Sınıflar, günlük program ve okul gezisi randevusuyla velilere güven veren kreş ve anaokulu web sitesi. Okulunuza özel ücretsiz demo hazırlıyoruz.",
      },
      "surucu-kursu": {
        title: "Sürücü Kursu Web Sitesi ve Online Ön Kayıt",
        description: "Ehliyet sınıfları, dönemler ve online ön kayıt formuyla her dönemi dolduran sürücü kursu web sitesi. Kursunuza özel ücretsiz demo hazırlıyoruz.",
      },
      "ornek-siteler": {
        title: "Örnek Web Siteleri ve Tasarımlarımız",
        description: "Diş kliniği, otel, restoran, konut projesi ve daha fazlası için hazırladığımız örnek web sitelerini canlı olarak gezin.",
      },
      "nasil-calisiyoruz": {
        title: "Web Sitesi Nasıl Yaptırılır? Çalışma Sürecimiz",
        description: "Ücretsiz demodan yayına kadar web sitenizi adım adım nasıl hazırladığımızı ve sizden neye ihtiyacımız olduğunu öğrenin.",
      },
      paketler: {
        title: "Web Sitesi Paketleri ve Bakım Hizmeti",
        description: "Web sitesi paketlerimizi ve aylık bakım hizmetimizi karşılaştırın, işletmenize en uygun olanı seçin.",
      },
      iletisim: {
        title: "İletişim ve Teklif Al",
        description: "Projenizi telefon, WhatsApp veya form üzerinden anlatın, size dönüş yapalım. KaracaCode, Yeşilyurt / Malatya.",
      },
    },
  },
  corp: {
    hero: {
      badge: "Yazılım geliştirme & dijital dönüşüm",
      titleA: "İşinizi büyüten",
      titleAccent: "yazılım sistemleri",
      titleB: "geliştiriyoruz.",
      text: "KaracaCode; kurumsal web siteleri, web uygulamaları, mobil uygulamalar, yönetim panelleri ve iş süreçlerinizi otomatikleştiren özel yazılımlar geliştiren bir yazılım şirketidir. Fikrinizi analiz eder, tasarlar, kodlar ve yayına aldıktan sonra da yanınızda kalırız.",
      cta: "Projenizi Konuşalım",
      secondary: "Çalışmalarımızı İnceleyin",
      points: ["Hazır tema yok, özel kod", "Web, mobil ve panel tek ekipten", "Yayın sonrası teknik destek"],
    },
    stats: [
      "Uzmanlık alanı",
      "Sektöre özel altyapı",
      "Geliştirilen proje",
      "Özel yazılım",
    ],
    stackTag: "Kullandığımız teknolojiler",
    services: {
      tag: "Hizmetlerimiz",
      title: "Uçtan uca yazılım çözümleri",
      lead: "Tek bir web sitesinden şirketinizin tüm iş akışını yöneten sistemlere kadar; ihtiyacınızı analiz edip doğru teknolojiyle geliştiriyoruz.",
      items: [
        { title: "Kurumsal web siteleri", text: "Markanızı doğru anlatan, hızlı açılan ve müşteri talebi getiren web siteleri.", bullets: ["Sektörünüze özel tasarım", "Türkçe, İngilizce ve diğer diller", "Google uyumlu altyapı (SEO)"], link: "web" },
        { title: "Web uygulamaları & SaaS", text: "Tarayıcıdan çalışan, ölçeklenebilir iş uygulamaları ve abonelikli yazılım ürünleri.", bullets: ["Üyelik, rol ve yetki yönetimi", "Ödeme ve abonelik altyapısı", "Ölçeklenebilir bulut mimarisi"] },
        { title: "Mobil uygulamalar", text: "iOS ve Android için müşterilerinizin ve ekibinizin her gün kullanacağı uygulamalar.", bullets: ["iOS ve Android tek kod tabanı", "Bildirimler ve çevrimdışı kullanım", "App Store ve Google Play yayını"], link: "apps" },
        { title: "Yönetim paneli & dashboard", text: "Siparişleri, randevuları, stokları ve raporları tek ekrandan yönettiğiniz paneller.", bullets: ["Gerçek zamanlı göstergeler", "Kullanıcıya özel yetkiler", "Excel ve PDF raporlama"] },
        { title: "Otomasyon & entegrasyon", text: "Elle yapılan tekrarlı işleri yazılıma devredin; sistemleriniz birbiriyle konuşsun.", bullets: ["WhatsApp, e-posta ve SMS bildirimleri", "Muhasebe, ödeme ve CRM entegrasyonu", "Zamanlanmış görevler ve API'ler"] },
        { title: "Yapay zekâ çözümleri", text: "İşletmenizin verisiyle çalışan, zaman kazandıran yapay zekâ araçları.", bullets: ["Müşteri destek asistanı", "Belge ve form okuma", "Akıllı arama ve öneri sistemleri"] },
      ],
    },
    web: {
      tag: "Sektörel web çözümleri",
      title: "Sektörünüze hazır web siteleri, önce ücretsiz demo",
      lead: "Dokuz sektör için geliştirdiğimiz hazır altyapılarla işletmenize özel siteyi hızla hazırlıyoruz. Önce size özel örneği ücretsiz gösteriyoruz; beğenirseniz yayına alıyoruz.",
      points: ["1–2 günde size özel demo", "Yaklaşık bir haftada yayında", "Sektör kurallarına uygun içerik"],
      cta: "Ücretsiz Demo İste",
      secondary: "Tüm Örnek Siteler",
    },
    works: {
      tag: "Çalışmalarımız",
      title: "Web ve mobil projelerimizden örnekler",
      lead: "Gezebileceğiniz web siteleri ve deneyebileceğiniz mobil uygulama demoları. Hepsi sıfırdan, özel kodla geliştirildi.",
    },
    why: {
      tag: "Neden KaracaCode?",
      title: "Mühendislik odaklı, şeffaf ve uzun soluklu",
      lead: "Yazılımı bir kere teslim edip bırakmıyoruz; işinizle birlikte büyüyen sistemler kuruyoruz.",
      items: [
        { title: "Özel kod, hazır tema yok", text: "Next.js, React ve TypeScript ile sıfırdan kodlarız. Hızlı, güvenli ve büyütmesi kolay bir altyapı olur." },
        { title: "Önce çalışan prototip", text: "Uzun dokümanlar yerine erken aşamada tıklanabilir bir prototip görürsünüz; kararlarınızı onunla verirsiniz." },
        { title: "Güvenlik ve KVKK", text: "Veri güvenliği, yetkilendirme ve KVKK uyumu projenin başından itibaren tasarıma dahildir." },
        { title: "Yayından sonra da yanınızda", text: "Bakım, güncelleme ve yeni özellikler için doğrudan geliştirici ekibe ulaşırsınız." },
      ],
    },
    process: {
      tag: "Çalışma sürecimiz",
      title: "Fikirden yayına sistematik yaklaşım",
      lead: "Her proje aynı net adımlardan geçer; hangi aşamada olduğunuzu her zaman bilirsiniz.",
      steps: [
        { title: "Analiz & planlama", text: "İhtiyaçlarınızı dinler, kapsamı, süreyi ve teknolojiyi birlikte netleştiririz." },
        { title: "UI/UX tasarım", text: "Ekranları ve kullanıcı akışlarını tasarlar, tıklanabilir prototiple onayınıza sunarız." },
        { title: "Geliştirme", text: "Kısa sprintlerle kodlar, düzenli aralıklarla çalışan sürümü size gösteririz." },
        { title: "Test & kalite", text: "Farklı cihazlarda, tarayıcılarda ve senaryolarda test ederek hataları ayıklarız." },
        { title: "Yayın & destek", text: "Sistemi yayına alır, izler ve bakım, güncelleme ile geliştirmeye devam ederiz." },
      ],
    },
    faq: {
      tag: "Sık sorulanlar",
      title: "Merak edilenler",
      lead: "Cevabını bulamadığınız bir soru varsa bize yazın.",
      items: [
        { q: "Proje maliyeti nasıl belirleniyor?", a: "Kapsam, ekran sayısı, entegrasyonlar ve süreye göre belirlenir. İlk görüşmeden sonra kalem kalem açıklanmış bir teklif hazırlarız." },
        { q: "Bir proje ne kadar sürer?", a: "Sektörel web siteleri yaklaşık bir haftada yayına çıkar. Web uygulaması, panel ve mobil uygulama projeleri kapsamına göre birkaç hafta ile birkaç ay arasında sürer." },
        { q: "Kaynak kod ve veriler kime ait?", a: "Size. Proje teslim edildiğinde alan adı, veriler ve kaynak kod üzerindeki haklar sözleşmede açıkça yazılır." },
        { q: "Yayından sonra destek veriyor musunuz?", a: "Evet. Bakım paketleriyle sunucu takibi, güncellemeler, küçük değişiklikler ve yeni özellik geliştirme hizmeti sunuyoruz." },
        { q: "Ödemeler nasıl yapılıyor?", a: "Genellikle başlangıç, ara teslim ve yayın aşamalarına bölünmüş ödeme planıyla çalışırız; plan projeye göre birlikte belirlenir." },
        { q: "Sadece web sitesi de yaptırabilir miyim?", a: "Elbette. Dokuz sektör için hazır web altyapılarımız var; işletmenize özel demoyu ücretsiz hazırlayıp gösteriyoruz." },
      ],
    },
    contact: {
      tag: "İletişim",
      title: "Projenizi konuşalım",
      lead: "Web sitesi, mobil uygulama, panel ya da özel bir yazılım fikriniz mi var? Formu doldurun ya da WhatsApp'tan yazın; 1 iş günü içinde size dönüş yapalım.",
      formTitle: "Proje talep formu",
      submit: "Gönder",
    },
  },
  whatsappMessage: "Merhaba, KaracaCode sitesinden yazıyorum. Bir proje hakkında görüşmek istiyorum.",
  common: { home: "Ana sayfa", orWhatsapp: "ya da WhatsApp'tan yazın", examples: "örnek site", pages: "sayfa", newTab: "yeni sekmede açılır" },
  nav: {
    theme: "Açık ve koyu tema arasında geçiş yap",
    home: "Ana Sayfa",
    why: "Neden KaracaCode?",
    works: "Çalışmalarımız",
    company: "Kurumsal",
    companySubs: ["Yaklaşımımız ve farkımız", "Projeleri adım adım nasıl yürütüyoruz", "Web sitesi paketleri ve bakım"],
    services: "Hizmetler",
    sectors: "Sektörler",
    items: [
      { slug: "ornek-siteler", label: "Örnek Siteler" },
      { slug: "nasil-calisiyoruz", label: "Nasıl Çalışıyoruz?" },
      { slug: "paketler", label: "Paketler" },
      { slug: "iletisim", label: "İletişim" },
    ],
    cta: "Teklif Al",
    menu: "Menü",
  },
  hero: {
    badge: "İşletmenize özel web siteleri",
    titleA: "İşletmenizin web sitesini önce",
    titleAccent: "ücretsiz",
    titleB: "hazırlıyoruz.",
    text: "Diş kliniği, restoran, otel, konut projesi, beach club, düğün mekânı, kreş, anaokulu ve sürücü kursları için hazır tasarımlarımız var. İşletmenize özel bir örnek site (demo) hazırlayıp gösteriyoruz. Beğenirseniz yayına alıyoruz; beğenmezseniz hiçbir ücret ödemiyorsunuz.",
    cta: "Ücretsiz Demo İste",
    secondary: "Örnek Siteleri Gör",
    points: ["Ücret yok, taahhüt yok", "1–2 günde size özel örnek", "Telefonda hızlı açılır"],
    showcaseLabel: "Örnek",
    browse: "Bu siteyi gez",
  },
  sectorsSection: {
    tag: "Sektörler",
    title: "İşletmeniz hangi sektörde?",
    lead: "Sektörünüzü seçin; sitenizde neler olacağını ve hazır örnekleri görün.",
  },
  steps: {
    tag: "Nasıl çalışıyoruz?",
    title: "Dört adımda, yaklaşık bir haftada yayında",
    lead: "Teknik hiçbir şeyle uğraşmazsınız. Siz yalnızca \"evet\" ya da \"şunu değiştirelim\" dersiniz.",
    cta: "Ayrıntılı bilgi",
  },
  showcase: {
    tag: "Örnek siteler",
    title: "Hazırladığımız örneklerden bazıları",
    lead: "Her biri bir sektör için tasarlandı. Beğendiğiniz tasarımı işletmenize göre uyarlıyoruz.",
    button: "Tüm örnek siteleri gör",
  },
  benefits: {
    tag: "Sitenizde neler olacak?",
    title: "Müşteri getiren bir sitede olması gerekenler",
    lead: "Her sitemizde standart olarak gelir; ayrıca ödeme yapmazsınız.",
    items: [
      { title: "Telefonda kusursuz", text: "Müşterilerinizin çoğu sitenize telefondan girer. Siteniz telefonda hızlı açılır ve rahat okunur." },
      { title: "WhatsApp ve arama butonu", text: "Müşteri tek dokunuşla size yazar ya da sizi arar. Hiçbir talep kaybolmaz." },
      { title: "Randevu ve rezervasyon formu", text: "Gelen her talep anında e-postanıza düşer; kim, ne zaman, ne istiyor görürsünüz." },
      { title: "Google'da bulunur", text: "Siteniz Google'ın sevdiği şekilde hazırlanır; işletme bilgileriniz doğru görünür." },
      { title: "Türkçe ve İngilizce", text: "Yabancı müşterileriniz için İngilizce sürüm hazırdır; istenirse başka diller eklenir." },
      { title: "Yasalara uygun", text: "Sektörünüzün reklam kuralları ve KVKK çerez izni baştan düşünülür." },
    ],
  },
  promises: {
    tag: "Sözümüz",
    title: "Çalışma şeklimiz",
    items: [
      { title: "Önce demo, sonra karar", text: "İşletmenize özel örneği ücretsiz hazırlarız. Beğenmezseniz hiçbir yükümlülüğünüz olmaz." },
      { title: "Dürüst içerik", text: "Sahte yorum, sahte fotoğraf ya da gerçek dışı vaat kullanmayız. Yapay zekâ ile üretilen videolar sitede belirtilir." },
      { title: "Sizi teknik işlerle yormayız", text: "Alan adı, kurulum, güncelleme gibi işleri biz hallederiz. Sorunuz olduğunda doğrudan bize ulaşırsınız." },
    ],
  },
  faq: {
    tag: "Sık sorulanlar",
    title: "Aklınıza takılanlar",
    lead: "Cevabını bulamadığınız bir soru varsa WhatsApp'tan yazın.",
    items: [
      { q: "Demo gerçekten ücretsiz mi?", a: "Evet. Formu doldurursanız işletmenize özel bir örnek site hazırlarız. Beğenirseniz paketleri konuşuruz, beğenmezseniz hiçbir ücret ödemezsiniz." },
      { q: "Ne kadar sürede yayına alırsınız?", a: "Tasarımlarımız hazır olduğu için, gerekli bilgi ve fotoğraflar geldikten sonra yaklaşık bir hafta içinde siteniz yayında olur." },
      { q: "Teknik bilgim yok, sorun olur mu?", a: "Hayır. Alan adı, kurulum ve yayına alma gibi tüm teknik işleri biz yaparız. Sizden yalnızca işletmenizin bilgilerini isteriz." },
      { q: "Siteyi sonradan değiştirebilir miyim?", a: "Aylık bakım paketinde değişiklikleri biz yaparız; bize yazmanız yeterli. Kendisi düzenlemek isteyen işletmeler için ayrıca yönetim paneli kurulabilir." },
      { q: "Fiyatlar ne kadar?", a: "Fiyat; sektörünüze, seçtiğiniz pakete ve istediğiniz ek özelliklere göre değişir. Demoyu gördükten sonra görüşmede birlikte netleştiririz." },
      { q: "Hangi sektörlerle çalışıyorsunuz?", a: "Diş kliniği, saç ekimi, konut projesi, restoran ve kafe, otel, beach club, düğün mekânı, kreş ve anaokulu, sürücü kursu. Başka bir sektördeyseniz formda \"Diğer\"i seçin, konuşalım." },
    ],
  },
  contactBlock: {
    tag: "Ücretsiz demo",
    title: "İşletmenize özel örneği hemen isteyin",
    lead: "Formu doldurmak 1 dakika sürer. 1–2 gün içinde örnek sitenizi hazırlayıp size gönderiyoruz.",
  },
  intake: {
    title: "Ücretsiz demo formu",
    hint: "Yaklaşık 1 dakika sürer.",
    s1: "İşletmeniz hangi sektörde?",
    other: { title: "Diğer", short: "Başka bir sektör" },
    s2: "Size nasıl ulaşalım?",
    name: "Adınız soyadınız",
    business: "İşletmenizin adı",
    phone: "Telefon (WhatsApp)",
    email: "E-posta",
    site: "Şu anki web siteniz",
    note: "Eklemek istedikleriniz",
    notePlaceholder: "Örneğin: beğendiğiniz bir site, olmasını istediğiniz bir özellik…",
    optional: "isteğe bağlı",
    consent: "Bilgilerimin bana ulaşmak ve demo hazırlamak için kullanılmasını kabul ediyorum (KVKK).",
    submit: "Ücretsiz Demo İste",
    sending: "Gönderiliyor…",
    success: "Teşekkürler! Talebiniz bize ulaştı. En kısa sürede sizinle iletişime geçeceğiz.",
    error: "Gönderilemedi. Lütfen tekrar deneyin ya da WhatsApp'tan yazın.",
    invalid: "Lütfen yıldızlı (*) alanları kontrol edin.",
    pickSector: "Lütfen sektörünüzü seçin.",
    privacy: "Bilgileriniz yalnızca size dönüş yapmak için kullanılır, kimseyle paylaşılmaz.",
    chosenDesign: "Beğendiğiniz tasarım",
  },
  sectors: {
    dis: {
      title: "Diş kliniği",
      short: "Tedaviler, doktorlar, randevu",
      headline: "Randevu getiren, kurallara uygun diş kliniği sitesi.",
      pitch: "Tedavileriniz, doktorlarınız ve randevu formu tek yerde. Türkçe ve yabancı hastalara yönelik sürümler, farklı kurallara göre ayrı hazırlanır.",
      standard: ["Tedavi sayfaları ve doktor tanıtımları", "Randevu formu ve WhatsApp butonu", "Tarihli önce/sonra görselleri", "Yabancı hastalar için süreç ve seyahat bilgisi", "Gelen talepleri takip"],
      premium: ["Gülüş önizleme (yapay zekâ destekli)", "Arapça dahil başka diller", "Hareketli görsel geçişler"],
      legal: ["Türkçe sürümde fiyat, kampanya ve hasta yorumu yer almaz", "Önce/sonra görsellerinde tarih yazılır", "\"Sonuçlar kişiden kişiye değişir\" uyarısı bulunur", "Yabancı dil sürümünde yetki belgesi alanı vardır"],
    },
    sac: {
      title: "Saç ekimi",
      short: "Fotoğrafla ön değerlendirme",
      headline: "Fotoğrafla başlayan, güven veren saç ekimi sitesi.",
      pitch: "Hasta saç fotoğraflarını gönderir, klinik yazılı bir ön değerlendirme hazırlar. Siteniz bu süreci kolaylaştırır.",
      standard: ["FUE, DHI gibi teknik tanıtım sayfaları", "Fotoğraf çekme rehberi ve WhatsApp'a yönlendirme", "Tarihli önce/sonra görselleri", "Yabancı hastalar için paket kartları", "Süreç ve seyahat bilgisi"],
      premium: ["Greft hesaplayıcı", "Başka diller", "Hareketli görsel geçişler"],
      legal: ["Türkçe sürümde fiyat ve kampanya yer almaz", "Yapay zekâ ile üretilmiş sahte hasta görseli kullanılmaz", "Önce/sonra görsellerinde tarih yazılır", "Yetki belgesi ve son güncelleme tarihi görünür"],
    },
    konut: {
      title: "Konut projesi",
      short: "Daire planları, randevu",
      headline: "Daireyi seçtiren, satış ofisine randevu getiren site.",
      pitch: "Kat planları, daire seçimi ve ödeme planı sayesinde alıcı aradığını ilk ziyarette bulur; ilgilenenler randevu alır.",
      standard: ["Kat planı kartları ve indirilebilir PDF", "Konum ve çevre bilgisi", "Randevu formu ve WhatsApp butonu", "Şantiyeden güncel haberler"],
      premium: ["Binaya tıklayarak daire seçme", "Ödeme planı hesaplayıcı", "İnşaat firması kurumsal sitesi ve proje portföyü", "360° sanal tur ve 3D bina (ek ücretli)"],
      legal: ["Fiyatlar Türk lirası ile yazılır", "Brüt ve net metrekare birlikte gösterilir", "Görsellerde \"temsilidir\" notu bulunur"],
    },
    restoran: {
      title: "Restoran & kafe",
      short: "Menü, QR menü, rezervasyon",
      headline: "Masaları dolduran restoran ve kafe sitesi.",
      pitch: "Fiyatlı menü, masadaki QR menü ve rezervasyon talebi bir arada. Açılış videosu mekânınızın havasını ilk saniyede anlatır.",
      standard: ["Fiyatlı menü ve QR menü", "Rezervasyon talebi (WhatsApp veya e-posta)", "Özel davet ve grup formu", "Rezervasyon kuralları"],
      premium: ["Saat seçerek anında rezervasyon", "Hediye kartı (online ödeme)", "Online sipariş"],
      legal: ["Menüde servis, kuver veya masa ücreti ifadesi yer almaz", "Sitedeki fiyatlar işletmedekiyle aynıdır"],
    },
    otel: {
      title: "Otel",
      short: "Odalar, doğrudan rezervasyon",
      headline: "Komisyonsuz, doğrudan rezervasyon getiren otel sitesi.",
      pitch: "Odalarınız, çevre rehberi ve otelinizin kendi rezervasyon sistemi tek yerde. Misafir komisyonlu platformlara gitmeden yerini ayırtır.",
      standard: ["Oda sayfaları", "Otelinizin rezervasyon sistemini siteye ekleme", "\"Doğrudan rezervasyonun avantajları\" bölümü", "Çevre rehberi, restoran ve spa sayfaları"],
      premium: ["Hediye çeki (online ödeme)", "Dört ve daha fazla dil"],
      legal: ["Turizm belge numarası sitede görünür"],
    },
    beach: {
      title: "Beach club",
      short: "Şezlong, cabana, etkinlik",
      headline: "Şezlong ve cabanaları dolduran beach club sitesi.",
      pitch: "Yer talebi, minimum harcama, etkinlik takvimi ve menü. Telefonda hızlı açılır, talep WhatsApp'tan onaylanır.",
      standard: ["Şezlong, cabana ve masa talebi", "Fiyat veya minimum harcama bilgisi", "Etkinlik ve DJ takvimi", "Menü, kurallar ve iptal koşulları"],
      premium: ["Plan üzerinden yer seçme", "Kapora ile ön ödeme"],
      legal: ["Menüde servis, kuver veya masa ücreti ifadesi yer almaz", "Sitedeki fiyatlar işletmedekiyle aynıdır"],
    },
    dugun: {
      title: "Düğün mekânı",
      short: "Salonlar, paketler, gezi randevusu",
      headline: "Çiftleri gezi randevusuna getiren düğün mekânı sitesi.",
      pitch: "Salonlarınız, paketleriniz ve fiyat rehberiniz açıkça görünür. Çiftler fiyat sormak için aramak yerine mekânı gezmeye gelir.",
      standard: ["Salonlar ve kapasiteleri", "Paketler ve kişi başı başlangıç fiyatı", "Gezi randevusu formu", "İndirilebilir fiyat rehberi"],
      premium: ["\"Tarihim boş mu?\" doluluk takvimi", "360° sanal tur"],
      legal: ["Online ödeme alınıyorsa ETBİS kaydı yapılır"],
    },
    kres: {
      title: "Kreş & anaokulu",
      short: "Sınıflar, günlük program, okul gezisi",
      headline: "Velileri okul gezisine getiren kreş ve anaokulu sitesi.",
      pitch: "Sınıflarınız, günlük programınız ve yemek listeniz açıkça görünür. Veli, çocuğunun hangi sınıfa uygun olduğunu sitede görür ve okul gezisi için randevu ister.",
      standard: ["Yaşa göre sınıf sayfaları ve kontenjan durumu", "Günlük program ve haftalık yemek listesi", "Okul gezisi randevu formu ve WhatsApp butonu", "Kayıt adımları, gerekli belgeler ve sık sorulanlar"],
      premium: ["Doğum tarihine göre sınıf bulucu", "\"Şu an okulda\" canlı günlük akış", "Veli duyuruları ve etkinlik takvimi"],
      legal: ["Kurum izin bilgisi (MEB ya da Aile ve Sosyal Hizmetler Bakanlığı) sitede görünür", "Çocuk fotoğrafları yalnızca velinin yazılı izniyle kullanılır (KVKK)", "Formlarda çocuğa ait gereğinden fazla bilgi istenmez"],
    },
    surucu: {
      title: "Sürücü kursu",
      short: "Ehliyet sınıfları, dönemler, ön kayıt",
      headline: "Her dönemi dolduran sürücü kursu sitesi.",
      pitch: "Ehliyet sınıflarınız, dönem başlangıçlarınız ve kalan kontenjanınız açıkça görünür. Aday kendine uyan grubu seçer, ön kayıt formu o dönemle dolu açılır; deneme sınavıyla sitede vakit geçirir.",
      standard: ["Ehliyet sınıfı kartları (B, otomatik, A2, A1 …)", "Kayıt süreci, gerekli belgeler ve sık sorulanlar", "Ön kayıt formu ve WhatsApp butonu", "Tek sayfa ya da çok sayfalı tasarım"],
      premium: ["Canlı dönem panosu: kalan yer ve geri sayım", "Levha ve kural sorularıyla deneme sınavı", "Direksiyon dersi randevu takvimi"],
      legal: ["MEB kurum izin bilgisi ve kurum kodu sitede görünür", "\"Sınav garantisi\" gibi yanıltıcı vaatler yazılmaz", "Ön kayıt formunda T.C. kimlik numarası istenmez (KVKK)"],
    },
  },
  sectorPage: {
    crumb: "Sektörler",
    demoCta: "Bu sektör için ücretsiz demo iste",
    examplesCta: "Örnekleri gör",
    standard: "Sitenizde neler olacak?",
    premium: "İsterseniz ekleyebileceklerimiz",
    legal: "Yasal kurallara uyum",
    demos: "Bu sektördeki örnek sitelerimiz",
    formTitle: "Bu sektör için ücretsiz demo isteyin",
    formLead: "Sektörünüz formda seçili geldi. Bilgilerinizi bırakın; işletmenize özel örneği hazırlayıp size gönderelim.",
    legalNote: "Bu liste hukuki danışmanlık değildir; her proje yayından önce ayrıca kontrol edilir.",
  },
  works: {
    title: "Örnek Sitelerimiz",
    lead: "Sektörünüzü seçin, beğendiğiniz tasarımı bize söyleyin; işletmenize göre uyarlayalım.",
    note: "Bu siteler örnek çalışmadır, gerçek işletmelere ait değildir.",
    sector: "Sektör",
    style: "Görünüm",
    all: "Tümü",
    styles: { dark: "Koyu & şık", light: "Aydınlık & modern", warm: "Sıcak & doğal" },
    count: "örnek site gösteriliyor",
    onePage: "tek sayfa",
    live: "Siteyi gez",
    appLive: "Uygulamayı dene",
    appDemo: "Mobil uygulama · Dersler, sınavlar ve parkurlar",
    familyAppDemo: "Veli uygulaması · Günlük akış, duyurular ve takvim",
    want: "Bu tasarımı istiyorum",
    phone: "Telefonda gör",
    desktop: "Bilgisayarda gör",
    main: "Öne çıkan",
    storiesTag: "Ne işe yarıyor?",
    storiesTitle: "Bu siteler hangi sorunu çözüyor?",
    storiesLead: "Dört örnek üzerinden, işletmelerin sık yaşadığı sorunlar ve sitenin getirdiği çözüm.",
    problem: "Sorun",
    solution: "Çözümümüz",
    standardTag: "Her sitede",
    standardTitle: "Her sitemizde standart olanlar",
    standardItems: [
      { title: "Telefona uyumlu", text: "Telefonda, tablette ve bilgisayarda düzgün görünür." },
      { title: "Kişisel verilere saygılı", text: "Çerezler yalnızca ziyaretçi izin verirse çalışır (KVKK)." },
      { title: "Google'a uygun", text: "İşletme adınız, adresiniz ve çalışma saatleriniz Google'da doğru görünür." },
      { title: "Sektör kurallarına uygun", text: "Sağlık, turizm, gayrimenkul, yeme-içme ve eğitim kuralları yayından önce kontrol edilir." },
    ],
    ctaTitle: "Bir sonraki site sizinki olsun",
    ctaText: "Sektörünüzü ve işletmenizi yazın; size özel örneği ücretsiz hazırlayalım.",
    ctaButton: "Ücretsiz Demo İste",
    ctaSecondary: "WhatsApp'tan yazın",
  },
  cases: [
    {
      slug: "nara-residence",
      title: "Nara Residence — Konut projesi",
      text: "Satış ofisine randevu getirmek için hazırlanmış örnek konut sitesi.",
      problem: "Alıcılar kat planı, fiyat ve konum bilgisini dağınık dosya ve mesajlarla almaya çalışıyor; satış ekibi aynı soruları defalarca cevaplıyor.",
      solution: "Kat planları (indirilebilir PDF), güncel daire durumu ve ödeme planı tek yerde. Alıcı beğendiği daireyi seçip randevu istiyor; satış ekibi hangi daireyle ilgilendiğini aramadan önce biliyor.",
    },
    {
      slug: "ates-steakhouse",
      title: "Ateş Steakhouse — Restoran",
      text: "Közün sıcaklığını ilk ekranda hissettiren; menü, saat seçerek rezervasyon ve özel davetleri bir arada sunan örnek restoran sitesi.",
      problem: "Rezervasyonlar telefona ve sosyal medya mesajlarına dağılıyor; menü güncel değil, fiyatlar farklı yerlerde farklı görünüyor.",
      solution: "Menü ve QR menü tek yerden güncelleniyor. Misafir açılıştaki çubuktan tarih, saat ve kişi sayısını seçiyor; talep bu bilgilerle WhatsApp'a düşüyor.",
    },
    {
      slug: "kayra-butik-otel",
      title: "Kayra Butik Otel — Otel",
      text: "Misafiri komisyonlu platformlar yerine doğrudan otelden rezervasyona yönlendiren örnek site.",
      problem: "Rezervasyonların çoğu yüksek komisyonlu platformlardan geliyor; otelin sitesi misafire neden doğrudan rezervasyon yapması gerektiğini anlatmıyor.",
      solution: "Doğrudan rezervasyonun avantajları açıkça yazıyor; misafir platforma gitmeden otelin kendi sisteminden yerini ayırtıyor.",
    },
    {
      slug: "lumen-dental",
      title: "Lumen Dental — Diş kliniği",
      text: "Tedaviler, doktorlar ve randevu formuyla hazırlanmış örnek klinik sitesi.",
      problem: "Sağlık reklamı kuralları yüzünden sitede neyin yazılabileceği belirsiz; yabancı hastalar için ayrı bilgi gerekiyor.",
      solution: "Türkçe sürümde fiyat ve hasta yorumu yok, önce/sonra görsellerinde tarih var. Yabancı hastalar için süreç ve seyahat bilgisi ayrı sayfada.",
    },
  ],
  how: {
    title: "Nasıl Çalışıyoruz?",
    lead: "Dört adımda, yaklaşık bir haftada siteniz yayında. Teknik hiçbir işle uğraşmazsınız.",
    stepsTag: "Adım adım",
    stepsTitle: "Sitenizin hazırlanma süreci",
    deliverables: "Bu adımda size:",
    needsTag: "Hazırlık",
    needsTitle: "Sizden neler istiyoruz?",
    needsLead: "Hepsi hazır olmak zorunda değil; eksikleri birlikte tamamlarız.",
    needs: ["Logonuz (varsa)", "İşletmenizin fotoğrafları", "Adres, telefon ve çalışma saatleri", "Hizmet, menü ya da fiyat listeniz (sektörünüze göre)"],
    compareTag: "Fark",
    compareTitle: "Hazır site kuruculardan farkımız",
    compareCols: ["Konu", "KaracaCode ile", "Hazır site kurucularla"],
    compareRows: [
      ["Kurulum", "Biz kurarız, siz uğraşmazsınız", "Kendiniz uğraşırsınız"],
      ["Sektörünüze uygunluk", "Sektörünüz için hazırlanmış tasarım", "Herkes için aynı şablon"],
      ["Telefonda hız", "Hızlı açılması için özel hazırlanır", "Eklentilere göre yavaşlayabilir"],
      ["Yasal kurallar", "Baştan düşünülür ve kontrol edilir", "Sizin sorumluluğunuzda"],
      ["Değişiklik ve destek", "Bakım paketinde biz yaparız", "Kendiniz yaparsınız"],
    ],
    techTitle: "Merak edenler için: hangi teknolojiyi kullanıyoruz?",
    techText: "Sitelerimizi büyük şirketlerin de kullandığı Next.js ve React ile, hazır tema ve eklenti kullanmadan kodluyoruz. Siteler Vercel'in dünya çapındaki sunucularından yayınlanır; form talepleri e-postayla iletilir. Bu sayede siteler hızlı açılır ve güvenlik açığı riski azalır.",
    ctaTitle: "Başlamak için tek yapmanız gereken",
    ctaText: "Ücretsiz demo formunu doldurun ya da WhatsApp'tan yazın. Gerisini biz hallederiz.",
  },
  process: {
    steps: [
      { title: "Tanışma", text: "İşletmenizi dinler, nasıl bir site istediğinizi not alırız.", day: "1. gün", outputs: ["Size uygun tasarımı seçeriz", "Demo tarihini söyleriz"] },
      { title: "Ücretsiz demo", text: "Seçtiğimiz tasarımı işletmenize göre uyarlar, örnek sitenizi size göndeririz.", day: "1–2. gün", outputs: ["Size özel örnek site", "Telefondan açabileceğiniz bağlantı"] },
      { title: "İçerik", text: "Beğenirseniz fotoğraflarınızı ve bilgilerinizi yerleştiririz.", day: "3–5. gün", outputs: ["Metinler ve fotoğraflar", "Form ve WhatsApp testi"] },
      { title: "Yayın", text: "Siteniz kendi alan adınızla (örneğin isletmeniz.com) yayına girer.", day: "6–7. gün", outputs: ["Yayındaki siteniz", "Gelen talepleri takip"] },
    ],
  },
  calc: {
    tag: "Hesaplayın",
    title: "Komisyondan ne kadar tasarruf edebilirsiniz?",
    lead: "Rezervasyonlarınızın bir kısmı komisyonlu platformlar yerine kendi sitenizden gelirse yılda ne kadar tasarruf edersiniz? Kaydırarak hesaplayın.",
    bookings: "Platformlardan gelen aylık rezervasyon",
    avg: "Ortalama rezervasyon tutarı",
    commission: "Platformun aldığı komisyon",
    shift: "Kendi sitenize kayacak pay",
    resultTag: "Tahmini yıllık tasarruf",
    resultSub: "Yılda cebinizde kalacak komisyon",
    monthly: "Aylık tasarruf",
    yearlyBookings: "Yılda doğrudan gelen rezervasyon",
    unit: "adet",
    note: "Bu bir tahmindir. Gerçek sonuç işletmenize, sezona ve tanıtıma göre değişir.",
    cta: "Bunun için demo iste",
  },
  packages: {
    title: "Paketler",
    lead: "İki paket ve aylık bakım. Fiyatı demoyu gördükten sonra, ihtiyacınıza göre birlikte belirleriz.",
    note: "3D, ağır animasyon ve yapay zekâ araçları ek ücretlidir.",
    scope: "Neler dahil?",
    recommended: "Önerilen",
    forWho: "Kimler için?",
    items: [
      {
        name: "Standart",
        text: "Sektörünüzün tüm temel ihtiyaçlarını karşılayan, hızlı bir site.",
        who: "İlk kez site yaptıracak ya da eski sitesini yenileyecek işletmeler",
        includes: ["Sektörünüzün tüm temel özellikleri", "Açılışta video", "Türkçe ve İngilizce", "Yasal kurallara uygun içerik", "WhatsApp butonu, form ve talep takibi"],
      },
      {
        name: "Premium",
        text: "Standart paketin hepsi, artı sektörünüze özel gösterişli özellikler.",
        who: "Rakiplerinden belirgin şekilde ayrışmak isteyen işletmeler",
        includes: ["Standart paketteki her şey", "Sektörünüze özel ek araçlar", "Hareketli görsel geçişler", "Dört ila altı video", "Dört ve daha fazla dil"],
        highlight: true,
      },
      {
        name: "Aylık bakım",
        text: "Siteniz bizde güvende; her ay biraz daha iyi.",
        who: "Sitesiyle hiç uğraşmak istemeyen işletmeler",
        includes: ["Sitenin yayında kalması ve güncellemeler", "Küçük değişiklikler", "Yeni video", "Aylık \"siteden gelen müşteri\" raporu"],
      },
    ],
  },
  contact: {
    title: "Ücretsiz demo isteyin",
    lead: "Formu doldurun ya da WhatsApp'tan yazın. 1–2 gün içinde işletmenize özel örnek siteyi hazırlayıp size gönderelim.",
    points: ["Ücret yok, taahhüt yok", "1–2 günde size özel örnek", "Beğenmezseniz hiçbir şey ödemezsiniz"],
    wa: { title: "Form doldurmak istemiyor musunuz?", text: "WhatsApp'tan yazın, birkaç soruyla demonuzu birlikte başlatalım.", button: "WhatsApp'tan yaz" },
    info: { title: "İletişim bilgileri", phone: "Telefon", email: "E-posta", address: "Adres", hours: "Çalışma saatleri", hoursValue: "Pazartesi – Cuma, 09:30 – 18:30" },
  },
  footer: {
    tagline: "Kurumsal web siteleri, web ve mobil uygulamalar, yönetim panelleri ve özel yazılımlar geliştiren yazılım şirketi.",
    contactTag: "İletişim",
    pagesTag: "Sayfalar",
    sectorsTag: "Sektörler",
    legalTag: "Yasal",
    rights: "Tüm hakları saklıdır.",
  },
  legal: { disclaimer: "Bu sitedeki örnek siteler tanıtım amaçlıdır, gerçek işletmelere ait değildir." },
};

const en: Texts = {
  seo: {
    home: {
      title: "KaracaCode | Software & Web Development Company",
      description: "KaracaCode builds corporate websites, web and mobile apps, admin panels and custom software. Serving businesses across Türkiye. Start with a free demo.",
    },
    pages: {
      "dis-klinigi": {
        title: "Dental Clinic Website with Online Booking",
        description: "A compliant dental clinic website with treatment and doctor pages and an appointment form. We prepare a free demo for your clinic.",
      },
      "sac-ekimi": {
        title: "Hair Transplant Clinic Website",
        description: "A trustworthy hair transplant clinic website that starts with a photo-based pre-assessment form. We prepare a free demo for your clinic.",
      },
      "konut-projesi": {
        title: "Housing Project Website with Floor Plans",
        description: "A housing project website with floor plans and a sales office appointment form. We prepare a free demo for your project.",
      },
      restoran: {
        title: "Restaurant & Café Website with QR Menu",
        description: "A restaurant and café website with menu, QR menu and reservations. We prepare a free demo for your business.",
      },
      otel: {
        title: "Hotel Website with Commission-Free Booking",
        description: "A hotel website with room pages and direct, commission-free booking. We prepare a free demo for your hotel.",
      },
      "beach-club": {
        title: "Beach Club Website with Sunbed Booking",
        description: "A beach club website that takes sunbed, cabana and event bookings. We prepare a free demo for your business.",
      },
      "dugun-mekani": {
        title: "Wedding Venue Website",
        description: "A wedding venue website with halls, packages and a visit appointment form. We prepare a free demo for your venue.",
      },
      "kres-anaokulu": {
        title: "Nursery & Preschool Website",
        description: "A nursery and preschool website with classes, daily schedule and school visit booking. We prepare a free demo for your school.",
      },
      "surucu-kursu": {
        title: "Driving School Website with Online Pre-Registration",
        description: "A driving school website with licence classes, terms and an online pre-registration form. We prepare a free demo for your school.",
      },
      "ornek-siteler": {
        title: "Sample Websites and Our Designs",
        description: "Browse live sample websites we built for dental clinics, hotels, restaurants, housing projects and more.",
      },
      "nasil-calisiyoruz": {
        title: "How We Work: From Free Demo to Launch",
        description: "See step by step how we prepare your website, from the free demo to going live, and what we need from you.",
      },
      paketler: {
        title: "Website Packages and Maintenance",
        description: "Compare our website packages and monthly maintenance service and pick the one that fits your business.",
      },
      iletisim: {
        title: "Contact Us and Get a Quote",
        description: "Tell us about your project by phone, WhatsApp or the form and we'll get back to you. KaracaCode, Yeşilyurt / Malatya.",
      },
    },
  },
  corp: {
    hero: {
      badge: "Software development & digital transformation",
      titleA: "We build",
      titleAccent: "software systems",
      titleB: "that grow your business.",
      text: "KaracaCode is a software company building corporate websites, web applications, mobile apps, admin panels and custom software that automates your business processes. We analyse your idea, design it, code it and stay with you after launch.",
      cta: "Let's Talk About Your Project",
      secondary: "See Our Work",
      points: ["Custom code, no templates", "Web, mobile and panels from one team", "Technical support after launch"],
    },
    stats: [
      "Areas of expertise",
      "Sector-specific foundations",
      "Projects built",
      "Custom software",
    ],
    stackTag: "Technologies we use",
    services: {
      tag: "Our services",
      title: "End-to-end software solutions",
      lead: "From a single website to systems that run your entire workflow; we analyse your needs and build with the right technology.",
      items: [
        { title: "Corporate websites", text: "Fast websites that tell your brand's story and bring in customer requests.", bullets: ["Design made for your sector", "Turkish, English and more languages", "Google-friendly foundation (SEO)"], link: "web" },
        { title: "Web apps & SaaS", text: "Scalable business applications in the browser and subscription software products.", bullets: ["Membership, roles and permissions", "Payments and subscriptions", "Scalable cloud architecture"] },
        { title: "Mobile apps", text: "iOS and Android apps your customers and team use every day.", bullets: ["iOS and Android from one codebase", "Notifications and offline use", "App Store and Google Play release"], link: "apps" },
        { title: "Admin panels & dashboards", text: "Manage orders, appointments, stock and reports from a single screen.", bullets: ["Real-time metrics", "Role-based permissions", "Excel and PDF reporting"] },
        { title: "Automation & integrations", text: "Hand repetitive manual work to software and let your systems talk to each other.", bullets: ["WhatsApp, email and SMS notifications", "Accounting, payment and CRM integrations", "Scheduled jobs and APIs"] },
        { title: "AI solutions", text: "Time-saving AI tools that work with your business data.", bullets: ["Customer support assistant", "Document and form reading", "Smart search and recommendations"] },
      ],
    },
    web: {
      tag: "Sector web solutions",
      title: "Websites ready for your sector, with a free demo first",
      lead: "With ready foundations for nine sectors we quickly prepare a site for your business. We show you a free sample first; if you like it, we take it live.",
      points: ["Your own demo in 1–2 days", "Live in about a week", "Content that follows sector rules"],
      cta: "Get a Free Demo",
      secondary: "All Sample Sites",
    },
    works: {
      tag: "Our work",
      title: "Examples from our web and mobile projects",
      lead: "Websites you can browse and mobile app demos you can try. All built from scratch with custom code.",
    },
    why: {
      tag: "Why KaracaCode?",
      title: "Engineering-driven, transparent and long-term",
      lead: "We don't hand over software and walk away; we build systems that grow with your business.",
      items: [
        { title: "Custom code, no templates", text: "We code from scratch with Next.js, React and TypeScript, giving you a fast, secure foundation that is easy to grow." },
        { title: "Working prototype first", text: "Instead of long documents you see a clickable prototype early on and make decisions with it." },
        { title: "Security and privacy", text: "Data security, authorisation and KVKK/GDPR compliance are part of the design from day one." },
        { title: "With you after launch", text: "For maintenance, updates and new features you reach the developers directly." },
      ],
    },
    process: {
      tag: "Our process",
      title: "A systematic path from idea to launch",
      lead: "Every project goes through the same clear steps; you always know where things stand.",
      steps: [
        { title: "Analysis & planning", text: "We listen to your needs and agree on scope, timeline and technology together." },
        { title: "UI/UX design", text: "We design the screens and user flows and present a clickable prototype for approval." },
        { title: "Development", text: "We build in short sprints and regularly show you a working version." },
        { title: "Testing & quality", text: "We test across devices, browsers and scenarios and fix the bugs." },
        { title: "Launch & support", text: "We launch, monitor and keep improving the system with maintenance and updates." },
      ],
    },
    faq: {
      tag: "FAQ",
      title: "Common questions",
      lead: "Can't find your answer? Write to us.",
      items: [
        { q: "How is the project cost set?", a: "It depends on scope, number of screens, integrations and timeline. After our first meeting we prepare an itemised quote." },
        { q: "How long does a project take?", a: "Sector websites go live in about a week. Web apps, panels and mobile apps take from a few weeks to a few months depending on scope." },
        { q: "Who owns the source code and data?", a: "You do. Rights to the domain, data and source code are clearly stated in the contract at delivery." },
        { q: "Do you provide support after launch?", a: "Yes. Our maintenance packages cover server monitoring, updates, small changes and new feature development." },
        { q: "How do payments work?", a: "We usually split payments into start, milestone and launch stages; the plan is agreed per project." },
        { q: "Can I order just a website?", a: "Of course. We have ready website foundations for nine sectors and build a free demo for your business first." },
      ],
    },
    contact: {
      tag: "Contact",
      title: "Let's talk about your project",
      lead: "Have an idea for a website, mobile app, panel or custom software? Fill in the form or message us on WhatsApp; we'll get back to you within 1 business day.",
      formTitle: "Project request form",
      submit: "Send",
    },
  },
  whatsappMessage: "Hello, I am writing from the KaracaCode website. I would like to talk about a project.",
  common: { home: "Home", orWhatsapp: "or message us on WhatsApp", examples: "sample sites", pages: "pages", newTab: "opens in a new tab" },
  nav: {
    theme: "Switch between light and dark theme",
    home: "Home",
    why: "Why KaracaCode?",
    works: "Our Work",
    company: "Company",
    companySubs: ["Our approach and what sets us apart", "How we run projects step by step", "Website packages and care"],
    services: "Services",
    sectors: "Sectors",
    items: [
      { slug: "ornek-siteler", label: "Sample Sites" },
      { slug: "nasil-calisiyoruz", label: "How It Works" },
      { slug: "paketler", label: "Packages" },
      { slug: "iletisim", label: "Contact" },
    ],
    cta: "Get a Quote",
    menu: "Menu",
  },
  hero: {
    badge: "Websites made for your business",
    titleA: "We build your business website",
    titleAccent: "for free",
    titleB: "first.",
    text: "We have ready-made designs for dental clinics, restaurants, hotels, housing projects, beach clubs, wedding venues, nurseries and driving schools. We prepare a sample site (demo) for your business and show it to you. If you like it, we put it live; if not, you pay nothing.",
    cta: "Get a Free Demo",
    secondary: "See Sample Sites",
    points: ["No fee, no commitment", "Your own sample in 1–2 days", "Fast on phones"],
    showcaseLabel: "Sample",
    browse: "Browse this site",
  },
  sectorsSection: {
    tag: "Sectors",
    title: "What kind of business do you have?",
    lead: "Choose your sector to see what your site will include and our ready samples.",
  },
  steps: {
    tag: "How it works",
    title: "Four steps, live in about a week",
    lead: "You don't deal with anything technical. You only say \"yes\" or \"let's change this\".",
    cta: "Learn more",
  },
  showcase: {
    tag: "Sample sites",
    title: "Some of the samples we've built",
    lead: "Each one is designed for a sector. We adapt the design you like to your business.",
    button: "See all sample sites",
  },
  benefits: {
    tag: "What your site includes",
    title: "What a site that brings customers needs",
    lead: "Included as standard in every site; no extra charge.",
    items: [
      { title: "Perfect on phones", text: "Most of your customers visit from a phone. Your site opens fast and reads comfortably." },
      { title: "WhatsApp and call buttons", text: "Customers message or call you with one tap. No request gets lost." },
      { title: "Booking and reservation form", text: "Every request lands in your inbox instantly: who, when and what they want." },
      { title: "Found on Google", text: "Your site is built the way Google likes; your business details show correctly." },
      { title: "Turkish and English", text: "An English version is ready for foreign customers; more languages can be added." },
      { title: "Compliant with the rules", text: "Your sector's advertising rules and cookie consent are handled from the start." },
    ],
  },
  promises: {
    tag: "Our promise",
    title: "How we work",
    items: [
      { title: "Demo first, decide later", text: "We build your sample for free. If you don't like it, you owe nothing." },
      { title: "Honest content", text: "No fake reviews, fake photos or unrealistic promises. AI-generated videos are labelled on the site." },
      { title: "No technical hassle", text: "We handle the domain, setup and updates. When you have a question, you reach us directly." },
    ],
  },
  faq: {
    tag: "FAQ",
    title: "Common questions",
    lead: "Can't find your answer? Message us on WhatsApp.",
    items: [
      { q: "Is the demo really free?", a: "Yes. Fill in the form and we will build a sample site for your business. If you like it we talk about packages; if not, you pay nothing." },
      { q: "How long until my site is live?", a: "Since our designs are ready, your site is live in about a week once we have your details and photos." },
      { q: "I'm not technical. Is that a problem?", a: "Not at all. We do all the technical work: domain, setup and launch. We only ask for your business details." },
      { q: "Can I change the site later?", a: "With the monthly care package we make the changes; just message us. A management panel can be set up for businesses that want to edit themselves." },
      { q: "How much does it cost?", a: "The price depends on your sector, the package and any extra features. We agree on it together after you see the demo." },
      { q: "Which sectors do you work with?", a: "Dental clinics, hair transplant, housing projects, restaurants and cafés, hotels, beach clubs, wedding venues, nurseries and preschools, driving schools. In another sector? Choose \"Other\" on the form and let's talk." },
    ],
  },
  contactBlock: {
    tag: "Free demo",
    title: "Ask for your free sample now",
    lead: "The form takes 1 minute. We prepare your sample site in 1–2 days and send it to you.",
  },
  intake: {
    title: "Free demo form",
    hint: "Takes about 1 minute.",
    s1: "What sector is your business in?",
    other: { title: "Other", short: "Another sector" },
    s2: "How can we reach you?",
    name: "Your full name",
    business: "Business name",
    phone: "Phone (WhatsApp)",
    email: "Email",
    site: "Your current website",
    note: "Anything to add",
    notePlaceholder: "For example: a website you like, a feature you want…",
    optional: "optional",
    consent: "I agree that my details may be used to contact me and prepare a demo.",
    submit: "Get a Free Demo",
    sending: "Sending…",
    success: "Thank you! We received your request and will contact you shortly.",
    error: "Could not send. Please try again or message us on WhatsApp.",
    invalid: "Please check the fields marked with *.",
    pickSector: "Please choose your sector.",
    privacy: "Your details are only used to get back to you and are never shared.",
    chosenDesign: "Design you liked",
  },
  sectors: {
    dis: {
      title: "Dental clinic",
      short: "Treatments, doctors, booking",
      headline: "A compliant dental clinic site that brings in appointments.",
      pitch: "Your treatments, doctors and booking form in one place. Versions for Turkish and international patients are prepared separately under different rules.",
      standard: ["Treatment pages and doctor profiles", "Booking form and WhatsApp button", "Dated before/after images", "Process and travel info for international patients", "Request tracking"],
      premium: ["Smile preview (AI-assisted)", "More languages, Arabic included", "Animated transitions"],
      legal: ["No prices, campaigns or patient reviews in the Turkish version", "Dates shown on before/after images", "\"Results vary from person to person\" notice", "Licence field in the foreign-language version"],
    },
    sac: {
      title: "Hair transplant",
      short: "Photo-based pre-assessment",
      headline: "A trustworthy hair transplant site that starts with a photo.",
      pitch: "The patient sends photos of their hair and the clinic prepares a written pre-assessment. Your site makes this easy.",
      standard: ["Technique pages such as FUE and DHI", "Photo guide and WhatsApp hand-off", "Dated before/after images", "Package cards for international patients", "Process and travel info"],
      premium: ["Graft calculator", "More languages", "Animated transitions"],
      legal: ["No prices or campaigns in the Turkish version", "No AI-generated fake patient images", "Dates shown on before/after images", "Licence and last-updated date visible"],
    },
    konut: {
      title: "Housing project",
      short: "Floor plans, appointments",
      headline: "A site that gets units chosen and sales visits booked.",
      pitch: "With floor plans, unit selection and a payment plan, buyers find what they need on the first visit; interested buyers book a visit.",
      standard: ["Floor plan cards and downloadable PDF", "Location and neighbourhood info", "Appointment form and WhatsApp button", "Construction updates"],
      premium: ["Pick a unit by clicking the building", "Payment plan calculator", "Construction company website with project portfolio", "360° virtual tour and 3D building (extra)"],
      legal: ["Prices in Turkish lira", "Gross and net square metres shown together", "\"Representative\" note on visuals"],
    },
    restoran: {
      title: "Restaurant & café",
      short: "Menu, QR menu, reservations",
      headline: "Restaurant and café sites that fill tables.",
      pitch: "Priced menu, table QR menu and reservation requests together. The opening video shows your atmosphere in the first second.",
      standard: ["Priced menu and QR menu", "Reservation request (WhatsApp or email)", "Private event and group form", "Reservation rules"],
      premium: ["Instant booking with time slots", "Gift card (online payment)", "Online ordering"],
      legal: ["No service, cover or table charge wording on the menu", "Website prices match in-house prices"],
    },
    otel: {
      title: "Hotel",
      short: "Rooms, direct booking",
      headline: "A hotel site that brings commission-free direct bookings.",
      pitch: "Your rooms, a local guide and your hotel's own booking system in one place. Guests book without going to commission platforms.",
      standard: ["Room pages", "Your hotel's booking system on the site", "\"Why book direct\" section", "Local guide, restaurant and spa pages"],
      premium: ["Gift voucher (online payment)", "Four or more languages"],
      legal: ["Tourism licence number visible on the site"],
    },
    beach: {
      title: "Beach club",
      short: "Sunbeds, cabanas, events",
      headline: "A beach club site that fills sunbeds and cabanas.",
      pitch: "Spot requests, minimum spend, event calendar and menu. Opens fast on phones, confirmed on WhatsApp.",
      standard: ["Sunbed, cabana and table requests", "Price or minimum spend info", "Event and DJ calendar", "Menu, rules and cancellation terms"],
      premium: ["Pick your spot on a map", "Deposit pre-payment"],
      legal: ["No service, cover or table charge wording on the menu", "Website prices match in-house prices"],
    },
    dugun: {
      title: "Wedding venue",
      short: "Halls, packages, venue tours",
      headline: "A wedding venue site that brings couples to a venue tour.",
      pitch: "Your halls, packages and price guide are clearly visible. Couples come for a tour instead of calling to ask prices.",
      standard: ["Halls and capacities", "Packages and per-person starting prices", "Venue tour form", "Downloadable price guide"],
      premium: ["\"Is my date free?\" availability calendar", "360° virtual tour"],
      legal: ["ETBİS registration if online payment is taken"],
    },
    kres: {
      title: "Nursery & preschool",
      short: "Classes, daily routine, school tours",
      headline: "A nursery and preschool site that brings parents to a school tour.",
      pitch: "Your classes, daily routine and meal menu are clearly visible. Parents see which class suits their child and request a school tour.",
      standard: ["Class pages by age with available places", "Daily routine and weekly meal menu", "School tour booking form and WhatsApp button", "Admission steps, required documents and FAQ"],
      premium: ["Class finder by date of birth", "Live \"at school right now\" daily timeline", "Parent announcements and event calendar"],
      legal: ["Licence details (Ministry of Education or Ministry of Family and Social Services) shown on the site", "Children's photos only used with parents' written consent", "Forms never ask for more about the child than needed"],
    },
    surucu: {
      title: "Driving school",
      short: "Licence classes, start dates, pre-registration",
      headline: "A driving school site that fills every new term.",
      pitch: "Your licence classes, term start dates and remaining places are clearly visible. Prospective students pick a group and the pre-registration form opens with that term filled in; a practice test keeps them on the site.",
      standard: ["Licence class cards (B, automatic, A2, A1 …)", "Enrolment steps, required documents and FAQ", "Pre-registration form and WhatsApp button", "Single-page or multi-page design"],
      premium: ["Live term board with places left and countdown", "Practice test with road sign and rule questions", "Driving lesson booking calendar"],
      legal: ["Ministry of Education licence and institution code shown on the site", "No misleading promises such as \"guaranteed pass\"", "The pre-registration form never asks for an ID number (KVKK)"],
    },
  },
  sectorPage: {
    crumb: "Sectors",
    demoCta: "Get a free demo for this sector",
    examplesCta: "See samples",
    standard: "What your site will include",
    premium: "Extras you can add",
    legal: "Following the rules",
    demos: "Our sample sites in this sector",
    formTitle: "Get a free demo for this sector",
    formLead: "Your sector is already selected. Leave your details and we'll prepare a sample for your business.",
    legalNote: "This list is not legal advice; each project is checked separately before launch.",
  },
  works: {
    title: "Our Sample Sites",
    lead: "Choose your sector, tell us which design you like, and we'll adapt it to your business.",
    note: "These are sample sites and do not belong to real businesses.",
    sector: "Sector",
    style: "Look",
    all: "All",
    styles: { dark: "Dark & elegant", light: "Bright & modern", warm: "Warm & natural" },
    count: "sample sites shown",
    onePage: "single page",
    live: "Browse site",
    appLive: "Try the app",
    appDemo: "Mobile app · Lessons, exams and driving routes",
    familyAppDemo: "Family app · Daily updates, notices and calendar",
    want: "I want this design",
    phone: "View on phone",
    desktop: "View on computer",
    main: "Featured",
    storiesTag: "What they do",
    storiesTitle: "Which problems do these sites solve?",
    storiesLead: "Four samples: common problems businesses face and how the site solves them.",
    problem: "Problem",
    solution: "Our solution",
    standardTag: "In every site",
    standardTitle: "Standard in all our sites",
    standardItems: [
      { title: "Works on phones", text: "Looks right on phones, tablets and computers." },
      { title: "Respects privacy", text: "Cookies only run if the visitor agrees." },
      { title: "Google-friendly", text: "Your business name, address and hours show correctly on Google." },
      { title: "Sector rules followed", text: "Health, tourism, real estate, food and education rules are checked before launch." },
    ],
    ctaTitle: "Let the next site be yours",
    ctaText: "Tell us your sector and business; we'll build your sample for free.",
    ctaButton: "Get a Free Demo",
    ctaSecondary: "Message on WhatsApp",
  },
  cases: [
    {
      slug: "nara-residence",
      title: "Nara Residence — Housing project",
      text: "A sample housing site built to bring appointments to the sales office.",
      problem: "Buyers try to get floor plans, prices and location from scattered files and messages; the sales team answers the same questions again and again.",
      solution: "Floor plans (as downloadable PDFs), live availability and the payment plan in one place. Buyers pick the apartment they like and ask for a visit; the sales team knows which one before they call.",
    },
    {
      slug: "ates-steakhouse",
      title: "Ateş Steakhouse — Restaurant",
      text: "A sample restaurant site that conveys the warmth of the grill on the first screen, with the menu, time-slot booking requests and private dining together.",
      problem: "Reservations are scattered across calls and social media messages; the menu is outdated and prices differ from place to place.",
      solution: "Menu and QR menu are updated from one place. Guests pick a date, time and party size from the bar on the first screen; the request reaches WhatsApp with those details.",
    },
    {
      slug: "kayra-butik-otel",
      title: "Kayra Boutique Hotel — Hotel",
      text: "A sample site that steers guests to book directly instead of through commission platforms.",
      problem: "Most bookings come from high-commission platforms; the hotel's site doesn't explain why guests should book direct.",
      solution: "The benefits of booking direct are clearly stated; guests book through the hotel's own system without leaving for a platform.",
    },
    {
      slug: "lumen-dental",
      title: "Lumen Dental — Dental clinic",
      text: "A sample clinic site with treatments, doctors and a booking form.",
      problem: "Health advertising rules make it unclear what can be written; international patients need separate information.",
      solution: "No prices or patient reviews in Turkish, dates on before/after images. International patients get a separate process and travel page.",
    },
  ],
  how: {
    title: "How It Works",
    lead: "Four steps, live in about a week. You never deal with anything technical.",
    stepsTag: "Step by step",
    stepsTitle: "How your site gets built",
    deliverables: "In this step you get:",
    needsTag: "Preparation",
    needsTitle: "What we need from you",
    needsLead: "You don't need everything ready; we fill the gaps together.",
    needs: ["Your logo (if you have one)", "Photos of your business", "Address, phone and opening hours", "Your services, menu or price list (depending on your sector)"],
    compareTag: "The difference",
    compareTitle: "How we differ from DIY website builders",
    compareCols: ["Topic", "With KaracaCode", "With a DIY builder"],
    compareRows: [
      ["Setup", "We set it up, you don't lift a finger", "You do it yourself"],
      ["Fit for your sector", "A design made for your sector", "The same template for everyone"],
      ["Speed on phones", "Built specially to load fast", "Can slow down with plugins"],
      ["Legal rules", "Handled and checked from the start", "Your own responsibility"],
      ["Changes and support", "We do it in the care package", "You do it yourself"],
    ],
    techTitle: "For the curious: what technology do we use?",
    techText: "We code our sites with Next.js and React, also used by big companies, without ready-made themes or plugins. Sites are served from Vercel's worldwide servers, and form requests arrive by email. That keeps sites fast and reduces security risks.",
    ctaTitle: "All you need to do to start",
    ctaText: "Fill in the free demo form or message us on WhatsApp. We handle the rest.",
  },
  process: {
    steps: [
      { title: "Get to know you", text: "We listen to your business and note what kind of site you want.", day: "Day 1", outputs: ["We pick the right design", "We give you a demo date"] },
      { title: "Free demo", text: "We adapt the design to your business and send you your sample site.", day: "Days 1–2", outputs: ["A sample site made for you", "A link you can open on your phone"] },
      { title: "Content", text: "If you like it, we add your photos and details.", day: "Days 3–5", outputs: ["Texts and photos", "Form and WhatsApp tested"] },
      { title: "Launch", text: "Your site goes live on your own domain (for example yourbusiness.com).", day: "Days 6–7", outputs: ["Your live website", "Request tracking"] },
    ],
  },
  calc: {
    tag: "Calculate",
    title: "How much commission could you save?",
    lead: "If part of your bookings came from your own site instead of commission platforms, how much would you save per year? Use the sliders.",
    bookings: "Monthly bookings from platforms",
    avg: "Average booking value",
    commission: "Commission the platform takes",
    shift: "Share moving to your own site",
    resultTag: "Estimated annual savings",
    resultSub: "Commission you keep per year",
    monthly: "Monthly savings",
    yearlyBookings: "Direct bookings per year",
    unit: "bookings",
    note: "This is an estimate. Actual results depend on your business, season and promotion.",
    cta: "Get a demo for this",
  },
  packages: {
    title: "Packages",
    lead: "Two packages and monthly care. We agree on the price together after you see the demo.",
    note: "3D, heavy animation and AI tools cost extra.",
    scope: "What's included?",
    recommended: "Recommended",
    forWho: "Who is it for?",
    items: [
      {
        name: "Standard",
        text: "A fast site covering every core need of your sector.",
        who: "Businesses getting their first site or replacing an old one",
        includes: ["All core features for your sector", "Opening video", "Turkish and English", "Content that follows the rules", "WhatsApp button, form and request tracking"],
      },
      {
        name: "Premium",
        text: "Everything in Standard, plus eye-catching features made for your sector.",
        who: "Businesses that want to stand out clearly from competitors",
        includes: ["Everything in Standard", "Extra tools for your sector", "Animated transitions", "Four to six videos", "Four or more languages"],
        highlight: true,
      },
      {
        name: "Monthly care",
        text: "Your site is safe with us and gets a little better every month.",
        who: "Businesses that don't want to deal with their site at all",
        includes: ["Keeping the site online and updated", "Small changes", "New video", "Monthly \"leads from the website\" report"],
      },
    ],
  },
  contact: {
    title: "Get a free demo",
    lead: "Fill in the form or message us on WhatsApp. Within 1–2 days we'll prepare a sample site for your business and send it to you.",
    points: ["No fee, no commitment", "Your own sample in 1–2 days", "If you don't like it, you pay nothing"],
    wa: { title: "Don't want to fill in a form?", text: "Message us on WhatsApp and we'll start your demo with a few questions.", button: "Message on WhatsApp" },
    info: { title: "Contact details", phone: "Phone", email: "Email", address: "Address", hours: "Opening hours", hoursValue: "Monday – Friday, 09:30 – 18:30" },
  },
  footer: {
    tagline: "A software company building corporate websites, web and mobile apps, admin panels and custom software.",
    contactTag: "Contact",
    pagesTag: "Pages",
    sectorsTag: "Sectors",
    legalTag: "Legal",
    rights: "All rights reserved.",
  },
  legal: { disclaimer: "The sample sites on this website are for demonstration and do not belong to real businesses." },
};

export const content: Record<Locale, Texts> = { tr, en };
