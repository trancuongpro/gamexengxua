import React from 'react';
import { X } from 'lucide-react';
import { BET_SYMBOLS } from '../constants/gameData';
import { FruitArtwork } from './FruitArtwork';

interface RulesModalProps {
  open: boolean;
  onClose: () => void;
}

export const RulesModal: React.FC<RulesModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="rules-title"
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-[#111827] border-2 border-amber-400/75 p-4 sm:p-6 shadow-2xl max-h-[88vh] overflow-y-auto arcade-scroll"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-700">
          <h2 id="rules-title" className="font-display text-lg sm:text-xl font-bold text-amber-300">
            Luật Chơi Xèng Hoa Quả
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hướng dẫn"
            className="min-h-[38px] min-w-[38px] rounded-lg border-2 border-slate-600 text-slate-300 hover:border-amber-400 hover:text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4 text-sm text-slate-200 leading-relaxed">
          <div>
            <h3 className="font-bold text-amber-200 mb-1">1. Cách Đặt Cược & Quay</h3>
            <p className="text-slate-300">
              Chọn mức điểm (+1, +5, +10) rồi nhấn vào 8 ô bên dưới (tối đa 99 điểm mỗi ô). Nhấn{' '}
              <strong className="text-amber-300">QUAY</strong> để đèn chạy ngẫu nhiên trong khoảng 5–8 giây. Đèn dừng trúng ô bạn đặt sẽ báo điểm thưởng rõ ràng và phát nhạc vui liên tục.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-amber-200 mb-1">2. Bảng Hệ Số Trả Thưởng</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2">
              {BET_SYMBOLS.map((sym) => (
                <div
                  key={sym.id}
                  className="rounded-lg bg-[#090D16] border border-slate-700 p-2 flex items-center gap-2"
                >
                  <div className="w-7 h-7 shrink-0">
                    <FruitArtwork kind={sym.id} />
                  </div>
                  <div className="leading-tight">
                    <div className="text-xs font-bold text-slate-100">{sym.shortName}</div>
                    <div className="font-led text-[11px] text-amber-300">
                      x{sym.multiplier} / x{sym.smallMultiplier}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-amber-200 mb-1">3. Ô May Mắn & Nhỏ/Lớn</h3>
            <ul className="list-disc pl-5 space-y-1 text-slate-300">
              <li>
                Trúng ô <strong className="text-rose-300">MAY MẮN</strong> (Xanh hoặc Đỏ) sẽ chớp đèn ngẫu nhiên: có thể hụt lượt hoặc chớp đèn nhảy ô trong 5 giây rồi nhảy thẳng tới <strong className="text-amber-300">Sao lớn 20</strong>, <strong className="text-emerald-300">Dưa lớn 20</strong>, <strong className="text-pink-300">77 (20)</strong> hoặc hiếm gặp <strong className="text-rose-300">BAR 50 / BAR 100</strong>.
              </li>
              <li>
                Khi trúng thưởng, nhạc vui sẽ phát liên tục cho đến khi bạn nhấn <strong className="text-emerald-300">Nhận</strong>. Nếu nhấn <strong className="text-cyan-300">Nhỏ (1–7)</strong> hoặc <strong className="text-fuchsia-300">Lớn (8–14)</strong>, máy nhảy qua lại 2 cửa với âm thanh ting-tong; nếu thắng sẽ nhân đôi và phát tiếp nhạc chờ bạn nhấn Nhận, nếu thua sẽ dừng nhạc.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-amber-200 mb-1">4. Điểm Khởi Đầu</h3>
            <p className="text-slate-300">
              Bạn bắt đầu với <strong className="text-emerald-300">1.000 điểm</strong> (lưu trực tiếp trên thiết bị). Khi hết điểm (0 điểm), hệ thống sẽ{' '}
              <strong className="text-emerald-300">tự động hoàn lại 1.000 điểm</strong> để chơi tiếp.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
