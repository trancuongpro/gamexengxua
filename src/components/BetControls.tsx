import React from 'react';
import { Play, RotateCcw, Trash2, Coins, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { BET_SYMBOLS } from '../constants/gameData';
import { BetMap, GambleSide, GamePhase, SymbolId } from '../types/game';
import { FruitArtwork } from './FruitArtwork';

interface BetControlsProps {
  bets: BetMap;
  betStep: number;
  onChangeBetStep: (step: number) => void;
  onPlaceBet: (symbolId: SymbolId, idx: number) => void;
  onClearBets: () => void;
  onRebet: () => void;
  onSpin: () => void;
  onCollectWin: () => void;
  onGamble: (choice: GambleSide) => void;
  phase: GamePhase;
  winAmount: number;
  totalBet: number;
  hasLastBets: boolean;
  gambleJumpSide: GambleSide | null;
}

const BetControlsBase: React.FC<BetControlsProps> = ({
  bets,
  betStep,
  onChangeBetStep,
  onPlaceBet,
  onClearBets,
  onRebet,
  onSpin,
  onCollectWin,
  onGamble,
  phase,
  winAmount,
  totalBet,
  hasLastBets,
  gambleJumpSide,
}) => {
  const isBusy = phase === 'SPINNING' || phase === 'LUCKY_BONUS' || phase === 'GAMBLE_ROLLING';
  const canBet = phase === 'IDLE' || phase === 'WIN_READY';
  const canGamble = phase === 'WIN_READY' && winAmount > 0;

  return (
    <div className="w-full max-w-[min(96vw,660px)] [@media(max-height:540px)_and_(min-width:540px)]:max-w-[min(49vw,480px)] mx-auto space-y-1.5 sm:space-y-2 shrink-0">
      {/* Bet Step Selector + Quick Actions Row */}
      <div className="flex items-center justify-between gap-1.5 rounded-xl bg-gradient-to-b from-[#172033] to-[#0F1624] border-2 border-slate-600/90 px-2 py-1 sm:px-2.5 sm:py-1.5">
        <div className="flex items-center gap-1 sm:gap-1.5">
          <span className="text-[11px] sm:text-xs font-semibold text-slate-300 mr-0.5 whitespace-nowrap">
            Mức:
          </span>
          {[1, 5, 10].map((step) => {
            const active = betStep === step;
            return (
              <button
                key={step}
                type="button"
                disabled={isBusy}
                onClick={() => onChangeBetStep(step)}
                className={`min-h-[32px] sm:min-h-[34px] px-2 sm:px-3 rounded-lg font-led text-[11px] sm:text-xs font-bold border-2 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 ${
                  active
                    ? 'bg-amber-500/25 border-amber-400 text-amber-200'
                    : 'bg-[#0B101B] border-slate-600 text-slate-300 hover:border-slate-400'
                }`}
              >
                +{step}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1 sm:gap-1.5">
          <button
            type="button"
            disabled={isBusy || !hasLastBets}
            onClick={onRebet}
            className="min-h-[32px] sm:min-h-[34px] px-2 sm:px-2.5 rounded-lg bg-[#0B101B] border-2 border-sky-400/85 text-sky-200 hover:bg-sky-500/15 text-[11px] sm:text-xs font-bold flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <RotateCcw className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span>Đặt lại</span>
          </button>

          <button
            type="button"
            disabled={isBusy || totalBet === 0}
            onClick={onClearBets}
            className="min-h-[32px] sm:min-h-[34px] px-2 sm:px-2.5 rounded-lg bg-[#0B101B] border-2 border-rose-400/85 text-rose-200 hover:bg-rose-500/15 text-[11px] sm:text-xs font-bold flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Trash2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span>Xóa</span>
          </button>
        </div>
      </div>

      {/* 8 Enlarged 3D Outlined Fruit Bet Buttons */}
      <div className="grid grid-cols-4 sm:grid-cols-8 [@media(max-height:540px)_and_(min-width:540px)]:grid-cols-4 gap-1 sm:gap-1.5">
        {BET_SYMBOLS.map((sym, idx) => {
          const betVal = bets[sym.id];
          const isSelected = betVal > 0;
          return (
            <button
              key={sym.id}
              type="button"
              disabled={!canBet || isBusy}
              onClick={() => onPlaceBet(sym.id, idx)}
              className={`relative rounded-lg sm:rounded-xl p-1 h-[clamp(56px,9dvh,78px)] sm:h-[clamp(74px,11dvh,94px)] [@media(max-height:540px)_and_(min-width:540px)]:h-[clamp(54px,18dvh,72px)] flex flex-col items-center justify-between border-2 active:translate-y-0.5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                isSelected
                  ? `${sym.bgClass} ${sym.borderClass}`
                  : 'bg-gradient-to-b from-[#1B2438] to-[#101726] border-slate-500/90 hover:border-amber-300'
              }`}
            >
              <div className="w-full rounded bg-[#05080F] border border-slate-700 px-0.5 py-[1px] text-center">
                <span
                  className={`font-led text-[10px] sm:text-xs font-extrabold leading-none block ${
                    isSelected ? 'text-amber-300' : 'text-slate-500'
                  }`}
                >
                  {String(betVal).padStart(2, '0')}
                </span>
              </div>

              <div className="w-7 h-7 min-[400px]:w-8 min-[400px]:h-8 sm:w-11 sm:h-11 flex items-center justify-center">
                <FruitArtwork kind={sym.id} />
              </div>

              <div className="w-full text-center leading-none">
                <div className={`font-led text-[9px] sm:text-[10px] font-bold ${sym.textClass}`}>
                  x{sym.multiplier}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Primary Action Bar */}
      <div className="grid grid-cols-12 gap-1.5 sm:gap-2">
        <button
          type="button"
          disabled={!canGamble}
          onClick={() => onGamble('SMALL')}
          className={`col-span-3 h-[clamp(42px,6dvh,50px)] rounded-xl border-2 flex flex-col items-center justify-center px-1 cursor-pointer ${
            phase === 'GAMBLE_ROLLING' && gambleJumpSide === 'SMALL'
              ? 'border-cyan-200 bg-cyan-500/40 text-white'
              : canGamble
                ? 'border-cyan-400 bg-gradient-to-b from-cyan-900/60 to-cyan-950/90 text-cyan-200 active:translate-y-0.5'
                : 'opacity-35 border-slate-700 bg-[#111827] text-slate-500 cursor-not-allowed'
          }`}
        >
          <div className="flex items-center gap-1 text-[11px] sm:text-sm font-bold whitespace-nowrap leading-none">
            <ArrowDownCircle className="w-3.5 h-3.5 shrink-0" />
            <span>Nhỏ</span>
          </div>
          <span className="font-led text-[9px] sm:text-[10px] text-cyan-300/90 leading-tight">1–7 (x2)</span>
        </button>

        <button
          type="button"
          disabled={!canGamble}
          onClick={() => onGamble('BIG')}
          className={`col-span-3 h-[clamp(42px,6dvh,50px)] rounded-xl border-2 flex flex-col items-center justify-center px-1 cursor-pointer ${
            phase === 'GAMBLE_ROLLING' && gambleJumpSide === 'BIG'
              ? 'border-fuchsia-200 bg-fuchsia-500/40 text-white'
              : canGamble
                ? 'border-fuchsia-400 bg-gradient-to-b from-fuchsia-900/60 to-fuchsia-950/90 text-fuchsia-200 active:translate-y-0.5'
                : 'opacity-35 border-slate-700 bg-[#111827] text-slate-500 cursor-not-allowed'
          }`}
        >
          <div className="flex items-center gap-1 text-[11px] sm:text-sm font-bold whitespace-nowrap leading-none">
            <ArrowUpCircle className="w-3.5 h-3.5 shrink-0" />
            <span>Lớn</span>
          </div>
          <span className="font-led text-[9px] sm:text-[10px] text-fuchsia-300/90 leading-tight">8–14 (x2)</span>
        </button>

        <button
          type="button"
          disabled={!canGamble}
          onClick={onCollectWin}
          className={`col-span-2 h-[clamp(42px,6dvh,50px)] rounded-xl border-2 flex flex-col items-center justify-center px-1 cursor-pointer ${
            canGamble
              ? 'border-emerald-300 bg-gradient-to-b from-emerald-500/35 to-emerald-900/80 text-emerald-100 active:translate-y-0.5'
              : 'opacity-35 border-slate-700 bg-[#111827] text-slate-500 cursor-not-allowed'
          }`}
        >
          <Coins className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          <span className="text-[10px] sm:text-[11px] font-bold whitespace-nowrap leading-tight">Nhận</span>
        </button>

        <button
          type="button"
          disabled={isBusy || (totalBet === 0 && !hasLastBets)}
          onClick={onSpin}
          className="col-span-4 h-[clamp(42px,6dvh,50px)] rounded-xl border-2 border-amber-200 bg-gradient-to-b from-amber-400 via-amber-500 to-orange-600 text-slate-950 font-display font-extrabold text-sm sm:text-lg tracking-wide active:translate-y-0.5 flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap"
        >
          <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-slate-950 shrink-0" />
          <span>{isBusy ? 'ĐANG QUAY' : 'QUAY'}</span>
        </button>
      </div>
    </div>
  );
};

export const BetControls = React.memo(BetControlsBase);
