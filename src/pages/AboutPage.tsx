import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Volume2, Monitor, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { speechService } from '../services/speechService';
import { NatureBackdrop } from '../components/NatureBackdrop';
import { TopActionBar } from '../components/TopActionBar';

export const AboutPage: React.FC = () => {
  const navigate = useNavigate();
  const { voiceStatus, voiceName, soundEnabled, unlockAudio } = useApp();

  const handleTestVoice = () => {
    unlockAudio();
    speechService.playEffect('correct');
    if (soundEnabled) {
      speechService.speak('Merhaba! Ben Öğretmen Dilek. Küçük adımlarla büyük keşiflere hazır mıyız?', {
        interrupt: true,
      });
    }
  };

  return (
    <NatureBackdrop variant="inner">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-5 px-4 py-4 md:px-6 md:py-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="wood-plaque min-h-[56px] flex items-center gap-2 rounded-full px-5 py-2.5 text-lg font-extrabold text-purple-950 cursor-pointer"
          >
            <ArrowLeft className="h-6 w-6" aria-hidden="true" />
            Ana Sayfa
          </button>

          <div className="wood-plaque rounded-full px-6 py-2.5">
            <h1 className="font-display text-2xl font-bold text-purple-950 md:text-3xl">
              Öğretmen Rehberi & Gizlilik
            </h1>
          </div>

          <TopActionBar showHomeButton compact />
        </header>

        <main className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Brand Card */}
          <section className="hc-panel flex flex-col items-center gap-4 rounded-[2rem] border-4 border-amber-400 bg-white/95 p-6 text-center shadow-lg md:col-span-2 md:flex-row md:text-left">
            <img
              src="/assets/logo.png"
              alt="Öğretmen Dilek Logosu"
              className="h-36 w-36 shrink-0 rounded-full border-4 border-purple-200 bg-white object-contain p-1 shadow-md"
            />
            <div>
              <h2 className="font-display text-3xl font-bold text-purple-950">
                Öğretmen Dilek — Küçük Adımlar, Büyük Keşifler!
              </h2>
              <p className="mt-2 text-base font-bold text-slate-700">
                3–6 yaş okul öncesi çocuklarımız için doğa temalı, neşeli, akıllı tahta ve dokunmatik ekran uyumlu Türkçe eğitim platformudur.
                Etkinlikler, Türkiye Yüzyılı Maarif Modeli okul öncesi yaklaşımından esinlenerek kurgulanmıştır; resmî kazanım eşleştirmeleri öğretmen değerlendirmesiyle doğrulanmalıdır.
              </p>
            </div>
          </section>

          {/* Privacy Guarantee */}
          <section className="hc-panel rounded-[2rem] border-4 border-emerald-400 bg-white/95 p-6 shadow-md">
            <div className="flex items-center gap-2.5 text-emerald-700">
              <ShieldCheck className="h-8 w-8" aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold text-purple-950">Çocuk Gizliliği & Güvenlik</h3>
            </div>
            <ul className="mt-3 space-y-2 text-sm font-bold text-slate-700 md:text-base">
              <li>• Çocuklardan ad, soyad, yaş, e-posta veya hiçbir kişisel bilgi istenmez.</li>
              <li>• Üyelik, giriş ekranı, sohbet, reklam veya üçüncü parti takip kodu yoktur.</li>
              <li>• Oyuncular yalnızca “1. Oyuncu” ve “2. Oyuncu” olarak gösterilir.</li>
              <li>• Sonuç ekranlarında “kaybeden” etiketi kullanılmaz; her çocuğun kendi ilerlemesi kutlanır.</li>
            </ul>
          </section>

          {/* Turkish Voice & Audio Status */}
          <section className="hc-panel rounded-[2rem] border-4 border-purple-400 bg-white/95 p-6 shadow-md">
            <div className="flex items-center gap-2.5 text-purple-700">
              <Volume2 className="h-8 w-8" aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold text-purple-950">Türkçe Seslendirme Durumu</h3>
            </div>
            <div className="mt-3 rounded-2xl bg-purple-50 p-4 text-sm font-bold text-purple-950">
              <p>
                <strong>Durum:</strong>{' '}
                {voiceStatus === 'ready'
                  ? `Türkçe ses hazır (${voiceName ?? 'tr-TR'})`
                  : voiceStatus === 'fallback-visual'
                  ? 'Tarayıcıda Türkçe ses paketi bulunamadı; görsel yönergeler ve özgün ses efektleri aktif.'
                  : 'Bu tarayıcı Web Speech API desteklemiyor; görsel yönergeler aktif.'}
              </p>
              <p className="mt-1.5 text-xs text-slate-600">
                Not: Türkçe seslendirme kalitesi ve kadın ses seçeneği cihaz ve tarayıcıda yüklü ses paketlerine bağlıdır.
              </p>
            </div>
            <button
              type="button"
              onClick={handleTestVoice}
              className="glossy-btn mt-4 min-h-[56px] w-full flex items-center justify-center gap-2 rounded-2xl border-3 border-purple-700 bg-purple-600 px-5 py-2.5 text-base font-extrabold text-white cursor-pointer"
            >
              <Volume2 className="h-5 w-5" aria-hidden="true" />
              Seslendirmeyi Test Et
            </button>
          </section>

          {/* Smartboard Tips */}
          <section className="hc-panel rounded-[2rem] border-4 border-sky-400 bg-white/95 p-6 shadow-md md:col-span-2">
            <div className="flex items-center gap-2.5 text-sky-700">
              <Monitor className="h-8 w-8" aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold text-purple-950">Akıllı Tahta & Sınıf Kullanım İpuçları</h3>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-sky-50 p-4 text-sm font-bold text-sky-950">
                <Sparkles className="mb-1 h-5 w-5 text-sky-600" aria-hidden="true" />
                <strong>Çoklu Dokunma:</strong> 2 Oyuncu (Eş Zamanlı) modunda iki çocuk akıllı tahtada kendi panellerine aynı anda dokunabilir.
              </div>
              <div className="rounded-2xl bg-amber-50 p-4 text-sm font-bold text-amber-950">
                <Sparkles className="mb-1 h-5 w-5 text-amber-600" aria-hidden="true" />
                <strong>Sırayla Modu:</strong> Fareli bilgisayar veya tek dokunmalı tabletlerde “2 Oyuncu (Sırayla)” modunu seçebilirsiniz.
              </div>
              <div className="rounded-2xl bg-pink-50 p-4 text-sm font-bold text-pink-950">
                <Sparkles className="mb-1 h-5 w-5 text-pink-600" aria-hidden="true" />
                <strong>Erişilebilirlik:</strong> Üst çubuktan Tam Ekran, Yüksek Kontrast ve Azaltılmış Hareket seçeneklerini tek dokunuşla açabilirsiniz.
              </div>
            </div>
          </section>
        </main>
      </div>
    </NatureBackdrop>
  );
};
