# Mimari

Modüler monolith backend + bağımsız Python tarayıcı işçisi + React paneli + PostgreSQL.

```
 React panel (Vite) ──HTTP/JWT──▶ ASP.NET Core API ──EF Core──▶ PostgreSQL
                                     │  ▲
                 arka plan işleri ───┤  │ iş durumları (DB'de)
        (BackgroundService, DB kuyruğu)│
              ┌──────────────┬────────┴─────────┐
              ▼              ▼                  ▼
   IBusinessDiscoveryProvider  IWebsiteAnalyzer   IDraftGenerator / IOutreachChannel
   ├ mock                       ├ mock            ├ template-mock (varsayılan)
   └ google_places (resmi API)  └ worker ─HTTP──▶ ├ llm (anthropic)
                                   Python/Playwright└ mock kanal (gerçek gönderim yok)
```

## Katmanlar (`backend/src`)
| Proje | Sorumluluk |
|---|---|
| `LeadPlatform.Domain` | Varlıklar ve enum'lar. Bağımlılık yok. |
| `LeadPlatform.Application` | İş kuralları ve servisler. Saf kural sınıfları (`Rules.cs`, `Compliance.cs`, `Normalization.cs`) ağ/DB'den bağımsız ve birim testlidir. Sağlayıcı arayüzleri burada tanımlı. |
| `LeadPlatform.Infrastructure` | EF Core (`AppDbContext`, migration'lar), sağlayıcı uygulamaları, tohum verisi, iş çalıştırıcı (`JobRunnerService`). |
| `LeadPlatform.Api` | Minimal API uç noktaları, JWT, rate limit, hata yönetimi, Serilog, Swagger. |

## Araştırma akışı
1. `POST /campaigns/{id}/start` → her **şehir × sektör** için bir `DiscoveryJob` (kampanya `Draft` iken dış istek yok).
2. `JobRunnerService` işleri DB'den **atomik** sahiplenir (`UPDATE … WHERE Status IN (Pending, RetryScheduled)`).
3. `DiscoveryService`: sayfalama (≤3 sayfa), kota kontrolü, normalizasyon, **mükerrer tespiti**, kayıt, kampanyaya bağlama. Yakın zamanda aynı sorgu yapıldıysa API'ye gidilmez.
4. Kendi sitesi olan işletme için `AnalysisJob` → `IWebsiteAnalyzer` (Python worker). Sonuç `WebsiteStatusPolicy` ile nihai duruma çevrilir.
5. `LeadPipeline`: açıklamalı puan + sektör şablonu eşleştirme.
6. Tüm işler bitince kampanya `Completed` (hepsi başarısızsa `Failed`).

## Dayanıklılık
- İş durumları DB'de: `Pending → Running → Completed | Failed | RetryScheduled | Cancelled`.
- Geçici hata: üstel geri çekilme + jitter ile `RetryScheduled`; `MaxAttempts=3` sonra `Failed`. Kalıcı hata (4xx/auth/kota): tekrar denenmez.
- Uygulama kapanırsa `Running` işler açılışta `Pending`'e döner; bayat işler (`StaleJobMinutes`) periyodik kurtarılır.
- Durdurma/iptal: kampanya `Paused` ise işler alınmaz, çalışan iş sayfa arasında durur; `Cancelled` ise bekleyen işler iptal olur.
- Aynı işletme aynı kampanyada tekrar analiz edilmez; elle `reanalyze` mümkün.
- Worker erişilemezse analiz **Unverified** olarak kaydedilir; asla "site yok" denmez.

## Durum sınıflandırması
Worker yalnızca kanıt toplar ve `Active | Inaccessible | Unverified` döner. **`NotFound` kararı backend'dedir** (bkz. ASSUMPTIONS → NotFound politikası). Boş website alanı `Unverified`'dır.

## Mesaj/uyum hattı
Taslak (`Draft`) → `PendingReview` → `Approved` → (uyum kapısı) → `Queued` → `Sent`. Kapı: gönderim bayrağı, onaylı ve değişmemiş metin, suppression, kanala özel izin + yasal inceleme + İYS, iletişim bilgisi, kanal adaptörü, mock olmama. Kapı geçmezse taslak `Blocked`, log yazılır, hiçbir şey gönderilmez.
