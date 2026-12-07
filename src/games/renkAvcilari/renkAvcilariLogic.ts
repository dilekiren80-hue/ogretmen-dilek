import type { AgeGroup, Difficulty, GameConfig, Round } from '../../types/game';
import { shuffleArray } from '../../engine/gameEngine';
import { COLOR_OBJECTS, GAME_COLORS, type ColorMeta, type ColorObjectDef, type GameColorId } from './colorAssets';

export interface ColorHunterBoardItem {
  instanceId: string;
  objectDef: ColorObjectDef;
  isTarget: boolean;
}

export interface ColorHunterRoundData {
  targetColor: ColorMeta;
  targetsPerPlayer: number;
  distractorsPerPlayer: number;
  boards: Record<1 | 2, ColorHunterBoardItem[]>;
}

export function getColorHunterCounts(
  ageGroup: AgeGroup,
  difficulty: Difficulty
): { targets: number; distractors: number } {
  if (ageGroup === '3-4') {
    if (difficulty === 'easy') return { targets: 2, distractors: 2 };
    if (difficulty === 'medium') return { targets: 2, distractors: 4 };
    return { targets: 3, distractors: 3 };
  }
  if (ageGroup === '4-5') {
    if (difficulty === 'easy') return { targets: 2, distractors: 4 };
    if (difficulty === 'medium') return { targets: 3, distractors: 3 };
    return { targets: 3, distractors: 5 };
  }
  // 5-6 yaş
  if (difficulty === 'easy') return { targets: 3, distractors: 3 };
  if (difficulty === 'medium') return { targets: 3, distractors: 5 };
  return { targets: 4, distractors: 4 };
}

function buildPlayerBoard(
  targetColorId: GameColorId,
  targetsCount: number,
  distractorsCount: number,
  playerId: 1 | 2,
  roundIndex: number,
  shuffle: boolean,
  rng: () => number
): ColorHunterBoardItem[] {
  const matchingPool = COLOR_OBJECTS.filter((o) => o.color === targetColorId);
  const otherPool = COLOR_OBJECTS.filter((o) => o.color !== targetColorId);

  const chosenTargets = (shuffle ? shuffleArray(matchingPool, rng) : matchingPool).slice(0, targetsCount);
  const chosenDistractors = (shuffle ? shuffleArray(otherPool, rng) : otherPool).slice(0, distractorsCount);

  const combined: ColorHunterBoardItem[] = [
    ...chosenTargets.map((obj, idx) => ({
      instanceId: `r${roundIndex}-p${playerId}-t${idx}-${obj.id}`,
      objectDef: obj,
      isTarget: true,
    })),
    ...chosenDistractors.map((obj, idx) => ({
      instanceId: `r${roundIndex}-p${playerId}-d${idx}-${obj.id}`,
      objectDef: obj,
      isTarget: false,
    })),
  ];

  return shuffle ? shuffleArray(combined, rng) : combined;
}

export function generateColorHunterRounds(
  config: GameConfig,
  rng: () => number = Math.random
): Round<ColorHunterRoundData>[] {
  const { targets, distractors } = getColorHunterCounts(config.ageGroup, config.difficulty);
  const colorSequence: ColorMeta[] = [];

  while (colorSequence.length < config.totalRounds) {
    const batch = config.shuffle ? shuffleArray(GAME_COLORS, rng) : [...GAME_COLORS];
    // Avoid immediate duplicate across batch boundary when shuffling
    if (
      config.shuffle &&
      colorSequence.length > 0 &&
      batch[0].id === colorSequence[colorSequence.length - 1].id
    ) {
      batch.push(batch.shift()!);
    }
    colorSequence.push(...batch);
  }

  return colorSequence.slice(0, config.totalRounds).map((targetColor, index) => {
    const roundNumber = index + 1;
    const p1Board = buildPlayerBoard(targetColor.id, targets, distractors, 1, roundNumber, config.shuffle, rng);
    const p2Board = buildPlayerBoard(targetColor.id, targets, distractors, 2, roundNumber, config.shuffle, rng);

    const promptText = `Haydi, ${targetColor.spokenLower} renkteki nesneleri bulup dokun veya sepete sürükle!`;

    return {
      roundNumber,
      promptText,
      spokenText: `Tur ${roundNumber}. Haydi, ${targetColor.spokenLower} renkteki nesneleri bulup dokun!`,
      targetLabel: targetColor.name,
      data: {
        targetColor,
        targetsPerPlayer: targets,
        distractorsPerPlayer: distractors,
        boards: {
          1: p1Board,
          2: p2Board,
        },
      },
    };
  });
}
