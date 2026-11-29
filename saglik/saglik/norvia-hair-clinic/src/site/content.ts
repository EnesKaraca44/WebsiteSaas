// Norvia Hair Clinic: veri ve tüm metinler. KONSEPT ÇALIŞMA, her bilgi örnektir.
// Yasal kurallar (plan, bölüm 9):
//  - Türkçe sürümde fiyat, kampanya ve hasta yorumu yok. Paketler/fiyat sadece EN'de.
//  - Önce/sonra için işlem tarihi ve çekim tarihi şart; filtre/rötuş yok.
//  - "Sonuçlar kişiden kişiye değişir" uyarısı, son güncelleme tarihi, editör iletişimi.
//  - Yabancı dil sürümünde HealthTürkiye ve yetki belgesi bilgisi.
//  - Yapay zekâ ile sahte hasta, sahte doktor veya "sonuç" görseli kullanılmaz.
import type { Locale } from "@/kit/locales";

// Norwood ölçeği: 7 evre için tahmini greft aralığı. Tanı değildir.
export const stages: { n: number; min: number; max: number }[] = [
  { n: 1, min: 0, max: 0 },
  { n: 2, min: 1000, max: 1500 },
  { n: 3, min: 1800, max: 2400 },
  { n: 4, min: 2400, max: 3000 },
  { n: 5, min: 3000, max: 3800 },
  { n: 6, min: 3800, max: 4500 },
  { n: 7, min: 4500, max: 5500 },
];

export type TechniqueKey = "fue" | "dhi" | "beard";
export type PackageKey = "standard" | "premium" | "vip";

export type Texts = {
  whatsappMessage: string;
  nav: { items: { slug: string; label: string }[]; cta: string; menu: string };
  statusBar: string;
  hero: { eyebrow: string; title: string; text: string; cta: string; secondary: string };
  facts: { value: string; label: string }[];
  techniques: {
    title: string;
    lead: string;
    steps: string;
    names: Record<TechniqueKey, { name: string; text: string; steps: string[] }>;
  };
  calculator: {
    title: string;
    lead: string;
    stageLabel: string;
    stage: string;
    result: string;
    none: string;
    unit: string;
    note: string;
    cta: string;
    stageNames: string[];
  };
  doctor: { title: string; lead: string; name: string; role: string; text: string; note: string; facts: string[] };
  beforeAfter: {
    title: string;
    lead: string;
    before: string;
    after: string;
    procedureDate: string;
    photoDate: string;
    placeholder: string;
    items: { title: string; procedureDate: string; photoDate: string }[];
  };
  packages?: {
    title: string;
    lead: string;
    from: string;
    note: string;
    popular: string;
    names: Record<PackageKey, string>;
    prices: Record<PackageKey, string>;
    includes: Record<PackageKey, string[]>;
  };
  process: { title: string; lead: string; steps: { title: string; text: string }[]; travel: string };
  faq: { title: string; items: { q: string; a: string }[] };
  contact: { title: string; lead: string; formTitle: string; submit: string; photoNote: string };
  legal: { disclaimer: string; updated: string; editor: string; authorization?: string; concept: string };
};

const tr: Texts = {
  whatsappMessage: "Merhaba, siteden yazıyorum. Ücretsiz saç analizi almak istiyorum.",
  nav: {
    items: [
      { slug: "teknikler", label: "Teknikler" },
      { slug: "greft-hesaplayici", label: "Greft hesaplayıcı" },
      { slug: "doktor", label: "Doktor" },
      { slug: "once-sonra", label: "Önce / Sonra" },
      { slug: "surec", label: "Süreç ve seyahat" },
      { slug: "sss", label: "SSS" },
      { slug: "iletisim", label: "İletişim" },
    ],
    cta: "Ücretsiz analiz",
    menu: "Menü",
  },
  statusBar: "Sağlık Bakanlığı yetkili klinik · Belge no: 0000 (örnek)",
  hero: {
    eyebrow: "Şişli, İstanbul · Saç ekimi",
    title: "Önce analiz, sonra plan.",
    text: "Saç çizgini, donör bölgeni ve beklentini birlikte değerlendiriyoruz. Kaç greft gerektiğini ve ne zaman ne olacağını baştan yazıyoruz.",
    cta: "Ücretsiz analiz al",
    secondary: "Greft hesapla",
  },
  facts: [
    { value: "FUE · DHI", label: "Teknikler" },
    { value: "Tek hekim", label: "Planı yapan hekim uygular" },
    { value: "Yazılı plan", label: "İşlemden önce" },
  ],
  techniques: {
    title: "Teknikler",
    lead: "Her kişiye aynı teknik uygun olmaz. Seçim, analizden sonra yapılır.",
    steps: "Adımlar",
    names: {
      fue: {
        name: "FUE",
        text: "Greftler tek tek, çok küçük uçlarla donör bölgeden alınır ve açılan kanallara yerleştirilir.",
        steps: ["Donör bölge hazırlığı", "Greftlerin alınması", "Kanalların açılması", "Greftlerin yerleştirilmesi"],
      },
      dhi: {
        name: "DHI",
        text: "Greftler, özel bir kalemle kanal açılırken aynı anda yerleştirilir.",
        steps: ["Donör bölge hazırlığı", "Greftlerin alınması", "Kalemle yerleştirme", "Yön ve sıklık kontrolü"],
      },
      beard: {
        name: "Sakal ve kaş",
        text: "Sakal ve kaş bölgesinde seyrek alanlar, aynı yöntemlerle doldurulur.",
        steps: ["Bölgenin ve yönün planlanması", "Greftlerin alınması", "Yerleştirme", "Bakım önerileri"],
      },
    },
  },
  calculator: {
    title: "Greft hesaplayıcı",
    lead: "Saç dökülme evreni seç, tahmini greft aralığını gör.",
    stageLabel: "Evre seç",
    stage: "Evre",
    result: "Tahmini greft aralığı",
    none: "Genellikle ekim gerekmez",
    unit: "greft",
    note: "Bu tahmini bir aralıktır, tanı değildir. Kesin sayı, analiz ve muayeneden sonra hekim tarafından belirlenir.",
    cta: "Bu evre için ücretsiz analiz al",
    stageNames: ["Dökülme yok", "Hafif geri çekilme", "Köşelerde açılma", "Belirgin açılma", "Orta bölgeye yayılma", "Geniş alan", "İleri evre"],
  },
  doctor: {
    title: "Doktor",
    lead: "Analizi yapan hekim, işlemi de yapar.",
    name: "Dr. Emre Sönmez",
    role: "Saç ekimi hekimi",
    text: "Saç ekimi alanında çalışır. İlk analizden son kontrole kadar süreci kendisi yürütür.",
    note: "Örnek profil. Gerçek klinikte doktor fotoğrafı, diploma ve sicil bilgileri eklenir.",
    facts: ["Analizi yapan hekim işlemi de yapar", "Her hastaya yazılı plan", "Kontrol randevuları baştan planlanır"],
  },
  beforeAfter: {
    title: "Önce / Sonra",
    lead: "Her görselin yanında işlem tarihi ve fotoğraf tarihi yazılır. Görseller filtresiz ve rötuşsuzdur.",
    before: "Önce",
    after: "Sonra",
    procedureDate: "İşlem tarihi",
    photoDate: "Fotoğraf tarihi",
    placeholder: "Örnek yerleşim. Bu bir hasta görseli değildir; gerçek görseller klinikten alınır.",
    items: [{ title: "Saç çizgisi (örnek yerleşim)", procedureDate: "2026-02-10", photoDate: "2026-11-12" }],
  },
  process: {
    title: "Süreç ve seyahat",
    lead: "Yurt dışından gelenler için uçmadan önce başlayıp dönüşten sonra da süren bir süreç.",
    steps: [
      { title: "Uçmadan önce", text: "Formu doldur, saç fotoğraflarını WhatsApp'tan gönder. Ön analiz yapılır." },
      { title: "1. gün", text: "Karşılama, muayene ve yazılı planın konuşulması." },
      { title: "İşlem", text: "Plana göre ekim yapılır. Gün sayısı baştan paylaşılır." },
      { title: "Kontrol", text: "Dönmeden önce ilk kontrol ve bakım talimatları." },
      { title: "Uzaktan takip", text: "Döndükten sonra iyileşme dönemi mesajla takip edilir." },
    ],
    travel: "Otel ve transfer için yönlendirme yapabiliriz. Kapsam kliniğe göre değişir.",
  },
  faq: {
    title: "Sık sorulan sorular",
    items: [
      { q: "Ekim acı verir mi?", a: "İşlem öncesinde yerel uyuşturma yapılır. Rahatsızlık hissi kişiye göre değişir." },
      { q: "Sonuçları ne zaman görürüm?", a: "Saç gelişimi zaman alır ve kişiden kişiye değişir. Süreci planında yazılı olarak paylaşırız." },
      { q: "Kaç greft gerekeceğini nasıl öğrenirim?", a: "Greft hesaplayıcı tahmini bir aralık verir. Kesin sayı, analizden sonra hekim tarafından belirlenir." },
      { q: "Yurt dışından gelebilir miyim?", a: "Evet. Süreç ve seyahat sayfasında uçmadan önce ve sonra neler olduğunu anlatıyoruz." },
      { q: "Sonuç herkeste aynı olur mu?", a: "Hayır. Sonuçlar kişiden kişiye değişir." },
    ],
  },
  contact: {
    title: "İletişim",
    lead: "Formu doldur ya da WhatsApp'tan yaz. Saç fotoğraflarını WhatsApp üzerinden gönderebilirsin.",
    formTitle: "Ücretsiz analiz talebi",
    submit: "Talep gönder",
    photoNote: "Ön, üst ve yan açıdan çekilmiş fotoğrafları WhatsApp'tan göndermen analizi hızlandırır.",
  },
  legal: {
    disclaimer: "Sonuçlar kişiden kişiye değişir. Bu sitedeki bilgiler tanı veya tedavi yerine geçmez; muayene için klinikle iletişime geç.",
    updated: "Son güncelleme: 15 Kasım 2026",
    editor: "İçerik editörü iletişim: info@norvia-hair.example",
    concept: "Norvia Hair Clinic bir konsept çalışmadır. İsim, adres ve rakamlar örnektir.",
  },
};

const en: Texts = {
  whatsappMessage: "Hello, I am writing from your website. I would like a free hair analysis.",
  nav: {
    items: [
      { slug: "teknikler", label: "Techniques" },
      { slug: "greft-hesaplayici", label: "Graft calculator" },
      { slug: "doktor", label: "Doctor" },
      { slug: "once-sonra", label: "Before / After" },
      { slug: "paketler", label: "Packages" },
      { slug: "surec", label: "Process & travel" },
      { slug: "sss", label: "FAQ" },
      { slug: "iletisim", label: "Contact" },
    ],
    cta: "Free analysis",
    menu: "Menu",
  },
  statusBar: "HealthTürkiye authorised clinic · Certificate no: 0000 (example)",
  hero: {
    eyebrow: "Şişli, Istanbul · Hair transplant",
    title: "Analysis first, then a plan.",
    text: "We assess your hairline, your donor area and what you expect, together. We write down how many grafts you need and what happens when, before anything starts.",
    cta: "Get a free analysis",
    secondary: "Calculate grafts",
  },
  facts: [
    { value: "FUE · DHI", label: "Techniques" },
    { value: "One doctor", label: "The planner is the surgeon" },
    { value: "Written plan", label: "Before the procedure" },
  ],
  techniques: {
    title: "Techniques",
    lead: "The same technique does not suit everyone. The choice is made after the analysis.",
    steps: "Steps",
    names: {
      fue: {
        name: "FUE",
        text: "Grafts are taken one by one with very small punches from the donor area and placed in the channels that are opened.",
        steps: ["Donor area preparation", "Taking the grafts", "Opening the channels", "Placing the grafts"],
      },
      dhi: {
        name: "DHI",
        text: "Grafts are placed with a special pen at the same moment as the channel is opened.",
        steps: ["Donor area preparation", "Taking the grafts", "Placing with the pen", "Checking direction and density"],
      },
      beard: {
        name: "Beard and eyebrow",
        text: "Thin areas of the beard and eyebrow are filled using the same methods.",
        steps: ["Planning the area and direction", "Taking the grafts", "Placement", "Aftercare advice"],
      },
    },
  },
  calculator: {
    title: "Graft calculator",
    lead: "Pick your stage of hair loss to see an estimated graft range.",
    stageLabel: "Choose a stage",
    stage: "Stage",
    result: "Estimated graft range",
    none: "A transplant is usually not needed",
    unit: "grafts",
    note: "This is an estimated range, not a diagnosis. The exact number is set by the doctor after analysis and examination.",
    cta: "Get a free analysis for this stage",
    stageNames: ["No loss", "Slight recession", "Receding corners", "Clear recession", "Spreading to the mid-scalp", "Large area", "Advanced stage"],
  },
  doctor: {
    title: "Doctor",
    lead: "The doctor who does your analysis also does your procedure.",
    name: "Dr. Emre Sönmez",
    role: "Hair transplant doctor",
    text: "He works in hair transplantation. He leads your process himself, from the first analysis to the final check.",
    note: "Sample profile. A real clinic adds the doctor's photo, diploma and registration details.",
    facts: ["The doctor who analyses also operates", "A written plan for every patient", "Check-ups are planned up front"],
  },
  beforeAfter: {
    title: "Before / After",
    lead: "Every image shows the treatment date and the photo date. Images are unfiltered and unretouched.",
    before: "Before",
    after: "After",
    procedureDate: "Treatment date",
    photoDate: "Photo date",
    placeholder: "Sample layout. This is not a patient image; real images come from the clinic.",
    items: [{ title: "Hairline (sample layout)", procedureDate: "2026-02-10", photoDate: "2026-11-12" }],
  },
  packages: {
    title: "Packages",
    lead: "Three levels, from the procedure alone to a fully organised stay.",
    from: "Starting price",
    note: "Example figures for this concept. Final plans and prices are given after analysis.",
    popular: "Most chosen",
    names: { standard: "Standard", premium: "Premium", vip: "VIP" },
    prices: { standard: "from €2,200", premium: "from €3,000", vip: "from €4,200" },
    includes: {
      standard: ["Analysis and written plan", "The procedure (FUE or DHI)", "Airport transfer", "Aftercare kit"],
      premium: ["Everything in Standard", "3 nights in a partner hotel", "Hotel–clinic transfers", "Check-up before you fly home"],
      vip: ["Everything in Premium", "5 nights in a superior hotel", "A dedicated coordinator", "Extended remote follow-up"],
    },
  },
  process: {
    title: "Process & travel",
    lead: "A process that starts before you fly and continues after you return.",
    steps: [
      { title: "Before you fly", text: "Fill in the form and send your hair photos on WhatsApp. We do a first analysis." },
      { title: "Day 1", text: "Welcome, examination and a talk through the written plan." },
      { title: "Procedure", text: "The transplant follows the plan. The number of days is shared up front." },
      { title: "Check-up", text: "A first check and aftercare instructions before you travel home." },
      { title: "Remote follow-up", text: "After you return, we follow your recovery by message." },
    ],
    travel: "We can point you to hotels and transfers. What is included depends on the clinic.",
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      { q: "Does the procedure hurt?", a: "Local anaesthetic is used first. How it feels varies from person to person." },
      { q: "When will I see results?", a: "Hair growth takes time and varies from person to person. We share the timeline in your written plan." },
      { q: "How do I find out how many grafts I need?", a: "The graft calculator gives an estimated range. The exact number is set by the doctor after analysis." },
      { q: "Can I travel from abroad?", a: "Yes. The process page explains what happens before and after you fly." },
      { q: "Will the result be the same for everyone?", a: "No. Results vary from person to person." },
    ],
  },
  contact: {
    title: "Contact",
    lead: "Fill in the form or write on WhatsApp. You can send your hair photos on WhatsApp.",
    formTitle: "Free analysis request",
    submit: "Send request",
    photoNote: "Sending photos from the front, top and side on WhatsApp makes the analysis faster.",
  },
  legal: {
    disclaimer: "Results vary from person to person. Information on this site does not replace diagnosis or treatment; contact the clinic for an examination.",
    updated: "Last updated: 15 November 2026",
    editor: "Content editor contact: info@norvia-hair.example",
    authorization: "HealthTürkiye authorisation certificate no: 0000 (example)",
    concept: "Norvia Hair Clinic is a concept work. The name, address and figures are examples.",
  },
};

export const content: Record<Locale, Texts> = { tr, en };
