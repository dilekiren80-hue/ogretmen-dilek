import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Star, Sparkles } from 'lucide-react';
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

type ShapeId = 'daire' | 'kare' | 'ucgen' | 'yildiz' | 'dikdortgen';

interface ShapeDef {
  id: ShapeId;
  name: string;
  spokenLower: string;
  color: string;
}

const SHAPES: ShapeDef[] = [
  { id: 'daire', name: 'Daire', spokenLower: 'daire', color: '#0284c7' },
  { id: 'kare', name: 'Kare', spokenLower: 'kare', color: '#e11d48' },
  { id: 'ucgen', name: 'Üçgen', spokenLower: 'üçgen', color: '#d97706' },
  { id: 'yildiz', name: 'Yıldız', spokenLower: 'yıldız', color: '#7c3aed' },
  { id: 'dikdortgen', name: 'Dikdörtgen', spokenLower: 'dikdörtgen', color: '#16a34a' },
];

const PALETTE = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899'];

const ShapeSvg: React.FC<{ shape: ShapeId; fill: string; className?: string }> = ({
  shape,
  fill,
  className = 'h-16 w-16',
}) => {
  switch (shape) {
    case 'daire':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="50" cy="50" r="38" fill={fill} stroke="#1e293b" strokeWidth="5" />
          <circle cx="38" cy="44" r="3.5" fill="#1e293b" />
          <circle cx="62" cy="44" r="3.5" fill="#1e293b" />
          <path d="M40 58 Q50 67 60 58" fill="none" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'kare':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="16" y="16" width="68" height="68" rx="6" fill={fill} stroke="#1e293b" strokeWidth="5" />
          <circle cx="38" cy="44" r="3.5" fill="#1e293b" />
          <circle cx="62" cy="44" r="3.5" fill="#1e293b" />
          <path d="M40 58 Q50 67 60 58" fill="none" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'ucgen':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <polygon points="50,12 88,84 12,84" fill={fill} stroke="#1e293b" strokeWidth="5" strokeLinejoin="round" />
          <circle cx="42" cy="54" r="3.5" fill="#1e293b" />
          <circle cx="58" cy="54" r="3.5" fill="#1e293b" />
          <path d="M43 66 Q50 73 57 66" fill="none" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'yildiz':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <polygon
            points="50,10 62,36 90,39 69,58 75,86 50,72 25,86 31,58 10,39 38,36"
            fill={fill}
            stroke="#1e293b"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <circle cx="42" cy="48" r="3.2" fill="#1e293b" />
          <circle cx="58" cy="48" r="3.2" fill="#1e293b" />
          <path d="M43 58 Q50 64 57 58" fill="none" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'dikdortgen':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="10" y="26" width="80" height="48" rx="6" fill={fill} stroke="#1e293b" strokeWidth="5" />
          <circle cx="38" cy="46" r="3.5" fill="#1e293b" />
          <circle cx="62" cy="46" r="3.5" fill="#1e293b" />
          <path d="M40 58 Q50 65 60 58" fill="none" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
  }
};

interface ShapeItem {
  instanceId: string;
  shape: ShapeId;
  fill: string;
  isTarget: boolean;
}

interface ShapeRound {
  roundNumber: number;
  target: ShapeDef;
  targetsPerPlayer: number;
  boards: Record<1 | 2, ShapeItem[]>;
}

function generateShapeRounds(config: GameConfig): ShapeRound[] {
  const targetsCount = config.ageGroup === '3-4' ? 2 : 3;
  const distractorsCount = config.difficulty === 'easy' ? 3 : config.difficulty === 'medium' ? 4 : 5;
  const shapePool = config.ageGroup === '3-4' ? SHAPES.slice(0, 3) : SHAPES;

  const seq: ShapeDef[] = [];
  while (seq.length < config.totalRounds) {
    seq.push(...(config.shuffle ? shuffleArray(shapePool) : shapePool));
  }

  return seq.slice(0, config.totalRounds).map((target, idx) => {
    const others = shapePool.filter((s) => s.id !== target.id);
    const makeBoard = (pid: 1 | 2): ShapeItem[] => {
      const items: ShapeItem[] = [];
      for (let i = 0; i < targetsCount; i++) {
        items.push({
          instanceId: `sr-${idx}-p${pid}-t${i}`,
          shape: target.id,
          fill: PALETTE[(i + pid) % PALETTE.length],
          isTarget: true,
        });
      }
      for (let i = 0; i < distractorsCount; i++) {
        const other = others[i % others.length];
        items.push({
          instanceId: `sr-${idx}-p${pid}-d${i}`,
          shape: other.id,
          fill: PALETTE[(i + 2 + pid) % PALETTE.length],
          isTarget: false,
        });
      }
      return config.shuffle ? shuffleArray(items) : items;
    };

    return {
      roundNumber: idx + 1,
      target,
      targetsPerPlayer: targetsCount,
      boards: { 1: makeBoard(1), 2: makeBoard(2) },
    };
  });
}

interface SekilDedektifiGameProps {
  config: GameConfig;
  gameSessionKey: number;
  onComplete: (result: GameResult) => void;
}

export const SekilDedektifiGame: React.FC<SekilDedektifiGameProps> = ({
  config,
  gameSessionKey,
  onComplete,
}) => {
  const rounds = useMemo(() => generateShapeRounds(config), [config, gameSessionKey]);
  const [roundIdx, setRoundIdx] = useState(0);
  const currentRound = rounds[roundIdx];

  const [players, setPlayers] = useState<PlayerState[]>(() =>
    createInitialPlayers(config.playerMode, rounds[0].targetsPerPlayer)
  );
  const [activeTurnPlayer, setActiveTurnPlayer] = useState<1 | 2>(1);
  const [wrongIds, setWrongIds] = useState<Record<string, boolean>>({});
  const [transitioning, setTransitioning] = useState(false);

  const playersRef = useRef(players);
  playersRef.current = players;

  useEffect(() => {
    setRoundIdx(0);
    setPlayers(createInitialPlayers(config.playerMode, rounds[0].targetsPerPlayer));
    setActiveTurnPlayer(1);
    setWrongIds({});
    setTransitioning(false);
  }, [config, rounds, gameSessionKey]);

  useEffect(() => {
    if (config.soundEnabled && currentRound) {
      const t = window.setTimeout(() => {
        speechService.speak(
          `Tur ${currentRound.roundNumber}. Haydi tüm ${currentRound.target.spokenLower} şekillerini bulalım!`,
          { interrupt: true }
        );
      }, 200);
      return () => window.clearTimeout(t);
    }
  }, [currentRound, config.soundEnabled]);

  useEffect(() => () => speechService.cancel(), []);

  const handleSelect = useCallback(
    (playerId: 1 | 2, item: ShapeItem) => {
      speechService.unlockByUserInteraction();
      if (transitioning) return;
      if (config.playerMode === 'two-turn' && playerId !== activeTurnPlayer) return;

      const player = playersRef.current.find((p) => p.id === playerId);
      if (!player) return;

      const res = applyTargetSelection(player, item.instanceId, item.isTarget);
      if (res.outcome === 'already-found' || res.outcome === 'round-already-complete') return;

      const nextPlayers = playersRef.current.map((p) => (p.id === playerId ? res.player : p));
      setPlayers(nextPlayers);
      playersRef.current = nextPlayers;

      if (res.outcome === 'correct') {
        speechService.playEffect('correct');
        if (config.playerMode === 'two-turn' && res.justCompletedRound && playerId === 1) {
          setActiveTurnPlayer(2);
          if (config.soundEnabled) speechService.speak('Şimdi 2. Oyuncunun sırası!', { interrupt: true });
        } else if (config.soundEnabled && !isRoundFinishedForAll(nextPlayers)) {
          speechService.speak(pickRandomPhrase(POSITIVE_FEEDBACK_PHRASES), { interrupt: true });
        }

        if (isRoundFinishedForAll(nextPlayers)) {
          setTransitioning(true);
          speechService.playEffect('roundComplete');
          window.setTimeout(() => {
            if (roundIdx + 1 >= rounds.length) {
              onComplete(
                buildGameResult('sekil-dedektifi', 'Şekil Dedektifi', config, nextPlayers, rounds.length)
              );
            } else {
              const nextR = rounds[roundIdx + 1];
              setRoundIdx((r) => r + 1);
              setPlayers(resetPlayersForNewRound(nextPlayers, nextR.targetsPerPlayer));
              setActiveTurnPlayer(1);
              setWrongIds({});
              setTransitioning(false);
            }
          }, 900);
        }
      } else {
        speechService.playEffect('tryAgain');
        setWrongIds((prev) => ({ ...prev, [item.instanceId]: true }));
        if (config.soundEnabled) {
          speechService.speak(pickRandomPhrase(TRY_AGAIN_PHRASES), { interrupt: true });
        }
        window.setTimeout(() => {
          setWrongIds((prev) => {
            const c = { ...prev };
            delete c[item.instanceId];
            return c;
          });
        }, 500);
      }
    },
    [activeTurnPlayer, config, onComplete, roundIdx, rounds, transitioning]
  );

  const isTwoPlayer = players.length === 2;

  return (
    <div className="flex flex-1 flex-col gap-3">
      <div className="grid grid-cols-1 items-center gap-3 lg:grid-cols-[1fr_auto_auto]">
        <TeacherAvatarBubble
          size="sm"
          spokenText={`Haydi tüm ${currentRound.target.spokenLower} şekillerini bulalım!`}
          message={
            <span>
              Dedektif zamanı! Tüm <strong>{currentRound.target.name}</strong> şekillerini bulup dokun!
            </span>
          }
        />

        <div className="wood-plaque flex items-center justify-center gap-3 rounded-3xl px-6 py-2">
          <ShapeSvg shape={currentRound.target.id} fill={currentRound.target.color} className="h-12 w-12" />
          <span className="font-display text-3xl font-bold text-purple-950">{currentRound.target.name}</span>
        </div>

        <div className="wood-plaque rounded-2xl px-4 py-2 text-center">
          <div className="text-xs font-extrabold uppercase text-amber-950">Tur</div>
          <div className="font-display text-2xl font-bold text-purple-950">
            {currentRound.roundNumber} / {rounds.length}
          </div>
        </div>
      </div>

      <div className={`grid flex-1 gap-4 ${isTwoPlayer ? 'grid-cols-1 lg:grid-cols-2' : 'mx-auto w-full max-w-4xl'}`}>
        {players.map((player) => {
          const isP1 = player.id === 1;
          const items = currentRound.boards[player.id];
          const locked = config.playerMode === 'two-turn' && activeTurnPlayer !== player.id;
          return (
            <section
              key={player.id}
              className={`hc-panel relative flex flex-col rounded-[2rem] border-4 bg-white/95 p-4 shadow-xl ${
                isP1 ? 'border-sky-400' : 'border-pink-400'
              } ${locked ? 'opacity-65' : ''}`}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className={`rounded-full px-4 py-1 text-lg font-extrabold text-white ${isP1 ? 'bg-sky-500' : 'bg-pink-500'}`}>
                  {player.label}
                </span>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-purple-100 px-3 py-1 text-sm font-extrabold text-purple-900">
                    Kalan: {Math.max(0, player.totalTargetsInRound - player.foundIds.length)}
                  </span>
                  <span className="flex items-center gap-1 rounded-full border-2 border-amber-400 bg-amber-100 px-3 py-1 font-extrabold text-amber-950">
                    <Star className="h-5 w-5 fill-amber-400 text-amber-600" aria-hidden="true" />
                    {player.stars}
                  </span>
                </div>
              </div>

              <div className="grid flex-1 grid-cols-3 place-items-center gap-3 md:grid-cols-4">
                {items.map((item) => {
                  const found = player.foundIds.includes(item.instanceId);
                  return (
                    <button
                      key={item.instanceId}
                      type="button"
                      disabled={found || player.roundCompleted || locked}
                      onClick={() => handleSelect(player.id, item)}
                      aria-label={SHAPES.find((s) => s.id === item.shape)?.name}
                      className={`relative flex min-h-[96px] w-full items-center justify-center rounded-3xl border-4 p-2 transition-transform ${
                        found
                          ? 'animate-pop border-emerald-500 bg-emerald-50'
                          : wrongIds[item.instanceId]
                          ? 'animate-wiggle border-amber-400 bg-amber-50'
                          : 'border-slate-200 bg-white shadow-md hover:scale-105 cursor-pointer'
                      }`}
                    >
                      <ShapeSvg shape={item.shape} fill={item.fill} className="h-16 w-16 md:h-20 md:w-20" />
                      {found && (
                        <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white shadow">
                          <Check className="h-5 w-5" aria-hidden="true" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {player.roundCompleted && isTwoPlayer && !transitioning && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 rounded-[1.8rem] bg-emerald-50/92 p-6 text-center">
                  <Sparkles className="h-12 w-12 text-amber-500" aria-hidden="true" />
                  <p className="font-display text-3xl font-bold text-emerald-800">Harikasın! 🌟</p>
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
