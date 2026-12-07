import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Star, Sparkles, HelpCircle } from 'lucide-react';
import type { GameConfig, GameResult, PlayerState } from '../../types/game';
import {
  applyTargetSelection,
  buildGameResult,
  createInitialPlayers,
  isRoundFinishedForAll,
  resetPlayersForNewRound,
  shuffleArray,
} from '../../engine/gameEngine';
import { POSITIVE_FEEDBACK_PHRASES, pickRandomPhrase, speechService } from '../../services/speechService';
import { TeacherAvatarBubble } from '../../components/TeacherAvatarBubble';
import { ColorObjectSvg } from '../renkAvcilari/colorAssets';

const CARD_POOL = [
  'red-ladybug',
  'yellow-duck',
  'blue-whale',
  'green-frog',
  'purple-butterfly',
  'yellow-sun',
  'red-apple',
  'green-turtle',
];

interface MemoryCard {
  uid: string;
  symbolId: string;
}

interface MemoryRound {
  roundNumber: number;
  pairsCount: number;
  boards: Record<1 | 2, MemoryCard[]>;
}

function generateMemoryRounds(config: GameConfig): MemoryRound[] {
  const pairsCount =
    config.ageGroup === '3-4' ? 2 : config.ageGroup === '4-5' ? 3 : config.difficulty === 'hard' ? 4 : 3;

  return Array.from({ length: config.totalRounds }, (_, idx) => {
    const selectedSymbols = shuffleArray(CARD_POOL).slice(0, pairsCount);
    const makeBoard = (pid: 1 | 2): MemoryCard[] => {
      const doubled = selectedSymbols.flatMap((sym, sIdx) => [
        { uid: `m${idx}-p${pid}-${sIdx}-a`, symbolId: sym },
        { uid: `m${idx}-p${pid}-${sIdx}-b`, symbolId: sym },
      ]);
      return config.shuffle ? shuffleArray(doubled) : doubled;
    };
    return {
      roundNumber: idx + 1,
      pairsCount,
      boards: { 1: makeBoard(1), 2: makeBoard(2) },
    };
  });
}

interface HafizaKartlariGameProps {
  config: GameConfig;
  gameSessionKey: number;
  onComplete: (result: GameResult) => void;
}

export const HafizaKartlariGame: React.FC<HafizaKartlariGameProps> = ({
  config,
  gameSessionKey,
  onComplete,
}) => {
  const rounds = useMemo(() => generateMemoryRounds(config), [config, gameSessionKey]);
  const [roundIdx, setRoundIdx] = useState(0);
  const currentRound = rounds[roundIdx];

  const [players, setPlayers] = useState<PlayerState[]>(() =>
    createInitialPlayers(config.playerMode, rounds[0].pairsCount)
  );
  const [flippedByPlayer, setFlippedByPlayer] = useState<Record<1 | 2, string[]>>({ 1: [], 2: [] });
  const [matchedSymbolsByPlayer, setMatchedSymbolsByPlayer] = useState<Record<1 | 2, string[]>>({
    1: [],
    2: [],
  });
  const [activeTurnPlayer, setActiveTurnPlayer] = useState<1 | 2>(1);
  const [transitioning, setTransitioning] = useState(false);

  const playersRef = useRef(players);
  playersRef.current = players;

  useEffect(() => {
    setRoundIdx(0);
    setPlayers(createInitialPlayers(config.playerMode, rounds[0].pairsCount));
    setFlippedByPlayer({ 1: [], 2: [] });
    setMatchedSymbolsByPlayer({ 1: [], 2: [] });
    setActiveTurnPlayer(1);
    setTransitioning(false);
  }, [config, rounds, gameSessionKey]);

  useEffect(() => {
    if (config.soundEnabled && currentRound) {
      const t = window.setTimeout(() => {
        speechService.speak(`Tur ${currentRound.roundNumber}. Kartları çevir ve aynı eşleri bul!`, {
          interrupt: true,
        });
      }, 200);
      return () => window.clearTimeout(t);
    }
  }, [currentRound, config.soundEnabled]);

  useEffect(() => () => speechService.cancel(), []);

  const handleCardFlip = useCallback(
    (playerId: 1 | 2, card: MemoryCard) => {
      speechService.unlockByUserInteraction();
      if (transitioning) return;
      if (config.playerMode === 'two-turn' && playerId !== activeTurnPlayer) return;

      const player = playersRef.current.find((p) => p.id === playerId);
      if (!player || player.roundCompleted) return;

      const currentFlipped = flippedByPlayer[playerId];
      if (currentFlipped.length >= 2) return;
      if (currentFlipped.includes(card.uid)) return;
      if (matchedSymbolsByPlayer[playerId].includes(card.symbolId)) return;

      speechService.playEffect('flip');
      const nextFlipped = [...currentFlipped, card.uid];
      setFlippedByPlayer((prev) => ({ ...prev, [playerId]: nextFlipped }));

      if (nextFlipped.length === 2) {
        const board = currentRound.boards[playerId];
        const firstCard = board.find((c) => c.uid === nextFlipped[0]);
        const secondCard = board.find((c) => c.uid === nextFlipped[1]);

        if (firstCard && secondCard && firstCard.symbolId === secondCard.symbolId) {
          // Match!
          window.setTimeout(() => {
            setMatchedSymbolsByPlayer((prev) => ({
              ...prev,
              [playerId]: [...prev[playerId], firstCard.symbolId],
            }));
            setFlippedByPlayer((prev) => ({ ...prev, [playerId]: [] }));

            const latestPlayer = playersRef.current.find((p) => p.id === playerId)!;
            const res = applyTargetSelection(latestPlayer, firstCard.symbolId, true);
            const nextPlayers = playersRef.current.map((p) => (p.id === playerId ? res.player : p));
            setPlayers(nextPlayers);
            playersRef.current = nextPlayers;
            speechService.playEffect('correct');

            if (config.playerMode === 'two-turn' && res.justCompletedRound && playerId === 1) {
              setActiveTurnPlayer(2);
              if (config.soundEnabled) speechService.speak('Harikasın! Şimdi 2. Oyuncunun sırası!', { interrupt: true });
            } else if (config.soundEnabled && !isRoundFinishedForAll(nextPlayers)) {
              speechService.speak(pickRandomPhrase(POSITIVE_FEEDBACK_PHRASES), { interrupt: true });
            }

            if (isRoundFinishedForAll(nextPlayers)) {
              setTransitioning(true);
              speechService.playEffect('roundComplete');
              window.setTimeout(() => {
                if (roundIdx + 1 >= rounds.length) {
                  onComplete(
                    buildGameResult('hafiza-kartlari', 'Hafıza Kartları', config, nextPlayers, rounds.length)
                  );
                } else {
                  const nextR = rounds[roundIdx + 1];
                  setRoundIdx((r) => r + 1);
                  setPlayers(resetPlayersForNewRound(nextPlayers, nextR.pairsCount));
                  setFlippedByPlayer({ 1: [], 2: [] });
                  setMatchedSymbolsByPlayer({ 1: [], 2: [] });
                  setActiveTurnPlayer(1);
                  setTransitioning(false);
                }
              }, 950);
            }
          }, 350);
        } else {
          // Not a match — gently flip back, zero penalty
          window.setTimeout(() => {
            speechService.playEffect('tryAgain');
            setFlippedByPlayer((prev) => ({ ...prev, [playerId]: [] }));
          }, 800);
        }
      }
    },
    [
      activeTurnPlayer,
      config,
      currentRound,
      flippedByPlayer,
      matchedSymbolsByPlayer,
      onComplete,
      roundIdx,
      rounds,
      transitioning,
    ]
  );

  const isTwoPlayer = players.length === 2;

  return (
    <div className="flex flex-1 flex-col gap-3">
      <div className="grid grid-cols-1 items-center gap-3 lg:grid-cols-[1fr_auto]">
        <TeacherAvatarBubble
          size="sm"
          spokenText="Kartları çevir ve aynı doğa eşlerini bul!"
          message="Kartlara dokunup çevir, aynı resimli eşleri bulalım!"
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
          const cards = currentRound.boards[player.id];
          const locked = config.playerMode === 'two-turn' && activeTurnPlayer !== player.id;

          return (
            <section
              key={player.id}
              className={`hc-panel relative flex flex-col gap-3 rounded-[2rem] border-4 bg-white/95 p-4 shadow-xl ${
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

              <div
                className={`grid flex-1 place-items-center gap-3 ${
                  cards.length <= 4 ? 'grid-cols-2' : cards.length <= 6 ? 'grid-cols-3' : 'grid-cols-4'
                }`}
              >
                {cards.map((card) => {
                  const isMatched = matchedSymbolsByPlayer[player.id].includes(card.symbolId);
                  const isOpen = isMatched || flippedByPlayer[player.id].includes(card.uid);

                  return (
                    <button
                      key={card.uid}
                      type="button"
                      disabled={isOpen || player.roundCompleted || locked}
                      onClick={() => handleCardFlip(player.id, card)}
                      aria-label={isOpen ? 'Açık kart' : 'Kapalı hafıza kartı'}
                      className={`flex min-h-[104px] w-full items-center justify-center rounded-3xl border-4 p-2 transition-all ${
                        isMatched
                          ? 'animate-pop border-emerald-500 bg-emerald-50'
                          : isOpen
                          ? 'border-purple-400 bg-white shadow-lg'
                          : 'border-indigo-400 bg-gradient-to-b from-indigo-400 to-purple-500 text-white shadow-md hover:scale-105 cursor-pointer'
                      }`}
                    >
                      {isOpen ? (
                        <ColorObjectSvg objectId={card.symbolId} className="h-16 w-16 md:h-20 md:w-20" />
                      ) : (
                        <HelpCircle className="h-12 w-12 text-white/90" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {player.roundCompleted && isTwoPlayer && !transitioning && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 rounded-[1.8rem] bg-emerald-50/92 p-6 text-center">
                  <Sparkles className="h-12 w-12 text-amber-500" aria-hidden="true" />
                  <p className="font-display text-3xl font-bold text-emerald-800">Tüm Eşleri Buldun! 🌟</p>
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
