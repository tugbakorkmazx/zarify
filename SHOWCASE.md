# Zarify tanıtım yayını

## Mod ve geri dönüş

- `ZARIFY_MODE=showcase`: tanıtım. Eksik veya bilinmeyen değer de showcase olur.
- Yalnızca tam olarak `ZARIFY_MODE=app` uygulama modunu seçer.
- Mod next.config.ts tarafından ZARIFY_BUILD_MODE olarak build içine sabitlenir. Mod değiştirmek için yeni build gerekir; runtime değişkeni veya tarayıcı verisi bu sınırı açamaz.
- ShowcaseProvider varsayılanı da güvenli olarak showcase olur.
- Yerel tam uygulama geliştirmesi için start-dev.ps1 çalıştırılmadan önce ZARIFY_MODE=app açıkça seçilmelidir. Mevcut CI uygulama testleri de bu modu açıkça seçer. Üyelik/sipariş/ödeme/admin uygulaması silinmemiştir. AccountTemplateGalleryPreview eski yayınlama akışını korur.

## Tanıtım için yapılandırma

ZARIFY_MODE=showcase
NEXT_PUBLIC_SITE_URL=https://zarify.vercel.app

API URL, MySQL, JWT, MFA veya OAuth kimlik bilgisi gerekmez. Tanıtım frontend'ine bu sırları tanımlamayın. Development API proxy'si showcase modunda kapalıdır. Vercel ayarı eklemek ve deployment yapmak ayrı yayın onayı gerektirir.

Next.js sunucusu gereklidir; bu uygulama `output: export` olarak sunulmamalıdır. Sunucu proxy'si sayfa renderından önce izin listesini ve GET/HEAD yöntemlerini kontrol eder. Engellenen yollar 404 + no-store + noindex döndürür. Bu kontrol ayrı bir .NET API sunucusunu korumaz; tanıtım aşamasında API yayımlanmaz/bağlanmaz. Gelecekte backend ayrı olarak kendi güvenlik kontrolleriyle açılmalıdır.

## Veri izolasyonu

Showcase önizlemesi hesap önizlemesinden sunucuda seçilerek ayrılır. Yalnızca örnek adlar, tarih ve mevcut örnek içerikler kullanılır. Hesap ve davetiye taslağı hook'ları çağrılmaz; oturum yenileme ve fiyat sorgusu yapılmaz. RSVP showcase modunda slug verilmiş olsa bile ağ isteği yapmaz, RSVP depolamasını okumaz/yazmaz. Demo sonunda verinin gönderilmediği belirtilir. Eski tarayıcı taslağı silinmez veya değiştirilmez.

## Kontroller

- `npm test`: build yapılandırması ve erişim politikası testleri.
- `npm run lint`
- `npx tsc --noEmit --incremental false`
- Temiz, .env içermeyen bir frontend kopyasında `ZARIFY_MODE=showcase`, geçerli NEXT_PUBLIC_SITE_URL ile `npm run build -- --webpack`. assets/og dahil src, public, assets ve yapılandırma dosyaları bulunmalıdır.
- `SHOWCASE_TEST_ROOT` bu production build dizini olarak ayarlanıp `npx playwright test --config playwright.showcase.config.ts` çalıştırılır. Testler kendi 127.0.0.1:45432 sunucusunu açar; mevcut sunucuyu kullanmaz. Veritabanına bağlanmaz. Ayrı, başsız Edge profili ve yalnızca sentetik hesap/taslak verileri kullanır.
- Tarayıcı testleri özel yolları GET/POST/DELETE, sahte middleware başlığı ve Next-Action ile kontrol eder; API isteği olmamasını, demo RSVP'yi, taslak izolasyonunu ve 390/768/1280 px görünümünü doğrular.

## Yayın kapıları

Yerel kontroller Production'a otomatik yayın yapmaz. Canlı HTTPS ve anonim erişim ayrıca doğrulanmalı; Vercel hedefi/dalı/commit'i belirlenmeli; yayın onayı alınmalıdır. Mevcut canlı zarify.vercel.app adresindeki TLS el sıkışma sorununun kök nedeni henüz kesinleşmemiştir. DNS veya Vercel ayarları bu çalışma sırasında değiştirilmemiştir.


## Ayrı Preview dalı

Bu dal codex/showcase-preview, tabanı 9e2de0c uzak main commit'idir. Yalnızca frontend dosyaları ve bu belge taşınır. Orijinal feature/event-types çalışma alanı değiştirilmez. Backend, migration, MFA/OAuth/yedek araçları bu commit kapsamına girmez.

Build next build --webpack ile sabittir. Preview için VERCEL_ENV=preview altında tüm yanıtlar noindex olur; Production indeksleme ayarı değiştirilmez. Showcase API_URL boştur; dev API proxy kapalıdır ve connect-src yalnızca self içerir. Preview ortam değişkenleri yalnızca bu dala kapsamlanmalıdır.

Önceki TLS hatası kullanıcı tarafından farklı ağda doğrulanmadı: mobil internetle Production açılıyor. Test ortamı bağlantı sorunu için DNS/SSL ayarı değiştirilmez. Production yayını ayrıca onay gerektirir.

İlk push için koşulsuz vercel.json env kullanılmaz. preview-build.ts yalnızca VERCEL_ENV=preview ve VERCEL_GIT_COMMIT_REF=codex/showcase-preview birlikte doğrulanırsa public showcase değerlerini build sürecine uygular. VERCEL_URL varsa site origin’i gerçek deployment adresidir. Bu dal Production build’ini açıkça reddeder; main/feature/Production ayarlarını değiştirmez.
