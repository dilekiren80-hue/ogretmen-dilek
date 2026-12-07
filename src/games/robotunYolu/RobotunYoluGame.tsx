import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Play, Trash2, Star, Sparkles } from 'lucide-react';
import type { GameConfig, GameResult, PlayerState } from '../../types/game';
import {
  applyTargetSelection,
  buildGameResult,
  createInitialPlayers,
  isRoundFinishedForAll,
  resetPlayersForNewRound,
} from '../../engine/gameEngine';
import { speechService } from '../../services/speechService';
import { TeacherAvatarBubble } from '../../components/TeacherAvatarBubble';

type Direction = 'up' | 'down' | 'left' | 'right';

interface GridPos {
  row: number;
  col: number;
}

interface RobotRound {
  roundNumber: number;
  gridSize: number;
  start: GridPos;
  goal: GridPos;
  obstacles: GridPos[];
}

const PRESET_PUZZLES_3X3: Omit<RobotRound, 'roundNumber'>[] = [
  { gridSize: 3, start: { row: 2, col: 0 }, goal: { row: 2, col: 2 }, obstacles: [{ row: 1, col: 1 }] },
  { gridSize: 3, start: { row: 2, col: 0 }, goal: { row: 0, col: 0 }, obstacles: [{ row: 1, col: 1 }] },
  { gridSize: 3, start: { row: 2, col: 0 }, goal: { row: 0, col: 2 }, obstacles: [{ row: 1, col: 0 }] },
  { gridSize: 3, start: { row: 0, col: 0 }, goal: { row: 2, col: 2 }, obstacles: [{ row: 1, col: 1 }] },
  { gridSize: 3, start: { row: 2, col: 2 }, goal: { row: 0, col: 0 }, obstacles: [{ row: 0, col: 2 }] },
];

const PRESET_PUZZLES_4X4: Omit<RobotRound, 'roundNumber'>[] = [
  { gridSize: 4, start: { row: 3, col: 0 }, goal: { row: 1, col: 2 }, obstacles: [{ row: 2, col: 1 }] },
  { gridSize: 4, start: { row: 3, col: 0 }, goal: { row: 0, col: 3 }, obstacles: [{ row: 2, col: 0 }, { row: 1, col: 2 }] },
  { gridSize: 4, start: { row: 0, col: 0 }, goal: { row: 3, col: 2 }, obstacles: [{ row: 1, col: 1 }, { row: 2, col: 2 }] },
  { gridSize: 4, start: { row: 3, col: 3 }, goal: { row: 0, col: 1 }, obstacles: [{ row: 2, col: 2 }, { row: 1, col: 3 }] },
  { gridSize: 4, start: { row: 2, col: 0 }, goal: { row: 0, col: 3 }, obstacles: [{ row: 1, col: 1 }, { row: 2, col: 2 }] },
];

function generateRobotRounds(config: GameConfig): RobotRound[] {
  const pool = config.ageGroup === '5-6' && config.difficulty !== 'easy' ? PRESET_PUZZLES_4X4 : PRESET_PUZZLES_3X3;
  return Array.from({ length: config.totalRounds }, (_, idx) => ({
    roundNumber: idx + 1,
    ...pool[idx % pool.length],
  }));
}

const DIR_LABELS: Record<Direction, string> = {
  up: 'Yukarı',
  down: 'Aşağı',
  left: 'Sol',
  right: 'Sağ',
};

interface RobotunYoluGameProps {
  config: GameConfig;
  gameSessionKey: number;
  onComplete: (result: GameResult) => void;
}

export const RobotunYoluGame: React.FC<RobotunYoluGameProps> = ({
  config,
  gameSessionKey,
  onComplete,
}) => {
  const rounds = useMemo(() => generateRobotRounds(config), [config, gameSessionKey]);
  const [roundIdx, setRoundIdx] = useState(0);
  const currentRound = rounds[roundIdx];

  const [players, setPlayers] = useState<PlayerState[]>(() =>
    createInitialPlayers(config.playerMode, 1)
  );
  const [commandsByPlayer, setCommandsByPlayer] = useState<Record<1 | 2, Direction[]>>({ 1: [], 2: [] });
  const [robotPosByPlayer, setRobotPosByPlayer] = useState<Record<1 | 2, GridPos>>({
    1: rounds[0].start,
    2: rounds[0].start,
  });
  const [runningByPlayer, setRunningByPlayer] = useState<Record<1 | 2, boolean>>({ 1: false, 2: false });
  const [statusMsg, setStatusMsg] = useState<Record<1 | 2, string>>({ 1: '', 2: '' });
  const [activeTurnPlayer, setActiveTurnPlayer] = useState<1 | 2>(1);
  const [transitioning, setTransitioning] = useState(false);

  const playersRef = useRef(players);
  playersRef.current = players;

  useEffect(() => {
    setRoundIdx(0);
    setPlayers(createInitialPlayers(config.playerMode, 1));
    setCommandsByPlayer({ 1: [], 2: [] });
    setRobotPosByPlayer({ 1: rounds[0].start, 2: rounds[0].start });
    setRunningByPlayer({ 1: false, 2: false });
    setStatusMsg({ 1: '', 2: '' });
    setActiveTurnPlayer(1);
    setTransitioning(false);
  }, [config, rounds, gameSessionKey]);

  useEffect(() => {
    if (config.soundEnabled && currentRound) {
      const t = window.setTimeout(() => {
        speechService.speak(
          `Tur ${currentRound.roundNumber}. Yön oklarıyla robotu parlak yıldıza ulaştır!`,
          { interrupt: true }
        );
      }, 200);
      return () => window.clearTimeout(t);
    }
  }, [currentRound, config.soundEnabled]);

  useEffect(() => () => speechService.cancel(), []);

  const addCommand = (playerId: 1 | 2, dir: Direction) => {
    speechService.unlockByUserInteraction();
    if (runningByPlayer[playerId] || transitioning) return;
    if (config.playerMode === 'two-turn' && playerId !== activeTurnPlayer) return;
    speechService.playEffect('click');
    setCommandsByPlayer((prev) => ({
      ...prev,
      [playerId]: prev[playerId].length < 8 ? [...prev[playerId], dir] : prev[playerId],
    }));
  };

  const clearCommands = (playerId: 1 | 2) => {
    if (runningByPlayer[playerId]) return;
    setCommandsByPlayer((prev) => ({ ...prev, [playerId]: [] }));
    setRobotPosByPlayer((prev) => ({ ...prev, [playerId]: currentRound.start }));
    setStatusMsg((prev) => ({ ...prev, [playerId]: '' }));
  };

  const runProgram = useCallback(
    (playerId: 1 | 2) => {
      speechService.unlockByUserInteraction();
      const cmds = commandsByPlayer[playerId];
      if (cmds.length === 0 || runningByPlayer[playerId] || transitioning) return;

      setRunningByPlayer((prev) => ({ ...prev, [playerId]: true }));
      setStatusMsg((prev) => ({ ...prev, [playerId]: 'Robot yola çıktı!' }));

      let pos = { ...currentRound.start };
      setRobotPosByPlayer((prev) => ({ ...prev, [playerId]: pos }));

      let stepIdx = 0;
      const timer = window.setInterval(() => {
        if (stepIdx >= cmds.length) {
          window.clearInterval(timer);
          setRunningByPlayer((prev) => ({ ...prev, [playerId]: false }));

          const reachedGoal = pos.row === currentRound.goal.row && pos.col === currentRound.goal.col;
          if (reachedGoal) {
            speechService.playEffect('correct');
            const latestP = playersRef.current.find((p) => p.id === playerId)!;
            const res = applyTargetSelection(latestP, `robot-r${roundIdx}`, true);
            const nextPlayers = playersRef.current.map((p) => (p.id === playerId ? res.player : p));
            setPlayers(nextPlayers);
            playersRef.current = nextPlayers;
            setStatusMsg((prev) => ({ ...prev, [playerId]: 'Harika! Robot yıldıza ulaştı! 🌟' }));

            if (config.playerMode === 'two-turn' && playerId === 1) {
              setActiveTurnPlayer(2);
              if (config.soundEnabled) speechService.speak('Aferin! Şimdi 2. Oyuncu robotu yönlendirsin!', { interrupt: true });
            } else if (config.soundEnabled) {
              speechService.speak('Harikasın! Robot yıldıza ulaştı!', { interrupt: true });
            }

            if (isRoundFinishedForAll(nextPlayers)) {
              setTransitioning(true);
              speechService.playEffect('roundComplete');
              window.setTimeout(() => {
                if (roundIdx + 1 >= rounds.length) {
                  onComplete(
                    buildGameResult('robotun-yolu', 'Robotun Yolu', config, nextPlayers, rounds.length)
                  );
                } else {
                  const nextR = rounds[roundIdx + 1];
                  setRoundIdx((r) => r + 1);
                  setPlayers(resetPlayersForNewRound(nextPlayers, 1));
                  setCommandsByPlayer({ 1: [], 2: [] });
                  setRobotPosByPlayer({ 1: nextR.start, 2: nextR.start });
                  setStatusMsg({ 1: '', 2: '' });
                  setActiveTurnPlayer(1);
                  setTransitioning(false);
                }
              }, 1000);
            }
          } else {
            speechService.playEffect('tryAgain');
            setStatusMsg((prev) => ({
              ...prev,
              [playerId]: 'Yıldıza biraz kaldı! Temizleyip tekrar deneyelim.',
            }));
            if (config.soundEnabled) {
              speechService.speak('Yıldıza biraz kaldı, tekrar deneyelim!', { interrupt: true });
            }
            window.setTimeout(() => {
              setRobotPosByPlayer((prev) => ({ ...prev, [playerId]: currentRound.start }));
            }, 650);
          }
          return;
        }

        const dir = cmds[stepIdx];
        const nextPos = { ...pos };
        if (dir === 'up') nextPos.row -= 1;
        if (dir === 'down') nextPos.row += 1;
        if (dir === 'left') nextPos.col -= 1;
        if (dir === 'right') nextPos.col += 1;

        const outOfBounds =
          nextPos.row < 0 ||
          nextPos.col < 0 ||
          nextPos.row >= currentRound.gridSize ||
          nextPos.col >= currentRound.gridSize;
        const hitObstacle = currentRound.obstacles.some(
          (o) => o.row === nextPos.row && o.col === nextPos.col
        );

        if (!outOfBounds && !hitObstacle) {
          pos = nextPos;
          speechService.playEffect('click');
          setRobotPosByPlayer((prev) => ({ ...prev, [playerId]: pos }));
        } else {
          speechService.playEffect('tryAgain');
        }
        stepIdx += 1;
      }, 360);
    },
    [commandsByPlayer, config, currentRound, onComplete, roundIdx, rounds, runningByPlayer, transitioning]
  );

  const isTwoPlayer = players.length === 2;

  return (
    <div className="flex flex-1 flex-col gap-3">
      <div className="grid grid-cols-1 items-center gap-3 lg:grid-cols-[1fr_auto]">
        <TeacherAvatarBubble
          size="sm"
          spokenText="Yön oklarıyla robotu parlak yıldıza ulaştır, sonra Başlat tuşuna bas!"
          message="Ok tuşlarıyla adımları seç, sonra Başlat tuşuna basıp robotu yıldıza ulaştır!"
        />
        <div className="wood-plaque rounded-2xl px-5 py-2 text-center">
          <div className="text-xs font-extrabold uppercase text-amber-950">Tur</div>
          <div className="font-display text-2xl font-bold text-purple-950">
            {currentRound.roundNumber} / {rounds.length}
          </div>
        </div>
      </div>

      <div className={`grid flex-1 gap-4 ${isTwoPlayer ? 'grid-cols-1 lg:grid-cols-2' : 'mx-auto w-full max-w-3xl'}`}>
        {players.map((player) => {
          const isP1 = player.id === 1;
          const pos = robotPosByPlayer[player.id];
          const cmds = commandsByPlayer[player.id];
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

              {statusMsg[player.id] && (
                <p className="text-center text-sm font-extrabold text-purple-800">{statusMsg[player.id]}</p>
              )}

              {/* Grid */}
              <div
                className="mx-auto grid w-full max-w-[300px] gap-2"
                style={{ gridTemplateColumns: `repeat(${currentRound.gridSize}, minmax(0, 1fr))` }}
              >
                {Array.from({ length: currentRound.gridSize * currentRound.gridSize }).map((_, idx) => {
                  const r = Math.floor(idx / currentRound.gridSize);
                  const c = idx % currentRound.gridSize;
                  const isRobot = pos.row === r && pos.col === c;
                  const isGoal = currentRound.goal.row === r && currentRound.goal.col === c;
                  const isObstacle = currentRound.obstacles.some((o) => o.row === r && o.col === c);

                  return (
                    <div
                      key={idx}
                      className={`flex aspect-square items-center justify-center rounded-2xl border-3 text-3xl font-bold ${
                        isObstacle
                          ? 'border-emerald-600 bg-emerald-200'
                          : isGoal
                          ? 'border-amber-400 bg-amber-100'
                          : 'border-sky-200 bg-sky-50'
                      }`}
                    >
                      {isRobot ? (
                        <span role="img" aria-label="Robot">🤖</span>
                      ) : isGoal ? (
                        <span role="img" aria-label="Yıldız">⭐</span>
                      ) : isObstacle ? (
                        <span role="img" aria-label="Ağaç">🌳</span>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              {/* Command Queue Preview */}
              <div className="flex min-h-[48px] flex-wrap items-center justify-center gap-1.5 rounded-2xl border-2 border-slate-200 bg-slate-50 p-2">
                {cmds.length === 0 ? (
                  <span className="text-xs font-bold text-slate-500">Yön oklarına basarak yolunu oluştur</span>
                ) : (
                  cmds.map((d, i) => (
                    <span
                      key={i}
                      className="rounded-xl bg-sky-500 px-2.5 py-1 text-xs font-extrabold text-white"
                    >
                      {DIR_LABELS[d]}
                    </span>
                  ))
                )}
              </div>

              {/* Arrow Controls + Run / Clear */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {(
                  [
                    { dir: 'left', icon: ArrowLeft, label: 'Sol' },
                    { dir: 'up', icon: ArrowUp, label: 'Yukarı' },
                    { dir: 'down', icon: ArrowDown, label: 'Aşağı' },
                    { dir: 'right', icon: ArrowRight, label: 'Sağ' },
                  ] as const
                ).map((btn) => {
                  const Icon = btn.icon;
                  return (
                    <button
                      key={btn.dir}
                      type="button"
                      disabled={locked || runningByPlayer[player.id] || player.roundCompleted}
                      onClick={() => addCommand(player.id, btn.dir)}
                      aria-label={btn.label}
                      className="glossy-btn min-h-[56px] min-w-[56px] flex items-center justify-center rounded-2xl border-3 border-sky-700 bg-sky-400 text-white cursor-pointer"
                    >
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </button>
                  );
                })}

                <button
                  type="button"
                  disabled={locked || runningByPlayer[player.id] || cmds.length === 0 || player.roundCompleted}
                  onClick={() => runProgram(player.id)}
                  className="glossy-btn min-h-[56px] flex items-center gap-1.5 rounded-2xl border-3 border-emerald-700 bg-emerald-500 px-5 text-base font-extrabold text-white cursor-pointer disabled:opacity-50"
                >
                  <Play className="h-5 w-5 fill-white" aria-hidden="true" />
                  Başlat
                </button>

                <button
                  type="button"
                  disabled={locked || runningByPlayer[player.id]}
                  onClick={() => clearCommands(player.id)}
                  aria-label="Komutları Temizle"
                  className="min-h-[56px] min-w-[56px] flex items-center justify-center rounded-2xl border-3 border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100 cursor-pointer"
                >
                  <Trash2 className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {player.roundCompleted && isTwoPlayer && !transitioning && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 rounded-[1.8rem] bg-emerald-50/92 p-6 text-center">
                  <Sparkles className="h-12 w-12 text-amber-500" aria-hidden="true" />
                  <p className="font-display text-3xl font-bold text-emerald-800">Robot Hedefe Ulaştı! 🌟</p>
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
