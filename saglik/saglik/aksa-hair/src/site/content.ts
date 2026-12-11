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
  facts: { value: string; label: string }[];
  methods: { title: string; lead: string; notice: string; items: { name: string; title: string; text: string; points: string[] }[] };
  compare: { title: string; lead: string; head: [string, string, string]; rows: [string, string, string][]; note: string };
  recovery: { eyebrow: string; title: string; lead: string; items: { when: string; title: string; text: string }[]; note: string };
  aftercare: { title: string; lead: string; doTitle: string; dontTitle: string; do: string[]; dont: string[] };
  clinic: { title: string; lead: string; items: { title: string; text: string }[]; note: string };
  faq: { title: string; lead: string; more: string; items: { question: string; answer: string }[] };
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
  facts: [
    { value: "3 fotoğraf", label: "Ön değerlendirme için yeterli" },
    { value: "Yazılı plan", label: "İşlemden önce paylaşılır" },
    { value: "FUE · DHI", label: "Değerlendirilen teknikler" },
    { value: "12 ay", label: "Planlı kontrol takibi" },
  ],
  methods: {
    title: "Saç ekimi teknikleri",
    lead: "İki teknik de aynı temele dayanır: kalıcı donör bölgeden alınan kök birimleri (greftler) seyrek alana taşınır. Fark, kanalların nasıl açıldığı ve greftin nasıl yerleştirildiğindedir.",
    notice: "Bu sayfa genel bilgilendirme amaçlıdır. Hangi tekniğin uygun olduğu; dökülme evresi, donör kapasitesi ve saç yapısına göre hekim muayenesinde belirlenir.",
    items: [
      { name: "01 / FUE", title: "FUE yöntemi", text: "Greftler (1–4 kıl içeren kök birimleri) donör bölgeden mikro uçlarla tek tek alınır. Ekim alanında önce kanallar açılır, ardından greftler bu kanallara yerleştirilir.", points: ["Donör bölgede şerit kesi yapılmaz", "Kanal açma ve yerleştirme iki ayrı adımdır", "Geniş açıklıkların planlanmasında sık değerlendirilir"] },
      { name: "02 / DHI", title: "DHI yöntemi", text: "Greftler yine tek tek alınır; yerleştirme ise implanter kalemle yapılır. Kalem, kanalı açarken grefti aynı hareketle yerleştirir; açı ve yön tek tek kontrol edilir.", points: ["Kanal açma ve yerleştirme tek harekettir", "Bazı durumlarda tıraşsız planlanabilir", "Saç çizgisi ve sıklaştırmada sık değerlendirilir"] },
    ],
  },
  compare: {
    title: "FUE ve DHI karşılaştırması",
    lead: "Kısa bir bakış. Tablo genel bilgi verir; kişisel uygunluk muayenede netleşir.",
    head: ["", "FUE", "DHI"],
    rows: [
      ["Greftin alınması", "Mikro uçla tek tek", "Mikro uçla tek tek"],
      ["Kanal açma", "Yerleştirmeden önce, ayrı adımda", "Yerleştirmeyle aynı anda, kalemle"],
      ["Tıraş ihtiyacı", "Ekim alanı genellikle kısaltılır", "Bazı durumlarda tıraşsız planlanabilir"],
      ["Sık değerlendirildiği alan", "Geniş alanlar, tepe bölgesi", "Saç çizgisi, seyrek alanların sıklaştırılması"],
      ["Seans süresi", "Greft sayısına göre, genellikle 6–8 saat", "Greft sayısına göre, genellikle 6–8 saat"],
    ],
    note: "Bazı planlarda iki teknik birlikte kullanılabilir. Karar her zaman hekime aittir.",
  },
  recovery: {
    eyebrow: "İŞLEM SONRASI",
    title: "İyileşme takvimi",
    lead: "Saç ekiminde süreç aylar içinde ilerler. Aşağıdaki çizelge geneldir; her kişide farklı seyredebilir.",
    items: [
      { when: "1–3. gün", title: "İlk günler", text: "Ekim alanında hafif kızarıklık ve alında şişlik görülebilir. İlk yıkama klinikte yapılır." },
      { when: "7–10. gün", title: "Kabuklar dökülür", text: "Düzenli yıkamayla kabuklar dökülür. Masa başı işe dönüş çoğunlukla bu dönemdedir." },
      { when: "2–8. hafta", title: "Şok dökülme", text: "Ekilen kılların bir kısmı dökülebilir. Bu beklenen bir aşamadır; kökler yerinde kalır." },
      { when: "3–4. ay", title: "Yeni çıkışlar", text: "İnce ve yumuşak yeni kıllar görünmeye başlar." },
      { when: "6–9. ay", title: "Belirgin değişim", text: "Kıllar kalınlaşır, yoğunluk ve doku belirginleşir." },
      { when: "12–18. ay", title: "Son değerlendirme", text: "Görünüm genellikle bu dönemde değerlendirilir; kontrol randevusu planlanır." },
    ],
    note: "Süreler ortalama bilgilerdir, sonuç taahhüdü değildir. Kendi takviminizi değerlendirmeyi yapan hekimden öğrenin.",
  },
  aftercare: {
    title: "İşlem sonrası bakım",
    lead: "İlk haftalarda yapılanlar, iyileşmenin rahat geçmesine yardımcı olur. Her hastaya yazılı bakım talimatı verilir.",
    doTitle: "Önerilenler",
    dontTitle: "Kaçınılması gerekenler",
    do: ["Klinikte gösterilen yöntemle, önerilen şampuanla yıka", "İlk günlerde başını hafif yüksekte tutarak uyu", "Önerilen ilaç ve losyonları talimata göre kullan", "Kontrol randevularını aksatma"],
    dont: ["İlk 10 gün ekim alanını kaşıma, ovma veya bastırma", "Ağır spor, havuz ve sauna (hekimin önerdiği süre boyunca)", "Doğrudan güneş; şapka kullanımını hekimine sor", "Sigara ve alkol (önerilen süre boyunca)"],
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
    more: "Tüm soruları gör",
    items: [
      { question: "İlk değerlendirme nasıl başlar?", answer: "İletişim formunu doldur, ardından ön, üst ve yan açıdan çektiğin üç fotoğrafı WhatsApp'tan gönder. Hekim inceledikten sonra yazılı ön değerlendirme sana iletilir." },
      { question: "İşlem ağrılı mı?", answer: "İşlem lokal anestezi altında yapılır. Anestezi uygulanırken kısa süreli bir his olabilir; işlem boyunca rahatsızlık düzeyi kişiden kişiye değişir." },
      { question: "İşe ne zaman dönebilirim?", answer: "Masa başı işlerde çoğu kişi birkaç gün ile on gün arasında döner. Fiziksel işler ve spor için hekimin önerdiği süre beklenmelidir." },
      { question: "Hangi yöntemin bana uygun olduğunu nasıl öğrenirim?", answer: "Yöntem; dökülme evresi, donör kapasitesi ve saç yapısına göre muayenede belirlenir. Bu sayfadaki bilgiler kişiye özel tıbbi öneri değildir." },
      { question: "Donör bölgem yeterli olmazsa ne olur?", answer: "Donör kapasitesi muayenede ölçülür. Yeterli görülmezse alternatif seçenekler ve gerçekçi beklentiler açıkça konuşulur; uygun olmayan işlem önerilmez." },
      { question: "Kimler için uygun olmayabilir?", answer: "Bazı kronik hastalıklar, aktif saç derisi sorunları ya da dökülmenin hızla sürdüğü durumlar ek değerlendirme gerektirir. Uygunluğa yalnızca hekim karar verir." },
      { question: "Fotoğraflarım nerede kullanılır?", answer: "Fotoğraflar özel nitelikli kişisel veri içerebilir. Kullanım amacı, saklama ve paylaşım koşulları klinik tarafından açıkça belirtilmeli ve izin süreci işletilmelidir." },
      { question: "Sonuç ne zaman belli olur?", answer: "Yeni kıllar genellikle 3–4. aydan itibaren görünmeye başlar; son görünüm çoğunlukla 12–18. ayda değerlendirilir. Süreç kişiye göre değişir; ayrıntılar Tedavi süreci sayfasındaki iyileşme takviminde." },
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
  facts: [
    { value: "3 photos", label: "Enough for a first assessment" },
    { value: "Written plan", label: "Shared before the procedure" },
    { value: "FUE · DHI", label: "Techniques assessed" },
    { value: "12 months", label: "Planned follow-up" },
  ],
  methods: {
    title: "Hair restoration techniques",
    lead: "Both techniques share the same idea: follicular units (grafts) are moved from the permanent donor area to thinning areas. The difference is how channels are opened and how grafts are placed.",
    notice: "This page is general information. The right technique depends on your stage of hair loss, donor capacity and hair type, and is decided at examination by the doctor.",
    items: [
      { name: "01 / FUE", title: "FUE technique", text: "Grafts (follicular units of 1–4 hairs) are taken one by one from the donor area with micro punches. Channels are opened in the recipient area first, then grafts are placed into them.", points: ["No strip incision in the donor area", "Opening channels and placing grafts are separate steps", "Often considered for larger areas"] },
      { name: "02 / DHI", title: "DHI technique", text: "Grafts are also taken one by one; placement is done with an implanter pen. The pen opens the channel and places the graft in a single motion, with angle and direction controlled each time.", points: ["Channel and placement in one motion", "Can sometimes be planned without shaving", "Often considered for hairlines and densifying"] },
    ],
  },
  compare: {
    title: "FUE and DHI compared",
    lead: "A quick overview. The table is general; personal suitability is confirmed at examination.",
    head: ["", "FUE", "DHI"],
    rows: [
      ["Graft extraction", "One by one, micro punch", "One by one, micro punch"],
      ["Channel opening", "Before placement, a separate step", "At the same time as placement, with a pen"],
      ["Shaving", "Recipient area is usually trimmed", "Can sometimes be planned unshaven"],
      ["Often considered for", "Larger areas, the crown", "Hairline, densifying thinning areas"],
      ["Session length", "Depends on grafts, usually 6–8 hours", "Depends on grafts, usually 6–8 hours"],
    ],
    note: "Some plans combine both techniques. The decision always rests with the doctor.",
  },
  recovery: {
    eyebrow: "AFTER THE PROCEDURE",
    title: "Recovery timeline",
    lead: "Hair restoration unfolds over months. The timeline below is general and can differ from person to person.",
    items: [
      { when: "Days 1–3", title: "First days", text: "Mild redness in the recipient area and some forehead swelling can occur. The first wash is done at the clinic." },
      { when: "Days 7–10", title: "Scabs shed", text: "With regular washing the scabs fall away. Most people return to desk work around this time." },
      { when: "Weeks 2–8", title: "Shock loss", text: "Some transplanted hairs may shed. This is an expected phase; the roots stay in place." },
      { when: "Months 3–4", title: "New growth", text: "Fine, soft new hairs start to appear." },
      { when: "Months 6–9", title: "Visible change", text: "Hairs thicken; density and texture become clearer." },
      { when: "Months 12–18", title: "Final review", text: "The outcome is usually reviewed in this period at a planned check-up." },
    ],
    note: "Timings are averages, not a promise of results. Ask the doctor who assesses you about your own timeline.",
  },
  aftercare: {
    title: "Aftercare",
    lead: "What you do in the first weeks helps recovery go smoothly. Every patient receives written aftercare instructions.",
    doTitle: "Recommended",
    dontTitle: "Avoid",
    do: ["Wash as shown at the clinic, with the recommended shampoo", "Sleep with your head slightly raised for the first nights", "Use prescribed medication and lotions as instructed", "Keep your check-up appointments"],
    dont: ["Scratching, rubbing or pressing the area for the first 10 days", "Heavy exercise, pools and saunas (for the period advised)", "Direct sun; ask your doctor about wearing a hat", "Smoking and alcohol (for the period advised)"],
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
    more: "See all questions",
    items: [
      { question: "How does the first assessment start?", answer: "Fill in the form, then send three photos (front, top and side) on WhatsApp. After the doctor reviews them, you receive a written first assessment." },
      { question: "Does the procedure hurt?", answer: "The procedure is done under local anaesthetic. You may feel a brief sensation while it is applied; comfort during the procedure varies from person to person." },
      { question: "When can I go back to work?", answer: "For desk jobs most people return within a few days to ten days. For physical work and sport, wait for the period your doctor advises." },
      { question: "How do I know which method is right for me?", answer: "The method depends on your stage of hair loss, donor capacity and hair type, and is decided at examination. This page is not personal medical advice." },
      { question: "What if my donor area is not enough?", answer: "Donor capacity is measured at examination. If it is not sufficient, alternatives and realistic expectations are discussed openly; an unsuitable procedure is not recommended." },
      { question: "Who might not be suitable?", answer: "Some chronic conditions, active scalp problems or rapidly progressing hair loss need further assessment. Only the doctor decides on suitability." },
      { question: "How will my photos be used?", answer: "Photos may contain sensitive personal data. The clinic should clearly explain purpose, storage and sharing, and follow its permission process." },
      { question: "When will results be clear?", answer: "New hairs usually start to appear from months 3–4; the final look is mostly reviewed at months 12–18. It varies by person; see the recovery timeline on the Treatment journey page." },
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
