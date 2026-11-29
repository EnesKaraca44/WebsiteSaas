// Noir Dental Studio: veri ve tüm metinler. KONSEPT ÇALIŞMA, her bilgi örnektir.
// Yasal kurallar (plan, bölüm 9): Türkçe sürümde fiyat, kampanya ve hasta yorumu yok (paketler sadece EN);
// önce/sonra için işlem ve çekim tarihi şart; "sonuçlar kişiden kişiye değişir"; son güncelleme + editör iletişimi;
// yabancı dilde yetki belgesi bilgisi; yapay zekâ ile sahte hasta/doktor/sonuç görseli yok.
import type { Locale } from "@/kit/locales";

export type PackageKey = "essential" | "signature";
export type TreatmentSlug = "gulus-tasarimi" | "implant" | "estetik-dolgu" | "beyazlatma";

export type Texts = {
  whatsappMessage: string;
  nav: { items: { slug: string; label: string }[]; cta: string; menu: string };
  hero: { eyebrow: string; title: string; text: string; cta: string };
  chapters: { n: string; title: string; text: string }[];
  treatments: {
    title: string;
    lead: string;
    items: { slug: TreatmentSlug; title: string; text: string }[];
    details: Record<TreatmentSlug, { introduction: string; sections: { title: string; text: string }[] }>;
  };
  about: { title: string; lead: string; points: { title: string; text: string }[]; note: string };
  faq: { title: string; lead: string; items: { question: string; answer: string }[]; cta: string };
  studio: { title: string; lead: string; rooms: { title: string; text: string }[]; note: string };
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
    names: Record<PackageKey, string>;
    prices: Record<PackageKey, string>;
    includes: Record<PackageKey, string[]>;
  };
  contact: { title: string; lead: string; formTitle: string; submit: string };
  legal: { disclaimer: string; updated: string; editor: string; authorization?: string; concept: string };
};

const tr: Texts = {
  whatsappMessage: "Merhaba, siteden yazıyorum. Noir Dental Studio için randevu almak istiyorum.",
  nav: {
    items: [
      { slug: "tedaviler", label: "Tedaviler" },
      { slug: "hakkimizda", label: "Hakkımızda" },
      { slug: "studyo", label: "Stüdyo" },
      { slug: "once-sonra", label: "Önce / Sonra" },
      { slug: "sss", label: "Sık Sorulanlar" },
      { slug: "iletisim", label: "İletişim" },
    ],
    cta: "Randevu",
    menu: "Menü",
  },
  hero: {
    eyebrow: "Nişantaşı, İstanbul · Diş hekimliği stüdyosu",
    title: "Sessiz, ışıklı, titiz.",
    text: "Randevulu çalışan küçük bir stüdyo. Her hasta için ayrılmış zaman, yazılı bir plan ve acelesiz bir muayene.",
    cta: "Randevu al",
  },
  chapters: [
    { n: "I", title: "Dinleriz", text: "İlk görüşme muayeneden önce başlar. Ne istediğini, neyi değiştirmek istemediğini dinleriz." },
    { n: "II", title: "Planlarız", text: "Muayene ve görüntüleme sonrası, adım adım ve yazılı bir plan hazırlanır." },
    { n: "III", title: "Uygularız", text: "Planı hazırlayan hekim uygular. Her seans için zaman ve hazırlık baştan bellidir." },
    { n: "IV", title: "Takip ederiz", text: "Tedavi bittiğinde ilişki bitmez. Kontrol randevuları planın parçasıdır." },
  ],
  treatments: {
    title: "Tedaviler",
    lead: "Seçim, muayeneden sonra yapılır. Aşağıdakiler sık uyguladığımız alanlar.",
    items: [
      { slug: "gulus-tasarimi", title: "Gülüş tasarımı", text: "Dişlerin şekil, boy ve renginin birlikte planlanması." },
      { slug: "implant", title: "İmplant", text: "Eksik dişler için değerlendirme ve tedavi planlaması." },
      { slug: "estetik-dolgu", title: "Estetik dolgu", text: "Diş renginde dolgu seçeneklerinin değerlendirilmesi." },
      { slug: "beyazlatma", title: "Beyazlatma", text: "Diş rengindeki değişimler için hekim değerlendirmesi." },
    ],
    details: {
      "gulus-tasarimi": {
        introduction: "Gülüş tasarımı, farklı estetik beklentilerin ve ağız sağlığının birlikte ele alındığı bir danışma sürecidir. Uygun seçenekler muayene sonrasında hekimle değerlendirilir.",
        sections: [
          { title: "Beklentileri konuşma", text: "İlk görüşmede nelerin değişmesini istediğiniz, nelerin korunmasının önemli olduğu konuşulur." },
          { title: "Ağız sağlığını değerlendirme", text: "Uygulamadan önce ağız ve diş sağlığı muayene edilir. Gerekli görülen ek değerlendirmeleri hekim belirler." },
          { title: "Kişiye özel plan", text: "Seçenekler, planlanan adımlar ve sınırlamalar anlaşılır biçimde paylaşılır. Herhangi bir uygulama, muayene sonrası değerlendirilir." },
        ],
      },
      implant: {
        introduction: "İmplant başvurularında ilk adım, ağız ve diş sağlığının hekim tarafından değerlendirilmesidir. Uygunluk ve seçenekler kişiye göre değişebilir.",
        sections: [
          { title: "İlk görüşme", text: "Sağlık geçmişiniz, beklentileriniz ve varsa önceki tetkikleriniz hekimle paylaşılır." },
          { title: "Muayene ve değerlendirme", text: "Gerekli görülen muayene ve görüntülemeler sonrasında seçenekler hekim tarafından değerlendirilir." },
          { title: "Tedavi yol haritası", text: "Uygun görülen seçenek, aşamalar, zamanlama ve takip planı uygulama öncesinde sizinle konuşulur." },
        ],
      },
      "estetik-dolgu": {
        introduction: "Diş renginde dolgu uygulamalarına ilişkin seçenekler, dişin durumu ve kişinin ihtiyacı muayene edildikten sonra ele alınır.",
        sections: [
          { title: "İhtiyacı anlama", text: "Başvuru nedeni ve beklentileriniz dinlenir; muayenede ilgili diş ve çevre dokular değerlendirilir." },
          { title: "Seçenekleri değerlendirme", text: "Uygun görülen onarım seçenekleri, kapsamı ve takip ihtiyacı hakkında hekim bilgi verir." },
          { title: "Planı netleştirme", text: "İşlemin kapsamı ve randevu planı, sorularınız yanıtlandıktan sonra birlikte netleştirilir." },
        ],
      },
      beyazlatma: {
        introduction: "Diş rengi ve beyazlatma talebi, öncelikle hekim muayenesiyle değerlendirilir. Her başvuru için aynı uygulama uygun olmayabilir.",
        sections: [
          { title: "Renk beklentisini konuşma", text: "İlk görüşmede beklentileriniz ve diş rengindeki değişime ilişkin sorularınız ele alınır." },
          { title: "Ağız sağlığı muayenesi", text: "Uygulama seçeneği, ağız ve diş sağlığı değerlendirildikten sonra hekim tarafından belirlenir." },
          { title: "Bilgilendirme ve takip", text: "Uygun görülen yöntem, süreç ve bakım hakkında bilgi verilir. Kişisel sonuçlar farklılık gösterebilir." },
        ],
      },
    },
  },
  about: {
    title: "Hakkımızda",
    lead: "İyi bir diş hekimliği deneyimi; dikkatle dinlemek, seçenekleri açıkça konuşmak ve her adımı özenle planlamakla başlar.",
    points: [
      { title: "Önce sizi dinleriz", text: "İlk görüşmede beklentilerinizi ve sorularınızı anlamaya zaman ayırırız." },
      { title: "Birlikte değerlendiririz", text: "Muayene sonrasında seçenekleri, süreci ve olası sınırları anlaşılır şekilde konuşuruz." },
      { title: "Planı açıkça paylaşırız", text: "Size uygun görülen adımları ve takip zamanlarını tedavi başlamadan önce netleştiririz." },
    ],
    note: "Bu sayfa konsept demo içeriğidir. Gerçek klinik bilgileri, ekip tanıtımı ve çalışma yaklaşımı klinik tarafından doğrulanıp eklenmelidir.",
  },
  faq: {
    title: "Sık Sorulan Sorular",
    lead: "Randevu ve ilk görüşme hakkında kısa bilgiler. Kişisel değerlendirme için klinikle iletişime geçebilirsiniz.",
    items: [
      { question: "İlk randevuda neler konuşulur?", answer: "İhtiyaçlarınız ve beklentileriniz dinlenir; muayene ve gerekli görülürse görüntüleme sonrasında size uygun seçenekler değerlendirilir." },
      { question: "Tedavi planı ve ücret nasıl belirlenir?", answer: "Plan, muayene bulgularına göre kişiye özel hazırlanır. Uygulama ve ücret bilgisi, seçenekler sizinle paylaşılıp onayınız alındıktan sonra netleştirilir." },
      { question: "İlk randevuda tedaviye başlanır mı?", answer: "Her zaman değil. Önce muayene ve değerlendirme yapılır; tedavinin zamanı ve adımları ihtiyaçlarınıza göre birlikte planlanır." },
      { question: "Randevuyu nasıl oluşturabilirim?", answer: "İletişim sayfasındaki formu doldurabilir veya WhatsApp üzerinden talep iletebilirsiniz. Ekip uygun zaman için sizinle iletişime geçer." },
      { question: "Başka bir klinikte çekilmiş görüntülerim varsa getirmeli miyim?", answer: "Varsa önceki tetkiklerinizi ve kullandığınız ilaçlara dair bilgileri ilk görüşmede paylaşabilirsiniz. Hangi değerlendirmelerin gerekli olduğuna hekim karar verir." },
    ],
    cta: "Aklınızdaki soruyu bize iletin.",
  },
  studio: {
    title: "Stüdyo",
    lead: "Küçük, sessiz ve her ayrıntısı düşünülmüş bir mekân.",
    rooms: [
      { title: "Karşılama salonu", text: "Bekleme değil, oturma odası. Kahve ve sessizlik." },
      { title: "Muayene odası", text: "Doğal ışığa yakın, ekipmanları gizlenmiş oda." },
      { title: "Dinlenme alanı", text: "İşlem sonrası kısa bir mola için ayrı bir köşe." },
    ],
    note: "Bu sayfadaki mekân görselleri konsept çalışma için yapay zekâ ile üretilmiştir; gerçek kliniğin fotoğrafları değildir.",
  },
  beforeAfter: {
    title: "Önce / Sonra",
    lead: "Bu sayfa, vaka görsellerinin sitede nasıl sunulabileceğini gösteren bir taslaktır. Demo sürümünde hasta görseli bulunmaz.",
    before: "Önce",
    after: "Sonra",
    procedureDate: "İşlem tarihi",
    photoDate: "Fotoğraf tarihi",
    placeholder: "“Önce” sararmış ve düzensiz, “Sonra” bakımlı ve doğal beyaz dişlerden oluşan 3D konsept modelleridir; gerçek hasta veya tedavi sonucu değildir.",
    items: [{ title: "Vaka sunum şablonu", procedureDate: "", photoDate: "" }],
  },
  contact: { title: "İletişim", lead: "Formu doldur ya da WhatsApp'tan yaz. Randevu, muayene içindir.", formTitle: "Randevu talebi", submit: "Talep gönder" },
  legal: {
    disclaimer: "Sonuçlar kişiden kişiye değişir. Bu sitedeki bilgiler tanı veya tedavi yerine geçmez; muayene için klinikle iletişime geç.",
    updated: "Son güncelleme: 15 Kasım 2026",
    editor: "İçerik editörü iletişim: hello@noir-dental.example",
    concept: "Noir Dental Studio bir konsept çalışmadır. İsim, adres ve rakamlar örnektir.",
  },
};

const en: Texts = {
  whatsappMessage: "Hello, I am writing from your website. I would like to book at Noir Dental Studio.",
  nav: {
    items: [
      { slug: "tedaviler", label: "Treatments" },
      { slug: "hakkimizda", label: "About" },
      { slug: "studyo", label: "The studio" },
      { slug: "once-sonra", label: "Before / After" },
      { slug: "sss", label: "FAQs" },
      { slug: "paketler", label: "Packages" },
      { slug: "iletisim", label: "Contact" },
    ],
    cta: "Book",
    menu: "Menu",
  },
  hero: {
    eyebrow: "Nişantaşı, Istanbul · A dental studio",
    title: "Quiet, lit, meticulous.",
    text: "A small studio that works by appointment. Time set aside for each patient, a written plan and an unhurried examination.",
    cta: "Book a visit",
  },
  chapters: [
    { n: "I", title: "We listen", text: "The first conversation begins before the examination. We listen to what you want, and what you do not want to change." },
    { n: "II", title: "We plan", text: "After the examination and imaging, a step-by-step written plan is prepared." },
    { n: "III", title: "We treat", text: "The doctor who made the plan carries it out. The time and preparation for each session are set up front." },
    { n: "IV", title: "We follow up", text: "When treatment ends, the relationship does not. Check-ups are part of the plan." },
  ],
  treatments: {
    title: "Treatments",
    lead: "The choice is made after the examination. These are the areas we work in most.",
    items: [
      { slug: "gulus-tasarimi", title: "Smile design", text: "Planning tooth shape, size and colour as part of an individual assessment." },
      { slug: "implant", title: "Implants", text: "Assessment and treatment planning for missing teeth." },
      { slug: "estetik-dolgu", title: "Tooth-coloured fillings", text: "Reviewing tooth-coloured filling options for a specific tooth." },
      { slug: "beyazlatma", title: "Whitening", text: "A dentist’s assessment for changes in tooth colour." },
    ],
    details: {
      "gulus-tasarimi": {
        introduction: "Smile design is a consultation that considers aesthetic expectations alongside oral health. Suitable options are discussed with a dentist after an examination.",
        sections: [
          { title: "Discussing expectations", text: "The first conversation covers what you would like to change and what matters to preserve." },
          { title: "Assessing oral health", text: "Oral health is examined before considering treatment. The dentist decides whether any further assessment is needed." },
          { title: "An individual plan", text: "Options, proposed steps and limitations are explained clearly. Any treatment is considered after an examination." },
        ],
      },
      implant: {
        introduction: "The first step for implant enquiries is an assessment of oral health by a dentist. Suitability and options can vary from person to person.",
        sections: [
          { title: "First conversation", text: "Your health history, expectations and any previous assessments can be discussed with the dentist." },
          { title: "Examination and assessment", text: "After any examination and imaging considered necessary, the dentist reviews suitable options." },
          { title: "A treatment roadmap", text: "Options, stages, timing and follow-up are discussed with you before any treatment begins." },
        ],
      },
      "estetik-dolgu": {
        introduction: "Options for tooth-coloured fillings are considered after a dentist examines the tooth and understands your needs.",
        sections: [
          { title: "Understanding your needs", text: "The reason for your visit and expectations are discussed; the dentist examines the tooth and surrounding area." },
          { title: "Reviewing options", text: "The dentist explains suitable repair options, their scope and any follow-up needs." },
          { title: "Agreeing the plan", text: "The scope of care and appointment plan are clarified together after your questions are answered." },
        ],
      },
      beyazlatma: {
        introduction: "A request about tooth colour or whitening starts with a dental examination. The same approach may not suit every person.",
        sections: [
          { title: "Discussing expectations", text: "Your expectations and questions about changes in tooth colour are covered at the first visit." },
          { title: "Oral health assessment", text: "A dentist determines suitable options after assessing your oral health." },
          { title: "Information and follow-up", text: "The dentist explains any suitable method, process and care. Individual results may vary." },
        ],
      },
    },
  },
  about: {
    title: "About us",
    lead: "A considered dental experience starts with listening carefully, discussing options clearly and planning each step with care.",
    points: [
      { title: "We listen first", text: "The first conversation makes room for your expectations, concerns and questions." },
      { title: "We assess together", text: "After an examination, we explain suitable options, the process and its possible limits in clear language." },
      { title: "We share the plan", text: "Recommended steps and follow-up timings are discussed with you before treatment begins." },
    ],
    note: "This is concept demo content. Real clinic details, team introductions and practice information should be reviewed and supplied by the clinic.",
  },
  faq: {
    title: "Frequently Asked Questions",
    lead: "A few notes about appointments and your first visit. Contact the clinic for an individual assessment.",
    items: [
      { question: "What happens at the first appointment?", answer: "The team listens to your needs and expectations. Suitable options are discussed after an examination and, if needed, imaging." },
      { question: "How are the treatment plan and fees decided?", answer: "A plan is prepared according to the examination. The proposed care and fee information are clarified with you before you decide whether to proceed." },
      { question: "Will treatment start at the first appointment?", answer: "Not always. The first step is an examination and assessment; timing and next steps are planned around your needs." },
      { question: "How can I request an appointment?", answer: "Send a request through the contact form or WhatsApp. The team will get in touch to arrange a suitable time." },
      { question: "Should I bring images taken at another clinic?", answer: "If available, you may share previous imaging and information about medicines you take. The clinician will advise which assessments are needed." },
    ],
    cta: "Send us your question.",
  },
  studio: {
    title: "The studio",
    lead: "Small, quiet, and thought through in every detail.",
    rooms: [
      { title: "The reception lounge", text: "A sitting room, not a waiting room. Coffee and quiet." },
      { title: "The treatment room", text: "A room close to natural light, with the equipment tucked out of sight." },
      { title: "The rest area", text: "A separate corner for a short break after treatment." },
    ],
    note: "These interior images were generated for this concept demo and do not show the real clinic.",
  },
  beforeAfter: {
    title: "Before / After",
    lead: "This page previews how case images could appear on the site. The demo does not contain patient photos.",
    before: "Before",
    after: "After",
    procedureDate: "Treatment date",
    photoDate: "Photo date",
    placeholder: "“Before” shows yellowed, uneven teeth and “After” shows cared-for, naturally white teeth as 3D concept models; these are not a real patient or treatment result.",
    items: [{ title: "Case presentation template", procedureDate: "", photoDate: "" }],
  },
  packages: {
    title: "Packages",
    lead: "For visitors travelling to Istanbul: a visit organised around your treatment.",
    from: "Starting price",
    note: "Example figures for this concept. Final plans and prices are given after assessment.",
    names: { essential: "Essential", signature: "Signature" },
    prices: { essential: "from €900", signature: "from €1,800" },
    includes: {
      essential: ["Examination and imaging", "Written treatment plan", "Airport transfer", "Remote follow-up"],
      signature: ["Everything in Essential", "3 nights in a partner hotel", "Hotel–studio transfers", "A dedicated coordinator"],
    },
  },
  contact: { title: "Contact", lead: "Fill in the form or write on WhatsApp. Appointments are for an examination.", formTitle: "Appointment request", submit: "Send request" },
  legal: {
    disclaimer: "Results vary from person to person. Information on this site does not replace diagnosis or treatment; contact the clinic for an examination.",
    updated: "Last updated: 15 November 2026",
    editor: "Content editor contact: hello@noir-dental.example",
    authorization: "HealthTürkiye authorisation certificate no: 0000 (example)",
    concept: "Noir Dental Studio is a concept work. The name, address and figures are examples.",
  },
};

export const content: Record<Locale, Texts> = { tr, en };
