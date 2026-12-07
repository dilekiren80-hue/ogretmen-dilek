# Eksik Özellikler ve Geliştirme Yol Haritası

Bu belge, şeffaflık ilkesi gereği henüz tamamlanmamış içerikleri ve donanım/ortam kısıtlarını açıkça listeler.

## 1. Henüz Geliştirilmemiş Katalog Etkinlikleri (55 / 60)
- **Çalışan ilk 5 oyun:** Renk Avcıları, Şekil Dedektifi, Meyveleri Say, Hafıza Kartları, Robotun Yolu.
- **Henüz içerik eklenmemiş 7 kategori (sıradaki faz):** Dil ve Ses, Doğa ve Bilim, Masallar, Müzik, Duygular ve Değerler, Yaşam Becerileri, Sanat.
- Katalogdaki bitmemiş 55 etkinliğin tamamı arayüzde **“Hazır Değil · Yakında”** etiketiyle gösterilmektedir; çalışıyormuş gibi davranan boş ekran veya sahte oyun yoktur.

## 2. Özgün Masallar, Sanat Tuvali ve Müzik Araçları (Faz 5)
- HTML5 Canvas tabanlı Serbest Çizim / Boyama aracı henüz eklenmedi.
- Web Audio API tabanlı Dijital Piyano / Ritim aracı henüz eklenmedi.
- Özgün sesli masal metinleri ve etkileşimli masal sahneleri henüz eklenmedi.

## 3. Türkçe Seslendirme Kısıtı
- Web Speech API (`tr-TR`) kullanılır ve Türkçe kadın sesi önceliklendirilir; ancak bu sesin varlığı ve doğallığı kullanıcının işletim sistemi ile tarayıcısında yüklü Türkçe ses paketlerine bağlıdır.
- Türkçe ses bulunmayan ortamlarda uygulama otomatik olarak görsel yönergelere ve özgün Web Audio API efektlerine geçer.

## 4. Donanım & Akıllı Tahta Test Kısıtı
- Fiziksel bir okul akıllı tahtasında (ör. Fatih Etkileşimli Tahta) çoklu parmak donanım testi bu ortamda gerçekleştirilememiştir.
- Çoklu dokunma desteği tarayıcı standartlarına uygun `Pointer Events` (`pointerId` ayrımı ve `touch-action: none`) ile uygulanmış; 1920x1080, 1366x768, tablet ve mobil görünüm testleri masaüstü/tarayıcı ortamında yapılmıştır.

## 5. Resmî Müfredat Eşleştirmesi
- Etkinlikler Türkiye Yüzyılı Maarif Modeli okul öncesi gelişim alanlarından esinlenmiştir; resmî kazanım kodlarıyla birebir doğrulama henüz yapılmamıştır.
