# Varsayımlar ve şartnameden sapmalar

Bu dosya, şartnamede belirsiz kalan veya bilinçli olarak farklı yapılan her kararı kaydeder.

## Proje kararları (kullanıcıdan)
| Karar | Değer |
|---|---|
| Pilot şehirler | **Konya, Adana, Malatya** (tohum verisi; panelden yenisi eklenebilir) |
| İlk sürüm önceliği | Araştırma ve doğrulama motoru. Mesaj üretimi ve gönderim ikincil. |
| Gönderim | **Kapalı** (`OUTREACH_SENDING_ENABLED=false`). Açmak ayrı hukuki/platform onayı gerektirir. |

## Sektörler ve tasarım kataloğu
Kullanıcı sektör listesini ayrıca vermedi. `web_altyapı` klasöründeki mevcut 17 demodan 7 sektör türetildi ve
**tohum (demo) olarak işaretlendi**: Diş Kliniği, Saç Ekimi Kliniği, Konut/İnşaat, Restoran & Kafe, Otel, Beach Club, Düğün Mekânı.
Hepsi panelden değiştirilebilir/eklenebilir. Tasarımların **demo URL'leri boştur**; yayınlanmış adres uydurulmadı.
Doğru sektör listesi netleşince Ayarlar'dan güncellenmelidir. Not: Konya ve Malatya'nın denizi yoktur; "Beach Club" bu şehirlerde az/hiç sonuç verebilir.
Boş sonuç "işletme yok" anlamına gelmez, yalnızca "bu sorguda sonuç bulunamadı" demektir.

## Teknik sapmalar (gerekçeli)
| Şartname | Yapılan | Neden |
|---|---|---|
| .NET 8 | **.NET 10** | Makinede kurulu güncel LTS; "repository'nin desteklediği güncel LTS" ifadesiyle uyumlu. |
| Redis / RabbitMQ | **Kullanılmadı** | Tek yönetici, düşük hacim. İş kuyruğu PostgreSQL tablolarında (`DiscoveryJobs`, `AnalysisJobs`), sahiplenme `UPDATE ... WHERE Status=Pending` ile atomik. Hacim büyürse ayrı kuyruğa taşınabilir. |
| 3 ayrı Python worker | **1 Python worker** (browser) | Keşif Google Places çağrısı olduğu için .NET'te; kural tabanlı analiz/puanlama backend'de olmalı (iş mantığının tek sahibi backend). Ayrı worker'lar fayda getirmezdi. |
| Worker → backend "callback" | **Backend → worker senkron HTTP** (`POST /analyze`) | İş durumu zaten DB'de; çağrı başarısızsa backend yeniden dener/işaretler. Daha az hareketli parça. |
| Swagger | Swashbuckle, yalnızca Development veya `Swagger:Enabled=true` | Üretimde varsayılan kapalı. |
| JWT | Admin için tek rol (Admin). Operator rolü modelde var, uç noktalarda kullanılmıyor | Şartname: ilk sürüm tek yönetici. |
| `Businesses.RawPayloadReference` | **Saklanmıyor** | Google verisinin ham saklanması için şartlar doğrulanmadı (aşağıya bakın). |
| Lat/Lng, rating, yorum sayısı | **Alınmıyor** | Veri minimizasyonu ve kullanım şartları belirsizliği. |

## Yeni kavramlar (şartnamede yok)
- **`SocialOnly`** (`WebsiteKind`): Kaynaktaki "website" alanı yalnızca Instagram/Facebook/liste platformu linki ise kendi sitesi sayılmaz, **taranmaz** (login duvarlı), durum `Unverified` kalır, ayrı puanlanır (+10, "doğrulanmadı" açıklamasıyla). Bu, "site yok" iddiası değildir.
- **Elle doğrulama** (`confirm-no-website`): `NotFound` yalnızca (a) tekrarlanabilir kontrollerle veya (b) insanın kanıt notuyla verilir.
- **`DuplicateCandidates`**, **`ProviderUsages`**, **`AnalysisJobs`**: mükerrer inceleme kuyruğu, aylık kota sayacı, analiz iş kuyruğu.

## `NotFound` politikası (kritik)
- Kaynakta website alanı boş → `Unverified` (asla `NotFound` değil).
- Worker yalnızca `Active | Inaccessible | Unverified` üretir; **`NotFound` kararını yalnızca backend verir**.
- Otomatik `NotFound`: aynı türde ("gone" türü: `dns_nxdomain`, `http_404`, `http_410`) **en az 2 ardışık kontrol**, aralarında en az `NotFoundMinGapMinutes` (varsayılan 60 dk) olmalı. Timeout, TLS, 403/5xx, captcha, robots engeli hiçbir zaman `NotFound` olmaz.
- Listede olup ölü olan site "işletmenin hiç sitesi yok" demek değildir (yeni alan adı olabilir); bu yüzden skor açıklaması "tekrarlanabilir kanıtla bulunamadı" der ve insan incelemesi önerilir.

## Google Places veri kullanımı (DOĞRULANMADI)
Google Maps Platform şartları önbellekleme/saklama konusunda kısıtlayıcıdır (genelde `place_id` süresiz, diğer içerik sınırlı süre). Güncel şartlar bu geliştirme sırasında **kontrol edilmedi**. Bu yüzden:
- Her kayıtta `SourceRetrievedAt` tutulur (sonradan temizlik için).
- Ham yanıt saklanmaz; yalnızca normalize alanlar saklanır.
- **Gerçek veriyle çalışmadan önce** güncel şartlar okunmalı ve saklama süresi/temizlik süreci kararlaştırılmalıdır. (Otomatik temizlik işi henüz **yok**; bkz. bilinen sınırlamalar.)
- Places Text Search'te `websiteUri` ve `nationalPhoneNumber` alanları daha pahalı SKU'dadır; gerçek fiyat bu belgede **uydurulmadı**. Aylık istek limiti (`MonthlyDiscoveryRequestLimit`, varsayılan 300) ile korunur.

## KVKK / ticari ileti
Hukuki değerlendirme yapılmadı ve bu yazılım bunu yapmaz. Sistem **güvenli tarafta** kalır: izin, yasal dayanak incelemesi ve İYS kaydı birlikte yoksa gönderim `Blocked`. Puan ve kullanıcı onayı bu engeli aşamaz. Gerçek kanal entegrasyonu (SMTP, WhatsApp API vb.) **yazılmadı**; yalnızca `IOutreachChannel` arayüzü ve hiçbir şey göndermeyen `MockOutreachChannel` var.

## AI
`AI_PROVIDER=mock` varsayılandır: şablondan, yalnızca doğrulanmış alanlarla taslak üretir. `anthropic` adaptörü yazıldı ancak **gerçek API anahtarıyla denenmedi**. Her iki durumda üretilen metin ayrıca `DraftClaimsValidator` ile denetlenir (doğrulanmamış "site yok", yapılmamış "inceledik", fiyat/indirim, onaysız URL, yasaklı ifadeler).

## Diğer
- Token `sessionStorage`'da (sekme kapanınca silinir). Üretimde HttpOnly cookie + CSRF daha iyi olur; ilk sürüm için bilinçli sadeleştirme.
- Mock veri tüm ekranlarda `MOCK` etiketlidir; Dashboard'da varsayılan olarak dahil, anahtarla çıkarılabilir; mock isletmelere gönderim her zaman engellidir.
