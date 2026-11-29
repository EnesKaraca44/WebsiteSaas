// Lavanta Bahçe: veri ve tüm metinler. KONSEPT ÇALIŞMA, her bilgi örnektir.
import type { Locale } from "@/kit/locales";

export type ArtVariant = "field" | "table" | "hall" | "flowers" | "lights" | "arch";
export type SpaceKey = "garden" | "courtyard" | "grove";
export type PackageKey = "garden" | "sunset" | "lavender";

export const spaces: { key: SpaceKey; capacity: number; variant: ArtVariant }[] = [
  { key: "garden", capacity: 220, variant: "field" },
  { key: "courtyard", capacity: 90, variant: "arch" },
  { key: "grove", capacity: 150, variant: "hall" },
];

export const packages: { key: PackageKey; perGuest: number; minGuests: number }[] = [
  { key: "garden", perGuest: 2100, minGuests: 80 },
  { key: "sunset", perGuest: 2650, minGuests: 80 },
  { key: "lavender", perGuest: 3400, minGuests: 100 },
];

export const pricePdf = "/pdf/lavanta-fiyat-rehberi.pdf";

// Doluluk takvimi: 2027 sezonu (Mayıs–Ekim). Örnek veri; gerçek müşteride müşterinin takviminden gelir.
export const seasonYear = 2027;
export const seasonMonths = [4, 5, 6, 7, 8, 9]; // 0 = Ocak

export function isBooked(month: number, day: number, weekday: number) {
  const weekend = weekday === 5 || weekday === 6 || weekday === 0;
  if (weekend) return (day + month * 3) % 4 !== 0;
  return (day * 7 + month) % 11 === 0;
}

export const formatTRY = (v: number, lang: Locale) =>
  new Intl.NumberFormat(lang === "tr" ? "tr-TR" : "en-GB", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(v);

export type Texts = {
  whatsappMessage: string;
  nav: { items: { slug: string; label: string }[]; cta: string; menu: string };
  hero: { eyebrow: string; script: string; title: string; text: string; cta: string; secondary: string };
  intro: { title: string; text: string };
  facts: { value: string; label: string }[];
  spaces: {
    title: string;
    lead: string;
    capacity: string;
    guests: string;
    names: Record<SpaceKey, { name: string; text: string }>;
  };
  packages: {
    title: string;
    lead: string;
    from: string;
    perGuest: string;
    minGuests: string;
    includes: Record<PackageKey, string[]>;
    names: Record<PackageKey, string>;
    download: string;
    note: string;
  };
  calendar: {
    title: string;
    lead: string;
    available: string;
    booked: string;
    selected: string;
    prompt: string;
    cta: string;
    prev: string;
    next: string;
    note: string;
  };
  gallery: { title: string; lead: string; items: { caption: string; variant: ArtVariant }[] };
  visit: {
    title: string;
    lead: string;
    formTitle: string;
    submit: string;
    date: string;
    time: string;
    times: string[];
    weddingDate: string;
    guests: string;
    note: string;
  };
  faq: { title: string; items: { q: string; a: string }[] };
  contact: { title: string; lead: string };
  legal: { prices: string; concept: string; render: string };
};

const tr: Texts = {
  whatsappMessage: "Merhaba, siteden yazıyorum. Düğün için tarih ve fiyat bilgisi almak istiyorum.",
  nav: {
    items: [
      { slug: "mekan", label: "Mekân" },
      { slug: "paketler", label: "Paketler" },
      { slug: "takvim", label: "Tarihim boş mu?" },
      { slug: "galeri", label: "Galeri" },
      { slug: "gezi-randevusu", label: "Gezi randevusu" },
      { slug: "sss", label: "SSS" },
      { slug: "iletisim", label: "İletişim" },
    ],
    cta: "Gezi randevusu",
    menu: "Menü",
  },
  hero: {
    eyebrow: "Urla, İzmir · Kır düğünü",
    script: "Zeytinler ve lavantalar arasında",
    title: "Sözünüzü bahçede verin.",
    text: "Gün batımında başlayan, uzun masalar ve ışık dizileriyle kurulan bir kır düğünü. Yüz elli kişiye kadar açık havada.",
    cta: "Gezi randevusu al",
    secondary: "Tarihim boş mu?",
  },
  intro: {
    title: "Küçük bir çiftlik, büyük bir gün",
    text: "Lavanta Bahçe, eski bir zeytinlik çiftliğinin düğüne ayrılmış bölümü. Bahçe, taş avlu ve zeytinlik salon: üç alan, her biri farklı bir düğün hissi için.",
  },
  facts: [
    { value: "3", label: "Düğün alanı" },
    { value: "220", label: "Kişiye kadar" },
    { value: "Mayıs–Ekim", label: "Sezon" },
    { value: "Gün batımı", label: "Tören saati" },
  ],
  spaces: {
    title: "Mekân",
    lead: "Üç alan. Hepsi açık havaya açılır; kötü hava için kapalı bir plan hazırdır.",
    capacity: "Kapasite",
    guests: "kişi",
    names: {
      garden: { name: "Lavanta bahçesi", text: "Lavanta sıraları arasında uzun masalar ve gün batımı töreni için geniş çimen alan." },
      courtyard: { name: "Taş avlu", text: "Yüz kişiye kadar, taş duvarlarla çevrili sıcak ve samimi avlu." },
      grove: { name: "Zeytinlik salon", text: "Zeytin ağaçlarının altında, üstü örtülü, akşam ışıklarıyla kurulan yarı açık salon." },
    },
  },
  packages: {
    title: "Paketler",
    lead: "Üç paket. Fiyatlar kişi başı başlayan fiyattır.",
    from: "Kişi başı başlayan fiyat",
    perGuest: "kişi başı",
    minGuests: "En az",
    names: { garden: "Bahçe paketi", sunset: "Gün batımı paketi", lavender: "Lavanta paketi" },
    includes: {
      garden: ["Akşam yemeği ve içecekler", "Masa, sandalye ve temel dekor", "Ses ve ışık sistemi", "Düğün günü koordinatörü"],
      sunset: ["Bahçe paketi içindekilerin tamamı", "Gün batımı töreni düzeni", "Kokteyl saati ikramı", "Çiçek tasarımı (başlangıç seviyesi)"],
      lavender: ["Gün batımı paketi içindekilerin tamamı", "İki gecelik gelin ve damat odası", "Canlı müzik (iki saat)", "Işık dizileri ve tam dekor"],
    },
    download: "Fiyat rehberini indir (PDF)",
    note: "Fiyatlar TL cinsindendir, tarihe ve gün sayısına göre değişir. Kesin teklif gezi sonrası verilir.",
  },
  calendar: {
    title: "Tarihim boş mu?",
    lead: "2027 sezonu için güncel doluluk. Bir güne tıkla, durumunu gör.",
    available: "Müsait",
    booked: "Dolu",
    selected: "Seçilen tarih",
    prompt: "Bir tarih seç.",
    cta: "Bu tarih için gezi randevusu al",
    prev: "Önceki ay",
    next: "Sonraki ay",
    note: "Takvim bilgilendirme amaçlıdır. Tarih, görüşme ve sözleşme ile kesinleşir.",
  },
  gallery: {
    title: "Galeri",
    lead: "Bahçeden kareler.",
    items: [
      { caption: "Lavanta sıraları", variant: "field" },
      { caption: "Uzun masa", variant: "table" },
      { caption: "Zeytinlik salon", variant: "hall" },
      { caption: "Çiçek tasarımı", variant: "flowers" },
      { caption: "Işık dizileri", variant: "lights" },
      { caption: "Taş avlu kemeri", variant: "arch" },
    ],
  },
  visit: {
    title: "Gezi randevusu",
    lead: "Mekânı yerinde görmek için bir gün seç. Gezi yaklaşık bir saat sürer.",
    formTitle: "Gezi randevusu talebi",
    submit: "Randevu iste",
    date: "Gezi tarihi",
    time: "Saat",
    times: ["10:00", "11:30", "14:00", "15:30", "17:00"],
    weddingDate: "Düşündüğünüz düğün tarihi (varsa)",
    guests: "Tahmini davetli sayısı",
    note: "Randevun WhatsApp veya e-posta ile onaylanır.",
  },
  faq: {
    title: "Sık sorulan sorular",
    items: [
      { q: "Tarihi nasıl ayırtırım?", a: "Gezi sonrası, sözleşme ve kapora ile tarih ayrılır. Kapora tutarı teklifte yazar." },
      { q: "Dışarıdan catering getirebilir miyiz?", a: "Hayır, yemek ve içecek mekânın mutfağından sunulur. Menüyü birlikte seçeriz." },
      { q: "Yağmur olursa ne olur?", a: "Her alan için kapalı bir plan hazırdır; tören aynı gün içinde kapalı alana alınır." },
      { q: "Konaklama var mı?", a: "Lavanta paketinde gelin ve damat odası dahildir. Misafirler için yakındaki otellere yönlendirme yapılır." },
      { q: "Müzik ne zamana kadar?", a: "Açık alanda gece 23:30'a, kapalı alanda 01:00'e kadar." },
    ],
  },
  contact: { title: "İletişim", lead: "Adres, saatler ve yol tarifi." },
  legal: {
    prices: "Fiyatlar TL cinsinden başlangıç fiyatıdır; tarihe ve gün sayısına göre değişir.",
    concept: "Lavanta Bahçe bir konsept çalışmadır. İsim, adres ve fiyatlar örnektir.",
    render: "Görseller temsilidir.",
  },
};

const en: Texts = {
  whatsappMessage: "Hello, I am writing from your website. I would like dates and prices for a wedding.",
  nav: {
    items: [
      { slug: "mekan", label: "Venue" },
      { slug: "paketler", label: "Packages" },
      { slug: "takvim", label: "Is my date free?" },
      { slug: "galeri", label: "Gallery" },
      { slug: "gezi-randevusu", label: "Book a tour" },
      { slug: "sss", label: "FAQ" },
      { slug: "iletisim", label: "Contact" },
    ],
    cta: "Book a tour",
    menu: "Menu",
  },
  hero: {
    eyebrow: "Urla, İzmir · A country wedding",
    script: "Among olive trees and lavender",
    title: "Say your vows in the garden.",
    text: "A country wedding that begins at sunset, with long tables and strings of lights. Up to a hundred and fifty guests outdoors.",
    cta: "Book a tour",
    secondary: "Is my date free?",
  },
  intro: {
    title: "A small farm, a big day",
    text: "Lavanta Bahçe is the part of an old olive farm set aside for weddings. The garden, the stone courtyard and the olive grove hall: three spaces, each for a different feel.",
  },
  facts: [
    { value: "3", label: "Wedding spaces" },
    { value: "220", label: "Guests, up to" },
    { value: "May–Oct", label: "Season" },
    { value: "Sunset", label: "Ceremony time" },
  ],
  spaces: {
    title: "The venue",
    lead: "Three spaces. All open to the outdoors, with a covered plan ready for bad weather.",
    capacity: "Capacity",
    guests: "guests",
    names: {
      garden: { name: "The lavender garden", text: "Long tables between rows of lavender and a wide lawn for a sunset ceremony." },
      courtyard: { name: "The stone courtyard", text: "Up to ninety guests, a warm and intimate courtyard ringed by stone walls." },
      grove: { name: "The olive grove hall", text: "A covered, semi-open hall under the olive trees, set with evening lights." },
    },
  },
  packages: {
    title: "Packages",
    lead: "Three packages. Prices are starting prices per guest.",
    from: "Starting price per guest",
    perGuest: "per guest",
    minGuests: "Minimum",
    names: { garden: "Garden package", sunset: "Sunset package", lavender: "Lavender package" },
    includes: {
      garden: ["Dinner and drinks", "Tables, chairs and basic décor", "Sound and lighting", "A wedding-day coordinator"],
      sunset: ["Everything in the Garden package", "A sunset ceremony set-up", "A cocktail hour treat", "Floral design (starter level)"],
      lavender: ["Everything in the Sunset package", "Two nights in the bride and groom suite", "Live music (two hours)", "String lights and full décor"],
    },
    download: "Download the price guide (PDF)",
    note: "Prices are in Turkish lira and vary by date and number of days. A firm quote is given after the tour.",
  },
  calendar: {
    title: "Is my date free?",
    lead: "Current availability for the 2027 season. Tap a day to see its status.",
    available: "Available",
    booked: "Booked",
    selected: "Selected date",
    prompt: "Choose a date.",
    cta: "Book a tour for this date",
    prev: "Previous month",
    next: "Next month",
    note: "The calendar is for guidance only. A date is secured through a meeting and a contract.",
  },
  gallery: {
    title: "Gallery",
    lead: "Moments from the garden.",
    items: [
      { caption: "Lavender rows", variant: "field" },
      { caption: "The long table", variant: "table" },
      { caption: "Olive grove hall", variant: "hall" },
      { caption: "Floral design", variant: "flowers" },
      { caption: "String lights", variant: "lights" },
      { caption: "Stone courtyard arch", variant: "arch" },
    ],
  },
  visit: {
    title: "Book a tour",
    lead: "Choose a day to see the venue in person. A tour takes about an hour.",
    formTitle: "Tour request",
    submit: "Request a tour",
    date: "Tour date",
    time: "Time",
    times: ["10:00", "11:30", "14:00", "15:30", "17:00"],
    weddingDate: "Wedding date you have in mind (if any)",
    guests: "Estimated number of guests",
    note: "Your appointment is confirmed by WhatsApp or email.",
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      { q: "How do I secure a date?", a: "After the tour, the date is held with a contract and a deposit. The deposit amount is stated in the quote." },
      { q: "Can we bring outside catering?", a: "No, food and drinks come from the venue's kitchen. We choose the menu together." },
      { q: "What if it rains?", a: "Every space has a covered plan ready; the ceremony moves indoors the same day." },
      { q: "Is there accommodation?", a: "The Lavender package includes a bride and groom suite. We point guests to nearby hotels." },
      { q: "How late can the music play?", a: "Until 11:30 pm outdoors and 1 am indoors." },
    ],
  },
  contact: { title: "Contact", lead: "Address, opening hours and directions." },
  legal: {
    prices: "Prices are starting prices in Turkish lira and vary by date and number of days.",
    concept: "Lavanta Bahçe is a concept work. The name, address and prices are examples.",
    render: "Images are representative.",
  },
};

export const content: Record<Locale, Texts> = { tr, en };
