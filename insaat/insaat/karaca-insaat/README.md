# Karaca İnşaat — inşaat firması demosu

Konut, ticari yapı ve kentsel dönüşüm yapan bir inşaat firması için **konsept** kurumsal site. Firma adı,
adres, belgeler ve rakamların hepsi örnektir; sayfanın altında ve köşede bu yazar.

Firmanın devam eden üç projesi, ajans sitesindeki konut demolarıdır: **Nara Residence** (Urla),
**Park Avlu Evleri** (Bursa), **Vertika Kule** (İstanbul). Proje kartları o projelerin satış sitelerini açar
(`/demo/<slug>/<dil>`). Bu bağlantılar yalnızca ajans sitesinin içindeki kopyada çalışır; bu klasörde
`npm run dev` ile açınca 404 verir.

```bash
npm install      # node_modules yoksa
npm run dev      # http://localhost:3000
npm run build    # yayın öncesi kontrol
```

## Sayfalar

| Adres | İçerik |
| --- | --- |
| `/tr` | Açılış (rakamlar), devam eden projeler, hizmetler, kentsel dönüşüm süreci, neden biz, referanslar, haberler |
| `/tr/kurumsal` | Hikâye, rakamlar, değerler, kilometre taşları, kalite ve iş güvenliği, ofisler, kariyer |
| `/tr/projeler` | Türe göre süzülen proje kartları ve referans listesi |
| `/tr/kentsel-donusum` | 5 adımlı süreç, avantajlar, örnek proje, ön değerlendirme formu, SSS |
| `/tr/iletisim` | Konulu iletişim formu, genel merkez kartı, ofisler |

Her sayfanın İngilizcesi `/en/...` altında. `?konu=Kentsel%20dönüşüm` ile gelinen iletişim formunda konu seçili gelir.

## Neyi nereden değiştirirsiniz?

- **Telefon, WhatsApp, e-posta, adres:** `src/kit/config.ts`
- **Tüm metinler (TR + EN), projeler, referanslar, haberler:** `src/site/content.ts` (`projects` listesi)
- **Fotoğraflar:** `public/img/` (kaynaklar `public/img/CREDITS.md`, hepsi ücretsiz Unsplash lisanslı)
- **Renkler ve yazı tipleri:** `src/app/globals.css` ve `src/app/[lang]/layout.tsx`

## Ajans sitesindeki kopya

Değişiklikten sonra `karacacode-sitesi` içinde `npm run demos -- karaca-insaat` çalıştırın.
