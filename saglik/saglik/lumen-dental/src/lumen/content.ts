// Lumen Dental İstanbul: tüm sayfa metinleri. KONSEPT ÇALIŞMA, her bilgi örnektir.
// Yasal kurallar (plan, bölüm 9):
//  - Türkçe sürümde fiyat, kampanya ve hasta yorumu yok. Paketler sadece EN'de.
//  - Önce/sonra için işlem tarihi ve çekim tarihi şart.
//  - "Sonuçlar kişiden kişiye değişir" uyarısı, son güncelleme tarihi, editör iletişimi.
//  - Yapay zekâ ile sahte hasta, sahte doktor veya "sonuç" görseli kullanılmaz.
import type { Locale } from "@/kit/locales";

export type Treatment = {
  slug: string;
  title: string;
  summary: string;
  intro: string;
  steps: string[];
  goodFor: string[];
  note: string;
};

export type Doctor = { name: string; title: string; bio: string };
export type Step = { title: string; text: string };
export type Tier = {
  name: string;
  price: string;
  includes: string[];
  highlight?: boolean;
};

export type Content = {
  nav: {
    treatments: string;
    doctors: string;
    beforeAfter: string;
    packages: string;
    process: string;
    faq: string;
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
  values: { title: string; text: string }[];
  sections: {
    treatmentsTitle: string;
    treatmentsLead: string;
    doctorsTitle: string;
    doctorsLead: string;
    doctorsPlaceholder: string;
    beforeAfterTitle: string;
    beforeAfterLead: string;
    processTitle: string;
    processLead: string;
    packagesTitle: string;
    packagesLead: string;
    faqTitle: string;
    contactTitle: string;
    contactLead: string;
    more: string;
    seeAll: string;
    suitableFor: string;
    stepsTitle: string;
  };
  treatments: Treatment[];
  doctors: Doctor[];
  beforeAfter: {
    before: string;
    after: string;
    procedureDate: string;
    photoDate: string;
    placeholder: string;
    items: { title: string; procedureDate: string; photoDate: string }[];
  };
  process: Step[];
  travelNote: string;
  packages?: { tiers: Tier[]; note: string; popular: string };
  faq: { q: string; a: string }[];
  legal: {
    disclaimer: string;
    updated: string;
    editor: string;
    authorization?: string;
    concept: string;
  };
};

const treatmentsTr: Treatment[] = [
  {
    slug: "implant",
    title: "Diş implantı",
    summary: "Eksik dişler için kalıcı çözüm.",
    intro:
      "İmplant, eksik bir dişin kökünü çene kemiğine yerleştirilen küçük bir vidayla yenileyen tedavidir. Üzerine yapılan kron, dişin görünen kısmını oluşturur.",
    steps: [
      "Muayene ve görüntüleme",
      "Kemik ve diş eti değerlendirmesi",
      "İmplant yerleşimi",
      "İyileşme dönemi ve kontrol",
      "Kronun yerleştirilmesi",
    ],
    goodFor: [
      "Bir ya da birkaç dişi eksik olanlar",
      "Hareketli protezden memnun olmayanlar",
    ],
    note: "Uygunluk ve süre, muayene ve görüntüleme sonrası kişiye göre belirlenir.",
  },
  {
    slug: "gulus-tasarimi",
    title: "Gülüş tasarımı",
    summary: "Dişlerin şekil, boy ve rengini uyumlu planlama.",
    intro:
      "Gülüş tasarımı, yüz yapına ve beklentine göre dişlerin şekil, boy ve renginin birlikte planlandığı bir çalışmadır. Gerekirse porselen kaplama gibi yöntemler kullanılır.",
    steps: [
      "Muayene ve beklenti görüşmesi",
      "Dijital planlama",
      "Planın deneme modeliyle görülmesi",
      "Uygulama",
      "Kontrol",
    ],
    goodFor: [
      "Dişlerinin görünümünden memnun olmayanlar",
      "Aralık, kırık veya renk farkı olanlar",
    ],
    note: "Her plan kişiye özeldir. Uygulanacak yöntem muayene sonrası konuşulur.",
  },
  {
    slug: "beyazlatma",
    title: "Diş beyazlatma",
    summary: "Yüzey lekelerini açan klinik uygulama.",
    intro:
      "Beyazlatma, diş yüzeyindeki lekeleri açan, klinikte yapılan bir uygulamadır. Öncesinde diş ve diş eti sağlığı kontrol edilir.",
    steps: [
      "Muayene ve diş taşı temizliği",
      "Diş etinin korunması",
      "Beyazlatma uygulaması",
      "Evde bakım önerileri",
    ],
    goodFor: ["Çay, kahve veya sigaraya bağlı lekesi olanlar"],
    note: "Sonuç, dişlerin yapısına ve lekenin türüne göre değişir.",
  },
  {
    slug: "seffaf-plak",
    title: "Şeffaf plak",
    summary: "Telsiz, takılıp çıkarılan diş düzeltme.",
    intro:
      "Şeffaf plaklar, dişleri adım adım hizalayan ve takılıp çıkarılabilen ince kalıplardır. Tedavi planı dijital olarak hazırlanır.",
    steps: [
      "Muayene ve ölçü",
      "Dijital tedavi planı",
      "Plakların hazırlanması",
      "Düzenli kontroller",
      "Bitiş ve pekiştirme",
    ],
    goodFor: [
      "Hafif ve orta düzeyde çapraşıklığı olanlar",
      "Tel takmak istemeyenler",
    ],
    note: "Her diş problemi plakla çözülemeyebilir. Uygunluk muayenede belirlenir.",
  },
  {
    slug: "dolgu",
    title: "Estetik dolgu",
    summary: "Çürük ve kırıklar için diş renginde onarım.",
    intro:
      "Çürüyen ya da kırılan dişler diş renginde malzemelerle onarılır. Amaç, dişi korurken doğal görünümü sürdürmektir.",
    steps: [
      "Muayene ve röntgen",
      "Çürüğün temizlenmesi",
      "Dolgunun yapılması",
      "Renk ve kapanış kontrolü",
    ],
    goodFor: ["Çürüğü olanlar", "Dişinde küçük kırık ya da çatlak olanlar"],
    note: "Dolgu türü, dişin durumuna göre seçilir.",
  },
];

const treatmentsEn: Treatment[] = [
  {
    slug: "implant",
    title: "Dental implants",
    summary: "A lasting solution for missing teeth.",
    intro:
      "An implant replaces the root of a missing tooth with a small screw placed in the jawbone. The crown on top forms the visible part of the tooth.",
    steps: [
      "Examination and imaging",
      "Bone and gum assessment",
      "Implant placement",
      "Healing period and check-up",
      "Crown fitting",
    ],
    goodFor: [
      "People missing one or more teeth",
      "Those unhappy with removable dentures",
    ],
    note: "Suitability and timing are decided for each person after examination and imaging.",
  },
  {
    slug: "gulus-tasarimi",
    title: "Smile design",
    summary: "Planning the shape, length and colour of teeth together.",
    intro:
      "Smile design plans the shape, length and colour of your teeth together, based on your face and what you want. Where needed, methods such as porcelain veneers are used.",
    steps: [
      "Examination and a talk about your wishes",
      "Digital planning",
      "Seeing the plan on a trial model",
      "Treatment",
      "Check-up",
    ],
    goodFor: [
      "Those unhappy with how their teeth look",
      "Gaps, chips or colour differences",
    ],
    note: "Every plan is personal. The method is discussed after examination.",
  },
  {
    slug: "beyazlatma",
    title: "Teeth whitening",
    summary: "An in-clinic treatment that lightens surface stains.",
    intro:
      "Whitening is an in-clinic treatment that lightens stains on the tooth surface. Your teeth and gums are checked first.",
    steps: [
      "Examination and scale and polish",
      "Gum protection",
      "Whitening treatment",
      "Home care advice",
    ],
    goodFor: ["Stains from tea, coffee or smoking"],
    note: "Results vary with the structure of your teeth and the type of stain.",
  },
  {
    slug: "seffaf-plak",
    title: "Clear aligners",
    summary: "Wire-free, removable tooth straightening.",
    intro:
      "Clear aligners are thin, removable trays that move teeth into line step by step. The treatment plan is prepared digitally.",
    steps: [
      "Examination and scan",
      "Digital treatment plan",
      "Preparing the aligners",
      "Regular check-ups",
      "Finishing and retention",
    ],
    goodFor: [
      "Mild to moderate crowding",
      "Those who do not want braces",
    ],
    note: "Not every problem can be solved with aligners. Suitability is decided at the examination.",
  },
  {
    slug: "dolgu",
    title: "Tooth-coloured fillings",
    summary: "Natural-looking repair for cavities and chips.",
    intro:
      "Decayed or broken teeth are repaired with tooth-coloured materials. The aim is to protect the tooth while keeping a natural look.",
    steps: [
      "Examination and X-ray",
      "Removing the decay",
      "Placing the filling",
      "Colour and bite check",
    ],
    goodFor: ["Cavities", "Small chips or cracks"],
    note: "The type of filling is chosen according to the condition of the tooth.",
  },
];

export const content: Record<Locale, Content> = {
  tr: {
    nav: {
      treatments: "Tedaviler",
      doctors: "Doktorlar",
      beforeAfter: "Önce / Sonra",
      packages: "Paketler",
      process: "Süreç ve seyahat",
      faq: "SSS",
      contact: "İletişim",
      cta: "Ücretsiz değerlendirme",
      menu: "Menü",
    },
    hero: {
      eyebrow: "Şişli, İstanbul · Diş hekimliği",
      title: "Gülüşün için sakin ve net bir plan.",
      text: "Önce dinliyoruz, sonra muayene ediyoruz. Ne yapılacağını, nasıl yapılacağını ve ne kadar süreceğini baştan anlatıyoruz.",
      cta: "Ücretsiz değerlendirme al",
      secondary: "Tedavilere bak",
    },
    values: [
      {
        title: "Önce muayene, sonra plan",
        text: "Muayene olmadan hiçbir tedavi önerilmez. Planı yazılı olarak paylaşırız.",
      },
      {
        title: "Açık süreç",
        text: "Her adım ve randevu baştan anlatılır. Sürpriz yok.",
      },
      {
        title: "Sakin klinik",
        text: "Aceleye getirmeyen, ışıklı ve sessiz bir ortam.",
      },
    ],
    sections: {
      treatmentsTitle: "Tedaviler",
      treatmentsLead:
        "Her tedavi için neyin nasıl yapıldığını sade bir dille anlatıyoruz.",
      doctorsTitle: "Doktorlarımız",
      doctorsLead: "Alanında ayrı uzmanlıkları olan küçük bir ekip.",
      doctorsPlaceholder:
        "Örnek profiller. Gerçek klinikte doktor fotoğrafı, diploma ve sicil bilgileri eklenir.",
      beforeAfterTitle: "Önce / Sonra",
      beforeAfterLead:
        "Kaydırıcıdaki 3D model sunum konseptidir; gerçek hasta veya tedavi sonucu değildir. Gerçek vaka görselleri, klinik onayı ve tarih bilgileriyle eklenebilir.",
      processTitle: "Süreç ve seyahat",
      processLead:
        "Yurt dışından gelenler için uçmadan önce başlayıp dönüşten sonra da süren bir süreç.",
      packagesTitle: "Paketler",
      packagesLead: "",
      faqTitle: "Sık sorulan sorular",
      contactTitle: "İletişim",
      contactLead:
        "Formu doldur ya da WhatsApp'tan yaz. Muayene sonrası planı seninle paylaşırız.",
      more: "Ayrıntılar",
      seeAll: "Tümünü gör",
      suitableFor: "Kimler için",
      stepsTitle: "Süreç",
    },
    treatments: treatmentsTr,
    doctors: [
      {
        name: "Dr. Elif Arda",
        title: "İmplantoloji",
        bio: "İmplant ve cerrahi tedavilerle ilgilenir.",
      },
      {
        name: "Dr. Kaan Yücel",
        title: "Ortodonti",
        bio: "Şeffaf plak ve diş hizalama tedavilerini yürütür.",
      },
      {
        name: "Dr. Selin Aksoy",
        title: "Estetik diş hekimliği",
        bio: "Gülüş tasarımı ve estetik uygulamalarla ilgilenir.",
      },
    ],
    beforeAfter: {
      before: "Önce",
      after: "Sonra",
      procedureDate: "İşlem tarihi",
      photoDate: "Fotoğraf tarihi",
      placeholder:
        "Temsili 3D eğitim modeli — gerçek hasta veya tedavi sonucu değildir.",
      items: [
        {
          title: "Diş görünümü için 3D konsept sunumu",
          procedureDate: "",
          photoDate: "",
        },
      ],
    },
    process: [
      {
        title: "Uçmadan önce",
        text: "Formu doldur, varsa röntgen veya fotoğraflarını paylaş. Ön değerlendirme yapılır.",
      },
      {
        title: "1. gün",
        text: "Karşılama, muayene ve yazılı planın konuşulması.",
      },
      {
        title: "Tedavi",
        text: "Plana göre tedavi uygulanır. Randevu günleri baştan paylaşılır.",
      },
      {
        title: "Kontrol",
        text: "Dönmeden önce son kontrol yapılır.",
      },
      {
        title: "Uzaktan takip",
        text: "Döndükten sonra iyileşme dönemi mesajla takip edilir.",
      },
    ],
    travelNote:
      "Otel ve transfer için yönlendirme yapabiliriz. Bu hizmetin kapsamı kliniğe göre değişir.",
    faq: [
      {
        q: "Tedavi acı verir mi?",
        a: "Tedavi öncesinde yerel uyuşturma uygulanır. Rahatsızlık hissi kişiye ve tedaviye göre değişir.",
      },
      {
        q: "Tedaviden önce ne yapmam gerekiyor?",
        a: "Formu doldurman yeterli. Muayene sırasında tüm adımlar anlatılır.",
      },
      {
        q: "Bilgi ve fiyat için nereye yazabilirim?",
        a: "İletişim formunu doldurabilir ya da WhatsApp'tan yazabilirsin. Plan, muayene sonrası paylaşılır.",
      },
      {
        q: "Yurt dışından gelebilir miyim?",
        a: "Evet. Süreç ve seyahat sayfasında uçmadan önce ve sonra neler olduğunu anlatıyoruz.",
      },
      {
        q: "Sonuç herkeste aynı olur mu?",
        a: "Hayır. Sonuçlar kişiden kişiye değişir. Beklentini muayenede konuşuruz.",
      },
    ],
    legal: {
      disclaimer:
        "Sonuçlar kişiden kişiye değişir. Bu sitedeki bilgiler tanı veya tedavi yerine geçmez; muayene için klinikle iletişime geç.",
      updated: "Son güncelleme: 15 Kasım 2026",
      editor: "İçerik editörü iletişim: hello@lumen-dental.example",
      concept:
        "Lumen Dental İstanbul bir konsept çalışmadır. İsim, adres ve telefon örnektir.",
    },
  },
  en: {
    nav: {
      treatments: "Treatments",
      doctors: "Doctors",
      beforeAfter: "Before / After",
      packages: "Packages",
      process: "Process & travel",
      faq: "FAQ",
      contact: "Contact",
      cta: "Free assessment",
      menu: "Menu",
    },
    hero: {
      eyebrow: "Şişli, Istanbul · Dentistry",
      title: "A calm, clear plan for your smile.",
      text: "We listen first, then examine. We explain what will be done, how, and how long it will take, before anything starts.",
      cta: "Get a free assessment",
      secondary: "See treatments",
    },
    values: [
      {
        title: "Examination first, then a plan",
        text: "No treatment is suggested without an examination. You get the plan in writing.",
      },
      {
        title: "A clear process",
        text: "Every step and appointment is explained up front. No surprises.",
      },
      {
        title: "A calm clinic",
        text: "A bright, quiet place where nobody rushes you.",
      },
    ],
    sections: {
      treatmentsTitle: "Treatments",
      treatmentsLead: "We explain what is done, and how, in plain language.",
      doctorsTitle: "Our doctors",
      doctorsLead: "A small team, each with their own specialty.",
      doctorsPlaceholder:
        "Sample profiles. A real clinic adds doctor photos, diplomas and registration details.",
      beforeAfterTitle: "Before / After",
      beforeAfterLead:
        "The 3D model in this slider is a presentation concept, not a real patient or treatment result. Verified clinic cases can be added with approval and dates.",
      processTitle: "Process & travel",
      processLead:
        "A process that starts before you fly and continues after you return.",
      packagesTitle: "Packages",
      packagesLead:
        "Three levels, from assessment only to a fully organised stay.",
      faqTitle: "Frequently asked questions",
      contactTitle: "Contact",
      contactLead:
        "Fill in the form or write on WhatsApp. After your examination we share the plan with you.",
      more: "Details",
      seeAll: "See all",
      suitableFor: "Who it is for",
      stepsTitle: "Steps",
    },
    treatments: treatmentsEn,
    doctors: [
      {
        name: "Dr. Elif Arda",
        title: "Implantology",
        bio: "Works with implants and surgical treatments.",
      },
      {
        name: "Dr. Kaan Yücel",
        title: "Orthodontics",
        bio: "Leads clear aligner and tooth alignment treatments.",
      },
      {
        name: "Dr. Selin Aksoy",
        title: "Aesthetic dentistry",
        bio: "Works with smile design and aesthetic treatments.",
      },
    ],
    beforeAfter: {
      before: "Before",
      after: "After",
      procedureDate: "Treatment date",
      photoDate: "Photo date",
      placeholder:
        "Illustrative 3D teaching model — not a real patient or treatment result.",
      items: [
        {
          title: "3D concept presentation of a smile",
          procedureDate: "",
          photoDate: "",
        },
      ],
    },
    process: [
      {
        title: "Before you fly",
        text: "Fill in the form and share any X-rays or photos you have. We do a first assessment.",
      },
      {
        title: "Day 1",
        text: "Welcome, examination and a talk through the written plan.",
      },
      {
        title: "Treatment",
        text: "Treatment follows the plan. Appointment days are shared up front.",
      },
      {
        title: "Check-up",
        text: "A final check before you travel home.",
      },
      {
        title: "Remote follow-up",
        text: "After you return, we follow your recovery by message.",
      },
    ],
    travelNote:
      "We can point you to hotels and transfers. What is included depends on the clinic.",
    packages: {
      popular: "Most chosen",
      tiers: [
        {
          name: "Essential",
          price: "from €690",
          includes: [
            "Examination and X-ray",
            "Written treatment plan",
            "Airport transfer",
            "Remote follow-up",
          ],
        },
        {
          name: "Comfort",
          price: "from €1,290",
          highlight: true,
          includes: [
            "Everything in Essential",
            "3 nights in a partner hotel",
            "Priority appointments",
            "A dedicated coordinator",
          ],
        },
        {
          name: "Premium",
          price: "from €2,190",
          includes: [
            "Everything in Comfort",
            "5 nights in a superior hotel",
            "City transfers",
            "Extended follow-up",
          ],
        },
      ],
      note: "Example figures for this concept. Final plans and prices are given after assessment.",
    },
    faq: [
      {
        q: "Does treatment hurt?",
        a: "Local anaesthetic is used before treatment. How it feels varies from person to person and by treatment.",
      },
      {
        q: "What do I need to do before treatment?",
        a: "Filling in the form is enough. Every step is explained during your examination.",
      },
      {
        q: "How long should I stay in Istanbul?",
        a: "It depends on the treatment. We tell you the number of days in your written plan.",
      },
      {
        q: "Can you help with hotels and transfers?",
        a: "Yes. The Comfort and Premium packages include a hotel, and every package includes the airport transfer.",
      },
      {
        q: "Will the result be the same for everyone?",
        a: "No. Results vary from person to person. We talk through your expectations at the examination.",
      },
    ],
    legal: {
      disclaimer:
        "Results vary from person to person. Information on this site does not replace diagnosis or treatment; contact the clinic for an examination.",
      updated: "Last updated: 15 November 2026",
      editor: "Content editor contact: hello@lumen-dental.example",
      authorization:
        "HealthTürkiye authorisation certificate no: 0000 (example)",
      concept:
        "Lumen Dental Istanbul is a concept work. The name, address and phone number are examples.",
    },
  },
};
