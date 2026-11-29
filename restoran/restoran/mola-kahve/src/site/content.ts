// Mola Kahve: menü verisi ve tüm metinler. KONSEPT ÇALIŞMA, her bilgi örnektir.
// Yasal kurallar (plan, bölüm 9): menüde servis, kuver veya masa ücreti ifadesi yok;
// sitedeki fiyat işletmedekiyle aynı olmalıdır.
import type { Locale } from "@/kit/locales";
import type { PhotoKey } from "./Photo";

export type L = Record<Locale, string>;
export type MenuItem = { name: L; note?: L; price: number; fav?: boolean; photo?: PhotoKey };
export type MenuCategory = { id: string; title: L; items: MenuItem[] };

export const menu: MenuCategory[] = [
  {
    id: "kahve",
    title: { tr: "Kahveler", en: "Coffee" },
    items: [
      { name: { tr: "Espresso", en: "Espresso" }, price: 90 },
      { name: { tr: "Americano", en: "Americano" }, price: 110 },
      { name: { tr: "Flat white", en: "Flat white" }, note: { tr: "Çift shot, ipeksi süt", en: "Double shot, silky milk" }, price: 135, fav: true, photo: "flat-white" },
      { name: { tr: "Latte", en: "Latte" }, price: 140 },
      { name: { tr: "Filtre kahve", en: "Filter coffee" }, note: { tr: "Günün çekirdeği", en: "Bean of the day" }, price: 120, fav: true, photo: "filter-coffee" },
      { name: { tr: "Türk kahvesi", en: "Turkish coffee" }, note: { tr: "Közde", en: "On the embers" }, price: 100 },
    ],
  },
  {
    id: "soguk",
    title: { tr: "Soğuklar", en: "Cold drinks" },
    items: [
      { name: { tr: "Cold brew", en: "Cold brew" }, note: { tr: "18 saat demlenir", en: "Brewed for 18 hours" }, price: 150 },
      { name: { tr: "Ev yapımı limonata", en: "Homemade lemonade" }, note: { tr: "Nane ile", en: "With mint" }, price: 110 },
      { name: { tr: "Buzlu çay", en: "Iced tea" }, price: 100 },
    ],
  },
  {
    id: "atistirmalik",
    title: { tr: "Tatlı ve atıştırmalık", en: "Sweet and savoury" },
    items: [
      { name: { tr: "Tereyağlı kruvasan", en: "Butter croissant" }, price: 130, fav: true, photo: "croissant" },
      { name: { tr: "Brownie", en: "Brownie" }, note: { tr: "Bitter çikolata", en: "Dark chocolate" }, price: 140 },
      { name: { tr: "Limonlu cheesecake", en: "Lemon cheesecake" }, price: 175 },
      { name: { tr: "Kaşarlı tost", en: "Cheese toastie" }, price: 190 },
      { name: { tr: "Granola kasesi", en: "Granola bowl" }, note: { tr: "Yoğurt ve mevsim meyvesi", en: "Yoghurt and seasonal fruit" }, price: 160 },
    ],
  },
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
  hero: { eyebrow: string; title: string; text: string; cta: string };
  favs: { title: string; lead: string };
  menuPage: { title: string; lead: string; priceNote: string; qrTitle: string; qrText: string; all: string };
  about: { title: string; lead: string; paragraphs: string[]; points: { title: string; text: string }[] };
  contact: { title: string; lead: string; formTitle: string; submit: string; hoursTitle: string };
  legal: { prices: string; concept: string; render: string };
  // Fotoğrafların alternatif metinleri (ekran okuyucular için)
  photos: { interior: string; points: [string, string, string] };
};

const tr: Texts = {
  whatsappMessage: "Merhaba, siteden yazıyorum.",
  nav: {
    items: [
      { slug: "menu", label: "Menü" },
      { slug: "hakkimizda", label: "Hakkımızda" },
      { slug: "iletisim", label: "İletişim" },
    ],
    cta: "Menüye bak",
    menu: "Menü",
  },
  hero: {
    eyebrow: "Kadıköy · Her gün 08:00–20:00",
    title: "Bir mola, bir kahve.",
    text: "Küçük bir mahalle kafesi. Taze kavrulmuş çekirdek, ev yapımı tatlılar ve acelesi olmayan masalar.",
    cta: "Menüye bak",
  },
  favs: { title: "Bugünün favorileri", lead: "En çok sipariş edilen üç şey." },
  menuPage: {
    title: "Menü",
    lead: "Her şey o gün hazırlanır. Biten, biter.",
    priceNote: "Fiyatlar TL cinsindendir ve kafedeki fiyatlarla aynıdır.",
    qrTitle: "QR menü",
    qrText: "Masada telefonundan okut, bu menü açılsın.",
    all: "Tüm menü",
  },
  about: {
    title: "Hakkımızda",
    lead: "Mahallenin köşesinde, yirmi kişilik bir kafe.",
    paragraphs: [
      "Mola, sabah işe giderken uğranan, öğleden sonra kitapla oturulan bir yer olsun diye açıldı.",
      "Kahve çekirdeklerini küçük bir kavurmacıdan alıyoruz. Tatlıları sabahları kendimiz yapıyoruz.",
    ],
    points: [
      { title: "Taze kavrum", text: "Çekirdekler her hafta taze gelir." },
      { title: "Ev yapımı", text: "Kruvasan, brownie ve cheesecake mutfağımızda." },
      { title: "Acele yok", text: "Masa, kahven bitince değil sen kalkınca boşalır." },
    ],
  },
  contact: {
    title: "İletişim",
    lead: "Adres, saatler ve bize bir not bırakmak için form.",
    formTitle: "Bize yaz",
    submit: "Gönder",
    hoursTitle: "Saatler ve adres",
  },
  legal: {
    prices: "Fiyatlar TL cinsindendir ve kafedeki fiyatlarla aynıdır.",
    concept: "Mola Kahve bir konsept çalışmadır. İsim, adres ve fiyatlar örnektir.",
    render: "Görseller temsilidir.",
  },
  photos: {
    interior: "Ahşap masalı, çiçekli, sıcak ışıklı kafe salonu",
    points: ["Kavurma kazanında taze kavrulmuş çekirdekler", "Tahta üstünde tereyağlı kruvasanlar", "Güneş alan sakin bir köşe masa"],
  },
};

const en: Texts = {
  whatsappMessage: "Hello, I am writing from your website.",
  nav: {
    items: [
      { slug: "menu", label: "Menu" },
      { slug: "hakkimizda", label: "About" },
      { slug: "iletisim", label: "Contact" },
    ],
    cta: "See the menu",
    menu: "Menu",
  },
  hero: {
    eyebrow: "Kadıköy · Every day 8 am–8 pm",
    title: "A break, a coffee.",
    text: "A small neighbourhood café. Freshly roasted beans, homemade sweets and tables with no hurry.",
    cta: "See the menu",
  },
  favs: { title: "Today's favourites", lead: "The three things people order most." },
  menuPage: {
    title: "Menu",
    lead: "Everything is made that day. When it is gone, it is gone.",
    priceNote: "Prices are in Turkish lira and the same as in the café.",
    qrTitle: "QR menu",
    qrText: "Scan it at your table to open this menu on your phone.",
    all: "Full menu",
  },
  about: {
    title: "About",
    lead: "A twenty-seat café on the corner of the neighbourhood.",
    paragraphs: [
      "Mola opened to be a place you drop into on the way to work and sit with a book in the afternoon.",
      "We buy our beans from a small roaster. We make the sweets ourselves every morning.",
    ],
    points: [
      { title: "Fresh roast", text: "New beans arrive every week." },
      { title: "Homemade", text: "Croissants, brownies and cheesecake from our own kitchen." },
      { title: "No hurry", text: "A table frees up when you get up, not when your coffee is done." },
    ],
  },
  contact: {
    title: "Contact",
    lead: "Address, hours and a form to leave us a note.",
    formTitle: "Write to us",
    submit: "Send",
    hoursTitle: "Hours and address",
  },
  legal: {
    prices: "Prices are in Turkish lira and the same as in the café.",
    concept: "Mola Kahve is a concept work. The name, address and prices are examples.",
    render: "Images are representative.",
  },
  photos: {
    interior: "A warm café room with wooden tables and flowers",
    points: ["Freshly roasted beans in the roaster", "Butter croissants on a wooden board", "A quiet sunlit corner table"],
  },
};

export const content: Record<Locale, Texts> = { tr, en };
