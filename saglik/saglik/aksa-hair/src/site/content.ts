// Aksa Hair: veri ve tüm metinler. KONSEPT ÇALIŞMA, her bilgi örnektir.
// Yasal kurallar (plan, bölüm 9): Türkçe sürümde fiyat, kampanya ve hasta yorumu yok (paketler sadece EN);
// önce/sonra için işlem ve çekim tarihi şart; "sonuçlar kişiden kişiye değişir"; son güncelleme + editör iletişimi;
// yabancı dilde yetki belgesi bilgisi; yapay zekâ ile sahte hasta/doktor/sonuç görseli yok.
import type { Locale } from "@/kit/locales";

export type PackageKey = "start" | "plus";

export type Texts = {
  whatsappMessage: string;
  photoMessage: string;
  nav: { items: { slug: string; label: string }[]; cta: string; menu: string };
  hero: { eyebrow: string; title: string; text: string };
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
  contact: { title: string; lead: string };
  legal: { disclaimer: string; updated: string; editor: string; authorization?: string; concept: string };
};

const tr: Texts = {
  whatsappMessage: "Merhaba, siteden yazıyorum. Saç ekimi için ücretsiz değerlendirme almak istiyorum.",
  photoMessage: "Merhaba, saç fotoğraflarımı gönderiyorum (ön, üst ve yan).",
  nav: {
    items: [
      { slug: "nasil-calisir", label: "Nasıl çalışır" },
      { slug: "once-sonra", label: "Önce / Sonra" },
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
  assess: {
    title: "Ücretsiz değerlendirme",
    lead: "Önce formu doldur, sonra fotoğraflarını WhatsApp'tan gönder.",
    submit: "Değerlendirme iste",
  },
  steps: {
    title: "Nasıl çalışır",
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
    lead: "Her görselin yanında işlem tarihi ve fotoğraf tarihi yazılır. Görseller filtresiz ve rötuşsuzdur.",
    before: "Önce",
    after: "Sonra",
    procedureDate: "İşlem tarihi",
    photoDate: "Fotoğraf tarihi",
    placeholder: "Örnek yerleşim. Bu bir hasta görseli değildir; gerçek görseller klinikten alınır.",
    items: [{ title: "Saç çizgisi (örnek yerleşim)", procedureDate: "2026-03-02", photoDate: "2026-11-09" }],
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
      { slug: "nasil-calisir", label: "How it works" },
      { slug: "once-sonra", label: "Before / After" },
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
  assess: {
    title: "Free assessment",
    lead: "Fill in the form first, then send your photos on WhatsApp.",
    submit: "Request an assessment",
  },
  steps: {
    title: "How it works",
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
    lead: "Every image shows the treatment date and the photo date. Images are unfiltered and unretouched.",
    before: "Before",
    after: "After",
    procedureDate: "Treatment date",
    photoDate: "Photo date",
    placeholder: "Sample layout. This is not a patient image; real images come from the clinic.",
    items: [{ title: "Hairline (sample layout)", procedureDate: "2026-03-02", photoDate: "2026-11-09" }],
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
