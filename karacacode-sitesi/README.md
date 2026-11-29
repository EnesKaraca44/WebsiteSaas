# KaracaCode — ajans sitesi

Otomasyonun işletmelere gönderdiği bağlantının açtığı site. Görsel dil:
`sticler/sticler/ajans-sitesi1/şablon2` (koyu tema). İçerik ve form altyapısı
`ajans-sitesi` projesinden alındı; o proje olduğu gibi duruyor.

**Hedef kitle teknolojiden anlamayan işletme sahipleri.** Bu yüzden sitede teknik terim yok,
dil sade, ve her sayfada "ne yapıyorsunuz, ne kadar sürer, nasıl başlarım" sorusunun cevabı görünür.
Yeni metin eklerken bu kurala uyun.

## Çalıştırma

```bash
npm install      # node_modules yoksa
npm run dev      # http://localhost:3000
npm run build    # yayın öncesi kontrol
```

## Sayfalar

| Adres | İçerik |
| --- | --- |
| `/tr` | Ana sayfa: örnek siteleri döndüren vitrin, "İşletmeniz hangi sektörde?" kartları, 4 adım, örnekler, sitede neler var, sözümüz, SSS, demo formu |
| `/tr/ornek-siteler` | 20 örnek site (sektör ve görünüme göre süzme, "Telefonda gör", "Bu tasarımı istiyorum") + sorun/çözüm örnekleri |
| `/tr/nasil-calisiyoruz` | 4 adım, sizden istediklerimiz, hazır site kurucularla fark, "merak edenler için" teknoloji notu |
| `/tr/paketler` | Standart / Premium / Aylık bakım ("Kimler için?") + SSS |
| `/tr/iletisim` | Kısa demo formu (sektör + iletişim bilgileri), WhatsApp, iletişim bilgileri, SSS |
| `/tr/dis-klinigi` … `/tr/surucu-kursu` | 9 sektör sayfası; restoran, otel ve beach club'da komisyon hesaplayıcı var |

"Bu tasarımı istiyorum" sektör sayfasındaki forma `?tasarim=<slug>` ile gider; formda sektör
seçili gelir, seçilen tasarım kayda "beğenilen tasarım" olarak düşer.

Her sayfanın İngilizcesi `/en/...` altında.

## Neyi nereden değiştirirsiniz?

- **Telefon, WhatsApp, e-posta, adres, alan adı:** `src/kit/config.ts` (alan adı hâlâ yer tutucu).
  `whatsappNumbers` içinde birden çok hat varsa her ziyaretçi bunlardan birine rastgele yönlenir;
  aynı ziyaretçi hep aynı hatta düşer (`src/kit/components/WhatsAppSplit.tsx`).
- **Tüm metinler (TR + EN):** `src/site/content.ts`.
- **Demo listesi (20 tasarım):** `src/site/works.ts`. Demolar yayına alınınca
  `.env` içine `NEXT_PUBLIC_DEMO_BASE=https://{slug}.alanadiniz.com` yazılır, kartlarda "Siteyi aç" bağlantısı çıkar.
- **Renkler ve yazı tipleri:** `src/app/globals.css` ve `src/site/layout.tsx`.
- **Demo ekran görüntüleri:** `public/works/<slug>.jpg` (1440×900) ve `<slug>-m.jpg` (390×844).
  `node scripts/shot-demo.mjs` ile Chrome'dan çekilir (kullanım dosyanın başında; çerez kutusu görünmez).
  Görüntü yoksa kartta demonun renkleriyle şematik önizleme çizilir.

## Örnek siteleri gezilebilir yapmak (`npm run demos`)

20 örnek site ayrı projelerdir (`../saglik`, `../insaat`, `../restoran`, `../kres`, `../surucu` …). Ziyaretçinin onları gerçekten
gezebilmesi için her biri statik olarak derlenip bu sitenin içine konur:
`/demo/nara-residence/tr`, `/demo/lumen-dental/tr` … Kartlardaki "Siteyi gez" düğmesi buraya, yeni sekmede açılır.

```bash
npm run demos                                 # 20 demonun hepsi (her biri ~30 sn)
npm run demos -- nara-residence lumen-dental  # sadece değişenler
```

- Bir demoda değişiklik yaptıysanız bu komutu o demo için tekrar çalıştırın; yoksa sitede eski hali kalır.
- Çıktı `public/demo/<slug>/` klasörüne yazılır (toplam ~50 MB). Geliştirme sunucusu açıksa yeniden başlatın.
- Demolar kendi klasörlerinde de normal çalışmaya devam eder: `next.config.ts` içindeki "demo dışa aktarma"
  modu yalnızca `DEMO_EXPORT=1` ile açılır.
- Demolardaki formlar bu sitenin `/api/lead` adresine gider; kayıtta sayfa adresi `/demo/...` diye görünür.
- `/demo/` arama motorlarına kapalıdır (`robots.txt`).

## Form

Form `/api/lead`'e gider. Canlıda e-posta için `.env` içine `RESEND_API_KEY`, `LEAD_TO_EMAIL`,
`LEAD_FROM_EMAIL` girilir. Geliştirmede kayıtlar `.data/leads.jsonl` dosyasına yazılır.

## Bilerek konmayanlar

Şablondaki sahte müşteri yorumları, ISO 27001 / SOC 2 gibi sertifikalar, Londra ofisi,
uydurma kurucu profilleri ve "%98 daha hızlı" gibi ölçülmemiş rakamlar siteye konmadı.
Gerçek müşteri yorumu ve gerçek ekip bilgisi geldiğinde eklenebilir.
