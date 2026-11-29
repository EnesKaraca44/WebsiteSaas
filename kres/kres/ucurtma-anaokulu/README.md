# Uçurtma Kreş & Anaokulu — örnek site (konsept)

KaracaCode'un kreş ve anaokulu sektörü için hazırladığı örnek site. İsim, adres, kontenjan ve
kurum kodu örnektir.

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:3000
```

Ajans sitesine gezilebilir kopya olarak koymak için `karacacode-sitesi` klasöründe:
`npm run demos -- ucurtma-anaokulu`

## Sayfalar

| Adres | İçerik |
| --- | --- |
| `/tr` | Açılış, "şu an okulda" rozeti, sınıf bulucu, sınıflar, bir günümüz, atölyeler, bugünün menüsü, veliler için, kayıt, iletişim |
| `/tr/siniflar` | Dört sınıf (yaş, öğretmen sayısı, kontenjan) ve sınıf bulucu |
| `/tr/bir-gunumuz` | Günün akışı; şu anki etkinlik İstanbul saatine göre vurgulanır |
| `/tr/yemek-listesi` | Haftalık menü (bugün vurgulu), mutfak kuralları, alerji notu |
| `/tr/kayit` | Kayıt adımları, gerekli belgeler, okul gezisi formu, sık sorulanlar |
| `/tr/hakkimizda` | Hikâye, değerler, ekip, güvenlik, kurum izni |
| `/tr/iletisim` | Saatler, adres, telefon, mesaj formu |

## Öne çıkan özellikler

- **Sınıf bulucu:** veli doğum ayını ve yılını seçer; çocuğun başlangıçtaki yaşı hesaplanır, uygun
  sınıf, kontenjan durumu gösterilir. "Okul gezisi planlayın" düğmesi kayıt formunu sınıf, dönem ve
  yaş dolu olarak açar (`/kayit?sinif=…&donem=…&yas=…#gezi`).
- **Şu an okulda:** hafta içi okul saatlerinde o an hangi etkinliğin yapıldığını gösterir.
- **Haftanın menüsü:** bugünün menüsü vurgulanır; hafta sonu pazartesi "sıradaki" olarak görünür.

## Neyi nereden değiştirirsiniz?

- Sınıflar, kontenjanlar, günlük program saatleri ve menü: `src/site/content.ts` (üstteki veri bölümü)
- Tüm metinler (TR + EN): `src/site/content.ts`
- Telefon, adres, saatler: `src/kit/config.ts`
- Renkler ve yazı tipleri: `src/app/globals.css`, `src/site/layout.tsx`
- Fotoğraflar: `public/img/` (kaynaklar `CREDITS.md`)

## Yasal notlar

- Kurum izin bilgisi (MEB ya da Aile ve Sosyal Hizmetler Bakanlığı) alt bilgide görünür.
- Çocuk fotoğrafı yalnızca velinin yazılı izniyle kullanılır; bu demoda yüzü öne çıkan çocuk fotoğrafı yok.
- Gezi formu çocuğun adını sormaz, yalnızca yaşını ister (veri en azda tutulur).
- Ücret yazılmaz; okul gezisinde yazılı verilir.
