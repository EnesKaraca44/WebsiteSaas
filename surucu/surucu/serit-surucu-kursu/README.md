# Şerit Sürücü Kursu — örnek site (konsept, tek sayfa)

KaracaCode'un sürücü kursu sektörü için hazırladığı tek sayfalık örnek site. İsim, adres, kontenjan
ve kurum kodu örnektir.

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:3000
```

Ajans sitesine gezilebilir kopya olarak koymak için `karacacode-sitesi` klasöründe:
`npm run demos -- serit-surucu-kursu`

## Sayfa (tek sayfa, `/tr` ve `/en`)

Menüdeki bağlantılar sayfanın bölümlerine gider:

| Bölüm | İçerik |
| --- | --- |
| Açılış | "Şu an açığız" rozeti, akan yol efekti, ön kayıt ve deneme sınavı düğmeleri |
| `#ehliyetler` | B, B otomatik, A2, A1 kartları; "Bu sınıfa ön kayıt" formu o sınıfla doldurur |
| `#surec` | Ehliyete giden yol: 6 durak |
| `#donemler` | Dönem panosu: sıradaki 3 dönem × 3 grup, kalan yer, geri sayım |
| `#deneme` | 6 soruluk levha ve kural testi, sonuç göstergesi |
| Neden Şerit? | Birebir ders, kapıdan alma, kadın eğitmen, kapalı alan … |
| `#sss` | Kayıt belgeleri ve sık sorulanlar |
| `#iletisim`, `#on-kayit` | Ofis saatleri, adres, telefon, ön kayıt formu |

## Öne çıkan özellikler

- **Dönem panosu:** teorik dersler her ayın 1. ve 3. pazartesisi başlar; takvim tarayıcıda bugüne göre
  hesaplanır, site hiç eskimez. Bir grubu seçmek ön kayıt formunu dönem ve grupla doldurur.
- **Üst şerit:** sıradaki dönemin tarihi ve en az yeri kalan grup ("son 3 yer").
- **Deneme sınavı:** gerçek levha çizimleriyle 6 soru, her cevaptan sonra açıklama, sonunda puan.
- **Şu an açığız:** ofis saatlerine göre (İstanbul saati) açık/kapalı rozeti.

## Neyi nereden değiştirirsiniz?

- Ehliyet sınıfları, dönem günleri, kontenjanlar, ofis saatleri, deneme soruları: `src/site/content.ts` (üstteki veri bölümü)
- Tüm metinler (TR + EN): `src/site/content.ts`
- Telefon, adres: `src/kit/config.ts`
- Renkler ve yazı tipleri: `src/app/globals.css`, `src/site/layout.tsx`
- Fotoğraflar: `public/img/` (kaynaklar `CREDITS.md`)

## Yasal notlar

- MEB kurum izin bilgisi ve kurum kodu alt bilgide görünür.
- "Sınav garantisi", "%100 başarı" gibi yanıltıcı vaatler yazılmaz.
- Ön kayıt formu T.C. kimlik numarası istemez; kesin kayıtta yüz yüze alınır (KVKK).
- Ücret yazılmaz; ön kayıttan sonra yazılı iletilir.
