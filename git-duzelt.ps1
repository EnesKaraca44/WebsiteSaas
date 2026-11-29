# Ev klasöründeki yanlış .git klasörünü yedek adla değiştirir:
#   C:\Users\ENES\.git  ->  C:\Users\ENES\.git-yanlis-yedek
# Claude uygulaması açıkken Windows izin vermiyor (uygulama o klasörü sürekli okuyor).
# Bu betik uygulamanın tamamen kapanmasını bekler, sonra adı değiştirir. Hiçbir şey silinmez.
# Geri almak için: Rename-Item -LiteralPath "C:\Users\ENES\.git-yanlis-yedek" -NewName ".git"

$src = "C:\Users\ENES\.git"
$dst = "C:\Users\ENES\.git-yanlis-yedek"

if (-not (Test-Path -LiteralPath $src)) {
  Write-Host ".git zaten yok; yapılacak bir şey yok." -ForegroundColor Green
  Read-Host "Kapatmak için Enter'a basın"
  exit
}
if (Test-Path -LiteralPath $dst) {
  Write-Host "$dst zaten var; üzerine yazmamak için hiçbir şey yapılmadı." -ForegroundColor Yellow
  Read-Host "Kapatmak için Enter'a basın"
  exit
}

Write-Host ""
Write-Host "Şimdi Claude uygulamasını TAMAMEN kapatın:" -ForegroundColor Cyan
Write-Host "  sağ alttaki sistem tepsisinde Claude simgesine sağ tıklayın -> Quit / Çıkış."
Write-Host "Uygulama kapanınca bu pencere adı kendisi değiştirecek. Bekleniyor..."

while (Get-Process -Name claude -ErrorAction SilentlyContinue) { Start-Sleep -Seconds 2 }
Start-Sleep -Seconds 3

for ($i = 1; $i -le 10; $i++) {
  try {
    Rename-Item -LiteralPath $src -NewName ".git-yanlis-yedek" -ErrorAction Stop
    Write-Host ""
    Write-Host "TAMAM: .git  ->  .git-yanlis-yedek" -ForegroundColor Green
    break
  } catch {
    Write-Host "Klasör hâlâ kullanımda, tekrar deneniyor ($i/10)..."
    Start-Sleep -Seconds 3
  }
}

if (Test-Path -LiteralPath $src) {
  Write-Host ""
  Write-Host "Olmadı: başka bir program (VS Code, GitHub Desktop, açık bir git penceresi) klasörü tutuyor olabilir. Onları da kapatıp betiği tekrar çalıştırın." -ForegroundColor Red
}

Write-Host ""
Read-Host "Claude'u yeniden açabilirsiniz. Bu pencereyi kapatmak için Enter'a basın"
