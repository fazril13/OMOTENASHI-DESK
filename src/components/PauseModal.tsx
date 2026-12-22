import React from 'react';
import {
  BookMarked,
  BookOpenCheck,
  Home,
  Languages,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AppLanguage } from '../types/game';
import { t3 } from '../utils/i18n';

interface PauseModalProps {
  language?: AppLanguage;
  showTranslation?: boolean;
  onToggleTranslation?: () => void;
  showFurigana?: boolean;
  onToggleFurigana?: () => void;
  ttsEnabled?: boolean;
  onToggleTts?: () => void;
  sfxEnabled?: boolean;
  onToggleSfx?: () => void;
  onResume: () => void;
  onOpenKamus?: () => void;
  onRestart: () => void;
  onBackToTitle: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  language = 'id',
  showTranslation = false,
  onToggleTranslation,
  showFurigana = true,
  onToggleFurigana,
  ttsEnabled = true,
  onToggleTts,
  sfxEnabled = true,
  onToggleSfx,
  onResume,
  onOpenKamus,
  onRestart,
  onBackToTitle,
}) => {
  const isId = language === 'id';
  const isEn = language === 'en';
  const isJa = language === 'ja';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t3(language, 'Shift Dijeda', 'Shift Paused', '一時停止中')}
      data-testid="pause-modal"
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-2 sm:p-4 overflow-hidden"
    >
      <div className="pixel-panel bg-[#241913] text-[#fef6e4] max-w-[96vw] sm:max-w-md w-full max-h-[94dvh] overflow-y-auto no-scrollbar p-3 sm:p-4 md:p-5 text-center space-y-2 sm:space-y-2.5 md:space-y-3">
        <h2 className="font-pixel-header text-xs sm:text-sm text-amber-300 leading-tight">
          {t3(language, 'SHIFT DIJEDA', 'SHIFT PAUSED', '一時停止中')}
        </h2>
        <p className="text-[10px] sm:text-xs text-amber-100/80 leading-snug">
          {t3(
            language,
            'Timer shift sedang dijeda. Lanjutkan melayani tamu kapan pun Anda siap.',
            'The shift timer is paused. Resume serving guests whenever you are ready.',
            'タイマーは一時停止しています。準備ができたら接客を再開してください。'
          )}
        </p>

        {/* Quick Toggles */}
        <div className="grid grid-cols-2 gap-1.5 sm:gap-2 text-[10px] sm:text-xs">
          {!isId && onToggleTranslation && (
            <button
              type="button"
              onClick={onToggleTranslation}
              aria-pressed={showTranslation}
              className={`pixel-btn px-2 py-1.5 sm:px-2.5 sm:py-2 flex items-center justify-between gap-1 min-w-0 ${
                showTranslation
                  ? 'bg-amber-700 text-amber-50'
                  : 'bg-[#1a130f] text-amber-200/75'
              }`}
            >
              <span className="flex items-center gap-1 truncate min-w-0">
                <Languages className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                <span className="truncate">
                  {isEn ? 'ID Trans' : 'インドネシア語訳'}
                </span>
              </span>
              <span className="font-bold shrink-0">
                {isEn
                  ? showTranslation
                    ? 'ON'
                    : 'OFF'
                  : showTranslation
                    ? 'オン'
                    : 'オフ'}
              </span>
            </button>
          )}

          {isJa && onToggleFurigana && (
            <button
              type="button"
              onClick={onToggleFurigana}
              aria-pressed={showFurigana}
              className={`pixel-btn px-2 py-1.5 sm:px-2.5 sm:py-2 flex items-center justify-between gap-1 min-w-0 ${
                showFurigana
                  ? 'bg-sky-800 text-sky-50'
                  : 'bg-[#1a130f] text-amber-200/75'
              }`}
            >
              <span className="flex items-center gap-1 truncate min-w-0">
                <BookOpenCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                <span className="truncate">ふりがな</span>
              </span>
              <span className="font-bold shrink-0">
                {showFurigana ? 'オン' : 'オフ'}
              </span>
            </button>
          )}

          {onToggleTts && (
            <button
              type="button"
              onClick={onToggleTts}
              aria-pressed={ttsEnabled}
              className={`pixel-btn px-2 py-1.5 sm:px-2.5 sm:py-2 flex items-center justify-between gap-1 min-w-0 ${
                ttsEnabled
                  ? 'bg-emerald-800 text-emerald-50'
                  : 'bg-[#1a130f] text-amber-200/75'
              }`}
            >
              <span className="flex items-center gap-1 truncate min-w-0">
                <Volume2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                <span className="truncate">
                  {t3(language, 'Suara', 'Audio', '音声')}
                </span>
              </span>
              <span className="font-bold shrink-0">
                {t3(
                  language,
                  ttsEnabled ? 'NYALA' : 'MATI',
                  ttsEnabled ? 'ON' : 'OFF',
                  ttsEnabled ? 'オン' : 'オフ'
                )}
              </span>
            </button>
          )}

          {onToggleSfx && (
            <button
              type="button"
              onClick={onToggleSfx}
              aria-pressed={sfxEnabled}
              className={`pixel-btn px-2 py-1.5 sm:px-2.5 sm:py-2 flex items-center justify-between gap-1 min-w-0 ${
                sfxEnabled
                  ? 'bg-teal-800 text-teal-50'
                  : 'bg-[#1a130f] text-amber-200/75'
              }`}
            >
              <span className="flex items-center gap-1 truncate min-w-0">
                {sfxEnabled ? (
                  <Volume2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                ) : (
                  <VolumeX className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                )}
                <span className="truncate">
                  {t3(language, 'Efek Suara', 'SFX', '効果音')}
                </span>
              </span>
              <span className="font-bold shrink-0">
                {t3(
                  language,
                  sfxEnabled ? 'NYALA' : 'MATI',
                  sfxEnabled ? 'ON' : 'OFF',
                  sfxEnabled ? 'オン' : 'オフ'
                )}
              </span>
            </button>
          )}

          {isEn && (
            <div aria-hidden="true" className="invisible pointer-events-none" />
          )}
        </div>

        {/* Action Buttons (Symmetric 2x2 Grid Across All Devices) */}
        <div className="grid grid-cols-2 gap-1.5 sm:gap-2 pt-0.5 sm:pt-1">
          <button
            type="button"
            onClick={onResume}
            className="pixel-btn bg-emerald-700 text-emerald-50 px-2 py-1.5 sm:py-2 text-[10px] sm:text-xs font-bold flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap"
          >
            <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="truncate">
              {t3(language, 'Lanjutkan Shift', 'Resume Shift', 'シフトを再開')}
            </span>
          </button>
          {onOpenKamus && (
            <button
              type="button"
              onClick={onOpenKamus}
              className="pixel-btn bg-[#273832] text-emerald-200 px-2 py-1.5 sm:py-2 text-[10px] sm:text-xs flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap"
            >
              <BookMarked className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">
                {t3(language, 'Buka Kamus', 'Open Phrasebook', '接客辞典を開く')}
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={onRestart}
            className="pixel-btn bg-[#433025] text-amber-100 px-2 py-1.5 sm:py-2 text-[10px] sm:text-xs flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="truncate">
              {t3(language, 'Ulangi Shift', 'Restart Shift', 'シフトをやり直す')}
            </span>
          </button>
          <button
            type="button"
            onClick={onBackToTitle}
            className="pixel-btn bg-[#2d211a] text-amber-200/80 px-2 py-1.5 sm:py-2 text-[10px] sm:text-xs flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap"
          >
            <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="truncate">
              {t3(language, 'Kembali ke Lobi', 'Return to Lobby', 'ロビーへ戻る')}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

