import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Volume2, VolumeX } from 'lucide-react';
import { BetControls } from './components/BetControls';
import { RulesModal } from './components/RulesModal';
import { SlotBoard } from './components/SlotBoard';
import {
  BOARD_TILES,
  CREDITS_STORAGE_KEY,
  EMPTY_BETS,
  INITIAL_CREDITS,
  LAST_BETS_STORAGE_KEY,
  MAX_BET_PER_SYMBOL,
  SESSION_START_STORAGE_KEY,
  SOUND_STORAGE_KEY,
  computePacingBias,
  pickLuckyTargetIndex,
  pickWeightedTileIndex,
} from './constants/gameData';
import {
  BetMap,
  GambleSide,
  GamePhase,
  LuckyMode,
  SymbolId,
} from './types/game';
import { soundEngine } from './utils/soundEngine';

function loadNumber(key: string, fallback: number): number {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [credits, setCredits] = useState<number>(() => {
    const saved = loadNumber(CREDITS_STORAGE_KEY, INITIAL_CREDITS);
    return saved === 0 ? INITIAL_CREDITS : saved;
  });
  const [bets, setBets] = useState<BetMap>({ ...EMPTY_BETS });
  const [lastBets, setLastBets] = useState<BetMap>(() =>
    loadJson<BetMap>(LAST_BETS_STORAGE_KEY, { ...EMPTY_BETS }),
  );
  const [betStep, setBetStep] = useState<number>(1);
  const [phase, setPhase] = useState<GamePhase>('IDLE');
  const [activeTileIndex, setActiveTileIndex] = useState<number>(0);
  const [trailIndices, setTrailIndices] = useState<number[]>([]);
  const [flashIndices, setFlashIndices] = useState<number[]>([]);
  const [winAmount, setWinAmount] = useState<number>(0);
  const [gambleNumber, setGambleNumber] = useState<number | null>(null);
  const [gambleJumpSide, setGambleJumpSide] = useState<GambleSide | null>(null);
  const [luckyMode, setLuckyMode] = useState<LuckyMode>('NONE');
  const [pointsReport, setPointsReport] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>(
    'Chọn hoa quả để đặt cược và nhấn QUAY',
  );
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    const saved = loadJson<boolean>(SOUND_STORAGE_KEY, true);
    soundEngine.setEnabled(saved);
    return saved;
  });
  const [rulesOpen, setRulesOpen] = useState<boolean>(false);
  const [refundNotice, setRefundNotice] = useState<string | null>(null);

  const timersRef = useRef<number[]>([]);
  const creditsRef = useRef<number>(credits);
  creditsRef.current = credits;

  const sessionStartRef = useRef<number>((() => {
    const savedCredits = loadNumber(CREDITS_STORAGE_KEY, INITIAL_CREDITS);
    const savedStart = loadNumber(SESSION_START_STORAGE_KEY, 0);
    if (savedCredits === 0 || savedStart === 0) {
      const now = Date.now();
      try {
        localStorage.setItem(SESSION_START_STORAGE_KEY, String(now));
      } catch {
        // Ignore
      }
      return now;
    }
    return savedStart;
  })());

  const getElapsedHours = useCallback(() => {
    return Math.max(0, (Date.now() - sessionStartRef.current) / 3600000);
  }, []);

  const totalBet = useMemo(
    () => Object.values(bets).reduce((sum, val) => sum + val, 0),
    [bets],
  );

  const hasLastBets = useMemo(
    () => Object.values(lastBets).some((val) => val > 0),
    [lastBets],
  );

  useEffect(() => {
    try {
      localStorage.setItem(CREDITS_STORAGE_KEY, String(credits));
    } catch {
      // Ignore storage errors
    }
  }, [credits]);

  useEffect(() => {
    try {
      localStorage.setItem(LAST_BETS_STORAGE_KEY, JSON.stringify(lastBets));
    } catch {
      // Ignore storage errors
    }
  }, [lastBets]);

  useEffect(() => {
    soundEngine.setEnabled(soundEnabled);
    try {
      localStorage.setItem(SOUND_STORAGE_KEY, JSON.stringify(soundEnabled));
    } catch {
      // Ignore storage errors
    }
  }, [soundEnabled]);

  const scheduleTimeout = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
      timersRef.current = [];
      soundEngine.stopWinLoop();
    };
  }, []);

  const triggerAutoRefundIfEmpty = useCallback(
    (currentBalance: number) => {
      if (currentBalance > 0) return;

      scheduleTimeout(() => {
        soundEngine.playRefund();
        const now = Date.now();
        sessionStartRef.current = now;
        try {
          localStorage.setItem(SESSION_START_STORAGE_KEY, String(now));
        } catch {
          // Ignore
        }
        setCredits(INITIAL_CREDITS);
        setRefundNotice('Hết điểm! Hệ thống đã hoàn lại 1.000 điểm miễn phí.');
        setStatusMessage('Đã hoàn 1.000 điểm — Tiếp tục chơi!');
        setPointsReport('+1.000 điểm hoàn vốn');
        scheduleTimeout(() => {
          setRefundNotice(null);
        }, 3800);
      }, 700);
    },
    [scheduleTimeout],
  );

  // Collect pending win into credits & stop continuous win music
  const collectWin = useCallback((): number => {
    soundEngine.stopWinLoop();
    if (winAmount <= 0) return creditsRef.current;

    soundEngine.playCollect();
    const collected = winAmount;
    const newBalance = creditsRef.current + collected;
    setCredits(newBalance);
    setWinAmount(0);
    setGambleNumber(null);
    setGambleJumpSide(null);
    setFlashIndices([]);
    setLuckyMode('NONE');
    setBets({ ...EMPTY_BETS });
    setPhase('IDLE');
    setPointsReport(`Đã cộng +${collected.toLocaleString('vi-VN')} điểm`);
    setStatusMessage(`Đã nhận +${collected.toLocaleString('vi-VN')} điểm vào tài khoản!`);
    return newBalance;
  }, [winAmount]);

  const handlePlaceBet = useCallback(
    (symbolId: SymbolId, idx: number) => {
      if (phase === 'SPINNING' || phase === 'LUCKY_BONUS' || phase === 'GAMBLE_ROLLING') {
        return;
      }

      let availableCredits = creditsRef.current;
      let currentBets = bets;

      if (phase === 'WIN_READY' && winAmount > 0) {
        availableCredits = collectWin();
        currentBets = { ...EMPTY_BETS };
      }

      if (availableCredits <= 0) {
        triggerAutoRefundIfEmpty(0);
        return;
      }

      const currentVal = currentBets[symbolId];
      const room = MAX_BET_PER_SYMBOL - currentVal;
      if (room <= 0) return;

      const addAmount = Math.min(betStep, room, availableCredits);
      if (addAmount <= 0) return;

      soundEngine.playBetNote(idx);
      setCredits(availableCredits - addAmount);
      setBets({
        ...currentBets,
        [symbolId]: currentVal + addAmount,
      });
      setPointsReport(null);
      setStatusMessage('Đã đặt cược — Nhấn QUAY để bắt đầu');
    },
    [phase, bets, winAmount, betStep, collectWin, triggerAutoRefundIfEmpty],
  );

  const handleClearBets = useCallback(() => {
    if (phase === 'SPINNING' || phase === 'LUCKY_BONUS' || phase === 'GAMBLE_ROLLING') {
      return;
    }
    if (phase === 'WIN_READY' && winAmount > 0) {
      collectWin();
      return;
    }
    if (totalBet === 0) return;

    soundEngine.playClearOrClick();
    setCredits((c) => c + totalBet);
    setBets({ ...EMPTY_BETS });
    setPointsReport(null);
    setStatusMessage('Đã hoàn tiền cược — Hãy chọn lại ô hoa quả');
  }, [phase, winAmount, totalBet, collectWin]);

  const handleRebet = useCallback(() => {
    if (phase === 'SPINNING' || phase === 'LUCKY_BONUS' || phase === 'GAMBLE_ROLLING') {
      return;
    }

    let availableCredits = creditsRef.current;
    const currentBetTotal = totalBet;

    if (phase === 'WIN_READY' && winAmount > 0) {
      availableCredits = collectWin();
    } else if (currentBetTotal > 0) {
      availableCredits += currentBetTotal;
    }

    const needed = Object.values(lastBets).reduce((s, v) => s + v, 0);
    if (needed === 0) return;

    if (availableCredits < needed) {
      const fitted: BetMap = { ...EMPTY_BETS };
      let remaining = availableCredits;
      (Object.keys(lastBets) as SymbolId[]).forEach((sym) => {
        const want = lastBets[sym];
        if (want > 0 && remaining > 0) {
          const take = Math.min(want, remaining);
          fitted[sym] = take;
          remaining -= take;
        }
      });
      const placed = availableCredits - remaining;
      if (placed <= 0) {
        triggerAutoRefundIfEmpty(availableCredits);
        return;
      }
      soundEngine.playBetNote(4);
      setCredits(remaining);
      setBets(fitted);
      setPointsReport(null);
      setStatusMessage(`Đã đặt lại ${placed} điểm`);
      return;
    }

    soundEngine.playBetNote(4);
    setCredits(availableCredits - needed);
    setBets({ ...lastBets });
    setPointsReport(null);
    setStatusMessage(`Đã đặt lại ${needed} điểm`);
  }, [phase, totalBet, winAmount, lastBets, collectWin, triggerAutoRefundIfEmpty]);

  const evaluateWinForTile = (tileIndex: number, activeBets: BetMap): number => {
    const tile = BOARD_TILES[tileIndex];
    if (!tile || !tile.symbolId) return 0;
    const betOnSymbol = activeBets[tile.symbolId] || 0;
    return betOnSymbol * tile.multiplier;
  };

  // Lucky tile handler: random Miss OR 5-second flashing jump -> Sao 20 / Dưa 20 / 77 20 / rare BAR 50 or 100
  const runLuckyBonus = useCallback(
    (
      luckyTileIdx: number,
      activeBets: BetMap,
      balanceAfterBet: number,
      elapsedHours: number,
      bias: number,
    ) => {
      setPhase('LUCKY_BONUS');
      soundEngine.playLuckyTrigger();
      const luckyLabel = BOARD_TILES[luckyTileIdx]?.label ?? 'MAY MẮN';
      setPointsReport(`${luckyLabel} · Đang chớp đèn...`);
      setStatusMessage('Trúng ô MAY MẮN! Đang xoay thưởng ngẫu nhiên...');

      const missChance = elapsedHours >= 5 ? 0.85 : Math.max(0.18, Math.min(0.45, 0.28 - bias * 0.14));
      const isMiss = Math.random() < missChance;

      if (isMiss) {
        setLuckyMode('MISS');
        // Blink the lucky tile for 1.5s then end round
        let blink = 0;
        const maxBlinks = 8;
        const doBlink = () => {
          blink += 1;
          setFlashIndices(blink % 2 === 1 ? [luckyTileIdx] : []);
          soundEngine.playLuckyJumpTick(blink);
          if (blink < maxBlinks) {
            scheduleTimeout(doBlink, 180);
          } else {
            setFlashIndices([]);
            soundEngine.playMiss();
            setBets({ ...EMPTY_BETS });
            setPhase('IDLE');
            setPointsReport(`${luckyLabel} · 0 điểm`);
            setStatusMessage('May Mắn hụt lượt! Chúc bạn may mắn ván sau.');
            triggerAutoRefundIfEmpty(balanceAfterBet);
          }
        };
        scheduleTimeout(doBlink, 250);
        return;
      }

      // 5-second (5000ms) jumping & flashing effect across random tiles before landing on reward tile
      setLuckyMode('JUMP_WIN');
      setStatusMessage('MAY MẮN KÍCH HOẠT! Đang chớp đèn nhảy ô (5 giây)...');

      const jumpDurationMs = 5000;
      const tickMs = 125;
      const totalTicks = Math.floor(jumpDurationMs / tickMs); // 40 ticks = 5000ms
      let currentTick = 0;

      const doFlashJump = () => {
        currentTick += 1;
        // Pick 2 random glowing tiles + move main cursor randomly for vibrant jumping effect
        const r1 = Math.floor(Math.random() * 24);
        const r2 = (r1 + 5 + Math.floor(Math.random() * 14)) % 24;
        setActiveTileIndex(r1);
        setFlashIndices([r1, r2]);
        soundEngine.playLuckyJumpTick(currentTick);

        if (currentTick < totalTicks) {
          scheduleTimeout(doFlashJump, tickMs);
        } else {
          // 5 seconds elapsed: jump to Sao lớn 20 / Dưa lớn 20 / 77 20 / rare BAR 50 or BAR 100
          const targetIdx = pickLuckyTargetIndex(activeBets, bias);
          const landedTile = BOARD_TILES[targetIdx];
          setActiveTileIndex(targetIdx);
          setFlashIndices([targetIdx]);
          soundEngine.playLuckyFinalHit();

          const win = evaluateWinForTile(targetIdx, activeBets);
          setPointsReport(
            win > 0
              ? `${landedTile.label} · +${win.toLocaleString('vi-VN')} điểm`
              : `${landedTile.label} · 0 điểm`,
          );

          if (win > 0) {
            setWinAmount(win);
            setPhase('WIN_READY');
            soundEngine.startWinLoop();
            setStatusMessage(
              `Nhảy trúng ${landedTile.label}! Thắng +${win.toLocaleString('vi-VN')} điểm — Nhấn Nhận hoặc chơi Nhỏ/Lớn`,
            );
          } else {
            scheduleTimeout(() => {
              setFlashIndices([]);
              soundEngine.playMiss();
              setBets({ ...EMPTY_BETS });
              setPhase('IDLE');
              setStatusMessage(
                `Nhảy tới ${landedTile.label} nhưng bạn chưa đặt cửa này!`,
              );
              triggerAutoRefundIfEmpty(balanceAfterBet);
            }, 600);
          }
        }
      };

      scheduleTimeout(doFlashJump, tickMs);
    },
    [scheduleTimeout, triggerAutoRefundIfEmpty],
  );

  const handleSpin = useCallback(() => {
    if (phase === 'SPINNING' || phase === 'LUCKY_BONUS' || phase === 'GAMBLE_ROLLING') {
      return;
    }

    soundEngine.stopWinLoop();

    let workingCredits = creditsRef.current;
    let workingBets = { ...bets };
    let workingBetSum = totalBet;

    // Auto-collect pending win first
    if (phase === 'WIN_READY' && winAmount > 0) {
      workingCredits = collectWin();
      workingBets = { ...EMPTY_BETS };
      workingBetSum = 0;
    }

    // Auto-rebet if board currently has 0 bets
    if (workingBetSum === 0) {
      const needed = Object.values(lastBets).reduce((s, v) => s + v, 0);
      if (needed > 0 && workingCredits > 0) {
        if (workingCredits >= needed) {
          workingBets = { ...lastBets };
          workingBetSum = needed;
          workingCredits -= needed;
          setCredits(workingCredits);
          setBets(workingBets);
        } else {
          const fitted: BetMap = { ...EMPTY_BETS };
          let rem = workingCredits;
          (Object.keys(lastBets) as SymbolId[]).forEach((sym) => {
            if (lastBets[sym] > 0 && rem > 0) {
              const take = Math.min(lastBets[sym], rem);
              fitted[sym] = take;
              rem -= take;
            }
          });
          const placed = workingCredits - rem;
          if (placed > 0) {
            workingBets = fitted;
            workingBetSum = placed;
            workingCredits = rem;
            setCredits(workingCredits);
            setBets(workingBets);
          }
        }
      }
    }

    if (workingBetSum === 0) {
      if (workingCredits === 0) {
        triggerAutoRefundIfEmpty(0);
      } else {
        setStatusMessage('Vui lòng chọn ít nhất 1 ô hoa quả để đặt cược!');
      }
      return;
    }

    setLastBets({ ...workingBets });
    setFlashIndices([]);
    setGambleNumber(null);
    setGambleJumpSide(null);
    setLuckyMode('NONE');
    setWinAmount(0);
    setPointsReport(null);
    setPhase('SPINNING');
    setStatusMessage('Đang quay...');
    soundEngine.playSpinStart();

    // Random spin duration strictly between 5 and 8 seconds (5000ms - 8000ms)
    const elapsedHours = getElapsedHours();
    const totalFunds = workingCredits + workingBetSum;
    const pacingBias = computePacingBias(totalFunds, elapsedHours);
    const targetDurationMs = 5000 + Math.random() * 3000;
    const targetIndex = pickWeightedTileIndex(workingBets, totalFunds, elapsedHours);
    const startIndex = activeTileIndex;
    const distance = (targetIndex - startIndex + 24) % 24;
    const extraLaps = 4 + Math.floor(Math.random() * 2); // 4 or 5 full laps
    const totalSteps = extraLaps * 24 + distance;

    // Build normalized step weights so total spin time equals targetDurationMs
    const rawWeights: number[] = [];
    for (let s = 1; s <= totalSteps; s += 1) {
      const progress = s / totalSteps;
      let w = 0.72;
      if (s <= 6) {
        // Quick launch ramp
        w = 1.6 - (s - 1) * 0.14;
      } else if (progress > 0.72) {
        // Dramatic smooth deceleration tail
        const tail = (progress - 0.72) / 0.28; // 0 -> 1
        w = 0.72 + Math.pow(tail, 2.35) * 6.2;
      }
      rawWeights.push(w);
    }
    const weightSum = rawWeights.reduce((a, b) => a + b, 0);
    const stepDelays = rawWeights.map((w) => Math.max(28, (w / weightSum) * targetDurationMs));

    let currentStep = 0;

    const advance = () => {
      currentStep += 1;
      const nextTile = (startIndex + currentStep) % 24;
      const tileMeta = BOARD_TILES[nextTile];
      const progress = currentStep / totalSteps;
      const isSlowing = progress > 0.72;

      setActiveTileIndex(nextTile);
      setTrailIndices([
        (nextTile - 1 + 24) % 24,
        (nextTile - 2 + 24) % 24,
      ]);
      setPointsReport(tileMeta.label);
      soundEngine.playSpinTick(currentStep, isSlowing);

      if (currentStep < totalSteps) {
        scheduleTimeout(advance, stepDelays[currentStep]);
      } else {
        setTrailIndices([]);
        const landedTile = BOARD_TILES[targetIndex];

        if (landedTile.kind === 'lucky_red' || landedTile.kind === 'lucky_blue') {
          runLuckyBonus(targetIndex, workingBets, workingCredits, elapsedHours, pacingBias);
          return;
        }

        const win = evaluateWinForTile(targetIndex, workingBets);
        setPointsReport(
          win > 0
            ? `${landedTile.label} · +${win.toLocaleString('vi-VN')} điểm`
            : `${landedTile.label} · 0 điểm`,
        );

        if (win > 0) {
          setWinAmount(win);
          setPhase('WIN_READY');
          soundEngine.startWinLoop();
          setStatusMessage(
            `Trúng ${landedTile.label}! Thắng +${win.toLocaleString('vi-VN')} điểm — Nhấn Nhận hoặc Nhỏ/Lớn`,
          );
        } else {
          soundEngine.playMiss();
          setBets({ ...EMPTY_BETS });
          setPhase('IDLE');
          setStatusMessage(`Dừng tại ${landedTile.label} (0 điểm) — Chúc bạn may mắn lần sau!`);
          triggerAutoRefundIfEmpty(workingCredits);
        }
      }
    };

    scheduleTimeout(advance, stepDelays[0]);
  }, [
    phase,
    bets,
    totalBet,
    winAmount,
    lastBets,
    activeTileIndex,
    collectWin,
    runLuckyBonus,
    scheduleTimeout,
    triggerAutoRefundIfEmpty,
  ]);

  // Gamble Nhỏ (1-7) / Lớn (8-14): stops cheerful music -> plays alternating ting-tong & jumps between 2 doors -> resumes music on win, stops on loss
  const handleGamble = useCallback(
    (choice: GambleSide) => {
      if (phase !== 'WIN_READY' || winAmount <= 0) return;

      soundEngine.stopWinLoop();
      setPhase('GAMBLE_ROLLING');
      setStatusMessage(
        choice === 'SMALL'
          ? 'Đang quay Nhỏ / Lớn (Bạn chọn NHỎ 1–7)...'
          : 'Đang quay Nhỏ / Lớn (Bạn chọn LỚN 8–14)...',
      );

      const elapsedHours = getElapsedHours();
      const bias = computePacingBias(creditsRef.current + winAmount, elapsedHours);
      let winProb = Math.max(0.28, Math.min(0.66, 0.48 + bias * 0.2));
      if (elapsedHours >= 5) {
        winProb = 0.12;
      } else if (creditsRef.current + winAmount * 2 > 5600 && elapsedHours < 2) {
        winProb = 0.26;
      }

      const willWin = Math.random() < winProb;
      const smallRoll = 1 + Math.floor(Math.random() * 7); // 1..7
      const bigRoll = 8 + Math.floor(Math.random() * 7);  // 8..14
      const finalNum = willWin
        ? choice === 'SMALL'
          ? smallRoll
          : bigRoll
        : choice === 'SMALL'
          ? bigRoll
          : smallRoll;

      let ticks = 0;
      const maxTicks = 16;

      const stepRoll = () => {
        ticks += 1;
        const altSide: GambleSide = ticks % 2 === 1 ? 'SMALL' : 'BIG';
        setGambleJumpSide(altSide);
        soundEngine.playTingTong(ticks);

        if (ticks < maxTicks) {
          setGambleNumber(1 + Math.floor(Math.random() * 14));
          scheduleTimeout(stepRoll, 95 + ticks * 9);
        } else {
          const isSmallResult = finalNum <= 7;
          const resultSide: GambleSide = isSmallResult ? 'SMALL' : 'BIG';
          const wonGamble = choice === resultSide;

          setGambleNumber(finalNum);
          setGambleJumpSide(resultSide);

          if (wonGamble) {
            const doubled = winAmount * 2;
            setWinAmount(doubled);
            setPhase('WIN_READY');
            soundEngine.startWinLoop();
            setPointsReport(
              `Số ${finalNum} (${isSmallResult ? 'Nhỏ' : 'Lớn'}) · +${doubled.toLocaleString('vi-VN')} điểm`,
            );
            setStatusMessage(
              `Thắng ${isSmallResult ? 'NHỎ' : 'LỚN'}! Nhân đôi thành ${doubled.toLocaleString('vi-VN')} điểm — Nhấn Nhận để dừng nhạc`,
            );
          } else {
            soundEngine.playMiss(); // Ensures win loop stays stopped
            setWinAmount(0);
            setBets({ ...EMPTY_BETS });
            setPhase('IDLE');
            setPointsReport(`Số ${finalNum} (${isSmallResult ? 'Nhỏ' : 'Lớn'}) · 0 điểm`);
            setStatusMessage(
              `Ra số ${finalNum} (${isSmallResult ? 'Nhỏ' : 'Lớn'}) — Trật rồi, mất điểm thưởng!`,
            );
            triggerAutoRefundIfEmpty(creditsRef.current);
          }
        }
      };

      scheduleTimeout(stepRoll, 70);
    },
    [phase, winAmount, getElapsedHours, scheduleTimeout, triggerAutoRefundIfEmpty],
  );

  const handleChangeBetStep = useCallback((step: number) => {
    soundEngine.playClearOrClick();
    setBetStep(step);
  }, []);

  return (
    <div className="h-dvh w-full overflow-hidden flex flex-col justify-between bg-[#090D16] text-slate-100">
      {/* Compact Top Bar */}
      <header className="w-full shrink-0 border-b border-slate-800/90 bg-[#0D1320]/95 pt-[env(safe-area-inset-top)]">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 py-1.5 sm:py-2 flex items-center justify-between gap-3">
          <h1 className="font-display text-base sm:text-xl font-extrabold tracking-tight text-amber-300 whitespace-nowrap truncate">
            Xèng Hoa Quả
          </h1>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setRulesOpen(true)}
              className="min-h-[34px] sm:min-h-[36px] px-2.5 sm:px-3 rounded-lg border-2 border-slate-600 bg-[#131B2E] text-slate-200 hover:border-amber-400 hover:text-amber-200 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>Luật chơi</span>
            </button>

            <button
              type="button"
              onClick={() => setSoundEnabled((prev) => !prev)}
              aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
              className={`min-h-[34px] sm:min-h-[36px] px-2.5 sm:px-3 rounded-lg border-2 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap ${
                soundEnabled
                  ? 'border-emerald-400/80 bg-emerald-950/40 text-emerald-200 hover:bg-emerald-900/50'
                  : 'border-slate-600 bg-[#131B2E] text-slate-400 hover:border-slate-400'
              }`}
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span className="hidden sm:inline">Âm thanh</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span className="hidden sm:inline">Đã tắt</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Floating Auto-Refund Toast (does not shift 100dvh layout) */}
      {refundNotice && (
        <div
          role="status"
          className="fixed top-12 left-1/2 -translate-x-1/2 z-40 w-[min(92vw,460px)] pointer-events-none"
        >
          <div className="rounded-xl border-2 border-emerald-400 bg-emerald-950/90 px-4 py-2 text-center text-xs sm:text-sm font-bold text-emerald-200 shadow-xl">
            {refundNotice}
          </div>
        </div>
      )}

      {/* Centered Single-Screen Responsive 3D Cabinet */}
      <main className="flex-1 min-h-0 w-full max-w-6xl mx-auto px-1.5 sm:px-4 py-1 sm:py-2 flex flex-col [@media(max-height:540px)_and_(min-width:540px)]:flex-row items-center justify-center gap-1.5 sm:gap-2.5 [@media(max-height:540px)_and_(min-width:540px)]:gap-4">
        <SlotBoard
          activeTileIndex={activeTileIndex}
          trailIndices={trailIndices}
          flashIndices={flashIndices}
          phase={phase}
          credits={credits}
          winAmount={winAmount}
          totalBet={totalBet}
          gambleNumber={gambleNumber}
          gambleJumpSide={gambleJumpSide}
          statusMessage={statusMessage}
          pointsReport={pointsReport}
          luckyMode={luckyMode}
        />

        <BetControls
          bets={bets}
          betStep={betStep}
          onChangeBetStep={handleChangeBetStep}
          onPlaceBet={handlePlaceBet}
          onClearBets={handleClearBets}
          onRebet={handleRebet}
          onSpin={handleSpin}
          onCollectWin={collectWin}
          onGamble={handleGamble}
          phase={phase}
          winAmount={winAmount}
          totalBet={totalBet}
          hasLastBets={hasLastBets}
          gambleJumpSide={gambleJumpSide}
        />
      </main>

      {/* Footer */}
      <footer className="w-full shrink-0 border-t border-slate-800/90 bg-[#0D1320] py-1.5 px-3 pb-[max(0.375rem,env(safe-area-inset-bottom))] text-center">
        <p className="text-[11px] sm:text-xs font-medium text-slate-300 leading-tight">
          Trần Cường Thiết Kế - Zalo 0907860662
        </p>
      </footer>

      <RulesModal open={rulesOpen} onClose={() => setRulesOpen(false)} />
    </div>
  );
}
