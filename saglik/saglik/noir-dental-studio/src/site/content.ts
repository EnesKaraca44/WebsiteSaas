// Noir Dental Studio: veri ve tüm metinler. KONSEPT ÇALIŞMA, her bilgi örnektir.
// Yasal kurallar (plan, bölüm 9): Türkçe sürümde fiyat, kampanya ve hasta yorumu yok (paketler sadece EN);
// önce/sonra için işlem ve çekim tarihi şart; "sonuçlar kişiden kişiye değişir"; son güncelleme + editör iletişimi;
// yabancı dilde yetki belgesi bilgisi; yapay zekâ ile sahte hasta/doktor/sonuç görseli yok.
import type { Locale } from "@/kit/locales";

export type PackageKey = "essential" | "signature";

export type Texts = {
  whatsappMessage: string;
  nav: { items: { slug: string; label: string }[]; cta: string; menu: string };
  hero: { eyebrow: string; title: string; text: string; cta: string };
  chapters: { n: string; title: string; text: string }[];
  treatments: { title: string; lead: string; items: { title: string; text: string }[] };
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
      { slug: "studyo", label: "Stüdyo" },
      { slug: "once-sonra", label: "Önce / Sonra" },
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
      { title: "Gülüş tasarımı", text: "Dişlerin şekil, boy ve renginin birlikte planlanması." },
      { title: "İmplant", text: "Eksik dişler için kalıcı çözüm." },
      { title: "Estetik dolgu", text: "Çürük ve kırıklar için diş renginde onarım." },
      { title: "Beyazlatma", text: "Yüzey lekelerini açan klinik uygulama." },
    ],
  },
  studio: {
    title: "Stüdyo",
    lead: "Küçük, sessiz ve her ayrıntısı düşünülmüş bir mekân.",
    rooms: [
      { title: "Karşılama salonu", text: "Bekleme değil, oturma odası. Kahve ve sessizlik." },
      { title: "Muayene odası", text: "Doğal ışığa yakın, ekipmanları gizlenmiş oda." },
      { title: "Dinlenme alanı", text: "İşlem sonrası kısa bir mola için ayrı bir köşe." },
    ],
    note: "Fotoğraflar temsilîdir. Gerçek stüdyoda kendi mekân fotoğraflarıyla değiştirilir.",
  },
  beforeAfter: {
    title: "Önce / Sonra",
    lead: "Her görselin yanında işlem tarihi ve fotoğraf tarihi yazılır. Görseller filtresiz ve rötuşsuzdur.",
    before: "Önce",
    after: "Sonra",
    procedureDate: "İşlem tarihi",
    photoDate: "Fotoğraf tarihi",
    placeholder: "Örnek yerleşim. Bu bir hasta görseli değildir; gerçek görseller klinikten alınır.",
    items: [{ title: "Gülüş tasarımı (örnek yerleşim)", procedureDate: "2026-01-20", photoDate: "2026-11-05" }],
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
      { slug: "studyo", label: "The studio" },
      { slug: "once-sonra", label: "Before / After" },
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
      { title: "Smile design", text: "Planning the shape, length and colour of the teeth together." },
      { title: "Implants", text: "A lasting solution for missing teeth." },
      { title: "Tooth-coloured fillings", text: "Natural-looking repair for cavities and chips." },
      { title: "Whitening", text: "An in-studio treatment that lightens surface stains." },
    ],
  },
  studio: {
    title: "The studio",
    lead: "Small, quiet, and thought through in every detail.",
    rooms: [
      { title: "The reception lounge", text: "A sitting room, not a waiting room. Coffee and quiet." },
      { title: "The treatment room", text: "A room close to natural light, with the equipment tucked out of sight." },
      { title: "The rest area", text: "A separate corner for a short break after treatment." },
    ],
    note: "Photos are representative. A real studio replaces them with photos of its own space.",
  },
  beforeAfter: {
    title: "Before / After",
    lead: "Every image shows the treatment date and the photo date. Images are unfiltered and unretouched.",
    before: "Before",
    after: "After",
    procedureDate: "Treatment date",
    photoDate: "Photo date",
    placeholder: "Sample layout. This is not a patient image; real images come from the clinic.",
    items: [{ title: "Smile design (sample layout)", procedureDate: "2026-01-20", photoDate: "2026-11-05" }],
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
