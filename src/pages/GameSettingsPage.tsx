import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Play, Users, User, Shuffle, Timer, Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { getCategoryById, getGameById } from '../data/catalog';
import type { AgeGroup, Difficulty, GameConfig, PlayerMode, RoundCount, TimerOption } from '../types/game';
import { getDefaultGameConfig } from '../engine/gameEngine';
import { useApp } from '../context/AppContext';
import { speechService } from '../services/speechService';
import { NatureBackdrop } from '../components/NatureBackdrop';
import { TopActionBar } from '../components/TopActionBar';
import { TeacherAvatarBubble } from '../components/TeacherAvatarBubble';

export const GameSettingsPage: React.FC = () => {
  const { gameId } = useParams<{ gameId: string }>();
  const navigate = useNavigate();
  const { getGameConfig, updateGameConfig, unlockAudio } = useApp();

  const game = getGameById(gameId);
  const category = game ? getCategoryById(game.categoryId) : undefined;
  const [draft, setDraft] = useState<GameConfig>(() => getGameConfig(gameId ?? 'renk-avcilari'));

  if (!game || game.status !== 'playable') {
    return (
      <NatureBackdrop variant="inner">
        <div className="mx-auto flex max-w-xl flex-1 flex-col items-center justify-center p-6 text-center">
          <div className="hc-panel rounded-3xl border-4 border-amber-400 bg-white p-8 shadow-xl">
            <h1 className="font-display text-3xl font-bold text-purple-950">Oyun Henüz Hazır Değil</h1>
            <p className="mt-2 font-bold text-slate-600">
              Bu oyun geliştirme aşamasındadır. Hazır olan oyunlarımızı hemen oynayabilirsiniz!
            </p>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="glossy-btn mt-5 min-h-[56px] rounded-full border-4 border-pink-700 bg-pink-500 px-6 py-3 font-extrabold text-white cursor-pointer"
            >
              Ana Sayfaya Dön
            </button>
          </div>
        </div>
      </NatureBackdrop>
    );
  }

  const handleStart = () => {
    unlockAudio();
    updateGameConfig(game.id, draft);
    speechService.playEffect('click');
    navigate(`/oyun/${game.id}/oyna`);
  };

  const handleResetDefaults = () => {
    unlockAudio();
    setDraft(getDefaultGameConfig(game.id));
    speechService.playEffect('click');
  };

  return (
    <NatureBackdrop variant="inner">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-5 px-4 py-4 md:px-6 md:py-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate(category ? `/kategori/${category.id}` : '/')}
            className="wood-plaque min-h-[56px] flex items-center gap-2 rounded-full px-5 py-2.5 text-lg font-extrabold text-purple-950 cursor-pointer"
          >
            <ArrowLeft className="h-6 w-6" aria-hidden="true" />
            Geri Dön
          </button>

          <div className="wood-plaque rounded-full px-6 py-2.5 text-center">
            <h1 className="font-display text-2xl font-bold text-purple-950 md:text-3xl">
              {game.title} — Oyun Ayarları
            </h1>
          </div>

          <TopActionBar showHomeButton compact />
        </header>

        <TeacherAvatarBubble
          message="Oyunu yaş grubuna ve sınıfındaki oyuncu sayısına göre ayarlayıp hemen başlatabilirsin!"
          spokenText="Oyunu yaş grubuna ve oyuncu sayısına göre ayarlayıp hemen başlatabilirsin!"
        />

        <main className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Age Group */}
          <section className="hc-panel rounded-3xl border-4 border-sky-300 bg-white/95 p-5 shadow-md">
            <h2 className="font-display mb-3 text-xl font-bold text-purple-950">Yaş Grubu</h2>
            <div className="grid grid-cols-3 gap-2.5">
              {(['3-4', '4-5', '5-6'] as AgeGroup[]).map((age) => (
                <button
                  key={age}
                  type="button"
                  aria-pressed={draft.ageGroup === age}
                  onClick={() => setDraft({ ...draft, ageGroup: age })}
                  className={`min-h-[58px] rounded-2xl border-3 text-lg font-extrabold cursor-pointer transition-all ${
                    draft.ageGroup === age
                      ? 'border-sky-700 bg-sky-500 text-white shadow-md scale-[1.02]'
                      : 'border-sky-200 bg-sky-50 text-sky-950 hover:bg-sky-100'
                  }`}
                >
                  {age} Yaş
                </button>
              ))}
            </div>
          </section>

          {/* Difficulty */}
          <section className="hc-panel rounded-3xl border-4 border-amber-300 bg-white/95 p-5 shadow-md">
            <h2 className="font-display mb-3 text-xl font-bold text-purple-950">Zorluk Seviyesi</h2>
            <div className="grid grid-cols-3 gap-2.5">
              {(
                [
                  { id: 'easy', label: 'Kolay' },
                  { id: 'medium', label: 'Orta' },
                  { id: 'hard', label: 'Zor' },
                ] as { id: Difficulty; label: string }[]
              ).map((d) => (
                <button
                  key={d.id}
                  type="button"
                  aria-pressed={draft.difficulty === d.id}
                  onClick={() => setDraft({ ...draft, difficulty: d.id })}
                  className={`min-h-[58px] rounded-2xl border-3 text-lg font-extrabold cursor-pointer transition-all ${
                    draft.difficulty === d.id
                      ? 'border-amber-700 bg-amber-400 text-amber-950 shadow-md scale-[1.02]'
                      : 'border-amber-200 bg-amber-50 text-amber-950 hover:bg-amber-100'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </section>

          {/* Player Mode */}
          <section className="hc-panel rounded-3xl border-4 border-pink-300 bg-white/95 p-5 shadow-md md:col-span-2">
            <h2 className="font-display mb-3 text-xl font-bold text-purple-950">Oyuncu Modu</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {(
                [
                  {
                    id: 'single',
                    title: 'Tek Oyuncu',
                    desc: 'Geniş ekranda tek çocuk için rahat oyun alanı',
                    icon: User,
                  },
                  {
                    id: 'two-simultaneous',
                    title: '2 Oyuncu (Eş Zamanlı)',
                    desc: 'Akıllı tahtada iki çocuk aynı anda çoklu dokunmayla oynar',
                    icon: Users,
                  },
                  {
                    id: 'two-turn',
                    title: '2 Oyuncu (Sırayla)',
                    desc: 'Tek dokunmalı tablet ve fareli bilgisayarlar için sırayla',
                    icon: Users,
                  },
                ] as { id: PlayerMode; title: string; desc: string; icon: typeof User }[]
              ).map((mode) => {
                const Icon = mode.icon;
                const active = draft.playerMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDraft({ ...draft, playerMode: mode.id })}
                    className={`min-h-[82px] flex flex-col items-start justify-center rounded-2xl border-3 p-4 text-left cursor-pointer transition-all ${
                      active
                        ? 'border-pink-700 bg-pink-500 text-white shadow-md scale-[1.01]'
                        : 'border-pink-200 bg-pink-50 text-purple-950 hover:bg-pink-100'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-lg font-extrabold">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                      {mode.title}
                    </div>
                    <p className={`mt-1 text-xs font-bold ${active ? 'text-pink-50' : 'text-slate-600'}`}>
                      {mode.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Rounds */}
          <section className="hc-panel rounded-3xl border-4 border-purple-300 bg-white/95 p-5 shadow-md">
            <h2 className="font-display mb-3 text-xl font-bold text-purple-950">Tur Sayısı</h2>
            <div className="grid grid-cols-3 gap-2.5">
              {([5, 10, 15] as RoundCount[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  aria-pressed={draft.totalRounds === r}
                  onClick={() => setDraft({ ...draft, totalRounds: r })}
                  className={`min-h-[58px] rounded-2xl border-3 text-lg font-extrabold cursor-pointer transition-all ${
                    draft.totalRounds === r
                      ? 'border-purple-700 bg-purple-600 text-white shadow-md'
                      : 'border-purple-200 bg-purple-50 text-purple-950 hover:bg-purple-100'
                  }`}
                >
                  {r} Tur
                </button>
              ))}
            </div>
          </section>

          {/* Timer (Default OFF) */}
          <section className="hc-panel rounded-3xl border-4 border-teal-300 bg-white/95 p-5 shadow-md">
            <h2 className="font-display mb-3 flex items-center gap-2 text-xl font-bold text-purple-950">
              <Timer className="h-5 w-5 text-teal-700" aria-hidden="true" />
              İsteğe Bağlı Süre (Tur Başı)
            </h2>
            <div className="grid grid-cols-4 gap-2">
              {([0, 20, 30, 45] as TimerOption[]).map((sec) => (
                <button
                  key={sec}
                  type="button"
                  aria-pressed={draft.timerSeconds === sec}
                  onClick={() => setDraft({ ...draft, timerSeconds: sec })}
                  className={`min-h-[58px] rounded-2xl border-3 text-sm font-extrabold cursor-pointer transition-all md:text-base ${
                    draft.timerSeconds === sec
                      ? 'border-teal-700 bg-teal-500 text-white shadow-md'
                      : 'border-teal-200 bg-teal-50 text-teal-950 hover:bg-teal-100'
                  }`}
                >
                  {sec === 0 ? 'Kapalı' : `${sec} sn`}
                </button>
              ))}
            </div>
          </section>

          {/* Audio & Shuffle Toggles */}
          <section className="hc-panel flex flex-wrap items-center justify-between gap-3 rounded-3xl border-4 border-emerald-300 bg-white/95 p-5 shadow-md md:col-span-2">
            <button
              type="button"
              aria-pressed={draft.soundEnabled}
              onClick={() => setDraft({ ...draft, soundEnabled: !draft.soundEnabled })}
              className={`min-h-[58px] flex flex-1 items-center justify-center gap-2.5 rounded-2xl border-3 px-4 py-3 text-lg font-extrabold cursor-pointer ${
                draft.soundEnabled
                  ? 'border-emerald-700 bg-emerald-500 text-white'
                  : 'border-slate-300 bg-slate-100 text-slate-700'
              }`}
            >
              {draft.soundEnabled ? (
                <Volume2 className="h-6 w-6" aria-hidden="true" />
              ) : (
                <VolumeX className="h-6 w-6" aria-hidden="true" />
              )}
              Sesli Yönerge: {draft.soundEnabled ? 'Açık' : 'Kapalı'}
            </button>

            <button
              type="button"
              aria-pressed={draft.shuffle}
              onClick={() => setDraft({ ...draft, shuffle: !draft.shuffle })}
              className={`min-h-[58px] flex flex-1 items-center justify-center gap-2.5 rounded-2xl border-3 px-4 py-3 text-lg font-extrabold cursor-pointer ${
                draft.shuffle
                  ? 'border-indigo-700 bg-indigo-500 text-white'
                  : 'border-slate-300 bg-slate-100 text-slate-700'
              }`}
            >
              <Shuffle className="h-6 w-6" aria-hidden="true" />
              Rastgele Sıralama: {draft.shuffle ? 'Açık' : 'Kapalı'}
            </button>

            <button
              type="button"
              onClick={handleResetDefaults}
              className="min-h-[58px] flex items-center justify-center gap-2 rounded-2xl border-3 border-amber-400 bg-amber-50 px-5 py-3 text-base font-extrabold text-amber-950 hover:bg-amber-100 cursor-pointer"
            >
              <RotateCcw className="h-5 w-5" aria-hidden="true" />
              Varsayılana Dön
            </button>
          </section>
        </main>

        {/* Big Launch Button */}
        <div className="flex justify-center pt-1 pb-4">
          <button
            type="button"
            onClick={handleStart}
            className="glossy-btn min-h-[68px] min-w-[280px] flex items-center justify-center gap-3 rounded-full border-4 border-emerald-700 bg-gradient-to-b from-emerald-400 to-green-500 px-10 py-4 text-2xl font-extrabold text-white cursor-pointer"
          >
            <Play className="h-8 w-8 fill-white" aria-hidden="true" />
            Oyunu Başlat!
          </button>
        </div>
      </div>
    </NatureBackdrop>
  );
};
