# Playwright tarayıcı işçisi (yerel). Önce: workers/browser-worker içinde venv + pip install + playwright install chromium
$root = $PSScriptRoot
Set-Location "$root\workers\browser-worker"
$env:BROWSER_MIN_REQUEST_INTERVAL_SECONDS = "0.5"
& ".\.venv\Scripts\python.exe" -m uvicorn app.main:app --port 8001
