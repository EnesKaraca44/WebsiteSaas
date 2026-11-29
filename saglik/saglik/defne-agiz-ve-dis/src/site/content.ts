// Defne Ağız ve Diş: veri ve tüm metinler. KONSEPT ÇALIŞMA, her bilgi örnektir.
// Yasal kurallar (plan, bölüm 9): fiyat, kampanya ve hasta yorumu yok; "sonuçlar kişiden kişiye değişir";
// son güncelleme tarihi ve editör iletişimi; yapay zekâ ile sahte hasta/doktor görseli yok.
import type { Locale } from "@/kit/locales";

export type ServiceIcon = "check" | "filling" | "child" | "sparkle" | "implant" | "urgent";

export type Texts = {
  whatsappMessage: string;
  nav: { items: { slug: string; label: string }[]; cta: string; menu: string; call: string };
  hero: { eyebrow: string; title: [string, string, string]; text: string; cta: string; secondary: string; promises: string[] };
  urgent: { title: string; text: string };
  open: { title: string; rows: [string, string][]; note: string };
  approach: { eyebrow: string; title: string; steps: { title: string; text: string }[] };
  services: { eyebrow: string; title: string; lead: string; items: { title: string; text: string; icon: ServiceIcon }[]; more: string };
  kids: { eyebrow: string; title: string; text: string; note: string };
  team: { eyebrow: string; title: string; lead: string; members: { name: string; role: string; text: string }[]; note: string; place: string };
  neighborhood: { eyebrow: string; title: string; text: string; transit: string[] };
  guide: { eyebrow: string; title: string; lead: string; items: { q: string; a: string }[]; more: string; bring: { title: string; items: string[] } };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    formTitle: string;
    submit: string;
    reason: string;
    reasons: string[];
    day: string;
    or: string;
  };
  legal: { disclaimer: string; updated: string; editor: string; concept: string; photos: string };
};

const tr: Texts = {
  whatsappMessage: "Merhaba, siteden yazıyorum. Defne Ağız ve Diş'ten randevu almak istiyorum.",
  nav: {
    items: [
      { slug: "hizmetler", label: "Hizmetler" },
      { slug: "ekibimiz", label: "Ekibimiz" },
      { slug: "hasta-rehberi", label: "Hasta rehberi" },
      { slug: "iletisim", label: "İletişim" },
    ],
    cta: "Randevu al",
    menu: "Menü",
    call: "Ara",
  },
  hero: {
    eyebrow: "Moda, Kadıköy · Mahalle diş kliniği",
    title: ["Dişçiye gitmek,", "mahalleye uğramak", "gibi olsun."],
    text: "Küçük bir klinik, tanıdık yüzler. Çocuğundan büyüğüne her yaş için, acele etmeden ve her adımı anlatarak.",
    cta: "Randevu al",
    secondary: "Hizmetlerimiz",
    promises: ["Her adımı önceden anlatırız", "Çocuklar için oyunla başlayan muayene", "Acil durumda aynı gün bakmaya çalışırız"],
  },
  urgent: {
    title: "Ağrın mı var?",
    text: "Telefonla ara, mümkünse aynı gün yerleştirelim.",
  },
  open: {
    title: "Çalışma saatleri",
    rows: [
      ["Pazartesi – Cuma", "09:00 – 18:30"],
      ["Cumartesi", "09:30 – 14:00"],
      ["Pazar", "Kapalı"],
    ],
    note: "Acil durumlarda telefonla ara, mümkünse aynı gün yerleştirmeye çalışırız.",
  },
  approach: {
    eyebrow: "Nasıl çalışırız",
    title: "Acele yok, sürpriz yok.",
    steps: [
      { title: "Önce dinleriz", text: "Ne hissettiğini ve neyi merak ettiğini konuşarak başlarız." },
      { title: "Planı birlikte yaparız", text: "Muayene ve gerekirse röntgenden sonra seçenekleri sade bir dille anlatırız." },
      { title: "Adım adım ilerleriz", text: "Her seansta ne yapacağımızı önceden söyler, sonrasında nasıl bakım yapacağını gösteririz." },
    ],
  },
  services: {
    eyebrow: "Hizmetler",
    title: "İhtiyacın olan temel diş hekimliği",
    lead: "Muayeneden çocuk tedavisine, ihtiyacın olan temel hizmetler.",
    items: [
      { title: "Muayene ve temizlik", text: "Yılda bir ya da iki kez kontrol, diş taşı temizliği ve bakım önerileri.", icon: "check" },
      { title: "Dolgu ve kanal tedavisi", text: "Çürüklerin ve diş içi enfeksiyonların tedavisi.", icon: "filling" },
      { title: "Çocuk diş hekimliği", text: "Çocukların korkmadan gelebileceği, oyunla başlayan muayene.", icon: "child" },
      { title: "Estetik uygulamalar", text: "Beyazlatma ve diş renginde dolgularla doğal görünüm.", icon: "sparkle" },
      { title: "Protez ve implant", text: "Eksik dişler için sabit ve hareketli çözümler.", icon: "implant" },
      { title: "Acil tedavi", text: "Ağrı, kırık ve düşme gibi acil durumlarda hızlı müdahale.", icon: "urgent" },
    ],
    more: "Tüm hizmetler",
  },
  kids: {
    eyebrow: "Çocuklar için",
    title: "İlk muayene bir oyunla başlar.",
    text: "Aynayı, ışığı ve koltuğu önce tanıtırız. Çocuk hazır hissetmeden işleme geçmeyiz; aileyi de her adımda yanında tutarız.",
    note: "İlk dişler çıkınca ya da en geç üç yaş civarında ilk kontrol için getirebilirsin.",
  },
  team: {
    eyebrow: "Ekibimiz",
    title: "Birbirini yıllardır tanıyan küçük bir ekip.",
    lead: "Seni kapıda karşılayan da, tedavini yapan da hep tanıdık yüzler.",
    members: [
      { name: "Dt. Defne Yaman", role: "Kurucu diş hekimi", text: "Genel diş hekimliği ve çocuk hastalarla ilgilenir." },
      { name: "Dt. Cem Tuna", role: "Diş hekimi", text: "Dolgu, kanal ve protez tedavilerini yürütür." },
      { name: "Aylin Kara", role: "Asistan ve hasta koordinatörü", text: "Randevuları ve ilk karşılamayı yönetir." },
    ],
    note: "Örnek profiller. Gerçek klinikte ekip fotoğrafları, diploma ve sicil bilgileri eklenir.",
    place: "Klinikten kareler",
  },
  neighborhood: {
    eyebrow: "Mahallede",
    title: "Moda'nın içinde, tramvay yolunun yanında.",
    text: "Çınar Sokak'ta, ikinci katta küçük ve aydınlık bir klinik. Kahveni içip gelebileceğin kadar yakın.",
    transit: ["Moda tramvay durağına 3 dakika yürüme", "Kadıköy iskelesine 15 dakika yürüme", "Binada asansör var"],
  },
  guide: {
    eyebrow: "Hasta rehberi",
    title: "Randevudan önce merak edilenler",
    lead: "Randevudan önce sık sorulan sorular.",
    items: [
      { q: "İlk randevuda ne olur?", a: "Önce seni dinleriz, sonra muayene ve gerekirse röntgen yapılır. Plan, tedaviye başlamadan önce anlatılır." },
      { q: "Çocuğumu ne zaman getirmeliyim?", a: "İlk dişler çıkınca ya da en geç üç yaş civarında ilk kontrol için getirebilirsin." },
      { q: "Tedavi acı verir mi?", a: "Tedavi öncesinde yerel uyuşturma uygulanır. Rahatsızlık hissi kişiye ve tedaviye göre değişir." },
      { q: "Randevumu nasıl değiştirebilirim?", a: "Telefon ya da WhatsApp'tan en az bir gün önce haber vermen yeterli." },
      { q: "Fiyat bilgisini nereden alırım?", a: "Muayene sonrası, yapılacak işlemlere göre bilgi verilir. Telefonda fiyat paylaşılmaz." },
    ],
    more: "Tüm sorular",
    bring: {
      title: "İlk randevuya gelirken",
      items: ["Kimliğin", "Düzenli kullandığın ilaçların listesi", "Varsa eski diş röntgenlerin", "Çocuğun için sevdiği küçük bir oyuncak"],
    },
  },
  contact: {
    eyebrow: "Randevu",
    title: "Talebini bırak, seni arayalım.",
    lead: "Online randevu talebi bırak, seni arayalım. Acil durumlarda telefonla ara.",
    formTitle: "Randevu talebi",
    submit: "Talep gönder",
    reason: "Randevu nedeni",
    reasons: ["Muayene ve temizlik", "Ağrı veya acil", "Çocuk muayenesi", "Estetik danışma", "Diğer"],
    day: "Uygun gün",
    or: "ya da doğrudan ulaş",
  },
  legal: {
    disclaimer: "Sonuçlar kişiden kişiye değişir. Bu sitedeki bilgiler tanı veya tedavi yerine geçmez; muayene için klinikle iletişime geç.",
    updated: "Son güncelleme: 29 Kasım 2026",
    editor: "İçerik editörü iletişim: randevu@defne-dis.example",
    concept: "Defne Ağız ve Diş bir konsept çalışmadır. İsim, adres ve rakamlar örnektir.",
    photos: "Mekân fotoğrafları temsilidir; hizmet alanındaki diş modelleri bilgilendirme amaçlı 3D konsept görselleridir.",
  },
};

const en: Texts = {
  whatsappMessage: "Hello, I am writing from your website. I would like to book at Defne Dental.",
  nav: {
    items: [
      { slug: "hizmetler", label: "Services" },
      { slug: "ekibimiz", label: "Our team" },
      { slug: "hasta-rehberi", label: "Patient guide" },
      { slug: "iletisim", label: "Contact" },
    ],
    cta: "Book a visit",
    menu: "Menu",
    call: "Call",
  },
  hero: {
    eyebrow: "Moda, Kadıköy · A neighbourhood dental clinic",
    title: ["Going to the dentist", "should feel like dropping in", "around the corner."],
    text: "A small clinic with familiar faces. For every age from children to grandparents, unhurried, with every step explained.",
    cta: "Book a visit",
    secondary: "Our services",
    promises: ["We explain every step first", "Check-ups for children start with play", "In an emergency we try to see you the same day"],
  },
  urgent: {
    title: "In pain?",
    text: "Call us and we will try to fit you in the same day.",
  },
  open: {
    title: "Opening hours",
    rows: [
      ["Monday – Friday", "9:00 – 18:30"],
      ["Saturday", "9:30 – 14:00"],
      ["Sunday", "Closed"],
    ],
    note: "For emergencies, call us and we will try to fit you in the same day.",
  },
  approach: {
    eyebrow: "How we work",
    title: "No rush, no surprises.",
    steps: [
      { title: "We listen first", text: "We start by talking about how you feel and what you want to know." },
      { title: "We plan together", text: "After the examination, and an X-ray if needed, we explain the options in plain words." },
      { title: "Step by step", text: "We tell you what each visit involves beforehand and show you how to care for your teeth afterwards." },
    ],
  },
  services: {
    eyebrow: "Services",
    title: "The everyday dentistry you need",
    lead: "The core services you need, from check-ups to children's care.",
    items: [
      { title: "Check-ups and cleaning", text: "A check once or twice a year, scale and polish, and care advice.", icon: "check" },
      { title: "Fillings and root canals", text: "Treatment of cavities and infections inside the tooth.", icon: "filling" },
      { title: "Children's dentistry", text: "An examination that starts with play, so children can come without fear.", icon: "child" },
      { title: "Aesthetic care", text: "Whitening and tooth-coloured fillings for a natural look.", icon: "sparkle" },
      { title: "Dentures and implants", text: "Fixed and removable solutions for missing teeth.", icon: "implant" },
      { title: "Emergency care", text: "Quick help for pain, breaks and knocks.", icon: "urgent" },
    ],
    more: "All services",
  },
  kids: {
    eyebrow: "For children",
    title: "The first check-up starts with a game.",
    text: "We introduce the mirror, the light and the chair first. We never start until the child feels ready, and we keep the family close at every step.",
    note: "Bring your child once the first teeth come through, or around age three at the latest.",
  },
  team: {
    eyebrow: "Our team",
    title: "A small team that has known each other for years.",
    lead: "The person who greets you at the door and the person who treats you are always familiar faces.",
    members: [
      { name: "Dt. Defne Yaman", role: "Founding dentist", text: "Works in general dentistry and with young patients." },
      { name: "Dt. Cem Tuna", role: "Dentist", text: "Leads fillings, root canal and denture treatments." },
      { name: "Aylin Kara", role: "Assistant and patient coordinator", text: "Manages appointments and the first welcome." },
    ],
    note: "Sample profiles. A real clinic adds team photos, diplomas and registration details.",
    place: "Inside the clinic",
  },
  neighborhood: {
    eyebrow: "In the neighbourhood",
    title: "In the heart of Moda, by the tram line.",
    text: "A small, bright clinic on the second floor on Çınar Street. Close enough to come by after your coffee.",
    transit: ["3 minutes' walk from the Moda tram stop", "15 minutes' walk from Kadıköy pier", "The building has a lift"],
  },
  guide: {
    eyebrow: "Patient guide",
    title: "What people ask before a visit",
    lead: "Common questions before you visit.",
    items: [
      { q: "What happens at the first appointment?", a: "First we listen, then we examine and take an X-ray if needed. The plan is explained before treatment starts." },
      { q: "When should I bring my child?", a: "Once the first teeth come through, or around age three at the latest, for a first check." },
      { q: "Does treatment hurt?", a: "Local anaesthetic is used first. How it feels varies from person to person and by treatment." },
      { q: "How do I change my appointment?", a: "Just tell us by phone or WhatsApp at least a day ahead." },
      { q: "Where do I find price information?", a: "After the examination, based on the work needed. We do not share prices over the phone." },
    ],
    more: "All questions",
    bring: {
      title: "For your first visit, bring",
      items: ["Your ID", "A list of medicines you take regularly", "Any previous dental X-rays", "A small favourite toy for your child"],
    },
  },
  contact: {
    eyebrow: "Appointments",
    title: "Leave a request and we will call you.",
    lead: "Leave an online appointment request and we will call you. For emergencies, call us.",
    formTitle: "Appointment request",
    submit: "Send request",
    reason: "Reason for the visit",
    reasons: ["Check-up and cleaning", "Pain or emergency", "Children's check", "Aesthetic advice", "Other"],
    day: "Preferred day",
    or: "or reach us directly",
  },
  legal: {
    disclaimer: "Results vary from person to person. Information on this site does not replace diagnosis or treatment; contact the clinic for an examination.",
    updated: "Last updated: 29 November 2026",
    editor: "Content editor contact: randevu@defne-dis.example",
    concept: "Defne Dental is a concept work. The name, address and figures are examples.",
    photos: "Clinic interiors are representative; the tooth models in service sections are illustrative 3D concepts.",
  },
};

export const content: Record<Locale, Texts> = { tr, en };
