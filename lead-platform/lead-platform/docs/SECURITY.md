# Güvenlik

## Kimlik ve API
- Parola: PBKDF2-SHA256, rastgele tuz, sabit zamanlı karşılaştırma. Başarısız girişler denetim kaydına yazılır; var olmayan kullanıcı ile yanlış parola aynı hatayı verir.
- JWT (HS256, 32+ karakter anahtar). Üretimde `Jwt__Key` zorunlu; `Admin__Password` en az 12 karakter ve varsayılan olmamalı (aksi halde uygulama açılmaz).
- Tüm `/api/v1` uç noktaları `Admin` rolü ister (giriş hariç). Yetki backend'de denetlenir.
- Rate limit: genel (IP başına/dk) + giriş için sıkı limit (brute-force). Test edilmiştir.
- CORS izin listesi, güvenlik başlıkları (`nosniff`, `X-Frame-Options`), `X-Correlation-ID`.
- Hatalar kullanıcıya genel mesajla döner; ayrıntı yalnızca loglarda. Parametreli EF Core sorguları (SQL enjeksiyonu yok). React varsayılan olarak çıktıyı kaçışlar (XSS).
- Sırlar yalnızca ortam değişkenlerinden; `.env` Git'e eklenmez. API anahtarları frontend'e gönderilmez, loglanmaz.

## Tarayıcı işçisi (SSRF)
Kod: `workers/browser-worker/app/url_safety.py` (112+ testle doğrulanır).
- Yalnızca `http/https`; URL içinde kullanıcı/parola yok; yalnızca 80/443/8080/8443.
- Host çözümlenir ve **tüm** adresler genel olmalı: loopback, özel ağlar, link-local (bulut metadata `169.254.169.254` dahil), CGNAT, multicast, IPv4-mapped IPv6, 6to4/Teredo ve NAT64 engellenir. Ondalık/hex/oktal IP gizlemeleri sistem çözümleyiciyle yakalanır.
- **Her yönlendirme adımı yeniden doğrulanır**; isteğin ilk atıldığı IP'ye bağlanılır (httpx yolunda **DNS pinning**: doğrulanan IP'ye bağlan, TLS/SNI orijinal host ile).
- Chromium yolunda her ağ isteği `route` ile doğrulanır (alt kaynaklar dahil). **Kalan risk:** Chromium bağlantıda tekrar çözümleme yaptığından DNS rebinding için dar bir zaman penceresi vardır. Azaltma: işçi `worker-net` ağında, veritabanı ağına erişimi yok, `cap_drop: ALL`, bellek/CPU/PID sınırlı, root olmayan kullanıcı.
- Kaynak sınırları: sayfa zaman aşımı, toplam bütçe, maks. yönlendirme, maks. sayfa/işletme, maks. 2 MB gövde. Medya/font/görsel/websocket engelli; indirmeler iptal; servis çalışanları engelli; izin yok.
- Form gönderme, giriş, çerez saklama yok. Her analiz yeni, yalıtılmış bağlam.
- robots.txt'e uyulur (4xx=serbest, 5xx=yasak). Captcha/login/rate limit **aşılmaz**: tespit edilir, durulur, `Unverified`/`Inaccessible` olarak kaydedilir. Bot kendini açıkça tanıtır (`LeadResearchBot`); kimlik gizleme veya proxy rotasyonu yoktur.
- Backend ↔ işçi arası paylaşılan sır (`X-Worker-Token`, sabit zamanlı karşılaştırma). `WORKER_ALLOW_PRIVATE_NETWORK` yalnızca testler içindir, varsayılan kapalı.
- Kişisel veri: sayfada telefon/e-posta **bulunup bulunmadığı** bilgisi tutulur, değerleri değil.

## Mesaj güvenliği ve uyum
- Varsayılan gönderim kapalı; mock işletmeye gönderim her zaman engelli.
- Gönderim önkoşulları ve **tekrar gönderim koruması** (idempotency anahtarı + `ALREADY_SENT`).
- Onaylanan metin = gönderilen metin (`ApprovedBody`); düzenleme onayı geçersiz kılar. Onay için tam metin birebir eşleşmeli.
- Opt-out silinemez; `Denied/Revoked` izin otomatik suppression oluşturur.
- Loglara mesaj içeriği, parola, token, API anahtarı yazılmaz; sağlayıcı hata gövdesi kullanıcıya dönmez.

## Bilinen riskler
- Token `sessionStorage`'da (XSS durumunda okunabilir). Üretim için HttpOnly cookie + CSRF önerilir.
- Google Places saklama kuralları doğrulanmadı (bkz. ASSUMPTIONS).
- Saklama/silme işi otomatik değil; KVKK ilgili kişi talebi süreci yalnızca tasarım notu düzeyindedir.
- HTTPS sonlandırma ters vekil (reverse proxy) sorumluluğundadır; compose dosyası HTTP üzerinden yerel kullanım içindir.
