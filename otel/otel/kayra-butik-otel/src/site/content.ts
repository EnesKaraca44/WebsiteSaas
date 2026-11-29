// Kayra Butik Otel: oda verisi ve tüm metinler. KONSEPT ÇALIŞMA, her bilgi örnektir.
// Yasal kural (plan, bölüm 9): turizm belge numarası görünür (config.ts → tourismLicense).
import type { Locale } from "@/kit/locales";
import type { PhotoKey } from "./Photo";

export type RoomKey = "sea" | "garden" | "bougain" | "family" | "terrace";

export const rooms: { key: RoomKey; size: number; guests: number; price: number; photo: PhotoKey; position?: string }[] = [
  { key: "garden", size: 24, guests: 2, price: 5800, photo: "oda-bahce", position: "50% 60%" },
  { key: "sea", size: 28, guests: 2, price: 7400, photo: "oda-deniz", position: "60% 50%" },
  { key: "bougain", size: 34, guests: 3, price: 8900, photo: "oda-begonvil", position: "50% 55%" },
  { key: "family", size: 48, guests: 4, price: 11200, photo: "oda-aile", position: "40% 50%" },
  { key: "terrace", size: 42, guests: 2, price: 12800, photo: "teras", position: "50% 60%" },
];

export const formatTRY = (v: number, lang: Locale) =>
  new Intl.NumberFormat(lang === "tr" ? "tr-TR" : "en-GB", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(v);

export type Texts = {
  whatsappMessage: string;
  nav: { items: { slug: string; label: string }[]; cta: string; menu: string };
  direct: { title: string; items: string[] };
  hero: { eyebrow: string; title: string; text: string; cta: string; secondary: string };
  intro: { eyebrow: string; title: string; text: string; more: string };
  stats: { value: string; label: string }[];
  rooms: {
    eyebrow: string;
    title: string;
    lead: string;
    from: string;
    perNight: string;
    size: string;
    guests: string;
    names: Record<RoomKey, { name: string; text: string; features: string[] }>;
    note: string;
    times: string;
    all: string;
    ask: string;
    swipe: string;
  };
  dining: {
    eyebrow: string;
    title: string;
    lead: string;
    restaurantTitle: string;
    restaurantText: string;
    breakfastTitle: string;
    breakfastText: string;
    spaTitle: string;
    spaText: string;
    spaItems: string[];
    hours: string[];
    more: string;
  };
  guide: {
    eyebrow: string;
    title: string;
    lead: string;
    items: { place: string; time: string; text: string }[];
    note: string;
    more: string;
  };
  gallery: { eyebrow: string; title: string; lead: string; items: { caption: string; photo: PhotoKey }[]; more: string };
  booking: {
    title: string;
    lead: string;
    formTitle: string;
    submit: string;
    checkIn: string;
    checkOut: string;
    guests: string;
    room: string;
    rooms: string[];
    note: string;
    engineNote: string;
  };
  closing: { title: string; text: string; cta: string };
  contact: { title: string; lead: string; phone: string; email: string; reception: string };
  legal: { render: string; concept: string; prices: string };
};

const tr: Texts = {
  whatsappMessage: "Merhaba, siteden yazıyorum. Kayra Butik Otel için müsaitlik sormak istiyorum.",
  nav: {
    items: [
      { slug: "odalar", label: "Odalar" },
      { slug: "restoran-spa", label: "Restoran ve spa" },
      { slug: "cevre", label: "Çevre rehberi" },
      { slug: "galeri", label: "Galeri" },
      { slug: "rezervasyon", label: "Rezervasyon" },
      { slug: "iletisim", label: "İletişim" },
    ],
    cta: "Rezervasyon",
    menu: "Menü",
  },
  direct: {
    title: "Direkt rezervasyon avantajları",
    items: ["En iyi fiyat güvencesi", "Ücretsiz kahvaltı", "Geç çıkış (müsaitliğe göre)", "Karşılama ikramı"],
  },
  hero: {
    eyebrow: "Gümüşlük, Bodrum · 14 oda",
    title: "Koyun üstünde, beyaz taştan küçük bir otel.",
    text: "Begonvillerle çevrili on dört oda, sessiz bir koy ve sabahları denize bakan bir kahvaltı masası.",
    cta: "Müsaitlik sor",
    secondary: "Odaları gör",
  },
  intro: {
    eyebrow: "Hikâyemiz",
    title: "Yavaşlamak için",
    text: "Kayra, taş duvarlı eski bir evin otele dönüşmüş hâli. Küçük olduğu için herkesi adıyla tanırız. Odalar sade, balkonlar geniş, deniz bir adım ötede.",
    more: "Restoran ve spa",
  },
  stats: [
    { value: "14", label: "oda, hepsi manzaralı" },
    { value: "3 dk", label: "yürüyerek plaja" },
    { value: "1", label: "taş hamam" },
  ],
  rooms: {
    eyebrow: "Konaklama",
    title: "Odalar",
    lead: "Beş oda tipi. Hepsinde deniz ya da bahçe manzarası var.",
    from: "Gecelik başlayan fiyat",
    perNight: "gece",
    size: "m²",
    guests: "kişi",
    names: {
      garden: {
        name: "Bahçe odası",
        text: "Begonvilli bahçeye açılan, sakin ve gölgeli oda.",
        features: ["Bahçeye açılan kapı", "Yağmur duşu", "Klima"],
      },
      sea: {
        name: "Deniz manzaralı oda",
        text: "Koya bakan balkonu olan, ferah oda.",
        features: ["Koya bakan balkon", "Yağmur duşu", "Klima"],
      },
      bougain: {
        name: "Begonvil süit",
        text: "Ayrı oturma alanı ve kendi terası olan süit.",
        features: ["Özel teras", "Oturma alanı", "Küvet"],
      },
      family: {
        name: "Aile süiti",
        text: "İki yatak odalı, dört kişiye kadar geniş süit.",
        features: ["İki yatak odası", "Oturma alanı", "Bahçe manzarası"],
      },
      terrace: {
        name: "Teras süit",
        text: "En üst katta, kendi çatı terasında kahvaltı yapılan süit.",
        features: ["Çatı terası", "Gün batımı manzarası", "Terasta kahvaltı"],
      },
    },
    note: "Fiyatlar TL, iki kişilik konaklama içindir ve sezona göre değişir.",
    times: "Giriş 14:00, çıkış 12:00",
    all: "Tüm odalar",
    ask: "Bu odayı sor",
    swipe: "Kaydırarak gez",
  },
  dining: {
    eyebrow: "Yeme içme ve spa",
    title: "Restoran ve spa",
    lead: "Kahvaltıdan akşam yemeğine, hamamdan masaja küçük ama özenli bir tesis.",
    restaurantTitle: "Koy restoranı",
    restaurantText: "Akşam günün balığı ve Ege otları. Masalar bahçede, denize bakar.",
    breakfastTitle: "Serpme kahvaltı",
    breakfastText: "Köy peyniri, sıcak pişi, bahçeden domates ve demlik çay. Sabahları terasta.",
    spaTitle: "Taş hamam ve spa",
    spaText: "Küçük bir taş hamam, iki masaj odası ve sessiz bir dinlenme alanı.",
    spaItems: ["Geleneksel hamam", "Aromaterapi masajı", "Kese ve köpük", "Yüz bakımı"],
    hours: ["Kahvaltı 08:00–11:00", "Akşam yemeği 19:00–22:00", "Spa 10:00–20:00 (randevu ile)"],
    more: "Restoran ve spa",
  },
  guide: {
    eyebrow: "Çevre",
    title: "Çevre rehberi",
    lead: "Otelden çıkıp yürüyerek ya da kısa bir sürüşle gidebileceğin yerler.",
    items: [
      { place: "Gümüşlük plajı", time: "3 dk yürüyüş", text: "Berrak, sığ ve sakin bir koy." },
      { place: "Antik liman kalıntıları", time: "5 dk yürüyüş", text: "Gün batımında su altındaki taşlar görünür." },
      { place: "Pazar yeri", time: "10 dk araç", text: "Cumartesi günleri kurulan yerel pazar." },
      { place: "Yalıkavak marina", time: "20 dk araç", text: "Tekne turları ve restoranlar." },
      { place: "Bodrum çarşısı", time: "25 dk araç", text: "Kale, marina ve akşam yürüyüşü." },
    ],
    note: "Süreler yaklaşıktır. Resepsiyon transfer ve tekne turu ayarlamana yardım eder.",
    more: "Tüm rehber",
  },
  gallery: {
    eyebrow: "Galeri",
    title: "Koydan ve otelden kareler",
    lead: "Taş kemerler, begonviller, havuz ve koy.",
    items: [
      { caption: "Gümüşlük'te akşam", photo: "koy-gunbatimi" },
      { caption: "Taş kemerli giriş", photo: "tas-kemer" },
      { caption: "Havuz", photo: "havuz" },
      { caption: "Teras süitin balkonu", photo: "teras" },
      { caption: "Serpme kahvaltı", photo: "kahvalti" },
      { caption: "Begonviller", photo: "begonvil" },
      { caption: "Koy, havadan", photo: "koy-havadan" },
      { caption: "Taş hamam", photo: "hamam" },
      { caption: "Bahçede akşam yemeği", photo: "aksam-masasi" },
    ],
    more: "Tüm galeri",
  },
  booking: {
    title: "Rezervasyon",
    lead: "Tarihlerini yaz, müsaitliği sana WhatsApp ya da e-postayla bildirelim.",
    formTitle: "Müsaitlik talebi",
    submit: "Talep gönder",
    checkIn: "Giriş",
    checkOut: "Çıkış",
    guests: "Kişi",
    room: "Oda tipi",
    rooms: ["Bahçe odası", "Deniz manzaralı oda", "Begonvil süit", "Aile süiti", "Teras süit"],
    note: "Bu bir müsaitlik talebidir. Rezervasyon, otel onayladığında kesinleşir.",
    engineNote: "Otelin kendi rezervasyon motoru tanımlanmışsa burada gömülü görünür.",
  },
  closing: {
    title: "Gümüşlük'te gün batımı, kapının önünde.",
    text: "Tarihlerini yaz, müsaitliği aynı gün bildirelim.",
    cta: "Müsaitlik sor",
  },
  contact: {
    title: "İletişim",
    lead: "Adres, saatler ve yol tarifi.",
    phone: "Telefon",
    email: "E-posta",
    reception: "Resepsiyon her gün 08:00–22:00 arası açık.",
  },
  legal: {
    render: "Görseller temsilidir.",
    concept: "Kayra Butik Otel bir konsept çalışmadır. İsim, adres ve fiyatlar örnektir.",
    prices: "Fiyatlar TL, iki kişilik konaklama içindir ve sezona göre değişir.",
  },
};

const en: Texts = {
  whatsappMessage: "Hello, I am writing from your website. I would like to check availability at Kayra Boutique Hotel.",
  nav: {
    items: [
      { slug: "odalar", label: "Rooms" },
      { slug: "restoran-spa", label: "Dining and spa" },
      { slug: "cevre", label: "Area guide" },
      { slug: "galeri", label: "Gallery" },
      { slug: "rezervasyon", label: "Book" },
      { slug: "iletisim", label: "Contact" },
    ],
    cta: "Book",
    menu: "Menu",
  },
  direct: {
    title: "Book direct and enjoy",
    items: ["Best price guarantee", "Free breakfast", "Late check-out (subject to availability)", "A welcome treat"],
  },
  hero: {
    eyebrow: "Gümüşlük, Bodrum · 14 rooms",
    title: "A small white-stone hotel above the bay.",
    text: "Fourteen rooms wrapped in bougainvillea, a quiet bay and a breakfast table that looks out to sea.",
    cta: "Check availability",
    secondary: "See the rooms",
  },
  intro: {
    eyebrow: "Our story",
    title: "A place to slow down",
    text: "Kayra is an old stone house turned hotel. Because it is small, we know everyone by name. The rooms are simple, the balconies wide, the sea a step away.",
    more: "Dining and spa",
  },
  stats: [
    { value: "14", label: "rooms, every one with a view" },
    { value: "3 min", label: "walk to the beach" },
    { value: "1", label: "stone hamam" },
  ],
  rooms: {
    eyebrow: "Stay",
    title: "Rooms",
    lead: "Five room types. Every one has a sea or garden view.",
    from: "Starting price per night",
    perNight: "night",
    size: "m²",
    guests: "guests",
    names: {
      garden: {
        name: "Garden room",
        text: "A calm, shaded room opening onto the bougainvillea garden.",
        features: ["Door to the garden", "Rain shower", "Air conditioning"],
      },
      sea: {
        name: "Sea-view room",
        text: "A bright room with a balcony facing the bay.",
        features: ["Balcony facing the bay", "Rain shower", "Air conditioning"],
      },
      bougain: {
        name: "Bougainvillea suite",
        text: "A suite with a separate lounge and its own terrace.",
        features: ["Private terrace", "Lounge area", "Bathtub"],
      },
      family: {
        name: "Family suite",
        text: "A wide suite with two bedrooms, for up to four guests.",
        features: ["Two bedrooms", "Lounge area", "Garden view"],
      },
      terrace: {
        name: "Terrace suite",
        text: "On the top floor, with breakfast on your own roof terrace.",
        features: ["Roof terrace", "Sunset view", "Breakfast on the terrace"],
      },
    },
    note: "Prices are in Turkish lira, for two guests, and vary by season.",
    times: "Check-in 2 pm, check-out noon",
    all: "All rooms",
    ask: "Ask about this room",
    swipe: "Swipe to browse",
  },
  dining: {
    eyebrow: "Dining and spa",
    title: "Dining and spa",
    lead: "From breakfast to dinner, from the hamam to a massage: a small, careful facility.",
    restaurantTitle: "The bay restaurant",
    restaurantText: "The catch of the day and Aegean herbs in the evening. Tables in the garden, facing the sea.",
    breakfastTitle: "A spread breakfast",
    breakfastText: "Village cheese, warm fried bread, tomatoes from the garden and a pot of tea. On the terrace every morning.",
    spaTitle: "Stone hamam and spa",
    spaText: "A small stone hamam, two massage rooms and a quiet resting area.",
    spaItems: ["Traditional hamam", "Aromatherapy massage", "Scrub and foam", "Facial care"],
    hours: ["Breakfast 8–11 am", "Dinner 7–10 pm", "Spa 10 am–8 pm (by appointment)"],
    more: "Dining and spa",
  },
  guide: {
    eyebrow: "The area",
    title: "Area guide",
    lead: "Places you can reach on foot or with a short drive.",
    items: [
      { place: "Gümüşlük beach", time: "3 min walk", text: "A clear, shallow and calm bay." },
      { place: "Ancient harbour ruins", time: "5 min walk", text: "At sunset the submerged stones come into view." },
      { place: "Market", time: "10 min drive", text: "The local market held on Saturdays." },
      { place: "Yalıkavak marina", time: "20 min drive", text: "Boat trips and restaurants." },
      { place: "Bodrum town", time: "25 min drive", text: "The castle, the marina and an evening stroll." },
    ],
    note: "Times are approximate. Reception can help you arrange transfers and boat trips.",
    more: "Full guide",
  },
  gallery: {
    eyebrow: "Gallery",
    title: "Moments from the bay and the hotel",
    lead: "Stone arches, bougainvillea, the pool and the bay.",
    items: [
      { caption: "Evening in Gümüşlük", photo: "koy-gunbatimi" },
      { caption: "The stone-arched entrance", photo: "tas-kemer" },
      { caption: "The pool", photo: "havuz" },
      { caption: "The terrace suite balcony", photo: "teras" },
      { caption: "A spread breakfast", photo: "kahvalti" },
      { caption: "Bougainvillea", photo: "begonvil" },
      { caption: "The bay from above", photo: "koy-havadan" },
      { caption: "The stone hamam", photo: "hamam" },
      { caption: "Dinner in the garden", photo: "aksam-masasi" },
    ],
    more: "Full gallery",
  },
  booking: {
    title: "Book",
    lead: "Tell us your dates and we will confirm availability by WhatsApp or email.",
    formTitle: "Availability request",
    submit: "Send request",
    checkIn: "Check-in",
    checkOut: "Check-out",
    guests: "Guests",
    room: "Room type",
    rooms: ["Garden room", "Sea-view room", "Bougainvillea suite", "Family suite", "Terrace suite"],
    note: "This is an availability request. The booking is confirmed when the hotel approves it.",
    engineNote: "If the hotel's own booking engine is set up, it appears here embedded.",
  },
  closing: {
    title: "Sunset in Gümüşlük, right at your door.",
    text: "Tell us your dates and we will confirm availability the same day.",
    cta: "Check availability",
  },
  contact: {
    title: "Contact",
    lead: "Address, opening hours and directions.",
    phone: "Phone",
    email: "Email",
    reception: "Reception is open every day from 8 am to 10 pm.",
  },
  legal: {
    render: "Images are representative.",
    concept: "Kayra Boutique Hotel is a concept work. The name, address and prices are examples.",
    prices: "Prices are in Turkish lira, for two guests, and vary by season.",
  },
};

export const content: Record<Locale, Texts> = { tr, en };
