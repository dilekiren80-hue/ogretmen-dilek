import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Home, RotateCcw, SlidersHorizontal, Palette } from 'lucide-react';
import { getGameById } from '../data/catalog';
import type { GameResult } from '../types/game';
import { useApp } from '../context/AppContext';
import { speechService } from '../services/speechService';
import { NatureBackdrop } from '../components/NatureBackdrop';
import { TopActionBar } from '../components/TopActionBar';
import { GameResultScreen } from '../components/GameResultScreen';
import { RenkAvcilariGame } from '../games/renkAvcilari/RenkAvcilariGame';
import { SekilDedektifiGame } from '../games/sekilDedektifi/SekilDedektifiGame';
import { MeyveleriSayGame } from '../games/meyveleriSay/MeyveleriSayGame';
import { HafizaKartlariGame } from '../games/hafizaKartlari/HafizaKartlariGame';
import { RobotunYoluGame } from '../games/robotunYolu/RobotunYoluGame';

export const GamePlayPage: React.FC = () => {
  const { gameId } = useParams<{ gameId: string }>();
  const navigate = useNavigate();
  const { getGameConfig, unlockAudio } = useApp();

  const game = getGameById(gameId);
  const config = getGameConfig(gameId ?? 'renk-avcilari');
  const [sessionKey, setSessionKey] = useState(0);
  const [result, setResult] = useState<GameResult | null>(null);

  useEffect(() => {
    setResult(null);
    setSessionKey((k) => k + 1);
    return () => {
      speechService.cancel();
    };
  }, [gameId]);

  if (!game || game.status !== 'playable') {
    return (
      <NatureBackdrop variant="inner">
        <div className="mx-auto flex max-w-xl flex-1 flex-col items-center justify-center p-6 text-center">
          <div className="hc-panel rounded-3xl border-4 border-amber-400 bg-white p-8 shadow-xl">
            <h1 className="font-display text-3xl font-bold text-purple-950">Oyun Hazır Değil</h1>
            <p className="mt-2 font-bold text-slate-600">
              Bu etkinlik henüz geliştirme aşamasında. Hazır oyunlarımızı hemen oynayabilirsiniz.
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

  const handleRestart = () => {
    unlockAudio();
    speechService.cancel();
    speechService.playEffect('click');
    setResult(null);
    setSessionKey((k) => k + 1);
  };

  const handleGoHome = () => {
    speechService.cancel();
    navigate('/');
  };

  const handleOpenSettings = () => {
    speechService.cancel();
    navigate(`/oyun/${game.id}/ayarlar`);
  };

  const renderGameBody = () => {
    if (result) {
      return (
        <GameResultScreen
          result={result}
          onPlayAgain={handleRestart}
          onOpenSettings={handleOpenSettings}
          onGoHome={handleGoHome}
        />
      );
    }

    switch (game.id) {
      case 'renk-avcilari':
        return (
          <RenkAvcilariGame
            config={config}
            gameSessionKey={sessionKey}
            onComplete={setResult}
          />
        );
      case 'sekil-dedektifi':
        return (
          <SekilDedektifiGame
            config={config}
            gameSessionKey={sessionKey}
            onComplete={setResult}
          />
        );
      case 'meyveleri-say':
        return (
          <MeyveleriSayGame
            config={config}
            gameSessionKey={sessionKey}
            onComplete={setResult}
          />
        );
      case 'hafiza-kartlari':
        return (
          <HafizaKartlariGame
            config={config}
            gameSessionKey={sessionKey}
            onComplete={setResult}
          />
        );
      case 'robotun-yolu':
        return (
          <RobotunYoluGame
            config={config}
            gameSessionKey={sessionKey}
            onComplete={setResult}
          />
        );
      default:
        return null;
    }
  };

  return (
    <NatureBackdrop variant="game">
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-3 px-3 py-3 md:px-5 md:py-4">
        {/* Game Top Header (inspired by RENK AVCILARI.png) */}
        <header className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Mini Öğretmen Dilek Home Badge */}
          <button
            type="button"
            onClick={handleGoHome}
            aria-label="Öğretmen Dilek Ana Sayfa"
            className="wood-plaque min-h-[56px] flex items-center gap-2 rounded-full px-3 py-1.5 pr-4 transition-transform hover:scale-105 cursor-pointer"
          >
            <img
              src="/assets/avatar.png"
              alt="Öğretmen Dilek"
              className="h-11 w-11 rounded-full border-2 border-white bg-white object-cover object-top"
            />
            <span className="font-display text-lg font-bold text-purple-950">Öğretmen Dilek</span>
          </button>

          {/* Center Wooden Game Title Plaque */}
          <div className="wood-plaque flex items-center gap-2.5 rounded-full px-6 py-2">
            <Palette className="h-7 w-7 text-pink-600" aria-hidden="true" />
            <h1 className="font-display text-2xl font-bold text-purple-950 md:text-3xl">
              {game.title}
            </h1>
            <span className="hidden rounded-full bg-white/85 px-2.5 py-0.5 text-xs font-extrabold text-purple-900 sm:inline">
              {config.ageGroup} Yaş ·{' '}
              {config.playerMode === 'single'
                ? '1 Oyuncu'
                : config.playerMode === 'two-simultaneous'
                ? '2 Oyuncu'
                : '2 Oyuncu (Sırayla)'}
            </span>
          </div>

          <TopActionBar compact />
        </header>

        {/* Main Active Game or Result */}
        <main className="flex flex-1 flex-col">{renderGameBody()}</main>

        {/* Bottom Smartboard Control Bar (inspired by RENK AVCILARI.png) */}
        {!result && (
          <footer className="flex flex-wrap items-center justify-center gap-3 pb-1 pt-1">
            <button
              type="button"
              onClick={handleGoHome}
              className="wood-plaque min-h-[58px] min-w-[175px] flex items-center justify-center gap-2 rounded-full px-5 py-2 text-lg font-extrabold text-purple-950 hover:scale-105 transition-transform cursor-pointer"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-pink-500 text-white">
                <Home className="h-5 w-5" aria-hidden="true" />
              </span>
              Ana Sayfa
            </button>

            <button
              type="button"
              onClick={handleRestart}
              data-testid="restart-game-btn"
              className="wood-plaque min-h-[58px] min-w-[195px] flex items-center justify-center gap-2 rounded-full px-5 py-2 text-lg font-extrabold text-purple-950 hover:scale-105 transition-transform cursor-pointer"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-white">
                <RotateCcw className="h-5 w-5" aria-hidden="true" />
              </span>
              Yeniden Oyna
            </button>

            <button
              type="button"
              onClick={handleOpenSettings}
              className="wood-plaque min-h-[58px] min-w-[175px] flex items-center justify-center gap-2 rounded-full px-5 py-2 text-lg font-extrabold text-purple-950 hover:scale-105 transition-transform cursor-pointer"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-500 text-white">
                <SlidersHorizontal className="h-5 w-5" aria-hidden="true" />
              </span>
              Ayarlar
            </button>
          </footer>
        )}
      </div>
    </NatureBackdrop>
  );
};
