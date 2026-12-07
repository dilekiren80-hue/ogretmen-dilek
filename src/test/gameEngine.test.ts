import { describe, expect, it } from 'vitest';
import { CATEGORIES, GAME_CATALOG } from '../data/catalog';
import {
  applyTargetSelection,
  createInitialPlayers,
  getDefaultGameConfig,
  isRoundFinishedForAll,
  resetPlayersForNewRound,
} from '../engine/gameEngine';
import {
  generateColorHunterRounds,
  getColorHunterCounts,
} from '../games/renkAvcilari/renkAvcilariLogic';
import { COLOR_OBJECTS, GAME_COLORS } from '../games/renkAvcilari/colorAssets';

describe('Catalog Integrity', () => {
  it('contains exactly 12 education categories and 60 catalog entries', () => {
    expect(CATEGORIES).toHaveLength(12);
    expect(GAME_CATALOG).toHaveLength(60);
    for (const cat of CATEGORIES) {
      const catGames = GAME_CATALOG.filter((g) => g.categoryId === cat.id);
      expect(catGames).toHaveLength(5);
    }
  });

  it('marks Renk Avcıları as playable with 5-6 default age and two-player mode', () => {
    const config = getDefaultGameConfig('renk-avcilari');
    expect(config.ageGroup).toBe('5-6');
    expect(config.playerMode).toBe('two-simultaneous');
    expect(config.difficulty).toBe('easy');
    expect(config.totalRounds).toBe(5);
    expect(config.soundEnabled).toBe(true);
    expect(config.timerSeconds).toBe(0);
  });
});

describe('Shared Game Engine', () => {
  it('prevents double scoring on repeated taps and imposes zero penalty on wrong taps', () => {
    const [player] = createInitialPlayers('single', 2);

    // Wrong tap -> score stays 0
    const wrongRes = applyTargetSelection(player, 'wrong-item', false);
    expect(wrongRes.outcome).toBe('wrong');
    expect(wrongRes.player.score).toBe(0);
    expect(wrongRes.player.stars).toBe(0);
    expect(wrongRes.player.attempts).toBe(1);

    // First correct tap -> +10 score, +1 star
    const firstCorrect = applyTargetSelection(wrongRes.player, 'target-1', true);
    expect(firstCorrect.outcome).toBe('correct');
    expect(firstCorrect.player.score).toBe(10);
    expect(firstCorrect.player.stars).toBe(1);
    expect(firstCorrect.justCompletedRound).toBe(false);

    // Repeated tap on same already-found item -> no extra points!
    const repeatTap = applyTargetSelection(firstCorrect.player, 'target-1', true);
    expect(repeatTap.outcome).toBe('already-found');
    expect(repeatTap.player.score).toBe(10);
    expect(repeatTap.player.stars).toBe(1);

    // Second correct tap -> completes round
    const secondCorrect = applyTargetSelection(repeatTap.player, 'target-2', true);
    expect(secondCorrect.outcome).toBe('correct');
    expect(secondCorrect.justCompletedRound).toBe(true);
    expect(secondCorrect.player.roundCompleted).toBe(true);
    expect(secondCorrect.player.stars).toBe(2);
  });

  it('tracks independent completion for 2 players and resets cleanly for next round', () => {
    const players = createInitialPlayers('two-simultaneous', 1);
    expect(players).toHaveLength(2);
    expect(isRoundFinishedForAll(players)).toBe(false);

    const p1Done = applyTargetSelection(players[0], 't1', true).player;
    expect(isRoundFinishedForAll([p1Done, players[1]])).toBe(false);

    const p2Done = applyTargetSelection(players[1], 't2', true).player;
    expect(isRoundFinishedForAll([p1Done, p2Done])).toBe(true);

    const nextRoundPlayers = resetPlayersForNewRound([p1Done, p2Done], 3);
    expect(nextRoundPlayers[0].roundCompleted).toBe(false);
    expect(nextRoundPlayers[0].foundIds).toEqual([]);
    expect(nextRoundPlayers[0].stars).toBe(1); // cumulative stars preserved
    expect(nextRoundPlayers[0].totalTargetsInRound).toBe(3);
  });
});

describe('Renk Avcıları Round Generator', () => {
  it('supports all 5 required Turkish colors with unambiguous SVG assets', () => {
    expect(GAME_COLORS.map((c) => c.name)).toEqual(['Kırmızı', 'Sarı', 'Mavi', 'Yeşil', 'Mor']);
    for (const color of GAME_COLORS) {
      const assets = COLOR_OBJECTS.filter((o) => o.color === color.id);
      expect(assets.length).toBeGreaterThanOrEqual(4);
    }
  });

  it('gives both players equal target and distractor counts scaled by age & difficulty', () => {
    const config = getDefaultGameConfig('renk-avcilari');
    const rounds = generateColorHunterRounds(config);
    expect(rounds).toHaveLength(5);

    const expectedCounts = getColorHunterCounts(config.ageGroup, config.difficulty);
    for (const round of rounds) {
      for (const pid of [1, 2] as const) {
        const board = round.data.boards[pid];
        const targets = board.filter((i) => i.isTarget);
        const distractors = board.filter((i) => !i.isTarget);
        expect(targets).toHaveLength(expectedCounts.targets);
        expect(distractors).toHaveLength(expectedCounts.distractors);
        // Every target strictly matches targetColor, every distractor does not
        targets.forEach((t) => expect(t.objectDef.color).toBe(round.data.targetColor.id));
        distractors.forEach((d) => expect(d.objectDef.color).not.toBe(round.data.targetColor.id));
      }
    }
  });
});
