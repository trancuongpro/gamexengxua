import React from 'react';
import { BOARD_TILES } from '../constants/gameData';
import { BoardTile, GambleSide, GamePhase, LuckyMode } from '../types/game';
import { FruitArtwork } from './FruitArtwork';

interface BoardTileCellProps {
  tile: BoardTile;
  isPrimaryActive: boolean;
  isFlashing: boolean;
  isTrail: boolean;
  isWinningHighlight: boolean;
}

const BoardTileCell = React.memo<BoardTileCellProps>(
  ({ tile, isPrimaryActive, isFlashing, isTrail, isWinningHighlight }) => {
    const isLucky = tile.kind === 'lucky_red' || tile.kind === 'lucky_blue';

    let frameClass =
      'bg-gradient-to-b from-[#1E2A42] to-[#111827] border border-slate-500/75';

    if (isWinningHighlight) {
      frameClass =
        'bg-amber-400/45 border-2 border-white z-30';
    } else if (isPrimaryActive || isFlashing) {
      frameClass =
        'bg-amber-500/40 border-2 border-amber-200 z-20';
    } else if (isTrail) {
      frameClass =
        'bg-amber-500/20 border-2 border-amber-400/75 z-10';
    } else if (isLucky) {
      frameClass =
        tile.kind === 'lucky_red'
          ? 'bg-gradient-to-b from-rose-900/80 to-rose-950 border border-rose-400/85'
          : 'bg-gradient-to-b from-blue-900/80 to-blue-950 border border-blue-400/85';
    } else if (tile.kind === 'bar') {
      frameClass =
        'bg-gradient-to-b from-[#2E1A2B] to-[#170D19] border border-rose-400/70';
    } else if (tile.kind === 'seven') {
      frameClass =
        'bg-gradient-to-b from-[#2B1B36] to-[#160E21] border border-pink-400/70';
    }

    return (
      <div
        style={{
          gridRowStart: tile.gridRow,
          gridColumnStart: tile.gridCol,
        }}
        className={`relative rounded-md sm:rounded-xl flex items-center justify-center p-0.5 overflow-hidden ${frameClass}`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[40%] bg-gradient-to-b from-white/10 to-transparent pointer-events-none"
        />

        <div className="w-[92%] h-[92%] flex items-center justify-center -translate-y-[3%]">
          <FruitArtwork kind={tile.kind} isSmall={tile.isSmall} />
        </div>

        {!isLucky && (
          <span
            className={`absolute bottom-0 right-0 sm:bottom-0.5 sm:right-0.5 px-0.5 sm:px-1 py-[1px] rounded bg-black/80 border border-slate-600/75 font-led text-[7px] sm:text-[10px] leading-none font-extrabold tracking-tight ${
              isPrimaryActive || isFlashing
                ? 'text-amber-200 border-amber-300/80'
                : tile.isSmall
                  ? 'text-sky-300'
                  : 'text-amber-300'
            }`}
          >
            x{tile.multiplier}
          </span>
        )}

        {isWinningHighlight ? (
          <span
            aria-hidden="true"
            className="animate-win-border-blink absolute inset-0 rounded-md sm:rounded-xl border-2 sm:border-[3px] border-white ring-2 ring-amber-300 pointer-events-none"
          />
        ) : (
          (isPrimaryActive || isFlashing) && (
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-md sm:rounded-xl ring-2 ring-amber-200 pointer-events-none"
            />
          )
        )}
      </div>
    );
  },
);

interface SlotBoardProps {
  activeTileIndex: number;
  trailIndices: number[];
  flashIndices: number[];
  phase: GamePhase;
  credits: number;
  winAmount: number;
  totalBet: number;
  gambleNumber: number | null;
  gambleJumpSide: GambleSide | null;
  statusMessage: string;
  pointsReport: string | null;
  luckyMode: LuckyMode;
}

const SlotBoardBase: React.FC<SlotBoardProps> = ({
  activeTileIndex,
  trailIndices,
  flashIndices,
  phase,
  credits,
  winAmount,
  totalBet,
  gambleNumber,
  gambleJumpSide,
  statusMessage,
  pointsReport,
  luckyMode,
}) => {
  const activeTile: BoardTile | undefined = BOARD_TILES[activeTileIndex];
  const isWinOrGamble = phase === 'WIN_READY' || phase === 'GAMBLE_ROLLING';

  return (
    <div className="relative mx-auto select-none w-[min(95vw,calc(100dvh-310px))] sm:w-[min(92vw,calc(100dvh-295px))] max-w-[660px] [@media(max-height:540px)_and_(min-width:540px)]:w-[min(46vw,calc(100dvh-92px))] shrink-0">
      {/* Hardware-Composited Golden Frame with 4 Twinkling White Neon Spots */}
      <div className="relative rounded-2xl p-[2.5px] sm:p-[3px] overflow-hidden bg-amber-400/90 shadow-lg">
        {/* Rotating Conic-Gradient Neon Layer (Pure GPU/Compositor Transform + Opacity) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[55%] animate-neon-twinkle"
        >
          <div
            className="w-full h-full animate-neon-spin"
            style={{
              background:
                'conic-gradient(from 0deg, rgba(255,255,255,0) 0deg, rgba(255,255,255,0.95) 8deg, #FFFFFF 12deg, rgba(255,255,255,0.95) 16deg, rgba(255,255,255,0) 24deg, rgba(255,255,255,0) 90deg, rgba(255,255,255,0.95) 98deg, #FFFFFF 102deg, rgba(255,255,255,0.95) 106deg, rgba(255,255,255,0) 114deg, rgba(255,255,255,0) 180deg, rgba(255,255,255,0.95) 188deg, #FFFFFF 192deg, rgba(255,255,255,0.95) 196deg, rgba(255,255,255,0) 204deg, rgba(255,255,255,0) 270deg, rgba(255,255,255,0.95) 278deg, #FFFFFF 282deg, rgba(255,255,255,0.95) 286deg, rgba(255,255,255,0) 294deg)',
            }}
          />
        </div>

        {/* Inner 3D Arcade Cabinet Bezel */}
        <div className="relative z-10 rounded-[14px] bg-gradient-to-b from-[#1D273B] via-[#131B2C] to-[#0B101B] p-1 sm:p-2">
          {/* Strict 1:1 Square 7x7 Grid */}
          <div className="relative aspect-square w-full grid grid-cols-7 grid-rows-7 gap-0.5 sm:gap-1.5 bg-[#060910] p-0.5 sm:p-1.5 rounded-xl border border-slate-700/90">
            {BOARD_TILES.map((tile) => {
              const isPrimaryActive = activeTileIndex === tile.index;
              const isFlashing = flashIndices.includes(tile.index);
              const isTrail = trailIndices.includes(tile.index);
              const isWinningHighlight =
                isWinOrGamble && (isPrimaryActive || isFlashing);

              return (
                <BoardTileCell
                  key={tile.index}
                  tile={tile}
                  isPrimaryActive={isPrimaryActive}
                  isFlashing={isFlashing}
                  isTrail={isTrail}
                  isWinningHighlight={isWinningHighlight}
                />
              );
            })}

            {/* Inner 5x5 Arcade Console */}
            <div
              style={{
                gridRow: '2 / 7',
                gridColumn: '2 / 7',
              }}
              className="rounded-lg sm:rounded-xl bg-gradient-to-b from-[#11192B] via-[#0B101D] to-[#070A12] border border-slate-600/80 sm:border-2 p-1 sm:p-2.5 flex flex-col justify-between overflow-hidden"
            >
              {/* Top Digital LED Row */}
              <div className="grid grid-cols-2 gap-1 sm:gap-2">
                <div
                  className={`rounded-md sm:rounded-lg bg-[#05080F] border px-1.5 py-0.5 sm:px-2 sm:py-1 flex flex-col ${
                    winAmount > 0 ? 'border-rose-400' : 'border-rose-500/60'
                  }`}
                >
                  <span className="text-[8px] sm:text-[11px] font-semibold text-rose-300 leading-none">
                    THẮNG
                  </span>
                  <span
                    className={`font-led text-xs sm:text-xl font-extrabold text-rose-400 leading-tight truncate ${
                      winAmount > 0 ? 'animate-led' : ''
                    }`}
                  >
                    {winAmount.toLocaleString('vi-VN')}
                  </span>
                </div>

                <div className="rounded-md sm:rounded-lg bg-[#05080F] border border-emerald-500/70 px-1.5 py-0.5 sm:px-2 sm:py-1 flex flex-col">
                  <span className="text-[8px] sm:text-[11px] font-semibold text-emerald-300 leading-none">
                    ĐIỂM
                  </span>
                  <span className="font-led text-xs sm:text-xl font-extrabold text-emerald-400 leading-tight truncate">
                    {credits.toLocaleString('vi-VN')}
                  </span>
                </div>
              </div>

              {/* Center 3D Focus Showcase / Gamble Dual Door */}
              <div className="flex-1 min-h-0 my-1 sm:my-1.5 rounded-md sm:rounded-lg bg-gradient-to-b from-[#0C1322] to-[#060910] border border-slate-700/85 flex flex-col items-center justify-center px-1.5 py-1 text-center relative overflow-hidden">
                {phase === 'GAMBLE_ROLLING' || gambleNumber !== null ? (
                  <div className="w-full flex flex-col items-center justify-center gap-0.5 sm:gap-1.5">
                    <div className="grid grid-cols-2 gap-1.5 sm:gap-2 w-full max-w-[230px]">
                      <div
                        className={`rounded-md sm:rounded-lg border-2 px-1 py-0.5 sm:px-2 sm:py-1 ${
                          gambleJumpSide === 'SMALL'
                            ? 'bg-cyan-500/35 border-cyan-200 text-cyan-100'
                            : 'bg-[#090D16] border-slate-700 text-slate-400'
                        }`}
                      >
                        <div className="text-[9px] sm:text-xs font-extrabold">NHỎ</div>
                        <div className="font-led text-[8px] sm:text-[10px]">1–7</div>
                      </div>
                      <div
                        className={`rounded-md sm:rounded-lg border-2 px-1 py-0.5 sm:px-2 sm:py-1 ${
                          gambleJumpSide === 'BIG'
                            ? 'bg-fuchsia-500/35 border-fuchsia-200 text-fuchsia-100'
                            : 'bg-[#090D16] border-slate-700 text-slate-400'
                        }`}
                      >
                        <div className="text-[9px] sm:text-xs font-extrabold">LỚN</div>
                        <div className="font-led text-[8px] sm:text-[10px]">8–14</div>
                      </div>
                    </div>

                    <div className="font-led text-xl sm:text-4xl font-extrabold text-amber-300 leading-none">
                      {gambleNumber ?? '--'}
                    </div>

                    <div className="text-[9px] sm:text-xs font-bold text-amber-200 leading-tight line-clamp-2">
                      {statusMessage}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center gap-0.5 sm:gap-1 w-full min-h-0">
                    {activeTile && (
                      <div className="w-11 h-11 min-[400px]:w-14 min-[400px]:h-14 sm:w-20 sm:h-20 shrink-0 flex items-center justify-center">
                        <FruitArtwork kind={activeTile.kind} isSmall={activeTile.isSmall} />
                      </div>
                    )}

                    {pointsReport && (
                      <div
                        className={`font-led text-[10px] sm:text-sm font-extrabold px-1.5 sm:px-2.5 py-0.5 rounded border max-w-full truncate ${
                          winAmount > 0
                            ? 'bg-emerald-950/75 border-emerald-400/80 text-emerald-300'
                            : 'bg-slate-900/90 border-slate-600/80 text-amber-200'
                        }`}
                      >
                        {pointsReport}
                      </div>
                    )}

                    <div className="text-[9px] sm:text-xs font-bold text-amber-200 leading-tight line-clamp-2 px-0.5">
                      {statusMessage}
                    </div>

                    {luckyMode === 'MISS' && (
                      <span className="font-led text-[9px] sm:text-[10px] font-bold text-rose-400 leading-none">
                        MAY MẮN HỤT LƯỢT
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Bottom Summary Strip */}
              <div className="flex items-center justify-between gap-2 px-1.5 sm:px-2.5 py-0.5 rounded bg-[#05080F] border border-slate-800 text-[9px] sm:text-xs">
                <span className="text-slate-400 font-medium">Tổng cược</span>
                <span className="font-led font-bold text-amber-300">
                  {totalBet.toLocaleString('vi-VN')} điểm
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const SlotBoard = React.memo(SlotBoardBase);
