export type AgeGroup = '3-4' | '4-5' | '5-6';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type PlayerMode = 'single' | 'two-simultaneous' | 'two-turn';

export type RoundCount = 5 | 10 | 15;

export type TimerOption = 0 | 20 | 30 | 45;

export interface GameConfig {
  gameId: string;
  ageGroup: AgeGroup;
  difficulty: Difficulty;
  playerMode: PlayerMode;
  totalRounds: RoundCount;
  soundEnabled: boolean;
  shuffle: boolean;
  timerSeconds: TimerOption;
}

export interface Round<TData = unknown> {
  roundNumber: number;
  promptText: string;
  spokenText: string;
  targetLabel: string;
  data: TData;
}

export interface PlayerState {
  id: 1 | 2;
  label: string;
  score: number;
  stars: number;
  roundCompleted: boolean;
  foundIds: string[];
  totalTargetsInRound: number;
  attempts: number;
  totalFound: number;
  streak: number;
}

export interface GameResult {
  gameId: string;
  gameTitle: string;
  config: GameConfig;
  players: PlayerState[];
  totalRoundsCompleted: number;
  completedAt: string;
}

export type CategoryId =
  | 'renkler'
  | 'sekiller'
  | 'matematik'
  | 'dil-ve-ses'
  | 'doga-ve-bilim'
  | 'stem-kodlama'
  | 'masallar'
  | 'muzik'
  | 'dikkat-hafiza'
  | 'duygular-degerler'
  | 'yasam-becerileri'
  | 'sanat';

export type GameStatus = 'playable' | 'coming-soon';

export interface CategoryDefinition {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
  cardBg: string;
  cardBorder: string;
  accentColor: string;
  badgeBg: string;
  voiceIntro: string;
}

export interface GameCatalogEntry {
  id: string;
  categoryId: CategoryId;
  title: string;
  shortDescription: string;
  pedagogicalGoal: string;
  status: GameStatus;
  supportedAges: AgeGroup[];
  supportsTwoPlayers: boolean;
  featured?: boolean;
  defaultAge: AgeGroup;
  defaultPlayerMode: PlayerMode;
}
