# Öğretmen Dilek — Antigravity Master Prompt

## Görev
React, TypeScript, Vite ve Tailwind CSS ile 3–6 yaşa yönelik Türkçe, çocuk odaklı bir eğitim sitesi geliştir. Mevcut proje varsa önce incele, çalışan özellikleri koru. Sadece görsel maket üretme: çalışan arayüz ve oyunlar oluştur. Her aşamada build ve test çalıştır, hataları düzelt. Onay beklemeden aşağıdaki sırayı izle.

## Marka ve tasarım
- Marka: Öğretmen Dilek. Slogan: Küçük Adımlar, Büyük Keşifler!
- Kullanıcının gri başörtülü, pembe kazaklı, kolları bağlı avatarını ve sağlanan logoyu kullan. Avatarı yeniden üretme. Görselleri public/assets altında avatar.png, logo.png, homepage-reference.png, game-reference.png olarak bekle. Eksik dosya varsa geçici yer tutucu kullan ve raporla.
- Doğa temalı, neşeli, yuvarlak köşeli arayüz; pastel turkuaz, sarı, lila, mercan ve yeşil. Referans görselleri ekran görüntüsü olarak tıklanabilir alanların yerine kullanma; gerçek HTML bileşenleri oluştur.
- 16:9 akıllı tahta öncelikli; tablet ve bilgisayarda duyarlı yerleşim. En az 56px dokunma hedefleri, klavye erişimi, yüksek kontrast, azaltılmış hareket desteği.

## Sayfalar
Ana sayfa, kategori sayfası, oyun ayarları, oyun ekranı, sonuç ekranı. 3–4, 4–5, 5–6 yaş filtreleri. Ana sayfada 12 kategori, ses aç/kapat ve tam ekran. Çocuk alanında reklam, üyelik, sohbet, takip veya kişisel veri toplama yok.

## Ortak oyun motoru
TypeScript tipleri: AgeGroup, Difficulty, PlayerMode, GameConfig, Round, PlayerState, GameResult. Ayarlar: yaş, kolay/orta/zor, 1/2 oyuncu, 5/10/15 tur, ses, rastgele sıralama, isteğe bağlı süre (varsayılan kapalı). İki oyuncu için ayrı eşit paneller ve bağımsız ilerleme; çoklu dokunmayı Pointer Events ile destekle. Tek dokunmalı cihazda sırayla oynama seçeneği. Doğru seçimde destekleyici ses ve işaret, yanlış seçimde cezasız tekrar. Tekrarlanan dokunuş puan kazandırmasın. Sonuç ekranında her çocuğun kendi ilerlemesi gösterilsin; kaybeden etiketi olmasın. Yeniden oyna ve ana sayfaya dön çalışmalı.

## Ses
Web Speech API ile tr-TR. Mevcut Türkçe kadın sesini önceliklendir, yoksa başka Türkçe sesi kullan. Ses listesi değişimini dinle; ses bulunamazsa görsel yönerge sun. Ses yalnız kullanıcı etkileşiminden sonra başlasın. Oyun değişiminde konuşmayı iptal et. Aynı anda çakışan sesleri önle. Müzik ve efektler özgün veya uygun lisanslı olsun.

## İlk çalışan oyun: Renk Avcıları
Varsayılan 5–6 yaş, iki oyuncu, kolay, 5 tur, ses açık, süre kapalı. Kırmızı, sarı, mavi, yeşil, mor renkleri. Her tur hedef rengi hem renk örneği hem Türkçe sözcükle göster. Her oyuncuya eşit sayıda hedef ve çeldirici nesne ver. Nesneler tıklanabilir ve dokunulabilir; sürükle-bırak alternatif olarak desteklensin. Doğru nesne başlangıçta işaretlenmesin. Her oyuncu kendi hedeflerini bitirince bekler, ikisi bitince sonraki tur başlar. Yaşa göre nesne sayısı ve karmaşıklığı ayarlanır. Nesnelerin rengi belirsiz olmasın; kontrollü SVG çizimleri kullan. Yeniden başlatma tüm durumu sıfırlasın.

## İçerik yol haritası (60 oyun/etkinlik)
| Kategori | İçerikler |
|---|---|
| Renkler | Renk Avcıları, Renkli Sepetler, Renk Karıştırma, Renk Treni, Renkli Balonlar |
| Şekiller | Şekil Dedektifi, Şekil Treni, Şekil Yapbozu, Gölge Bulma, Şekillerle Resim |
| Matematik | Sayı Avcıları, Meyveleri Say, Örüntü, Eksik Sayı, Az-Çok |
| Dil ve Ses | Ses Dedektifi, Kelime Bahçesi, Bilmeceler, İlk Ses, Hikâye Sıralama |
| Doğa ve Bilim | Ağaç Dedektifi, Mevsimler, Hayvanların Evleri, Geri Dönüşüm, Bitki Yetiştirme |
| STEM ve Kodlama | Robotun Yolu, Hazine Haritası, Köprü Tasarımı, Yön Bulma, Algoritma Treni |
| Masallar | Sesli Masal, Masal Tamamlama, Masal Yapbozu, Kahramanını Seç, Kendi Masalım |
| Müzik | Ritmi Tekrarla, Sesi Tanı, Müzik Kutusu, Dijital Piyano, Hayvan Sesleri |
| Dikkat ve Hafıza | Hafıza Kartları, Fark Bulma, Labirent, Eksik Parça, Görsel Eşleştirme |
| Duygular ve Değerler | Duygu Dedektifi, İyilik Bahçesi, Paylaşalım, Empati, Duygu Çarkı |
| Yaşam Becerileri | Soframı Hazırlıyorum, Ellerimi Yıkıyorum, Odamı Topluyorum, Mevsime Göre Giyinme, Beslenme Sepeti |
| Sanat | Serbest Çizim, Boyama, Desen Oluşturma, Mozaik, Dijital Kolaj |

## Uygulama sırası
1. Proje kurulumu, marka varlıkları, ana sayfa, kategori rotaları.
2. Ortak oyun motoru ve Renk Avcıları; birim ve etkileşim testleri.
3. Şekil Dedektifi, Meyveleri Say, Hafıza Kartları, Robotun Yolu.
4. Her kategoride en az bir çalışan içerik; ardından katalogdaki diğer içerikler. Bitmemiş oyunları çalışıyormuş gibi gösterme; hazır değil etiketi kullan.
5. Özgün masallar, sanat ve müzik araçları; yaşa uygun yönergeler. Türkiye Yüzyılı Maarif Modeli ile uyum hedefle; resmî kazanım eşleştirmelerini doğrulamadan kesin uyum iddia etme.
6. PWA ve çevrim dışı temel içerikler; ses desteğinin cihaz ve tarayıcıya bağlı olduğunu belirt.
7. Test: 1920x1080, 1366x768, tablet, mobil; klavye, dokunma, iki oyuncu, tur geçişi, tekrar, ses kapatma, navigasyon, yenileme. Gerçek akıllı tahta testi yapılamıyorsa bunu raporla.

## Teslim kriterleri
npm install, npm run dev, npm run build ve test komutları belgelenmeli. README, oyun kataloğu, test raporu ve eksik özellikler listesi oluştur. Her aşamada gerçek çalışan özellikleri teslim et; boş butonlar veya sahte başarı raporları bırakma. Önce ilk sürümü tamamla, sonra diğer oyunları ekle.
