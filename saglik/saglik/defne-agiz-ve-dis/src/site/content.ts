// Defne Ağız ve Diş: veri ve tüm metinler. KONSEPT ÇALIŞMA, her bilgi örnektir.
// Yasal kurallar (plan, bölüm 9): fiyat, kampanya ve hasta yorumu yok; "sonuçlar kişiden kişiye değişir";
// son güncelleme tarihi ve editör iletişimi; yapay zekâ ile sahte hasta/doktor görseli yok.
import type { Locale } from "@/kit/locales";

export type Texts = {
  whatsappMessage: string;
  nav: { items: { slug: string; label: string }[]; cta: string; menu: string };
  hero: { eyebrow: string; title: string; text: string; cta: string; secondary: string };
  open: { title: string; today: string; note: string };
  services: { title: string; lead: string; items: { title: string; text: string }[] };
  team: { title: string; lead: string; members: { name: string; role: string; text: string }[]; note: string };
  guide: { title: string; lead: string; items: { q: string; a: string }[] };
  contact: {
    title: string;
    lead: string;
    formTitle: string;
    submit: string;
    reason: string;
    reasons: string[];
    day: string;
  };
  legal: { disclaimer: string; updated: string; editor: string; concept: string };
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
  },
  hero: {
    eyebrow: "Moda, Kadıköy · Mahalle diş kliniği",
    title: "Dişçiye gitmek, mahalleye uğramak gibi olsun.",
    text: "Küçük bir klinik, tanıdık yüzler. Çocuğundan büyüğüne her yaş için, acele etmeden ve her adımı anlatarak.",
    cta: "Randevu al",
    secondary: "Hizmetlerimiz",
  },
  open: {
    title: "Çalışma saatleri",
    today: "Hafta içi 09:00–18:30 · Cumartesi 09:30–14:00",
    note: "Acil durumlarda telefonla ara, mümkünse aynı gün yerleştirmeye çalışırız.",
  },
  services: {
    title: "Hizmetler",
    lead: "Muayeneden çocuk tedavisine, ihtiyacın olan temel hizmetler.",
    items: [
      { title: "Muayene ve temizlik", text: "Yılda bir ya da iki kez kontrol, diş taşı temizliği ve bakım önerileri." },
      { title: "Dolgu ve kanal tedavisi", text: "Çürüklerin ve diş içi enfeksiyonların tedavisi." },
      { title: "Çocuk diş hekimliği", text: "Çocukların korkmadan gelebileceği, oyunla başlayan muayene." },
      { title: "Estetik uygulamalar", text: "Beyazlatma ve diş renginde dolgularla doğal görünüm." },
      { title: "Protez ve implant", text: "Eksik dişler için sabit ve hareketli çözümler." },
      { title: "Acil tedavi", text: "Ağrı, kırık ve düşme gibi acil durumlarda hızlı müdahale." },
    ],
  },
  team: {
    title: "Ekibimiz",
    lead: "Birbirini yıllardır tanıyan küçük bir ekip.",
    members: [
      { name: "Dt. Defne Yaman", role: "Kurucu diş hekimi", text: "Genel diş hekimliği ve çocuk hastalarla ilgilenir." },
      { name: "Dt. Cem Tuna", role: "Diş hekimi", text: "Dolgu, kanal ve protez tedavilerini yürütür." },
      { name: "Aylin Kara", role: "Asistan ve hasta koordinatörü", text: "Randevuları ve ilk karşılamayı yönetir." },
    ],
    note: "Örnek profiller. Gerçek klinikte ekip fotoğrafları, diploma ve sicil bilgileri eklenir.",
  },
  guide: {
    title: "Hasta rehberi",
    lead: "Randevudan önce sık sorulan sorular.",
    items: [
      { q: "İlk randevuda ne olur?", a: "Önce seni dinleriz, sonra muayene ve gerekirse röntgen yapılır. Plan, tedaviye başlamadan önce anlatılır." },
      { q: "Çocuğumu ne zaman getirmeliyim?", a: "İlk dişler çıkınca ya da en geç üç yaş civarında ilk kontrol için getirebilirsin." },
      { q: "Tedavi acı verir mi?", a: "Tedavi öncesinde yerel uyuşturma uygulanır. Rahatsızlık hissi kişiye ve tedaviye göre değişir." },
      { q: "Randevumu nasıl değiştirebilirim?", a: "Telefon ya da WhatsApp'tan en az bir gün önce haber vermen yeterli." },
      { q: "Fiyat bilgisini nereden alırım?", a: "Muayene sonrası, yapılacak işlemlere göre bilgi verilir. Telefonda fiyat paylaşılmaz." },
    ],
  },
  contact: {
    title: "İletişim",
    lead: "Online randevu talebi bırak, seni arayalım. Acil durumlarda telefonla ara.",
    formTitle: "Randevu talebi",
    submit: "Talep gönder",
    reason: "Randevu nedeni",
    reasons: ["Muayene ve temizlik", "Ağrı veya acil", "Çocuk muayenesi", "Estetik danışma", "Diğer"],
    day: "Uygun gün",
  },
  legal: {
    disclaimer: "Sonuçlar kişiden kişiye değişir. Bu sitedeki bilgiler tanı veya tedavi yerine geçmez; muayene için klinikle iletişime geç.",
    updated: "Son güncelleme: 15 Kasım 2026",
    editor: "İçerik editörü iletişim: randevu@defne-dis.example",
    concept: "Defne Ağız ve Diş bir konsept çalışmadır. İsim, adres ve rakamlar örnektir.",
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
  },
  hero: {
    eyebrow: "Moda, Kadıköy · A neighbourhood dental clinic",
    title: "Going to the dentist should feel like dropping in around the corner.",
    text: "A small clinic with familiar faces. For every age from children to grandparents, unhurried, with every step explained.",
    cta: "Book a visit",
    secondary: "Our services",
  },
  open: {
    title: "Opening hours",
    today: "Weekdays 9:00–18:30 · Saturday 9:30–14:00",
    note: "For emergencies, call us and we will try to fit you in the same day.",
  },
  services: {
    title: "Services",
    lead: "The core services you need, from check-ups to children's care.",
    items: [
      { title: "Check-ups and cleaning", text: "A check once or twice a year, scale and polish, and care advice." },
      { title: "Fillings and root canals", text: "Treatment of cavities and infections inside the tooth." },
      { title: "Children's dentistry", text: "An examination that starts with play, so children can come without fear." },
      { title: "Aesthetic care", text: "Whitening and tooth-coloured fillings for a natural look." },
      { title: "Dentures and implants", text: "Fixed and removable solutions for missing teeth." },
      { title: "Emergency care", text: "Quick help for pain, breaks and knocks." },
    ],
  },
  team: {
    title: "Our team",
    lead: "A small team that has known each other for years.",
    members: [
      { name: "Dt. Defne Yaman", role: "Founding dentist", text: "Works in general dentistry and with young patients." },
      { name: "Dt. Cem Tuna", role: "Dentist", text: "Leads fillings, root canal and denture treatments." },
      { name: "Aylin Kara", role: "Assistant and patient coordinator", text: "Manages appointments and the first welcome." },
    ],
    note: "Sample profiles. A real clinic adds team photos, diplomas and registration details.",
  },
  guide: {
    title: "Patient guide",
    lead: "Common questions before you visit.",
    items: [
      { q: "What happens at the first appointment?", a: "First we listen, then we examine and take an X-ray if needed. The plan is explained before treatment starts." },
      { q: "When should I bring my child?", a: "Once the first teeth come through, or around age three at the latest, for a first check." },
      { q: "Does treatment hurt?", a: "Local anaesthetic is used first. How it feels varies from person to person and by treatment." },
      { q: "How do I change my appointment?", a: "Just tell us by phone or WhatsApp at least a day ahead." },
      { q: "Where do I find price information?", a: "After the examination, based on the work needed. We do not share prices over the phone." },
    ],
  },
  contact: {
    title: "Contact",
    lead: "Leave an online appointment request and we will call you. For emergencies, call us.",
    formTitle: "Appointment request",
    submit: "Send request",
    reason: "Reason for the visit",
    reasons: ["Check-up and cleaning", "Pain or emergency", "Children's check", "Aesthetic advice", "Other"],
    day: "Preferred day",
  },
  legal: {
    disclaimer: "Results vary from person to person. Information on this site does not replace diagnosis or treatment; contact the clinic for an examination.",
    updated: "Last updated: 15 November 2026",
    editor: "Content editor contact: randevu@defne-dis.example",
    concept: "Defne Dental is a concept work. The name, address and figures are examples.",
  },
};

export const content: Record<Locale, Texts> = { tr, en };
