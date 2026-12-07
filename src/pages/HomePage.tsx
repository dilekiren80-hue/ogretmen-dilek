import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Play, BookOpen, Info, Sparkles, CheckCircle2, Heart } from 'lucide-react';
import { CATEGORIES, GAME_CATALOG, getGamesByCategory } from '../data/catalog';
import type { AgeGroup } from '../types/game';
import { useApp } from '../context/AppContext';
import { speechService } from '../services/speechService';
import { NatureBackdrop } from '../components/NatureBackdrop';
import { TopActionBar } from '../components/TopActionBar';
import { CategoryIcon } from '../components/CategoryIcons';

const AGE_OPTIONS: { value: AgeGroup; label: string; butterflyColor: string }[] = [
  { value: '3-4', label: '3–4 Yaş', butterflyColor: '#ec4899' },
  { value: '4-5', label: '4–5 Yaş', butterflyColor: '#0284c7' },
  { value: '5-6', label: '5–6 Yaş', butterflyColor: '#9333ea' },
];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { selectedAge, setSelectedAge, soundEnabled, unlockAudio } = useApp();

  const playableCount = GAME_CATALOG.filter((g) => g.status === 'playable').length;

  const handleAgeSelect = (age: AgeGroup, label: string) => {
    unlockAudio();
    setSelectedAge(age);
    speechService.playEffect('click');
    if (soundEnabled) {
      speechService.speak(`${label} grubu seçildi!`, { interrupt: true });
    }
  };

  const handleCategoryOpen = (categoryId: string, title: string) => {
    unlockAudio();
    speechService.playEffect('click');
    speechService.cancel();
    navigate(`/kategori/${categoryId}`, { state: { fromTitle: title } });
  };

  return (
    <NatureBackdrop variant="home">
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-3 py-3 md:px-6 md:py-4">
        {/* TOP HEADER: Brand Logo + Wooden Center Title Sign + Action Controls */}
        <header className="relative flex flex-col items-center justify-between gap-3 lg:flex-row lg:items-start">
          {/* Left: Brand Logo Sticker */}
          <div className="flex items-center gap-3 self-start">
            <Link
              to="/hakkinda"
              aria-label="Öğretmen Dilek logosu ve platform hakkında"
              className="group flex items-center gap-2 rounded-full border-4 border-white/90 bg-white/90 p-1.5 shadow-lg transition-transform hover:scale-105"
            >
              <img
                src="/assets/logo.png"
                alt="Öğretmen Dilek Logosu"
                className="h-14 w-14 rounded-full object-contain md:h-16 md:w-16"
              />
              <span className="hidden pr-2 text-xs font-extrabold text-purple-900 xl:block">
                Güvenli · Reklamsız
              </span>
            </Link>
          </div>

          {/* Center: Wooden Sign with Teacher Dilek Avatar & Slogan (inspired by ANASAYFA.png) */}
          <div className="flex flex-col items-center">
            <div className="wood-plaque relative flex items-center gap-3 rounded-[2.25rem] px-5 py-2.5 md:gap-4 md:px-8 md:py-3">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border-4 border-white bg-white shadow-md md:h-24 md:w-24">
                <img
                  src="/assets/avatar.png"
                  alt="Öğretmen Dilek"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="text-center md:text-left">
                <h1 className="font-display text-3xl font-bold leading-none tracking-tight text-[#421a72] drop-shadow-sm md:text-5xl">
                  Öğretmen
                  <span className="mt-0.5 flex items-center justify-center gap-1.5 md:justify-start">
                    <Heart
                      className="h-6 w-6 fill-rose-500 text-rose-600 md:h-8 md:w-8"
                      aria-hidden="true"
                    />
                    <span className="bg-gradient-to-r from-rose-600 via-pink-600 to-purple-700 bg-clip-text text-transparent">
                      Dilek
                    </span>
                  </span>
                </h1>
              </div>
            </div>

            {/* Yellow Slogan Ribbon */}
            <div className="-mt-2.5 z-10 rounded-full border-4 border-amber-600 bg-gradient-to-b from-yellow-200 via-yellow-300 to-amber-400 px-5 py-1 shadow-md">
              <p className="font-display text-sm font-bold text-purple-950 md:text-lg">
                Küçük Adımlar, Büyük Keşifler!
              </p>
            </div>
          </div>

          {/* Right: Sound, Fullscreen, Accessibility Controls */}
          <div className="self-end lg:self-start">
            <TopActionBar />
          </div>
        </header>

        {/* MAIN CONTENT: Left Wooden Age Signpost + 12 Category Cards Grid */}
        <main className="my-4 grid flex-1 grid-cols-1 items-center gap-4 lg:grid-cols-[210px_1fr] xl:grid-cols-[230px_1fr] xl:gap-6">
          {/* Wooden Age Selector Signpost */}
          <aside aria-label="Yaş grubu seçimi" className="flex flex-col items-center gap-3">
            <div className="relative flex w-full flex-row justify-center gap-2 lg:flex-col lg:gap-3">
              {/* Wooden post behind arrows on desktop */}
              <div
                className="pointer-events-none absolute left-1/2 top-2 hidden h-[calc(100%+26px)] w-5 -translate-x-1/2 rounded-full border-2 border-[#6d370f] bg-gradient-to-r from-[#8f4c1c] via-[#b8692c] to-[#8f4c1c] lg:block"
                aria-hidden="true"
              />
              {AGE_OPTIONS.map((opt) => {
                const active = selectedAge === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleAgeSelect(opt.value, opt.label)}
                    aria-pressed={active}
                    className={`wood-sign-arrow relative z-10 min-h-[58px] flex flex-1 items-center justify-center gap-1.5 rounded-2xl px-2.5 py-2.5 text-sm font-extrabold text-purple-950 transition-transform cursor-pointer sm:text-base lg:flex-none lg:justify-start lg:gap-2 lg:rounded-r-full lg:px-5 lg:py-3.5 lg:text-xl ${
                      active
                        ? 'scale-[1.03] ring-4 ring-emerald-500 brightness-105'
                        : 'opacity-85 hover:scale-[1.03] hover:opacity-100'
                    }`}
                  >
                    <svg className="h-6 w-6 shrink-0" viewBox="0 0 36 32" aria-hidden="true">
                      <ellipse cx="11" cy="14" rx="8" ry="10" fill={opt.butterflyColor} stroke="#4c1d95" strokeWidth="1.8" />
                      <ellipse cx="25" cy="14" rx="8" ry="10" fill={opt.butterflyColor} stroke="#4c1d95" strokeWidth="1.8" />
                      <ellipse cx="18" cy="16" rx="2.5" ry="9" fill="#fde047" stroke="#713f12" strokeWidth="1.5" />
                    </svg>
                    <span>{opt.label}</span>
                    {active && (
                      <CheckCircle2
                        className="h-5 w-5 shrink-0 text-emerald-700 lg:ml-auto lg:h-6 lg:w-6"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Quick Spotlight Card for Flagship Game: Renk Avcıları */}
            <div className="hc-panel hidden w-full flex-col items-center gap-2 rounded-3xl border-4 border-pink-400 bg-white/92 p-3 text-center shadow-lg lg:flex">
              <span className="inline-flex items-center gap-1 rounded-full bg-pink-100 px-3 py-0.5 text-xs font-extrabold text-pink-700">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                İlk Çalışan Oyun
              </span>
              <p className="font-display text-lg font-bold text-purple-950">Renk Avcıları</p>
              <p className="text-xs font-bold text-slate-600">
                1 veya 2 oyuncu · Çoklu dokunma
              </p>
              <button
                type="button"
                onClick={() => {
                  unlockAudio();
                  speechService.playEffect('click');
                  navigate('/oyun/renk-avcilari/oyna');
                }}
                className="glossy-btn min-h-[56px] w-full flex items-center justify-center gap-2 rounded-2xl border-3 border-emerald-700 bg-gradient-to-b from-emerald-400 to-green-500 px-3 py-2 text-base font-extrabold text-white cursor-pointer"
              >
                <Play className="h-5 w-5 fill-white" aria-hidden="true" />
                Hemen Oyna
              </button>
            </div>
          </aside>

          {/* 12 Education Categories Grid (4x3 on desktop/smartboard) */}
          <section aria-label="12 Eğitim Kategorisi" className="w-full">
            {/* Mobile/Tablet Quick Play CTA */}
            <div className="mb-3 flex items-center justify-between gap-2 rounded-2xl border-4 border-pink-400 bg-white/92 px-4 py-2.5 shadow-md lg:hidden">
              <div>
                <p className="font-display text-lg font-bold text-purple-950">
                  🎨 Renk Avcıları Hazır!
                </p>
                <p className="text-xs font-bold text-slate-600">
                  Seçili yaş: {selectedAge} Yaş · 1 & 2 Oyuncu
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  unlockAudio();
                  navigate('/oyun/renk-avcilari/oyna');
                }}
                className="glossy-btn min-h-[56px] flex shrink-0 items-center gap-1.5 rounded-2xl border-3 border-emerald-700 bg-gradient-to-b from-emerald-400 to-green-500 px-4 py-2 text-base font-extrabold text-white cursor-pointer"
              >
                <Play className="h-5 w-5 fill-white" aria-hidden="true" />
                Oyna
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 xl:grid-cols-4">
              {CATEGORIES.map((cat) => {
                const games = getGamesByCategory(cat.id);
                const readyGames = games.filter(
                  (g) => g.status === 'playable' && g.supportedAges.includes(selectedAge)
                );
                const totalReady = games.filter((g) => g.status === 'playable').length;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryOpen(cat.id, cat.title)}
                    aria-label={`${cat.title} kategorisi, ${totalReady} oynanabilir oyun`}
                    className={`glossy-card group flex min-h-[128px] flex-col items-center justify-center gap-1.5 rounded-[1.8rem] bg-gradient-to-b ${cat.cardBg} ${cat.cardBorder} px-3 py-3 text-center cursor-pointer md:min-h-[150px] md:px-4 md:py-4`}
                  >
                    {totalReady > 0 ? (
                      <span className="absolute right-2.5 top-2.5 rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-extrabold text-white shadow">
                        {readyGames.length > 0 ? `${readyGames.length} Hazır` : `${totalReady} Hazır`}
                      </span>
                    ) : (
                      <span className="absolute right-2.5 top-2.5 rounded-full bg-white/85 px-2 py-0.5 text-[10px] font-extrabold text-slate-600">
                        Yakında
                      </span>
                    )}

                    <div className="transition-transform duration-150 group-hover:scale-110">
                      <CategoryIcon categoryId={cat.id} className="h-14 w-20 md:h-16 md:w-24" />
                    </div>

                    <span className="font-display hc-text text-base font-bold leading-tight text-purple-950 md:text-xl">
                      {cat.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </main>

        {/* BOTTOM NAVIGATION BAR — Every button is genuinely functional */}
        <footer className="mt-2 flex flex-wrap items-center justify-center gap-2.5 pb-1 md:gap-4">
          <Link
            to="/oyun/renk-avcilari/ayarlar"
            onClick={() => unlockAudio()}
            className="wood-plaque min-h-[56px] flex items-center gap-2 rounded-full px-5 py-2 text-sm font-extrabold text-purple-950 transition-transform hover:scale-105 md:text-base"
          >
            <Play className="h-5 w-5 fill-pink-600 text-pink-600" aria-hidden="true" />
            Renk Avcıları Ayarları
          </Link>

          <Link
            to="/katalog?filtre=hazir"
            onClick={() => unlockAudio()}
            className="wood-plaque min-h-[56px] flex items-center gap-2 rounded-full px-5 py-2 text-sm font-extrabold text-purple-950 transition-transform hover:scale-105 md:text-base"
          >
            <Sparkles className="h-5 w-5 text-emerald-700" aria-hidden="true" />
            Oynanabilir Oyunlar ({playableCount})
          </Link>

          <Link
            to="/katalog"
            onClick={() => unlockAudio()}
            className="wood-plaque min-h-[56px] flex items-center gap-2 rounded-full px-5 py-2 text-sm font-extrabold text-purple-950 transition-transform hover:scale-105 md:text-base"
          >
            <BookOpen className="h-5 w-5 text-sky-700" aria-hidden="true" />
            60 Etkinlik Kataloğu
          </Link>

          <Link
            to="/hakkinda"
            onClick={() => unlockAudio()}
            className="wood-plaque min-h-[56px] flex items-center gap-2 rounded-full px-5 py-2 text-sm font-extrabold text-purple-950 transition-transform hover:scale-105 md:text-base"
          >
            <Info className="h-5 w-5 text-purple-800" aria-hidden="true" />
            Öğretmen Rehberi & Gizlilik
          </Link>
        </footer>
      </div>
    </NatureBackdrop>
  );
};
