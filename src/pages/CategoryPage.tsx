import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Play, SlidersHorizontal, Clock, Users, CheckCircle2, Info } from 'lucide-react';
import { getCategoryById, getGamesByCategory } from '../data/catalog';
import type { AgeGroup, GameCatalogEntry } from '../types/game';
import { useApp } from '../context/AppContext';
import { speechService } from '../services/speechService';
import { NatureBackdrop } from '../components/NatureBackdrop';
import { TopActionBar } from '../components/TopActionBar';
import { TeacherAvatarBubble } from '../components/TeacherAvatarBubble';
import { CategoryIcon } from '../components/CategoryIcons';

const AGES: AgeGroup[] = ['3-4', '4-5', '5-6'];

export const CategoryPage: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const navigate = useNavigate();
  const { selectedAge, setSelectedAge, soundEnabled, unlockAudio } = useApp();
  const [previewGame, setPreviewGame] = useState<GameCatalogEntry | null>(null);

  const category = getCategoryById(categoryId);
  const games = category ? getGamesByCategory(category.id) : [];

  useEffect(() => {
    if (category && soundEnabled) {
      speechService.speak(category.voiceIntro, { interrupt: true });
    }
    return () => {
      speechService.cancel();
    };
  }, [category, soundEnabled]);

  if (!category) {
    return (
      <NatureBackdrop variant="inner">
        <div className="mx-auto flex max-w-xl flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
          <div className="hc-panel rounded-3xl border-4 border-amber-400 bg-white p-8 shadow-xl">
            <h1 className="font-display text-3xl font-bold text-purple-950">Kategori Bulunamadı</h1>
            <p className="mt-2 font-bold text-slate-600">
              Aradığınız kategori mevcut değil. Ana sayfadan 12 eğitim kategorisinden birini seçebilirsiniz.
            </p>
            <Link
              to="/"
              className="glossy-btn mt-5 inline-flex min-h-[56px] items-center gap-2 rounded-full border-4 border-pink-700 bg-pink-500 px-6 py-3 font-extrabold text-white"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              Ana Sayfaya Dön
            </Link>
          </div>
        </div>
      </NatureBackdrop>
    );
  }

  return (
    <NatureBackdrop variant="inner">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 px-4 py-4 md:px-6 md:py-6">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              speechService.cancel();
              navigate('/');
            }}
            className="wood-plaque min-h-[56px] flex items-center gap-2 rounded-full px-5 py-2.5 text-lg font-extrabold text-purple-950 cursor-pointer hover:scale-105 transition-transform"
          >
            <ArrowLeft className="h-6 w-6" aria-hidden="true" />
            Ana Sayfa
          </button>

          <div className="wood-plaque flex items-center gap-3 rounded-full px-6 py-2">
            <CategoryIcon categoryId={category.id} className="h-12 w-16" />
            <h1 className="font-display text-2xl font-bold text-purple-950 md:text-3xl">
              {category.title}
            </h1>
          </div>

          <TopActionBar showHomeButton />
        </header>

        {/* Teacher Dilek Guidance + Age Filter */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <TeacherAvatarBubble
            message={
              <span>
                {category.voiceIntro}{' '}
                <span className="text-purple-700">({selectedAge} Yaş seçili)</span>
              </span>
            }
            spokenText={category.voiceIntro}
            className="flex-1"
          />

          <div
            className="hc-panel flex items-center justify-center gap-2 rounded-3xl border-4 border-amber-400 bg-white/95 p-2 shadow-md"
            role="group"
            aria-label="Yaş filtresi"
          >
            {AGES.map((age) => {
              const active = selectedAge === age;
              return (
                <button
                  key={age}
                  type="button"
                  onClick={() => {
                    unlockAudio();
                    setSelectedAge(age);
                    speechService.playEffect('click');
                  }}
                  aria-pressed={active}
                  className={`min-h-[56px] rounded-2xl px-4 py-2 text-base font-extrabold transition-all cursor-pointer ${
                    active
                      ? 'bg-purple-600 text-white shadow-md scale-105'
                      : 'bg-amber-50 text-purple-950 hover:bg-amber-100'
                  }`}
                >
                  {age} Yaş
                </button>
              );
            })}
          </div>
        </div>

        {/* Games List */}
        <main className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {games.map((game) => {
            const isPlayable = game.status === 'playable';
            const matchesAge = game.supportedAges.includes(selectedAge);

            return (
              <article
                key={game.id}
                className={`hc-panel flex flex-col justify-between rounded-[2rem] border-4 p-5 shadow-lg transition-transform ${
                  isPlayable
                    ? 'border-emerald-400 bg-white hover:-translate-y-1'
                    : 'border-slate-300 bg-white/85'
                }`}
              >
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    {isPlayable ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        Oynanabilir
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-900">
                        <Clock className="h-4 w-4" aria-hidden="true" />
                        Hazır Değil · Yakında
                      </span>
                    )}

                    <div className="flex items-center gap-1.5">
                      {game.supportsTwoPlayers && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-2.5 py-1 text-xs font-extrabold text-sky-800">
                          <Users className="h-3.5 w-3.5" aria-hidden="true" />
                          1–2 Oyuncu
                        </span>
                      )}
                      {!matchesAge && (
                        <span className="rounded-full bg-purple-100 px-2.5 py-1 text-xs font-extrabold text-purple-800">
                          {game.supportedAges.join(', ')} Yaş
                        </span>
                      )}
                    </div>
                  </div>

                  <h2 className="font-display text-2xl font-bold text-purple-950">{game.title}</h2>
                  <p className="mt-1.5 text-sm font-bold text-slate-600">{game.shortDescription}</p>

                  <div className="mt-3 rounded-2xl bg-sky-50/90 px-3.5 py-2.5 text-xs font-bold text-sky-950">
                    <span className="font-extrabold">Kazanım Hedefi: </span>
                    {game.pedagogicalGoal}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  {isPlayable ? (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          unlockAudio();
                          speechService.cancel();
                          navigate(`/oyun/${game.id}/oyna`);
                        }}
                        className="glossy-btn min-h-[56px] flex flex-1 items-center justify-center gap-2 rounded-2xl border-3 border-emerald-700 bg-gradient-to-b from-emerald-400 to-green-500 px-4 py-2.5 text-lg font-extrabold text-white cursor-pointer"
                      >
                        <Play className="h-5 w-5 fill-white" aria-hidden="true" />
                        Hemen Oyna
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          unlockAudio();
                          speechService.cancel();
                          navigate(`/oyun/${game.id}/ayarlar`);
                        }}
                        aria-label={`${game.title} oyun ayarları`}
                        className="glossy-btn min-h-[56px] min-w-[56px] flex items-center justify-center gap-1.5 rounded-2xl border-3 border-amber-700 bg-gradient-to-b from-amber-200 to-amber-400 px-4 py-2.5 text-base font-extrabold text-amber-950 cursor-pointer"
                      >
                        <SlidersHorizontal className="h-5 w-5" aria-hidden="true" />
                        Ayarlar
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPreviewGame(game)}
                      className="min-h-[56px] w-full flex items-center justify-center gap-2 rounded-2xl border-3 border-slate-300 bg-slate-100 px-4 py-2.5 text-base font-extrabold text-slate-700 hover:bg-slate-200 cursor-pointer"
                    >
                      <Info className="h-5 w-5" aria-hidden="true" />
                      Hazır Değil · Planlanan İçeriği Gör
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </main>

        {/* Honest Preview Modal for Coming-Soon Activities */}
        {previewGame && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="preview-game-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
            onClick={() => setPreviewGame(null)}
          >
            <div
              className="hc-panel max-w-lg rounded-[2rem] border-4 border-amber-400 bg-white p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-900">
                <Clock className="h-4 w-4" aria-hidden="true" />
                Henüz Hazır Değil · Geliştirme Yol Haritasında
              </span>
              <h2 id="preview-game-title" className="font-display mt-3 text-3xl font-bold text-purple-950">
                {previewGame.title}
              </h2>
              <p className="mt-2 text-base font-bold text-slate-700">
                {previewGame.shortDescription}
              </p>
              <div className="mt-4 space-y-2 rounded-2xl bg-purple-50 p-4 text-sm font-bold text-purple-950">
                <p>
                  <strong>Pedagojik Amaç:</strong> {previewGame.pedagogicalGoal}
                </p>
                <p>
                  <strong>Hedef Yaşlar:</strong> {previewGame.supportedAges.join(' · ')} Yaş
                </p>
                <p>
                  <strong>Durum:</strong> Bu etkinlik henüz geliştirilmedi. Şu anda hazır olan oyunlarımızı hemen oynayabilirsiniz.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setPreviewGame(null);
                    navigate('/oyun/renk-avcilari/oyna');
                  }}
                  className="glossy-btn min-h-[56px] rounded-2xl border-3 border-emerald-700 bg-emerald-500 px-5 py-2.5 text-base font-extrabold text-white cursor-pointer"
                >
                  Renk Avcıları'nı Oyna
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewGame(null)}
                  className="min-h-[56px] rounded-2xl border-3 border-slate-400 bg-slate-100 px-5 py-2.5 text-base font-extrabold text-slate-800 cursor-pointer"
                >
                  Kapat
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </NatureBackdrop>
  );
};
