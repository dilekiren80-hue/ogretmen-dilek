import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Star, Hand, Sparkles, Timer as TimerIcon } from 'lucide-react';
import type { GameConfig, GameResult, PlayerState } from '../../types/game';
import {
  applyTargetSelection,
  buildGameResult,
  createInitialPlayers,
  isRoundFinishedForAll,
  resetPlayersForNewRound,
} from '../../engine/gameEngine';
import {
  POSITIVE_FEEDBACK_PHRASES,
  TRY_AGAIN_PHRASES,
  pickRandomPhrase,
  speechService,
} from '../../services/speechService';
import { TeacherAvatarBubble } from '../../components/TeacherAvatarBubble';
import { ColorObjectSvg, ColorSplatIcon } from './colorAssets';
import { generateColorHunterRounds, type ColorHunterBoardItem } from './renkAvcilariLogic';

interface RenkAvcilariGameProps {
  config: GameConfig;
  gameSessionKey: number;
  onComplete: (result: GameResult) => void;
}

interface ActiveDrag {
  pointerId: number;
  playerId: 1 | 2;
  item: ColorHunterBoardItem;
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
  isDragging: boolean;
}

export const RenkAvcilariGame: React.FC<RenkAvcilariGameProps> = ({
  config,
  gameSessionKey,
  onComplete,
}) => {
  const rounds = useMemo(() => generateColorHunterRounds(config), [config, gameSessionKey]);
  const [roundIdx, setRoundIdx] = useState(0);
  const currentRound = rounds[roundIdx];

  const [players, setPlayers] = useState<PlayerState[]>(() =>
    createInitialPlayers(config.playerMode, rounds[0].data.targetsPerPlayer)
  );
  const [activeTurnPlayer, setActiveTurnPlayer] = useState<1 | 2>(1);
  const [wrongFlashIds, setWrongFlashIds] = useState<Record<string, boolean>>({});
  const [playerBanner, setPlayerBanner] = useState<Record<1 | 2, string>>({ 1: '', 2: '' });
  const [roundTransitioning, setRoundTransitioning] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number>(config.timerSeconds);
  const [activeDrags, setActiveDrags] = useState<Record<number, ActiveDrag>>({});

  const dropzoneRefs = useRef<Record<1 | 2, HTMLDivElement | null>>({ 1: null, 2: null });
  const playersRef = useRef(players);
  playersRef.current = players;
  const transitioningRef = useRef(roundTransitioning);
  transitioningRef.current = roundTransitioning;
  const lastPointerHandledAtRef = useRef<number>(0);

  // Reset all state cleanly on restart or config change
  useEffect(() => {
    setRoundIdx(0);
    setPlayers(createInitialPlayers(config.playerMode, rounds[0].data.targetsPerPlayer));
    setActiveTurnPlayer(1);
    setWrongFlashIds({});
    setPlayerBanner({ 1: '', 2: '' });
    setRoundTransitioning(false);
    setTimeLeft(config.timerSeconds);
    setActiveDrags({});
  }, [config, rounds, gameSessionKey]);

  // Speak round prompt whenever round changes
  useEffect(() => {
    if (!currentRound) return;
    setTimeLeft(config.timerSeconds);
    if (config.soundEnabled) {
      const t = window.setTimeout(() => {
        speechService.speak(currentRound.spokenText, { interrupt: true });
      }, 220);
      return () => window.clearTimeout(t);
    }
  }, [currentRound, config.soundEnabled, config.timerSeconds]);

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      speechService.cancel();
    };
  }, []);

  const advanceRoundOrFinish = useCallback(
    (latestPlayers: PlayerState[]) => {
      if (transitioningRef.current) return;
      setRoundTransitioning(true);
      transitioningRef.current = true;
      speechService.playEffect('roundComplete');

      const isLastRound = roundIdx + 1 >= rounds.length;
      window.setTimeout(() => {
        if (isLastRound) {
          onComplete(
            buildGameResult('renk-avcilari', 'Renk Avcıları', config, latestPlayers, rounds.length)
          );
        } else {
          const nextRound = rounds[roundIdx + 1];
          setRoundIdx((prev) => prev + 1);
          setPlayers(resetPlayersForNewRound(latestPlayers, nextRound.data.targetsPerPlayer));
          setActiveTurnPlayer(1);
          setWrongFlashIds({});
          setPlayerBanner({ 1: '', 2: '' });
          setRoundTransitioning(false);
          transitioningRef.current = false;
        }
      }, 950);
    },
    [config, onComplete, roundIdx, rounds]
  );

  // Optional timer (default OFF: timerSeconds === 0)
  useEffect(() => {
    if (config.timerSeconds <= 0 || roundTransitioning) return;
    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          advanceRoundOrFinish(playersRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [config.timerSeconds, roundIdx, roundTransitioning, advanceRoundOrFinish]);

  const handleSelectItem = useCallback(
    (playerId: 1 | 2, item: ColorHunterBoardItem) => {
      speechService.unlockByUserInteraction();
      if (transitioningRef.current) return;

      // In turn-based 2-player mode, ignore taps on the inactive player's board
      if (config.playerMode === 'two-turn' && playerId !== activeTurnPlayer) {
        return;
      }

      const targetPlayer = playersRef.current.find((p) => p.id === playerId);
      if (!targetPlayer) return;

      const result = applyTargetSelection(targetPlayer, item.instanceId, item.isTarget);

      if (result.outcome === 'already-found' || result.outcome === 'round-already-complete') {
        return;
      }

      const nextPlayers = playersRef.current.map((p) => (p.id === playerId ? result.player : p));
      setPlayers(nextPlayers);
      playersRef.current = nextPlayers;

      if (result.outcome === 'correct') {
        speechService.playEffect('correct');
        const praise = pickRandomPhrase(POSITIVE_FEEDBACK_PHRASES);
        setPlayerBanner((prev) => ({
          ...prev,
          [playerId]: result.justCompletedRound ? 'Süper! Hepsini buldun! 🌟' : `${praise} ⭐`,
        }));

        if (config.soundEnabled && !isRoundFinishedForAll(nextPlayers)) {
          if (config.playerMode === 'two-turn' && result.justCompletedRound && playerId === 1) {
            setActiveTurnPlayer(2);
            speechService.speak('Harikasın 1. Oyuncu! Şimdi 2. Oyuncunun sırası!', { interrupt: true });
          } else if (result.justCompletedRound && config.playerMode === 'two-simultaneous') {
            speechService.speak(`${playerId}. Oyuncu tamamladı! Harikasın!`, { interrupt: true });
          } else {
            speechService.speak(praise, { interrupt: true });
          }
        } else if (config.playerMode === 'two-turn' && result.justCompletedRound && playerId === 1) {
          setActiveTurnPlayer(2);
        }

        if (isRoundFinishedForAll(nextPlayers)) {
          advanceRoundOrFinish(nextPlayers);
        }
      } else if (result.outcome === 'wrong') {
        speechService.playEffect('tryAgain');
        const retryMsg = pickRandomPhrase(TRY_AGAIN_PHRASES);
        setWrongFlashIds((prev) => ({ ...prev, [item.instanceId]: true }));
        setPlayerBanner((prev) => ({ ...prev, [playerId]: retryMsg }));
        if (config.soundEnabled) {
          speechService.speak(retryMsg, { interrupt: true });
        }
        window.setTimeout(() => {
          setWrongFlashIds((prev) => {
            const copy = { ...prev };
            delete copy[item.instanceId];
            return copy;
          });
        }, 550);
      }
    },
    [activeTurnPlayer, advanceRoundOrFinish, config.playerMode, config.soundEnabled]
  );

  // Multi-touch Pointer Events: supports simultaneous tap AND drag-and-drop into the color basket
  const handleItemPointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    playerId: 1 | 2,
    item: ColorHunterBoardItem
  ) => {
    speechService.unlockByUserInteraction();
    if (transitioningRef.current) return;
    if (config.playerMode === 'two-turn' && playerId !== activeTurnPlayer) return;
    const player = playersRef.current.find((p) => p.id === playerId);
    if (!player || player.roundCompleted || player.foundIds.includes(item.instanceId)) return;

    e.currentTarget.setPointerCapture?.(e.pointerId);
    setActiveDrags((prev) => ({
      ...prev,
      [e.pointerId]: {
        pointerId: e.pointerId,
        playerId,
        item,
        startX: e.clientX,
        startY: e.clientY,
        currentX: e.clientX,
        currentY: e.clientY,
        isDragging: false,
      },
    }));
  };

  const handleItemPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    setActiveDrags((prev) => {
      const existing = prev[e.pointerId];
      if (!existing) return prev;
      const dx = e.clientX - existing.startX;
      const dy = e.clientY - existing.startY;
      const isDragging = existing.isDragging || Math.hypot(dx, dy) > 14;
      return {
        ...prev,
        [e.pointerId]: {
          ...existing,
          currentX: e.clientX,
          currentY: e.clientY,
          isDragging,
        },
      };
    });
  };

  const handleItemPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = activeDrags[e.pointerId];
    if (!drag) return;

    setActiveDrags((prev) => {
      const copy = { ...prev };
      delete copy[e.pointerId];
      return copy;
    });

    if (!drag.isDragging) {
      // Treated as a clean tap/click!
      lastPointerHandledAtRef.current = Date.now();
      handleSelectItem(drag.playerId, drag.item);
      return;
    }

    // Drag-and-drop check against the player's target color basket
    const dropEl = dropzoneRefs.current[drag.playerId];
    if (dropEl) {
      const rect = dropEl.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left - 18 &&
        e.clientX <= rect.right + 18 &&
        e.clientY >= rect.top - 18 &&
        e.clientY <= rect.bottom + 18;
      if (inside) {
        lastPointerHandledAtRef.current = Date.now();
        handleSelectItem(drag.playerId, drag.item);
      }
    }
  };

  const handleItemPointerCancel = (e: React.PointerEvent<HTMLButtonElement>) => {
    setActiveDrags((prev) => {
      if (!prev[e.pointerId]) return prev;
      const copy = { ...prev };
      delete copy[e.pointerId];
      return copy;
    });
  };

  const targetColor = currentRound.data.targetColor;
  const isTwoPlayer = players.length === 2;

  return (
    <div className="flex flex-1 flex-col gap-3">
      {/* Round Info + Target Color Sign + Teacher Bubble */}
      <div className="grid grid-cols-1 items-center gap-3 lg:grid-cols-[1fr_auto_auto]">
        <TeacherAvatarBubble
          size="sm"
          spokenText={currentRound.spokenText}
          message={
            <span>
              Haydi,{' '}
              <strong style={{ color: targetColor.textColor }}>{targetColor.spokenLower}</strong>{' '}
              renkteki nesneleri bulup dokun veya sepete sürükle!
            </span>
          }
        />

        {/* Target Color Swatch + Turkish Word Plaque (inspired by RENK AVCILARI.png) */}
        <div
          data-testid="target-color-plaque"
          className="wood-plaque flex items-center justify-center gap-3 rounded-3xl px-6 py-2.5"
        >
          <ColorSplatIcon color={targetColor} className="h-12 w-12 md:h-14 md:w-14" />
          <span
            className="font-display text-3xl font-bold tracking-tight md:text-4xl"
            style={{ color: targetColor.textColor }}
          >
            {targetColor.name}
          </span>
        </div>

        {/* Round & Optional Timer Badge */}
        <div className="flex items-center justify-center gap-2">
          <div className="wood-plaque rounded-2xl px-4 py-2 text-center">
            <div className="text-xs font-extrabold uppercase text-amber-950">Tur</div>
            <div data-testid="round-indicator" className="font-display text-2xl font-bold text-purple-950">
              {currentRound.roundNumber} / {rounds.length}
            </div>
          </div>

          {config.timerSeconds > 0 && (
            <div className="hc-panel flex items-center gap-1.5 rounded-2xl border-4 border-teal-500 bg-white px-4 py-2 text-teal-900 shadow">
              <TimerIcon className="h-6 w-6 text-teal-600" aria-hidden="true" />
              <span className="font-display text-2xl font-bold">{timeLeft}s</span>
            </div>
          )}
        </div>
      </div>

      {/* Player Boards (1P centered or 2P equal side-by-side panels) */}
      <div
        className={`grid flex-1 gap-4 ${
          isTwoPlayer ? 'grid-cols-1 lg:grid-cols-2' : 'mx-auto w-full max-w-4xl grid-cols-1'
        }`}
      >
        {players.map((player) => {
          const isP1 = player.id === 1;
          const boardItems = currentRound.data.boards[player.id];
          const isLockedByTurn = config.playerMode === 'two-turn' && activeTurnPlayer !== player.id;
          const remaining = Math.max(0, player.totalTargetsInRound - player.foundIds.length);
          const hasActiveDragForPlayer = Object.values(activeDrags).some(
            (d) => d.playerId === player.id && d.isDragging
          );

          return (
            <section
              key={player.id}
              data-testid={`player-panel-${player.id}`}
              aria-label={`${player.label} oyun alanı`}
              className={`hc-panel relative flex flex-col justify-between rounded-[2rem] border-4 p-3 shadow-xl transition-opacity md:p-4 ${
                isP1
                  ? 'border-sky-400 bg-white/94'
                  : 'border-pink-400 bg-white/94'
              } ${isLockedByTurn ? 'opacity-65' : 'opacity-100'}`}
            >
              {/* Player Header Bar */}
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-4 py-1 text-base font-extrabold text-white shadow-sm md:text-lg ${
                      isP1 ? 'bg-sky-500' : 'bg-pink-500'
                    }`}
                  >
                    {player.label}
                  </span>
                  {config.playerMode === 'two-turn' && !player.roundCompleted && (
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                        isLockedByTurn
                          ? 'bg-slate-200 text-slate-700'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {isLockedByTurn ? 'Sırasını Bekliyor' : 'Sıra Sende!'}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-purple-100 px-3 py-1 text-sm font-extrabold text-purple-900">
                    Kalan: {remaining}
                  </span>
                  <div
                    data-testid={`player-stars-${player.id}`}
                    className="flex items-center gap-1 rounded-full border-2 border-amber-400 bg-amber-100 px-3 py-1 text-base font-extrabold text-amber-950"
                  >
                    <Star className="h-5 w-5 fill-amber-400 text-amber-600" aria-hidden="true" />
                    <span>{player.stars}</span>
                  </div>
                </div>
              </div>

              {/* Encouraging Feedback Banner */}
              <div className="mb-2 min-h-[28px] text-center text-sm font-extrabold text-purple-800 md:text-base">
                {playerBanner[player.id] ||
                  (player.roundCompleted
                    ? 'Harika! Tüm hedefleri buldun! 🌟'
                    : `${targetColor.name} nesnelere dokun veya aşağıdaki sepete sürükle`)}
              </div>

              {/* Objects Grid — Correct items are NOT pre-highlighted at start! */}
              <div
                className={`grid flex-1 place-items-center gap-3 ${
                  boardItems.length <= 4
                    ? 'grid-cols-2'
                    : boardItems.length <= 6
                    ? 'grid-cols-3'
                    : 'grid-cols-4'
                }`}
              >
                {boardItems.map((item) => {
                  const isFound = player.foundIds.includes(item.instanceId);
                  const isWrongFlash = Boolean(wrongFlashIds[item.instanceId]);

                  return (
                    <button
                      key={item.instanceId}
                      type="button"
                      data-testid={`item-${player.id}-${item.objectDef.id}`}
                      data-is-target={String(item.isTarget)}
                      aria-label={item.objectDef.label}
                      aria-pressed={isFound}
                      disabled={isFound || player.roundCompleted || isLockedByTurn}
                      onPointerDown={(e) => handleItemPointerDown(e, player.id, item)}
                      onPointerMove={handleItemPointerMove}
                      onPointerUp={handleItemPointerUp}
                      onPointerCancel={handleItemPointerCancel}
                      onClick={() => {
                        if (Date.now() - lastPointerHandledAtRef.current > 350) {
                          handleSelectItem(player.id, item);
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          lastPointerHandledAtRef.current = Date.now();
                          handleSelectItem(player.id, item);
                        }
                      }}
                      style={{ touchAction: 'none' }}
                      className={`relative flex min-h-[96px] min-w-[84px] w-full flex-col items-center justify-center rounded-3xl border-4 p-2 transition-transform select-none md:min-h-[116px] ${
                        isFound
                          ? 'animate-pop border-emerald-500 bg-emerald-50 cursor-default'
                          : isWrongFlash
                          ? 'animate-wiggle border-amber-400 bg-amber-50'
                          : 'border-slate-200 bg-white shadow-md hover:scale-105 hover:border-purple-300 active:scale-95 cursor-pointer'
                      }`}
                    >
                      <ColorObjectSvg
                        objectId={item.objectDef.id}
                        className="h-16 w-16 md:h-20 md:w-20"
                      />
                      {isFound && (
                        <span
                          aria-label="Bulundu"
                          className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full border-3 border-white bg-emerald-500 text-white shadow-md"
                        >
                          <Check className="h-5 w-5 stroke-[3.5]" aria-hidden="true" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Drag-and-Drop Alternative Target Basket */}
              <div
                ref={(el) => {
                  dropzoneRefs.current[player.id] = el;
                }}
                data-dropzone-player={player.id}
                className={`mt-3 flex min-h-[60px] items-center justify-center gap-2 rounded-2xl border-3 border-dashed px-4 py-2 text-center transition-all ${
                  hasActiveDragForPlayer
                    ? 'scale-[1.02] border-emerald-500 bg-emerald-50 ring-4 ring-emerald-200'
                    : 'border-slate-300 bg-slate-50/90'
                }`}
              >
                <Hand className="h-5 w-5 text-slate-600" aria-hidden="true" />
                <span className="text-sm font-extrabold text-slate-700">
                  <strong style={{ color: targetColor.textColor }}>{targetColor.name}</strong> Sepeti —
                  İstersen nesneyi buraya sürükleyip bırak!
                </span>
              </div>

              {/* Waiting Overlay when one player completes the round in 2-player mode */}
              {player.roundCompleted && isTwoPlayer && !roundTransitioning && (
                <div
                  data-testid={`player-waiting-${player.id}`}
                  className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 rounded-[1.8rem] bg-emerald-50/92 p-6 text-center backdrop-blur-[2px]"
                >
                  <Sparkles className="h-12 w-12 text-amber-500" aria-hidden="true" />
                  <p className="font-display text-3xl font-bold text-emerald-800">Harikasın! 🌟</p>
                  <p className="text-base font-extrabold text-purple-950">
                    Tüm {targetColor.spokenLower} nesneleri buldun. Arkadaşını bekliyoruz!
                  </p>
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Floating Multi-Touch Drag Ghosts */}
      {Object.values(activeDrags)
        .filter((d) => d.isDragging)
        .map((drag) => (
          <div
            key={drag.pointerId}
            className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-1/2 rounded-3xl border-4 border-purple-400 bg-white/95 p-3 shadow-2xl"
            style={{ left: drag.currentX, top: drag.currentY }}
          >
            <ColorObjectSvg objectId={drag.item.objectDef.id} className="h-20 w-20" />
          </div>
        ))}
    </div>
  );
};
