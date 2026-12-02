import { BetMap, BetSymbolMeta, BoardTile, SymbolId } from '../types/game';

export const INITIAL_CREDITS = 1000;
export const MAX_BET_PER_SYMBOL = 99;
export const CREDITS_STORAGE_KEY = 'xeng_hoa_qua_credits_v1';
export const LAST_BETS_STORAGE_KEY = 'xeng_hoa_qua_last_bets_v1';
export const SOUND_STORAGE_KEY = 'xeng_hoa_qua_sound_v1';
export const SESSION_START_STORAGE_KEY = 'xeng_hoa_qua_session_start_v1';

export const BET_SYMBOLS: BetSymbolMeta[] = [
  {
    id: 'bar',
    name: 'BAR',
    shortName: 'BAR',
    multiplier: 100,
    smallMultiplier: 50,
    accentHex: '#F43F5E',
    borderClass: 'border-rose-400',
    glowClass: 'shadow-[0_0_18px_rgba(244,63,94,0.5)]',
    textClass: 'text-rose-300',
    bgClass: 'bg-rose-950/55',
  },
  {
    id: 'seven',
    name: '77',
    shortName: '77',
    multiplier: 20,
    smallMultiplier: 3,
    accentHex: '#EC4899',
    borderClass: 'border-pink-400',
    glowClass: 'shadow-[0_0_18px_rgba(236,72,153,0.45)]',
    textClass: 'text-pink-300',
    bgClass: 'bg-pink-950/50',
  },
  {
    id: 'star',
    name: 'Ngôi Sao',
    shortName: 'Sao',
    multiplier: 20,
    smallMultiplier: 3,
    accentHex: '#FBBF24',
    borderClass: 'border-amber-400',
    glowClass: 'shadow-[0_0_18px_rgba(251,191,36,0.45)]',
    textClass: 'text-amber-300',
    bgClass: 'bg-amber-950/50',
  },
  {
    id: 'watermelon',
    name: 'Dưa Hấu',
    shortName: 'Hấu',
    multiplier: 20,
    smallMultiplier: 3,
    accentHex: '#10B981',
    borderClass: 'border-emerald-400',
    glowClass: 'shadow-[0_0_18px_rgba(16,185,129,0.45)]',
    textClass: 'text-emerald-300',
    bgClass: 'bg-emerald-950/50',
  },
  {
    id: 'bell',
    name: 'Chuông',
    shortName: 'Chuông',
    multiplier: 15,
    smallMultiplier: 3,
    accentHex: '#F59E0B',
    borderClass: 'border-yellow-400',
    glowClass: 'shadow-[0_0_18px_rgba(245,158,11,0.45)]',
    textClass: 'text-yellow-300',
    bgClass: 'bg-yellow-950/50',
  },
  {
    id: 'lemon',
    name: 'Chanh',
    shortName: 'Chanh',
    multiplier: 15,
    smallMultiplier: 3,
    accentHex: '#A3E635',
    borderClass: 'border-lime-400',
    glowClass: 'shadow-[0_0_18px_rgba(163,230,53,0.45)]',
    textClass: 'text-lime-300',
    bgClass: 'bg-lime-950/50',
  },
  {
    id: 'orange',
    name: 'Cam',
    shortName: 'Cam',
    multiplier: 10,
    smallMultiplier: 3,
    accentHex: '#FB923C',
    borderClass: 'border-orange-400',
    glowClass: 'shadow-[0_0_18px_rgba(251,146,60,0.45)]',
    textClass: 'text-orange-300',
    bgClass: 'bg-orange-950/50',
  },
  {
    id: 'apple',
    name: 'Táo',
    shortName: 'Táo',
    multiplier: 5,
    smallMultiplier: 3,
    accentHex: '#EF4444',
    borderClass: 'border-red-400',
    glowClass: 'shadow-[0_0_18px_rgba(239,68,68,0.45)]',
    textClass: 'text-red-300',
    bgClass: 'bg-red-950/50',
  },
];

export const SYMBOL_META_MAP: Record<SymbolId, BetSymbolMeta> = BET_SYMBOLS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<SymbolId, BetSymbolMeta>,
);

export const EMPTY_BETS: BetMap = {
  bar: 0,
  seven: 0,
  star: 0,
  watermelon: 0,
  bell: 0,
  lemon: 0,
  orange: 0,
  apple: 0,
};

// Classic 24-tile clockwise perimeter layout (7x7 grid)
export const BOARD_TILES: BoardTile[] = [
  // Top row (left -> right): indices 0..6
  { index: 0, kind: 'orange', symbolId: 'orange', multiplier: 10, label: 'Cam x10', weight: 42, gridRow: 1, gridCol: 1 },
  { index: 1, kind: 'bell', symbolId: 'bell', multiplier: 15, label: 'Chuông x15', weight: 28, gridRow: 1, gridCol: 2 },
  { index: 2, kind: 'bar', symbolId: 'bar', multiplier: 50, isSmall: true, label: 'BAR x50', weight: 6, gridRow: 1, gridCol: 3 },
  { index: 3, kind: 'bar', symbolId: 'bar', multiplier: 100, label: 'BAR x100', weight: 4, gridRow: 1, gridCol: 4 },
  { index: 4, kind: 'apple', symbolId: 'apple', multiplier: 5, label: 'Táo x5', weight: 42, gridRow: 1, gridCol: 5 },
  { index: 5, kind: 'apple', symbolId: 'apple', multiplier: 3, isSmall: true, label: 'Táo x3', weight: 40, gridRow: 1, gridCol: 6 },
  { index: 6, kind: 'lemon', symbolId: 'lemon', multiplier: 15, label: 'Chanh x15', weight: 28, gridRow: 1, gridCol: 7 },

  // Right column (top -> bottom): indices 7..11
  { index: 7, kind: 'watermelon', symbolId: 'watermelon', multiplier: 20, label: 'Dưa Hấu x20', weight: 38, gridRow: 2, gridCol: 7 },
  { index: 8, kind: 'watermelon', symbolId: 'watermelon', multiplier: 3, isSmall: true, label: 'Dưa Hấu x3', weight: 36, gridRow: 3, gridCol: 7 },
  { index: 9, kind: 'lucky_red', multiplier: 0, label: 'MAY MẮN ĐỎ', weight: 38, gridRow: 4, gridCol: 7 },
  { index: 10, kind: 'apple', symbolId: 'apple', multiplier: 5, label: 'Táo x5', weight: 42, gridRow: 5, gridCol: 7 },
  { index: 11, kind: 'orange', symbolId: 'orange', multiplier: 3, isSmall: true, label: 'Cam x3', weight: 40, gridRow: 6, gridCol: 7 },

  // Bottom row (right -> left): indices 12..18
  { index: 12, kind: 'orange', symbolId: 'orange', multiplier: 10, label: 'Cam x10', weight: 42, gridRow: 7, gridCol: 7 },
  { index: 13, kind: 'bell', symbolId: 'bell', multiplier: 15, label: 'Chuông x15', weight: 28, gridRow: 7, gridCol: 6 },
  { index: 14, kind: 'seven', symbolId: 'seven', multiplier: 3, isSmall: true, label: '77 x3', weight: 36, gridRow: 7, gridCol: 5 },
  { index: 15, kind: 'seven', symbolId: 'seven', multiplier: 20, label: '77 x20', weight: 38, gridRow: 7, gridCol: 4 },
  { index: 16, kind: 'apple', symbolId: 'apple', multiplier: 5, label: 'Táo x5', weight: 42, gridRow: 7, gridCol: 3 },
  { index: 17, kind: 'lemon', symbolId: 'lemon', multiplier: 3, isSmall: true, label: 'Chanh x3', weight: 40, gridRow: 7, gridCol: 2 },
  { index: 18, kind: 'lemon', symbolId: 'lemon', multiplier: 15, label: 'Chanh x15', weight: 28, gridRow: 7, gridCol: 1 },

  // Left column (bottom -> top): indices 19..23
  { index: 19, kind: 'star', symbolId: 'star', multiplier: 20, label: 'Sao Lớn x20', weight: 38, gridRow: 6, gridCol: 1 },
  { index: 20, kind: 'star', symbolId: 'star', multiplier: 3, isSmall: true, label: 'Sao x3', weight: 36, gridRow: 5, gridCol: 1 },
  { index: 21, kind: 'lucky_blue', multiplier: 0, label: 'MAY MẮN XANH', weight: 38, gridRow: 4, gridCol: 1 },
  { index: 22, kind: 'apple', symbolId: 'apple', multiplier: 5, label: 'Táo x5', weight: 42, gridRow: 3, gridCol: 1 },
  { index: 23, kind: 'bell', symbolId: 'bell', multiplier: 3, isSmall: true, label: 'Chuông x3', weight: 40, gridRow: 2, gridCol: 1 },
];

// Smooth 5-hour pacing curve:
// - 0h -> 1h: gently builds from 1000 up to ~4500 (4000-5000)
// - 1h -> 2h: eases back down to ~2500 (2000-3000)
// - 2h -> 5h: natural ups and downs around 2200-3100 then gradually lowers toward 0 at 5h
// - >= 5h: drains to 0 so the system resets back to initial 1000 and starts a new 5h cycle
export function getTargetBalanceForElapsedHours(elapsedHours: number): number {
  if (elapsedHours <= 0) return INITIAL_CREDITS;
  if (elapsedHours < 1) {
    return 1000 + elapsedHours * 3500; // 1000 -> 4500
  }
  if (elapsedHours < 2) {
    return 4500 - (elapsedHours - 1) * 2000; // 4500 -> 2500
  }
  if (elapsedHours < 3.5) {
    return 2500 + Math.sin((elapsedHours - 2) * Math.PI) * 600; // gentle oscillation 2500..3100..2500
  }
  if (elapsedHours < 5) {
    const t = (elapsedHours - 3.5) / 1.5; // 0 -> 1
    return 2500 * (1 - t); // tapers down toward 0 by hour 5
  }
  return 0;
}

// Compute pacing bias in [-1, 1]: positive = favor player winning; negative = favor losing
export function computePacingBias(
  currentTotalFunds: number,
  elapsedHours: number,
): number {
  if (elapsedHours >= 5) {
    return -0.95; // Past 5 hours: steer smoothly to 0 to trigger full reset
  }
  const target = getTargetBalanceForElapsedHours(elapsedHours);
  const diff = target - currentTotalFunds;
  // Normalize against 1500-point cushion for smooth, non-abrupt win/loss mixing
  return Math.max(-0.85, Math.min(0.85, diff / 1500));
}

export function pickWeightedTileIndex(
  activeBets?: BetMap,
  currentTotalFunds?: number,
  elapsedHours?: number,
): number {
  if (
    !activeBets ||
    currentTotalFunds === undefined ||
    elapsedHours === undefined
  ) {
    const totalWeight = BOARD_TILES.reduce((sum, tile) => sum + tile.weight, 0);
    let r = Math.random() * totalWeight;
    for (const tile of BOARD_TILES) {
      r -= tile.weight;
      if (r <= 0) return tile.index;
    }
    return 0;
  }

  const totalBet = Object.values(activeBets).reduce((s, v) => s + v, 0);
  const bias = computePacingBias(currentTotalFunds, elapsedHours);
  const target = getTargetBalanceForElapsedHours(elapsedHours);

  const weighted = BOARD_TILES.map((tile) => {
    let w = tile.weight;
    const betOnTile = tile.symbolId ? activeBets[tile.symbolId] || 0 : 0;
    const payout = betOnTile * tile.multiplier;
    const netGain = payout - totalBet;

    if (elapsedHours >= 5) {
      // Past 5 hours: strongly suppress winning tiles so player reaches 0 naturally
      if (payout > 0) {
        w *= payout >= totalBet ? 0.04 : 0.18;
      } else if (tile.kind === 'lucky_red' || tile.kind === 'lucky_blue') {
        w *= 0.25;
      } else {
        w *= 2.8;
      }
      return w;
    }

    if (bias > 0.12) {
      // Player is below the hour's target curve -> gently boost winning outcomes
      if (netGain > 0) {
        // Avoid massive instant overshoot beyond target + 1200 unless it's already rare BAR
        if (currentTotalFunds + netGain > target + 1500 && tile.multiplier >= 50) {
          w *= 0.35;
        } else {
          w *= 1 + bias * 2.6;
        }
      } else if (payout > 0) {
        w *= 1 + bias * 1.1;
      } else if (tile.kind === 'lucky_red' || tile.kind === 'lucky_blue') {
        w *= 1 + bias * 1.2;
      } else {
        // Keep ~30% misses so wins & losses feel realistic
        w *= Math.max(0.32, 1 - bias * 0.65);
      }
    } else if (bias < -0.12) {
      // Player is above the hour's target curve -> gently ease balance back down
      const neg = Math.abs(bias);
      if (netGain > 0) {
        w *= Math.max(0.18, 1 - neg * 0.85);
      } else if (payout === 0 && tile.symbolId) {
        w *= 1 + neg * 1.9;
      }
    }

    return Math.max(0.5, w);
  });

  const totalWeight = weighted.reduce((sum, w) => sum + w, 0);
  let r = Math.random() * totalWeight;
  for (let i = 0; i < BOARD_TILES.length; i += 1) {
    r -= weighted[i];
    if (r <= 0) {
      return BOARD_TILES[i].index;
    }
  }
  return 0;
}

// Lucky tile jump targets: Sao lớn 20, Dưa lớn 20, 77 20, and rare BAR 50 / BAR 100
const LUCKY_JUMP_TARGETS: { index: number; weight: number }[] = [
  { index: 19, weight: 32 }, // Sao lớn x20
  { index: 7, weight: 32 },  // Dưa lớn x20
  { index: 15, weight: 28 }, // 77 x20
  { index: 2, weight: 5 },   // BAR x50 (tỉ lệ ít ra)
  { index: 3, weight: 3 },   // BAR x100 (tỉ lệ rất ít ra)
];

export function pickLuckyTargetIndex(activeBets?: BetMap, bias = 0): number {
  const weighted = LUCKY_JUMP_TARGETS.map((item) => {
    let w = item.weight;
    if (activeBets && bias > 0.15) {
      const tile = BOARD_TILES[item.index];
      const betVal = tile.symbolId ? activeBets[tile.symbolId] || 0 : 0;
      if (betVal > 0 && item.index !== 2 && item.index !== 3) {
        w *= 1 + bias * 1.6;
      }
    }
    return w;
  });

  const total = weighted.reduce((sum, w) => sum + w, 0);
  let r = Math.random() * total;
  for (let i = 0; i < LUCKY_JUMP_TARGETS.length; i += 1) {
    r -= weighted[i];
    if (r <= 0) return LUCKY_JUMP_TARGETS[i].index;
  }
  return 19;
}
