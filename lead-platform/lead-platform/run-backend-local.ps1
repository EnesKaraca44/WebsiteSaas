# Yerel deneme (Docker/PostgreSQL gerektirmez): SQLite + mock keşif + mock analiz.
# Yalnızca geliştirme içindir. Giriş: admin@local / Local-Dev-Pass-2026
# Gerçek Playwright işçisiyle denemek için:  $env:LP_ANALYZER = "worker"   (önce run-worker-local.ps1)
$root = $PSScriptRoot
New-Item -ItemType Directory -Force "$root\.local" | Out-Null

$env:ASPNETCORE_ENVIRONMENT = "Development"
$env:ASPNETCORE_URLS = "http://localhost:5080"
$env:Database__Provider = "sqlite"
$env:ConnectionStrings__DefaultConnection = "Data Source=$root\.local\leadplatform.db"
$env:Admin__Email = "admin@local"
$env:Admin__Password = "Local-Dev-Pass-2026"
$env:Jwt__Key = "local-dev-only-key-0123456789-abcdefghijklmnop"
$env:Discovery__Provider = "mock"
$env:Analyzer__Provider = if ($env:LP_ANALYZER) { $env:LP_ANALYZER } else { "mock" }
$env:BrowserWorker__BaseUrl = "http://localhost:8001"
$env:App__NotFoundMinGapMinutes = "0"      # denemede 2. kontrol hemen "site yok"u doğrulayabilsin
$env:App__PollSeconds = "0.5"

dotnet run --project "$root\backend\src\LeadPlatform.Api" --no-launch-profile
