import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, Play, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, GAME_CATALOG } from '../data/catalog';
import type { CategoryId } from '../types/game';
import { useApp } from '../context/AppContext';
import { NatureBackdrop } from '../components/NatureBackdrop';
import { TopActionBar } from '../components/TopActionBar';

export const CatalogPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { selectedAge, unlockAudio } = useApp();

  const initialFilter = searchParams.get('filtre') === 'hazir' ? 'playable' : 'all';
  const [statusFilter, setStatusFilter] = useState<'all' | 'playable' | 'coming-soon'>(initialFilter);
  const [categoryFilter, setCategoryFilter] = useState<CategoryId | 'all'>('all');

  const filteredGames = useMemo(() => {
    return GAME_CATALOG.filter((game) => {
      if (statusFilter !== 'all' && game.status !== statusFilter) return false;
      if (categoryFilter !== 'all' && game.categoryId !== categoryFilter) return false;
      return true;
    });
  }, [statusFilter, categoryFilter]);

  const playableTotal = GAME_CATALOG.filter((g) => g.status === 'playable').length;
  const comingSoonTotal = GAME_CATALOG.length - playableTotal;

  return (
    <NatureBackdrop variant="inner">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 px-4 py-4 md:px-6 md:py-6">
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
              60 Etkinlik Kataloğu
            </h1>
          </div>

          <TopActionBar showHomeButton compact />
        </header>

        {/* Status Filters */}
        <div className="hc-panel flex flex-col gap-3 rounded-3xl border-4 border-sky-300 bg-white/95 p-4 shadow-md">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setStatusFilter('all');
                setSearchParams({});
              }}
              className={`min-h-[56px] rounded-2xl px-4 py-2 text-base font-extrabold cursor-pointer ${
                statusFilter === 'all' ? 'bg-purple-600 text-white' : 'bg-purple-50 text-purple-950'
              }`}
            >
              Tümü ({GAME_CATALOG.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setStatusFilter('playable');
                setSearchParams({ filtre: 'hazir' });
              }}
              className={`min-h-[56px] rounded-2xl px-4 py-2 text-base font-extrabold cursor-pointer ${
                statusFilter === 'playable' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-950'
              }`}
            >
              Oynanabilir ({playableTotal})
            </button>
            <button
              type="button"
              onClick={() => {
                setStatusFilter('coming-soon');
                setSearchParams({});
              }}
              className={`min-h-[56px] rounded-2xl px-4 py-2 text-base font-extrabold cursor-pointer ${
                statusFilter === 'coming-soon' ? 'bg-amber-500 text-amber-950' : 'bg-amber-50 text-amber-950'
              }`}
            >
              Hazır Değil / Yakında ({comingSoonTotal})
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`min-h-[44px] rounded-full px-3.5 py-1.5 text-sm font-extrabold cursor-pointer ${
                categoryFilter === 'all' ? 'bg-sky-600 text-white' : 'bg-sky-50 text-sky-950'
              }`}
            >
              Tüm Kategoriler
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategoryFilter(c.id)}
                className={`min-h-[44px] rounded-full px-3.5 py-1.5 text-sm font-extrabold cursor-pointer ${
                  categoryFilter === c.id ? 'bg-sky-600 text-white' : 'bg-sky-50 text-sky-950 hover:bg-sky-100'
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <main className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredGames.map((game) => {
            const cat = CATEGORIES.find((c) => c.id === game.categoryId);
            const isPlayable = game.status === 'playable';
            return (
              <article
                key={game.id}
                className={`hc-panel flex flex-col justify-between rounded-3xl border-4 p-4 shadow-md ${
                  isPlayable ? 'border-emerald-400 bg-white' : 'border-slate-200 bg-white/85'
                }`}
              >
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-purple-100 px-3 py-0.5 text-xs font-extrabold text-purple-900">
                      {cat?.title}
                    </span>
                    {isPlayable ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-extrabold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Hazır
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-extrabold text-amber-900">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        Hazır Değil
                      </span>
                    )}
                  </div>
                  <h2 className="font-display text-xl font-bold text-purple-950">{game.title}</h2>
                  <p className="mt-1 text-sm font-bold text-slate-600">{game.shortDescription}</p>
                  <p className="mt-2 text-xs font-bold text-slate-500">
                    Yaşlar: {game.supportedAges.join(', ')} (Seçili: {selectedAge})
                  </p>
                </div>

                {isPlayable && (
                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        unlockAudio();
                        navigate(`/oyun/${game.id}/oyna`);
                      }}
                      className="glossy-btn min-h-[56px] flex flex-1 items-center justify-center gap-2 rounded-2xl border-3 border-emerald-700 bg-emerald-500 px-4 py-2 text-base font-extrabold text-white cursor-pointer"
                    >
                      <Play className="h-5 w-5 fill-white" aria-hidden="true" />
                      Oyna
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        unlockAudio();
                        navigate(`/oyun/${game.id}/ayarlar`);
                      }}
                      aria-label={`${game.title} ayarları`}
                      className="glossy-btn min-h-[56px] min-w-[56px] flex items-center justify-center rounded-2xl border-3 border-amber-700 bg-amber-300 text-amber-950 cursor-pointer"
                    >
                      <SlidersHorizontal className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </main>
      </div>
    </NatureBackdrop>
  );
};
