# Veritabanı

PostgreSQL 17, EF Core migration'ları: `backend/src/LeadPlatform.Infrastructure/Persistence/Migrations`.
Açılışta otomatik uygulanır (`Database:AutoMigrate=true`). Tüm anahtarlar UUID; zamanlar UTC.
JSON alanları PostgreSQL'de `jsonb`, testlerde (SQLite) metin.

## Tablolar
| Tablo | Not |
|---|---|
| `Cities`, `Sectors` | `IsSeed` ile tohum/demo işaretli. Sektörde `SearchKeywordsJson`. |
| `Campaigns`, `CampaignCities`, `CampaignSectors`, `CampaignBusinesses` | Kampanya kapsamı ve sonuç bağlantısı. |
| `DiscoveryJobs` | Şehir×sektör arama görevi; sayfa belirteci, sayaçlar, `AttemptCount`, `NextAttemptAt`. |
| `AnalysisJobs` | Web sitesi analiz kuyruğu. |
| `Businesses` | **Unique (`Provider`,`ProviderPlaceId`)**. `NormalizedName/Phone`, `WebsiteDomain`, `WebsiteKind`, `WebsiteStatus`, `IsMock`, `CurrentScore`, `ConflictFlags`, `MergedIntoBusinessId`. |
| `BusinessContacts` | Kamuya açık iletişim kanalları (kaynak ve zamanıyla). |
| `DuplicateCandidates` | Otomatik birleştirilmeyen şüpheli eşleşmeler (inceleme kuyruğu). |
| `WebsiteAnalyses` | Her kontrol ayrı kayıt: durum, HTTP kodu, `FailureKind`, güven, uyarılar/kanıt (jsonb), `IsManual`, `IsMock`. |
| `Templates`, `TemplateMatches` | Sektörel tasarımlar ve eşleşmeler (önerildi/kabul/ret/`NoTemplate`). |
| `LeadScores` | Geçmişli puan; `ExplanationJson` kural/puan/açıklama. |
| `MessageDrafts` | Taslak, durum, `PromptVersion`, `ModelName`, `ApprovedBody` (onay anındaki metin). |
| `ConsentRecords` | Kanal bazlı izin, kaynak, kanıt, yasal inceleme, İYS. |
| `OutreachLogs` | **Unique `IdempotencyKey`**; Sent/Blocked/Failed kayıtları. |
| `SuppressionList` | İletişim istemeyenler (silme uç noktası yoktur). |
| `AuditLogs` | Kritik işlem, kullanıcı, sonuç. |
| `AdminUsers` | PBKDF2-SHA256 (210k iterasyon) parola özeti. |
| `ProviderUsages` | Aylık sağlayıcı istek sayacı (kota koruması). |
| `BrandSettings` | Tek satır: marka, yasaklı ifadeler, puan ağırlıkları. |

## İndeksler
`Businesses`: `CityId`, `SectorId`, `WebsiteStatus`, `CreatedAt`, `NormalizedPhone`, `WebsiteDomain`, `NormalizedName`, `CurrentScore`.
Job tablolarında `(Status, NextAttemptAt)`. `WebsiteAnalyses (BusinessId, CheckedAt)`.

## Saklama
Ham sağlayıcı yanıtı saklanmaz. `SourceRetrievedAt` temizlik için tutulur. Otomatik silme/saklama işi **henüz yok** (bkz. README → Bilinen sınırlamalar).
