import React, { useEffect } from 'react';
import { Home, RotateCcw, SlidersHorizontal, Star, Sparkles } from 'lucide-react';
import type { GameResult } from '../types/game';
import { speechService } from '../services/speechService';
import { useApp } from '../context/AppContext';

interface GameResultScreenProps {
  result: GameResult;
  onPlayAgain: () => void;
  onOpenSettings: () => void;
  onGoHome: () => void;
}

const POSITIVE_BADGES = [
  'Harika Kaşif!',
  'Yıldız Öğrenci!',
  'Süper Dikkatli!',
  'Parlak Başarı!',
];

export const GameResultScreen: React.FC<GameResultScreenProps> = ({
  result,
  onPlayAgain,
  onOpenSettings,
  onGoHome,
}) => {
  const { soundEnabled } = useApp();

  useEffect(() => {
    if (soundEnabled) {
      speechService.playEffect('gameWin');
      const spoken =
        result.players.length > 1
          ? `Tebrikler çocuklar! ${result.gameTitle} oyununu birlikte harika tamamladınız!`
          : `Tebrikler! ${result.gameTitle} oyununu harika tamamladın!`;
      const t = window.setTimeout(() => {
        speechService.speak(spoken, { interrupt: true });
      }, 350);
      return () => window.clearTimeout(t);
    }
  }, [result.gameTitle, result.players.length, soundEnabled]);

  return (
    <section
      aria-label="Oyun sonuç ekranı"
      className="mx-auto flex w-full max-w-4xl flex-col items-center gap-6 px-4 py-6"
    >
      {/* Celebration Plaque */}
      <div className="wood-plaque flex flex-col items-center gap-3 rounded-[2rem] px-6 py-6 text-center md:px-10">
        <div className="flex items-center gap-4">
          <div className="h-24 w-24 overflow-hidden rounded-full border-4 border-white bg-white shadow-lg">
            <img
              src="/assets/avatar.png"
              alt="Öğretmen Dilek tebrik ediyor"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="text-left">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-sm font-extrabold text-amber-900">
              <Sparkles className="h-4 w-4 text-amber-600" aria-hidden="true" />
              {result.totalRoundsCompleted} Tur Tamamlandı!
            </div>
            <h1 className="font-display mt-1 text-3xl font-bold text-purple-950 md:text-4xl">
              Harika İş Çıkardınız!
            </h1>
            <p className="text-base font-bold text-amber-950 md:text-lg">
              {result.gameTitle} oyununda herkes çok güzel çabaladı!
            </p>
          </div>
        </div>
      </div>

      {/* Individual Progress Cards — Zero Loser Labels */}
      <div
        className={`grid w-full gap-5 ${
          result.players.length > 1 ? 'grid-cols-1 md:grid-cols-2' : 'mx-auto max-w-md grid-cols-1'
        }`}
      >
        {result.players.map((player, idx) => {
          const isP1 = player.id === 1;
          const badge = POSITIVE_BADGES[idx % POSITIVE_BADGES.length];
          return (
            <div
              key={player.id}
              className={`hc-panel flex flex-col items-center gap-3 rounded-[2rem] border-4 p-6 shadow-xl ${
                isP1
                  ? 'border-sky-400 bg-gradient-to-b from-sky-50 to-white'
                  : 'border-pink-400 bg-gradient-to-b from-pink-50 to-white'
              }`}
            >
              <span
                className={`rounded-full px-4 py-1.5 text-sm font-extrabold text-white ${
                  isP1 ? 'bg-sky-500' : 'bg-pink-500'
                }`}
              >
                {badge}
              </span>

              <h2 className="font-display text-2xl font-bold text-purple-950 md:text-3xl">
                {player.label}
              </h2>

              <div className="flex items-center gap-2 rounded-2xl border-2 border-amber-300 bg-amber-50 px-5 py-3">
                <Star className="h-9 w-9 fill-amber-400 text-amber-600" aria-hidden="true" />
                <span className="font-display text-4xl font-bold text-amber-900">
                  {player.stars}
                </span>
                <span className="text-base font-extrabold text-amber-800">Yıldız</span>
              </div>

              <div className="grid w-full grid-cols-2 gap-3 text-center">
                <div className="rounded-2xl bg-purple-50 p-3">
                  <div className="text-xs font-extrabold uppercase tracking-wide text-purple-600">
                    Doğru Bulunan
                  </div>
                  <div className="font-display text-2xl font-bold text-purple-950">
                    {player.totalFound}
                  </div>
                </div>
                <div className="rounded-2xl bg-emerald-50 p-3">
                  <div className="text-xs font-extrabold uppercase tracking-wide text-emerald-700">
                    Puan
                  </div>
                  <div className="font-display text-2xl font-bold text-emerald-950">
                    {player.score}
                  </div>
                </div>
              </div>

              <p className="text-center text-sm font-bold text-slate-600">
                Küçük adımlarla büyük keşifler yaptın! 🌟
              </p>
            </div>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => {
            speechService.cancel();
            onPlayAgain();
          }}
          className="glossy-btn min-h-[60px] min-w-[200px] flex items-center justify-center gap-2.5 rounded-full border-4 border-emerald-700 bg-gradient-to-b from-emerald-400 to-green-500 px-7 py-3 text-xl font-extrabold text-white cursor-pointer"
        >
          <RotateCcw className="h-6 w-6" aria-hidden="true" />
          Yeniden Oyna
        </button>

        <button
          type="button"
          onClick={() => {
            speechService.cancel();
            onOpenSettings();
          }}
          className="glossy-btn min-h-[60px] min-w-[200px] flex items-center justify-center gap-2.5 rounded-full border-4 border-amber-700 bg-gradient-to-b from-amber-300 to-amber-500 px-7 py-3 text-xl font-extrabold text-amber-950 cursor-pointer"
        >
          <SlidersHorizontal className="h-6 w-6" aria-hidden="true" />
          Oyun Ayarları
        </button>

        <button
          type="button"
          onClick={() => {
            speechService.cancel();
            onGoHome();
          }}
          className="glossy-btn min-h-[60px] min-w-[200px] flex items-center justify-center gap-2.5 rounded-full border-4 border-pink-700 bg-gradient-to-b from-pink-400 to-rose-500 px-7 py-3 text-xl font-extrabold text-white cursor-pointer"
        >
          <Home className="h-6 w-6" aria-hidden="true" />
          Ana Sayfaya Dön
        </button>
      </div>
    </section>
  );
};
