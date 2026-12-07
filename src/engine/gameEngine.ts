import type {
  AgeGroup,
  GameConfig,
  GameResult,
  PlayerMode,
  PlayerState,
} from '../types/game';
import { getGameById } from '../data/catalog';

export function getDefaultGameConfig(gameId: string, preferredAge?: AgeGroup): GameConfig {
  const entry = getGameById(gameId);

  // Renk Avcıları strictly defaults to 5-6 age, two players, easy, 5 rounds, sound on, timer off
  if (gameId === 'renk-avcilari') {
    return {
      gameId: 'renk-avcilari',
      ageGroup: preferredAge ?? '5-6',
      difficulty: 'easy',
      playerMode: 'two-simultaneous',
      totalRounds: 5,
      soundEnabled: true,
      shuffle: true,
      timerSeconds: 0,
    };
  }

  return {
    gameId,
    ageGroup: preferredAge ?? entry?.defaultAge ?? '4-5',
    difficulty: 'easy',
    playerMode: entry?.defaultPlayerMode ?? 'single',
    totalRounds: 5,
    soundEnabled: true,
    shuffle: true,
    timerSeconds: 0,
  };
}

export function createInitialPlayers(
  playerMode: PlayerMode,
  totalTargetsInRound: number
): PlayerState[] {
  const player1: PlayerState = {
    id: 1,
    label: playerMode === 'single' ? 'Oyuncu' : '1. Oyuncu',
    score: 0,
    stars: 0,
    roundCompleted: false,
    foundIds: [],
    totalTargetsInRound,
    attempts: 0,
    totalFound: 0,
    streak: 0,
  };

  if (playerMode === 'single') {
    return [player1];
  }

  const player2: PlayerState = {
    id: 2,
    label: '2. Oyuncu',
    score: 0,
    stars: 0,
    roundCompleted: false,
    foundIds: [],
    totalTargetsInRound,
    attempts: 0,
    totalFound: 0,
    streak: 0,
  };

  return [player1, player2];
}

export type SelectionOutcome = 'already-found' | 'correct' | 'wrong' | 'round-already-complete';

export interface SelectionResult {
  outcome: SelectionOutcome;
  player: PlayerState;
  justCompletedRound: boolean;
}

/**
 * Pure state transition for selecting an item.
 * Guarantees:
 * - Repeated taps on already found items earn zero extra points
 * - Wrong taps never deduct score or stars (zero penalty)
 * - Completing all round targets marks roundCompleted = true
 */
export function applyTargetSelection(
  player: PlayerState,
  itemId: string,
  isCorrect: boolean
): SelectionResult {
  if (player.roundCompleted) {
    return { outcome: 'round-already-complete', player, justCompletedRound: false };
  }

  if (player.foundIds.includes(itemId)) {
    return { outcome: 'already-found', player, justCompletedRound: false };
  }

  if (isCorrect) {
    const nextFoundIds = [...player.foundIds, itemId];
    const justCompletedRound = nextFoundIds.length >= player.totalTargetsInRound;
    const updated: PlayerState = {
      ...player,
      foundIds: nextFoundIds,
      score: player.score + 10,
      stars: player.stars + 1,
      attempts: player.attempts + 1,
      totalFound: player.totalFound + 1,
      streak: player.streak + 1,
      roundCompleted: justCompletedRound,
    };
    return { outcome: 'correct', player: updated, justCompletedRound };
  }

  // Wrong choice: zero penalty! Score and stars remain untouched.
  const updated: PlayerState = {
    ...player,
    attempts: player.attempts + 1,
    streak: 0,
  };
  return { outcome: 'wrong', player: updated, justCompletedRound: false };
}

export function isRoundFinishedForAll(players: PlayerState[]): boolean {
  return players.length > 0 && players.every((p) => p.roundCompleted);
}

export function resetPlayersForNewRound(
  players: PlayerState[],
  totalTargetsInRound: number
): PlayerState[] {
  return players.map((p) => ({
    ...p,
    foundIds: [],
    roundCompleted: false,
    totalTargetsInRound,
  }));
}

export function buildGameResult(
  gameId: string,
  gameTitle: string,
  config: GameConfig,
  players: PlayerState[],
  totalRoundsCompleted: number
): GameResult {
  return {
    gameId,
    gameTitle,
    config,
    players,
    totalRoundsCompleted,
    completedAt: new Date().toISOString(),
  };
}

export function shuffleArray<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
