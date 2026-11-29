// Mola Kahve: menü verisi ve tüm metinler. KONSEPT ÇALIŞMA, her bilgi örnektir.
// Yasal kurallar (plan, bölüm 9): menüde servis, kuver veya masa ücreti ifadesi yok;
// sitedeki fiyat işletmedekiyle aynı olmalıdır.
import type { Locale } from "@/kit/locales";
import type { PhotoKey } from "./Photo";

export type L = Record<Locale, string>;
export type MenuItem = { id: string; name: L; note?: L; price: number; fav?: boolean; photo?: PhotoKey; veg?: boolean };
export type MenuCategory = { id: string; title: L; note?: L; items: MenuItem[] };

// "Şu an açık mı?" rozeti için. Gün: 0 = Pazar … 6 = Cumartesi. Saatler İstanbul saatidir.
export const schedule = { days: [0, 1, 2, 3, 4, 5, 6], opens: "08:00", closes: "20:00" };

export const menu: MenuCategory[] = [
  {
    id: "kahve",
    title: { tr: "Kahveler", en: "Coffee" },
    note: { tr: "Yulaf ya da badem sütü +25 TL", en: "Oat or almond milk +25 TRY" },
    items: [
      { id: "espresso", name: { tr: "Espresso", en: "Espresso" }, price: 90 },
      { id: "americano", name: { tr: "Americano", en: "Americano" }, price: 110 },
      { id: "flat-white", name: { tr: "Flat white", en: "Flat white" }, note: { tr: "Çift shot, ipeksi süt", en: "Double shot, silky milk" }, price: 135, fav: true, photo: "flat-white" },
      { id: "latte", name: { tr: "Latte", en: "Latte" }, price: 140, photo: "latte" },
      { id: "filtre", name: { tr: "Filtre kahve", en: "Filter coffee" }, note: { tr: "Günün çekirdeği, V60", en: "Bean of the day, V60" }, price: 120, fav: true, photo: "filter-coffee" },
      { id: "turk", name: { tr: "Türk kahvesi", en: "Turkish coffee" }, note: { tr: "Közde, lokumla", en: "On the embers, with Turkish delight" }, price: 100 },
    ],
  },
  {
    id: "soguk",
    title: { tr: "Soğuklar", en: "Cold drinks" },
    items: [
      { id: "cold-brew", name: { tr: "Cold brew", en: "Cold brew" }, note: { tr: "18 saat demlenir", en: "Brewed for 18 hours" }, price: 150 },
      { id: "iced-latte", name: { tr: "Buzlu latte", en: "Iced latte" }, price: 150 },
      { id: "limonata", name: { tr: "Ev yapımı limonata", en: "Homemade lemonade" }, note: { tr: "Taze nane ile", en: "With fresh mint" }, price: 110, veg: true },
    ],
  },
  {
    id: "kahvalti",
    title: { tr: "Kahvaltı", en: "Breakfast" },
    note: { tr: "Her gün 08:00 – 13:00", en: "Every day 8 am – 1 pm" },
    items: [
      { id: "kahvalti-tabagi", name: { tr: "Mola kahvaltı tabağı", en: "Mola breakfast plate" }, note: { tr: "Ekşi maya, poşe yumurta, otlu peynir, mevsim yeşillikleri", en: "Sourdough, poached egg, herbed cheese, seasonal greens" }, price: 420, photo: "kahvalti" },
      { id: "granola", name: { tr: "Granola kasesi", en: "Granola bowl" }, note: { tr: "Süzme yoğurt, mevsim meyvesi, bal", en: "Strained yoghurt, seasonal fruit, honey" }, price: 190, photo: "granola", veg: true },
      { id: "tost", name: { tr: "Kaşarlı ekşi maya tost", en: "Sourdough cheese toastie" }, price: 210 },
    ],
  },
  {
    id: "tatli",
    title: { tr: "Fırından", en: "From the oven" },
    note: { tr: "Her sabah mutfağımızda", en: "Baked in our kitchen every morning" },
    items: [
      { id: "kruvasan", name: { tr: "Tereyağlı kruvasan", en: "Butter croissant" }, price: 130, fav: true, photo: "croissant", veg: true },
      { id: "brownie", name: { tr: "Brownie", en: "Brownie" }, note: { tr: "Bitter çikolata, deniz tuzu", en: "Dark chocolate, sea salt" }, price: 140, veg: true },
      { id: "cheesecake", name: { tr: "Limonlu cheesecake", en: "Lemon cheesecake" }, price: 175, veg: true },
      { id: "tarcinli", name: { tr: "Tarçınlı çörek", en: "Cinnamon bun" }, price: 120, veg: true },
    ],
  },
  {
    id: "cekirdek",
    title: { tr: "Evinize çekirdek", en: "Beans to take home" },
    note: { tr: "Dilerseniz demleme yönteminize göre öğütürüz", en: "We grind to your brew method on request" },
    items: [
      { id: "cekirdek-250", name: { tr: "Günün çekirdeği, 250 g", en: "Bean of the day, 250 g" }, note: { tr: "Etiyopya Yirgacheffe, yıkanmış", en: "Ethiopia Yirgacheffe, washed" }, price: 480, photo: "cekirdek-paket" },
      { id: "espresso-250", name: { tr: "Mola espresso harmanı, 250 g", en: "Mola espresso blend, 250 g" }, note: { tr: "Brezilya ve Kolombiya", en: "Brazil and Colombia" }, price: 420 },
    ],
  },
];

export const formatTRY = (v: number, lang: Locale) =>
  new Intl.NumberFormat(lang === "tr" ? "tr-TR" : "en-GB", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(v);

type Titled = { title: string; text: string };

export type Texts = {
  whatsappMessage: string;
  nav: { items: { slug: string; label: string }[]; cta: string; menu: string };
  status: { open: string; opensToday: string; opensTomorrow: string; opensTuesday: string };
  hero: { eyebrow: string; title: string; text: string; cta: string; secondary: string };
  amenities: { label: string; icon: "wifi" | "plug" | "leaf" | "paw" }[];
  favs: { title: string; lead: string; tag: string };
  bean: { kicker: string; title: string; origin: string; text: string; specs: { label: string; value: string }[]; notesTitle: string; notes: string[]; cta: string };
  breakfast: { kicker: string; title: string; text: string; hours: string; cta: string };
  room: { quote: string; text: string };
  menuPage: { title: string; lead: string; priceNote: string; qrTitle: string; qrText: string; all: string; veg: string; order: string };
  takeHome: { kicker: string; title: string; text: string; cta: string };
  order: {
    title: string;
    lead: string;
    steps: Titled[];
    add: string;
    remove: string;
    summary: string;
    empty: string;
    total: string;
    pickup: string;
    pickupOptions: string[];
    name: string;
    note: string;
    notePlaceholder: string;
    send: string;
    payNote: string;
    message: { hello: string; pickup: string; name: string; note: string; total: string; thanks: string };
    teaser: { kicker: string; title: string; text: string; cta: string };
  };
  about: { title: string; lead: string; paragraphs: string[]; points: Titled[]; quote: string };
  contact: { title: string; lead: string; formTitle: string; submit: string; hoursTitle: string };
  info: {
    hoursTitle: string;
    hours: { day: string; time: string }[];
    addressTitle: string;
    phoneTitle: string;
    directions: string;
    whatsapp: string;
    transport: string;
  };
  legal: { prices: string; concept: string; render: string };
  // Fotoğrafların alternatif metinleri (ekran okuyucular için)
  photos: { interior: string; points: [string, string, string]; barista: string; roasting: string; breakfast: string; granola: string; beans: string; vitrin: string };
};

const tr: Texts = {
  whatsappMessage: "Merhaba, Mola Kahve'ye siteden yazıyorum.",
  nav: {
    items: [
      { slug: "menu", label: "Menü" },
      { slug: "siparis", label: "Gel-al sipariş" },
      { slug: "hakkimizda", label: "Hakkımızda" },
      { slug: "iletisim", label: "İletişim" },
    ],
    cta: "Sipariş verin",
    menu: "Menü",
  },
  status: {
    open: "Şu an açığız · 20:00'ye kadar",
    opensToday: "Bugün 08:00'de açılıyoruz",
    opensTomorrow: "Yarın 08:00'de açılıyoruz",
    opensTuesday: "Yakında açılıyoruz",
  },
  hero: {
    eyebrow: "Moda, Kadıköy · Specialty coffee",
    title: "Bir mola, bir kahve.",
    text: "Mahallenin köşesinde küçük bir kafe. Her hafta taze kavrulan çekirdekler, sabah fırından çıkan kruvasanlar ve acelesi olmayan masalar.",
    cta: "Gel-al sipariş verin",
    secondary: "Menüye bakın",
  },
  amenities: [
    { label: "Ücretsiz Wi-Fi", icon: "wifi" },
    { label: "Her masada priz", icon: "plug" },
    { label: "Bitkisel süt", icon: "leaf" },
    { label: "Evcil dostu", icon: "paw" },
  ],
  favs: { title: "Mahallenin favorileri", lead: "En çok sipariş edilen üç şey. Kruvasanlar genelde öğlene kadar biter.", tag: "Favori" },
  bean: {
    kicker: "Günün çekirdeği",
    title: "Etiyopya Yirgacheffe",
    origin: "Gedeo bölgesi · 1.900–2.100 m",
    text: "Bu hafta filtre kahvede ve evinize götürebileceğiniz paketlerde, çiçeksi ve meyveli bir Etiyopya var. Çekirdeklerimizi Kadıköy'deki küçük bir kavurmacıdan her hafta taze alıyoruz.",
    specs: [
      { label: "İşleme", value: "Yıkanmış" },
      { label: "Kavrum", value: "Açık" },
      { label: "Demleme", value: "V60 · Chemex" },
    ],
    notesTitle: "Tadım notları",
    notes: ["Bergamot", "Şeftali", "Çiçek balı"],
    cta: "Bir paket ayırtın",
  },
  breakfast: {
    kicker: "Kahvaltı",
    title: "Güne yavaş başlayın.",
    text: "Ekşi maya ekmek, poşe yumurta, otlu peynir ve mevsim yeşillikleri. Yanında bir flat white ya da filtre kahve.",
    hours: "Her gün 08:00 – 13:00",
    cta: "Kahvaltı menüsü",
  },
  room: {
    quote: "Masa, kahveniz bitince değil, siz kalkınca boşalır.",
    text: "Yirmi kişilik salonumuzda dizüstü bilgisayarınızla çalışabilir, bir kitapla saatlerce oturabilirsiniz.",
  },
  menuPage: {
    title: "Menü",
    lead: "Her şey o gün hazırlanır. Biten, biter.",
    priceNote: "Fiyatlar TL cinsindendir ve kafedeki fiyatlarla aynıdır.",
    qrTitle: "Masadaki QR menü",
    qrText: "Masanızdaki kodu telefonunuzla okutun, bu menü açılsın.",
    all: "Tüm menüyü görün",
    veg: "Vejetaryen",
    order: "Gel-al sipariş verin",
  },
  takeHome: {
    kicker: "Evinize Mola",
    title: "Sevdiğiniz kahveyi evinize götürün.",
    text: "Günün çekirdeğini ya da espresso harmanımızı 250 gramlık paketlerde satıyoruz. Dilerseniz demleme yönteminize göre öğütüyoruz.",
    cta: "Pakete göz atın",
  },
  order: {
    title: "Gel-al sipariş",
    lead: "Siparişinizi şimdi verin, kuyrukta beklemeden gelip alın. Siparişiniz WhatsApp'tan bize ulaşır, hazır olunca haber veririz.",
    steps: [
      { title: "Seçin", text: "Kahvenizi ve yanına ne isterseniz ekleyin." },
      { title: "Saat verin", text: "Ne zaman uğrayacağınızı seçin." },
      { title: "Gönderin", text: "Sipariş WhatsApp'tan bize düşer, siz gelince hazır olur." },
    ],
    add: "Ekle",
    remove: "Azalt",
    summary: "Siparişiniz",
    empty: "Henüz bir şey eklemediniz.",
    total: "Toplam",
    pickup: "Ne zaman alacaksınız?",
    pickupOptions: ["15 dakika sonra", "30 dakika sonra", "1 saat sonra"],
    name: "Adınız",
    note: "Not",
    notePlaceholder: "Yulaf sütü, az şekerli…",
    send: "WhatsApp'tan sipariş ver",
    payNote: "Ödeme, siparişinizi alırken kasada yapılır.",
    message: {
      hello: "Merhaba, gel-al sipariş vermek istiyorum:",
      pickup: "Alış",
      name: "İsim",
      note: "Not",
      total: "Toplam",
      thanks: "Teşekkürler!",
    },
    teaser: {
      kicker: "Kuyrukta beklemeyin",
      title: "Siparişiniz hazır olsun, siz gelin.",
      text: "Kahvenizi ve kruvasanınızı siteden seçin, alış saatini belirtin. Siparişiniz WhatsApp'tan bize ulaşır.",
      cta: "Gel-al sipariş verin",
    },
  },
  about: {
    title: "Hakkımızda",
    lead: "Moda'nın köşesinde, yirmi kişilik bir mahalle kafesi.",
    paragraphs: [
      "Mola, sabah işe giderken uğranan, öğleden sonra bir kitapla oturulan bir yer olsun diye açıldı.",
      "Kahve çekirdeklerimizi Kadıköy'deki küçük bir kavurmacıdan her hafta taze alıyoruz. Kruvasanları, brownie'leri ve cheesecake'leri her sabah kendi mutfağımızda hazırlıyoruz.",
    ],
    points: [
      { title: "Taze kavrum", text: "Çekirdekler her hafta, kavrulduktan birkaç gün sonra bize gelir." },
      { title: "Ev yapımı", text: "Kruvasan, brownie ve cheesecake sabahları mutfağımızda." },
      { title: "Acele yok", text: "Dizüstünüzle çalışın, kitabınızı okuyun; masa sizin." },
    ],
    quote: "Bir fincan kahvenin yanına biraz zaman.",
  },
  contact: {
    title: "İletişim",
    lead: "Adres, saatler ve bize bir not bırakmak için form.",
    formTitle: "Bize yazın",
    submit: "Gönder",
    hoursTitle: "Saatler ve adres",
  },
  info: {
    hoursTitle: "Çalışma saatleri",
    hours: [
      { day: "Her gün", time: "08:00 – 20:00" },
      { day: "Kahvaltı", time: "08:00 – 13:00" },
    ],
    addressTitle: "Adres",
    phoneTitle: "Telefon",
    directions: "Yol tarifi alın",
    whatsapp: "WhatsApp'tan yazın",
    transport: "Moda Caddesi üzerinde, tramvay durağına 2 dakika.",
  },
  legal: {
    prices: "Fiyatlar TL cinsindendir ve kafedeki fiyatlarla aynıdır.",
    concept: "Mola Kahve bir konsept çalışmadır. İsim, adres ve fiyatlar örnektir.",
    render: "Görseller temsilidir.",
  },
  photos: {
    interior: "Ahşap masalı, çiçekli, sıcak ışıklı kafe salonu",
    points: ["Kavurma kazanında taze kavrulmuş çekirdekler", "Tahta üstünde tereyağlı kruvasanlar", "Güneş alan sakin bir köşe masa"],
    barista: "Barista fincana süt dökerek latte art yapıyor",
    roasting: "Kavurma kazanında çekirdekler",
    breakfast: "Ekşi maya üzerinde poşe yumurtalı kahvaltı tabağı",
    granola: "Meyveli granola kasesi ve latte",
    beans: "Kraft kâğıdı kahve paketi",
    vitrin: "Tatlı vitrininde brownie ve kekler",
  },
};

const en: Texts = {
  whatsappMessage: "Hello Mola Kahve, I am writing from your website.",
  nav: {
    items: [
      { slug: "menu", label: "Menu" },
      { slug: "siparis", label: "Order ahead" },
      { slug: "hakkimizda", label: "About" },
      { slug: "iletisim", label: "Contact" },
    ],
    cta: "Order ahead",
    menu: "Menu",
  },
  status: {
    open: "Open now · until 8 pm",
    opensToday: "Opening today at 8 am",
    opensTomorrow: "Opening tomorrow at 8 am",
    opensTuesday: "Opening soon",
  },
  hero: {
    eyebrow: "Moda, Kadıköy · Specialty coffee",
    title: "A break, a coffee.",
    text: "A small café on the corner of the neighbourhood. Beans roasted fresh every week, croissants straight from the oven and tables with no hurry.",
    cta: "Order ahead",
    secondary: "See the menu",
  },
  amenities: [
    { label: "Free Wi-Fi", icon: "wifi" },
    { label: "Sockets at every table", icon: "plug" },
    { label: "Plant milks", icon: "leaf" },
    { label: "Pet friendly", icon: "paw" },
  ],
  favs: { title: "Neighbourhood favourites", lead: "The three things people order most. Croissants usually sell out by noon.", tag: "Favourite" },
  bean: {
    kicker: "Bean of the day",
    title: "Ethiopia Yirgacheffe",
    origin: "Gedeo zone · 1,900–2,100 m",
    text: "This week our filter coffee and take-home bags feature a floral, fruity Ethiopian. We buy our beans fresh every week from a small roaster in Kadıköy.",
    specs: [
      { label: "Process", value: "Washed" },
      { label: "Roast", value: "Light" },
      { label: "Brew", value: "V60 · Chemex" },
    ],
    notesTitle: "Tasting notes",
    notes: ["Bergamot", "Peach", "Blossom honey"],
    cta: "Reserve a bag",
  },
  breakfast: {
    kicker: "Breakfast",
    title: "Start the day slowly.",
    text: "Sourdough, poached egg, herbed cheese and seasonal greens. With a flat white or a filter coffee.",
    hours: "Every day 8 am – 1 pm",
    cta: "Breakfast menu",
  },
  room: {
    quote: "A table frees up when you get up, not when your coffee is done.",
    text: "Work on your laptop or sit with a book for hours in our twenty-seat room.",
  },
  menuPage: {
    title: "Menu",
    lead: "Everything is made that day. When it is gone, it is gone.",
    priceNote: "Prices are in Turkish lira and the same as in the café.",
    qrTitle: "QR menu at your table",
    qrText: "Scan the code on your table to open this menu on your phone.",
    all: "See the full menu",
    veg: "Vegetarian",
    order: "Order ahead",
  },
  takeHome: {
    kicker: "Mola at home",
    title: "Take your favourite coffee home.",
    text: "We sell the bean of the day and our espresso blend in 250 g bags, ground for your brew method if you like.",
    cta: "See the bags",
  },
  order: {
    title: "Order ahead",
    lead: "Order now and pick it up without queuing. Your order reaches us on WhatsApp and we let you know when it is ready.",
    steps: [
      { title: "Choose", text: "Pick your coffee and anything to go with it." },
      { title: "Set a time", text: "Tell us when you will drop by." },
      { title: "Send", text: "The order lands on our WhatsApp and is ready when you arrive." },
    ],
    add: "Add",
    remove: "Remove one",
    summary: "Your order",
    empty: "Nothing added yet.",
    total: "Total",
    pickup: "When will you pick it up?",
    pickupOptions: ["In 15 minutes", "In 30 minutes", "In 1 hour"],
    name: "Your name",
    note: "Note",
    notePlaceholder: "Oat milk, less sugar…",
    send: "Order on WhatsApp",
    payNote: "You pay at the counter when you pick up your order.",
    message: {
      hello: "Hello, I would like to place a pick-up order:",
      pickup: "Pick-up",
      name: "Name",
      note: "Note",
      total: "Total",
      thanks: "Thank you!",
    },
    teaser: {
      kicker: "Skip the queue",
      title: "Your order is ready when you arrive.",
      text: "Choose your coffee and croissant on the site and set a pick-up time. Your order reaches us on WhatsApp.",
      cta: "Order ahead",
    },
  },
  about: {
    title: "About",
    lead: "A twenty-seat neighbourhood café on a corner in Moda.",
    paragraphs: [
      "Mola opened to be a place you drop into on the way to work and sit with a book in the afternoon.",
      "We buy our beans fresh every week from a small roaster in Kadıköy. We bake the croissants, brownies and cheesecakes in our own kitchen every morning.",
    ],
    points: [
      { title: "Fresh roast", text: "Beans reach us a few days after roasting, every week." },
      { title: "Homemade", text: "Croissants, brownies and cheesecake from our kitchen every morning." },
      { title: "No hurry", text: "Work on your laptop, read your book; the table is yours." },
    ],
    quote: "A little time next to a cup of coffee.",
  },
  contact: {
    title: "Contact",
    lead: "Address, hours and a form to leave us a note.",
    formTitle: "Write to us",
    submit: "Send",
    hoursTitle: "Hours and address",
  },
  info: {
    hoursTitle: "Opening hours",
    hours: [
      { day: "Every day", time: "8 am – 8 pm" },
      { day: "Breakfast", time: "8 am – 1 pm" },
    ],
    addressTitle: "Address",
    phoneTitle: "Phone",
    directions: "Get directions",
    whatsapp: "Message us on WhatsApp",
    transport: "On Moda Avenue, 2 minutes from the tram stop.",
  },
  legal: {
    prices: "Prices are in Turkish lira and the same as in the café.",
    concept: "Mola Kahve is a concept work. The name, address and prices are examples.",
    render: "Images are representative.",
  },
  photos: {
    interior: "A warm café room with wooden tables and flowers",
    points: ["Freshly roasted beans in the roaster", "Butter croissants on a wooden board", "A quiet sunlit corner table"],
    barista: "A barista pouring latte art into a cup",
    roasting: "Beans in the roaster",
    breakfast: "Breakfast plate with poached egg on sourdough",
    granola: "A fruit granola bowl and a latte",
    beans: "A kraft paper coffee bag",
    vitrin: "Brownies and cakes in the pastry case",
  },
};

export const content: Record<Locale, Texts> = { tr, en };
