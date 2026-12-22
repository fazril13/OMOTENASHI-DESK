import React from 'react';
import { Pause, Star } from 'lucide-react';
import { formatTimer } from '../game/rules';
import { AppLanguage } from '../types/game';
import { t3 } from '../utils/i18n';

interface TopHudProps {
  language?: AppLanguage;
  shiftDay: number;
  timeRemainingSec: number;
  guestsServed: number;
  totalGuests: number;
  reputation: number;
  showTranslation: boolean;
  onToggleTranslation: () => void;
  showFurigana: boolean;
  onToggleFurigana: () => void;
  ttsEnabled: boolean;
  onToggleTts: () => void;
  sfxEnabled: boolean;
  onToggleSfx: () => void;
  onPause: () => void;
}

export const TopHud: React.FC<TopHudProps> = ({
  language = 'id',
  shiftDay,
  timeRemainingSec,
  guestsServed,
  totalGuests,
  reputation,
  onPause,
}) => {
  const starCount = Math.max(1, Math.min(5, Math.round((reputation / 100) * 5)));
  const isShiftEnding = timeRemainingSec <= 0;
  const isLowTime = timeRemainingSec <= 45 && !isShiftEnding;

  return (
    <header className="w-full shrink-0 bg-[#1e1510] border-b-4 border-[#0e0907] px-1.5 sm:px-3 py-1.5 sm:py-2 flex flex-nowrap items-center justify-between gap-1 sm:gap-2.5 md:gap-3 z-20">
      {/* Left: Shift, Timer, Guests Served, Reputation */}
      <div className="flex items-center gap-1 sm:gap-2 md:gap-3 min-w-0 flex-nowrap">
        <div className="bg-[#2c1e16] border-2 border-[#5c4030] px-1.5 sm:px-2.5 py-1 sm:py-1.5 flex items-center shrink-0">
          <span className="font-pixel-header text-[8px] sm:text-[10px] text-amber-300 tracking-tight sm:tracking-wide whitespace-nowrap">
            {t3(language, `HARI ${shiftDay}`, `DAY ${shiftDay}`, `第${shiftDay}日`)}
          </span>
        </div>

        <div
          data-testid="shift-timer-badge"
          className={`border-2 px-1.5 sm:px-2.5 py-1 sm:py-1.5 flex items-center tabular-nums ${
            isShiftEnding
              ? 'bg-amber-950/90 border-amber-400 text-amber-200 animate-pulse min-w-0 shrink'
              : isLowTime
                ? 'bg-red-950/80 border-red-500 text-red-200 shrink-0'
                : 'bg-[#121c2b] border-[#334e70] text-emerald-300 shrink-0'
          }`}
          aria-label={t3(language, 'Timer Shift', 'Shift Timer', 'シフト残り時間')}
        >
          {isShiftEnding ? (
            <span className="font-pixel-jp text-[9px] sm:text-xs font-bold tracking-tight sm:tracking-wide text-amber-200 truncate">
              {t3(
                language,
                'TAMU TERAKHIR · LAYANAN AKHIR',
                'LAST GUEST · FINAL SERVICE',
                '最終のお客様 · 対応中'
              )}
            </span>
          ) : (
            <span className="font-pixel-header text-[9px] sm:text-xs whitespace-nowrap">
              {formatTimer(timeRemainingSec)}
            </span>
          )}
        </div>

        <div className="bg-[#241a14] border-2 border-[#5c4030] px-1.5 sm:px-2.5 py-1 sm:py-1.5 flex items-center gap-1 sm:gap-1.5 tabular-nums shrink-0">
          <span className="text-[8px] sm:text-[11px] text-amber-200/80 whitespace-nowrap">
            {t3(language, 'TAMU', 'GUESTS', '接客数')}
          </span>
          <span className="font-pixel-header text-[9px] sm:text-xs text-amber-100 whitespace-nowrap">
            {guestsServed}/{totalGuests}
          </span>
        </div>

        {/* Hotel Reputation Meter */}
        <div
          className="bg-[#241a14] border-2 border-[#5c4030] px-1.5 sm:px-2 py-1 flex items-center gap-1 sm:gap-1.5 min-w-0 shrink"
          aria-label={t3(
            language,
            `Reputasi Hotel ${reputation}%`,
            `Hotel Reputation ${reputation}%`,
            `ホテル評価 ${reputation}%`
          )}
        >
          <span className="text-[8px] sm:text-[10px] text-amber-200/80 whitespace-nowrap shrink-0">
            {t3(language, 'REP', 'REP', '評価')}
          </span>
          <div className="w-7 sm:w-12 md:w-14 h-2.5 bg-[#0e0907] border border-[#4a3525] overflow-hidden shrink-0">
            <div
              className={`h-full transition-all duration-300 ${
                reputation >= 75
                  ? 'bg-emerald-500'
                  : reputation >= 45
                    ? 'bg-amber-400'
                    : 'bg-red-500'
              }`}
              style={{ width: `${Math.max(0, Math.min(100, reputation))}%` }}
            />
          </div>
          <span className="font-pixel-header text-[8px] sm:text-[10px] text-amber-100 tabular-nums whitespace-nowrap shrink-0">
            {Math.round(reputation)}%
          </span>
          <div className="hidden sm:flex items-center gap-px text-amber-400 shrink-0" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="w-2.5 h-2.5 md:w-3 md:h-3"
                fill={i < starCount ? 'currentColor' : 'none'}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right: Pause Action */}
      <div className="flex items-center shrink-0">
        <button
          type="button"
          data-testid="hud-btn-pause"
          onClick={onPause}
          aria-label={t3(language, 'Jeda Shift', 'Pause Shift', '一時停止')}
          className="pixel-btn bg-[#3c2d23] text-amber-100 px-1.5 sm:px-2.5 py-1 sm:py-1.5 text-[10px] sm:text-xs flex items-center gap-1 whitespace-nowrap shrink-0"
        >
          <Pause className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          <span>{t3(language, 'Jeda', 'Pause', '一時停止')}</span>
        </button>
      </div>
    </header>
  );
};
