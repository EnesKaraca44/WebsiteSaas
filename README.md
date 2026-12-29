<div align="center">

# KaracaCode

**9 sektör · 20 web sitesi · 2 mobil uygulama demosu**

[**Canlı siteyi aç ↗**](https://karacacode.com/tr)  ·  [English website](https://karacacode.com/en)  ·  [Yerel kurulum](#yerel-kurulum)

</div>

Bir otel misafiri oda seçerken hangi bilgileri görmek ister? Bir klinik ziyaretçisi tedavi sayfasından nasıl randevu alır? **KaracaCode**, bu sorulara tarayıcıda gezebileceğiniz örneklerle yanıt veriyor. Bu depo, KaracaCode’un iki dilli kurumsal sitesini ve her sektör için ayrı geliştirilen demoların kaynak kodunu içeriyor.

## Seçili çalışmalar

Canlı demoyu açmak için görsele tıklayın.

| [![Nara Residence ana sayfası](karacacode-sitesi/public/works/nara-residence.jpg)](https://karacacode.com/demo/nara-residence/tr)<br>**[Nara Residence](https://karacacode.com/demo/nara-residence/tr)** · Daire planları ve proje tanıtımı | [![Ateş Steakhouse ana sayfası](karacacode-sitesi/public/works/ates-steakhouse.jpg)](https://karacacode.com/demo/ates-steakhouse/tr)<br>**[Ateş Steakhouse](https://karacacode.com/demo/ates-steakhouse/tr)** · Menü ve masa rezervasyonu |
| :--- | :--- |
| [![Lumen Dental ana sayfası](karacacode-sitesi/public/works/lumen-dental.jpg)](https://karacacode.com/demo/lumen-dental/tr)<br>**[Lumen Dental](https://karacacode.com/demo/lumen-dental/tr)** · Tedaviler ve randevu talebi | [![Kayra Butik Otel ana sayfası](karacacode-sitesi/public/works/kayra-butik-otel.jpg)](https://karacacode.com/demo/kayra-butik-otel/tr)<br>**[Kayra Butik Otel](https://karacacode.com/demo/kayra-butik-otel/tr)** · Oda seçenekleri ve rezervasyon |

Koleksiyonda ayrıca saç ekimi klinikleri, beach club’lar, düğün mekânları, anaokulları ve sürücü kursları için örnekler bulunuyor.

### Mobil uygulama demoları

Bu iki prototipi telefonunuzun tarayıcısında kurulum yapmadan deneyebilirsiniz.

- [**Uçurtma Aile**](https://karacacode.com/apps/ucurtma-aile-uygulamasi-demo/index.html) — Anaokulundaki etkinlikleri ve yemek menüsünü veli ekranından inceleyin.
- [**Şerit Mobil**](https://karacacode.com/apps/serit-mobil-uygulama-demo/index.html) — Sürücü kursiyerinin ders, parkur ve sınav ekranlarını keşfedin.

## Proje yapısı

Ana site **Next.js 16**, **React 19** ve **TypeScript** ile geliştirildi. Arayüzde Tailwind CSS 4 ve GSAP kullanılıyor. Türkçe ve İngilizce sayfalar aynı bileşenleri paylaşıyor.

| Bölüm | İşlevi |
| --- | --- |
| [Ana site](karacacode-sitesi/src) | Dil yönlendirmesi, sektör sayfaları ve portföy arayüzü |
| [Çalışma kataloğu](karacacode-sitesi/src/site/works.ts) | Her çalışmanın adı, sektörü, tasarım bilgileri ve demo adresi |
| [Demo derleme betiği](karacacode-sitesi/scripts/build-demos.mjs) | Bağımsız projeleri statik olarak derler ve dosya yollarını ana siteye uyarlar |
| [Mobil prototipler](karacacode-sitesi/public/apps) | Tarayıcıda çalışan HTML, CSS ve JavaScript uygulamaları |
| [Lead platformu](lead-platform/lead-platform/README.md) | İşletme araştırması, web sitesi doğrulama ve uygun demo eşleştirme aracı |

## Yerel kurulum

Ana site için Node.js 22 ve npm ile başlayın.

```bash
git clone https://github.com/EnesKaraca44/WebsiteSaas.git
cd WebsiteSaas/karacacode-sitesi
npm ci
npm run dev
```

[http://localhost:3000/tr](http://localhost:3000/tr) adresini açın. Derlenmiş demolar depoda bulunduğu için ilk çalıştırmada ayrıca derleme yapmanız gerekmez.

### Bir demoyu güncelleme

Örneğin [Nara Residence](insaat/insaat/nara-residence) için kaynak dosyaları düzenledikten sonra aşağıdaki komutları `karacacode-sitesi` dizininden çalıştırın.

```bash
npm ci --prefix ../insaat/insaat/nara-residence
npm run demos -- nara-residence
```

Betiğin ürettiği `public/demo/nara-residence` klasörü her derlemede yenilenir. Kalıcı değişiklikleri kaynak projede yapın. Ana siteyi kontrol etmek için `npm run lint` ve `npm run build` komutlarını kullanın.

---

[Muhammed Enes Karaca](https://github.com/EnesKaraca44) · [karacacode.com](https://karacacode.com/tr)
