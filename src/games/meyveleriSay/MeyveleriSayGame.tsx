import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Star, Sparkles } from 'lucide-react';
import type { GameConfig, GameResult, PlayerState } from '../../types/game';
import {
  applyTargetSelection,
  buildGameResult,
  createInitialPlayers,
  isRoundFinishedForAll,
  resetPlayersForNewRound,
  shuffleArray,
} from '../../engine/gameEngine';
import {
  POSITIVE_FEEDBACK_PHRASES,
  TRY_AGAIN_PHRASES,
  pickRandomPhrase,
  speechService,
} from '../../services/speechService';
import { TeacherAvatarBubble } from '../../components/TeacherAvatarBubble';
import { ColorObjectSvg } from '../renkAvcilari/colorAssets';

const FRUIT_IDS = ['red-apple', 'yellow-banana', 'red-strawberry', 'green-pear', 'purple-grapes'] as const;
const FRUIT_NAMES: Record<string, string> = {
  'red-apple': 'elma',
  'yellow-banana': 'muz',
  'red-strawberry': 'çilek',
  'green-pear': 'armut',
  'purple-grapes': 'üzüm',
};

interface CountRound {
  roundNumber: number;
  fruitId: string;
  fruitName: string;
  count: number;
  options: number[];
}

function generateCountRounds(config: GameConfig): CountRound[] {
  const maxNum = config.ageGroup === '3-4' ? 5 : config.ageGroup === '4-5' ? 8 : 10;
  const optionCount = config.difficulty === 'easy' ? 3 : 4;

  const numbers = Array.from({ length: maxNum }, (_, i) => i + 1);
  const seq: number[] = [];
  while (seq.length < config.totalRounds) {
    seq.push(...(config.shuffle ? shuffleArray(numbers) : numbers));
  }

  return seq.slice(0, config.totalRounds).map((count, idx) => {
    const fruitId = FRUIT_IDS[idx % FRUIT_IDS.length];
    const distractors = shuffleArray(numbers.filter((n) => n !== count)).slice(0, optionCount - 1);
    const options = shuffleArray([count, ...distractors]);
    return {
      roundNumber: idx + 1,
      fruitId,
      fruitName: FRUIT_NAMES[fruitId],
      count,
      options,
    };
  });
}

interface MeyveleriSayGameProps {
  config: GameConfig;
  gameSessionKey: number;
  onComplete: (result: GameResult) => void;
}

export const MeyveleriSayGame: React.FC<MeyveleriSayGameProps> = ({
  config,
  gameSessionKey,
  onComplete,
}) => {
  const rounds = useMemo(() => generateCountRounds(config), [config, gameSessionKey]);
  const [roundIdx, setRoundIdx] = useState(0);
  const currentRound = rounds[roundIdx];

  const [players, setPlayers] = useState<PlayerState[]>(() =>
    createInitialPlayers(config.playerMode, 1)
  );
  const [activeTurnPlayer, setActiveTurnPlayer] = useState<1 | 2>(1);
  const [wrongOptionKey, setWrongOptionKey] = useState<string | null>(null);
  const [transitioning, setTransitioning] = useState(false);

  const playersRef = useRef(players);
  playersRef.current = players;

  useEffect(() => {
    setRoundIdx(0);
    setPlayers(createInitialPlayers(config.playerMode, 1));
    setActiveTurnPlayer(1);
    setWrongOptionKey(null);
    setTransitioning(false);
  }, [config, rounds, gameSessionKey]);

  useEffect(() => {
    if (config.soundEnabled && currentRound) {
      const t = window.setTimeout(() => {
        speechService.speak(
          `Tur ${currentRound.roundNumber}. Sepette kaç tane ${currentRound.fruitName} var? Say ve doğru sayıya dokun!`,
          { interrupt: true }
        );
      }, 200);
      return () => window.clearTimeout(t);
    }
  }, [currentRound, config.soundEnabled]);

  useEffect(() => () => speechService.cancel(), []);

  const handleChooseNumber = useCallback(
    (playerId: 1 | 2, chosen: number) => {
      speechService.unlockByUserInteraction();
      if (transitioning) return;
      if (config.playerMode === 'two-turn' && playerId !== activeTurnPlayer) return;

      const player = playersRef.current.find((p) => p.id === playerId);
      if (!player) return;

      const isCorrect = chosen === currentRound.count;
      const res = applyTargetSelection(player, `round-${roundIdx}-ans-${chosen}`, isCorrect);
      if (res.outcome === 'already-found' || res.outcome === 'round-already-complete') return;

      const nextPlayers = playersRef.current.map((p) => (p.id === playerId ? res.player : p));
      setPlayers(nextPlayers);
      playersRef.current = nextPlayers;

      if (res.outcome === 'correct') {
        speechService.playEffect('correct');
        if (config.playerMode === 'two-turn' && playerId === 1) {
          setActiveTurnPlayer(2);
          if (config.soundEnabled) speechService.speak('Aferin! Şimdi 2. Oyuncu saysın!', { interrupt: true });
        } else if (config.soundEnabled && !isRoundFinishedForAll(nextPlayers)) {
          speechService.speak(`${pickRandomPhrase(POSITIVE_FEEDBACK_PHRASES)} ${currentRound.count} tane!`, {
            interrupt: true,
          });
        }

        if (isRoundFinishedForAll(nextPlayers)) {
          setTransitioning(true);
          speechService.playEffect('roundComplete');
          window.setTimeout(() => {
            if (roundIdx + 1 >= rounds.length) {
              onComplete(buildGameResult('meyveleri-say', 'Meyveleri Say', config, nextPlayers, rounds.length));
            } else {
              setRoundIdx((r) => r + 1);
              setPlayers(resetPlayersForNewRound(nextPlayers, 1));
              setActiveTurnPlayer(1);
              setWrongOptionKey(null);
              setTransitioning(false);
            }
          }, 950);
        }
      } else {
        speechService.playEffect('tryAgain');
        const key = `${playerId}-${chosen}`;
        setWrongOptionKey(key);
        if (config.soundEnabled) speechService.speak(pickRandomPhrase(TRY_AGAIN_PHRASES), { interrupt: true });
        window.setTimeout(() => setWrongOptionKey(null), 500);
      }
    },
    [activeTurnPlayer, config, currentRound, onComplete, roundIdx, rounds.length, transitioning]
  );

  const isTwoPlayer = players.length === 2;

  return (
    <div className="flex flex-1 flex-col gap-3">
      <div className="grid grid-cols-1 items-center gap-3 lg:grid-cols-[1fr_auto]">
        <TeacherAvatarBubble
          size="sm"
          spokenText={`Sepette kaç tane ${currentRound.fruitName} var? Say ve doğru sayıya dokun!`}
          message={
            <span>
              Sepette kaç tane <strong>{currentRound.fruitName}</strong> var? Birlikte sayalım ve doğru sayıya dokunalım!
            </span>
          }
        />
        <div className="wood-plaque rounded-2xl px-5 py-2 text-center">
          <div className="text-xs font-extrabold uppercase text-amber-950">Tur</div>
          <div className="font-display text-2xl font-bold text-purple-950">
            {currentRound.roundNumber} / {rounds.length}
          </div>
        </div>
      </div>

      <div className={`grid flex-1 gap-4 ${isTwoPlayer ? 'grid-cols-1 lg:grid-cols-2' : 'mx-auto w-full max-w-4xl'}`}>
        {players.map((player) => {
          const isP1 = player.id === 1;
          const locked = config.playerMode === 'two-turn' && activeTurnPlayer !== player.id;
          return (
            <section
              key={player.id}
              className={`hc-panel relative flex flex-col justify-between gap-4 rounded-[2rem] border-4 bg-white/95 p-4 shadow-xl ${
                isP1 ? 'border-sky-400' : 'border-pink-400'
              } ${locked ? 'opacity-65' : ''}`}
            >
              <div className="flex items-center justify-between">
                <span className={`rounded-full px-4 py-1 text-lg font-extrabold text-white ${isP1 ? 'bg-sky-500' : 'bg-pink-500'}`}>
                  {player.label}
                </span>
                <span className="flex items-center gap-1 rounded-full border-2 border-amber-400 bg-amber-100 px-3 py-1 font-extrabold text-amber-950">
                  <Star className="h-5 w-5 fill-amber-400 text-amber-600" aria-hidden="true" />
                  {player.stars}
                </span>
              </div>

              {/* Fruits Display Box */}
              <div className="flex flex-1 flex-wrap items-center justify-center gap-3 rounded-3xl border-3 border-emerald-200 bg-emerald-50/70 p-4">
                {Array.from({ length: currentRound.count }).map((_, i) => (
                  <div key={i} className="animate-pop">
                    <ColorObjectSvg objectId={currentRound.fruitId} className="h-14 w-14 md:h-18 md:w-18" />
                  </div>
                ))}
              </div>

              {/* Number Choices */}
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                {currentRound.options.map((num) => {
                  const wrong = wrongOptionKey === `${player.id}-${num}`;
                  const chosenRight = player.roundCompleted && num === currentRound.count;
                  return (
                    <button
                      key={num}
                      type="button"
                      disabled={player.roundCompleted || locked}
                      onClick={() => handleChooseNumber(player.id, num)}
                      className={`glossy-btn font-display min-h-[68px] rounded-2xl border-4 text-3xl font-bold cursor-pointer ${
                        chosenRight
                          ? 'border-emerald-700 bg-emerald-500 text-white'
                          : wrong
                          ? 'animate-wiggle border-amber-500 bg-amber-100 text-amber-950'
                          : 'border-purple-400 bg-gradient-to-b from-purple-100 to-purple-200 text-purple-950 hover:from-purple-200 hover:to-purple-300'
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>

              {player.roundCompleted && isTwoPlayer && !transitioning && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 rounded-[1.8rem] bg-emerald-50/92 p-6 text-center">
                  <Sparkles className="h-12 w-12 text-amber-500" aria-hidden="true" />
                  <p className="font-display text-3xl font-bold text-emerald-800">Doğru Saydın! 🌟</p>
                  <p className="font-extrabold text-purple-950">Arkadaşını bekliyoruz!</p>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};
