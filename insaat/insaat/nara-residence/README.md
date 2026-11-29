# Nara Residence — konut projesi demosu

Urla'da 24 daireli, az katlı bir konut projesi için **konsept** satış sitesi. İsim, adres, fiyat ve
rakamların hepsi örnektir; sayfanın altında ve köşede bu yazar.

```bash
npm install      # node_modules yoksa
npm run dev      # http://localhost:3000
npm run build    # yayın öncesi kontrol
```

## Sayfalar

| Adres | İçerik |
| --- | --- |
| `/tr` | Açılış (başlayan fiyat, tipler, teslim, müsait daire şeridi), proje, Neden Nara, daire tipleri (plan önizlemeli), daire seçici, galeri, sosyal alanlar, konum şeması, ödeme hesaplayıcı, geliştirici firma, SSS, randevu formu |
| `/tr/daireler` | Etkileşimli kat planları + PDF, daire seçici, teknik şartname, ödeme planı |
| `/tr/sosyal-alanlar` | Ortak alanlar ve site hizmetleri |
| `/tr/konum` | Urla tanıtımı, uzaklık listesi ve şeması, satış ofisi |
| `/tr/galeri` | Tam ekran açılan fotoğraf ızgarası |
| `/tr/santiye` | Genel ve blok bazında ilerleme, tamamlanan işler, sıradaki adımlar |
| `/tr/iletisim` | Randevu formu, satış ofisi kartı, SSS |
| `/tr/plan/2-1` | Yazdırılabilir A4 kat planı (arama motorlarına kapalı) |

Her sayfanın İngilizcesi `/en/...` altında.

## Neyi nereden değiştirirsiniz?

- **Telefon, WhatsApp, e-posta, adres:** `src/kit/config.ts`
- **Tüm metinler (TR + EN), daire tipleri, fiyatlar, stok, kat planı şekilleri, şantiye ilerlemesi:** `src/site/content.ts`
  - Daire durumu (müsait / opsiyonlu / satıldı) `statusFor` içinde hesaplanır; gerçek projede elle yazılan bir listeye çevrilir.
- **Fotoğraflar:** `public/img/` (kaynaklar `public/img/CREDITS.md`). Gerçek render gelince aynı adla değiştirin.
- **Renkler ve yazı tipleri:** `src/app/globals.css` ve `src/app/[lang]/layout.tsx`

Türkçe metinlerde okura "siz" diye hitap edilir.

## Kat planı PDF'leri

"Kat planını indir (PDF)" düğmesi `public/pdf/<dil>/nara-<tip>.pdf` dosyalarını indirir. Bu dosyalar
`/[dil]/plan/[tip]` sayfasının baskısıdır. Plan, fiyat ya da metin değişirse yeniden üretin
(geliştirme sunucusu açıkken, Git Bash'te):

```bash
for lang in tr en; do for t in 1-1 2-1 3-1; do
  "/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --no-pdf-header-footer \
    --virtual-time-budget=15000 --print-to-pdf="public/pdf/$lang/nara-$t.pdf" \
    "http://localhost:3000/$lang/plan/$t"
done; done
```

## Ajans sitesindeki kopya

Bu demo `karacacode-sitesi` içinde `/demo/nara-residence/` altında da durur. Değişiklikten sonra orada
`npm run demos -- nara-residence` çalıştırın; yoksa ajans sitesinde eski hali kalır.
