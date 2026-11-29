// Aksa Hair: veri ve tüm metinler. KONSEPT ÇALIŞMA, her bilgi örnektir.
// Yasal kurallar: Türkçe sürümde fiyat, kampanya ve hasta yorumu yok (paketler yalnızca EN);
// gerçek vaka önce/sonra görsellerinde işlem ve çekim tarihi şart, filtre/rötuş yok;
// sonuçlar kişiden kişiye değişir uyarısı, son güncelleme ve editör iletişimi; yabancı dilde yetki bilgisi.
// Yapay zekâ konsept vaka görselleri yalnızca demo yerleşimi içindir ve gerçek klinik sonucu olmadığı
// kart üzerinde açıklanır. Gerçek vakalarda aynı kişiye ait, izinli fotoğraflar ve gerçek tarihler gerekir.
import type { Locale } from "@/kit/locales";

export type PackageKey = "start" | "plus";

export type Texts = {
  whatsappMessage: string;
  photoMessage: string;
  nav: { items: { slug: string; label: string }[]; cta: string; menu: string };
  hero: { eyebrow: string; title: string; text: string };
  highlights: { eyebrow: string; title: string; lead: string; items: { title: string; text: string; slug: string; number: string }[] };
  methods: { title: string; lead: string; notice: string; items: { name: string; title: string; text: string; points: string[] }[] };
  clinic: { title: string; lead: string; items: { title: string; text: string }[]; note: string };
  faq: { title: string; lead: string; items: { question: string; answer: string }[] };
  assess: { title: string; lead: string; submit: string };
  steps: { title: string; lead: string; items: { title: string; text: string }[] };
  photos: {
    title: string;
    lead: string;
    angles: { title: string; text: string; view: "front" | "top" | "side" }[];
    cta: string;
    tips: string[];
  };
  beforeAfter: {
    title: string;
    lead: string;
    before: string;
    after: string;
    procedureDate: string;
    photoDate: string;
    placeholder: string;
    items: { title: string; procedureDate: string; photoDate: string; beforeSrc?: string; afterSrc?: string }[];
  };
  packages?: {
    title: string;
    lead: string;
    from: string;
    note: string;
    names: Record<PackageKey, string>;
    prices: Record<PackageKey, string>;
    includes: Record<PackageKey, string[]>;
  };
  contact: { title: string; lead: string };
  legal: { disclaimer: string; updated: string; editor: string; authorization?: string; concept: string };
};

const tr: Texts = {
  whatsappMessage: "Merhaba, siteden yazıyorum. Saç ekimi için ücretsiz değerlendirme almak istiyorum.",
  photoMessage: "Merhaba, saç fotoğraflarımı gönderiyorum (ön, üst ve yan).",
  nav: {
    items: [
      { slug: "yontemler", label: "Teknikler" },
      { slug: "nasil-calisir", label: "Tedavi süreci" },
      { slug: "klinik", label: "Klinik hakkında" },
      { slug: "once-sonra", label: "Öncesi & sonrası" },
      { slug: "sss", label: "Sık sorulanlar" },
      { slug: "iletisim", label: "İletişim" },
    ],
    cta: "Ücretsiz değerlendirme",
    menu: "Menü",
  },
  hero: {
    eyebrow: "Caddebostan, İstanbul · Saç ekimi",
    title: "Üç fotoğraf, bir yazılı plan.",
    text: "Saçının ön, üst ve yan fotoğraflarını gönder. Hekim bakar, ne yapılabileceğini ve ne kadar süreceğini yazılı olarak sana iletir.",
  },
  highlights: {
    eyebrow: "SAÇ EKİMİ REHBERİ",
    title: "Süreç ve yöntemler hakkında kapsamlı bilgi.",
    lead: "İlk değerlendirmeden planlama adımına kadar merak edilenleri inceleyin.",
    items: [
      { number: "01", title: "Saç ekimi teknikleri", text: "FUE ve DHI hakkında görüşmede ele alınabilecek başlıkları inceleyin.", slug: "yontemler" },
      { number: "02", title: "Tedavi süreci", text: "İlk değerlendirmeden planlama adımına kadar süreç hakkında bilgi alın.", slug: "nasil-calisir" },
      { number: "03", title: "Sık sorulan sorular", text: "İlk görüşme ve değerlendirme öncesinde merak edilenleri okuyun.", slug: "sss" },
    ],
  },
  methods: {
    title: "Saç ekimi teknikleri",
    lead: "FUE ve DHI, saç ekimi görüşmelerinde gündeme gelebilecek yöntem başlıklarıdır.",
    notice: "Bu sayfa genel bilgilendirme amaçlı bir demo içeriğidir. Hangi yaklaşımın uygun olacağı ancak yetkili sağlık profesyonelinin kişisel değerlendirmesiyle belirlenebilir.",
    items: [
      { name: "01 / FUE", title: "FUE yöntemi", text: "Görüşmede yöntemin planlaması, kişisel beklentiler ve değerlendirme adımları ele alınır.", points: ["Kişisel ihtiyaçların değerlendirilmesi", "Uygunluk sürecinin açıklanması", "Planın ve sonraki adımların paylaşılması"] },
      { name: "02 / DHI", title: "DHI yöntemi", text: "DHI seçeneği, kişisel değerlendirme ve planlama kapsamında ele alınır.", points: ["Yöntem seçenekleri hakkında bilgilendirme", "Soruların sağlık profesyoneliyle görüşülmesi", "Gerçekçi beklentilerin belirlenmesi"] },
    ],
  },
  clinic: {
    title: "Klinik hakkında",
    lead: "Açık iletişim ve kişiye özel değerlendirme, sağlık hizmeti deneyiminin temelini oluşturur.",
    items: [
      { title: "Kişiye özel değerlendirme", text: "Başvuru sahibinin beklentileri ve soruları ilk görüşmede ele alınır." },
      { title: "Şeffaf bilgilendirme", text: "Değerlendirme, planlama ve sonraki adımlar açık ve anlaşılır biçimde paylaşılır." },
      { title: "Gerçekçi beklentiler", text: "Her kişi farklıdır; kişisel değerlendirme olmadan uygunluk veya sonuç sözü verilmez." },
      { title: "Gizlilik ve veri güvenliği", text: "Fotoğraf ve kişisel bilgilerin kullanımı açık izin ve güvenli süreç gerektirir." },
    ],
    note: "Aksa Hair bu çalışmada konsept markadır. Klinik kadrosu, hizmet kapsamı ve yetki bilgileri gerçek işletme tarafından doğrulanıp yayınlanmalıdır.",
  },
  faq: {
    title: "Sık sorulan sorular",
    lead: "İlk görüşme öncesinde aklına takılabilecek temel sorular.",
    items: [
      { question: "İlk değerlendirme nasıl başlar?", answer: "İletişim formunu doldurabilir, ardından fotoğraf paylaşımının nasıl yapılacağı konusunda klinikten bilgi alabilirsin." },
      { question: "Hangi yöntemin bana uygun olduğunu nasıl öğrenirim?", answer: "Yöntem ve uygunluk kişisel değerlendirme gerektirir. Bu demo sayfasındaki bilgiler kişiye özel tıbbi öneri değildir." },
      { question: "Fotoğraflarım nerede kullanılır?", answer: "Fotoğraflar özel nitelikli kişisel veri içerebilir. Kullanım amacı, saklama ve paylaşım koşulları klinik tarafından açıkça belirtilmeli ve izin süreci işletilmelidir." },
      { question: "Sonuç ne zaman belli olur?", answer: "Sonuç ve zaman çizelgesi kişiye göre değişebilir. Bu konuda yalnızca değerlendirme yapan sağlık profesyonelinden bilgi alınmalıdır." },
    ],
  },
  assess: {
    title: "Ücretsiz değerlendirme",
    lead: "Önce formu doldur, sonra fotoğraflarını WhatsApp'tan gönder.",
    submit: "Değerlendirme iste",
  },
  steps: {
    title: "Tedavi süreci",
    lead: "Beş adım. Her adımda ne olacağını önceden biliyorsun.",
    items: [
      { title: "Formu doldur", text: "Adını, telefonunu ve beklentini yaz. Bu, ilk adımdır." },
      { title: "Fotoğraflarını gönder", text: "Ön, üst ve yan açıdan üç fotoğraf. Rehberde nasıl çekeceğin gösteriliyor." },
      { title: "Hekim değerlendirir", text: "Fotoğraflara bakan hekim, yazılı bir ön değerlendirme hazırlar." },
      { title: "Planı konuşuruz", text: "Telefonda ya da yüz yüze, planı birlikte gözden geçirir, sorularını yanıtlarız." },
      { title: "Randevu ve işlem", text: "Karar verirsen, tarih ve işlem günleri baştan paylaşılır." },
    ],
  },
  photos: {
    title: "Fotoğraf rehberi",
    lead: "İyi bir değerlendirme için üç açıdan fotoğraf yeterli. Telefonla, gün ışığında, saçlar kuru ve düz çekilsin.",
    angles: [
      { title: "Önden", text: "Doğrudan kameraya bak, saç çizgin tam görünsün.", view: "front" },
      { title: "Üstten", text: "Telefonu başının üstüne tut, tepe ve ortası görünsün.", view: "top" },
      { title: "Yandan", text: "Profilden, kulak ve şakak bölgesi görünsün.", view: "side" },
    ],
    cta: "Fotoğraflarımı WhatsApp'tan gönder",
    tips: ["Şapka, bandana ve jöle olmasın", "Gün ışığı ya da beyaz ışık kullan", "Filtre ve düzenleme kullanma"],
  },
  beforeAfter: {
    title: "Önce / Sonra",
    lead: "İki konsept vaka çifti, önce/sonra alanının gerçek fotoğraflarla nasıl görüneceğini gösterir.",
    before: "Önce",
    after: "Sonra",
    procedureDate: "İşlem tarihi",
    photoDate: "Fotoğraf tarihi",
    placeholder: "Yapay zekâ konsept görseli; gerçek hasta veya klinik sonucu değildir.",
    items: [
      { title: "Konsept örnek 01", beforeSrc: "/img/aksa-case-01-before.webp", afterSrc: "/img/aksa-case-01-after.webp", procedureDate: "", photoDate: "" },
      { title: "Konsept örnek 02", beforeSrc: "/img/aksa-case-02-before.webp", afterSrc: "/img/aksa-case-02-after.webp", procedureDate: "", photoDate: "" },
    ],
  },
  contact: { title: "İletişim", lead: "Adres, saatler ve yol tarifi." },
  legal: {
    disclaimer: "Sonuçlar kişiden kişiye değişir. Bu sitedeki bilgiler tanı veya tedavi yerine geçmez; muayene için klinikle iletişime geç.",
    updated: "Son güncelleme: 15 Kasım 2026",
    editor: "İçerik editörü iletişim: hello@aksa-hair.example",
    concept: "Aksa Hair bir konsept çalışmadır. İsim, adres ve rakamlar örnektir.",
  },
};

const en: Texts = {
  whatsappMessage: "Hello, I am writing from your website. I would like a free assessment for a hair transplant.",
  photoMessage: "Hello, I am sending my hair photos (front, top and side).",
  nav: {
    items: [
      { slug: "yontemler", label: "Techniques" },
      { slug: "nasil-calisir", label: "Treatment journey" },
      { slug: "klinik", label: "About the clinic" },
      { slug: "once-sonra", label: "Before / After" },
      { slug: "sss", label: "FAQ" },
      { slug: "paketler", label: "Packages" },
      { slug: "iletisim", label: "Contact" },
    ],
    cta: "Free assessment",
    menu: "Menu",
  },
  hero: {
    eyebrow: "Caddebostan, Istanbul · Hair transplant",
    title: "Three photos, one written plan.",
    text: "Send photos of your hair from the front, top and side. The doctor takes a look and sends you what can be done and how long it takes, in writing.",
  },
  highlights: {
    eyebrow: "HAIR RESTORATION GUIDE",
    title: "Clear information on methods and care.",
    lead: "Explore what to expect, from initial assessment through treatment planning.",
    items: [
      { number: "01", title: "Hair restoration techniques", text: "Review topics about FUE and DHI that may be covered at consultation.", slug: "yontemler" },
      { number: "02", title: "Treatment journey", text: "Learn about the process from initial assessment to planning.", slug: "nasil-calisir" },
      { number: "03", title: "Frequently asked questions", text: "Find answers to common questions before your first consultation.", slug: "sss" },
    ],
  },
  methods: {
    title: "Hair restoration techniques",
    lead: "FUE and DHI are method topics that may come up during a hair transplant consultation.",
    notice: "This is general concept information. A suitable approach can only be determined through an individual assessment by a qualified health professional.",
    items: [
      { name: "01 / FUE", title: "FUE technique", text: "Consultations may cover planning, personal expectations and assessment steps.", points: ["Reviewing individual needs", "Explaining the suitability assessment", "Sharing the plan and next steps"] },
      { name: "02 / DHI", title: "DHI technique", text: "The DHI option is considered as part of an individual assessment and planning discussion.", points: ["Information about method options", "Reviewing questions with a health professional", "Setting realistic expectations"] },
    ],
  },
  clinic: {
    title: "About the clinic",
    lead: "Clear communication and individual assessment are central to a considered care experience.",
    items: [
      { title: "Individual assessment", text: "Expectations and questions are addressed during the initial consultation." },
      { title: "Transparent information", text: "Assessment, planning and next steps are explained in clear language." },
      { title: "Realistic expectations", text: "Every person is different; suitability or results are not promised without individual assessment." },
      { title: "Privacy and data security", text: "Photos and personal information require clear permission and a secure process." },
    ],
    note: "Aksa Hair is a concept brand in this work. Clinic staff, service details and authorisation must be verified and supplied by the real business.",
  },
  faq: {
    title: "Frequently asked questions",
    lead: "A few useful answers before your first consultation.",
    items: [
      { question: "How does the first assessment start?", answer: "You can complete the contact form, then ask the clinic how to share photos if needed." },
      { question: "How do I know which method is right for me?", answer: "Method and suitability require an individual assessment. This demo page is not personal medical advice." },
      { question: "How will my photos be used?", answer: "Photos may contain sensitive personal data. The clinic should clearly explain purpose, storage and sharing, and follow its permission process." },
      { question: "When will results be clear?", answer: "Outcomes and timelines can vary. Ask the health professional who assesses you for guidance." },
    ],
  },
  assess: {
    title: "Free assessment",
    lead: "Fill in the form first, then send your photos on WhatsApp.",
    submit: "Request an assessment",
  },
  steps: {
    title: "Treatment journey",
    lead: "Five steps. At each step you know what comes next.",
    items: [
      { title: "Fill in the form", text: "Write your name, phone and what you expect. This is the first step." },
      { title: "Send your photos", text: "Three photos from the front, top and side. The guide shows how to take them." },
      { title: "The doctor assesses", text: "The doctor who looks at your photos prepares a written first assessment." },
      { title: "We talk it through", text: "By phone or in person, we go over the plan together and answer your questions." },
      { title: "Appointment and procedure", text: "If you decide to go ahead, the dates and procedure days are shared up front." },
    ],
  },
  photos: {
    title: "Photo guide",
    lead: "Three angles are enough for a good assessment. Use your phone, in daylight, with dry, flat hair.",
    angles: [
      { title: "Front", text: "Look straight at the camera and keep your hairline fully visible.", view: "front" },
      { title: "Top", text: "Hold the phone above your head so the crown and mid-scalp show.", view: "top" },
      { title: "Side", text: "In profile, showing the ear and temple area.", view: "side" },
    ],
    cta: "Send my photos on WhatsApp",
    tips: ["No hats, bandanas or styling gel", "Use daylight or white light", "No filters or editing"],
  },
  beforeAfter: {
    title: "Before / After",
    lead: "Two concept case pairs show how the before/after section can look with real photos.",
    before: "Before",
    after: "After",
    procedureDate: "Treatment date",
    photoDate: "Photo date",
    placeholder: "AI-generated concept visual; not a real patient or clinical result.",
    items: [
      { title: "Concept example 01", beforeSrc: "/img/aksa-case-01-before.webp", afterSrc: "/img/aksa-case-01-after.webp", procedureDate: "", photoDate: "" },
      { title: "Concept example 02", beforeSrc: "/img/aksa-case-02-before.webp", afterSrc: "/img/aksa-case-02-after.webp", procedureDate: "", photoDate: "" },
    ],
  },
  packages: {
    title: "Packages",
    lead: "Two levels: the procedure alone, or a fully organised stay.",
    from: "Starting price",
    note: "Example figures for this concept. Final plans and prices are given after assessment.",
    names: { start: "Start", plus: "Plus" },
    prices: { start: "from €2,000", plus: "from €2,900" },
    includes: {
      start: ["Assessment and written plan", "The procedure", "Airport transfer", "Aftercare kit"],
      plus: ["Everything in Start", "3 nights in a partner hotel", "Hotel–clinic transfers", "Extended remote follow-up"],
    },
  },
  contact: { title: "Contact", lead: "Address, opening hours and directions." },
  legal: {
    disclaimer: "Results vary from person to person. Information on this site does not replace diagnosis or treatment; contact the clinic for an examination.",
    updated: "Last updated: 15 November 2026",
    editor: "Content editor contact: hello@aksa-hair.example",
    authorization: "HealthTürkiye authorisation certificate no: 0000 (example)",
    concept: "Aksa Hair is a concept work. The name, address and figures are examples.",
  },
};

export const content: Record<Locale, Texts> = { tr, en };
