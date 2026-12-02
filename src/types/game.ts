export type SymbolId =
  | 'bar'
  | 'seven'
  | 'star'
  | 'watermelon'
  | 'bell'
  | 'lemon'
  | 'orange'
  | 'apple';

export type TileKind = SymbolId | 'lucky_red' | 'lucky_blue';

export interface BoardTile {
  index: number;
  kind: TileKind;
  symbolId?: SymbolId;
  multiplier: number;
  isSmall?: boolean;
  label: string;
  weight: number;
  gridRow: number; // 1-7
  gridCol: number; // 1-7
}

export interface BetSymbolMeta {
  id: SymbolId;
  name: string;
  shortName: string;
  multiplier: number;
  smallMultiplier: number;
  accentHex: string;
  borderClass: string;
  glowClass: string;
  textClass: string;
  bgClass: string;
}

export type BetMap = Record<SymbolId, number>;

export type GamePhase =
  | 'IDLE'
  | 'SPINNING'
  | 'LUCKY_BONUS'
  | 'WIN_READY'
  | 'GAMBLE_ROLLING';

export type LuckyMode = 'NONE' | 'JUMP_WIN' | 'MISS';
export type GambleSide = 'SMALL' | 'BIG';
