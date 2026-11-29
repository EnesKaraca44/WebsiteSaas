# Lead Platformu — araştırma ve doğrulama motoru

Konya, Adana ve Malatya'da seçilen sektörlerdeki işletmeleri **resmi API'den** keşfeder, mükerrerleri ayıklar,
web sitelerini **kanıta dayalı** doğrular (Playwright), açıklamalı puanlar ve mevcut 17 demo tasarımdan uygun olanı eşleştirir.
Mesaj taslağı ve onay akışı vardır; **gerçek gönderim kapalıdır**.

> Belirsiz her sonuç `Doğrulanmadı` kalır. Kaynakta web sitesi alanının boş olması "site yok" demek değildir.
> Detay ve sapmalar: [`docs/ASSUMPTIONS.md`](docs/ASSUMPTIONS.md).

## Yapı
```
backend/            ASP.NET Core (.NET 10) · Domain / Application / Infrastructure / Api / Tests
workers/browser-worker/   Python · FastAPI · Playwright (SSRF korumalı)
frontend/           React + TypeScript + Vite + Tailwind
docs/               ARCHITECTURE · DATABASE · API · SECURITY · DEVELOPMENT_PLAN · ASSUMPTIONS
docker-compose.yml  postgres · backend-api · browser-worker · frontend
```

## Hızlı başlangıç (Docker)
```bash
cp .env.example .env        # POSTGRES_PASSWORD ve ADMIN_PASSWORD'ü doldurun
docker compose up --build
```
Panel: http://localhost:8080 · API/Swagger: http://localhost:5080/swagger · Giriş: `.env` içindeki `ADMIN_EMAIL` / `ADMIN_PASSWORD`.
Varsayılan `DISCOVERY_PROVIDER=mock`: örnek (MOCK etiketli) veriyle tüm akış denenir; gerçek müşteri adayı üretmez.

## Gerçek veriye geçiş
1. Google Cloud'da Places API (New) için faturalandırma ve anahtar açın (kart gerekir; hesap/anahtarı siz oluşturmalısınız).
2. `.env`: `DISCOVERY_PROVIDER=google_places`, `GOOGLE_PLACES_API_KEY=...`, `MONTHLY_DISCOVERY_REQUEST_LIMIT` ile bütçeyi sınırlayın.
3. **Önce** Google Maps Platform'un güncel kullanım/saklama şartlarını okuyun (bkz. ASSUMPTIONS).

## Yerel deneme (Docker ve PostgreSQL olmadan, en hızlı yol)
SQLite + mock veri ile üç parçayı ayrı terminallerde başlatın (PowerShell):
```powershell
./run-backend-local.ps1      # http://localhost:5080  (SQLite: .local/leadplatform.db)
./run-worker-local.ps1       # http://localhost:8001  (isteğe bağlı; $env:LP_ANALYZER="worker" ile backend'e bağlanır)
cd frontend; npm install; npm run dev   # http://localhost:5173
```
Giriş: `admin@local` / `Local-Dev-Pass-2026` (yalnızca yerel deneme; script içinde tanımlı). SQLite modu üretim için değildir.

## Yerel geliştirme (PostgreSQL ile)
Backend için PostgreSQL gerekir (`ConnectionStrings__DefaultConnection`).
```bash
# Backend  (http://localhost:5080)
cd backend && ASPNETCORE_URLS=http://localhost:5080 Admin__Password=dev-password-123 dotnet run --project src/LeadPlatform.Api
# Frontend (http://localhost:5173, /api'yi 5080'e yönlendirir)
cd frontend && npm install && npm run dev
# Worker   (isteğe bağlı; yoksa Analyzer__Provider=mock kullanın)
cd workers/browser-worker && python -m venv .venv && .venv/Scripts/pip install -r requirements-dev.txt && .venv/Scripts/playwright install chromium
.venv/Scripts/uvicorn app.main:app --port 8001
```

## Testler
Hiçbiri Docker veya PostgreSQL gerektirmez (backend testleri SQLite kullanır).
```bash
cd backend && dotnet test                                   # birim + servis + API + uçtan uca (mock)
cd workers/browser-worker && .venv/Scripts/python -m pytest # SSRF, sınıflandırma, robots, gerçek Chromium
cd frontend && npm test                                     # bileşen/akış testleri
```
Gerçek Chromium testleri tarayıcı kurulu değilse atlanır (`playwright install chromium`).

## Güvenlik ilkeleri
Gönderim varsayılan kapalı · izin + yasal inceleme + İYS yoksa `Blocked` · mock'a gönderim yok · captcha/login/rate limit aşılmaz ·
SSRF korumalı tarayıcı · denetim kaydı. Ayrıntı: [`docs/SECURITY.md`](docs/SECURITY.md).

## Bilinen sınırlamalar
- Gerçek e-posta/WhatsApp/SMS gönderim kanalı **yok** (yalnızca arayüz ve mock).
- Google Places ve LLM adaptörleri gerçek anahtarla **denenmedi**.
- Saklama/silme (KVKK) için otomatik temizlik işi yok.
- Token `sessionStorage`'da; üretimde HttpOnly cookie + CSRF önerilir.
- Tek yönetici rolü; `Operator` rolü yalnızca modelde.
- Chromium yolunda DNS rebinding için dar bir pencere kalır (bkz. SECURITY).
