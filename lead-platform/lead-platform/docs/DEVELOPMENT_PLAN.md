# Geliştirme planı ve durum

| Faz | Kapsam | Durum |
|---|---|---|
| 0 | Analiz, mimari, ASSUMPTIONS | Tamam (`docs/`) |
| 1 | Çözüm yapısı, EF Core, migration, health, loglama, hata yönetimi, Docker dosyaları | Tamam. **Migration gerçek PostgreSQL 17'de uygulandı ve 3 şehir × 2 sektörlük mock kampanya uçtan uca çalıştı.** **`docker compose up --build` ile 4 konteyner ayağa kalktı; mock kampanya, gerçek Playwright işçisiyle Docker içinde uçtan uca çalıştı** |
| 2 | Şehir/sektör/kampanya CRUD + doğrulama | Tamam, testli |
| 3 | Keşif: mock + Google Places, sayfalama, normalizasyon, mükerrer, kota/hata | Tamam. Google adaptörü **gerçek anahtarla denenmedi** |
| 4 | Playwright işçisi: SSRF, durum, sinyaller, timeout, robots | Tamam, gerçek Chromium testli |
| 5 | Sınıflandırma, açıklamalı puan, şablon eşleştirme, inceleme durumu | Tamam, testli |
| 6 | React paneli | Tamam (35 test); gerçek backend ile tarayıcıda gezilmedi |
| 7 | AI taslak, iddia doğrulama | Tamam (mock). LLM adaptörü **gerçek anahtarla denenmedi** |
| 8 | Onay, uyum kapısı, suppression, audit | Tamam, testli. Gerçek kanal entegrasyonu **bilinçli olarak yok** |
| 9 | E2E, güvenlik gözden geçirme, README | E2E (mock) testli; Docker'da doğrulandı |

## Sonraki adımlar (öncelik sırasıyla)
2. Google Places hesabı + anahtar, güncel kullanım/saklama şartlarının okunması, küçük gerçek pilot (tek şehir×sektör).
3. Saklama/temizlik işi (Places verisi için).
4. İkinci kanıt kaynağı (ör. OpenStreetMap) ile "site yok" doğrulamasını güçlendirme.
5. Hukuki değerlendirme sonrası, **yalnızca** uygun bir kanal için gerçek gönderim adaptörü.
