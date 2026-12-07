# Öğretmen Dilek — Okul Öncesi Eğitim Platformu

**Slogan:** *Küçük Adımlar, Büyük Keşifler!*

3–6 yaş okul öncesi çocuklar için doğa temalı, neşeli, akıllı tahta ve dokunmatik ekran uyumlu Türkçe etkileşimli eğitim platformu.

## Öne Çıkan Özellikler

- **Doğa Temalı Gerçek Etkileşimli Arayüz:** Marka logosu (`/assets/logo.png`) ve Öğretmen Dilek avatarı (`/assets/avatar.png`) ile HTML, CSS ve özgün SVG bileşenleri.
- **12 Eğitim Kategorisi & 60 Etkinlik Kataloğu:** Renkler, Şekiller, Matematik, Dil ve Ses, Doğa ve Bilim, STEM ve Kodlama, Masallar, Müzik, Dikkat ve Hafıza, Duygular ve Değerler, Yaşam Becerileri ve Sanat.
- **Yaş Grubu Filtreleri:** 3–4 Yaş, 4–5 Yaş ve 5–6 Yaş seçimleri; oyun içi nesne sayısı ve karmaşıklığı yaşa göre uyarlanır.
- **Ortak Oyun Motoru (`src/engine/gameEngine.ts`):**
  - 1 Oyuncu, 2 Oyuncu (Eş Zamanlı · Çoklu Dokunma / Pointer Events) ve 2 Oyuncu (Sırayla · Tek Dokunma) modları.
  - Kolay / Orta / Zor zorluk, 5 / 10 / 15 tur, rastgele sıralama, isteğe bağlı tur süresi (varsayılan kapalı).
  - Yanlış seçimde cezasız tekrar, tekrarlanan dokunuşlarda çifte puan engeli, sonuç ekranında “kaybeden” etiketi olmadan bireysel ilerleme kutlaması.
- **İlk Çalışan Oyun — Renk Avcıları (ve 4 Ek Oynanabilir Oyun):**
  - **Renk Avcıları:** Varsayılan 5–6 yaş, 2 oyuncu, kolay, 5 tur, ses açık, süre kapalı. Kırmızı, Sarı, Mavi, Yeşil, Mor için 30 adet belirsiz olmayan özgün SVG nesne. Dokunma/tıklama ve hedef sepetine sürükle-bırak desteği.
  - **Şekil Dedektifi**, **Meyveleri Say**, **Hafıza Kartları**, **Robotun Yolu** (1 ve 2 oyuncu destekli).
  - Katalogdaki henüz geliştirilmemiş 55 etkinlik şeffaf biçimde **“Hazır Değil · Yakında”** etiketiyle gösterilir.
- **Türkçe Seslendirme (`src/services/speechService.ts`):**
  - Web Speech API (`tr-TR`), mevcut Türkçe kadın sesini önceliklendirir, `voiceschanged` olayını dinler.
  - Ses yalnız kullanıcı etkileşiminden sonra başlar; sayfa/tur değişimlerinde çakışmayı önlemek için iptal edilir.
  - Tarayıcıda Türkçe ses bulunamazsa görsel yönerge ve özgün Web Audio API ses efektleri devreye girer.
  - *Not:* Türkçe konuşma sesi kalitesi ve kadın ses seçeneği cihaz ve tarayıcıdaki yüklü ses paketlerine bağlıdır.
- **Akıllı Tahta & Erişilebilirlik:** 16:9 öncelikli duyarlı tasarım, en az `56px` dokunma hedefleri, klavye erişimi, Tam Ekran, Yüksek Kontrast ve Azaltılmış Hareket seçenekleri.
- **Çocuk Gizliliği & Güvenlik:** Çocuklardan hiçbir kişisel bilgi istenmez. Reklam, üyelik, sohbet veya izleme kodu yoktur.
- **Pedagojik Not:** Etkinlikler Türkiye Yüzyılı Maarif Modeli okul öncesi yaklaşımından esinlenerek kurgulanmıştır; resmî kazanım eşleştirmeleri öğretmen değerlendirmesiyle doğrulanmalıdır.
- **PWA & Çevrim Dışı Destek:** `public/manifest.webmanifest` ve üretim derlemesinde temel varlıkları önbelleğe alan `public/sw.js`.

## Kurulum ve Komutlar

```bash
# 1. Bağımlılıkları kur
npm install

# 2. Yerel geliştirme sunucusunu başlat (http://localhost:5173)
npm run dev

# 3. Birim ve etkileşim testlerini çalıştır
npm test

# 4. Üretim derlemesi al (TypeScript kontrolü + Vite build)
npm run build

# 5. Üretim derlemesini önizle
npm run preview
```

## Marka Varlıkları (`public/assets`)

- `public/assets/avatar.png` — Öğretmen Dilek avatarı
- `public/assets/logo.png` — Öğretmen Dilek logosu
- `public/assets/homepage-reference.png` — Ana sayfa tasarım referansı
- `public/assets/game-reference.png` — Renk Avcıları tasarım referansı

## Netlify ile Yayınlama

Proje Netlify için doğrudan hazır yapılandırılmıştır ([netlify.toml](netlify.toml), [public/_redirects](public/_redirects), [.nvmrc](.nvmrc)):

- **GitHub Bağlantısı ile Otomatik Yayın:** Netlify panelinde **Add new site → Import an existing project → GitHub** seçip `dilekiren80-hue/ogretmen-dilek` deposunu bağlayın. Derleme komutu (`npm run build`), yayın klasörü (`dist`) ve Node sürümü (`22`) otomatik algılanır.
- **Manuel Sürükle-Bırak (Netlify Drop):** `npm run build` çalıştırdıktan sonra oluşan `dist/` klasörünü [app.netlify.com/drop](https://app.netlify.com/drop) sayfasına sürükleyip bırakabilirsiniz (`dist/_redirects` sayesinde alt sayfalar yenilendiğinde 404 vermez).

## Belgeler

- [Oyun Kataloğu (60 Etkinlik)](docs/OYUN_KATALOGU.md)
- [Test Raporu](docs/TEST_RAPORU.md)
- [Eksik Özellikler ve Yol Haritası](docs/EKSIK_OZELLIKLER.md)
