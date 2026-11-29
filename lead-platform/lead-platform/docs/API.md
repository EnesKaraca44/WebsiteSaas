# API (v1)

Etkileşimli dokümantasyon: backend `Development` ortamında veya `Swagger__Enabled=true` iken `/swagger`.
Tüm uç noktalar `Authorization: Bearer <token>` ister (giriş hariç). Hatalar RFC 7807 `ProblemDetails`: `title`, `code`, `errors` (alan hataları), `correlationId`.
Enum'lar string'dir. Sayfalı listeler: `{ items, page, pageSize, totalCount, totalPages }`.

| Alan | Uç noktalar |
|---|---|
| Kimlik | `POST /auth/login` · `GET /auth/me` |
| Sistem | `GET /system/info` · `GET/PUT /settings/brand` · `GET /audit-logs` |
| Katalog | `GET/POST /cities` · `PUT /cities/{id}` · `GET/POST /sectors` · `PUT /sectors/{id}` |
| Tasarımlar | `GET/POST /templates` · `PUT/DELETE /templates/{id}` (DELETE = pasife alma) |
| Kampanyalar | `POST/GET /campaigns` · `GET/PUT /campaigns/{id}` · `POST .../start|pause|resume|cancel` · `GET .../progress` · `GET .../results` |
| İşletmeler | `GET /businesses` (filtre: cityId, sectorId, websiteStatus, scoreMin, scoreMax, campaignId, contactAvailability, reviewStatus, dataSource, search, page, pageSize, sort) · `GET/PATCH /businesses/{id}` · `POST .../reanalyze` · `GET .../history` · `POST .../confirm-no-website` · `POST .../suppress` · `POST .../consent` · `POST .../template-match` |
| Analiz / mükerrer | `GET /website-analyses` · `GET /duplicates` · `POST /duplicates/{id}/resolve` |
| Taslaklar | `POST /businesses/{id}/drafts` · `GET /drafts` · `GET/PUT /drafts/{id}` · `GET .../compliance` · `POST .../submit-review|approve|reject` |
| İletişim | `POST /outreach/{draftId}/send` (`Idempotency-Key` başlığı) · `GET /outreach/logs` · `GET /suppression-list` |
| İşler | `GET /jobs/failed` · `POST /jobs/{discovery|analysis}/{id}/retry` |
| Dashboard | `GET /dashboard/summary|campaign-performance|lead-distribution` (`includeMock`) |
| Sağlık | `GET /health/live` · `GET /health/ready` (kimliksiz) |

## Önemli davranışlar
- `POST /campaigns` taslak kaydeder, dış istek atmaz. `.../start` işleri oluşturur (`202`).
- `POST /drafts/{id}/approve` gövdesi `{ "confirmedBody": "<tam metin>" }`; güncel metinle birebir eşleşmezse `409 BODY_MISMATCH`.
- Taslakta doğrulanmamış iddia varsa `submit-review`/`approve` → `422 CLAIMS_INVALID`.
- `send`: kapı geçmezse `409 { code: "SEND_BLOCKED" }`, taslak `Blocked`, log yazılır. Aynı `Idempotency-Key` aynı sonucu döner; gönderilmiş taslak `409 ALREADY_SENT`.
- `confirm-no-website` gövdesi `{ "note": "<kanıt, ≥5 karakter>" }`; aktif site gözlenmişse `409`.

## İşçi sözleşmesi (backend → `POST {worker}/analyze`)
İstek: `{ businessId, websiteUrl, analysisProfile: "basic"|"standard"|"deep" }`
Yanıt: `{ businessId, status: "Active"|"Inaccessible"|"Unverified", finalUrl, httpStatusCode, title, metaDescription, hasContactPage, hasServicesPage, hasAboutPage, hasBookingFlow, mobileViewportCheck: "Passed"|"Failed"|"NotChecked", failureKind, confidence, warnings[], evidence{}, analyzerVersion, checkedAt }`
`failureKind`: `dns_nxdomain, dns_error, http_404, http_410, http_403, http_429, http_5xx, timeout, tls_error, connection_error, too_many_redirects, blocked_captcha, blocked_ssrf, robots_disallowed, login_wall, parked_domain, invalid_url, non_html, too_large, empty_page`.
